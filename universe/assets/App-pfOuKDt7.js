import{t as e}from"./index-DmjvoK-g.js";import{loadHome as t}from"./home-CwhKWbfz.js";import{n,t as r}from"./icons-DHVBfQg9.js";var i=Object.defineProperty,a=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)i(n,r,{get:e[r],enumerable:!0});return t&1||i(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},o={device:null,queue:null,adapter:null,context:null,canvas:null,format:`bgra8unorm`,features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:e=null,requiredLimits:t={},headless:n=!1}={}){if(!navigator.gpu)throw Error(`WebGPU is not available in this browser.`);let r=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!r)throw Error(`No WebGPU adapter found.`);this.adapter=r;let i=r.limits,a={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:0x40000000,maxStorageBufferBindingSize:536870912,...t},o={};for(let e in a)i[e]!==void 0&&(o[e]=Math.min(a[e],i[e]));let s=[`float32-filterable`,`timestamp-query`,`rg11b10ufloat-renderable`,`float32-blendable`,`shader-f16`,`clip-distances`].filter(e=>r.features.has(e));this.features=new Set(s),this.hasTimestamp=this.features.has(`timestamp-query`),this.hasFloat32Filterable=this.features.has(`float32-filterable`);let c=await r.requestDevice({requiredFeatures:s,requiredLimits:o});return this.device=c,this.queue=c.queue,this.limits=c.limits,c.lost.then(e=>console.error(`WebGPU device lost:`,e.message)),c.addEventListener&&c.addEventListener(`uncapturederror`,e=>console.error(`WebGPU:`,e.error.message.split(`
`).slice(0,6).join(`
`))),e&&!n&&(this.canvas=e,this.context=e.getContext(`webgpu`),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:c,format:this.format,alphaMode:`opaque`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let e=this.device,t=t=>e.createSampler(t),n={magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`};this.samplers={linearRepeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),linearClamp:t({...n,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),linearMirror:t({...n,addressModeU:`mirror-repeat`,addressModeV:`mirror-repeat`,addressModeW:`mirror-repeat`}),anisoRepeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,maxAnisotropy:8}),aniso4Repeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,maxAnisotropy:4}),aniso16Repeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,maxAnisotropy:16}),anisoClamp:t({...n,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),nearestClamp:t({magFilter:`nearest`,minFilter:`nearest`,mipmapFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),nearestRepeat:t({magFilter:`nearest`,minFilter:`nearest`,mipmapFilter:`nearest`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),shadow:t({magFilter:`linear`,minFilter:`linear`,compare:`less`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||=this.device.createCommandEncoder(),this.encoder},submit(){if(!this.encoder)return;let e=this._submitHooks;this._submitHooks=[];for(let t of e)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of e)t.after&&t.after()},onSubmit(e,t){this._submitHooks.push({before:e,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(e){return this._async(e,`render`)},computePipeline(e){return this._async(e,`compute`)},_async(e,t){let n={pipeline:null,label:e.label,desc:e,kind:t,failed:!1},r=Promise.resolve().then(()=>{if(!n.pipeline)return(t===`render`?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,e).then(e=>{n.pipeline||=e,n.desc=null},t=>{n.failed=!0,console.error(`WebGPU: pipeline "${e.label}" failed: ${t.message.split(`
`).slice(0,6).join(`
`)}`)})}).finally(()=>this._pending.delete(r));return this._pending.add(r),n},ready(e){return e.pipeline||e.failed||(this.syncCompiles.push(e.label),e.pipeline=e.kind===`render`?this.device.createRenderPipeline(e.desc):this.device.createComputePipeline(e.desc)),e.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(e,t,n){let r=this.getEncoder().beginComputePass({label:e,timestampWrites:n});t(r),r.end()}},s={r8unorm:{bytes:1,sample:`float`},rg8unorm:{bytes:2,sample:`float`},rgba8unorm:{bytes:4,sample:`float`},"rgba8unorm-srgb":{bytes:4,sample:`float`},bgra8unorm:{bytes:4,sample:`float`},r16float:{bytes:2,sample:`float`},rg16float:{bytes:4,sample:`float`},rgba16float:{bytes:8,sample:`float`},rg11b10ufloat:{bytes:4,sample:`float`},r32float:{bytes:4,sample:`unfilterable-float`},rg32float:{bytes:8,sample:`unfilterable-float`},rgba32float:{bytes:16,sample:`unfilterable-float`},r32uint:{bytes:4,sample:`uint`},rg32uint:{bytes:8,sample:`uint`},rgba32uint:{bytes:16,sample:`uint`},r32sint:{bytes:4,sample:`sint`},r8uint:{bytes:1,sample:`uint`},rgba8uint:{bytes:4,sample:`uint`},depth32float:{bytes:4,sample:`depth`},depth24plus:{bytes:4,sample:`depth`},"depth24plus-stencil8":{bytes:4,sample:`depth`}};function c(e){let t=s[e];if(!t)throw Error(`Unknown texture format `+e);return t}function l(e){let t=c(e).sample;return t===`unfilterable-float`&&o.hasFloat32Filterable?`float`:t}var u=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].includes(t)}removeEventListener(e,t){let n=this._listeners&&this._listeners[e];if(n===void 0)return;let r=n.indexOf(t);r!==-1&&n.splice(r,1)}dispatchEvent(e){let t=this._listeners&&this._listeners[e.type];if(t!==void 0){e.target=this;for(let n of t.slice())n.call(this,e);e.target=null}}},d=class e{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback=f}static slerpFlat(t,n,r,i,a,o,s){let c=new e().fromArray(r,i),l=new e().fromArray(a,o);c.slerp(l,s).toArray(t,n)}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new e(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos(n/2),s=Math.cos(r/2),c=Math.cos(i/2),l=Math.sin(n/2),u=Math.sin(r/2),d=Math.sin(i/2);switch(a){case`XYZ`:this._x=l*s*c+o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c-l*u*d;break;case`YXZ`:this._x=l*s*c+o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c+l*u*d;break;case`ZXY`:this._x=l*s*c-o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c-l*u*d;break;case`ZYX`:this._x=l*s*c-o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c+l*u*d;break;case`YZX`:this._x=l*s*c+o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c-l*u*d;break;case`XZY`:this._x=l*s*c-o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c+l*u*d;break;default:throw Error(`Quaternion.setFromEuler: unknown order `+a)}return t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.x*t.x+e.y*t.y+e.z*t.z+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(e)))))}rotateTowards(e,t){let n=this.angleTo(e);return n===0?this:this.slerp(e,Math.min(1,t/n))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z,s=e._x,c=e._y,l=e._z,u=e._w;if(o<0&&(s=-s,c=-c,l=-l,u=-u,o=-o),o>=1)return this;let d=1-o*o;if(d<=2**-52){let e=1-t;return this._w=e*a+t*u,this._x=e*n+t*s,this._y=e*r+t*c,this._z=e*i+t*l,this.normalize()}let f=Math.sqrt(d),p=Math.atan2(f,o),m=Math.sin((1-t)*p)/f,h=Math.sin(t*p)/f;return this._w=a*m+u*h,this._x=n*m+s*h,this._y=r*m+c*h,this._z=i*m+l*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this.set(e.getX(t),e.getY(t),e.getZ(t),e.getW(t))}_onChange(e){return this._onChangeCallback=e,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function f(){}d.prototype.isQuaternion=!0;var p=new d,m=class e{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){return e===0?this.x=t:e===1?this.y=t:this.z=t,this}getComponent(e){return e===0?this.x:e===1?this.y:this.z}clone(){return new e(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}applyEuler(e){return this.applyQuaternion(p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){let t=this.dot(e)/(e.lengthSq()||1);return this.addScaledVector(e,-t)}reflect(e){return this.addScaledVector(e,-2*this.dot(e))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return t===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(e)/t)))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.set(t,n,r)}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};m.prototype.isVector3=!0;var h=2001,g=new m,_=new m,v=new m,y=new m,b=new d,x=new m(1,1,1),S=new m,C=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)t[e]=n[e];return this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1)}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1)}extractRotation(e){let t=this.elements,n=e.elements,r=1/g.setFromMatrixColumn(e,0).length(),i=1/g.setFromMatrixColumn(e,1).length(),a=1/g.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){return this.compose(S,b.setFromEuler(e,!1),x)}makeRotationFromQuaternion(e){return this.compose(S,e,x)}lookAt(e,t,n){let r=this.elements;return y.subVectors(e,t),y.lengthSq()===0&&(y.z=1),y.normalize(),_.crossVectors(n,y),_.lengthSq()===0&&(Math.abs(n.z)===1?y.x+=1e-4:y.z+=1e-4,y.normalize(),_.crossVectors(n,y)),_.normalize(),v.crossVectors(y,_),r[0]=_.x,r[4]=v.x,r[8]=y.x,r[1]=_.y,r[5]=v.y,r[9]=y.y,r[2]=_.z,r[6]=v.z,r[10]=y.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],te=r[9],E=r[13],ne=r[2],D=r[6],re=r[10],ie=r[14],ae=r[3],O=r[7],oe=r[11],se=r[15];return i[0]=a*x+o*T+s*ne+c*ae,i[4]=a*S+o*ee+s*D+c*O,i[8]=a*C+o*te+s*re+c*oe,i[12]=a*w+o*E+s*ie+c*se,i[1]=l*x+u*T+d*ne+f*ae,i[5]=l*S+u*ee+d*D+f*O,i[9]=l*C+u*te+d*re+f*oe,i[13]=l*w+u*E+d*ie+f*se,i[2]=p*x+m*T+h*ne+g*ae,i[6]=p*S+m*ee+h*D+g*O,i[10]=p*C+m*te+h*re+g*oe,i[14]=p*w+m*E+h*ie+g*se,i[3]=_*x+v*T+y*ne+b*ae,i[7]=_*S+v*ee+y*D+b*O,i[11]=_*C+v*te+y*re+b*oe,i[15]=_*w+v*E+y*ie+b*se,this}multiplyScalar(e){let t=this.elements;for(let n=0;n<16;n++)t[n]*=e;return this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=d*g-f*h,v=u*g-f*m,y=u*h-d*m,b=l*g-f*p,x=l*h-d*p,S=l*m-u*p;return t*(o*_-s*v+c*y)-n*(a*_-s*b+c*x)+r*(a*v-o*b+c*S)-i*(a*y-o*x+s*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,te=u*g-f*m,E=d*g-f*h,ne=_*E-v*te+y*ee+b*T-x*w+S*C;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/ne;return e[0]=(o*E-s*te+c*ee)*D,e[1]=(r*te-n*E-i*ee)*D,e[2]=(m*S-h*x+g*b)*D,e[3]=(d*x-u*S-f*b)*D,e[4]=(s*T-a*E-c*w)*D,e[5]=(t*E-r*T+i*w)*D,e[6]=(h*y-p*S-g*v)*D,e[7]=(l*S-d*y+f*v)*D,e[8]=(a*te-o*T+c*C)*D,e[9]=(n*T-t*te-i*C)*D,e[10]=(p*x-m*y+g*_)*D,e[11]=(u*y-l*x-f*_)*D,e[12]=(o*w-a*ee-s*C)*D,e[13]=(t*ee-n*w+r*C)*D,e[14]=(m*v-p*b-h*_)*D,e[15]=(l*b-u*v+d*_)*D,this}scale(e){let t=this.elements;return t[0]*=e.x,t[4]*=e.y,t[8]*=e.z,t[1]*=e.x,t[5]*=e.y,t[9]*=e.z,t[2]*=e.x,t[6]*=e.y,t[10]*=e.z,t[3]*=e.x,t[7]*=e.y,t[11]*=e.z,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1)}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1)}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1)}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1)}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1)}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1)}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Math.hypot(r[0],r[1],r[2]),a=Math.hypot(r[4],r[5],r[6]),o=Math.hypot(r[8],r[9],r[10]);this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14];let s=w.copy(this),c=s.elements,l=1/i,u=1/a,d=1/o;return c[0]*=l,c[1]*=l,c[2]*=l,c[4]*=u,c[5]*=u,c[6]*=u,c[8]*=d,c[9]*=d,c[10]*=d,t.setFromRotationMatrix(s),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=h,s=!0){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m,g=a===1/0;if(s){if(o!==2001)throw Error(`Matrix4.makePerspective: reversed depth requires WebGPU clip space`);p=g?0:i/(a-i),m=g?i:a*i/(a-i)}else o===2001?(p=g?-1:-a/(a-i),m=g?-i:-a*i/(a-i)):(p=g?-1:-(a+i)/(a-i),m=g?-2*i:-2*a*i/(a-i));return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=h,s=!0){let c=this.elements,l=1/(t-e),u=1/(n-r),d=1/(a-i),f=(t+e)*l,p=(n+r)*u,m,g;return s?(m=a*d,g=d):o===2001?(m=-i*d,g=-d):(m=-(a+i)*d,g=-2*d),c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){for(let t=0;t<16;t++)if(this.elements[t]!==e.elements[t])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;for(let r=0;r<16;r++)e[t+r]=n[r];return e}};C.prototype.isMatrix4=!0;var w=new C,T=new C,ee=new d,te=e=>Math.max(-1,Math.min(1,e)),E=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this._x=t,this._y=n,this._z=r,this._order=i,this._onChangeCallback=ne}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new e(this._x,this._y,this._z,this._order)}copy(e){return this.set(e._x,e._y,e._z,e._order)}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10],p=.9999999;switch(t){case`XYZ`:this._y=Math.asin(te(o)),Math.abs(o)<p?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-te(l)),Math.abs(l)<p?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(te(d)),Math.abs(d)<p?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-te(u)),Math.abs(u)<p?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(te(s)),Math.abs(s)<p?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-te(a)),Math.abs(a)<p?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:throw Error(`Euler.setFromRotationMatrix: unknown order `+t)}return this._order=t,n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return T.makeRotationFromQuaternion(e),this.setFromRotationMatrix(T,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ee.setFromEuler(this),this.setFromQuaternion(ee,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function ne(){}E.DEFAULT_ORDER=`XYZ`,E.prototype.isEuler=!0;var D=class e{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)t[e]=n[e];return this}clone(){return new e().fromArray(this.elements)}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10])}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;for(let n=0;n<9;n++)t[n]*=e;return this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}makeTranslation(e,t){return e.isVector2&&(t=e.y,e=e.x),this.set(1,0,e,0,1,t,0,0,1)}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1)}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1)}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1)}scale(e,t){return this.premultiply(re.makeScale(e,t))}rotate(e){return this.premultiply(re.makeRotation(-e))}translate(e,t){return this.premultiply(re.makeTranslation(e,t))}equals(e){for(let t=0;t<9;t++)if(this.elements[t]!==e.elements[t])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){for(let n=0;n<9;n++)e[t+n]=this.elements[n];return e}};D.prototype.isMatrix3=!0;var re=new D,ie=Math.PI/180,ae=180/Math.PI,O=[];for(let e=0;e<256;e++)O[e]=(e<16?`0`:``)+e.toString(16);function oe(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(O[e&255]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[t&255]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[n&63|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[r&255]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}var se=(e,t,n)=>Math.max(t,Math.min(n,e)),ce=(e,t)=>(e%t+t)%t,le=(e,t,n,r,i)=>r+(e-t)*(i-r)/(n-t),ue=(e,t,n)=>e===t?0:(n-e)/(t-e),de=(e,t,n)=>(1-n)*e+n*t,fe=(e,t,n,r)=>de(e,t,1-Math.exp(-n*r)),pe=(e,t=1)=>t-Math.abs(ce(e,t*2)-t);function me(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function he(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}var ge=(e,t)=>e+Math.floor(Math.random()*(t-e+1)),_e=(e,t)=>e+Math.random()*(t-e),ve=e=>e*(.5-Math.random()),ye=1234567;function be(e){e!==void 0&&(ye=e);let t=ye+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var xe=e=>e*ie,Se=e=>e*ae,Ce=e=>!(e&e-1)&&e!==0,we=e=>2**Math.ceil(Math.log(e)/Math.LN2),Te=e=>2**Math.floor(Math.log(e)/Math.LN2);function Ee(e,t){switch(t.constructor){case Float32Array:case Float64Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:return e}}function De(e,t){switch(t.constructor){case Float32Array:case Float64Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:return e}}var Oe={normalize:De,denormalize:Ee,DEG2RAD:ie,RAD2DEG:ae,generateUUID:oe,clamp:se,euclideanModulo:ce,mapLinear:le,inverseLerp:ue,lerp:de,damp:fe,pingpong:pe,smoothstep:me,smootherstep:he,randInt:ge,randFloat:_e,randFloatSpread:ve,seededRandom:be,degToRad:xe,radToDeg:Se,isPowerOfTwo:Ce,ceilPowerOfTwo:we,floorPowerOfTwo:Te},ke=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ae=0,je=new m,Me=new d,Ne=new C,Pe=new m,Fe=new m,Ie=new m,Le=new d,Re=new m(1,0,0),ze=new m(0,1,0),Be=new m(0,0,1),Ve={type:`added`},He={type:`removed`},Ue={type:`childadded`,child:null},We={type:`childremoved`,child:null},Ge=class e extends u{constructor(){super(),Object.defineProperty(this,"id",{value:Ae++}),this.uuid=oe(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new m,n=new E,r=new d,i=new m(1,1,1);n._onChange(()=>r.setFromEuler(n,!1)),r._onChange(()=>n.setFromQuaternion(r,void 0,!1)),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new C},normalMatrix:{value:new D}}),this.matrix=new C,this.matrixWorld=new C,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ke,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.userData={}}onBeforeRender(){}onAfterRender(){}onBeforeShadow(){}onAfterShadow(){}dispose(){this.dispatchEvent({type:`dispose`})}applyMatrix4(e){return this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Me.setFromAxisAngle(e,t),this.quaternion.multiply(Me),this}rotateOnWorldAxis(e,t){return Me.setFromAxisAngle(e,t),this.quaternion.premultiply(Me),this}rotateX(e){return this.rotateOnAxis(Re,e)}rotateY(e){return this.rotateOnAxis(ze,e)}rotateZ(e){return this.rotateOnAxis(Be,e)}translateOnAxis(e,t){return je.copy(e).applyQuaternion(this.quaternion),this.position.add(je.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Re,e)}translateY(e){return this.translateOnAxis(ze,e)}translateZ(e){return this.translateOnAxis(Be,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ne.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pe.copy(e):Pe.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fe.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ne.lookAt(Fe,Pe,this.up):Ne.lookAt(Pe,Fe,this.up),this.quaternion.setFromRotationMatrix(Ne),r&&(Ne.extractRotation(r.matrixWorld),Me.setFromRotationMatrix(Ne),this.quaternion.premultiply(Me.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this||e&&e.isObject3D&&(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ve),Ue.child=e,this.dispatchEvent(Ue),Ue.child=null),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(He),We.child=e,this.dispatchEvent(We),We.child=null),this}removeFromParent(){return this.parent!==null&&this.parent.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ne.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ne.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ne),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ve),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n of this.children){let r=n.getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);for(let r of this.children)r.getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fe,e,Ie),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fe,Le,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(n===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(n.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].matrixWorldAutoUpdate===!0&&e[t].updateWorldMatrix(!1,!0)}}clone(e){return new this.constructor().copy(this,e)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,t.onBeforeRender!==e.prototype.onBeforeRender&&(this.onBeforeRender=t.onBeforeRender),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let e of t.children)this.add(e.clone());return this}};Ge.DEFAULT_UP=new m(0,1,0),Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,Ge.prototype.isObject3D=!0;var k=class e{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){return e===0?this.x=t:this.y=t,this}getComponent(e){return e===0?this.x:this.y}clone(){return new e(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return t===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(e)/t)))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};k.prototype.isVector2=!0;var Ke=new m,qe=new k,Je=new k,Ye=class extends Ge{constructor(){super(),this.type=`Camera`,this.matrixWorldInverse=new C,this.projectionMatrix=new C,this.projectionMatrixInverse=new C,this.coordinateSystem=h,this.reversedDepth=!0}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this.reversedDepth=e.reversedDepth,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Ye.prototype.isCamera=!0;function Xe(e,t,n,r,i,a,o){e.view===null&&(e.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1});let s=e.view;s.enabled=!0,s.fullWidth=t,s.fullHeight=n,s.offsetX=r,s.offsetY=i,s.width=a,s.height=o,e.updateProjectionMatrix()}var Ze=class extends Ye{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.infiniteFar=!1,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.infiniteFar=e.infiniteFar,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ae*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){return .5*this.getFilmHeight()/Math.tan(ie*.5*this.fov)}getEffectiveFOV(){return ae*2*Math.atan(Math.tan(ie*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ke.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ke.x,Ke.y).multiplyScalar(-e/Ke.z),Ke.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ke.x,Ke.y).multiplyScalar(-e/Ke.z)}getViewSize(e,t){return this.getViewBounds(e,qe,Je),t.subVectors(Je,qe)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,Xe(this,e,t,n,r,i,a)}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ie*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(a!==null&&a.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth());let s=this.infiniteFar?1/0:this.far;this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,s,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};Ze.prototype.isPerspectiveCamera=!0;var Qe=class extends Ye{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){Xe(this,e,t,n,r,i,a)}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t,c=this.view;if(c!==null&&c.enabled){let e=(this.right-this.left)/c.fullWidth/this.zoom,t=(this.top-this.bottom)/c.fullHeight/this.zoom;i+=e*c.offsetX,a=i+e*c.width,o-=t*c.offsetY,s=o-t*c.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};Qe.prototype.isOrthographicCamera=!0;var $e=class extends Ge{constructor(){super(),this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new E,this.environmentIntensity=1,this.environmentRotation=new E,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),this.background=e.background,this.environment=e.environment,this.fog=e.fog,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),this.environmentIntensity=e.environmentIntensity,this.overrideMaterial=e.overrideMaterial,this.matrixAutoUpdate=e.matrixAutoUpdate,this}};$e.prototype.isScene=!0;var et=()=>typeof performance<`u`?performance.now():Date.now(),tt=class{constructor(){this._startTime=et(),this._previousTime=0,this._currentTime=0,this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=()=>{e.hidden===!1&&this.reset()},e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=et()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?et():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},nt={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function rt(e){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(e);if(!t||!nt[t[1]])throw Error(`Unsupported uniform type `+e);let n=nt[t[1]],r=t[2]?Number(t[2]):0;if(r&&n.align<16)throw Error(`uniform array ${e}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:n,count:r}}function it(e,t,n,r,i,a){let{base:o}=i,s=o.int?n:o.uint?t:e;if(typeof a==`number`||typeof a==`boolean`)s[r]=Number(a);else if(a!=null){if(a.isMatrix4||a.isMatrix3){let t=a.elements;if(o.mat3){if(t.length===9)for(let n=0;n<3;n++)for(let i=0;i<3;i++)e[r+n*4+i]=t[n*3+i];else for(let n=0;n<3;n++)for(let i=0;i<3;i++)e[r+n*4+i]=t[n*4+i]}else for(let n=0;n<16;n++)e[r+n]=t[n]}else if(a.isColor)s[r]=a.r,s[r+1]=a.g,s[r+2]=a.b,o.n===4&&(s[r+3]=1);else if(a.isVector2)s[r]=a.x,s[r+1]=a.y;else if(a.isVector3)s[r]=a.x,s[r+1]=a.y,s[r+2]=a.z;else if(a.isVector4||a.isQuaternion)s[r]=a.x,s[r+1]=a.y,s[r+2]=a.z,s[r+3]=a.w;else if(ArrayBuffer.isView(a)||Array.isArray(a))for(let e=0;e<Math.min(a.length,o.n);e++)s[r+e]=a[e];else throw Error(`Cannot write uniform value `+a)}}var at=0,ot=class{constructor(e,t,{label:n}={}){this.structName=e,this.label=n||e,this.id=at++,this.layout={},this.fields={},this.order=[];let r=0,i=16;for(let e in t){let n=t[e],a=Array.isArray(n)?n[0]:n,o=Array.isArray(n)?n[1]:void 0,s=rt(a),c=s.base.align;i=Math.max(i,c),r=Math.ceil(r/c)*c;let l=s.count?Math.ceil(s.base.size/16)*16:s.base.size,u=s.count?l*s.count:s.base.size;this.layout[e]={offset:r,type:s,typeStr:a,stride:l,size:u},this.order.push(e),this.fields[e]={value:o===void 0?st(s):o},r+=u}this.byteLength=Math.max(16,Math.ceil(r/i)*i),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(e,t)=>a.fields[t]&&a.fields[t].value,set:(e,t,n)=>(a.set(t,n),!0)})}get wgsl(){let e=`struct ${this.structName} {\n`;for(let t of this.order){let{type:n}=this.layout[t];e+=n.count?`\t${t}: array<${n.name}, ${n.count}>,\n`:`\t${t}: ${n.name},\n`}return e+`};
`}set(e,t){let n=this.fields[e];if(!n)throw Error(`${this.structName}: no uniform ${e}`);n.value&&typeof n.value==`object`&&!Array.isArray(n.value)&&n.value.copy&&t&&t.constructor===n.value.constructor?n.value.copy(t):n.value=t}get(e){return this.fields[e].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:e,u32:t,i32:n,fields:r}=this,i=this._plan||this._makePlan();for(let a=0;a<i.length;a++){let{name:o,o:s,type:c,stride:l,count:u,n:d}=i[a],f=r[o].value;if(typeof f==`number`)(c.base.int?n:c.base.uint?t:e)[s]=f;else if(u){if(!f)continue;if(typeof f[0]==`number`){let r=c.base.int?n:c.base.uint?t:e,i=Math.min(u,f.length/d);for(let e=0;e<i;e++){let t=s+e*l,n=e*d,i=Math.min(d,f.length-n);for(let e=0;e<i;e++)r[t+e]=f[n+e]}}else{let r=Math.min(u,f.length);for(let i=0;i<r;i++)it(e,t,n,s+i*l,c,f[i])}}else it(e,t,n,s,c,f)}}_makePlan(){return this._plan=this.order.map(e=>{let{offset:t,type:n,stride:r}=this.layout[e];return{name:e,o:t/4,type:n,stride:r/4,count:n.count,n:n.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=o.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(0xffffffff)),this.buffer}upload(e){if(e!==void 0&&e===this._token&&this.buffer)return this.buffer;this._token=e;let t=this.getBuffer();this._pack();let n=this.u32,r=this._last,i=!1;for(let e=0;e<n.length;e++)if(n[e]!==r[e]){i=!0;break}return i&&(r.set(n),o.queue.writeBuffer(t,0,this.data)),t}};function st(e){return e.count?null:e.base.n===1?0:Array(e.base.n).fill(0)}var ct=[[`smpLinearRepeat`,`linearRepeat`,`filtering`],[`smpLinearClamp`,`linearClamp`,`filtering`],[`smpLinearMirror`,`linearMirror`,`filtering`],[`smpAnisoRepeat`,`anisoRepeat`,`filtering`],[`smpAnisoClamp`,`anisoClamp`,`filtering`],[`smpAniso4Repeat`,`aniso4Repeat`,`filtering`],[`sAniso`,`aniso16Repeat`,`filtering`],[`smpNearestClamp`,`nearestClamp`,`non-filtering`],[`smpNearestRepeat`,`nearestRepeat`,`non-filtering`],[`smpShadow`,`shadow`,`comparison`]],lt=0,A=class{constructor({name:e,deps:t=[],code:n=``,bindings:r={},uniforms:i=null,uniformName:a=null}){this.id=lt++,this.name=e||`module`+this.id,this.deps=t.filter(Boolean),this.code=n,this.bindings={...r},i&&(this.bindings[a||ut(i.structName)]={uniform:i}),this.isShaderModule=!0}};function ut(e){return e[0].toLowerCase()+e.slice(1)}function dt(e){let t=[],n=new Set,r=e=>{if(e&&!n.has(e)){n.add(e);for(let t of e.deps)r(t);t.push(e)}};for(let t of e)r(t);return t}function ft(e,t={}){let n=e.split(`
`),r=[],i=[],a=()=>i.length===0||i[i.length-1].active,o=e=>{e=e.trim();let n;if(n=/^!\s*(\w+)$/.exec(e))return!pt(t[n[1]]);if(n=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(e)){let e=t[n[1]],r=n[3].replace(/^['"]|['"]$/g,``);switch(!isNaN(Number(r))&&typeof e==`number`&&(r=Number(r)),n[2]){case`==`:return e==r;case`!=`:return e!=r;case`>=`:return e>=r;case`<=`:return e<=r;case`>`:return e>r;case`<`:return e<r}}return/\|\|/.test(e)?e.split(`||`).some(e=>o(e)):/&&/.test(e)?e.split(`&&`).every(e=>o(e)):pt(t[e])};for(let e of n){let n=e.trim(),s;if(s=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(n)){let e=a(),n;n=s[1]===`ifdef`?t[s[2].trim()]!==void 0:s[1]===`ifndef`?t[s[2].trim()]===void 0:o(s[2]),i.push({active:e&&n,taken:n,parent:e})}else if(s=/^#elif\s+(.*)$/.exec(n)){let e=i[i.length-1],t=!e.taken&&o(s[1]);e.active=e.parent&&t,e.taken=e.taken||t}else if(n===`#else`){let e=i[i.length-1];e.active=e.parent&&!e.taken,e.taken=!0}else n===`#endif`?i.pop():a()&&r.push(e)}if(i.length)throw Error(`preprocess: unterminated #if`);return r.join(`
`)}function pt(e){return e!=null&&e!==!1&&e!==0&&e!==`0`}function mt(e){return typeof e==`function`?e():e}function ht(e,t,n){let r=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,i=n===`compute`?GPUShaderStage.COMPUTE:r;if(t.uniform){let n=t.uniform;return{layout:{visibility:i,buffer:{type:`uniform`}},decl:`var<uniform> ${e}: ${n.structName};`,struct:n}}if(t.uniformBuffer)return{layout:{visibility:i,buffer:{type:`uniform`}},decl:`var<uniform> ${e}: ${t.wgslType};`};if(t.storage){let a=mt(t.storage),o=t.access||`read`,s=t.wgslType||`array<${t.type||a.type}>`;return{layout:{visibility:n===`compute`?i:o===`read`?r:GPUShaderStage.FRAGMENT,buffer:{type:o===`read`?`read-only-storage`:`storage`}},decl:`var<storage, ${o===`read`?`read`:`read_write`}> ${e}: ${s};`}}if(t.storageTexture){let r=mt(t.storageTexture),a=t.access||`write`,o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:n===`compute`?i:GPUShaderStage.FRAGMENT,storageTexture:{access:a===`write`?`write-only`:a===`read`?`read-only`:`read-write`,format:r.format,viewDimension:o}},decl:`var ${e}: texture_storage_${o.replace(`-`,`_`)}<${r.format}, ${a}>;`}}if(t.texture){let n=mt(t.texture),r=t.viewDimension||t.view?.dimension||n.defaultViewDimension,a=t.sampleType||n.sampleType,o=t.wgslType||n.wgslType(r);return t.sampleType===`unfilterable-float`&&n.isDepth&&(o=`texture_${r.replace(`-`,`_`)}<f32>`),{layout:{visibility:i,texture:{sampleType:a,viewDimension:r,multisampled:n.sampleCount>1}},decl:`var ${e}: ${o};`}}if(t.sampler)return{layout:{visibility:i,sampler:{type:t.samplerType||`filtering`}},decl:`var ${e}: ${t.samplerType===`comparison`?`sampler_comparison`:`sampler`};`};throw Error(`binding ${e}: unknown spec`)}function gt(e){if(e.uniform)return{buffer:e.uniform.getBuffer()};if(e.uniformBuffer)return{buffer:mt(e.uniformBuffer)};if(e.storage){let t=mt(e.storage),n=t.getGPU?t.getGPU():t;return e.offset===void 0?{buffer:n}:{buffer:n,offset:e.offset,size:e.size}}if(e.storageTexture)return mt(e.storageTexture).view(e.view||{dimension:e.viewDimension||mt(e.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:e.mip||0});if(e.texture){let t=mt(e.texture);return e.view||e.viewDimension?t.view({...e.view||{},dimension:e.viewDimension||e.view.dimension}):t.view()}if(e.sampler)return typeof e.sampler==`string`?o.samplers[e.sampler]:e.sampler;throw Error(`unknown binding`)}var _t=0,vt=1,yt=2,bt=3,xt=4;function St(e){return e.uniform?_t:e.uniformBuffer?vt:e.storage?yt:e.storageTexture||e.texture?bt:xt}var Ct=4,wt=new Map;function Tt(e,t){let n=JSON.stringify(e),r=wt.get(n);return r||(r=o.device.createBindGroupLayout({label:t,entries:e}),wt.set(n,r)),r}var Et=class{constructor(e,t,n=`bindings`,r=null,i=null){if(this.label=n,this.stage=t,this.names=Object.keys(e),this.specs=e,this.described=this.names.map(n=>ht(n,e[n],t)),r)for(let e=0;e<this.names.length;e++){let t=this.described[e].layout,n=r[this.names[e]];n===`fragment`&&t.visibility&GPUShaderStage.FRAGMENT&&(t.visibility=GPUShaderStage.FRAGMENT),n===`vertex`&&t.visibility&GPUShaderStage.VERTEX&&(t.visibility=GPUShaderStage.VERTEX)}if(i)for(let e=0;e<this.names.length;e++){let t=this.described[e];i.has(this.names[e])&&(t.layout.buffer={type:`read-only-storage`},t.decl=t.decl.replace(/^var<uniform>/,`var<storage, read>`))}this.layout=Tt(this.described.map((e,t)=>({binding:t,...e.layout})),n),this.group=null;let a=this.names.length;this._specs=this.names.map(t=>e[t]),this._kinds=this._specs.map(St),this._blocks=this._specs.filter(e=>e.uniform).map(e=>e.uniform),this._objs=Array(a).fill(null),this._vers=Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(e){return this.described.map((t,n)=>`@group(${e}) @binding(${n}) ${t.decl}`).join(`
`)}structs(){let e=[];for(let t of this.described)t.struct&&!e.includes(t.struct)&&e.push(t.struct);return e}getBindGroup(e){if(e!==void 0&&e===this._token&&this.group)return this.group;this._token=e;let t=this._specs,n=this._kinds,r=this._objs,i=this._vers,a=t.length;for(let e=0;e<a;e++){let a=t[e],o=null,s=0;switch(n[e]){case _t:o=a.uniform;break;case vt:o=mt(a.uniformBuffer);break;case yt:o=mt(a.storage),o.getGPU&&(o.getGPU(),s=o.version);break;case bt:o=mt(a.storageTexture||a.texture),o&&o.getGPU&&(o.getGPU(),s=o.version);break;default:o=a.sampler}r[e]=o,i[e]=s}let s=this._blocks;for(let t=0;t<s.length;t++)s[t].upload(e);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let e=0;e<c.length;e++){let t=c[e];if(t!==this._entry&&this._matches(t))return this._entry=t,this.group=t.group,this.group}let l=Array(a);for(let e=0;e<a;e++)l[e]={binding:e,resource:gt(t[e])};return this.group=o.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:r.slice(),vers:i.slice(),group:this.group},c.unshift(this._entry),c.length>Ct&&c.pop(),this.group}_matches(e){let t=this._objs,n=this._vers,r=e.objs,i=e.vers;for(let e=0;e<t.length;e++)if(t[e]!==r[e]||n[e]!==i[e])return!1;return!0}},Dt=null,Ot=null;function kt(e){Dt=e,Ot=null}function At(e){if(Ot||={},!Ot[e]){let t={frame:{uniform:Dt}};for(let[e,n,r]of ct)t[e]={sampler:n,samplerType:r};Ot[e]=new Et(t,e,`group0-`+e)}return Ot[e]}var jt=new WeakMap;function Mt(e,t=`render`){if(e===Dt)return At(t);let n=jt.get(e);if(n||jt.set(e,n={}),!n[t]){let r={frame:{uniform:e}};for(let[e,t,n]of ct)r[e]={sampler:t,samplerType:n};n[t]=new Et(r,t,`group0-`+e.label)}return n[t]}function Nt({modules:e=[],bindings:t={},code:n=``,defines:r={},stage:i=`render`,label:a=`shader`,header:s=``}){let c=dt(e),l={};for(let e of c)for(let t in e.bindings){if(l[t]&&l[t]!==e.bindings[t]&&!Ft(l[t],e.bindings[t]))throw Error(`${a}: binding ${t} declared twice (${e.name})`);l[t]=e.bindings[t]}for(let e in t)l[e]=t[e];let u=null,d=null;if(i===`render`&&/@vertex\s+fn\s+vs\b/.test(n)){let e=``;for(let t of c)e+=t.code+`
`;let t=ft(e+n,r),i=Pt(t,`vs`),a=/@fragment\s+fn\s+fs\b/.test(t)?Pt(t,`fs`):null;u={};for(let e in l)!i.has(e)&&(!a||a.has(e))?u[e]=`fragment`:a&&!a.has(e)&&i.has(e)&&(u[e]=`vertex`);d=new Set;let s=o.limits||{},f=(s.maxUniformBuffersPerShaderStage||12)-2,p={vertex:s.maxStorageBuffersInVertexStage??4,fragment:s.maxStorageBuffersInFragmentStage??s.maxStorageBuffersPerShaderStage??8},m=(e,t)=>!u[e]||u[e]===t;for(let e of[`fragment`,`vertex`]){let t=Object.keys(l).filter(t=>l[t].uniform&&m(t,e)&&!d.has(t)),n=Object.keys(l).filter(t=>(l[t].storage||d.has(t))&&m(t,e)).length;t.sort((t,n)=>(u[t]===e?0:1)-(u[n]===e?0:1));let r=t.length;for(let i of t){if(r<=f||n>=p[e])break;d.add(i),n++,r--}}}let f=new Et(l,i,a+`.g1`,u,d),p=At(i),m=[...new Set([...p.structs(),...f.structs()])],h=``;o.features.has(`shader-f16`)&&r.F16&&(h+=`enable f16;
`),r.CLIP_DISTANCES&&(h+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(s)||(h+=`diagnostic( off, derivative_uniformity );
`),h+=s,h+=m.map(e=>e.wgsl).join(`
`)+`
`,h+=p.declarations(0)+`
`,h+=f.declarations(1)+`
`;for(let e of c)h+=`// ---- ${e.name}\n${e.code}\n`;return h+=n,{code:ft(h,r),bindings:f,group0:p,modules:c}}function Pt(e,t){let n=new Map,r=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,i;for(;i=r.exec(e);){let a=e.indexOf(`{`,i.index);if(a<0)break;let o=0,s=a;for(;s<e.length;s++){let t=e[s];if(t===`{`)o++;else if(t===`}`&&--o===0)break}/@(vertex|fragment|compute)[^;{}]*$/.test(e.slice(Math.max(0,i.index-80),i.index))&&i[1]!==t||n.set(i[1],e.slice(i.index,s+1)),r.lastIndex=s+1}let a=new Set,o=[t],s=new Set;for(;o.length;){let e=o.pop();if(!s.has(e)&&n.has(e)){s.add(e);for(let t of n.get(e).match(/[A-Za-z_]\w*/g)||[])a.add(t),n.has(t)&&!s.has(t)&&o.push(t)}}return a}function Ft(e,t){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&n.every(n=>e[n]===t[n])}var It=new Map;function Lt(e,t){let n=It.get(e);return n||(n=o.device.createShaderModule({label:t,code:e}),It.set(e,n),n.getCompilationInfo&&n.getCompilationInfo().then(n=>{let r=n.messages.filter(e=>e.type===`error`);if(!r.length)return;let i=e.split(`
`);for(let e of r){let n=Math.max(0,e.lineNum-4),r=Math.min(i.length,e.lineNum+2),a=i.slice(n,r).map((t,r)=>`${n+r+1}${n+r+1===e.lineNum?`>`:` `} ${t}`).join(`
`);console.error(`WGSL error in ${t} (${e.lineNum}:${e.linePos}): ${e.message}\n${a}`)}}),n)}var j=new A({name:`common`,code:`
const PI: f32 = 3.141592653589793;
const TWO_PI: f32 = 6.283185307179586;
const INV_PI: f32 = 0.3183098861837907;
const EPS: f32 = 1e-5;

fn sat( x: f32 ) -> f32 { return clamp( x, 0.0, 1.0 ); }
fn sat3( x: vec3f ) -> vec3f { return clamp( x, vec3f( 0.0 ), vec3f( 1.0 ) ); }
fn pow2( x: f32 ) -> f32 { return x * x; }
fn pow4( x: f32 ) -> f32 { let y = x * x; return y * y; }
fn pow5( x: f32 ) -> f32 { let y = x * x; return y * y * x; }
fn luminance( c: vec3f ) -> f32 { return dot( c, vec3f( 0.2126, 0.7152, 0.0722 ) ); }
fn remap( x: f32, a: f32, b: f32, c: f32, d: f32 ) -> f32 { return c + ( x - a ) * ( d - c ) / ( b - a ); }
fn remapClamp( x: f32, a: f32, b: f32, c: f32, d: f32 ) -> f32 { return mix( c, d, sat( ( x - a ) / ( b - a ) ) ); }
fn rotate2( v: vec2f, a: f32 ) -> vec2f { let c = cos( a ); let s = sin( a ); return vec2f( c * v.x - s * v.y, s * v.x + c * v.y ); }

// ---- depth (reversed-Z: 1 at the near plane, 0 at far / infinity)

// positive view-space distance along the view axis from a depth-buffer value
fn viewDepth( d: f32 ) -> f32 {
	let v = frame.invProj * vec4f( 0.0, 0.0, d, 1.0 );
	return - v.z / v.w;
}

// uv (0..1, y down) + depth -> world / view position
fn ndcFromUv( uv: vec2f, d: f32 ) -> vec4f { return vec4f( uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, d, 1.0 ); }
fn worldFromDepth( uv: vec2f, d: f32 ) -> vec3f {
	let p = frame.invViewProj * ndcFromUv( uv, d );
	return p.xyz / p.w;
}
fn viewFromDepth( uv: vec2f, d: f32 ) -> vec3f {
	let p = frame.invProj * ndcFromUv( uv, d );
	return p.xyz / p.w;
}
// ramnet: floating origin
// world direction of the camera ray through uv. Built from the camera's own frame ( invProj, then the rotation of
// invView ) rather than invViewProj minus cameraPos: that difference of two nearly equal positions lost the direction
// to f32 rounding far from the world origin ( pixels of error at r ~ 1000 ). jitter is the NDC offset baked into viewProj.
fn viewRay( uv: vec2f ) -> vec3f {
	let n = ndcFromUv( uv, 0.5 );
	let v = frame.invProj * vec4f( n.xy - frame.jitter, 0.5, 1.0 );
	return normalize( mat3x3f( frame.invView[ 0 ].xyz, frame.invView[ 1 ].xyz, frame.invView[ 2 ].xyz ) * ( v.xyz / v.w ) );
// ramnet: end floating origin
}
// world position -> uv (y down) and depth
fn projectToUv( P: vec3f ) -> vec3f {
	let c = frame.viewProjNoJitter * vec4f( P, 1.0 );
	let n = c.xyz / c.w;
	return vec3f( n.x * 0.5 + 0.5, 0.5 - n.y * 0.5, n.z );
}
fn isSky( d: f32 ) -> bool { return d <= 0.0; }

// ---- hashes

fn pcg( v: u32 ) -> u32 {
	let state = v * 747796405u + 2891336453u;
	let word = ( ( state >> ( ( state >> 28u ) + 4u ) ) ^ state ) * 277803737u;
	return ( word >> 22u ) ^ word;
}
fn pcg3( v0: vec3u ) -> vec3u {
	var v = v0 * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> vec3u( 16u );
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return v;
}
fn u32ToUnit( h: u32 ) -> f32 { return f32( h >> 8u ) * ( 1.0 / 16777216.0 ) + ( 0.5 / 16777216.0 ); }
// float hash in [0, 1) of a float seed (TSL hash())
fn hash11( p: f32 ) -> f32 { return u32ToUnit( pcg( bitcast<u32>( p ) ^ 0x9e3779b9u ) ); }
fn hash21( p: vec2f ) -> f32 { return u32ToUnit( pcg( bitcast<u32>( p.x ) ^ pcg( bitcast<u32>( p.y ) ) ) ); }
fn hash31( p: vec3f ) -> f32 { return u32ToUnit( pcg3( bitcast<vec3u>( p ) ).x ); }
fn hash22( p: vec2f ) -> vec2f {
	let h = pcg3( vec3u( bitcast<vec2u>( p ), 0x51ed270bu ) );
	return vec2f( u32ToUnit( h.x ), u32ToUnit( h.y ) );
}
fn hash33( p: vec3f ) -> vec3f {
	let h = pcg3( bitcast<vec3u>( p ) );
	return vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) );
}
fn hashU( a: u32, b: u32 ) -> f32 { return u32ToUnit( pcg( a ^ pcg( b ) ) ); }
fn ihash3( p: vec3i ) -> vec3u { return pcg3( bitcast<vec3u>( p ) ); }

// Jimenez interleaved gradient noise at a pixel (0..1)
fn interleavedGradientNoise( px: vec2f ) -> f32 { return fract( 52.9829189 * fract( dot( px, vec2f( 0.06711056, 0.00583715 ) ) ) ); }

// i-th of n points of a Vogel disc (unit radius), rotated by phi
fn vogelDiskSample( i: i32, n: i32, phi: f32 ) -> vec2f {
	let r = sqrt( ( f32( i ) + 0.5 ) / f32( n ) );
	let theta = f32( i ) * 2.399963229728653 + phi;
	return vec2f( cos( theta ), sin( theta ) ) * r;
}

// ---- gradient noise: MaterialX (three's MaterialXNoise.js) bit for bit — the same Jenkins
// lookup3 hash, gradients, quintic fade and gradient scales (0.6616 in 2D, 0.982 in 3D), so the
// procedural patterns land where they did in the three.js version.

fn _mxRotl( x: u32, k: u32 ) -> u32 { return ( x << k ) | ( x >> ( 32u - k ) ); }
fn _mxFinal( a0: u32, b0: u32, c0: u32 ) -> u32 {
	var a = a0; var b = b0; var c = c0;
	c ^= b; c -= _mxRotl( b, 14u );
	a ^= c; a -= _mxRotl( c, 11u );
	b ^= a; b -= _mxRotl( a, 25u );
	c ^= b; c -= _mxRotl( b, 16u );
	a ^= c; a -= _mxRotl( c, 4u );
	b ^= a; b -= _mxRotl( a, 14u );
	c ^= b; c -= _mxRotl( b, 24u );
	return c;
}
fn mxHash2( x: i32, y: i32 ) -> u32 { let s = 0xdeadbeefu + ( 2u << 2u ) + 13u; return _mxFinal( s + u32( x ), s + u32( y ), s ); }
fn mxHash3( x: i32, y: i32, z: i32 ) -> u32 { let s = 0xdeadbeefu + ( 3u << 2u ) + 13u; return _mxFinal( s + u32( x ), s + u32( y ), s + u32( z ) ); }
fn _mxGrad2( hash: u32, x: f32, y: f32 ) -> f32 {
	let h = hash & 7u;
	let u = select( y, x, h < 4u );
	let v = 2.0 * select( x, y, h < 4u );
	return select( u, - u, ( h & 1u ) != 0u ) + select( v, - v, ( h & 2u ) != 0u );
}
fn _gradDot3( h: u32, p: vec3f ) -> f32 {
	let hh = h & 15u;
	let u = select( p.y, p.x, hh < 8u );
	let v = select( select( p.z, p.x, hh == 12u || hh == 14u ), p.y, hh < 4u );
	return select( u, - u, ( hh & 1u ) != 0u ) + select( v, - v, ( hh & 2u ) != 0u );
}
fn _fade3( t: vec3f ) -> vec3f { return t * t * t * ( t * ( t * 6.0 - 15.0 ) + 10.0 ); }
fn _h3( i: vec3i ) -> u32 { return mxHash3( i.x, i.y, i.z ); }

fn perlin3( p: vec3f ) -> f32 {
	let fl = floor( p );
	let i = vec3i( fl );
	let f = p - fl;
	let u = _fade3( f );
	let n000 = _gradDot3( _h3( i ), f );
	let n100 = _gradDot3( _h3( i + vec3i( 1, 0, 0 ) ), f - vec3f( 1.0, 0.0, 0.0 ) );
	let n010 = _gradDot3( _h3( i + vec3i( 0, 1, 0 ) ), f - vec3f( 0.0, 1.0, 0.0 ) );
	let n110 = _gradDot3( _h3( i + vec3i( 1, 1, 0 ) ), f - vec3f( 1.0, 1.0, 0.0 ) );
	let n001 = _gradDot3( _h3( i + vec3i( 0, 0, 1 ) ), f - vec3f( 0.0, 0.0, 1.0 ) );
	let n101 = _gradDot3( _h3( i + vec3i( 1, 0, 1 ) ), f - vec3f( 1.0, 0.0, 1.0 ) );
	let n011 = _gradDot3( _h3( i + vec3i( 0, 1, 1 ) ), f - vec3f( 0.0, 1.0, 1.0 ) );
	let n111 = _gradDot3( _h3( i + vec3i( 1, 1, 1 ) ), f - vec3f( 1.0, 1.0, 1.0 ) );
	let x0 = mix( mix( n000, n100, u.x ), mix( n010, n110, u.x ), u.y );
	let x1 = mix( mix( n001, n101, u.x ), mix( n011, n111, u.x ), u.y );
	return mix( x0, x1, u.z ) * 0.982;
}
fn perlin2( p: vec2f ) -> f32 {
	let fl = floor( p );
	let X = i32( fl.x ); let Y = i32( fl.y );
	let fx = p.x - fl.x; let fy = p.y - fl.y;
	let u = _fade3( vec3f( fx, fy, 0.0 ) );
	let v0 = _mxGrad2( mxHash2( X, Y ), fx, fy );
	let v1 = _mxGrad2( mxHash2( X + 1, Y ), fx - 1.0, fy );
	let v2 = _mxGrad2( mxHash2( X, Y + 1 ), fx, fy - 1.0 );
	let v3 = _mxGrad2( mxHash2( X + 1, Y + 1 ), fx - 1.0, fy - 1.0 );
	let s1 = 1.0 - u.x;
	return ( ( 1.0 - u.y ) * ( v0 * s1 + v1 * u.x ) + u.y * ( v2 * s1 + v3 * u.x ) ) * 0.6616;
}
fn mx_noise_float3( p: vec3f ) -> f32 { return perlin3( p ); }
fn mx_noise_float2( p: vec2f ) -> f32 { return perlin2( p ); }
// MaterialX vec3 noise: one hash per corner, its three low bytes pick the gradients
fn _mxGrad3v( h: u32, p: vec3f ) -> vec3f { return vec3f( _gradDot3( h & 0xffu, p ), _gradDot3( ( h >> 8u ) & 0xffu, p ), _gradDot3( ( h >> 16u ) & 0xffu, p ) ); }
fn mx_noise_vec3( p: vec3f ) -> vec3f {
	let fl = floor( p );
	let i = vec3i( fl );
	let f = p - fl;
	let u = _fade3( f );
	let n000 = _mxGrad3v( _h3( i ), f );
	let n100 = _mxGrad3v( _h3( i + vec3i( 1, 0, 0 ) ), f - vec3f( 1.0, 0.0, 0.0 ) );
	let n010 = _mxGrad3v( _h3( i + vec3i( 0, 1, 0 ) ), f - vec3f( 0.0, 1.0, 0.0 ) );
	let n110 = _mxGrad3v( _h3( i + vec3i( 1, 1, 0 ) ), f - vec3f( 1.0, 1.0, 0.0 ) );
	let n001 = _mxGrad3v( _h3( i + vec3i( 0, 0, 1 ) ), f - vec3f( 0.0, 0.0, 1.0 ) );
	let n101 = _mxGrad3v( _h3( i + vec3i( 1, 0, 1 ) ), f - vec3f( 1.0, 0.0, 1.0 ) );
	let n011 = _mxGrad3v( _h3( i + vec3i( 0, 1, 1 ) ), f - vec3f( 0.0, 1.0, 1.0 ) );
	let n111 = _mxGrad3v( _h3( i + vec3i( 1, 1, 1 ) ), f - vec3f( 1.0, 1.0, 1.0 ) );
	let x0 = mix( mix( n000, n100, u.x ), mix( n010, n110, u.x ), u.y );
	let x1 = mix( mix( n001, n101, u.x ), mix( n011, n111, u.x ), u.y );
	return mix( x0, x1, u.z ) * 0.982;
}
fn mx_fractal_noise_float3( p: vec3f, octaves: i32, lacunarity: f32, diminish: f32 ) -> f32 {
	var r = 0.0; var amp = 1.0; var q = p;
	for ( var i = 0; i < octaves; i++ ) { r += amp * perlin3( q ); amp *= diminish; q *= lacunarity; }
	return r;
}
fn mx_cell_noise_float3( p: vec3f ) -> f32 { let i = vec3i( floor( p ) ); return f32( mxHash3( i.x, i.y, i.z ) ) / f32( 0xffffffffu ); }
fn mx_cell_noise_float2( p: vec2f ) -> f32 { let i = vec2i( floor( p ) ); return f32( mxHash2( i.x, i.y ) ) / f32( 0xffffffffu ); }
// distances to the nearest two feature points (F1, F2), jitter 0..1
fn mx_worley_noise_vec2_3( p: vec3f, jitter: f32 ) -> vec2f {
	let i = vec3i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9; var d2 = 1e9;
	for ( var z = -1; z <= 1; z++ ) { for ( var y = -1; y <= 1; y++ ) { for ( var x = -1; x <= 1; x++ ) {
		let c = vec3i( x, y, z );
		let h = ihash3( i + c );
		let o = vec3f( f32( c.x ), f32( c.y ), f32( c.z ) ) + ( vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) ) - 0.5 ) * jitter + 0.5 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; } else if ( d < d2 ) { d2 = d; }
	} } }
	return sqrt( vec2f( d1, d2 ) );
}
fn mx_worley_noise_vec2_2( p: vec2f, jitter: f32 ) -> vec2f {
	let i = vec2i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9; var d2 = 1e9;
	for ( var y = -1; y <= 1; y++ ) { for ( var x = -1; x <= 1; x++ ) {
		let c = vec2i( x, y );
		let h = ihash3( vec3i( i + c, 0 ) );
		let o = vec2f( f32( c.x ), f32( c.y ) ) + ( vec2f( u32ToUnit( h.x ), u32ToUnit( h.y ) ) - 0.5 ) * jitter + 0.5 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; } else if ( d < d2 ) { d2 = d; }
	} }
	return sqrt( vec2f( d1, d2 ) );
}

// ---- normals

// orthonormal basis around n (Frisvad / Duff et al.)
fn basis( n: vec3f ) -> mat3x3f {
	let s = select( -1.0, 1.0, n.z >= 0.0 );
	let a = -1.0 / ( s + n.z );
	let b = n.x * n.y * a;
	let t = vec3f( 1.0 + s * n.x * n.x * a, s * b, -s * n.x );
	let bt = vec3f( b, s + n.y * n.y * a, -n.y );
	return mat3x3f( t, bt, n );
}

// Perturb a world-space normal by a height field sampled with screen-space derivatives
// (Mikkelsen, "Bump Mapping Unparametrized Surfaces"; TSL perturbNormal equivalent).
// dhdx / dhdy: dpdx / dpdy of the height (in metres) at this pixel.
fn perturbNormalByHeight( P: vec3f, N: vec3f, dhdx: f32, dhdy: f32, strength: f32 ) -> vec3f {
	let dPdx = dpdx( P );
	let dPdy = dpdy( P );
	let r1 = cross( dPdy, N );
	let r2 = cross( N, dPdx );
	let det = dot( dPdx, r1 );
	let grad = sign( det ) * ( dhdx * r1 + dhdy * r2 ) * strength;
	return normalize( abs( det ) * N - grad );
}

// tangent-space normal map sample (xy in -1..1) applied with a derivative-based TBN
fn perturbNormalByMap( P: vec3f, N: vec3f, uv: vec2f, mapN: vec3f ) -> vec3f {
	let dp1 = dpdx( P ); let dp2 = dpdy( P );
	let duv1 = dpdx( uv ); let duv2 = dpdy( uv );
	let dp2perp = cross( dp2, N ); let dp1perp = cross( N, dp1 );
	let T = dp2perp * duv1.x + dp1perp * duv2.x;
	let B = dp2perp * duv1.y + dp1perp * duv2.y;
	let invmax = inverseSqrt( max( max( dot( T, T ), dot( B, B ) ), 1e-20 ) );
	return normalize( mat3x3f( T * invmax, B * invmax, N ) * mapN );
}

// ---- color

fn srgbToLinear( c: vec3f ) -> vec3f {
	return select( pow( ( c + 0.055 ) / 1.055, vec3f( 2.4 ) ), c / 12.92, c <= vec3f( 0.04045 ) );
}
fn linearToSrgb( c: vec3f ) -> vec3f {
	return select( 1.055 * pow( c, vec3f( 1.0 / 2.4 ) ) - 0.055, c * 12.92, c <= vec3f( 0.0031308 ) );
}
`}),M=class e{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){return this[`xyzw`[e]]=t,this}getComponent(e){return this[`xyzw`[e]]}clone(){return new e(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};M.prototype.isVector4=!0;var Rt=`srgb`,zt=`srgb-linear`,Bt=e=>e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4,Vt=e=>e<.0031308?e*12.92:1.055*e**.41666-.055,Ht=e=>Math.max(0,Math.min(1,e)),Ut=(e,t)=>(e%t+t)%t;function Wt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Gt={h:0,s:0,l:0},Kt=class e{constructor(e,t,n){this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){if(e===void 0)return this;e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.setRGB((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t)}setRGB(e,t,n,r=zt){return r===`srgb`&&(e=Bt(e),t=Bt(t),n=Bt(n)),this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n,r=zt){if(e=Ut(e,1),t=Ht(t),n=Ht(n),t===0)return this.setRGB(n,n,n,r);let i=n<=.5?n*(1+t):n+t-n*t,a=2*n-i;return this.setRGB(Wt(a,i,e+1/3),Wt(a,i,e),Wt(a,i,e-1/3),r)}setStyle(e,t=Rt){let n;if(n=/^#([A-Fa-f\d]+)$/.exec(e)){let e=n[1];if(e.length===3)return this.setRGB(parseInt(e[0],16)/15,parseInt(e[1],16)/15,parseInt(e[2],16)/15,t);if(e.length===6)return this.setHex(parseInt(e,16),t)}else if(n=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(e)){let e=n[2]===`%`?100:255;return this.setRGB(Math.min(1,n[1]/e),Math.min(1,n[3]/e),Math.min(1,n[4]/e),t)}else if(n=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(e))return this.setHSL(n[1]/360,n[2]/100,n[3]/100,t);else if(qt[e.toLowerCase()]!==void 0)return this.setHex(qt[e.toLowerCase()],t);return console.warn(`Color: unknown color `+e),this}clone(){return new e(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(e=Rt){let t=this.r,n=this.g,r=this.b;return e===`srgb`&&(t=Vt(t),n=Vt(n),r=Vt(r)),Math.round(Ht(t)*255)*65536+Math.round(Ht(n)*255)*256+Math.round(Ht(r)*255)}getHexString(e=Rt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt){let n=this.r,r=this.g,i=this.b;t===`srgb`&&(n=Vt(n),r=Vt(r),i=Vt(i));let a=Math.max(n,r,i),o=Math.min(n,r,i),s=0,c=0,l=(o+a)/2;if(o!==a){let e=a-o;c=l<=.5?e/(a+o):e/(2-a-o),s=a===n?(r-i)/e+(r<i?6:0):a===r?(i-n)/e+2:(n-r)/e+4,s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt){return e.r=this.r,e.g=this.g,e.b=this.b,t===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b)),e}getStyle(e=Rt){let t=this.getRGB({},e);return`rgb(${Math.round(t.r*255)},${Math.round(t.g*255)},${Math.round(t.b*255)})`}offsetHSL(e,t,n){return this.getHSL(Gt),this.setHSL(Gt.h+e,Gt.s+t,Gt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};Kt.prototype.isColor=!0;var qt={black:0,white:0xffffff,red:0xff0000,green:32768,lime:65280,blue:255,yellow:0xffff00,cyan:65535,magenta:0xff00ff,gray:8421504,grey:8421504,orange:0xffa500};Kt.NAMES=qt;var Jt=new m,Yt=Array.from({length:8},()=>new m),Xt=class e{constructor(e=new m(1/0,1/0,1/0),t=new m(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0;t<e.length;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0;t<e.count;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t of e)this.expandByPoint(t);return this}setFromCenterAndSize(e,t){return Jt.copy(t).multiplyScalar(.5),this.min.copy(e).sub(Jt),this.max.copy(e).add(Jt),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new e().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t&&r!==void 0)for(let t=0;t<r.count;t++)this.expandByPoint(Jt.fromBufferAttribute(r,t).applyMatrix4(e.matrixWorld));else n.boundingBox===null&&n.computeBoundingBox(),Zt.copy(n.boundingBox).applyMatrix4(e.matrixWorld),this.union(Zt)}for(let n of e.children)this.expandByObject(n,t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n,r=e.normal;return r.x>0?(t=r.x*this.min.x,n=r.x*this.max.x):(t=r.x*this.max.x,n=r.x*this.min.x),r.y>0?(t+=r.y*this.min.y,n+=r.y*this.max.y):(t+=r.y*this.max.y,n+=r.y*this.min.y),r.z>0?(t+=r.z*this.min.z,n+=r.z*this.max.z):(t+=r.z*this.max.z,n+=r.z*this.min.z),t<=-e.constant&&n>=-e.constant}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?(e.makeEmpty(),e):(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5,e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;let t=this.min,n=this.max;return Yt[0].set(t.x,t.y,t.z).applyMatrix4(e),Yt[1].set(t.x,t.y,n.z).applyMatrix4(e),Yt[2].set(t.x,n.y,t.z).applyMatrix4(e),Yt[3].set(t.x,n.y,n.z).applyMatrix4(e),Yt[4].set(n.x,t.y,t.z).applyMatrix4(e),Yt[5].set(n.x,t.y,n.z).applyMatrix4(e),Yt[6].set(n.x,n.y,t.z).applyMatrix4(e),Yt[7].set(n.x,n.y,n.z).applyMatrix4(e),this.setFromPoints(Yt)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Xt.prototype.isBox3=!0;var Zt=new Xt,Qt=new Xt,$t=new m,en=class e{constructor(e=new m,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){t===void 0?Qt.setFromPoints(e).getCenter(this.center):this.center.copy(t);let n=0;for(let t of e)n=Math.max(n,this.center.distanceToSquared(t));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}clone(){return new e().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&t.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius))}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$t.subVectors(e,this.center);let t=$t.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($t,n/e),this.radius+=n}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e);let t=this.center.distanceTo(e.center);if(t+e.radius<=this.radius)return this;if(t+this.radius<=e.radius)return this.copy(e);let n=(t+this.radius+e.radius)*.5;return this.center.lerp(e.center,(n-this.radius)/t),this.radius=n,this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}};en.prototype.isSphere=!0;var tn=new m,nn=new m,rn=new D,an=class e{constructor(e=new m(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(e),this}setFromCoplanarPoints(e,t,n){let r=tn.subVectors(n,t).cross(nn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e)}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}clone(){return new e().copy(this)}normalize(){let e=this.normal.length();if(e===0)return this;let t=1/e;return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}applyMatrix4(e,t){let n=t||rn.getNormalMatrix(e),r=this.coplanarPoint(tn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}};an.prototype.isPlane=!0;var on=new en,sn=new m,cn=class e{constructor(e=new an,t=new an,n=new an,r=new an,i=new an,a=new an){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){for(let t=0;t<6;t++)this.planes[t].copy(e.planes[t]);return this}clone(){return new e().copy(this)}setFromProjectionMatrix(e,t=h,n=!0){let r=this.planes,i=e.elements,a=i[0],o=i[4],s=i[8],c=i[12],l=i[1],u=i[5],d=i[9],f=i[13],p=i[2],m=i[6],g=i[10],_=i[14],v=i[3],y=i[7],b=i[11],x=i[15];return r[0].setComponents(v+a,y+o,b+s,x+c).normalize(),r[1].setComponents(v-a,y-o,b-s,x-c).normalize(),r[2].setComponents(v+l,y+u,b+d,x+f).normalize(),r[3].setComponents(v-l,y-u,b-d,x-f).normalize(),n?(r[4].setComponents(v-p,y-m,b-g,x-_).normalize(),r[5].setComponents(p,m,g,_).normalize()):t===2e3?(r[4].setComponents(v+p,y+m,b+g,x+_).normalize(),r[5].setComponents(v-p,y-m,b-g,x-_).normalize()):(r[4].setComponents(p,m,g,_).normalize(),r[5].setComponents(v-p,y-m,b-g,x-_).normalize()),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n].normal;if(sn.x=r.x>0?e.max.x:e.min.x,sn.y=r.y>0?e.max.y:e.min.y,sn.z=r.z>0?e.max.z:e.min.z,t[n].distanceToPoint(sn)<0)return!1}return!0}containsPoint(e){for(let t=0;t<6;t++)if(this.planes[t].distanceToPoint(e)<0)return!1;return!0}},ln=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}getPoint(){throw Error(`Curve.getPoint() not implemented`)}getPointAt(e,t){return this.getPoint(this.getUtoTmapping(e),t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[0],n=this.getPoint(0),r=0;for(let i=1;i<=e;i++){let a=this.getPoint(i/e);r+=a.distanceTo(n),t.push(r),n=a}return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=n.length,i=t===null?e*n[r-1]:t,a=0,o=r-1;for(;a<=o;){let e=Math.floor(a+(o-a)/2),t=n[e]-i;if(t<0)a=e+1;else if(t>0)o=e-1;else{o=e;break}}let s=o;if(n[s]===i)return s/(r-1);let c=n[s],l=n[s+1];return(s+(i-c)/(l-c))/(r-1)}getTangent(e,t=new m){let n=1e-4,r=Math.max(0,e-n),i=Math.min(1,e+n),a=this.getPoint(r),o=this.getPoint(i);return t.copy(o).sub(a).normalize()}getTangentAt(e,t){return this.getTangent(this.getUtoTmapping(e),t)}computeFrenetFrames(e,t){let n=new m,r=[],i=[],a=[],o=new m,s=new C;for(let t=0;t<=e;t++)r[t]=this.getTangentAt(t/e,new m);i[0]=new m,a[0]=new m;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Math.max(-1,Math.min(1,r[t-1].dot(r[t]))));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Math.max(-1,Math.min(1,i[0].dot(i[e]))))/e;r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}};function un(e,t,n,r,i){e[0]=t,e[1]=r,e[2]=-3*t+3*n-2*r-i,e[3]=2*t-2*n+r+i}function dn(e,t,n,r,i,a){un(e,n,r,a*(r-t),a*(i-n))}function fn(e,t,n,r,i,a,o,s){let c=(n-t)/a-(r-t)/(a+o)+(r-n)/o,l=(r-n)/o-(i-n)/(o+s)+(i-r)/s;c*=o,l*=o,un(e,n,r,c,l)}var pn=(e,t)=>e[0]+t*(e[1]+t*(e[2]+t*e[3])),mn=[0,0,0,0],hn=[0,0,0,0],gn=[0,0,0,0],_n=new m,vn=new m,yn=class e extends ln{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new m){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1);let s,c;s=this.closed||a>0?n[(a-1)%r]:_n.subVectors(n[0],n[1]).add(n[0]);let l=n[a%r],u=n[(a+1)%r];if(c=this.closed||a+2<r?n[(a+2)%r]:vn.subVectors(n[r-1],n[r-2]).add(n[r-1]),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fn(mn,s.x,l.x,u.x,c.x,t,n,r),fn(hn,s.y,l.y,u.y,c.y,t,n,r),fn(gn,s.z,l.z,u.z,c.z,t,n,r)}else dn(mn,s.x,l.x,u.x,c.x,this.tension),dn(hn,s.y,l.y,u.y,c.y,this.tension),dn(gn,s.z,l.z,u.z,c.z,this.tension);return t.set(pn(mn,o),pn(hn,o),pn(gn,o))}copy(e){return super.copy(e),this.points=e.points.map(e=>e.clone()),this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}clone(){return new e().copy(this)}};yn.prototype.isCatmullRomCurve3=!0;var bn=new Float32Array(1),xn=new Uint32Array(bn.buffer);function Sn(e){Math.abs(e)>65504&&console.warn(`DataUtils.toHalfFloat(): value out of range.`),e=Math.max(-65504,Math.min(65504,e)),bn[0]=e;let t=xn[0],n=t>>>16&32768,r=t>>>23&255,i=t&8388607;if(r===255)return n|31744|i>>>13;let a=r-127+15;return a>=31?n|31744:a<=0?a<-10?n:n|(i|8388608)>>>14-a:n|a<<10|i>>>13}var Cn={hooks:{},version:0,set(e,t){this.hooks[e]=t,this.version++},modules(){return Object.values(this.hooks).filter(Boolean)}},wn={directModulation:`fn hookDirectModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 1.0 ); }`,ambientModulation:`fn hookAmbientModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 1.0 ); }`,shadowPosition:`fn hookShadowPosition( P: vec3f, N: vec3f, pixel: vec2f ) -> vec3f { return P; }`,bounce:`fn hookBounce( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 0.0 ); }`,localLights:`fn hookLocalLights( s: Surface, P: vec3f, N: vec3f, V: vec3f, acc: ptr<function, LightAccum> ) {}`,envSpecular:`fn hookEnvSpecular( R: vec3f, roughness: f32 ) -> vec3f { let t = sat( R.y * 0.5 + 0.5 ); return mix( frame.horizonColor * 0.6, frame.skyIrradiance * PI, t ) * frame.envIntensity; }`,envDiffuse:`fn hookEnvDiffuse( N: vec3f ) -> vec3f { return mix( frame.horizonColor * 0.25, frame.skyIrradiance, N.y * 0.5 + 0.5 ) * frame.envIntensity; }`};function Tn(){let e=[];for(let t in wn){let n=Cn.hooks[t];n?e.push(n):e.push(Dn(t))}return e}var En={};function Dn(e){return En[e]||(En[e]=new A({name:`hook-`+e+`-default`,deps:[Mn],code:wn[e]}))}var On=new ot(`SunShadow`,{matrices:[`mat4x4f[4]`,[new C,new C,new C,new C]],cascades:[`vec4f[4]`,[new M,new M,new M,new M]],count:[`u32`,0],mapSize:[`f32`,2048],bias:[`f32`,2e-5],fade:[`f32`,1],pcssCascades:[`u32`,1],sunAngularDiameter:[`f32`,.00925],enabled:[`f32`,0],pad:[`f32`,0],blend:[`vec4f[4]`,[new M,new M,new M,new M]]}),kn=null;function An(e){kn=e}var jn=new A({name:`sunShadow`,deps:[j],uniforms:On,uniformName:`shadowParams`,bindings:{sunShadowMap:{texture:()=>kn,viewDimension:`2d-array`}},code:`
fn shadowCascadeOf( viewDist: f32 ) -> i32 {
	for ( var i = 0; i < i32( shadowParams.count ); i++ ) { if ( viewDist < shadowParams.cascades[ i ].x ) { return i; } }
	return -1;
}

fn _shadowTap( uv: vec2f, layer: i32, z: f32 ) -> f32 {
	return textureSampleCompareLevel( sunShadowMap, smpShadow, uv, layer, z );
}

// shadow map depth (0 near .. 1 far, standard Z) at uv
fn _shadowDepth( uv: vec2f, layer: i32 ) -> f32 {
	let dim = vec2f( textureDimensions( sunShadowMap ) );
	let px = vec2i( clamp( uv * dim, vec2f( 0.0 ), dim - 1.0 ) );
	return textureLoad( sunShadowMap, px, layer, 0 );
}

// Contact-hardening sun shadows (PCSS, the former SunShadowFilter) on the near cascades. The penumbra of a
// real sun shadow grows with the distance from the occluder to the receiver (the sun is a 0.53 deg disc):
// sharp where an object touches the ground, soft under a palm crown 10 m up. Per pixel:
//  1. blocker search: average depth of the occluders around the pixel (raw depth loads, no sampler)
//  2. penumbra width = occluder-receiver distance * sun diameter, converted to this cascade's texels
//  3. percentage-closer filtering over that width
// Both sample sets are Vogel disks rotated per pixel and per frame (interleaved gradient noise): the
// TAA resolves the noise into a smooth gradient. Farther cascades: three's PCFShadowFilter (5 Vogel taps
// of hardware comparisons over one texel, rotated per pixel).
const SHADOW_MAX_OCCLUDER_HEIGHT: f32 = 30.0; // m: search radius covers penumbrae of occluders up to this far above
const SHADOW_SEARCH_TAPS: i32 = 8;
const SHADOW_FILTER_TAPS: i32 = 12;

fn sunShadowCascade( P: vec3f, N: vec3f, c: i32, noise: f32, pcfNoise: f32 ) -> f32 {
	return _sunShadowCascade( P, N, c, noise, pcfNoise, true );
}

// pcss = false: the 5-tap PCF filter in every cascade (no blocker search)
fn _sunShadowCascade( P: vec3f, N: vec3f, c: i32, noise: f32, pcfNoise: f32, pcss: bool ) -> f32 {
	let info = shadowParams.cascades[ c ];
	let Pb = P + N * info.z;
	let sc = shadowParams.matrices[ c ] * vec4f( Pb, 1.0 );
	let uvz = vec3f( sc.x * 0.5 + 0.5, 0.5 - sc.y * 0.5, sc.z );
	if ( any( uvz.xy < vec2f( 0.0 ) ) || any( uvz.xy > vec2f( 1.0 ) ) || uvz.z > 1.0 ) { return 1.0; }
	let z = uvz.z - shadowParams.bias;
	let texel = 1.0 / shadowParams.mapSize;
	if ( pcss && u32( c ) < shadowParams.pcssCascades ) {
		// moved every frame (Jimenez 2014): a noise pattern fixed on screen would never average out
		let phi = noise * TWO_PI;
		let width = info.y * shadowParams.mapSize; // cascade width (m)
		let range = info.w; // depth range (m)
		let SD = shadowParams.sunAngularDiameter;
		// 1. blockers within the widest penumbra this cascade can show. The texel straight along the light
		// ray comes first: a thin occluder (a log, a rope, a rail) can fall between the disk taps, which
		// left lit dots inside its umbra.
		let searchUV = max( min( SHADOW_MAX_OCCLUDER_HEIGHT * SD / width, texel * 24.0 ), texel * 1.5 );
		let d0 = _shadowDepth( uvz.xy, c );
		var blockSum = select( 0.0, d0, d0 < z );
		var blockCount = select( 0.0, 1.0, d0 < z );
		for ( var i = 0; i < SHADOW_SEARCH_TAPS; i++ ) {
			let d = _shadowDepth( uvz.xy + vogelDiskSample( i, SHADOW_SEARCH_TAPS, phi ) * searchUV, c );
			// standard depth: an occluder is closer to the light = smaller depth
			if ( d < z ) { blockSum += d; blockCount += 1.0; }
		}
		if ( blockCount < 0.5 ) { return 1.0; }
		// 2. occluder-receiver distance (orthographic: depth is linear over the camera range)
		let dz = abs( blockSum / blockCount - z ) * range;
		let penumbraUV = clamp( dz * SD / width, texel * 1.2, texel * 32.0 );
		// 3. PCF over the penumbra
		var sum = 0.0;
		for ( var i = 0; i < SHADOW_FILTER_TAPS; i++ ) {
			let d = _shadowDepth( uvz.xy + vogelDiskSample( i, SHADOW_FILTER_TAPS, phi + 1.7 ) * penumbraUV, c );
			sum += select( 0.0, 1.0, z <= d );
		}
		return sum / f32( SHADOW_FILTER_TAPS );
	}
	// three's PCFShadowFilter: 5 samples on a Vogel disk of one texel, rotated per pixel
	let phiP = pcfNoise * TWO_PI;
	var sum = 0.0;
	for ( var i = 0; i < 5; i++ ) {
		sum += _shadowTap( uvz.xy + vogelDiskSample( i, 5, phiP ) * texel, c, z );
	}
	return sum / 5.0;
}

// visibility of the sun at P (1 = lit); pixel = fragment coordinate for the dither.
// Cascade seams blended over a band that grows with their distance (SoftCSMShadowNode: a quarter of it,
// 2.5 m at the 10 m seam, 15 m at 60 m, and the last cascade fades out over its final 100 m); each
// cascade's map is widened to cover its part of the overlap.
fn sunShadow( P: vec3f, N: vec3f, pixel: vec2f ) -> f32 {
	return _sunShadow( P, N, pixel, true );
}

// sunShadow with the plain 5-tap PCF filter everywhere (surfaces whose own detail hides penumbrae: water)
fn sunShadowPCF( P: vec3f, N: vec3f, pixel: vec2f ) -> f32 {
	return _sunShadow( P, N, pixel, false );
}

fn _sunShadow( P: vec3f, N: vec3f, pixel: vec2f, pcss: bool ) -> f32 {
	if ( shadowParams.enabled < 0.5 ) { return 1.0; }
	let dist = dot( P - frame.cameraPos, - vec3f( frame.view[ 0 ][ 2 ], frame.view[ 1 ][ 2 ], frame.view[ 2 ][ 2 ] ) );
	let noise = interleavedGradientNoise( pixel + f32( frame.frameIndex % 64u ) * 5.588238 );
	let pcfNoise = interleavedGradientNoise( pixel );
	if ( shadowParams.fade < 0.5 ) {
		let c = shadowCascadeOf( dist );
		if ( c < 0 ) { return 1.0; }
		return _sunShadowCascade( P, N, c, noise, pcfNoise, pcss );
	}
	var ret = 1.0;
	let last = i32( shadowParams.count ) - 1;
	for ( var i = 0; i <= last; i++ ) {
		let b = shadowParams.blend[ i ]; // x, y: cascade range, z / w: blend margin at its near / far seam
		let center = ( b.x + b.y ) * 0.5;
		let margin = max( select( b.w, b.z, dist < center ), 1e-5 );
		let csmX = b.x - margin * 0.5;
		let csmY = select( b.y + margin * 0.5, b.y, i == last );
		if ( dist >= csmX && dist <= csmY ) {
			var ratio = clamp( min( dist - csmX, csmY - dist ) / margin, 0.0, 1.0 );
			// no fade at the near edge of the first cascade
			if ( i == 0 && dist <= center ) { ratio = 1.0; }
			ret -= ( 1.0 - _sunShadowCascade( P, N, i, noise, pcfNoise, pcss ) ) * ratio;
		}
	}
	return max( ret, 0.0 );
}

// one depth comparison in cascade c (1 = lit; outside the map: lit). For volumetric marches (haze shafts,
// motes) where the jitter and the temporal resolve do the filtering.
fn sunShadowCascadeHard( P: vec3f, c: i32 ) -> f32 {
	let sc = shadowParams.matrices[ c ] * vec4f( P, 1.0 );
	let uv = vec2f( sc.x * 0.5 + 0.5, 0.5 - sc.y * 0.5 );
	if ( any( uv <= vec2f( 0.0 ) ) || any( uv >= vec2f( 1.0 ) ) || sc.z > 1.0 ) { return 1.0; }
	return select( 0.0, 1.0, sc.z - 2e-5 <= _shadowDepth( uv, c ) );
}
// same in the cascade covering P (by view distance), 1 beyond the last one or with shadows off
fn sunShadowHard( P: vec3f ) -> f32 {
	if ( shadowParams.enabled < 0.5 ) { return 1.0; }
	let dist = dot( P - frame.cameraPos, - vec3f( frame.view[ 0 ][ 2 ], frame.view[ 1 ][ 2 ], frame.view[ 2 ][ 2 ] ) );
	let c = shadowCascadeOf( dist );
	if ( c < 0 ) { return 1.0; }
	return sunShadowCascadeHard( P, c );
}
`}),Mn=new A({name:`surface`,deps:[j],code:`
struct Surface {
	albedo: vec3f,
	alpha: f32,
	normal: vec3f,      // world space, shading normal
	roughness: f32,
	emissive: vec3f,
	metalness: f32,
	translucency: vec3f, // fraction of the direct light transmitted through thin foliage (x lightColor)
	ao: f32,
	sheenColor: vec3f,
	specularIntensity: f32,
	clearcoat: f32,
	clearcoatRoughness: f32,
	sheenRoughness: f32,
	ior: f32,
	clearcoatNormal: vec3f,
	envIntensity: f32,
};

fn defaultSurface( N: vec3f ) -> Surface {
	var s: Surface;
	s.albedo = vec3f( 1.0 ); s.alpha = 1.0; s.normal = N; s.roughness = 1.0; s.metalness = 0.0;
	s.emissive = vec3f( 0.0 ); s.translucency = vec3f( 0.0 ); s.ao = 1.0; s.sheenColor = vec3f( 0.0 );
	s.specularIntensity = 1.0; s.clearcoat = 0.0; s.clearcoatRoughness = 0.0; s.sheenRoughness = 1.0;
	s.ior = 1.5; s.clearcoatNormal = N; s.envIntensity = 1.0;
	return s;
}

// screen derivatives of the lit position, taken at the top of shadeSurface (every lane of the quad
// is live there; the sun hooks run in a branch, where derivatives are undefined)
var<private> lightDPdx: vec3f = vec3f( 0.0 );
var<private> lightDPdy: vec3f = vec3f( 0.0 );

struct LightAccum {
	directDiffuse: vec3f,
	directSpecular: vec3f,
	indirectDiffuse: vec3f,
	indirectSpecular: vec3f,
};

fn F_Schlick( f0: vec3f, f90: f32, dotVH: f32 ) -> vec3f {
	let fresnel = exp2( ( -5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + f90 * fresnel;
}
fn V_GGX_SmithCorrelated( alpha: f32, dotNL: f32, dotNV: f32 ) -> f32 {
	let a2 = alpha * alpha;
	let gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * dotNV * dotNV );
	let gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * dotNL * dotNL );
	return 0.5 / max( gv + gl, EPS );
}
fn D_GGX( alpha: f32, dotNH: f32 ) -> f32 {
	let a2 = alpha * alpha;
	let d = dotNH * dotNH * ( a2 - 1.0 ) + 1.0;
	return INV_PI * a2 / ( d * d );
}
fn BRDF_GGX( L: vec3f, V: vec3f, N: vec3f, f0: vec3f, f90: f32, roughness: f32 ) -> vec3f {
	let alpha = roughness * roughness;
	let H = normalize( L + V );
	let dotNL = sat( dot( N, L ) ); let dotNV = sat( dot( N, V ) );
	let dotNH = sat( dot( N, H ) ); let dotVH = sat( dot( V, H ) );
	return F_Schlick( f0, f90, dotVH ) * V_GGX_SmithCorrelated( alpha, dotNL, dotNV ) * D_GGX( alpha, dotNH );
}
// Charlie sheen (Estevez & Kulla)
fn D_Charlie( roughness: f32, dotNH: f32 ) -> f32 {
	let a = roughness * roughness;
	let invA = 1.0 / a;
	let cos2h = dotNH * dotNH;
	let sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invA ) * pow( sin2h, invA * 0.5 ) / ( 2.0 * PI );
}
fn V_Neubelt( dotNV: f32, dotNL: f32 ) -> f32 { return sat( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) ); }
fn BRDF_Sheen( L: vec3f, V: vec3f, N: vec3f, color: vec3f, roughness: f32 ) -> vec3f {
	let H = normalize( L + V );
	return color * D_Charlie( roughness, sat( dot( N, H ) ) ) * V_Neubelt( sat( dot( N, V ) ), sat( dot( N, L ) ) );
}
// analytical approximation of the split-sum DFG term (Karis)
fn DFGApprox( dotNV: f32, roughness: f32 ) -> vec2f {
	let c0 = vec4f( -1.0, -0.0275, -0.572, 0.022 );
	let c1 = vec4f( 1.0, 0.0425, 1.04, -0.04 );
	let r = roughness * c0 + c1;
	let a004 = min( r.x * r.x, exp2( -9.28 * dotNV ) ) * r.x + r.y;
	return vec2f( -1.04, 1.04 ) * a004 + r.zw;
}
// multi-scattering specular energy compensation (Fdez-Aguera), as three's computeMultiscattering
fn multiscatter( N: vec3f, V: vec3f, specColor: vec3f, specF90: f32, roughness: f32, single: ptr<function, vec3f>, multi: ptr<function, vec3f> ) {
	let fab = DFGApprox( sat( dot( N, V ) ), roughness );
	let Fr = specColor;
	let FssEss = Fr * fab.x + specF90 * fab.y;
	let Ess = fab.x + fab.y;
	let Ems = 1.0 - Ess;
	let Favg = Fr + ( 1.0 - Fr ) * 0.047619;
	let Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	*single += FssEss;
	*multi += Fms * Ems;
}
`}),Nn=new A({name:`lighting`,deps:[j,Mn,jn],code:`
// STUDIO_LIGHTING (a pass define, e.g. the fish portraits of the catch card): the world hooks are
// skipped (no shadows, caustics, cloud / hill shadow, bounce, local lights, underwater tint) and the
// environment is a neutral photo studio: a grey sweep lit from above plus one large softbox whose
// azimuth is frame.debug.x (radians, animatable). The key light is frame.sunDir / frame.sunColor of
// the view's own frame block.
fn studioEnvSpecular( R: vec3f, roughness: f32 ) -> vec3f {
	let sweep = mix( vec3f( 0.035, 0.04, 0.045 ), vec3f( 0.55, 0.57, 0.6 ), smoothstep( -0.35, 0.85, R.y ) );
	let az = atan2( R.x, R.z ) - frame.debug.x;
	let w = 0.35 + roughness * 1.6;
	let box = exp( - az * az / ( w * w ) ) * smoothstep( -0.05, 0.3, R.y ) * smoothstep( 0.98, 0.55, R.y );
	return ( sweep + box * vec3f( 2.4, 2.35, 2.25 ) / ( 1.0 + roughness * 3.0 ) ) * frame.envIntensity;
}
fn studioEnvDiffuse( N: vec3f ) -> vec3f {
	return mix( vec3f( 0.05, 0.055, 0.06 ), vec3f( 0.3, 0.31, 0.33 ), N.y * 0.5 + 0.5 ) * frame.envIntensity;
}

fn shadeSurface( s: Surface, P: vec3f, V: vec3f, pixel: vec2f ) -> vec3f {
	let N = s.normal;
	let rough = clamp( s.roughness, 0.03, 1.0 );
	let diffuseColor = s.albedo * ( 1.0 - s.metalness );
	let specF0 = mix( vec3f( 0.04 ) * s.specularIntensity, s.albedo, s.metalness );
	let specF90 = mix( s.specularIntensity, 1.0, s.metalness );
	var acc: LightAccum;
	acc.directDiffuse = vec3f( 0.0 ); acc.directSpecular = vec3f( 0.0 );
	acc.indirectDiffuse = vec3f( 0.0 ); acc.indirectSpecular = vec3f( 0.0 );

	lightDPdx = dpdx( P );
	lightDPdy = dpdy( P );

	// ---- sun / moon
	let L = frame.sunDir;
	let dotNL = sat( dot( N, L ) );
#if STUDIO_LIGHTING
	let lightColor = frame.sunColor;
#else
	// Faces turned away from the sun with no transmission get nothing from it: the modulation hooks
	// (clouds, hill shadow, caustics) and the shadow filters only run for the rest, and the filters
	// only where the hooks left light (their derivatives are taken ahead: lightDPdx / lightDPdy)
	var lightColor = vec3f( 0.0 );
	if ( dotNL > 0.0 || any( s.translucency > vec3f( 0.0 ) ) ) {
		lightColor = frame.sunColor * hookDirectModulation( P, N );
#if MATERIAL_SUN_MODULATION
		// per-material key-light multiplier (the former TerrainLightingModel: heightfield hill shadow)
		lightColor *= materialSunModulation( P, N );
#endif
		let geomN = N;
		var shadow = 0.0;
		if ( any( lightColor > vec3f( 0.0 ) ) ) {
#if REFRACTION_CLIP
			// the water's refraction source (seen blurred through the water): one hard shadow tap
			shadow = sunShadowHard( hookShadowPosition( P, geomN, pixel ) );
#else
			shadow = sunShadow( hookShadowPosition( P, geomN, pixel ), geomN, pixel );
#endif
		}
		lightColor *= shadow;
	}
#endif
	let irradiance = dotNL * lightColor;
	acc.directDiffuse += irradiance * diffuseColor * INV_PI;
	acc.directSpecular += irradiance * BRDF_GGX( L, V, N, specF0, specF90, rough );
#if SHEEN
	acc.directSpecular += irradiance * BRDF_Sheen( L, V, N, s.sheenColor, max( s.sheenRoughness, 0.07 ) );
#endif
	// thin-surface transmission (foliage): lit from behind as well
	acc.directDiffuse += s.translucency * lightColor;
#if CLEARCOAT
	let ccN = s.clearcoatNormal;
	let ccNL = sat( dot( ccN, L ) );
	let ccSpec = ccNL * lightColor * BRDF_GGX( L, V, ccN, vec3f( 0.04 ), 1.0, clamp( s.clearcoatRoughness, 0.03, 1.0 ) );
#endif

	// ---- local lights (lanterns, windows, boat lights, flashlight)
#if !STUDIO_LIGHTING
	hookLocalLights( s, P, N, V, &acc );
#endif

	// ---- indirect: environment + ground bounce
	// (three's PhysicalLightingModel: env irradiance goes through the multiscatter-compensated
	// diffuse; the ground bounce is plain Lambert)
	let R = reflect( -V, N );
	let Rr = normalize( mix( R, N, rough * rough ) );
#if STUDIO_LIGHTING
	let envIrr = studioEnvDiffuse( N ) * PI * s.envIntensity;
	let radiance = studioEnvSpecular( Rr, rough ) * s.envIntensity;
#else
	let envIrr = hookEnvDiffuse( N ) * PI * s.envIntensity;
	let radiance = hookEnvSpecular( Rr, rough ) * s.envIntensity;
#endif
	var single = vec3f( 0.0 ); var multi = vec3f( 0.0 );
	multiscatter( N, V, specF0, specF90, rough, &single, &multi );
	let totalScatter = single + multi;
	let diffuseMS = diffuseColor * ( 1.0 - max( max( totalScatter.r, totalScatter.g ), totalScatter.b ) );
	acc.indirectSpecular += radiance * single + multi * envIrr * INV_PI;
#if STUDIO_LIGHTING
	acc.indirectDiffuse += diffuseMS * envIrr * INV_PI;
#else
	acc.indirectDiffuse += diffuseMS * envIrr * INV_PI + hookBounce( P, N ) * diffuseColor;
#endif

	// ambient occlusion (specular occlusion after Lagarde)
	let dotNV = sat( dot( N, V ) );
	let specAO = sat( pow( dotNV + s.ao, exp2( -16.0 * rough - 1.0 ) ) - 1.0 + s.ao );
	acc.indirectDiffuse *= s.ao;
	acc.indirectSpecular *= specAO;
#if STUDIO_LIGHTING
	let amb = vec3f( 1.0 );
#else
	let amb = hookAmbientModulation( P, N );
#endif
	acc.indirectDiffuse *= amb;
	acc.indirectSpecular *= amb;

	var color = acc.directDiffuse + acc.directSpecular + acc.indirectDiffuse + acc.indirectSpecular;
#if SHEEN
	color += s.sheenColor * envIrr * INV_PI * 0.5 * s.ao * amb;
#endif
#if CLEARCOAT
	let ccNV = sat( dot( ccN, V ) );
	let Fcc = F_Schlick( vec3f( 0.04 ), 1.0, ccNV ) * s.clearcoat;
#if STUDIO_LIGHTING
	let ccRad = studioEnvSpecular( reflect( -V, ccN ), clamp( s.clearcoatRoughness, 0.03, 1.0 ) ) * amb * specAO;
#else
	let ccRad = hookEnvSpecular( reflect( -V, ccN ), clamp( s.clearcoatRoughness, 0.03, 1.0 ) ) * amb * specAO;
#endif
	color = color * ( 1.0 - Fcc ) + ( ccSpec * s.clearcoat + ccRad * Fcc );
#endif
	return color + s.emissive;
}
`}),Pn={position:`vec3f`,normal:`vec3f`,uv:`vec2f`,color:`vec4f`},Fn={normal:`vec3f( 0.0, 1.0, 0.0 )`,uv:`vec2f( 0.0 )`,color:`vec4f( 1.0 )`},In=/^(u32|i32|vec[234][ui])$/;function Ln(e){return e===`f32`?`0.0`:e===`u32`?`0u`:e===`i32`?`0i`:`${e}()`}function Rn(e,t,n){let r=n.kind,i=new Set(t.map(e=>e.name)),a=e.allDefines();a.PASS_MAIN=+(r===`main`),a.PASS_DEPTH=+(r===`depth`),a.PASS_COLOR=+(r===`color`),a.PASS_LATE=+!!n.late,a.LIT=+!!e.lit,a.INSTANCED=+!!i.has(`instanceMatrix0`),a.INSTANCE_COLOR=+!!i.has(`instanceColor`),Object.assign(a,n.defines||{}),a.CLIP_DISTANCES=a.REFRACTION_CLIP&&o.features.has(`clip-distances`)?1:0;let s=`struct VertexIn {
`;for(let e of t)s+=`\t@location( ${e.location} ) ${e.name}: ${e.wgsl},\n`;s+=`	@builtin( instance_index ) instance: u32,
	@builtin( vertex_index ) vertex: u32,
};
`;let c=`struct VertexData {
	position: vec3f,
	normal: vec3f,
	uv: vec2f,
	color: vec4f,
	model: mat4x4f,
	prevModel: mat4x4f,
	instance: u32,
	vertex: u32,
	worldOffset: vec3f,
	prevWorldOffset: vec3f,
	useWorld: bool,
	worldPos: vec3f,
	worldNormal: vec3f,
	prevWorldPos: vec3f,
`;for(let t in e.attributes)c+=`\t${t}: ${e.attributes[t]},\n`;c+=`};
`;let l=r===`main`,u=0,d=`struct VSOut {
	@builtin( position ) clip: vec4f,
`;d+=`\t@location( ${u++} ) worldPos: vec3f,\n`,d+=`\t@location( ${u++} ) normal: vec3f,\n`,d+=`\t@location( ${u++} ) uv: vec2f,\n`,d+=`\t@location( ${u++} ) color: vec4f,\n`,l&&(d+=`\t@location( ${u++} ) curClip: vec4f,\n`,d+=`\t@location( ${u++} ) prevClip: vec4f,\n`);for(let t in e.varyings){let n=e.varyings[t];d+=`\t@location( ${u++} )${In.test(n)?` @interpolate( flat )`:``} ${t}: ${n},\n`}if(d+=`};
`,a.CLIP_DISTANCES){let e=[...d.matchAll(/\s(\w+): [^,]+,\n/g)].map(e=>e[1]);d+=d.replace(`struct VSOut {`,`struct VSOutClip {`).replace(/};\n$/,`	@builtin( clip_distances ) clipDistances: array<f32, 1>,
};
`),d+=`fn vsClip( o: VSOut, d: f32 ) -> VSOutClip {\n\tvar c: VSOutClip;\n${e.map(e=>`\tc.${e} = o.${e};\n`).join(``)}\tc.clipDistances[ 0 ] = d;\n\treturn c;\n}\n`}let f=``;for(let e in Pn)if(i.has(e)){let n=t.find(t=>t.name===e);e===`color`&&n.wgsl===`vec3f`?f+=`	v.color = vec4f( i.color, 1.0 );
`:f+=`\tv.${e} = i.${e};\n`}else e!==`position`&&(f+=`\tv.${e} = ${Fn[e]};\n`);for(let t in e.attributes)f+=i.has(t)?`\tv.${t} = i.${t};\n`:`\tv.${t} = ${Ln(e.attributes[t])};\n`;let p=`
struct Draw {
	model: mat4x4f,
	prevModel: mat4x4f,
	params: vec4f,  // x: object id, y: user, z: user, w: user
	params2: vec4f,
};
@group( 2 ) @binding( 0 ) var<uniform> draw: Draw;

${s}
${c}
${d}

struct FragInput {
	vs: VSOut,
	P: vec3f,
	N: vec3f,
	V: vec3f,
	uv: vec2f,
	color: vec4f,
	front: bool,
	pixel: vec2f,
};

struct FragResult {
	color: vec4f,
	velocity: vec4f,
	mask: vec4f,
};

fn cofactor3( m: mat4x4f ) -> mat3x3f {
	let a = m[ 0 ].xyz; let b = m[ 1 ].xyz; let c = m[ 2 ].xyz;
	return mat3x3f( cross( b, c ), cross( c, a ), cross( a, b ) );
}

fn materialVertex( v: ptr<function, VertexData>, o: ptr<function, VSOut> ) {
${e.vertex}
}

fn materialSurface( in: FragInput, s: ptr<function, Surface> ) {
${e.surface}
}

fn materialOutput( in: FragInput, s: Surface, r: ptr<function, FragResult> ) {
${e.output}
}

#if CLIP_DISTANCES
@vertex fn vs( i: VertexIn ) -> VSOutClip {
#else
@vertex fn vs( i: VertexIn ) -> VSOut {
#endif
	var v: VertexData;
${f}#if !HAS_POSITION
	v.position = vec3f( 0.0 );
#endif
	v.instance = i.instance;
	v.vertex = i.vertex;
#if INSTANCED
	let im = mat4x4f( i.instanceMatrix0, i.instanceMatrix1, i.instanceMatrix2, i.instanceMatrix3 );
	v.model = draw.model * im;
	v.prevModel = draw.prevModel * im;
#else
	v.model = draw.model;
	v.prevModel = draw.prevModel;
#endif
#if INSTANCE_COLOR
	v.color = vec4f( v.color.rgb * i.instanceColor, v.color.a );
#endif
	v.worldOffset = vec3f( 0.0 );
	v.prevWorldOffset = vec3f( 1e30 );
	v.useWorld = false;
	v.prevWorldPos = vec3f( 1e30 );
	var o: VSOut;
	materialVertex( &v, &o );
	var wp: vec3f;
	var wn: vec3f;
	var pwp: vec3f;
	if ( v.useWorld ) {
		wp = v.worldPos;
		wn = v.worldNormal;
		pwp = select( v.prevWorldPos, wp, v.prevWorldPos.x > 1e29 );
	} else {
		let lp = vec4f( v.position, 1.0 );
		wp = ( v.model * lp ).xyz + v.worldOffset;
		wn = cofactor3( v.model ) * v.normal;
		pwp = ( v.prevModel * lp ).xyz + select( v.prevWorldOffset, v.worldOffset, v.prevWorldOffset.x > 1e29 );
	}
	o.worldPos = wp;
	o.normal = wn;
	o.uv = v.uv;
	o.color = v.color;
	o.clip = frame.viewProj * vec4f( wp, 1.0 );
#if PASS_MAIN
	o.curClip = frame.viewProjNoJitter * vec4f( wp, 1.0 );
	o.prevClip = frame.prevViewProjNoJitter * vec4f( pwp, 1.0 );
#endif
#if CLIP_DISTANCES
	return vsClip( o, frame.seaLevel + REFRACTION_CLIP_MARGIN - wp.y );
#else
	return o;
#endif
}

#if PASS_MAIN && !PASS_LATE && LIT && !IS_WATER && !ALPHA_TEST && !STUDIO_LIGHTING
// Deep under the water, seen from above it: the water drawn over this pixel shows the refraction
// pass (ocean/RefractionPass.js) at its refracted end point, never this pixel's own colour. The end
// point is predicted as the water shader traces it (flat surface, the seabed at P's depth, a margin
// for the wave slopes); where it would leave the screen the water takes the refraction pass' edge.
const SUBMERGED_DEPTH: f32 = 2.5; // m below sea level: below the deepest wave troughs
fn submergedHidden( P: vec3f ) -> bool {
	let sea = frame.seaLevel;
	if ( P.y > sea - SUBMERGED_DEPTH || frame.cameraPos.y < sea + 1.0 ) { return false; }
	let V = normalize( P - frame.cameraPos );
	let pos = frame.cameraPos + V * ( ( frame.cameraPos.y - sea ) / max( - V.y, 1e-4 ) );
	let Tr = refract( V, vec3f( 0.0, 1.0, 0.0 ), 1.0 / 1.333 );
	let Tv = normalize( vec3f( Tr.x, min( Tr.y, -0.08 ), Tr.z ) );
	let L = ( sea - P.y ) / max( - Tv.y, 0.04 );
	let c = frame.viewProj * vec4f( pos + Tv * min( L, 80.0 ), 1.0 );
	let uv = c.xy / max( c.w, 1e-4 ) * vec2f( 0.5, -0.5 ) + 0.5;
	return all( uv > vec2f( 0.1 ) ) && all( uv < vec2f( 0.9 ) ) && c.w > 0.0;
}
#endif

fn fragInput( vs: VSOut, front: bool ) -> FragInput {
	var in: FragInput;
	in.vs = vs;
	in.P = vs.worldPos;
	var N = normalize( vs.normal );
#if DOUBLE_SIDED
	N = select( -N, N, front );
#endif
#if BACK_SIDE
	N = -N;
#endif
	in.N = N;
	in.V = normalize( frame.cameraPos - vs.worldPos );
	in.uv = vs.uv;
	in.color = vs.color;
	in.front = front;
	in.pixel = vs.clip.xy;
	return in;
}

fn surfaceOf( in: FragInput ) -> Surface {
	var s = defaultSurface( in.N );
	s.albedo = mat.color * in.color.rgb;
	s.alpha = mat.opacity * in.color.a;
	s.roughness = mat.roughness;
	s.metalness = mat.metalness;
	s.emissive = mat.emissive;
	materialSurface( in, &s );
	return s;
}

#if PASS_DEPTH
#if NEEDS_DEPTH_FRAGMENT
@fragment fn fs( vs: VSOut, @builtin( front_facing ) front: bool ) {
	let in = fragInput( vs, front );
#if HAS_SHADOW_HOOK
	if ( ! materialShadow( in ) ) { discard; }
#else
	let s = surfaceOf( in );
	if ( s.alpha < mat.alphaTest ) { discard; }
#endif
}
#endif
#else

#if PASS_MAIN
struct FragOut {
	@location( 0 ) color: vec4f,
	@location( 1 ) velocity: vec4f,
	@location( 2 ) mask: vec4f,
};
#else
struct FragOut {
	@location( 0 ) color: vec4f,
};
#endif

@fragment fn fs( vs: VSOut, @builtin( front_facing ) front: bool ) -> FragOut {
	let in = fragInput( vs, front );
#if REFRACTION_CLIP
#if !CLIP_DISTANCES
	// the water's refraction source only holds what is under the water (pass.defines)
	if ( in.P.y > frame.seaLevel + REFRACTION_CLIP_MARGIN ) { discard; }
#endif
#endif
#if PASS_MAIN && !PASS_LATE && LIT && !IS_WATER && !ALPHA_TEST && !STUDIO_LIGHTING
	// hidden under the water (see submergedHidden): an ambient colour, keeping depth and motion
	if ( submergedHidden( in.P ) ) {
		var so: FragOut;
		so.color = vec4f( mat.color * in.color.rgb * hookEnvDiffuse( in.N ) * hookAmbientModulation( in.P, in.N ), 1.0 );
		let cur0 = vs.curClip.xy / vs.curClip.w;
		let prev0 = vs.prevClip.xy / vs.prevClip.w;
		so.velocity = vec4f( ( cur0 - prev0 ) * vec2f( 0.5, -0.5 ), 0.0, 1.0 );
		so.mask = vec4f( 0.0 );
		return so;
	}
#endif
	var s = surfaceOf( in );
#if ALPHA_TEST
	if ( s.alpha < mat.alphaTest ) { discard; }
#endif
	s.normal = normalize( s.normal );
	s.clearcoatNormal = normalize( s.clearcoatNormal );
	var r: FragResult;
#if LIT
	r.color = vec4f( shadeSurface( s, in.P, in.V, in.pixel ), s.alpha );
#else
	r.color = vec4f( s.albedo + s.emissive, s.alpha );
#endif
#if PASS_MAIN
	let cur = vs.curClip.xy / vs.curClip.w;
	let prev = vs.prevClip.xy / vs.prevClip.w;
	r.velocity = vec4f( ( cur - prev ) * vec2f( 0.5, -0.5 ), 0.0, 1.0 );
#else
	r.velocity = vec4f( 0.0 );
#endif
	r.mask = vec4f( 0.0 );
	materialOutput( in, s, &r );
	var out: FragOut;
	out.color = r.color;
#if PASS_MAIN
#if PASS_LATE
	// premultiplied: opaque outputs overwrite, blended ones weight their motion by coverage
#if VELOCITY_OPAQUE
	// the fragment owns the motion of its pixel even when its colour is blended (AirMotes specks)
	let a = VELOCITY_WEIGHT;
#else
	let a = select( 1.0, r.color.a, TRANSPARENT_F ) * VELOCITY_WEIGHT;
#endif
	out.velocity = vec4f( r.velocity.xy * a, 0.0, a );
#else
	out.velocity = r.velocity;
#endif
	out.mask = r.mask;
#endif
	return out;
}
#endif
`,m=e.shadow?`fn materialShadow( in: FragInput ) -> bool {\n${e.shadow}\n}\n`:``;a.HAS_SHADOW_HOOK=+!!e.shadow,a.NEEDS_DEPTH_FRAGMENT=r===`depth`&&(e.alphaTest>0||e.shadow)?1:0,a.HAS_POSITION=+!!i.has(`position`);let h=p.replace(`fn fragInput(`,m+`fn fragInput(`).replace(/\bTRANSPARENT_F\b/g,e.transparent?`true`:`false`).replace(/\bVELOCITY_WEIGHT\b/g,zn(e.velocityWeight)).replace(/\bREFRACTION_CLIP_MARGIN\b/g,zn((n.defines&&n.defines.REFRACTION_CLIP_MARGIN)??0)),g=[j,Mn,...e.modules];return(r!==`depth`||dt(e.modules).includes(Nn))&&(g=[j,Mn,...Tn(),Nn,...e.modules]),e.lightingHooks===!1&&!dt(e.modules).includes(Nn)&&(g=[j,Mn,jn,...e.modules]),{code:h,modules:g,defines:a,bindings:{mat:{uniform:e.uniformBlock},...e.bindings},hasFragment:r!==`depth`||a.NEEDS_DEPTH_FRAGMENT===1}}function zn(e){let t=String(e);return t.includes(`.`)||t.includes(`e`)?t:t+`.0`}var Bn=0,Vn={color:[`vec3f`,null],opacity:[`f32`,1],emissive:[`vec3f`,null],roughness:[`f32`,1],metalness:[`f32`,0],alphaTest:[`f32`,0]},Hn=class{constructor(e={}){this.id=Bn++,this.isMaterial=!0,this.name=e.name||`material`+this.id,this.version=0,this.modules=e.modules||[],this.varyings=e.varyings||{},this.attributes=e.attributes||{},this.vertex=e.vertex||``,this.surface=e.surface||``,this.output=e.output||``,this.shadow=e.shadow||``,this.defines={...e.defines||{}},this.lit=e.lit!==!1,this.side=e.side||`front`,this.transparent=!!e.transparent,this.blending=e.blending||(this.transparent?`normal`:`none`),this.depthWrite=e.depthWrite??!this.transparent,this.depthTest=e.depthTest??!0,this.depthCompare=e.depthCompare||null,this.depthBias=e.depthBias||0,this.depthBiasSlopeScale=e.depthBiasSlopeScale||0,this.colorWrite=e.colorWrite??!0,this.topology=e.topology||`triangle-list`,this.visible=e.visible??!0,this.vertexColors=!!e.vertexColors,this.velocityWeight=e.velocityWeight??1,this.underwaterLighting=e.underwaterLighting||`full`,this.appliesHillShadow=!!e.appliesHillShadow,this.localLightsCheap=!!e.localLightsCheap,this.receiveShadows=e.receiveShadows??!0,this.userData=e.userData||{};let t={...Vn};for(let n in e.uniforms||{})t[n]=e.uniforms[n];this.uniformBlock=new ot(`MaterialParams`+this.id,t,{label:this.name}),this.uniforms=this.uniformBlock.fields;let n=this.uniforms;n.color.value=Wn(e.color,new Kt(1,1,1)),n.emissive.value=Wn(e.emissive,new Kt(0,0,0)),e.roughness!==void 0&&(n.roughness.value=e.roughness),e.metalness!==void 0&&(n.metalness.value=e.metalness),e.opacity!==void 0&&(n.opacity.value=e.opacity),e.alphaTest!==void 0&&(n.alphaTest.value=e.alphaTest),this.bindings={};for(let t in e.textures||{}){let n=e.textures[t];this.bindings[t]=n&&n.isTexture||typeof n==`function`?{texture:n}:n}for(let t in e.storage||{}){let n=e.storage[t];this.bindings[t]=n&&n.isStorageBuffer?{storage:n,access:`read`}:n}Object.assign(this.bindings,e.bindings||{}),this._listeners=[]}get color(){return this.uniforms.color.value}set color(e){this.uniforms.color.value=Wn(e,this.uniforms.color.value)}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=Wn(e,this.uniforms.emissive.value)}get roughness(){return this.uniforms.roughness.value}set roughness(e){this.uniforms.roughness.value=e}get metalness(){return this.uniforms.metalness.value}set metalness(e){this.uniforms.metalness.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms.opacity.value=e}get alphaTest(){return this.uniforms.alphaTest.value}set alphaTest(e){e>0!=this.uniforms.alphaTest.value>0&&(this.needsUpdate=!0),this.uniforms.alphaTest.value=e}set(e,t){this.uniformBlock.set(e,t)}set needsUpdate(e){e&&this.version++}setDefine(e,t){this.defines[e]!==t&&(this.defines[e]=t,this.version++)}pipelineKey(){return`${this.id}.${this.version}.${this.side}.${this.transparent}.${typeof this.blending==`string`?this.blending:JSON.stringify(this.blending)}.${this.depthWrite}.${this.depthTest}.${this.depthCompare}.${this.colorWrite}.${this.topology}.${this.alphaTest>0}.${this.underwaterLighting}.${this.appliesHillShadow}.${this.localLightsCheap}.${this.receiveShadows}.${this.depthBias}.${this.depthBiasSlopeScale}.${this.vertexColors}`}allDefines(){return{...this.defines,UNDERWATER_LIGHTING:{none:0,lite:1,full:2}[this.underwaterLighting]??2,HILL_SHADOW_SELF:+!!this.appliesHillShadow,LOCAL_LIGHTS_CHEAP:+!!this.localLightsCheap,ALPHA_TEST:+(this.alphaTest>0),DOUBLE_SIDED:+(this.side===`double`),BACK_SIDE:+(this.side===`back`),TRANSPARENT:+!!this.transparent,RECEIVE_SHADOWS:+!!this.receiveShadows}}addEventListener(e,t){e===`dispose`&&this._listeners.push(t)}dispose(){for(let e of this._listeners)e({target:this})}clone(){let e=Object.create(Object.getPrototypeOf(this));return Object.assign(e,this),e.id=Bn++,e.version=0,e.defines={...this.defines},e.bindings={...this.bindings},e.uniformBlock=new ot(`MaterialParams`+e.id,Object.fromEntries(this.uniformBlock.order.map(e=>[e,[this.uniformBlock.layout[e].typeStr,Un(this.uniforms[e].value)]])),{label:e.name}),e.uniforms=e.uniformBlock.fields,e._listeners=[],e}};function Un(e){return e&&typeof e==`object`&&e.clone?e.clone():Array.isArray(e)?e.map(Un):e}function Wn(e,t){return e==null?t:e.isColor?t.copy?t.copy(e):e.clone():typeof e==`number`||typeof e==`string`?t.set(e):Array.isArray(e)?t.setRGB(e[0],e[1],e[2]):e.isVector3?t.setRGB(e.x,e.y,e.z):t}function Gn(e){if(!e||e===`none`)return;if(typeof e==`object`)return e;let t=(e,t,n=`add`)=>({srcFactor:e,dstFactor:t,operation:n});switch(e){case`normal`:return{color:t(`src-alpha`,`one-minus-src-alpha`),alpha:t(`one`,`one-minus-src-alpha`)};case`premultiplied`:return{color:t(`one`,`one-minus-src-alpha`),alpha:t(`one`,`one-minus-src-alpha`)};case`additive`:return{color:t(`src-alpha`,`one`),alpha:t(`zero`,`one`)};case`add`:return{color:t(`one`,`one`),alpha:t(`one`,`one`)};case`multiply`:return{color:t(`dst`,`zero`),alpha:t(`zero`,`one`)};case`min`:return{color:t(`one`,`one`,`min`),alpha:t(`one`,`one`,`min`)};case`max`:return{color:t(`one`,`one`,`max`),alpha:t(`one`,`one`,`max`)}}throw Error(`unknown blending `+e)}var Kn={view:`mat4x4f`,proj:`mat4x4f`,viewProj:`mat4x4f`,invView:`mat4x4f`,invProj:`mat4x4f`,invViewProj:`mat4x4f`,viewProjNoJitter:`mat4x4f`,prevViewProjNoJitter:`mat4x4f`,cameraPos:[`vec3f`,new m],near:[`f32`,.1],prevCameraPos:[`vec3f`,new m],far:[`f32`,6e4],resolution:[`vec2f`,new k(1,1)],invResolution:[`vec2f`,new k(1,1)],outputResolution:[`vec2f`,new k(1,1)],jitter:[`vec2f`,new k],prevJitter:[`vec2f`,new k],frameIndex:[`u32`,0],time:[`f32`,0],dt:[`f32`,1/60],seaLevel:[`f32`,0],sunDir:[`vec3f`,new m(.3,.6,-.7).normalize()],night:[`f32`,0],sunColor:[`vec3f`,new Kt(1,1,1)],exposure:[`f32`,1],skyIrradiance:[`vec3f`,new Kt(.3,.4,.6)],cameraUnderwater:[`f32`,0],horizonColor:[`vec3f`,new Kt(.6,.7,.8)],cameraWaterHeight:[`f32`,0],waterAbsorption:[`vec3f`,new m(.42,.075,.035)],windSpeed:[`f32`,7],waterScattering:[`vec3f`,new m(.012,.018,.024)],envIntensity:[`f32`,1],windDir:[`vec2f`,new k(.35,.94).normalize()],reversedDepth:[`f32`,1],pad0:[`f32`,0],origin:[`vec3f`,new m],pad1:[`f32`,0],debug:[`vec4f`,new M]},qn=[`view`,`proj`,`viewProj`,`invView`,`invProj`,`invViewProj`,`viewProjNoJitter`,`prevViewProjNoJitter`,`cameraPos`,`near`,`prevCameraPos`,`far`,`resolution`,`invResolution`,`jitter`,`prevJitter`,`reversedDepth`],Jn=new ot(`Frame`,Kn,{label:`frame`});kt(Jn);function Yn(e){let t=new ot(`Frame`,Kn,{label:e});return t.onBeforePack=()=>{for(let e of Jn.order)qn.includes(e)||(t.fields[e].value=Jn.fields[e].value)},t}var Xn=Jn.fields,Zn={time:Xn.time,dt:Xn.dt,seaLevel:Xn.seaLevel,sunDir:Xn.sunDir,sunColor:Xn.sunColor,skyIrradiance:Xn.skyIrradiance,horizonColor:Xn.horizonColor,waterAbsorption:Xn.waterAbsorption,waterScattering:Xn.waterScattering,cameraUnderwater:Xn.cameraUnderwater,cameraWaterHeight:Xn.cameraWaterHeight,exposure:Xn.exposure,windDir:Xn.windDir,windSpeed:Xn.windSpeed,night:Xn.night,envIntensity:Xn.envIntensity},Qn=new C,$n=new m;function er(e){$n.copy(e),Jn.fields.origin.value.copy(e)}function tr(){return $n}function nr(e,t,n,{jitterX:r=0,jitterY:i=0,prevViewProj:a=null,prevCameraPos:o=null,prevOrigin:s=null,block:c=Jn}={}){let l=c.fields;e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert();let u=$n,d=e.matrixWorld.clone(),f=d.elements;f[12]-=u.x*f[15],f[13]-=u.y*f[15],f[14]-=u.z*f[15];let p=d.clone().invert(),h=e.projectionMatrix;l.view.value=p,l.proj.value=h.clone();let g=new C().multiplyMatrices(h,p);l.viewProjNoJitter.value=g.clone();let _=2*r/t,v=2*i/n;Qn.makeTranslation(_,v,0);let y=new C().multiplyMatrices(Qn,g);l.viewProj.value=y,l.invView.value=d,l.invProj.value=h.clone().invert(),l.invViewProj.value=y.clone().invert();let b=s?u.x-s.x:0,x=s?u.y-s.y:0,S=s?u.z-s.z:0;l.prevViewProjNoJitter.value=a?a.clone().multiply(Qn.makeTranslation(b,x,S)):g.clone(),l.cameraPos.value=new m().setFromMatrixPosition(d),l.prevCameraPos.value=o?o.clone().sub(new m(b,x,S)):l.cameraPos.value.clone(),l.near.value=e.near,l.far.value=e.far,l.resolution.value=new k(t,n),l.invResolution.value=new k(1/t,1/n),l.prevJitter.value=l.jitter.value?l.jitter.value.clone():new k,l.jitter.value=new k(_,v),l.reversedDepth.value=e.reversedDepth===!1?0:1}var rr=new en,ir=new cn,ar=new C,or=new m,sr=new m,cr=new WeakMap;function lr(e,t,n){e.set(n,t);let r=tr();if(r.x!==0||r.y!==0||r.z!==0)for(let i=0;i<4;i++){let a=n[i*4+3];a!==0&&(e[t+i*4]=n[i*4]-r.x*a,e[t+i*4+1]=n[i*4+1]-r.y*a,e[t+i*4+2]=n[i*4+2]-r.z*a)}}var ur=0,dr=256,fr=class{constructor(){this.pipelines=new Map,this.geometries=new WeakMap,this.capacity=8192,this.drawBuffer=null,this.drawData=null,this.drawCount=0,this.frame=-1,this.stats={draws:0,triangles:0,pipelines:0},this.drawLayout=null,this.drawBindGroup=null,this.syncPipelines=!0}_ensureDrawBuffer(){this.drawBuffer&&this.drawData.byteLength>=this.capacity*dr||(this.drawBuffer&&this.drawBuffer.destroy(),this.drawBuffer=o.device.createBuffer({label:`draws`,size:this.capacity*dr,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.drawData=new Float32Array(this.capacity*dr/4),this.drawLayout=Tt([{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:160}}],`draw`),this.drawBindGroup=o.device.createBindGroup({label:`draws`,layout:this.drawLayout,entries:[{binding:0,resource:{buffer:this.drawBuffer,size:160}}]}))}_beginFrame(){this.frame!==o.frame&&(this.frame=o.frame,this._ensureDrawBuffer(),this.drawCount>this.capacity*.75&&(this.capacity*=2,this._ensureDrawBuffer()),this.drawCount=0,o.onSubmit(()=>{this.drawCount&&o.queue.writeBuffer(this.drawBuffer,0,this.drawData.buffer,0,this.drawCount*dr)}),this.stats.draws=0,this.stats.triangles=0)}_slot(e){let t=e.__draw;if(t||=e.__draw={frame:-1,slot:0,cur:new Float64Array(16),prev:new Float64Array(16),has:!1},t.frame===o.frame)return t.slot;if(this.drawCount>=this.capacity)throw Error(`MeshRenderer: draw buffer full`);t.frame=o.frame,t.slot=this.drawCount++;let n=e.matrixWorld.elements;t.has&&!e.resetVelocity?t.prev.set(t.cur):t.prev.set(n),t.cur.set(n),t.has=!0,e.resetVelocity=!1;let r=t.slot*dr/4,i=this.drawData;lr(i,r,t.cur),lr(i,r+16,e.staticVelocity?t.cur:t.prev);let a=e.drawParams;if(i[r+32]=e.id??0,i[r+33]=a?a[0]:0,i[r+34]=a?a[1]:0,i[r+35]=a?a[2]:0,a&&a.length>3)for(let e=0;e<4;e++)i[r+36+e]=a[3+e]??0;return t.slot}_geometryGPU(e){let t=this.geometries.get(e);return t||(t={buffers:new Map,index:null,indexVersion:-1},this.geometries.set(e,t),e.addEventListener&&e.addEventListener(`dispose`,()=>{for(let e of t.buffers.values())e.buffer.destroy();t.index&&t.index.buffer.destroy(),this.geometries.delete(e)})),t}_attributeBuffer(e,t){let n=this._geometryGPU(e),r=t.isInterleavedBufferAttribute?t.data:t;if(r.gpuBuffer)return r.gpuBuffer.getGPU?r.gpuBuffer.getGPU():r.gpuBuffer;let i=n.buffers.get(r),a=r.version??0;if(i&&i.version===a&&i.array===r.array)return i.buffer;let s=gr(t);if((!i||i.size<s.byteLength)&&(i&&i.buffer.destroy(),i={buffer:o.device.createBuffer({label:t.name||`attribute`,size:Math.max(16,pr(s.byteLength)),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),size:s.byteLength,version:-1},n.buffers.set(r,i)),i.version!==a){let e=r.updateRanges&&r.updateRanges.length&&i.version>=0?r.updateRanges:null;if(e&&s.array===r.array){let t=r.array.BYTES_PER_ELEMENT;for(let n of e)o.queue.writeBuffer(i.buffer,n.start*t,r.array.buffer,r.array.byteOffset+n.start*t,pr(n.count*t));r.clearUpdateRanges?r.clearUpdateRanges():r.updateRanges.length=0}else mr(i.buffer,s);i.version=a}return i.array=r.array,i.buffer}_indexBuffer(e){let t=e.index;if(!t)return null;let n=this._geometryGPU(e);if(n.indexRef&&n.indexSrc===t.array&&n.indexVersion===(t.version??0))return n.indexRef;let r=t.array instanceof Uint16Array||t.array instanceof Uint32Array?t.array:new Uint32Array(t.array);return(!n.index||n.index.size<r.byteLength)&&(n.index&&n.index.buffer.destroy(),n.index={buffer:o.device.createBuffer({label:`index`,size:Math.max(16,pr(r.byteLength)),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),size:r.byteLength},n.indexVersion=-1),n.indexVersion!==(t.version??0)&&(mr(n.index.buffer,r),n.indexVersion=t.version??0),n.indexSrc=t.array,n.indexRef={buffer:n.index.buffer,format:r instanceof Uint16Array?`uint16`:`uint32`},n.indexRef}_cachedLayout(e,t,n){let r=cr.get(t);r||cr.set(t,r=new Map);let i=e.isInstancedMesh?e.instanceColor?2:1:0,a=i?n.id+`:`+i:n.id,o=r.get(a);if(o&&o.version===n.version&&o.attrsVersion===t.attributesVersion&&(!i||o.instanceMatrix===e.instanceMatrix)){let e=o.refs,n=o.names,r=t.attributes,i=!0;for(let t=0;t<n.length;t++)if(r[n[t]]!==e[t]){i=!1;break}if(i)return o.vl}let s=this._layout(e,t,n),c=s.layout.filter(e=>!e.name.startsWith(`instance`)).map(e=>e.name);return o={version:n.version,attrsVersion:t.attributesVersion,instanceMatrix:e.instanceMatrix,names:c,refs:c.map(e=>t.attributes[e]),vl:s},s.pipelines=new Map,r.set(a,o),s}_layout(e,t,n){let r=[],i=[`position`,`normal`,`uv`,`color`,...Object.keys(n.attributes)];for(let e of i){let i=t.attributes[e];i&&(e!==`color`||n.vertexColors||n.attributes.color)&&r.push({name:e,attr:i})}if(e.isInstancedMesh){for(let t=0;t<4;t++)r.push({name:`instanceMatrix`+t,attr:e.instanceMatrix,column:t});e.instanceColor&&r.push({name:`instanceColor`,attr:e.instanceColor})}let a=[],o=[],s=new Map,c=0;for(let e of r){let t=e.attr,r=t.isInterleavedBufferAttribute?t.data:t,i=!!(t.isInstancedBufferAttribute||r.isInstancedInterleavedBuffer||t.meshPerAttribute||r.meshPerAttribute)||e.name.startsWith(`instance`),l=vr(t),u=s.get(r);if(u===void 0){u=a.length,s.set(r,u);let e=t.isInterleavedBufferAttribute?t.data.stride*l.bytesPerComponent:t.itemSize*l.bytesPerComponent;a.push({src:r,attr:t,layout:{arrayStride:l.converted?l.itemSize*4:e,stepMode:i?`instance`:`vertex`,attributes:[]}})}let d=t.isInterleavedBufferAttribute?t.offset*l.bytesPerComponent:0,f=l.format,p=l.wgsl;e.column!==void 0&&(d=e.column*16,f=`float32x4`,p=`vec4f`),a[u].layout.attributes.push({shaderLocation:c,offset:d,format:f}),(e.name===`position`||e.name===`normal`)&&(p=`vec3f`),e.name===`uv`&&(p=`vec2f`),e.name===`color`&&(p=t.itemSize===4?`vec4f`:`vec3f`),e.name===`instanceColor`&&(p=`vec3f`),n.attributes[e.name]&&(p=n.attributes[e.name]),o.push({name:e.name,wgsl:p,location:c,instanced:i}),c++}return{key:o.map(e=>`${e.name}:${e.wgsl}`).join(`,`)+`|`+a.map(e=>`${e.layout.arrayStride}/${e.layout.stepMode}/${e.layout.attributes.map(e=>e.format+`@`+e.offset).join(`;`)}`).join(`,`),layout:o,buffers:a}}_pipeline(e,t,n){e.__pkFrame!==o.frame&&(e.__pk=e.pipelineKey()+`|`+Cn.version,e.__pkFrame=o.frame);let r=n.passKey,i=t.pipelines&&t.pipelines.get(r);if(i&&i.materialKey===e.__pk)return i.p;let a=`${e.__pk}|${t.key}|${r}`,s=this.pipelines.get(a);return s||=this._createPipeline(e,t,n,a),t.pipelines&&t.pipelines.set(r,{materialKey:e.__pk,p:s}),s}_createPipeline(e,t,n,r){let i=Rn(e,t.layout,n),a=Nt({modules:i.modules,bindings:i.bindings,code:i.code,defines:i.defines,stage:`render`,label:e.name}),s=Lt(a.code,e.name);this._ensureDrawBuffer();let c=o.device.createPipelineLayout({bindGroupLayouts:[a.group0.layout,a.bindings.layout,this.drawLayout]}),l=Gn(e.blending),u=[];n.kind===`main`?u=[{format:n.colorFormats[0],blend:e.transparent||n.late?l:void 0,writeMask:e.colorWrite?GPUColorWrite.ALL:0},{format:n.colorFormats[1],blend:n.late?Gn(`premultiplied`):void 0,writeMask:e.colorWrite?GPUColorWrite.ALL:0},{format:n.colorFormats[2],blend:Gn(`normal`),writeMask:e.colorWrite?GPUColorWrite.ALL:0}]:n.kind===`color`&&(u=n.colorFormats.map(t=>({format:t,blend:l,writeMask:e.colorWrite?GPUColorWrite.ALL:0})));let d=e.side,f=n.cullOverride||(d===`double`?`none`:d===`back`?`front`:`back`),p=e.depthTest?e.depthCompare||n.depthCompare:`always`,m={label:e.name+` `+n.kind,layout:c,vertex:{module:s,entryPoint:`vs`,buffers:t.buffers.map(e=>e.layout)},primitive:{topology:e.topology,cullMode:f,frontFace:`ccw`}};i.hasFragment&&(m.fragment={module:s,entryPoint:`fs`,targets:u}),n.depthFormat&&(m.depthStencil={format:n.depthFormat,depthWriteEnabled:e.depthWrite,depthCompare:p,depthBias:n.kind===`depth`?n.depthBias||0:e.depthBias,depthBiasSlopeScale:n.kind===`depth`?n.depthBiasSlopeScale||0:e.depthBiasSlopeScale});let h={handle:o.renderPipeline(m),bindings:a.bindings,label:m.label};return this.pipelines.set(r,h),this.stats.pipelines=this.pipelines.size,h}collect(e,{camera:t,layerMask:n=0xffffffff,filter:r=null,kind:i=`main`,cull:a=!0}){let o=[],s=[];t&&(t.updateMatrixWorld(),ar.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse.copy(t.matrixWorld).invert()),ir.setFromProjectionMatrix(ar,t.reversedDepth!==!1),sr.setFromMatrixPosition(t.matrixWorld));let c=this.precompiling,l=e=>{if(e.visible||c){e.isMesh&&e.material&&e.geometry&&(e.layers.mask&n)!==0&&(!r||r(e))&&(i!==`depth`||e.castShadow)&&(c||!a||!t||e.frustumCulled===!1||this._inFrustum(e))&&(e.onBeforeRender&&e.onBeforeRender(null,null,t,e.geometry,e.material,null),(e.visible||c)&&this._addItems(e,o,s));for(let t of e.children)l(t)}};return e.updateMatrixWorld(),l(e),o.sort((e,t)=>e.renderOrder-t.renderOrder||e.pipeKey-t.pipeKey||e.z-t.z),s.sort((e,t)=>e.renderOrder-t.renderOrder||t.z-e.z),{opaque:o,transparent:s}}_inFrustum(e){let t=null;return e.isInstancedMesh?(!e.boundingSphere&&e.computeBoundingSphere&&e.computeBoundingSphere(),t=e.boundingSphere):(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),t=e.geometry.boundingSphere),!t||t.radius<0||!Number.isFinite(t.radius)||(rr.copy(t).applyMatrix4(e.matrixWorld),ir.intersectsSphere(rr))}_addItems(e,t,n){let r=e.geometry,i=Array.isArray(e.material)?e.material:null,a=or.setFromMatrixPosition(e.matrixWorld).distanceToSquared(sr),o=(i,o,s)=>{if(!i||!i.visible&&!this.precompiling)return;let c={object:e,geometry:r,material:i,start:o,count:s,z:a,renderOrder:e.renderOrder||0,pipeKey:i.id};(i.transparent?n:t).push(c)},s=r.drawRange||{start:0,count:1/0};if(i&&r.groups&&r.groups.length)for(let e of r.groups){let t=Math.max(e.start,s.start),n=Math.min(e.start+e.count,s.start+s.count);n>t&&o(i[e.materialIndex],t,n-t)}else o(i?i[0]:e.material,s.start,s.count)}render(e,t){this._beginFrame(),t={kind:`main`,late:!1,colorFormats:[],depthFormat:null,depthCompare:`greater-equal`,frameBlock:Jn,layerMask:0xffffffff,...t},t.passKey=`${t.kind}.${+!!t.late}.${t.colorFormats.join(`,`)}.${t.depthFormat}.${t.depthCompare}.${t.cullOverride||``}.${t.defines?JSON.stringify(t.defines):``}`;let n=t.items||this.collect(e,t),r=o.getEncoder(),i=(t.colorViews||[]).map((e,n)=>{let r=t.clearColors?t.clearColors[n]:null;return{view:e,loadOp:r?`clear`:`load`,storeOp:`store`,clearValue:r||[0,0,0,0]}}),a={label:t.label||t.kind,colorAttachments:i};t.depthView&&(a.depthStencilAttachment={view:t.depthView,depthLoadOp:t.clearDepth===null||t.clearDepth===void 0?`load`:`clear`,depthStoreOp:`store`,depthClearValue:t.clearDepth??0}),t.timestampWrites&&(a.timestampWrites=t.timestampWrites);let s=r.beginRenderPass(a);t.viewport&&s.setViewport(...t.viewport),s.setBindGroup(0,Mt(t.frameBlock,`render`).getBindGroup()),this.drawItems(s,n.opaque,t),t.betweenLists&&t.betweenLists(s),this.drawItems(s,n.transparent,t),t.after&&t.after(s),s.end()}drawItems(e,t,n){let r=null,i=null,a=++ur;for(let s of t){let{object:t,geometry:c,material:l}=s;if(!c.attributes.position&&!c.vertexCount&&!c.indirect)continue;let u,d;if(this.precompiling){try{u=this._cachedLayout(t,c,l),d=this._pipeline(l,u,n)}catch{continue}continue}u=this._cachedLayout(t,c,l),d=this._pipeline(l,u,n);let f=d.handle.pipeline||(this.syncPipelines?o.ready(d.handle):null);if(!f)continue;d!==r&&(e.setPipeline(f),r=d);let p=d.bindings.getBindGroup(a);p!==i&&(e.setBindGroup(1,p),i=p),e.setBindGroup(2,this.drawBindGroup,[this._slot(t)*dr]);for(let t=0;t<u.buffers.length;t++)e.setVertexBuffer(t,this._attributeBuffer(c,u.buffers[t].attr));let m=t.isInstancedMesh?t.count:c.instanceCount??1;if(m===0)continue;let h=this._indexBuffer(c);if(c.indirect){let t=c.indirect.buffer.getGPU?c.indirect.buffer.getGPU():c.indirect.buffer,n=c.indirect.offsets||[c.indirect.offset||0];h&&e.setIndexBuffer(h.buffer,h.format);for(let r of n)h?e.drawIndexedIndirect(t,r):e.drawIndirect(t,r),this.stats.draws++}else{if(h){let t=Math.min(s.count,c.index.count-s.start);if(t<=0)continue;e.setIndexBuffer(h.buffer,h.format),e.drawIndexed(t,m===1/0?1:m,s.start,0,0),this.stats.triangles+=t/3*m}else{let t=c.attributes.position?c.attributes.position.count:c.vertexCount,n=Math.min(s.count,t-s.start);if(n<=0)continue;e.draw(n,m,s.start,0),this.stats.triangles+=n/3*m}this.stats.draws++}}}};function pr(e){return Math.ceil(e/4)*4}function mr(e,t){if(t.byteLength%4==0){o.queue.writeBuffer(e,0,t.buffer,t.byteOffset,t.byteLength);return}let n=new Uint8Array(pr(t.byteLength));n.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),o.queue.writeBuffer(e,0,n)}var hr=new WeakMap;function gr(e){let t=e.isInterleavedBufferAttribute?e.data:e;if(!vr(e).converted)return t.array;let n=hr.get(t);if(n&&n.version===t.version)return n.array;let r=e.count,i=e.itemSize,a=new Float32Array(r*i),o=e.normalized?_r(t.array):1;for(let e=0;e<r*i;e++)a[e]=t.array[e]/o;return hr.set(t,{version:t.version,array:a}),a}function _r(e){return e instanceof Uint8Array?255:e instanceof Int8Array?127:e instanceof Uint16Array?65535:e instanceof Int16Array?32767:1}function vr(e){let t=(e.isInterleavedBufferAttribute?e.data:e).array,n=e.itemSize,r=e.normalized,i=e=>n===1?e:`vec${n}${e===`f32`?`f`:e===`u32`?`u`:`i`}`;if(t instanceof Float32Array)return{format:n===1?`float32`:`float32x${n}`,wgsl:i(`f32`),bytesPerComponent:4,itemSize:n};if(t instanceof Uint32Array)return{format:n===1?`uint32`:`uint32x${n}`,wgsl:i(`u32`),bytesPerComponent:4,itemSize:n};if(t instanceof Int32Array)return{format:n===1?`sint32`:`sint32x${n}`,wgsl:i(`i32`),bytesPerComponent:4,itemSize:n};let a={Uint8Array:[`uint8`,`unorm8`,1],Int8Array:[`sint8`,`snorm8`,1],Uint16Array:[`uint16`,`unorm16`,2],Int16Array:[`sint16`,`snorm16`,2]}[t.constructor.name];return a&&(n===2||n===4)&&!e.isInterleavedBufferAttribute?{format:(r?a[1]:a[0])+`x`+n,wgsl:i(r?`f32`:t instanceof Uint8Array||t instanceof Uint16Array?`u32`:`i32`),bytesPerComponent:a[2],itemSize:n}:{format:n===1?`float32`:`float32x${n}`,wgsl:i(`f32`),bytesPerComponent:4,itemSize:n,converted:!0}}var yr=class{constructor(e){this.container=e,this.renderScale=1,this.clock=new tt,this.frame=0,this.onResize=[]}async init(){let e=document.createElement(`canvas`);e.tabIndex=0,this.container.appendChild(e),this.canvas=e,this.domElement=e,await o.init({canvas:e}),this.meshRenderer=new fr,this.meshRenderer.syncPipelines=!1,this.camera=new Ze(62,window.innerWidth/window.innerHeight,.06,6e4),this.scene=new $e,window.addEventListener(`resize`,()=>this.resize()),this.resize()}setRenderScale(e){this.renderScale=e,this.resize()}get width(){return this.canvas.width}get height(){return this.canvas.height}resize(){let e=window.innerWidth,t=window.innerHeight,n=this.renderScale;this.canvas.width=Math.max(1,Math.floor(e*n)),this.canvas.height=Math.max(1,Math.floor(t*n)),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),Jn.fields.outputResolution.value.set(this.canvas.width,this.canvas.height);for(let n of this.onResize)n(e,t)}currentTexture(){return o.context.getCurrentTexture()}start(e){let t=n=>{this.clock.update(n);let r=this.clock.getDelta();r>.1&&(r=.1),this.frame++,e(r,this.clock.getElapsed()),this._raf=requestAnimationFrame(t)};this._raf=requestAnimationFrame(t)}stop(){cancelAnimationFrame(this._raf)}},br=0,N=class{constructor(e={}){this.id=br++,this.label=e.label||e.name||`texture`+this.id,this.width=Math.max(1,e.width||1),this.height=Math.max(1,e.height||1),this.depth=Math.max(1,e.depth||(e.dimension===`cube`?6:1)),this.dimension=e.dimension||`2d`,this.format=e.format||`rgba8unorm`,this.mipsOption=e.mips??!1,this.sampleCount=e.sampleCount||1;let t=e.usage||[`sample`,`copyDst`];this.usageList=t,this.sampler=e.sampler||`linearClamp`,this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,e.data&&(this.pendingData=e.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension===`3d`?this.depth:1)))+1:typeof this.mipsOption==`number`?this.mipsOption:1}get usage(){let e=0;for(let t of this.usageList)e|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[t];return this.mipLevelCount>1&&(e|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),e}get isDepth(){return this.format.startsWith(`depth`)}get sampleType(){return l(this.format)}wgslType(e=this.defaultViewDimension){let t=this.sampleType;if(t===`depth`)return{"2d":`texture_depth_2d`,"2d-array":`texture_depth_2d_array`,cube:`texture_depth_cube`}[e];let n=t===`uint`?`u32`:t===`sint`?`i32`:`f32`;return`texture_${e.replace(`-`,`_`)}<${n}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let e=this.dimension===`3d`?`3d`:`2d`;if(this.gpu=o.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:e,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(e=null){let t=this.getGPU(),n=e?JSON.stringify(e):``,r=this._views.get(n);return r||(r=t.createView({label:this.label+n,dimension:e?.dimension||this.defaultViewDimension,...e||{}}),this._views.set(n,r)),r}resize(e,t,n=this.depth){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),e===this.width&&t===this.height&&n===this.depth&&this.gpu)return!1;if(this.width=e,this.height=t,this.depth=n,this.gpu){let e=this.gpu;o.onSubmit(null,()=>e.destroy()),this.gpu=null}return this._create(),!0}upload(e,{mip:t=0,layer:n=0,layers:r=null,width:i=null,height:a=null,x:s=0,y:l=0}={}){if(!this.gpu){if(t===0&&n===0&&!i){this.pendingData=e,this.getGPU();return}this.getGPU()}let u=c(this.format).bytes,d=i||Math.max(1,this.width>>t),f=a||Math.max(1,this.height>>t),p=r||(this.dimension===`3d`?Math.max(1,this.depth>>t):this.depth-n),m=e instanceof ArrayBuffer?e:e.buffer,h=e instanceof ArrayBuffer?0:e.byteOffset;o.queue.writeTexture({texture:this.gpu,mipLevel:t,origin:{x:s,y:l,z:n}},m,{offset:h,bytesPerRow:d*u,rowsPerImage:f},{width:d,height:f,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}},xr=class{constructor(e,t,{colors:n=[`rgba16float`],depth:r=null,label:i=`rt`,mips:a=!1,usage:o=[`sample`,`render`,`copySrc`,`copyDst`],depthUsage:s=[`sample`,`render`,`copySrc`,`copyDst`],scale:c=1}={}){this.label=i,this.width=Math.max(1,e|0),this.height=Math.max(1,t|0),this.scale=c,this.textures=n.map((e,t)=>{let n=typeof e==`string`?{format:e}:e;return new N({label:`${i}.${n.name||t}`,width:this.width,height:this.height,format:n.format,mips:n.mips??a,usage:n.usage||o})}),this.depthTexture=r?new N({label:i+`.depth`,width:this.width,height:this.height,format:r,usage:s}):null}get texture(){return this.textures[0]}get formats(){return this.textures.map(e=>e.format)}setSize(e,t){if(e=Math.max(1,e|0),t=Math.max(1,t|0),e===this.width&&t===this.height)return!1;this.width=e,this.height=t;for(let n of this.textures)n.resize(e,t);return this.depthTexture&&this.depthTexture.resize(e,t),!0}},Sr=0,Cr=class{constructor({label:e,count:t,type:n=`vec4f`,stride:r=null,data:i=null,usage:a=[]}){if(this.id=Sr++,this.label=e||`buffer`+this.id,this.count=t,this.type=n,this.stride=r||{f32:4,u32:4,i32:4,"atomic<u32>":4,"atomic<i32>":4,vec2f:8,vec2u:8,vec3f:16,vec4f:16,vec4u:16,vec4i:16,mat4x4f:64}[n],!this.stride)throw Error(`StorageBuffer ${this.label}: pass a stride for ${n}`);this.byteLength=Math.max(16,t*this.stride),this.extraUsage=a,this.gpu=null,this.version=0,this.pendingData=i,this.isStorageBuffer=!0}getGPU(){if(!this.gpu){let e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;for(let t of this.extraUsage)e|={vertex:GPUBufferUsage.VERTEX,index:GPUBufferUsage.INDEX,indirect:GPUBufferUsage.INDIRECT,uniform:GPUBufferUsage.UNIFORM}[t];if(this.gpu=o.device.createBuffer({label:this.label,size:Math.ceil(this.byteLength/4)*4,usage:e}),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.write(e)}}return this.gpu}write(e,t=0){if(!this.gpu){if(t===0){this.pendingData=e,this.getGPU();return}this.getGPU()}o.queue.writeBuffer(this.gpu,t,e.buffer||e,e.byteOffset||0,e.byteLength??void 0)}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null}},wr=1.2,Tr=class{constructor(e){this.dom=e,this.keys=new Set,this.pressed=new Set,this.look={x:0,y:0},this.wheel=0,this.passWheel=!1,this.mouseDown=!1,this.rightDown=!1,this.locked=!1,this.enabled=!0,this.caps=!1,this.dolly=0,this.pan={x:0,y:0},this.touch=!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches),this.onTouch=null,this._touchSeen=!1,this._pointers=new Map,e.style.touchAction=`none`,window.addEventListener(`keydown`,e=>{e.getModifierState&&(this.caps=e.getModifierState(`CapsLock`)),(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`SELECT`&&e.target.tagName!==`TEXTAREA`)&&(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),[`Space`,`ArrowUp`,`ArrowDown`,`Tab`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>{e.getModifierState&&(this.caps=e.getModifierState(`CapsLock`)),this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`mousedown`,e=>{e.button===0&&(this.mouseDown=!0),e.button===2&&(this.rightDown=!0)}),window.addEventListener(`mouseup`,e=>{e.button===0&&(this.mouseDown=!1),e.button===2&&(this.rightDown=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{(this.locked||this.mouseDown||this.rightDown)&&(this.look.x+=e.movementX,this.look.y+=e.movementY)}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType!==`mouse`){this._noteTouch(),this._pointers.set(t.pointerId,{x:t.clientX,y:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}}}),window.addEventListener(`pointermove`,e=>{let t=this._pointers.get(e.pointerId);if(!t)return;let n=this._pointers.size;if(n===1)this.look.x+=(e.clientX-t.x)*wr,this.look.y+=(e.clientY-t.y)*wr;else if(n===2){let n=null;for(let[t,r]of this._pointers)t!==e.pointerId&&(n=r);let r=Math.hypot(t.x-n.x,t.y-n.y),i=Math.hypot(e.clientX-n.x,e.clientY-n.y);this.dolly+=i-r,this.pan.x+=(e.clientX-t.x)/2,this.pan.y+=(e.clientY-t.y)/2}t.x=e.clientX,t.y=e.clientY});let t=e=>{this._pointers.delete(e.pointerId)};window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY),(!this.passWheel||this.locked)&&e.preventDefault()},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e})}_noteTouch(){this.touch=!0,this._touchSeen||(this._touchSeen=!0,this.onTouch&&this.onTouch())}requestLock(){this.locked||this.dom.requestPointerLock?.()?.catch?.(()=>{})}down(e){return this.enabled&&this.keys.has(e)}hit(e){return this.enabled&&this.pressed.has(e)}consumeLook(){let e={x:this.look.x,y:this.look.y};return this.look.x=0,this.look.y=0,e}consumeDolly(){let e=this.dolly;return this.dolly=0,e}consumePan(){let e={x:this.pan.x,y:this.pan.y};return this.pan.x=0,this.pan.y=0,e}consumeWheel(){let e=this.wheel;return this.wheel=0,e}endFrame(){this.pressed.clear()}},Er=class extends Ge{constructor(){super(),this.type=`Group`}};Er.prototype.isGroup=!0;var Dr=35044,Or=new m,kr=new k,Ar={getComponent(e,t){let n=this.array[this._idx(e,t)];return this.normalized?Ee(n,this.array):n},setComponent(e,t,n){return this.array[this._idx(e,t)]=this.normalized?De(n,this.array):n,this},getX(e){return this.getComponent(e,0)},getY(e){return this.getComponent(e,1)},getZ(e){return this.getComponent(e,2)},getW(e){return this.getComponent(e,3)},setX(e,t){return this.setComponent(e,0,t)},setY(e,t){return this.setComponent(e,1,t)},setZ(e,t){return this.setComponent(e,2,t)},setW(e,t){return this.setComponent(e,3,t)},setXY(e,t,n){return this.setComponent(e,0,t),this.setComponent(e,1,n)},setXYZ(e,t,n,r){return this.setComponent(e,0,t),this.setComponent(e,1,n),this.setComponent(e,2,r)},setXYZW(e,t,n,r,i){return this.setComponent(e,0,t),this.setComponent(e,1,n),this.setComponent(e,2,r),this.setComponent(e,3,i)},applyMatrix3(e){if(this.itemSize===2)for(let t=0;t<this.count;t++)kr.fromBufferAttribute(this,t).applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0;t<this.count;t++)Or.fromBufferAttribute(this,t).applyMatrix3(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this},applyMatrix4(e){for(let t=0;t<this.count;t++)Or.fromBufferAttribute(this,t).applyMatrix4(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this},applyNormalMatrix(e){for(let t=0;t<this.count;t++)Or.fromBufferAttribute(this,t).applyNormalMatrix(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this},transformDirection(e){for(let t=0;t<this.count;t++)Or.fromBufferAttribute(this,t).transformDirection(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}},jr=class extends u{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`BufferAttribute: array should be a Typed Array.`);this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Dr,this.updateRanges=[],this.gpuType=1015,this.version=0,this.onUploadCallback=Mr}set needsUpdate(e){e===!0&&this.version++}_idx(e,t){return e*this.itemSize+t}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}onUpload(e){return this.onUploadCallback=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){let r=this.itemSize;e*=r,n*=t.itemSize;for(let i=0;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}set(e,t=0){return this.array.set(e,t),this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}dispose(){this.dispatchEvent({type:`dispose`})}};Object.assign(jr.prototype,Ar),jr.prototype.isBufferAttribute=!0;function Mr(){}var Nr=class extends jr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Pr=class extends jr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},P=class extends jr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fr=class e extends jr{constructor(e,t,n,r=1){super(e,t,n),this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(){return new e(this.array,this.itemSize).copy(this)}};Fr.prototype.isInstancedBufferAttribute=!0;var Ir=class extends u{constructor(e,t){super(),this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Dr,this.updateRanges=[],this.version=0,this.uuid=oe(),this.onUploadCallback=Mr}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}set(e,t=0){return this.array.set(e,t),this}onUpload(e){return this.onUploadCallback=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0;r<this.stride;r++)this.array[e+r]=t.array[n+r];return this}clone(){return new this.constructor(new this.array.constructor(this.array),this.stride).copy(this)}dispose(){this.dispatchEvent({type:`dispose`})}};Ir.prototype.isInterleavedBuffer=!0;var Lr=class e extends Ir{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(){return new e(new this.array.constructor(this.array),this.stride,this.meshPerAttribute)}};Lr.prototype.isInstancedInterleavedBuffer=!0;var Rr=class{constructor(e,t,n,r=!1){this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}_idx(e,t){return e*this.data.stride+this.offset+t}clone(){let e=new this.array.constructor(this.count*this.itemSize);for(let t=0;t<this.count;t++)for(let n=0;n<this.itemSize;n++)e[t*this.itemSize+n]=this.array[this._idx(t,n)];return new jr(e,this.itemSize,this.normalized)}};Object.assign(Rr.prototype,Ar),Rr.prototype.isInterleavedBufferAttribute=!0;var zr=0,Br=new C,Vr=new D,Hr=new d,Ur=new Xt,Wr=new m,Gr=new m;function Kr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var qr=class e extends u{constructor(){super(),Object.defineProperty(this,"id",{value:zr++}),this.uuid=oe(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Kr(e)?Pr:Nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this.attributesVersion=(this.attributesVersion||0)+1,this}deleteAttribute(e){return delete this.attributes[e],this.attributesVersion=(this.attributesVersion||0)+1,this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;n!==void 0&&(n.applyNormalMatrix(Vr.getNormalMatrix(e)),n.needsUpdate=!0);let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return this.applyMatrix4(Br.makeRotationFromQuaternion(e))}rotateX(e){return this.applyMatrix4(Br.makeRotationX(e))}rotateY(e){return this.applyMatrix4(Br.makeRotationY(e))}rotateZ(e){return this.applyMatrix4(Br.makeRotationZ(e))}translate(e,t,n){return this.applyMatrix4(Br.makeTranslation(e,t,n))}scale(e,t,n){return this.applyMatrix4(Br.makeScale(e,t,n))}lookAt(e){return Br.lookAt(e,Wr.set(0,0,0),new m(0,1,0)),Hr.setFromRotationMatrix(Br),this.applyQuaternion(Hr)}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z)}setFromPoints(e){let t=[];for(let n of e)t.push(n.x,n.y,n.z||0);return this.setAttribute(`position`,new P(t,3))}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position;e===void 0?this.boundingBox.makeEmpty():this.boundingBox.setFromBufferAttribute(e)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position;if(e===void 0){this.boundingSphere.makeEmpty();return}let t=this.boundingSphere.center;Ur.setFromBufferAttribute(e).getCenter(t);let n=0;for(let r=0;r<e.count;r++)n=Math.max(n,t.distanceToSquared(Wr.fromBufferAttribute(e,r)));this.boundingSphere.radius=Math.sqrt(n)}computeTangents(){let e=this.index,t=this.attributes.position,n=this.attributes.normal,r=this.attributes.uv;if(e===null||t===void 0||n===void 0||r===void 0){console.error(`BufferGeometry.computeTangents(): missing required attributes (index, position, normal or uv)`);return}let i=t.count;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new jr(new Float32Array(4*i),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<i;e++)o[e]=new m,s[e]=new m;let c=new m,l=new m,u=new m,d=new k,f=new k,p=new k,h=new m,g=new m,_=(e,n,i)=>{c.fromBufferAttribute(t,e),l.fromBufferAttribute(t,n),u.fromBufferAttribute(t,i),d.fromBufferAttribute(r,e),f.fromBufferAttribute(r,n),p.fromBufferAttribute(r,i),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(h.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),g.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(h),o[n].add(h),o[i].add(h),s[e].add(g),s[n].add(g),s[i].add(g))},v=this.groups.length?this.groups:[{start:0,count:e.count}];for(let t of v)for(let n=t.start;n<t.start+t.count;n+=3)_(e.getX(n),e.getX(n+1),e.getX(n+2));let y=new m,b=new m,x=new m,S=new m,C=e=>{b.fromBufferAttribute(n,e),x.copy(b);let t=o[e];y.copy(t).sub(b.multiplyScalar(b.dot(t))).normalize(),S.crossVectors(x,t);let r=S.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,r)};for(let t of v)for(let n=t.start;n<t.start+t.count;n++)C(e.getX(n))}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t===void 0)return;let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new jr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0;e<n.count;e++)n.setXYZ(e,0,0,0);let r=new m,i=new m,a=new m,o=new m,s=new m,c=new m,l=new m,u=new m;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),o.subVectors(a,i),s.subVectors(r,i),o.cross(s),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,p),u.fromBufferAttribute(n,m),c.add(o),l.add(o),u.add(o),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let e=0,c=t.count;e<c;e+=3)r.fromBufferAttribute(t,e),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),o.subVectors(a,i),s.subVectors(r,i),o.cross(s),n.setXYZ(e,o.x,o.y,o.z),n.setXYZ(e+1,o.x,o.y,o.z),n.setXYZ(e+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wr.fromBufferAttribute(e,t).normalize(),e.setXYZ(t,Wr.x,Wr.y,Wr.z)}toNonIndexed(){if(this.index===null)return console.warn(`BufferGeometry.toNonIndexed(): geometry is already non-indexed.`),this;let t=new e,n=this.index,r=e=>{let t=e.itemSize,r=new e.array.constructor(n.count*t);for(let i=0;i<n.count;i++){let a=n.getX(i);for(let n=0;n<t;n++)r[i*t+n]=e.array[e._idx(a,n)]}return new jr(r,t,e.normalized)};for(let e in this.attributes)t.setAttribute(e,r(this.attributes[e]));for(let e in this.morphAttributes)t.morphAttributes[e]=this.morphAttributes[e].map(r);t.morphTargetsRelative=this.morphTargetsRelative;for(let e of this.groups)t.addGroup(e.start,e.count,e.materialIndex);return t}clone(){return new e().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.name=e.name,e.index!==null&&this.setIndex(e.index.clone());for(let t in e.attributes)this.setAttribute(t,e.attributes[t].clone());for(let t in e.morphAttributes)this.morphAttributes[t]=e.morphAttributes[t].map(e=>e.clone());this.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)this.addGroup(t.start,t.count,t.materialIndex);return e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};qr.prototype.isBufferGeometry=!0;var Jr=class e extends qr{constructor(){super(),this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new e().copy(this)}};Jr.prototype.isInstancedBufferGeometry=!0;var Yr=class extends Ge{constructor(e=new qr,t=null){super(),this.type=`Mesh`,this.geometry=e,this.material=t,this.count=1}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}};Yr.prototype.isMesh=!0;var Xr=new C,Zr=new Xt,Qr=new en,$r=class e extends Yr{constructor(e,t,n){super(e,t),this.type=`InstancedMesh`,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Xr.identity())}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}getColorAt(e,t){return t.fromArray(this.instanceColor.array,e*3)}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<this.count;t++)this.getMatrixAt(t,Xr),Zr.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Zr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<this.count;t++)this.getMatrixAt(t,Xr),Qr.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}clone(t){return new e(this.geometry,this.material,this.count).copy(this,t)}dispose(){this.dispatchEvent({type:`dispose`})}};$r.prototype.isInstancedMesh=!0;function ei(e,t,n,r,i){t&&e.setIndex(t),e.setAttribute(`position`,new P(n,3)),e.setAttribute(`normal`,new P(r,3)),e.setAttribute(`uv`,new P(i,2))}var ti=class extends qr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a},r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let o=[],s=[],c=[],l=[],u=0,d=0,f=new m,p=(e,t,n,r,i,a,p,m,h,g,_)=>{let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0;for(let a=0;a<w;a++){let o=a*y-x;for(let u=0;u<C;u++){let d=u*v-b;f[e]=d*r,f[t]=o*i,f[n]=S,s.push(f.x,f.y,f.z),f[e]=0,f[t]=0,f[n]=m>0?1:-1,c.push(f.x,f.y,f.z),l.push(u/h,1-a/g),T++}}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=u,r=n+t+C*e,i=n+t+C*(e+1),a=n+(t+1)+C*(e+1),s=n+(t+1)+C*e;o.push(r,i,s,i,a,s),ee+=6}this.addGroup(d,ee,_),d+=ee,u+=T};p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),ei(this,o,s,c,l)}},ni=class extends qr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=[],d=[],f=[],p=[],h=new m;for(let u=0;u<=n;u++){let m=[],g=u/n,_=0;u===0&&a===0?_=.5/t:u===n&&s===Math.PI&&(_=-.5/t);for(let n=0;n<=t;n++){let s=n/t,l=Math.sin(a+g*o);h.set(-e*Math.cos(r+s*i)*l,e*Math.cos(a+g*o),e*Math.sin(r+s*i)*l),d.push(h.x,h.y,h.z),h.normalize(),f.push(h.x,h.y,h.z),p.push(s+_,1-g),m.push(c++)}l.push(m)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&u.push(t,i,c),(e!==n-1||s<Math.PI)&&u.push(i,o,c)}ei(this,u,d,f,p)}},ri=class extends qr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s},r=Math.floor(r),i=Math.floor(i);let c=[],l=[],u=[],d=[],f=[],p=n/2,h=0,g=0,_=new m;{let a=0,m=(t-e)/n;for(let a=0;a<=i;a++){let c=[],g=a/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,a=Math.sin(i),f=Math.cos(i);l.push(v*a,-g*n+p,v*f),_.set(a,m,f).normalize(),u.push(_.x,_.y,_.z),d.push(t,1-g),c.push(h++)}f.push(c)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let o=f[r][n],s=f[r+1][n],l=f[r+1][n+1],u=f[r][n+1];(e>0||r!==0)&&(c.push(o,s,u),a+=3),(t>0||r!==i-1)&&(c.push(s,l,u),a+=3)}this.addGroup(g,a,0),g+=a}let v=n=>{let i=h,a=n===!0?e:t,f=n===!0?1:-1,m=0;for(let e=1;e<=r;e++)l.push(0,p*f,0),u.push(0,f,0),d.push(.5,.5),h++;let _=h;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);l.push(a*i,p*f,a*n),u.push(0,f,0),d.push(n*.5+.5,i*.5*f+.5),h++}for(let e=0;e<r;e++){let t=i+e,r=_+e;n===!0?c.push(r,r+1,t):c.push(r+1,r,t),m+=3}this.addGroup(g,m,n===!0?1:2),g+=m};a===!1&&(e>0&&v(!0),t>0&&v(!1)),ei(this,c,l,u,d)}},ii=class extends ri{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}},ai=class extends qr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new m,f=new m;for(let s=0;s<=n;s++){let p=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;d.set((e+t*Math.cos(p))*Math.cos(o),(e+t*Math.cos(p))*Math.sin(o),t*Math.sin(p)),c.push(d.x,d.y,d.z),f.set(e*Math.cos(o),e*Math.sin(o),0),d.sub(f).normalize(),l.push(d.x,d.y,d.z),u.push(a/r,s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=r+1,i=n*e+t-1,a=n*(e-1)+t-1,o=n*(e-1)+t,c=n*e+t;s.push(i,a,c,a,o,c)}ei(this,s,c,l,u)}},oi=class extends qr{constructor(e=[new k(0,-.5),new k(.5,0),new k(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Math.max(0,Math.min(Math.PI*2,r));let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new m,d=new m,f=new m,p=e.length;for(let t=0;t<=p-1;t++)if(t===0){let t=e[1].x-e[0].x,n=e[1].y-e[0].y;u.set(n,-t,0),f.copy(u),u.normalize(),s.push(u.x,u.y,u.z)}else if(t===p-1)s.push(f.x,f.y,f.z);else{let n=e[t+1].x-e[t].x,r=e[t+1].y-e[t].y;u.set(r,-n,0),d.copy(u),u.add(f).normalize(),s.push(u.x,u.y,u.z),f.copy(d)}for(let i=0;i<=t;i++){let u=n+i*l*r,d=Math.sin(u),f=Math.cos(u);for(let n=0;n<=p-1;n++)a.push(e[n].x*d,e[n].y,e[n].x*f),o.push(i/t,n/(p-1)),c.push(s[3*n]*d,s[3*n+1],s[3*n]*f)}for(let e=0;e<t;e++)for(let t=0;t<p-1;t++){let n=t+e*p,r=n,a=n+p,o=n+p+1,s=n+1;i.push(r,a,s,o,s,a)}this.setIndex(i),this.setAttribute(`position`,new P(a,3)),this.setAttribute(`uv`,new P(o,2)),this.setAttribute(`normal`,new P(c,3))}},si=(1+Math.sqrt(5))/2;-si,-si,-si,-si,-si,-si;var ci=new m;function li(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ci.copy(t),ci[r]=0,ci.normalize();let l=.5*o/(o+s),u=1-ci.angleTo(e)/c;return Math.sign(ci[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ui=class extends ti{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new m,s=new m,c=new m,l=new m(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/3/6,h=.5/r;for(let r=0,a=0;r<u.length/3;r++,a+=3){o.fromArray(u,a),s.copy(o),s.x-=Math.sign(s.x)*h,s.y-=Math.sign(s.y)*h,s.z-=Math.sign(s.z)*h,s.normalize(),u[a]=l.x*Math.sign(o.x)+s.x*i,u[a+1]=l.y*Math.sign(o.y)+s.y*i,u[a+2]=l.z*Math.sign(o.z)+s.z*i,d[a]=s.x,d[a+1]=s.y,d[a+2]=s.z;let m=r*2;switch(Math.floor(r/p)){case 0:c.set(1,0,0),f[m]=li(c,s,`z`,`y`,i,n),f[m+1]=1-li(c,s,`y`,`z`,i,t);break;case 1:c.set(-1,0,0),f[m]=1-li(c,s,`z`,`y`,i,n),f[m+1]=1-li(c,s,`y`,`z`,i,t);break;case 2:c.set(0,1,0),f[m]=1-li(c,s,`x`,`z`,i,e),f[m+1]=li(c,s,`z`,`x`,i,n);break;case 3:c.set(0,-1,0),f[m]=1-li(c,s,`x`,`z`,i,e),f[m+1]=1-li(c,s,`z`,`x`,i,n);break;case 4:c.set(0,0,1),f[m]=1-li(c,s,`x`,`y`,i,e),f[m+1]=1-li(c,s,`y`,`x`,i,t);break;case 5:c.set(0,0,-1),f[m]=li(c,s,`x`,`y`,i,e),f[m+1]=1-li(c,s,`y`,`x`,i,t)}}}};function di(e){let t=e[0],n=t.array.constructor,r=t.itemSize,i=t.normalized,a=0;for(let t of e){if(t.array.constructor!==n||t.itemSize!==r||t.normalized!==i)return console.error(`mergeAttributes(): attributes differ in array type, itemSize or normalized.`),null;a+=t.count*r}let o=new n(a),s=0;for(let t of e){if(t.isInterleavedBufferAttribute)for(let e=0;e<t.count;e++)for(let n=0;n<r;n++)o[s+e*r+n]=t.array[t._idx(e,n)];else o.set(t.array.subarray(0,t.count*r),s);s+=t.count*r}let c=new jr(o,r,i);return c.gpuType=t.gpuType===void 0?c.gpuType:t.gpuType,c}function fi(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i={},a=new qr,o=0;for(let s=0;s<e.length;s++){let c=e[s];if(n!==(c.index!==null))return console.error(`mergeGeometries(): geometry ${s} index mismatch; all or none must be indexed.`),null;let l=0;for(let e in c.attributes){if(!r.has(e))return console.error(`mergeGeometries(): geometry ${s} has attribute "${e}" missing from geometry 0.`),null;(i[e]||=[]).push(c.attributes[e]),l++}if(l!==r.size)return console.error(`mergeGeometries(): geometry ${s} is missing attributes.`),null;if(t){let e=n?c.index.count:c.attributes.position.count;a.addGroup(o,e,s),o+=e}}if(n){let t=0,n=[];for(let r of e){let e=r.index;for(let r=0;r<e.count;r++)n.push(e.getX(r)+t);t+=r.attributes.position.count}a.setIndex(n)}for(let e in i){let t=di(i[e]);if(!t)return console.error(`mergeGeometries(): failed merging attribute "${e}".`),null;a.setAttribute(e,t)}let s=e.map(e=>e.userData).filter(e=>e&&Object.keys(e).length);return s.length&&(a.userData.mergedUserData=s),a}var pi=4.5,mi=1.5,hi=class{constructor(e,t,n){this.camera=e,this.dom=t,this.input=n,this.yaw=0,this.pitch=0,this.speed=6,this.enabled=!0,this.velocity=new m,this._fwd=new m,this._right=new m,this._move=new m,this._up=new m,this._g=new m,this._held=0}setPose(e,t,n){this.camera.position.copy(e),this.yaw=t,this.pitch=n,this.apply()}apply(){this.camera.rotation.set(this.pitch,this.yaw,0,`YXZ`)}update(e){if(!this.enabled)return;let t=this.input,n=t.consumeLook();this.yaw-=n.x*.0022,this.pitch-=n.y*.0022,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch)),this.apply();let r=t.down(`ShiftLeft`)||t.down(`ShiftRight`),i=this.speed*(r?6:1);this.camera.getWorldDirection(this._fwd),this._right.crossVectors(this._fwd,this.camera.up).normalize();let a=this._move.set(0,0,0);if(t.down(`KeyW`)&&a.add(this._fwd),t.down(`KeyS`)&&a.sub(this._fwd),t.down(`KeyD`)&&a.add(this._right),t.down(`KeyA`)&&a.sub(this._right),(t.down(`KeyE`)||t.down(`Space`))&&(a.y+=1),t.down(`KeyQ`)&&--a.y,a.lengthSq()>0){this._held+=e;let t=Math.min(1,this._held/.25);a.normalize().multiplyScalar(i*t*t*(3-2*t))}else this._held=0;let o=t.consumeDolly(),s=t.consumePan();if(o!==0||s.x!==0||s.y!==0){let e=this.speed*mi/Math.max(window.innerWidth,window.innerHeight,1);this._up.crossVectors(this._right,this._fwd).normalize(),this._g.set(0,0,0).addScaledVector(this._fwd,o*e).addScaledVector(this._right,-s.x*e).addScaledVector(this._up,s.y*e),this.velocity.addScaledVector(this._g,pi)}this.velocity.lerp(a,1-Math.exp(-e*pi)),this.camera.position.addScaledVector(this.velocity,e)}},gi=class{constructor({label:e=`kernel`,modules:t=[],bindings:n={},code:r,workgroupSize:i=[64,1,1],defines:a={},entryPoint:s=`main`}){this.label=e,this.workgroupSize=i;let[c,l=1,u=1]=i,d=Nt({modules:t,bindings:n,code:r.replace(/\bWG_X\b/g,c).replace(/\bWG_Y\b/g,l).replace(/\bWG_Z\b/g,u),defines:a,stage:`compute`,label:e});this.source=d.code,this.bindings=d.bindings,this.group0=d.group0;let f=Lt(d.code,e);this.handle=o.computePipeline({label:e,layout:o.device.createPipelineLayout({bindGroupLayouts:[d.group0.layout,d.bindings.layout]}),compute:{module:f,entryPoint:s}}),this.timestampWrites=null}get pipeline(){return o.ready(this.handle)}dispatch(e,{pass:t=null,indirect:n=null}={}){let[r,i=1,a=1]=Array.isArray(e)?e:[e];if(!n&&(r===0||i===0||a===0))return;let s=e=>{e.setPipeline(o.ready(this.handle)),e.setBindGroup(0,this.group0.getBindGroup()),e.setBindGroup(1,this.bindings.getBindGroup()),n?e.dispatchWorkgroupsIndirect(n.buffer.getGPU?n.buffer.getGPU():n.buffer,n.offset||0):e.dispatchWorkgroups(r,i,a)};t?s(t):o.computePass(this.label,s,this.timestampWrites||void 0)}groups(e,t=1,n=1){let[r,i=1,a=1]=this.workgroupSize;return[Math.ceil(e/r),Math.ceil(t/i),Math.ceil(n/a)]}},_i=new Map,vi=null;function yi(e){let t=_i.get(e);return t||(vi||=o.device.createShaderModule({label:`mipmap`,code:`
		struct VSOut { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
		@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> VSOut {
			let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
			var o: VSOut;
			o.pos = vec4f( p * 2.0 - 1.0, 0.0, 1.0 );
			o.uv = vec2f( p.x, 1.0 - p.y );
			return o;
		}
		@group( 0 ) @binding( 0 ) var src: texture_2d<f32>;
		@group( 0 ) @binding( 1 ) var smp: sampler;
		@fragment fn fs( in: VSOut ) -> @location( 0 ) vec4f {
			return textureSampleLevel( src, smp, in.uv, 0.0 );
		}
	`}),t=o.device.createRenderPipeline({label:`mipmap `+e,layout:`auto`,vertex:{module:vi,entryPoint:`vs`},fragment:{module:vi,entryPoint:`fs`,targets:[{format:e}]},primitive:{topology:`triangle-list`}}),_i.set(e,t),t)}var bi=new WeakMap;function xi(e,t,n){let r=bi.get(e);if(r&&r.gpu===t)return r;let i=e.mipLevelCount,a=e.dimension===`3d`?1:e.depth,s=[],c=n.getBindGroupLayout(0);for(let n=0;n<a;n++)for(let r=1;r<i;r++){let i=t.createView({dimension:`2d`,baseMipLevel:r-1,mipLevelCount:1,baseArrayLayer:n,arrayLayerCount:1}),a=t.createView({dimension:`2d`,baseMipLevel:r,mipLevelCount:1,baseArrayLayer:n,arrayLayerCount:1}),l=o.device.createBindGroup({label:`mipmap `+e.label,layout:c,entries:[{binding:0,resource:i},{binding:1,resource:o.samplers.linearClamp}]});s.push({bg:l,desc:{label:`mipmap`,colorAttachments:[{view:a,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}]}})}return r={gpu:t,pipeline:n,steps:s},bi.set(e,r),r}function Si(e,t=o.getEncoder()){if(e.mipLevelCount<2)return;let n=e.getGPU(),r=yi(e.format),{steps:i}=xi(e,n,r);for(let e=0;e<i.length;e++){let n=t.beginRenderPass(i[e].desc);n.setPipeline(r),n.setBindGroup(0,i[e].bg),n.draw(3),n.end()}}var Ci=1e3,wi=4e4,Ti=256;function Ei(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function Di(e){return[1.056*Ei(e,599.8,37.9,31)+.362*Ei(e,442,16,26.7)-.065*Ei(e,501.1,20.4,26.2),.821*Ei(e,568.8,46.9,40.5)+.286*Ei(e,530.9,16.3,31.1),1.217*Ei(e,437,11.8,36)+.681*Ei(e,459,26,13.8)]}function Oi(e){let t=0,n=0,r=0;for(let i=360;i<=830;i+=1){let a=1/(i**5*(Math.exp(14388e3/(i*e))-1)),[o,s,c]=Di(i);t+=a*o,n+=a*s,r+=a*c}let i=3.2404542*t-1.5371385*n-.4985314*r,a=-.969266*t+1.8760108*n+.041556*r,o=.0556434*t-.2040259*n+1.0572252*r;i=Math.max(i,0),a=Math.max(a,0),o=Math.max(o,0);let s=Math.max(i,a,o)||1;return[i/s,a/s,o/s]}var ki=class{constructor(){let e=new Uint16Array(Ti*4);for(let t=0;t<Ti;t++){let[n,r,i]=Oi(Ci*(wi/Ci)**(t/255));e[t*4]=Sn(n),e[t*4+1]=Sn(r),e[t*4+2]=Sn(i),e[t*4+3]=Sn(1)}this.texture=new N({label:`blackbody LUT`,width:Ti,height:1,format:`rgba16float`,data:e,usage:[`sample`,`copyDst`],sampler:`linearClamp`});let t=Math.log(wi/Ci);this.module=new A({name:`blackbody`,bindings:{blackbodyLut:{texture:()=>this.texture}},code:`
// linear sRGB chromaticity (max channel 1) of a blackbody, 1000 K .. 40000 K (clamped)
fn blackbodyColor( tempK: f32 ) -> vec3f {
	let t = clamp( log( max( tempK, 1.0 ) / ${Ci.toFixed(1)} ) / ${t.toFixed(6)}, 0.0, 1.0 );
	// texel centres: index 0 at 0.5 / 256, index 255 at 255.5 / 256
	let u = ( t * ${255 .toFixed(1)} + 0.5 ) / ${Ti.toFixed(1)};
	return textureSampleLevel( blackbodyLut, smpLinearClamp, vec2f( u, 0.5 ), 0.0 ).rgb;
}
`})}},Ai=6,ji=32,Mi=50,Ni=.12,Pi=.45,Fi=[[6.5,9.5],[9.5,11]],Ii=.6,Li=12,Ri=(()=>{let e=192.859508*Math.PI/180,t=27.128336*Math.PI/180;return[Math.cos(t)*Math.cos(e),Math.sin(t),-Math.cos(t)*Math.sin(e)]})();function zi(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bi(e){if(!e)return[[1,0,0],[0,1,0],[0,0,1]];let t=zi(Math.imul(e|0,0x9e3779b1)+12345),n=null;for(let e=0;e<64;e++){let e=t(),r=t()*2*Math.PI,i=t()*2*Math.PI,a=Math.sqrt(1-e)*Math.sin(r),o=Math.sqrt(1-e)*Math.cos(r),s=Math.sqrt(e)*Math.sin(i),c=Math.sqrt(e)*Math.cos(i);n=[[1-2*(o*o+s*s),2*(a*o-s*c),2*(a*s+o*c)],[2*(a*o+s*c),1-2*(a*a+s*s),2*(o*s-a*c)],[2*(a*s-o*c),2*(o*s+a*c),1-2*(a*a+o*o)]];let l=n[0][1]*Ri[0]+n[1][1]*Ri[1]+n[2][1]*Ri[2];if(Math.abs(l)<=Math.SQRT1_2)break}return n}var Vi=`
// texel of a cube face -> world direction (the hardware's cube convention; uv in -1..1, y down)
fn starsFaceDir( face: u32, uv: vec2f ) -> vec3f {
	var d: vec3f;
	switch face {
		case 0u: { d = vec3f( 1.0, -uv.y, -uv.x ); }
		case 1u: { d = vec3f( -1.0, -uv.y, uv.x ); }
		case 2u: { d = vec3f( uv.x, 1.0, uv.y ); }
		case 3u: { d = vec3f( uv.x, -1.0, -uv.y ); }
		case 4u: { d = vec3f( uv.x, -uv.y, 1.0 ); }
		default: { d = vec3f( -uv.x, -uv.y, -1.0 ); }
	}
	return normalize( d );
}

// direction -> ( face, u, v ), the inverse of starsFaceDir
fn starsFaceUV( d: vec3f ) -> vec3f {
	let a = abs( d );
	if ( a.x >= a.y && a.x >= a.z ) {
		if ( d.x > 0.0 ) { return vec3f( 0.0, -d.z / a.x, -d.y / a.x ); }
		return vec3f( 1.0, d.z / a.x, -d.y / a.x );
	}
	if ( a.y >= a.z ) {
		if ( d.y > 0.0 ) { return vec3f( 2.0, d.x / a.y, d.z / a.y ); }
		return vec3f( 3.0, d.x / a.y, -d.z / a.y );
	}
	if ( d.z > 0.0 ) { return vec3f( 4.0, d.x / a.z, -d.y / a.z ); }
	return vec3f( 5.0, -d.x / a.z, -d.y / a.z );
}

// the Milky Way atlas at ( face, u, v ), decoded from log2 to linear and scaled
fn starsMilkyWay( fuv: vec3f ) -> vec3f {
	let o = vec2f( ( fuv.x % 3.0 ) * ATLAS_CELL, floor( fuv.x / 3.0 ) * ATLAS_CELL );
	let px = o + ATLAS_GUTTER + ( fuv.yz * 0.5 + 0.5 ) * ATLAS_FACE;
	let e = textureSampleLevel( skyAtlas, smpLinearClamp, px / ATLAS_SIZE, 0.0 ).rgb;
	return exp2( ATLAS_LO + e * ( ATLAS_HI - ATLAS_LO ) ) * MW_SCALE;
}

fn starsPcg4( v0: vec4u ) -> vec4u {
	var v = v0 * 1664525u + 1013904223u;
	v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
	v ^= v >> vec4u( 16u );
	v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
	return v;
}

fn starsRand( v: vec4u ) -> vec4f { return vec4f( v >> vec4u( 8u ) ) / 16777216.0; }

// linear peak of a PSF for magnitude V
fn starsPeak( v: f32 ) -> f32 { return STAR_PEAK * pow( 10.0, -0.4 * ( v + 1.46 ) ); }

// B-V -> colour: Ballesteros temperature, blackbody chromaticity at unit luminance, 20 % toward white
fn starsTint( bv: f32 ) -> vec3f {
	let b = clamp( bv, -0.4, 2.2 );
	let t = 4600.0 * ( 1.0 / ( 0.92 * b + 1.7 ) + 1.0 / ( 0.92 * b + 0.62 ) );
	let c = blackbodyColor( t );
	return mix( c / dot( c, vec3f( 0.2126, 0.7152, 0.0722 ) ), vec3f( 1.0 ), 0.2 );
}

// unresolved stars between magnitudes va and vb: 3D cells of 1 / n radians, one candidate star per
// cell at a jittered point, kept when its normalised direction lies in the shell n -+ 1 (so the
// angular density is uniform: 2 n^2 per steradian per unit probability), then thinned by the band
fn starsFaint( d: vec3f, n: f32, rate: f32, va: f32, vb: f32, salt: u32 ) -> vec3f {
	let c0 = vec3i( floor( d * n ) );
	let pAvg = rate / ( 2.0 * n * n );
	let pMax = min( pAvg * DENSITY_MAX, 1.0 );
	let span = pow( 10.0, FAINT_SLOPE * ( vb - va ) );
	var acc = vec3f( 0.0 );
	for ( var k = 0; k < 27; k++ ) {
		let cell = c0 + vec3i( k % 3 - 1, ( k / 3 ) % 3 - 1, k / 9 - 1 );
		let cu = bitcast<vec3u>( cell );
		let r = starsRand( starsPcg4( vec4u( cu, salt ) ) );
		if ( r.x > pMax ) { continue; }
		let p = vec3f( cell ) + r.yzw;
		let len = length( p );
		if ( len < n - 1.0 || len > n + 1.0 ) { continue; }
		let s = p / len;
		let dd = d - s;
		let c2 = dot( dd, dd );
		if ( c2 > 25.0 * STAR_SIGMA2 ) { continue; }
		let lum = dot( starsMilkyWay( starsFaceUV( s ) ), vec3f( 0.2126, 0.7152, 0.0722 ) ) / MW_SCALE;
		let dens = min( pow( max( lum, 1e-5 ), DENSITY_GAMMA ) / DENSITY_MEAN, DENSITY_MAX );
		if ( r.x > pAvg * dens ) { continue; }
		let q = starsRand( starsPcg4( vec4u( cu, salt ^ 0x9e3779b9u ) ) );
		let v = va + log( 1.0 + q.x * ( span - 1.0 ) ) / ( FAINT_SLOPE * log( 10.0 ) );
		// roughly normal B-V: the sum of three uniforms has sigma 0.5
		let bv = 0.7 + 0.3 * ( q.y + q.z + q.w - 1.5 ) / 0.5;
		acc += starsTint( bv ) * starsPeak( v ) * exp( -0.5 * c2 / STAR_SIGMA2 );
	}
	return acc;
}
`,Hi=class{constructor({seed:e=0,size:t=2048,base:n=`./sky/`}={}){this.size=t,this.seed=e,this.base=n,this.bakeMs=0,this.texture=new N({label:`stars cube`,dimension:`cube`,width:t,height:t,format:`rgba16float`,mips:!0,usage:[`sample`,`storage`,`copySrc`],sampler:`linearClamp`}),this.view=new ot(`StarsView`,{row0:[`vec4f`,[1,0,0,0]],row1:[`vec4f`,[0,1,0,0]],row2:[`vec4f`,[0,0,1,0]]},{label:`stars view`}),this.blackbody=new ki,this.atlas=null,this._data=null,this._baked=null,this.setSeed(e),this.module=new A({name:`stars`,deps:[j],uniforms:this.view,bindings:{starsCube:{texture:()=>this.texture}},code:`
fn starsSample( dir: vec3f, lod: f32 ) -> vec3f {
	let d = vec3f( dot( starsView.row0.xyz, dir ), dot( starsView.row1.xyz, dir ), dot( starsView.row2.xyz, dir ) );
	return textureSampleLevel( starsCube, smpLinearClamp, d, lod ).rgb;
}
`}),this.loaded=this._load().then(e=>{this._data=e})}setSeed(e){this.seed=e;let t=Bi(e),n=this.view.fields;n.row0.value=[...t[0],0],n.row1.value=[...t[1],0],n.row2.value=[...t[2],0]}async _load(){let e=async e=>{let t=await fetch(this.base+e);if(!t.ok)throw Error(`Starfield: ${this.base+e} ${t.status}`);return t},[t,n,r]=await Promise.all([e(`milkyway.json`).then(e=>e.json()),e(`milkyway.png`).then(e=>e.blob()),e(`stars.bin`).then(e=>e.arrayBuffer())]),i=await createImageBitmap(n,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),a=new OffscreenCanvas(i.width,i.height),o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(i,0,0);let s=new Uint8Array(o.getImageData(0,0,i.width,i.height).data.buffer);return i.close(),a.width=a.height=0,{meta:t,pixels:s,stars:new Float32Array(r)}}_statistics({meta:e,pixels:t,stars:n}){let r=0;for(let e=0;e<n.length;e+=8)n[e+3]<=6.5&&r++;let[i]=e.atlas,a=0,o=0;for(let n=0;n<Ai;n++){let r=n%3*e.cell+e.gutter,s=Math.floor(n/3)*e.cell+e.gutter;for(let n=0;n<e.face;n+=2)for(let c=0;c<e.face;c+=2){let l=((s+n)*i+r+c)*4,u=(t[l]*.2126+t[l+1]*.7152+t[l+2]*.0722)/255,d=2**(e.lo+u*(e.hi-e.lo)),f=(c+1)/e.face*2-1,p=(n+1)/e.face*2-1,m=(1+f*f+p*p)**-1.5;a+=m*d**+Ii,o+=m}}return{n65:r,densityMean:a/o}}_bin(e){let t=this.size,n=t/ji,r=20/t,i=Array.from({length:Ai*n*n},()=>[]);for(let a=0,o=0;a<e.length;a+=8,o++){let s=e[a],c=e[a+1],l=e[a+2],u=[[0,s>0,-l/s,-c/s],[1,s<0,l/-s,-c/-s],[2,c>0,s/c,l/c],[3,c<0,s/-c,-l/-c],[4,l>0,s/l,-c/l],[5,l<0,-s/-l,-c/-l]];for(let[e,a,s,c]of u){if(!a||Math.abs(s)>1+r||Math.abs(c)>1+r)continue;let l=Math.max(0,Math.floor(((s-r)*.5+.5)*t/ji)),u=Math.min(n-1,Math.floor(((s+r)*.5+.5)*t/ji)),d=Math.max(0,Math.floor(((c-r)*.5+.5)*t/ji)),f=Math.min(n-1,Math.floor(((c+r)*.5+.5)*t/ji));for(let t=d;t<=f;t++)for(let r=l;r<=u;r++)i[(e*n+t)*n+r].push(o)}}let a=new Uint32Array(i.length+1),o=0;for(let e=0;e<i.length;e++)a[e]=o,o+=i[e].length;a[i.length]=o;let s=new Uint32Array(Math.max(o,1)),c=0;for(let e of i)for(let t of e)s[c++]=t;return{start:a,list:s}}_build(){let{meta:e,pixels:t,stars:n}=this._data,r=this.size,i=r/ji,{n65:a,densityMean:o}=this._statistics(this._data),{start:s,list:c}=this._bin(n);this.atlas=new N({label:`milky way atlas`,width:e.atlas[0],height:e.atlas[1],format:`rgba8unorm`,usage:[`sample`,`copyDst`],data:t,sampler:`linearClamp`});let l=new Cr({label:`catalog stars`,count:n.length/4,type:`vec4f`,data:n}),u=new Cr({label:`catalog tile starts`,count:s.length,type:`u32`,data:s}),d=new Cr({label:`catalog tile lists`,count:c.length,type:`u32`,data:c});this._owned=[this.atlas,l,u,d];let f=e=>e.toFixed(8),p=([e,t])=>a*(10**(Pi*(t-6.5))-10**(Pi*(e-6.5)))/(4*Math.PI),m=r/4,h=1.2/r,g=`
const ATLAS_CELL = ${f(e.cell)};
const ATLAS_GUTTER = ${f(e.gutter)};
const ATLAS_FACE = ${f(e.face)};
const ATLAS_SIZE = vec2f( ${f(e.atlas[0])}, ${f(e.atlas[1])} );
const ATLAS_LO = ${f(e.lo)};
const ATLAS_HI = ${f(e.hi)};
const MW_SCALE = ${f(Ni)};
const STAR_PEAK = ${f(Mi*(r/2048)**2)};
const STAR_SIGMA2 = ${(h*h).toExponential(8)};
const FAINT_SLOPE = ${f(Pi)};
const DENSITY_GAMMA = ${f(Ii)};
const DENSITY_MEAN = ${f(o)};
const DENSITY_MAX = ${f(Li)};
const TILE = ${ji}u;
const TILES = ${i}u;
const SIZE = ${r}.0;
`;this._kernels=[];for(let e=0;e<Ai;e++)this._kernels.push(new gi({label:`stars bake face `+e,modules:[j,this.blackbody.module],bindings:{skyAtlas:{texture:()=>this.atlas},starData:{storage:l,access:`read`},tileStart:{storage:u,access:`read`},tileList:{storage:d,access:`read`},starsOut:{storageTexture:this.texture,view:{dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1,baseMipLevel:0,mipLevelCount:1}}},workgroupSize:[8,8,1],code:`
const FACE = ${e}u;
${g}
${Vi}
@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	if ( gid.x >= ${r}u || gid.y >= ${r}u ) { return; }
	let uv = ( vec2f( gid.xy ) + 0.5 ) / SIZE * 2.0 - 1.0;
	let d = starsFaceDir( FACE, uv );
	var c = starsMilkyWay( vec3f( f32( FACE ), uv ) );
	let tile = ( FACE * TILES + gid.y / TILE ) * TILES + gid.x / TILE;
	for ( var k = tileStart[ tile ]; k < tileStart[ tile + 1u ]; k++ ) {
		let i = tileList[ k ];
		let a = starData[ 2u * i ];
		let b = starData[ 2u * i + 1u ];
		let dd = d - a.xyz;
		let c2 = dot( dd, dd );
		if ( c2 > 25.0 * STAR_SIGMA2 ) { continue; }
		c += starsTint( b.x ) * starsPeak( a.w ) * exp( -0.5 * c2 / STAR_SIGMA2 );
	}
${Fi.map((e,t)=>`	c += starsFaint( d, ${f(m)}, ${f(p(e))}, ${f(e[0])}, ${f(e[1])}, ${81+t}u );`).join(`
`)}
	textureStore( starsOut, vec2i( gid.xy ), vec4f( clamp( c, vec3f( 0.0 ), vec3f( 60000.0 ) ), 1.0 ) );
}
`}))}_run(){let e=performance.now();this._build(),this.texture.getGPU();for(let e of this._kernels)e.dispatch(e.groups(this.size,this.size)),o.submit();return Si(this.texture),o.submit(),o.device.queue.onSubmittedWorkDone().then(()=>{this.bakeMs=performance.now()-e;for(let e of this._owned||[])e.pendingData=null;return this._owned=null,this._data=null,this})}bake(){return this._baked||=this.loaded.then(()=>this._run()),this._baked}},Ui=class{constructor({byteLength:e,ring:t=3,label:n=`readback`}){this.byteLength=Math.ceil(e/4)*4,this.label=n,this.ring=[];for(let e=0;e<t;e++)this.ring.push({buffer:null,busy:!1,frame:0});this.latest=null,this.frame=-1,this.onData=null}_slot(){for(let e of this.ring)if(!e.busy)return e.buffer||=o.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),e;return null}request(e,t=0){let n=this._slot();if(!n)return!1;n.busy=!0,n.frame=o.frame;let r=e.getGPU?e.getGPU():e;return o.getEncoder().copyBufferToBuffer(r,t,n.buffer,0,this.byteLength),o.onSubmit(null,()=>{n.buffer.mapAsync(GPUMapMode.READ).then(()=>{let e=n.buffer.getMappedRange().slice(0);n.buffer.unmap(),n.busy=!1,n.frame>=this.frame&&(this.latest=e,this.frame=n.frame,this.onData&&this.onData(e,n.frame))}).catch(()=>{n.busy=!1})}),!0}},Wi=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Gi=class{constructor({label:e=`fullscreen`,modules:t=[],bindings:n={},code:r,colorFormats:i=[`rgba16float`],blend:a=`none`,defines:s={},depthFormat:c=null,depthCompare:l=`always`,depthWrite:u=!1,depth:d=0,writeMasks:f=null,blends:p=null}){this.label=e,this.colorFormats=i;let m=r.includes(`@fragment`)?r:`${r}\n@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }\n`,h=Nt({modules:[j,...t],bindings:n,code:Wi.replace(`FS_DEPTH`,d.toFixed(6))+m,defines:s,stage:`render`,label:e});this.source=h.code,this.bindings=h.bindings;let g=Lt(h.code,e),_={label:e,layout:o.device.createPipelineLayout({bindGroupLayouts:[h.group0.layout,h.bindings.layout]}),vertex:{module:g,entryPoint:`vs`},fragment:{module:g,entryPoint:`fs`,targets:i.map((e,t)=>({format:e,blend:Gn(p?p[t]:t===0?a:`none`),writeMask:f?f[t]:GPUColorWrite.ALL}))},primitive:{topology:`triangle-list`}};c&&(_.depthStencil={format:c,depthCompare:l,depthWriteEnabled:u}),this.handle=o.renderPipeline(_),this.timestampWrites=null}get pipeline(){return o.ready(this.handle)}draw(e,t=Jn){e.setPipeline(o.ready(this.handle)),e.setBindGroup(0,Mt(t,`render`).getBindGroup()),e.setBindGroup(1,this.bindings.getBindGroup()),e.draw(3)}render({colorViews:e,clear:t=null,viewport:n=null,frameBlock:r=Jn,depthView:i=null,encoder:a=o.getEncoder()}={}){let s=e.map(e=>e.isTexture?e.view({dimension:`2d`,mipLevelCount:1}):e),c={label:this.label,colorAttachments:s.map(e=>({view:e,loadOp:t?`clear`:`load`,storeOp:`store`,clearValue:t||[0,0,0,0]}))};i&&(c.depthStencilAttachment={view:i,depthLoadOp:`load`,depthStoreOp:`store`}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=a.beginRenderPass(c);n&&l.setViewport(...n),this.draw(l,r),l.end()}},Ki=Math.PI,F={spin:.9,rHorizon:1,rIsco:1,rDiskOut:22,fluxNorm:1,diskTempMax:9e3,timeM:0,x1:0,x2:0,x3:0,chart:`out`},qi={...F,chart:`in`};function Ji(e){return[e[0],-e[2],e[1]]}function Yi(e){return[e[0],e[2],-e[1]]}var Xi=e=>[e,0,0,0],Zi=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2],e[3]+t[3]],Qi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2],e[3]-t[3]],$i=(e,t)=>[e[0]*t[0],e[1]*t[0]+t[1]*e[0],e[2]*t[0]+t[2]*e[0],e[3]*t[0]+t[3]*e[0]],ea=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t];function ta(e,t){let n=1/t[0],r=e[0]*n;return[r,(e[1]-t[1]*r)*n,(e[2]-t[2]*r)*n,(e[3]-t[3]*r)*n]}function na(e){let t=Math.sqrt(Math.max(e[0],1e-300)),n=.5/t;return[t,e[1]*n,e[2]*n,e[3]*n]}function ra(e,t=F){let n=t.spin,r=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]-n*n;return Math.sqrt(Math.max(.5*(r+Math.sqrt(r*r+4*n*n*e[2]*e[2])),1e-300))}function ia(e,t){let n=t.spin,r=[e[0],1,0,0],i=[e[1],0,1,0],a=[e[2],0,0,1],o=$i(a,a),s=Qi(Zi(Zi($i(r,r),$i(i,i)),o),Xi(n*n)),c=ea(Zi(s,na(Zi($i(s,s),ea(o,4*n*n)))),.5),l=na(c),u=ta(ea($i(c,l),2),Zi($i(c,c),ea(o,n*n))),d=ta(Xi(1),Zi(c,Xi(n*n))),f=t.chart===`in`?1:-1,p=f*n;return{r:l,f:u,lx:ea($i(Zi($i(l,r),ea(i,p)),d),f),ly:ea($i(Qi($i(l,i),ea(r,p)),d),f),lz:ea(ta(a,l),f)}}function aa(e,t=F){return ia(e,t).f[0]}function oa(e,t=F){let n=ia(e,t);return[n.lx[0],n.ly[0],n.lz[0]]}function sa(e,t=F){let n=aa(e,t),r=[1,...oa(e,t)],i=[-1,1,1,1];return r.map((e,t)=>r.map((r,a)=>(t===a?i[t]:0)+n*e*r))}function ca(e,t=F){let n=aa(e,t),r=[-1,...oa(e,t)],i=[-1,1,1,1];return r.map((e,t)=>r.map((r,a)=>(t===a?i[t]:0)-n*e*r))}function la(e,t,n,r=F){let i=ia(e,r),a=[i.lx[0],i.ly[0],i.lz[0]],o=-n+t[0]*a[0]+t[1]*a[1]+t[2]*a[2],s=i.f[0];return{dP:[0,1,2].map(e=>t[e]-s*o*a[e]),dp:[1,2,3].map(e=>{let n=t[0]*i.lx[e]+t[1]*i.ly[e]+t[2]*i.lz[e];return .5*(o*o*i.f[e]+2*s*o*n)})}}var ua=(e,t,n)=>[e[0]+t*n[0],e[1]+t*n[1],e[2]+t*n[2]];function da(e,t,n,r,i=F,a=null){let o=(e,t)=>{let r=la(e,t,n,i);return a&&(r.dp=r.dp.map((e,t)=>e+a[t])),r},s=o(e,t),c=o(ua(e,.5*r,s.dP),ua(t,.5*r,s.dp)),l=o(ua(e,.5*r,c.dP),ua(t,.5*r,c.dp)),u=o(ua(e,r,l.dP),ua(t,r,l.dp)),d=(e,t,n,i)=>[0,1,2].map(a=>(e[a]+2*t[a]+2*n[a]+i[a])*r/6),f=d(s.dP,c.dP,l.dP,u.dP),p=d(s.dp,c.dp,l.dp,u.dp);return{P:[e[0]+f[0],e[1]+f[1],e[2]+f[2]],p:[t[0]+p[0],t[1]+p[1],t[2]+p[2]]}}function fa(e,t=1,n=F){let r=ra(e,n);return t*Math.min(Math.max(.12*(r-n.rHorizon)+.04*r,.015),Math.max(.25*r,.015))/(1+aa(e,n))}function pa(e){return 1+Math.sqrt(1-e*e)}function ma(e){let t=1+Math.cbrt(1-e*e)*(Math.cbrt(1+e)+Math.cbrt(1-e)),n=Math.sqrt(3*e*e+t*t);return 3+n-Math.sqrt((3-t)*(3+t+2*n))}function ha(e){let t=Math.acos(e);return[2*Math.cos((t-Ki)/3),2*Math.cos((t+Ki)/3),-2*Math.cos(t/3)]}function ga(e,t=F){if(e<t.rIsco)return 0;let n=t.spin,r=Math.sqrt(e),i=Math.sqrt(t.rIsco),a=(e,t,a)=>Math.abs(e)<1e-6?0:3*(e-n)*(e-n)/(e*(e-t)*(e-a))*Math.log((r-e)/(i-e)),{x1:o,x2:s,x3:c}=t,l=r-i-1.5*n*Math.log(r/i)-a(o,s,c)-a(s,o,c)-a(c,o,s);return 1.5*Math.max(l,0)/(r*r*r*r*(r*r*r-3*r+2*n))*t.fluxNorm}function _a(e,t=F){return t.diskTempMax*ga(e,t)**.25}function va(e,t=22,n=9e3,r=`out`){let[i,a,o]=ha(e),s={spin:e,rHorizon:pa(e),rIsco:ma(e),rDiskOut:t,fluxNorm:1,diskTempMax:n,timeM:0,x1:i,x2:a,x3:o,chart:r},c=0;for(let e=0;e<2e3;e++)c=Math.max(c,ga(s.rIsco+(t-s.rIsco)*e/1999,s));return s.fluxNorm=c>0?1/c:1,s}function ya(e,t=22){let n=va(e,t,F.diskTempMax);return n.timeM=F.timeM,Object.assign(F,n),Object.assign(qi,n,{chart:`in`}),F}function ba(e,t,n,r=qi){let i=aa(e,r),a=oa(e,r),o=-n+t[0]*a[0]+t[1]*a[1]+t[2]*a[2];return-n+i*o}function xa(e,t,n=qi){let r=aa(e,n),i=oa(e,n),a=t[0]*i[0]+t[1]*i[1]+t[2]*i[2],o=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=r*r*a*a+(1+r)*(o-r*a*a+1);return(r*a-Math.sqrt(Math.max(s,0)))/(1+r)}function Sa(e,t,n,r=qi){let i=ba(e.P,e.p,e.pt,r),a=da(e.P,e.p,e.pt,n,r,Ji(t||[0,0,0]));e.P=a.P,e.p=a.p,e.pt=xa(e.P,e.p,r);let o=ba(e.P,e.p,e.pt,r);return e.t+=.5*n*(i+o),e.tau+=n,e}ya(F.spin,F.rDiskOut);var Ca=new ot(`KerrParams`,{spin:[`f32`,.9],rHorizon:[`f32`,1.436],rIsco:[`f32`,2.32],rDiskOut:[`f32`,22],fluxNorm:[`f32`,1],diskTempMax:[`f32`,9e3],timeM:[`f32`,0],x1:[`f32`,0],x2:[`f32`,0],x3:[`f32`,0],pad0:[`f32`,0],pad1:[`f32`,0]}),wa=[`spin`,`rHorizon`,`rIsco`,`rDiskOut`,`fluxNorm`,`x1`,`x2`,`x3`];function Ta(e,t=22){let n=ya(e,t);for(let e of wa)Ca.set(e,n[e]);return n}Ta(.9);var Ea=new A({name:`kerr`,uniforms:Ca,code:`
// ---- frames: world (y-up) <-> Kerr-Schild Cartesian, a pure axis permutation (points and vectors)
fn kerrToKS( p: vec3f ) -> vec3f { return vec3f( p.x, - p.z, p.y ); }
fn kerrFromKS( P: vec3f ) -> vec3f { return vec3f( P.x, P.z, - P.y ); }

// ---- dual numbers: value + gradient over ( X, Y, Z )
struct KerrDual { v: f32, d: vec3f };
struct KerrGeom { r: KerrDual, f: KerrDual, lx: KerrDual, ly: KerrDual, lz: KerrDual };
struct KerrDeriv { dP: vec3f, dp: vec3f };
struct KerrState { P: vec3f, p: vec3f };

fn kerrDConst( c: f32 ) -> KerrDual { return KerrDual( c, vec3f( 0.0 ) ); }
fn kerrDAdd( a: KerrDual, b: KerrDual ) -> KerrDual { return KerrDual( a.v + b.v, a.d + b.d ); }
fn kerrDSub( a: KerrDual, b: KerrDual ) -> KerrDual { return KerrDual( a.v - b.v, a.d - b.d ); }
fn kerrDMul( a: KerrDual, b: KerrDual ) -> KerrDual { return KerrDual( a.v * b.v, a.d * b.v + b.d * a.v ); }
fn kerrDScale( a: KerrDual, k: f32 ) -> KerrDual { return KerrDual( a.v * k, a.d * k ); }
fn kerrDDiv( a: KerrDual, b: KerrDual ) -> KerrDual {
	let inv = 1.0 / b.v;
	let q = a.v * inv;
	return KerrDual( q, ( a.d - b.d * q ) * inv );
}
// the floor keeps the gradient finite at the ring singularity, where nothing is rendered anyway
fn kerrDSqrt( a: KerrDual ) -> KerrDual {
	let s = sqrt( max( a.v, 1e-20 ) );
	return KerrDual( s, a.d * ( 0.5 / s ) );
}

// ---- metric functions

// Boyer-Lindquist r from KS Cartesian: w = |P|^2 - a^2, r^2 = 1/2 ( w + sqrt( w^2 + 4 a^2 Z^2 ) )
fn kerrR( P: vec3f ) -> f32 {
	let a = kerrParams.spin;
	let w = dot( P, P ) - a * a;
	return sqrt( max( 0.5 * ( w + sqrt( w * w + 4.0 * a * a * P.z * P.z ) ), 1e-20 ) );
}

// r, f and the spatial null vector l_i, each with its gradient. Covariant l_mu = ( 1, lx, ly, lz ),
// l^mu = ( -1, lx, ly, lz ); g = eta + f l l, g^-1 = eta - f l^mu l^nu, signature ( -, +, +, + ).
// l_i is the outgoing-chart vector (see the header): -( rX - aY, rY + aX )/( r^2 + a^2 ), -Z/r.
fn kerrGeom( P: vec3f ) -> KerrGeom {
	let a = kerrParams.spin;
	let X = KerrDual( P.x, vec3f( 1.0, 0.0, 0.0 ) );
	let Y = KerrDual( P.y, vec3f( 0.0, 1.0, 0.0 ) );
	let Z = KerrDual( P.z, vec3f( 0.0, 0.0, 1.0 ) );
	let ZZ = kerrDMul( Z, Z );
	let w = kerrDSub( kerrDAdd( kerrDAdd( kerrDMul( X, X ), kerrDMul( Y, Y ) ), ZZ ), kerrDConst( a * a ) );
	let r2 = kerrDScale( kerrDAdd( w, kerrDSqrt( kerrDAdd( kerrDMul( w, w ), kerrDScale( ZZ, 4.0 * a * a ) ) ) ), 0.5 );
	let r = kerrDSqrt( r2 );
	// f = 2 r^3 / ( r^4 + a^2 Z^2 )
	let f = kerrDDiv( kerrDScale( kerrDMul( r2, r ), 2.0 ), kerrDAdd( kerrDMul( r2, r2 ), kerrDScale( ZZ, a * a ) ) );
	let inv = kerrDDiv( kerrDConst( 1.0 ), kerrDAdd( r2, kerrDConst( a * a ) ) );
	var g: KerrGeom;
	g.r = r;
	g.f = f;
	g.lx = kerrDScale( kerrDMul( kerrDSub( kerrDMul( r, X ), kerrDScale( Y, a ) ), inv ), - 1.0 );
	g.ly = kerrDScale( kerrDMul( kerrDAdd( kerrDMul( r, Y ), kerrDScale( X, a ) ), inv ), - 1.0 );
	g.lz = kerrDScale( kerrDDiv( Z, r ), - 1.0 );
	return g;
}

fn kerrMetricF( P: vec3f ) -> f32 {
	let a = kerrParams.spin;
	let r = kerrR( P );
	let r2 = r * r;
	return 2.0 * r2 * r / ( r2 * r2 + a * a * P.z * P.z );
}

// spatial part of the covariant null vector l_mu (outgoing chart)
fn kerrNullVector( P: vec3f ) -> vec3f {
	let a = kerrParams.spin;
	let r = kerrR( P );
	let inv = 1.0 / ( r * r + a * a );
	return - vec3f( ( r * P.x - a * P.y ) * inv, ( r * P.y + a * P.x ) * inv, P.z / r );
}

// ---- Hamiltonian geodesic flow

// H = 1/2 g^mu_nu p_mu p_nu = 1/2 ( -pt^2 + |p|^2 ) - 1/2 f L^2, L = l^mu p_mu = -pt + p . l
fn kerrHamiltonian( P: vec3f, p: vec3f, pt: f32 ) -> f32 {
	let f = kerrMetricF( P );
	let L = - pt + dot( p, kerrNullVector( P ) );
	return 0.5 * ( - pt * pt + dot( p, p ) ) - 0.5 * f * L * L;
}

// dX^i/dl = dH/dp_i = p_i - f L l_i
// dp_i/dl = -dH/dX^i = 1/2 d_i( f L^2 ) = 1/2 ( L^2 d_i f + 2 f L d_i L )
// pt is conserved (stationary metric) and not integrated. Photons use pt = +1 (flipped sign),
// massive bodies pt < 0.
fn kerrRHS( P: vec3f, p: vec3f, pt: f32 ) -> KerrDeriv {
	let g = kerrGeom( P );
	let l = vec3f( g.lx.v, g.ly.v, g.lz.v );
	// L = -pt + p . l as a dual: the gradient part is d_i L = p . d_i l
	let L = KerrDual( - pt + dot( p, l ), p.x * g.lx.d + p.y * g.ly.d + p.z * g.lz.d );
	var o: KerrDeriv;
	o.dP = p - g.f.v * L.v * l;
	o.dp = 0.5 * ( L.v * L.v * g.f.d + 2.0 * g.f.v * L.v * L.d );
	return o;
}

fn kerrStepRK4( P: vec3f, p: vec3f, pt: f32, h: f32 ) -> KerrState {
	let k1 = kerrRHS( P, p, pt );
	let k2 = kerrRHS( P + 0.5 * h * k1.dP, p + 0.5 * h * k1.dp, pt );
	let k3 = kerrRHS( P + 0.5 * h * k2.dP, p + 0.5 * h * k2.dp, pt );
	let k4 = kerrRHS( P + h * k3.dP, p + h * k3.dp, pt );
	return KerrState(
		P + ( h / 6.0 ) * ( k1.dP + 2.0 * k2.dP + 2.0 * k3.dP + k4.dP ),
		p + ( h / 6.0 ) * ( k1.dp + 2.0 * k2.dp + 2.0 * k3.dp + k4.dp )
	);
}

// Affine step: fine near the hole, coarse far away (curvature scales with 1/r). scale is a quality knob.
// The upper clamp bound is floored so lo <= hi holds for any r. The 1 / ( 1 + f ) factor is the
// coordinate speed: a null ray covers about ( 1 + f ) coordinate lengths per unit affine parameter in
// the strong field, so without it a plunging ray moves 2 to 3 times further per step than the
// ( r - rH ) and r terms intend, and relative |H| reaches 4e-3 at a = 0.94 (4e-2 at a = 0.998).
fn kerrStepSize( P: vec3f, scale: f32 ) -> f32 {
	let r = kerrR( P );
	let h = min( max( 0.12 * ( r - kerrParams.rHorizon ) + 0.04 * r, 0.015 ), max( 0.25 * r, 0.015 ) );
	return scale * h / ( 1.0 + kerrMetricF( P ) );
}

// Camera ray, traced backwards: pt = +1 and p = s n so the ray leaves along the view direction.
// L = l^mu p_mu = -1 + s ( l . n ), and H = 0 reads
//   1/2 ( -1 + s^2 |n|^2 ) - 1/2 f ( s ( l . n ) - 1 )^2 = 0
//   s^2 ( |n|^2 - f ( l . n )^2 ) + 2 f ( l . n ) s - ( 1 + f ) = 0
// so A = |n|^2 - f ( l . n )^2, B = 2 f ( l . n ), C = -1 - f. With f >= 0 we have C < 0, so for A > 0
// exactly one root is positive: s = ( -B + sqrt( B^2 - 4 A C ) ) / ( 2 A ).
// Inside the horizon A can go negative or the discriminant below zero. There we take s from
// A s^2 = -C with A clamped to 1e-4: a finite, direction-preserving visual fallback, not physics.
// P is Kerr-Schild; nWorld is a world-space direction.
fn kerrInitPhoton( P: vec3f, nWorld: vec3f ) -> KerrState {
	let n = normalize( kerrToKS( nWorld ) );
	let f = kerrMetricF( P );
	let ln = dot( kerrNullVector( P ), n );
	let A = 1.0 - f * ln * ln;
	let B = 2.0 * f * ln;
	let C = - 1.0 - f;
	let disc = B * B - 4.0 * A * C;
	var s: f32;
	if ( disc < 0.0 || A < 1e-4 ) {
		s = sqrt( ( 1.0 + f ) / max( A, 1e-4 ) );
	} else {
		s = ( - B + sqrt( disc ) ) / ( 2.0 * A );
	}
	return KerrState( P, s * n );
}

// ---- camera for any observer (tetrad)
//
// A tetrad is the observer's 4-velocity e0 and three spatial legs e1, e2, e3 as contravariant vec4f
// ( t, X, Y, Z ) in this (outgoing) chart, orthonormal under g. A pixel looking along nLocal ( unit,
// components on e1, e2, e3 ) sees light that arrives travelling along -nLocal. Traced backwards the
// photon carries the flipped momentum, k^mu = -e0 + nLocal.x e1 + nLocal.y e2 + nLocal.z e3 (null by
// construction). Lowering it, p_mu = eta_mu_nu k^nu + f l_mu ( l_nu k^nu ), and scaling so the conserved
// energy is pt = +1 ( the convention of the trace ) gives s = 1 / p_t. The same s is the energy the
// observer measures relative to infinity, since g( k, e0 ) = 1: the camera's frequency factor, gravitational
// shift, motion Doppler and aberration all included. s <= 0 means negative energy at infinity: that ray
// cannot come from the sky ( ergosphere only ), the tracer shows it dark.
fn kerrTetradLower( P: vec3f, e0: vec4f, e1: vec4f, e2: vec4f, e3: vec4f, nLocal: vec3f ) -> vec4f {
	let k = - e0 + nLocal.x * e1 + nLocal.y * e2 + nLocal.z * e3;
	let f = kerrMetricF( P );
	let l = kerrNullVector( P );
	let lk = k.x + dot( l, k.yzw );
	return vec4f( - k.x + f * lk, k.yzw + f * l * lk );
}

fn kerrTetradEnergy( P: vec3f, e0: vec4f, e1: vec4f, e2: vec4f, e3: vec4f, nLocal: vec3f ) -> f32 {
	return 1.0 / kerrTetradLower( P, e0, e1, e2, e3, nLocal ).x;
}

fn kerrInitPhotonTetrad( P: vec3f, e0: vec4f, e1: vec4f, e2: vec4f, e3: vec4f, nLocal: vec3f ) -> KerrState {
	let c = kerrTetradLower( P, e0, e1, e2, e3, nLocal );
	return KerrState( P, c.yzw / max( c.x, 1e-4 ) );
}

// ---- Kerr numbers (values go into the uniform block from the JS side)

fn kerrHorizon( a: f32 ) -> f32 { return 1.0 + sqrt( max( 1.0 - a * a, 0.0 ) ); }

// prograde ISCO, Bardeen-Press-Teukolsky 1972
fn kerrIsco( a: f32 ) -> f32 {
	let a2 = a * a;
	let z1 = 1.0 + pow( max( 1.0 - a2, 0.0 ), 1.0 / 3.0 ) * ( pow( 1.0 + a, 1.0 / 3.0 ) + pow( max( 1.0 - a, 0.0 ), 1.0 / 3.0 ) );
	let z2 = sqrt( 3.0 * a2 + z1 * z1 );
	return 3.0 + z2 - sqrt( max( ( 3.0 - z1 ) * ( 3.0 + z1 + 2.0 * z2 ), 0.0 ) );
}

// ---- disk

// Eem is the energy the emitter measures. The photon is traced with the flipped momentum
// ( pt = +1 ), p_flipped = -p_real, so the real emitted energy -p_real . u = +p_flipped . u:
// Eem = u^t ( pt + Omega ( -Y pX + X pY ) ). In KS Cartesian the circular orbit is a rigid rotation,
// dX/dt = Omega ( -Y, X, 0 ), with Omega = 1 / ( r^1.5 + a ). g = 1 / Eem is E_observer / E_emitter
// for an observer at rest at infinity; the caller applies the camera factor. Inside the ISCO the
// orbit does not exist: the floors only keep the result finite.
fn kerrDiskRedshift( P: vec3f, p: vec3f, pt: f32 ) -> f32 {
	let a = kerrParams.spin;
	let r = kerrR( P );
	let r15 = pow( r, 1.5 );
	let omega = 1.0 / ( r15 + a );
	let ut = ( r15 + a ) / ( pow( r, 0.75 ) * sqrt( max( r15 - 3.0 * sqrt( r ) + 2.0 * a, 1e-6 ) ) );
	let Eem = ut * ( pt + omega * ( - P.y * p.x + P.x * p.y ) );
	return 1.0 / max( Eem, 1e-4 );
}

// One log term of the Page-Thorne bracket. A root with |xi| < 1e-6 is skipped: at a = 0 the root
// x2 is 0, and its coefficient 3 ( xi - a )^2 / ( xi ... ) has a numerator that vanishes with it
// (the term tends to 0), so dropping it avoids 0 / 0.
fn kerrFluxTerm( x: f32, x0: f32, xi: f32, xj: f32, xk: f32 ) -> f32 {
	if ( abs( xi ) < 1e-6 ) { return 0.0; }
	let a = kerrParams.spin;
	return 3.0 * ( xi - a ) * ( xi - a ) / ( xi * ( xi - xj ) * ( xi - xk ) ) * log( ( x - xi ) / ( x0 - xi ) );
}

// Page-Thorne 1974 flux, normalised so the peak is 1, zero inside the ISCO
fn kerrDiskFlux( r: f32 ) -> f32 {
	if ( r < kerrParams.rIsco ) { return 0.0; }
	let a = kerrParams.spin;
	let x = sqrt( r );
	let x0 = sqrt( kerrParams.rIsco );
	let x1 = kerrParams.x1;
	let x2 = kerrParams.x2;
	let x3 = kerrParams.x3;
	let bracket = x - x0 - 1.5 * a * log( x / x0 )
		- kerrFluxTerm( x, x0, x1, x2, x3 )
		- kerrFluxTerm( x, x0, x2, x1, x3 )
		- kerrFluxTerm( x, x0, x3, x1, x2 );
	let x2p = x * x;
	return 1.5 * max( bracket, 0.0 ) / ( x2p * x2p * ( x2p * x - 3.0 * x + 2.0 * a ) ) * kerrParams.fluxNorm;
}

fn kerrDiskTemperature( r: f32 ) -> f32 {
	return kerrParams.diskTempMax * pow( max( kerrDiskFlux( r ), 0.0 ), 0.25 );
}

// ---- observers

// Energy a static camera measures relative to infinity, 1 / sqrt( -g_tt ) = 1 / sqrt( 1 - f ).
// Inside the ergosphere ( f > 1 ) no static observer exists; the clamp is a visual fallback.
fn kerrStaticFactor( P: vec3f ) -> f32 {
	return 1.0 / sqrt( max( 1.0 - kerrMetricF( P ), 1e-4 ) );
}

// static-observer time dilation for the HUD
fn kerrClockRate( P: vec3f ) -> f32 {
	return sqrt( max( 1.0 - kerrMetricF( P ), 0.0 ) );
}
`});function Da(e){let t=Math.sqrt(Math.max(1-e*e,0));return[1+t,1-t]}function Oa(e,t){let[n,r]=Da(t),i=Math.max(e,1.02*n),a=Math.max(n-r,1e-9),o=t/a*Math.log((i-n)/(i-r)),s=2/a*(n*Math.log(i-n)-r*Math.log(i-r));return{rot:-2*Math.atan2(t,i)-2*o,dt:-2*s}}function ka(e,t,n=qi){let{rot:r,dt:i}=Oa(ra(t,n),n.spin),a=Math.cos(r),o=Math.sin(r);return{t:e+i,P:[a*t[0]-o*t[1],o*t[0]+a*t[1],t[2]]}}function Aa(e,t,n=qi){let{rot:r,dt:i}=Oa(ra(t,n),n.spin),a=Math.cos(-r),o=Math.sin(-r);return{t:e-i,P:[a*t[0]-o*t[1],o*t[0]+a*t[1],t[2]]}}function ja(e,t=qi){let n=ra(e,t),r=1e-6*Math.max(1,n),i=[[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let n=0;n<3;n++){let a=[...e],o=[...e];a[n]+=r,o[n]-=r;let s=ka(0,a,t),c=ka(0,o,t);i[0][n+1]=(s.t-c.t)/(2*r);for(let e=0;e<3;e++)i[e+1][n+1]=(s.P[e]-c.P[e])/(2*r)}return i}function Ma(e,t){return e.map(e=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3])}function Na(e){let t=e.map((e,t)=>[...e,...[0,1,2,3].map(e=>+(t===e))]);for(let e=0;e<4;e++){let n=e;for(let r=e+1;r<4;r++)Math.abs(t[r][e])>Math.abs(t[n][e])&&(n=r);[t[e],t[n]]=[t[n],t[e]];let r=t[e][e];for(let n=0;n<8;n++)t[e][n]/=r;for(let n=0;n<4;n++){if(n===e)continue;let r=t[n][e];for(let i=0;i<8;i++)t[n][i]-=r*t[e][i]}}return t.map(e=>e.slice(4))}function Pa(e,t,n){let r=0;for(let i=0;i<4;i++)for(let a=0;a<4;a++)r+=e[i][a]*t[i]*n[a];return r}function Fa(e,t,n,r=qi){let i=ca(e,r),a=[n,t[0],t[1],t[2]];return i.map(e=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2]+e[3]*a[3])}function Ia(e,t,n=qi){let r=sa(e,n),i=Math.sqrt(-Pa(r,t,t)),a=t.map(e=>e/i),o=r.map(e=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2]+e[3]*a[3]);return{P:[...e],p:[o[1],o[2],o[3]],pt:o[0],tau:0,t:0}}function La(e,t=qi){let n=t.spin,r=ra(e,t),i=e[2]*e[2]/(r*r),a=1-i,o=r*r-2*r+n*n,s=r*r+n*n*i,c=(r*r+n*n)**2-o*n*n*a,l=2*n*r/c,u=Math.sqrt(Math.max(o*s/c,1e-300));return[1/u,-l*e[1]/u,l*e[0]/u,0]}function Ra(e,t,n,r=qi){let i=r.spin,a=ra(e,r),o=e[2]*e[2]/(a*a),s=1-o,c=a*a-2*a+i*i,l=a*a+i*i*o,u=(a*a+i*i)**2-c*i*i*s,d=2*i*a/u,f=Math.sqrt(Math.max(c*l/u,1e-300));return(-n-d*(e[0]*t[1]-e[1]*t[0]))/f}function za(e){let t=e.map(e=>[...e]),n=[[1,0,0],[0,1,0],[0,0,1]];for(let e=0;e<30;e++){let e=0;for(let[r,i]of[[0,1],[0,2],[1,2]]){if(e+=t[r][i]*t[r][i],Math.abs(t[r][i])<1e-300)continue;let a=.5*Math.atan2(2*t[r][i],t[i][i]-t[r][r]),o=Math.cos(a),s=Math.sin(a);for(let e=0;e<3;e++){let n=t[e][r],a=t[e][i];t[e][r]=o*n-s*a,t[e][i]=s*n+o*a}for(let e=0;e<3;e++){let a=t[r][e],c=t[i][e];t[r][e]=o*a-s*c,t[i][e]=s*a+o*c;let l=n[e][r],u=n[e][i];n[e][r]=o*l-s*u,n[e][i]=s*l+o*u}}if(e<1e-30)break}let r=[0,1,2].map(e=>1/Math.sqrt(Math.max(t[e][e],1e-300)));return[0,1,2].map(e=>[0,1,2].map(t=>r[0]*n[e][0]*n[t][0]+r[1]*n[e][1]*n[t][1]+r[2]*n[e][2]*n[t][2]))}var Ba=(e,t)=>{let n=Math.sqrt(Math.max(-Pa(e,t,t),1e-300));return t.map(e=>e/n)};function Va(e,t,n,r=F){let i=sa(e,r),a=Ba(i,t),o=n.map(e=>{let t=Ji(e),n=[0,t[0],t[1],t[2]],r=Pa(i,n,a);return n.map((e,t)=>e+r*a[t])}),s=za(o.map(e=>o.map(t=>Pa(i,e,t)))),c=[0,1,2].map(e=>[0,1,2,3].map(t=>s[e][0]*o[0][t]+s[e][1]*o[1][t]+s[e][2]*o[2][t]));return{e0:a,e1:c[0],e2:c[1],e3:c[2],basis:n.map(e=>[...e])}}var Ha=[[1,0,0],[0,1,0],[0,0,1]];function Ua(e,t=F){return Va(e,aa(e,t)<.9?[1,0,0,0]:La(e,t),Ha,t)}function Wa(e,t){let n=Math.hypot(t[0],t[1],t[2]);if(n<1e-9)return e;let r=1/Math.sqrt(1-n*n),i=e.basis.map(e=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2]).map(e=>e/n),a=[e.e1,e.e2,e.e3],o=[0,1,2,3].map(e=>i[0]*a[0][e]+i[1]*a[1][e]+i[2]*a[2][e]),s=[0,1,2,3].map(t=>r*(e.e0[t]+n*o[t])),c=a.map((t,a)=>t.map((t,s)=>t+i[a]*((r-1)*o[s]+r*n*e.e0[s])));return{e0:s,e1:c[0],e2:c[1],e3:c[2],basis:e.basis}}function Ga(e,t,n,r=F){return Va(e,La(e,r),n,r)}var Ka=new A({name:`disk`,deps:[j,Ea],code:`
const DISK_PERIOD: f32 = ${40 .toFixed(1)};
const DISK_AZ: f32 = 0.75;

// Band-limited fractal: octave i has 6 * 2.2^i cycles per unit of ln r, so once a pixel spans more than
// about half a cycle of it the octave only aliases (the dotted, stair-stepped streak edges seen from
// above, where the ray crosses the slab at a steep angle). fpl is the pixel footprint in ln r; octaves
// fade out between 0.3 and 0.7 cycles per pixel and the loop stops at the first dead one.
fn diskFractal( p: vec3f, fpl: f32 ) -> f32 {
	var r = 0.0;
	var amp = 1.0;
	var q = p;
	var cpp = 6.0 * fpl;
	for ( var i = 0; i < 8; i ++ ) {
		let w = 1.0 - smoothstep( 0.3, 0.7, cpp );
		if ( w <= 0.0 ) { break; }
		r += amp * w * perlin3( q );
		amp *= 0.62;
		q *= 2.2;
		cpp *= 2.2;
	}
	return r;
}

// ( signed noise, copy weight ) of copy k at gas time t
fn diskPattern( lr: f32, phi: f32, r: f32, t: f32, k: u32, fpl: f32 ) -> vec2f {
	let s = t + 0.5 * DISK_PERIOD * f32( k );
	let cyc = floor( s / DISK_PERIOD );
	let tau = s - cyc * DISK_PERIOD;
	let w = 1.0 - abs( 2.0 * tau / DISK_PERIOD - 1.0 );
	// co-rotating azimuth: the pattern at tau = 0 carried round by the local orbit
	let ph = phi - tau / ( pow( r, 1.5 ) + kerrParams.spin );
	let hs = hash33( vec3f( cyc, f32( k ), 7.0 ) );
	let p = vec3f( lr * 6.0 + hs.x * 53.0, DISK_AZ * cos( ph ) + hs.y * 41.0, DISK_AZ * sin( ph ) + hs.z * 37.0 );
	return vec2f( diskFractal( p, fpl ), w );
}

// Optical-depth density 0..1 at radius r (>= rIsco) and Kerr-Schild azimuth phi, gas time t.
// Smooth in from the ISCO, faded out toward the outer edge.
fn diskDensityAA( r: f32, phi: f32, t: f32, fpl: f32 ) -> f32 {
	let lr = log( r );
	let a = diskPattern( lr, phi, r, t, 0u, fpl );
	let b = diskPattern( lr, phi, r, t, 1u, fpl );
	let n = ( a.x * a.y + b.x * b.y ) * inverseSqrt( a.y * a.y + b.y * b.y );
	// never fully clear: thin spots stay translucent, so the structure reads as streaks, not holes
	let dens = mix( 0.1, 1.0, smoothstep( - 0.5, 0.55, n * 1.2 ) );
	let env = smoothstep( kerrParams.rIsco, kerrParams.rIsco * 1.25, r )
		* ( 1.0 - smoothstep( 0.55 * kerrParams.rDiskOut, kerrParams.rDiskOut, r ) );
	return dens * env;
}

fn diskDensity( r: f32, phi: f32, t: f32 ) -> f32 {
	return diskDensityAA( r, phi, t, 0.0 );
}
`}),I={ROCKY:0,GAS:1,ICE:2,OCEAN:3,LAVA:4,MOON:5,WORMHOLE:6,WATER:7,DESERT:8,HAZE:9,ICEGIANT:10,CITY:11,CRYSTAL:12,EYEBALL:13},qa=8192;function Ja({params:e,buffer:t,aux:n,blackbody:r}){return new A({name:`bodies`,deps:[j,Ea,r.module],uniforms:e,bindings:{bodies:{storage:t,access:`read`},bodiesAux:{storage:n,access:`read`}},code:`
const NO_BODY: u32 = 0xffffffffu;
const BODY_GAS: u32 = ${I.GAS}u;
const BODY_ICE: u32 = ${I.ICE}u;
const BODY_OCEAN: u32 = ${I.OCEAN}u;
const BODY_LAVA: u32 = ${I.LAVA}u;
const BODY_MOON: u32 = ${I.MOON}u;
const BODY_WORMHOLE: u32 = ${I.WORMHOLE}u;
const BODY_WATER: u32 = ${I.WATER}u;
const BODY_DESERT: u32 = ${I.DESERT}u;
const BODY_HAZE: u32 = ${I.HAZE}u;
const BODY_ICEGIANT: u32 = ${I.ICEGIANT}u;
const BODY_CITY: u32 = ${I.CITY}u;
const BODY_CRYSTAL: u32 = ${I.CRYSTAL}u;
const BODY_EYEBALL: u32 = ${I.EYEBALL}u;
const LIGHT_COUNT: u32 = 16u;
const AMBIENT: f32 = 0.002;
const BODY_FLAG_HOME_PORTAL: u32 = ${qa}u;

// Rodrigues rotation of v about a unit axis
fn bodyRotate( v: vec3f, axis: vec3f, ang: f32 ) -> vec3f {
	let c = cos( ang );
	let s = sin( ang );
	return v * c + cross( axis, v ) * s + axis * dot( axis, v ) * ( 1.0 - c );
}

fn bodyHueColor( h: f32 ) -> vec3f {
	return clamp( 0.5 + 0.5 * cos( TWO_PI * ( h + vec3f( 0.0, 0.3333, 0.6667 ) ) ), vec3f( 0.0 ), vec3f( 1.0 ) );
}

// what a surface point is made of; the lights decide how much of it shows
struct BodySurf {
	albedo: vec3f,
	emissive: vec3f,
	rough: f32,
	f0: f32,
	specMask: f32, // 0..1, how much of the GGX lobe applies (ocean glint only on open water)
	rimCol: vec3f, // atmosphere or subsurface rim, scaled by the light and ( 1 - mu )^rimPow
	rimPow: f32,
	night: vec3f, // emission that only shows where little disk light arrives ( city lights )
	nrm: vec3f, // shading normal override ( crystal facets ), used when nrmW > 0
	nrmW: f32,
};

fn bodySurfNew() -> BodySurf {
	var s: BodySurf;
	s.albedo = vec3f( 0.3 );
	s.emissive = vec3f( 0.0 );
	s.rough = 0.8;
	s.f0 = 0.04;
	s.specMask = 1.0;
	s.rimCol = vec3f( 0.0 );
	s.rimPow = 3.0;
	s.night = vec3f( 0.0 );
	s.nrm = vec3f( 0.0, 1.0, 0.0 );
	s.nrmW = 0.0;
	return s;
}

// three-stop palette over p in 0..1
fn bodyPal3( p: f32, a: vec3f, b: vec3f, c: vec3f ) -> vec3f {
	let t = clamp( p, 0.0, 1.0 ) * 2.0;
	return mix( mix( a, b, clamp( t, 0.0, 1.0 ) ), c, clamp( t - 1.0, 0.0, 1.0 ) );
}

// the body's spin axis: a slightly tilted +Y, shared by the surface rotation and the ring plane
fn bodyAxis( seed: u32 ) -> vec3f {
	let hh = hash33( vec3f( f32( seed ), 3.0, 17.0 ) );
	return normalize( vec3f( ( hh.x - 0.5 ) * 0.5, 1.0, ( hh.y - 0.5 ) * 0.5 ) );
}

fn bodyRingInner( flags: u32 ) -> f32 { return 1.4 + 0.4 * f32( ( flags >> 1u ) & 15u ) / 15.0; }
fn bodyRingOuter( flags: u32 ) -> f32 { return 2.0 + 0.6 * f32( ( flags >> 5u ) & 15u ) / 15.0; }

// a wormhole's Ellis throat radius: a third of the influence radius, half for the portal home
fn bodyThroat( i: u32 ) -> f32 {
	let flags = u32( bodies[ 2u * i + 1u ].w + 0.5 );
	return bodies[ 2u * i ].w * select( 1.0 / 3.0, 0.5, ( flags & BODY_FLAG_HOME_PORTAL ) != 0u );
}

// The ring's dust opacity at rr body radii, as bodyRing works it out ( kept in step with it by hand: bodyRing runs inside the
// march, where a shared function would be kept out of line and cost the whole kernel ). For the ring's shadow on its planet.
fn bodyRingShadowDust( seed: u32, flags: u32, rr: f32 ) -> f32 {
	let inner = bodyRingInner( flags );
	let outer = bodyRingOuter( flags );
	let u = clamp( ( rr - inner ) / ( outer - inner ), 0.0, 1.0 );
	let off = hash33( vec3f( f32( seed ), 5.0, 29.0 ) ) * 61.0;
	let vr = hash33( vec3f( f32( seed ), 7.0, 43.0 ) );
	let n = mx_fractal_noise_float3( vec3f( rr * 13.0, off.x, off.y ), 3, 2.3, 0.55 );
	let gapAt = 0.3 + 0.4 * vr.x;
	let gap = 1.0 - 0.9 * ( 1.0 - smoothstep( 0.0, 0.05, abs( u - gapAt ) ) );
	let edge = smoothstep( 0.0, 0.05, u ) * ( 1.0 - smoothstep( 0.9, 1.0, u ) );
	let dens = clamp( 0.25 + 0.75 * smoothstep( - 0.4, 0.45, n ), 0.0, 1.0 );
	return clamp( dens * gap * edge * mix( 0.45, 0.8, vr.y ), 0.0, 0.9 );
}

// Spiral storm at ( lat0 = height q.y, lon0 ) of the unit sphere point qc: x = cloud density with a clear eye, y = 0..1 inside
fn bodyCyclone( qc: vec3f, lat0: f32, lon0: f32, size: f32, arms: f32 ) -> vec2f {
	let lon = atan2( qc.z, qc.x );
	var dl = lon - lon0;
	dl = dl - TWO_PI * floor( ( dl + PI ) / TWO_PI );
	let dx = dl * sqrt( max( 1.0 - lat0 * lat0, 0.05 ) );
	let dy = qc.y - lat0;
	let r = length( vec2f( dx, dy ) ) / size;
	let th = atan2( dy, dx );
	let sp = 0.5 + 0.5 * sin( arms * ( th - 1.6 * log( r + 0.12 ) ) );
	let body = exp( - r * r * 0.7 ) * ( 0.3 + 0.7 * sp ) * smoothstep( 0.06, 0.3, r );
	return vec2f( body, exp( - r * r * 0.7 ) );
}

// Voronoi cells: f1 = distance to the nearest feature point, edge = F2 - F1, id = that cell's random triple
struct BodyVor { f1: f32, edge: f32, id: vec3f };

fn bodyVoronoi( p: vec3f ) -> BodyVor {
	let i = vec3i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9;
	var d2 = 1e9;
	var id = vec3f( 0.0 );
	for ( var z = - 1; z <= 1; z ++ ) { for ( var y = - 1; y <= 1; y ++ ) { for ( var x = - 1; x <= 1; x ++ ) {
		let c = vec3i( x, y, z );
		let h = ihash3( i + c );
		let hv = vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) );
		let o = vec3f( c ) + hv * 0.9 + 0.05 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; id = hv; } else if ( d < d2 ) { d2 = d; }
	} } }
	var v: BodyVor;
	v.f1 = sqrt( d1 );
	v.edge = sqrt( d2 ) - v.f1;
	v.id = id;
	return v;
}

// Barren ( rocky ) and moon: bright regolith ( grey, or reddish iron by variant ), crisp Worley craters ( dark floor, lit
// rim ), and ray systems thrown out by two fresh craters. vr: x = crater density, y = crater size, z = brightness
fn bodySurfRocky( q: vec3f, off: vec3f, p: f32, moon: bool, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let iron = ( v & 1u ) == 1u;
	let tone = select( bodyPal3( p, vec3f( 0.55, 0.54, 0.52 ), vec3f( 0.52, 0.48, 0.42 ), vec3f( 0.48, 0.5, 0.54 ) ), bodyPal3( p, vec3f( 1.0, 0.62, 0.34 ), vec3f( 0.95, 0.55, 0.3 ), vec3f( 0.95, 0.78, 0.5 ) ), iron );
	let base = select( tone * ( 0.85 + 0.3 * vr.z ) * select( 1.0, 1.6, iron ), vec3f( 0.42, 0.37, 0.32 ), moon );
	let alb = 0.75 + 0.5 * mx_fractal_noise_float3( q * 3.0 + off, 4, 2.0, 0.5 );
	let dens = select( mix( 0.0, 0.35, vr.x ), 0.1, moon );
	let mask = smoothstep( - 0.15 - dens, 0.25 - dens, mx_fractal_noise_float3( q * 2.0 + off * 1.3, 2, 2.0, 0.5 ) );
	let sz = select( mix( 4.0, 7.5, vr.y ), 5.0, moon );
	let w1 = mx_worley_noise_vec2_3( q * sz + off, 1.0 ).x;
	let w2 = mx_worley_noise_vec2_3( q * sz * 2.4 + off * 1.7, 1.0 ).x;
	let floorM = ( 1.0 - smoothstep( 0.16, 0.3, w1 ) ) * mask;
	let rimM = smoothstep( 0.27, 0.32, w1 ) * ( 1.0 - smoothstep( 0.32, 0.4, w1 ) ) * mask;
	let small = ( 1.0 - smoothstep( 0.1, 0.22, w2 ) ) * 0.5;
	var crater = 1.0 - 0.5 * floorM - 0.2 * small + 0.5 * rimM;
	// two fresh craters with bright rays
	for ( var j = 0u; j < 2u; j ++ ) {
		let c0 = normalize( hash33( vec3f( f32( j ) + vr.x * 10.0, vr.y * 7.0, 3.0 ) ) - 0.5 + vec3f( 0.001 ) );
		let th = acos( clamp( dot( q, c0 ), - 1.0, 1.0 ) );
		let t1 = normalize( cross( c0, vec3f( 0.0, 1.0, 0.01 ) ) );
		let t2 = cross( c0, t1 );
		let phi = atan2( dot( q, t2 ), dot( q, t1 ) );
		let ray = pow( 0.5 + 0.5 * sin( phi * 9.0 + 6.0 * hash11( f32( j ) + vr.z * 13.0 ) + 4.0 * sin( phi * 3.0 ) ), 3.0 ) * exp( - th * 2.4 ) * smoothstep( 0.1, 0.16, th );
		let bowl = 1.0 - smoothstep( 0.07, 0.1, th );
		let rimc = smoothstep( 0.1, 0.115, th ) * ( 1.0 - smoothstep( 0.115, 0.15, th ) );
		crater = crater * ( 1.0 + 0.9 * ray + 0.45 * rimc ) * ( 1.0 - 0.55 * bowl );
	}
	s.albedo = base * alb * crater * select( 1.0, 0.8, moon );
	s.rough = 0.9;
	return s;
}

// Gas giant: latitude bands warped by fractal noise, fine streaks, storms. The variant picks the palette and the storms:
// 0 cream and rust with two red ovals, 1 pale gold and smooth with one small oval, 2 brick red with pale zones and white
// ovals, 3 slate teal with one dark spot. vr: x = band count, y = contrast
fn bodySurfGas( q: vec3f, off: vec3f, seed: u32, p: f32, vr: vec3f, v: u32, fp: f32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v & 3u;
	let warp = mx_fractal_noise_float3( q * vec3f( 2.4, 1.1, 2.4 ) + off, 4, 2.0, 0.55 );
	var streak = mx_fractal_noise_float3( q * vec3f( 2.0, 16.0, 2.0 ) + off * 0.7, 3, 2.0, 0.5 );
	var y = q.y * mix( 4.0, 10.0, vr.x ) * select( 1.0, 0.7, vm == 1u ) + 0.9 * warp;
	// up close ( fp = pixel footprint on the unit sphere ) two finer octaves fade in: eddies along the band edges and thin
	// streaks, so a giant filling the view reads sharp instead of soft. Far away they cost nothing and change nothing
	let detail = 1.0 - smoothstep( 0.006, 0.016, fp );
	if ( detail > 0.0 ) {
		let eddy = mx_fractal_noise_float3( q * vec3f( 9.0, 11.0, 9.0 ) + off * 0.4, 3, 2.1, 0.55 );
		y += detail * 0.16 * eddy;
		streak += detail * 0.55 * mx_fractal_noise_float3( q * vec3f( 6.0, 110.0, 6.0 ) + vec3f( 0.0, 3.0 * eddy, 0.0 ) + off * 1.3, 2, 2.0, 0.5 );
	}
	var contrast = mix( 0.5, 0.95, vr.y );
	if ( vm == 1u ) { contrast = 0.7; }
	if ( vm == 2u ) { contrast = 1.0; }
	let band = smoothstep( 0.15, 0.85, 0.5 + 0.5 * sin( y * 2.0 ) ) * contrast + 0.3 * streak;
	var colA = vec3f( 0.92, 0.8, 0.62 );
	var colB = vec3f( 0.36, 0.22, 0.14 );
	if ( vm == 1u ) { colA = vec3f( 0.92, 0.8, 0.52 ); colB = vec3f( 0.55, 0.4, 0.22 ); }
	if ( vm == 2u ) { colA = vec3f( 0.92, 0.74, 0.62 ); colB = vec3f( 0.4, 0.09, 0.06 ); }
	if ( vm == 3u ) { colA = vec3f( 0.7, 0.8, 0.82 ); colB = vec3f( 0.16, 0.28, 0.34 ); }
	let tint = bodyHueColor( p ) * 0.9 + 0.1;
	colA = mix( colA, colA * tint, 0.18 );
	colB = mix( colB, colB * tint, 0.18 );
	var col = mix( colB, colA, clamp( band, 0.0, 1.0 ) );
	let lon = atan2( q.z, q.x );
	var nStorm = 2u;
	if ( vm == 1u ) { nStorm = 1u; }
	if ( vm == 2u ) { nStorm = 3u; }
	if ( vm == 3u ) { nStorm = 1u; }
	var stormA = vec3f( 0.85, 0.35, 0.2 );
	var stormB = vec3f( 0.95, 0.88, 0.75 );
	if ( vm == 1u ) { stormA = vec3f( 0.98, 0.94, 0.85 ); stormB = vec3f( 0.8, 0.7, 0.55 ); }
	if ( vm == 2u ) { stormA = vec3f( 0.98, 0.96, 0.92 ); stormB = vec3f( 0.9, 0.82, 0.76 ); }
	if ( vm == 3u ) { stormA = vec3f( 0.03, 0.07, 0.14 ); stormB = vec3f( 0.12, 0.2, 0.3 ); }
	for ( var j = 0u; j < nStorm; j ++ ) {
		let hh = hash33( vec3f( f32( seed ), f32( j ), 91.0 ) );
		let lat0 = ( hh.x - 0.5 ) * 1.1;
		let lon0 = hh.y * TWO_PI;
		var dl = lon - lon0;
		dl = dl - TWO_PI * floor( ( dl + PI ) / TWO_PI );
		let size = select( 0.2 + 0.18 * hh.z, 0.28 + 0.2 * hh.z, vm == 3u ) * select( 1.0, 0.6, vm == 1u );
		let e = pow2( dl * sqrt( max( 1.0 - lat0 * lat0, 0.05 ) ) / size ) + pow2( ( q.y - lat0 ) / ( size * 0.4 ) );
		let storm = exp( - e );
		let swirl = 0.5 + 0.5 * sin( 6.0 * atan2( q.y - lat0, dl * 0.5 ) + 5.0 * sqrt( e ) );
		col = mix( col, mix( stormA, stormB, swirl ), storm * 0.8 );
	}
	s.albedo = col * 0.8;
	s.rough = 0.7;
	s.f0 = 0.02;
	return s;
}

// Terran ( the earthlike one, at most one per system ): continents with greens, olive, tan deserts and grey-brown
// mountains, snow on high ground and the poles, deep blue sea on lighter shelves, banded cloud fields, a thin blue rim.
// vr: x = land fraction, y = cloud cover
fn bodySurfTerran( q: vec3f, qCloud: vec3f, off: vec3f, p: f32, vr: vec3f ) -> BodySurf {
	var s = bodySurfNew();
	let h = mx_fractal_noise_float3( q * 2.2 + off, 5, 2.0, 0.5 );
	let thr = mix( - 0.26, - 0.1, vr.x );
	let e = h - thr;
	let land = smoothstep( 0.0, 0.03, e );
	let lat = abs( q.y );
	let dry = exp( - pow2( ( lat - 0.33 ) / 0.2 ) );
	let wet = 0.5 + 0.5 * sin( h * 17.0 + off.x );
	let green = mix( vec3f( 0.06, 0.15, 0.045 ), vec3f( 0.2, 0.27, 0.07 ), wet );
	let tanC = mix( vec3f( 0.5, 0.4, 0.22 ), vec3f( 0.4, 0.28, 0.15 ), wet );
	var landCol = mix( green, tanC, clamp( dry * 1.1 + ( 1.0 - wet ) * 0.15 + 0.3 * smoothstep( 0.0, 0.1, p - 0.5 ), 0.0, 1.0 ) );
	landCol = mix( landCol, vec3f( 0.26, 0.23, 0.2 ), 0.75 * smoothstep( 0.45, 0.85, e ) );
	landCol = mix( landCol, vec3f( 0.92 ), smoothstep( 1.0, 1.2, e + 0.4 * smoothstep( 0.6, 1.0, lat ) ) );
	landCol = mix( vec3f( 0.62, 0.56, 0.4 ), landCol, smoothstep( 0.01, 0.06, e ) );
	let shelf = smoothstep( - 0.22, 0.0, e );
	let ocean = mix( vec3f( 0.008, 0.035, 0.16 ), vec3f( 0.07, 0.38, 0.5 ), shelf * shelf );
	let ice = smoothstep( 0.8, 0.9, lat + 0.12 * h );
	let lo = mix( 0.62, 0.42, vr.y );
	let cloud = smoothstep( lo, lo + 0.45, mx_fractal_noise_float3( qCloud * vec3f( 2.6, 3.8, 2.6 ) + off * 0.5, 5, 2.0, 0.55 ) ) * 0.7;
	var col = mix( ocean, landCol, land );
	col = mix( col, vec3f( 0.88, 0.92, 0.96 ), ice );
	col = mix( col, vec3f( 0.93 ), cloud );
	s.albedo = col;
	s.rough = mix( 0.09, 0.85, max( max( land, ice ), cloud ) );
	s.f0 = 0.02;
	s.specMask = ( 1.0 - land ) * ( 1.0 - ice ) * ( 1.0 - cloud );
	s.rimCol = vec3f( 0.25, 0.5, 1.0 ) * 0.9;
	s.rimPow = 3.5;
	return s;
}

// Water world: a global ocean in one of three colours, and one of three skies by variant: 0 two big cyclones, 1 long
// banded streaks over an island chain, 2 sparse small clouds with a few islands. vr: x = island density, y = cloud cover
fn bodySurfWater( q: vec3f, qCloud: vec3f, off: vec3f, seed: u32, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v % 3u;
	let h = mx_fractal_noise_float3( q * 3.4 + off, 4, 2.0, 0.5 );
	var thr = 9.0;
	if ( vm == 1u ) { thr = 0.34 - 0.05 * vr.x; }
	if ( vm == 2u ) { thr = 0.5 - 0.06 * vr.x; }
	let island = smoothstep( thr, thr + 0.05, h );
	let shallow = smoothstep( thr - 0.2, thr, h );
	var deep = vec3f( 0.0, 0.035, 0.2 );
	var shal = vec3f( 0.08, 0.3, 0.6 );
	if ( vm == 1u ) { deep = vec3f( 0.0, 0.15, 0.2 ); shal = vec3f( 0.1, 0.6, 0.58 ); }
	if ( vm == 2u ) { deep = vec3f( 0.05, 0.17, 0.13 ); shal = vec3f( 0.36, 0.52, 0.42 ); }
	let sand = vec3f( 0.6, 0.55, 0.38 );
	var col = mix( deep, shal, shallow * 0.9 );
	col = mix( col, mix( sand, vec3f( 0.14, 0.26, 0.1 ), smoothstep( thr + 0.05, thr + 0.2, h ) ), island );
	var cloud = 0.0;
	if ( vm == 0u ) {
		cloud = smoothstep( 0.05, 0.6, mx_fractal_noise_float3( qCloud * vec3f( 2.2, 3.6, 2.2 ) + off * 0.5, 4, 2.0, 0.55 ) ) * 0.3;
		for ( var j = 0u; j < 2u; j ++ ) {
			let hh = hash33( vec3f( f32( seed ), f32( j ), 133.0 ) );
			let cy = bodyCyclone( qCloud, ( hh.x - 0.5 ) * 1.1, hh.y * TWO_PI, 0.4 + 0.12 * hh.z, 3.0 + floor( hh.z * 3.0 ) );
			cloud = max( cloud * ( 1.0 - 0.6 * cy.y ), cy.x * 1.25 );
		}
	} else if ( vm == 1u ) {
		let st = mx_fractal_noise_float3( qCloud * vec3f( 0.9, 9.0, 0.9 ) + off * 0.5, 3, 2.0, 0.55 );
		cloud = smoothstep( 0.0, 0.45, st ) * 0.85;
	} else {
		cloud = smoothstep( 0.32, 0.6, mx_fractal_noise_float3( qCloud * 4.0 + off * 0.5, 3, 2.0, 0.55 ) ) * 0.8;
	}
	cloud = clamp( cloud, 0.0, 0.95 );
	s.albedo = mix( col, vec3f( 0.94 ), cloud );
	s.rough = mix( 0.08, 0.8, max( island, cloud ) );
	s.f0 = 0.02;
	s.specMask = ( 1.0 - island ) * ( 1.0 - cloud );
	s.rimCol = mix( vec3f( 0.2, 0.5, 1.0 ), vec3f( 0.35, 0.8, 0.7 ), f32( vm == 1u ) ) * 0.8;
	s.rimPow = 3.2;
	return s;
}

// Desert: dune seas ( ridged sine ripples bent by noise ), mesas with dark cliff edges ( Worley plateaus ) and dry
// canyon lines, over ochre / rust / pale rose; a thin dusty rim. vr: x = dune scale, y = mesa density, z = canyon density
fn bodySurfDesert( q: vec3f, off: vec3f, p: f32, vr: vec3f ) -> BodySurf {
	var s = bodySurfNew();
	let region = mx_fractal_noise_float3( q * 2.0 + off, 4, 2.0, 0.55 );
	let cA = bodyPal3( p, vec3f( 0.42, 0.26, 0.09 ), vec3f( 0.15, 0.15, 0.26 ), vec3f( 0.12, 0.2, 0.05 ) );
	let cB = bodyPal3( p, vec3f( 0.84, 0.64, 0.32 ), vec3f( 0.46, 0.48, 0.64 ), vec3f( 0.5, 0.55, 0.18 ) );
	var col = mix( cA, cB, smoothstep( - 0.35, 0.3, region ) );
	let dir = normalize( vec3f( 1.0, 0.3 + vr.x, 0.6 ) );
	let wob = mx_fractal_noise_float3( q * 3.0 + off * 0.6, 2, 2.0, 0.5 );
	let ripple = 0.5 + 0.5 * sin( ( dot( q, dir ) * mix( 50.0, 90.0, vr.x ) ) + 3.5 * wob + 2.0 * region );
	col *= 0.68 + 0.5 * ripple;
	let w = mx_worley_noise_vec2_3( q * mix( 3.0, 5.0, vr.y ) + off, 0.8 );
	let mesaOn = smoothstep( 0.2, 0.35, mx_fractal_noise_float3( q * 1.7 + off * 0.9, 2, 2.0, 0.5 ) + mix( 0.2, - 0.15, vr.y ) );
	let top = ( 1.0 - smoothstep( 0.24, 0.3, w.x ) ) * mesaOn;
	let cliff = smoothstep( 0.3, 0.34, w.x ) * ( 1.0 - smoothstep( 0.34, 0.42, w.x ) ) * mesaOn;
	col = mix( col, cB * 1.2, top * 0.75 );
	col *= 1.0 - 0.6 * cliff;
	let canyon = 1.0 - smoothstep( 0.0, 0.035 + 0.02 * vr.z, abs( wob + 0.05 * region ) );
	col = mix( col, cA * 0.3, canyon * 0.85 * ( 1.0 - top ) );
	let polar = smoothstep( 0.86, 0.96, abs( q.y ) );
	col = mix( col, vec3f( 0.82, 0.76, 0.7 ), polar * 0.7 );
	s.albedo = col;
	s.rough = 0.92;
	s.rimCol = bodyPal3( p, vec3f( 0.7, 0.5, 0.25 ), vec3f( 0.7, 0.35, 0.2 ), vec3f( 0.75, 0.55, 0.5 ) ) * 0.5;
	s.rimPow = 3.0;
	return s;
}

// Haze world ( Venus ): no surface, a soft glowing cloud deck with a subtle shear swirl and a strong limb glow, yellow-white
// or greenish by variant. vr: x = swirl scale, y = band scale
fn bodySurfHaze( q: vec3f, off: vec3f, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let sh = q.y * 1.6 + kerrParams.timeM * 0.004;
	let cs = cos( sh );
	let sn = sin( sh );
	let qh = vec3f( q.x * cs - q.z * sn, q.y, q.x * sn + q.z * cs );
	let w1 = mx_fractal_noise_float3( qh * 1.5 + off, 3, 2.0, 0.55 );
	let w2 = mx_fractal_noise_float3( qh * mix( 2.0, 3.2, vr.x ) + w1 * 1.6 + off * 0.7, 4, 2.0, 0.6 );
	let bands = 0.5 + 0.5 * sin( q.y * mix( 5.0, 9.0, vr.y ) + 4.0 * w2 );
	let green = ( v & 1u ) == 1u;
	let cA = select( vec3f( 0.85, 0.7, 0.36 ), vec3f( 0.66, 0.78, 0.42 ), green );
	let cB = select( vec3f( 0.96, 0.86, 0.56 ), vec3f( 0.82, 0.92, 0.64 ), green );
	let col = mix( cA * 0.86, cB, smoothstep( - 0.3, 0.5, w2 + 0.2 * ( bands - 0.5 ) ) );
	s.albedo = col * 0.72;
	s.emissive = col * 0.02;
	s.rough = 0.95;
	s.f0 = 0.0;
	s.rimCol = cB * 1.0;
	s.rimPow = 1.6;
	return s;
}

// Ice giant: smooth cyan to indigo, faint bands and one dark storm spot with a bright companion streak.
// vr: x = band count, y = storm latitude, z = storm size; p picks cyan / azure / indigo
fn bodySurfIceGiant( q: vec3f, off: vec3f, seed: u32, p: f32, vr: vec3f ) -> BodySurf {
	var s = bodySurfNew();
	let warp = mx_fractal_noise_float3( q * vec3f( 1.6, 0.9, 1.6 ) + off, 3, 2.0, 0.5 );
	let fine = mx_fractal_noise_float3( q * vec3f( 1.5, 11.0, 1.5 ) + off * 0.7, 2, 2.0, 0.5 );
	let b = 0.5 + 0.5 * sin( q.y * mix( 5.0, 11.0, vr.x ) + 1.3 * warp + 0.3 * fine );
	let cA = bodyPal3( p, vec3f( 0.3, 0.72, 0.8 ), vec3f( 0.22, 0.45, 0.8 ), vec3f( 0.2, 0.22, 0.62 ) );
	let cB = bodyPal3( p, vec3f( 0.42, 0.82, 0.86 ), vec3f( 0.35, 0.58, 0.9 ), vec3f( 0.32, 0.36, 0.76 ) );
	var col = mix( cA, cB, b * 0.65 + 0.35 * smoothstep( - 0.2, 0.3, fine ) );
	let lat0 = ( vr.y - 0.5 ) * 0.9;
	let lon0 = hash11( f32( seed ) * 0.37 ) * TWO_PI;
	let lon = atan2( q.z, q.x );
	var dl = lon - lon0;
	dl = dl - TWO_PI * floor( ( dl + PI ) / TWO_PI );
	let sz = 0.18 + 0.1 * vr.z;
	let e = pow2( dl * sqrt( max( 1.0 - lat0 * lat0, 0.05 ) ) / sz ) + pow2( ( q.y - lat0 ) / ( sz * 0.55 ) );
	let storm = exp( - e );
	let comp = exp( - pow2( ( dl - 0.45 * sz - 0.3 ) / ( sz * 0.9 ) ) - pow2( ( q.y - lat0 - 0.5 * sz ) / ( sz * 0.14 ) ) );
	col = mix( col, cA * 0.2, storm * 0.85 );
	col = mix( col, vec3f( 0.85, 0.95, 1.0 ), comp * 0.5 );
	s.albedo = col * 0.9;
	s.rough = 0.75;
	s.f0 = 0.02;
	s.rimCol = cB * 0.7;
	s.rimPow = 2.2;
	return s;
}

// City world: a grey-ochre urban crust ( districts, dark arterial lines, coast, a dark sea ), and on the night side a network
// of warm city lights: a glow over the sprawl, bright filaments along the arterials, and a lattice of points up close. The
// sprawl follows a noise ( dense clusters, a sparse halo, empty wilderness ). The variant picks the light colour.
// vr: x = sea level, y = sprawl scale, z = lattice scale
// City districts: Voronoi regions ( about 6 per unit radius ), each with its own grid orientation in a local frame.
struct CityReg { id: vec3f, cen: vec3f, edge: f32 };

fn bodyCityRegion( p: vec3f ) -> CityReg {
	let i = vec3i( floor( p ) );
	let f = fract( p );
	var d1 = 1e9;
	var d2 = 1e9;
	var r: CityReg;
	for ( var z = - 1; z <= 1; z ++ ) { for ( var y = - 1; y <= 1; y ++ ) { for ( var x = - 1; x <= 1; x ++ ) {
		let c = vec3i( x, y, z );
		let h = ihash3( i + c );
		let hv = vec3f( u32ToUnit( h.x ), u32ToUnit( h.y ), u32ToUnit( h.z ) );
		let o = vec3f( c ) + hv * 0.9 + 0.05 - f;
		let d = dot( o, o );
		if ( d < d1 ) { d2 = d1; d1 = d; r.id = hv; r.cen = vec3f( i + c ) + hv * 0.9 + 0.05; } else if ( d < d2 ) { d2 = d; }
	} } }
	r.edge = sqrt( d2 ) - sqrt( d1 );
	return r;
}

// one grid scale: thin line mask in x, a per-cell hash in yzw
fn bodyCityGrid( g: vec2f, cells: f32, seedv: f32 ) -> vec4f {
	let G = g * cells;
	let fc = fract( G );
	let e = min( min( fc.x, 1.0 - fc.x ), min( fc.y, 1.0 - fc.y ) );
	let h = hash33( vec3f( floor( G ), seedv ) );
	return vec4f( 1.0 - smoothstep( 0.02, 0.04, e ), h );
}

// one scale of night lights: tiny soft dots, lit only where the cell hash is under prob; a subpixel scale falls back to the mean
fn bodyCityDots( g: vec2f, cells: f32, seedv: f32, prob: f32, px: f32 ) -> f32 {
	let G = g * cells;
	let h = hash33( vec3f( floor( G ), seedv ) );
	let d = length( fract( G ) - 0.5 - ( h.xy - 0.5 ) * 0.5 );
	let bright = 0.6 + 0.8 * fract( h.x * 7.3 );
	let dotv = exp( - d * d * 35.0 ) * step( h.z, prob ) * bright;
	return mix( prob * 0.05, dotv, smoothstep( 1.2, 2.5, px ) );
}

// City: graphite sprawl under a megacity density field, fine low-contrast street grids ( three nested scales ) in local
// district frames, soft arcology nodes. Night: point lights only. Noise: 8 fractal octaves ( warp 2, sea 3, density 3 ) and
// one 27-cell Voronoi. Variants: 0 blue-steel with cyan lights, 1 warm graphite with amber lights and arc chains, 2 slate with orange, 3 sandy with cold white.
fn bodySurfCity( q: vec3f, off: vec3f, p: f32, vr: vec3f, v: u32, cellPx: f32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v & 3u;
	let h = mx_fractal_noise_float3( q * 2.3 + off, 3, 2.0, 0.5 );
	let lvl = mix( - 0.62, - 0.5, vr.x );
	let sea = 1.0 - smoothstep( lvl, lvl + 0.04, h );
	let coast = exp( - pow2( ( h - lvl - 0.08 ) / 0.1 ) ) * ( 1.0 - sea );
	let mega = mx_fractal_noise_float3( q * 2.4 + off * 1.9, 3, 2.0, 0.55 );
	let dens = clamp( smoothstep( - 0.3, 0.35, mega ), 0.0, 1.0 );
	// districts: warped Voronoi regions, grid frame at each region's centre
	let w1 = mx_fractal_noise_float3( q * 2.6 + off * 0.7, 2, 2.0, 0.5 );
	let pw = q * 6.0 + off + vec3f( w1, w1 * 0.6, - w1 * 0.8 ) * 0.7;
	let rg = bodyCityRegion( pw );
	let qc = normalize( ( rg.cen - off ) / 6.0 );
	let rf = select( vec3f( 0.0, 1.0, 0.0 ), vec3f( 1.0, 0.0, 0.0 ), abs( qc.y ) > 0.9 );
	let t1 = normalize( cross( qc, rf ) );
	let t2 = cross( qc, t1 );
	let ang = rg.id.x * 3.14159;
	let e1 = t1 * cos( ang ) + t2 * sin( ang );
	let e2 = cross( qc, e1 );
	let g = vec2f( dot( q, e1 ), dot( q, e2 ) );
	let pxU = cellPx * mix( 26.0, 46.0, vr.z );
	let px1 = pxU / 30.0;
	let px2 = pxU / 120.0;
	let px3 = pxU / 480.0;
	let f1 = smoothstep( 1.5, 4.0, px1 );
	let f2 = smoothstep( 1.5, 4.0, px2 );
	let f3 = smoothstep( 1.5, 4.0, px3 );
	let sd = rg.id.y * 97.0;
	let g1 = bodyCityGrid( g, 30.0, sd + 1.0 );
	let g2 = bodyCityGrid( g, 120.0, sd + 2.0 );
	let g3 = bodyCityGrid( g, 480.0, sd + 3.0 );
	var lo = vec3f( 0.04, 0.07, 0.14 );
	var hi = vec3f( 0.1, 0.15, 0.25 );
	var lightCol = vec3f( 0.3, 0.85, 1.0 );
	if ( vm == 1u ) { lo = vec3f( 0.06, 0.07, 0.07 ); hi = vec3f( 0.17, 0.2, 0.2 ); lightCol = vec3f( 1.0, 0.6, 0.15 ); }
	if ( vm == 2u ) { lo = vec3f( 0.04, 0.05, 0.058 ); hi = vec3f( 0.12, 0.13, 0.15 ); lightCol = vec3f( 1.0, 0.65, 0.2 ); }
	if ( vm == 3u ) { lo = vec3f( 0.16, 0.15, 0.11 ); hi = vec3f( 0.42, 0.39, 0.3 ); lightCol = vec3f( 0.8, 0.9, 1.0 ); }
	// network map: great-circle arcs linking nodes ( variant 1 )
	var arcB = 0.0;
	if ( vm == 1u ) {
		for ( var k = 0; k < 6; k ++ ) {
			let A = normalize( hash33( vec3f( f32( k ), off.x, 1.0 ) ) * 2.0 - 1.0 );
			let B = normalize( A + 1.1 * normalize( hash33( vec3f( f32( k ), off.y, 2.0 ) ) * 2.0 - 1.0 ) );
			let nn = normalize( cross( A, B ) );
			let mid = normalize( A + B );
			let on = step( dot( A, mid ), dot( q, mid ) );
			arcB = max( arcB, ( 1.0 - smoothstep( 0.006, 0.016, abs( dot( q, nn ) ) ) ) * on );
			arcB = max( arcB, max( 1.0 - smoothstep( 0.02, 0.06, length( q - A ) ), 1.0 - smoothstep( 0.02, 0.06, length( q - B ) ) ) );
		}
	}
	let node = exp( - pow2( length( q - qc ) / 0.02 ) ) * step( 0.93, rg.id.z );
	// day: graphite, lighter in dense sprawl, grid texture at +-8 %
	let avenue = 1.0 - smoothstep( 0.0, 0.05, rg.edge );
	var tex = 1.0 - 0.12 * g1.x * f1 - 0.09 * g2.x * f2 - 0.07 * g3.x * f3 - 0.08 * avenue;
	tex *= 1.0 + 0.2 * ( g1.y - 0.5 ) * f1 + 0.16 * ( g2.y - 0.5 ) * f2;
	let crust = mix( lo, hi, 0.25 + 0.75 * dens ) * select( 0.32, select( 0.45, 0.48, vm == 1u ), vm >= 1u ) * tex;
	s.albedo = mix( crust + hi * node * 0.3, vec3f( 0.012, 0.02, 0.03 ), sea );
	s.rough = mix( 0.7, 0.5, sea );
	s.f0 = 0.02;
	s.specMask = mix( 0.05, 0.25, sea );
	s.rimCol = vec3f( 0.4, 0.4, 0.45 ) * 0.1;
	// night: point lights, lit where the cell hash is under the local density
	let prob = clamp( dens * dens * 0.8 + coast * 0.35 + arcB * 0.8, 0.0, 1.0 ) * ( 1.0 - sea );
	let boost = 1.0 + 1.5 * smoothstep( 0.6, 0.95, dens ) + 2.0 * arcB;
	let net = bodyCityDots( g, 120.0, sd + 4.0, prob, px2 ) * boost + bodyCityDots( g, 480.0, sd + 5.0, prob * 0.7, px3 ) * boost * 0.7;
	s.night = lightCol * ( net * 0.7 + node * 4.0 + dens * dens * 0.03 * ( 1.0 - sea ) );
	s.emissive = lightCol * ( node * 0.25 + net * 0.05 ) * ( 1.0 - sea );
	return s;
}

// Crystal: a dark glassy world of large faceted crystal fields. Each facet is its own tilted plane ( flat shading, sharp
// glints off the low-roughness surface ), mostly deep tinted glass with bright edges, a few bright crystal plains, facets of
// two sizes. The variant picks tint and facet scale: 0 violet, 1 blue-teal, 2 ruby and amber. vr: x = scale jitter
fn bodySurfCrystal( q: vec3f, N: vec3f, off: vec3f, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v % 3u;
	var sc = 3.2;
	if ( vm == 1u ) { sc = 4.4; }
	if ( vm == 2u ) { sc = 6.0; }
	sc *= 0.9 + 0.2 * vr.x;
	let v1 = bodyVoronoi( q * sc + off );
	let v2 = bodyVoronoi( q * sc * 2.3 + off * 1.7 );
	let fine = step( 0.5, v1.id.y );
	let id = mix( v1.id, v2.id, fine );
	let edgeD = mix( v1.edge, v2.edge, fine );
	let plain = step( 0.86, v1.id.x ) * ( 1.0 - fine );
	var tA = vec3f( 0.45, 0.1, 0.8 );
	var tB = vec3f( 0.85, 0.2, 0.55 );
	if ( vm == 1u ) { tA = vec3f( 0.05, 0.35, 0.85 ); tB = vec3f( 0.1, 0.8, 0.72 ); }
	if ( vm == 2u ) { tA = vec3f( 0.85, 0.08, 0.12 ); tB = vec3f( 0.98, 0.55, 0.08 ); }
	let tint = mix( tA, tB, id.x );
	let edge = 1.0 - smoothstep( 0.0, 0.06, edgeD );
	s.albedo = tint * mix( 0.06 + 0.14 * id.y, 0.5, plain ) + vec3f( 0.6 ) * edge * 0.3;
	s.nrm = normalize( N + ( id - 0.5 ) * mix( 1.7, 0.45, plain ) );
	s.nrmW = 1.0;
	s.rough = mix( 0.07, 0.2, plain );
	s.f0 = 0.15;
	s.emissive = tint * ( 0.02 + 0.05 * id.z * id.z ) + tint * edge * 0.3 + tint * plain * 0.06;
	s.rimCol = tint * 0.6;
	s.rimPow = 3.0;
	return s;
}

// Eyeball ( tidally locked ): the face toward the hole ( cosT = N . toHole ) is a pale sun-baked salt flat at the substellar
// point, grading through bare desert to a ring of liquid ocean, then ice on the far side. Per variant: desert colour ( 0 red
// ochre, 1 sandy, 2 grey-brown ), a cloud band along the terminator ( 0 thin, 1 heavy, 2 none ). vr: x = ocean ring width,
// y = ocean position, z = ice extent
fn bodySurfEyeball( N: vec3f, cosT: f32, off: vec3f, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v % 3u;
	let n = mx_fractal_noise_float3( N * 3.0 + off, 4, 2.0, 0.55 );
	let c = cosT + 0.1 * n;
	let ringW = mix( 0.22, 0.5, vr.x );
	let hotEdge = mix( 0.7, 0.5, vr.y );
	let seaEdge = hotEdge - ringW;
	let hot = smoothstep( hotEdge - 0.05, hotEdge + 0.05, c );
	let cold = 1.0 - smoothstep( seaEdge - 0.05 - 0.12 * vr.z, seaEdge + 0.04, c );
	let sea = ( 1.0 - hot ) * ( 1.0 - cold );
	if ( vm == 1u ) {
		// hot eyeball: molten day side, black night side, a thin green-teal twilight ring
		let ring = exp( - pow2( ( c - ( hotEdge - 0.12 ) ) / 0.07 ) );
		let hotm = smoothstep( hotEdge - 0.1, hotEdge + 0.15, c );
		s.albedo = mix( vec3f( 0.012, 0.012, 0.014 ), vec3f( 0.02, 0.2, 0.18 ), ring );
		s.emissive = blackbodyColor( 1500.0 + 700.0 * smoothstep( 0.55, 1.0, c ) ) * hotm * 2.6 * ( 0.5 + 0.9 * smoothstep( - 0.3, 0.4, n ) ) + vec3f( 0.02, 0.35, 0.28 ) * ring * 0.5;
		s.rough = 0.9;
		s.rimCol = vec3f( 0.9, 0.4, 0.15 ) * 0.2;
		s.rimPow = 3.0;
		return s;
	}
	var dA = vec3f( 0.62, 0.36, 0.15 );
	if ( vm == 1u ) { dA = vec3f( 0.74, 0.62, 0.34 ); }
	if ( vm == 2u ) { dA = vec3f( 0.5, 0.22, 0.18 ); }
	var desert = dA * ( 0.7 + 0.6 * smoothstep( - 0.3, 0.4, n ) );
	desert = mix( desert, dA * 0.6, 0.45 * smoothstep( hotEdge + 0.2, hotEdge, c ) );
	let salt = smoothstep( 0.86 + 0.06 * vr.z, 0.98, cosT + 0.04 * n ) * select( 1.0, 0.6, vm == 2u );
	desert = mix( desert, vec3f( 0.92, 0.88, 0.78 ) * ( 0.92 + 0.1 * n ), salt );
	let iceCol = vec3f( 0.72, 0.84, 0.95 ) * ( 0.85 + 0.2 * mx_fractal_noise_float3( N * 5.0 + off * 1.3, 2, 2.0, 0.5 ) );
	var seaCol = vec3f( 0.01, 0.1, 0.34 );
	if ( vm == 1u ) { seaCol = vec3f( 0.0, 0.34, 0.3 ); }
	if ( vm == 2u ) { seaCol = vec3f( 0.08, 0.12, 0.2 ); }
	var col = mix( seaCol, desert, hot );
	col = mix( col, iceCol, cold );
	var amt = 0.35;
	if ( vm == 1u ) { amt = 0.85; }
	if ( vm == 2u ) { amt = 0.0; }
	let cn = mx_fractal_noise_float3( N * 3.5 + off * 0.5, 3, 2.0, 0.55 );
	let cloud = smoothstep( - 0.1, 0.45, cn ) * exp( - pow2( ( cosT - ( seaEdge + 0.5 * ringW ) ) / 0.2 ) ) * amt;
	col = mix( col, vec3f( 0.93 ), cloud );
	s.albedo = col;
	s.rough = mix( 0.1, 0.9, max( 1.0 - sea, cloud ) );
	s.f0 = 0.02;
	s.specMask = sea * ( 1.0 - cloud );
	s.rimCol = vec3f( 0.45, 0.6, 0.9 ) * 0.5;
	s.rimPow = 3.2;
	return s;
}

// Lava world, by variant: 0 dark basalt with a few glowing rifts and hot vents, 1 lava oceans round black crusted
// continents with glowing coasts, 2 fully molten with cooling crust plates. Emission is local and intense, 950 to 2100 K.
// vr: x = crack scale, y = region shift, z = heat
fn bodySurfLava( q: vec3f, off: vec3f, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let vm = v % 3u;
	let n = mx_fractal_noise_float3( q * 3.0 + off, 3, 2.0, 0.5 );
	let w = mx_worley_noise_vec2_3( q * mix( 3.0, 5.0, vr.x ) + off, 1.0 );
	let edge = w.y - w.x;
	let rift = 1.0 - smoothstep( 0.0, 0.07, edge );
	var heat = 0.0;
	var temp = 1300.0;
	var crust = vec3f( 0.075, 0.065, 0.06 ) * ( 0.7 + 0.6 * smoothstep( - 0.3, 0.4, n ) );
	if ( vm == 0u ) {
		let region = smoothstep( 0.0, 0.3, n + 0.1 * vr.y );
		let vent = ( 1.0 - smoothstep( 0.03, 0.1, w.x ) ) * region;
		heat = rift * region * 0.9 + vent * 1.6;
		temp = 1250.0 + 300.0 * p;
		s.rimCol = vec3f( 0.8, 0.35, 0.12 ) * 0.35;
		s.rimPow = 2.2;
	} else if ( vm == 1u ) {
		let oc = 1.0 - smoothstep( - 0.55, - 0.45, n );
		let coast = exp( - pow2( n / 0.05 ) );
		heat = oc * ( 0.35 + 0.5 * ( 1.0 - smoothstep( 0.0, 0.14, edge ) ) ) + coast * 0.7 + ( 1.0 - oc ) * rift * 0.12;
		temp = 1500.0 + 300.0 * p;
		crust = crust * 0.7;
	} else {
		// Io: sulfur plains, black and red volcanic spots, a few hot points
		let n2 = mx_fractal_noise_float3( q * 2.4 + off * 1.3, 3, 2.0, 0.55 );
		let sulf = bodyPal3( clamp( 0.5 + n2, 0.0, 1.0 ), vec3f( 0.78, 0.64, 0.1 ), vec3f( 0.85, 0.7, 0.28 ), vec3f( 0.92, 0.9, 0.78 ) );
		var plain = mix( sulf, vec3f( 0.5, 0.26, 0.08 ), smoothstep( 0.1, 0.4, n ) * 0.7 );
		let w2 = mx_worley_noise_vec2_3( q * mix( 6.0, 9.0, vr.x ) + off * 1.7, 1.0 );
		let present = smoothstep( - 0.05, 0.15, n );
		let spot = ( 1.0 - smoothstep( 0.1, 0.16, w2.x ) ) * present;
		let ringR = smoothstep( 0.14, 0.2, w2.x ) * ( 1.0 - smoothstep( 0.2, 0.3, w2.x ) ) * present;
		plain = mix( plain, vec3f( 0.03, 0.02, 0.02 ), spot );
		plain = mix( plain, vec3f( 0.5, 0.12, 0.05 ), ringR * 0.5 );
		let hotPt = ( 1.0 - smoothstep( 0.02, 0.05, w2.x ) ) * smoothstep( 0.3, 0.5, n2 + n * 0.5 );
		heat = hotPt * 1.6 + spot * 0.2;
		temp = 1500.0;
		crust = plain;
	}
	s.albedo = crust;
	let pulse = 0.8 + 0.2 * sin( kerrParams.timeM * 0.15 + hash31( off ) * TWO_PI );
	s.emissive = blackbodyColor( temp ) * clamp( heat, 0.0, 1.6 ) * mix( 2.4, 3.8, vr.z ) * select( 0.5, 1.0, vm == 0u ) * pulse;
	s.rough = 0.95;
	return s;
}

// Ice: bright blue-white, fine fractures, high albedo, a cold subsurface-looking rim. vr: x = fracture scale, y = tone
fn bodySurfIce( q: vec3f, off: vec3f, p: f32, vr: vec3f, v: u32 ) -> BodySurf {
	var s = bodySurfNew();
	let mott = mx_fractal_noise_float3( q * 4.0 + off, 3, 2.0, 0.5 );
	if ( ( v & 1u ) == 0u ) {
		// Europa: long curved crossing red-brown lineae on cream ice
		let l1 = mx_fractal_noise_float3( q * 1.7 + off, 2, 2.0, 0.5 );
		let l2 = mx_fractal_noise_float3( q * 2.1 + off * 1.7 + 11.0, 2, 2.0, 0.5 );
		let l3 = mx_fractal_noise_float3( q * 2.8 + off * 0.6 + 23.0, 2, 2.0, 0.5 );
		let w = mix( 0.018, 0.03, vr.x );
		let line = max( max( 1.0 - smoothstep( 0.0, w, abs( l1 ) ), ( 1.0 - smoothstep( 0.0, w * 0.8, abs( l2 ) ) ) * 0.9 ), ( 1.0 - smoothstep( 0.0, w * 0.6, abs( l3 ) ) ) * 0.7 );
		let halo = max( 1.0 - smoothstep( 0.0, w * 4.0, abs( l1 ) ), 1.0 - smoothstep( 0.0, w * 3.0, abs( l2 ) ) ) * 0.35;
		var ice = vec3f( 0.86, 0.82, 0.72 ) * ( 0.88 + 0.2 * mott );
		ice = mix( ice, vec3f( 0.62, 0.5, 0.4 ), 0.5 * smoothstep( 0.2, 0.5, mott ) );
		ice = mix( ice, vec3f( 0.55, 0.4, 0.3 ), halo );
		s.albedo = mix( ice, vec3f( 0.34, 0.16, 0.09 ), line );
		s.rimCol = vec3f( 0.6, 0.5, 0.4 ) * 0.3;
	} else {
		// Enceladus: blue-white, four parallel blue-green tiger stripes toward the south
		var stripe = 0.0;
		var halo = 0.0;
		for ( var k = 0; k < 4; k ++ ) {
			let d = abs( q.y + 0.3 + 0.1 * f32( k ) + 0.05 * mott );
			stripe = max( stripe, 1.0 - smoothstep( 0.008, 0.02, d ) );
			halo = max( halo, 1.0 - smoothstep( 0.0, 0.05, d ) );
		}
		stripe *= smoothstep( - 0.2, 0.05, mott );
		var ice = vec3f( 0.8, 0.9, 1.0 ) * ( 0.9 + 0.15 * mott );
		ice = mix( ice, vec3f( 0.55, 0.75, 0.95 ), smoothstep( - 0.7, - 0.9, q.y ) );
		ice = mix( ice, vec3f( 0.6, 0.85, 0.9 ), halo * 0.5 );
		s.albedo = mix( ice, vec3f( 0.05, 0.5, 0.5 ), stripe );
		s.rimCol = vec3f( 0.2, 0.5, 0.95 ) * 0.6;
	}
	s.rough = 0.3;
	s.f0 = 0.04;
	s.rimPow = 2.0;
	return s;
}

// A ring hit at world point P of body i, seen along V: x = colour already lit ( premultiplied by nothing ), w = opacity.
// Thin annulus in the equatorial plane: banded opacity from noise with a gap, lit by the disk lights on both faces
// ( the far face glows a little through the dust ), shadowed by the planet itself.
fn bodyRing( i: u32, P: vec3f, V: vec3f ) -> vec4f {
	let cr = bodies[ 2u * i ];
	let pr = bodies[ 2u * i + 1u ];
	let seed = u32( pr.y + 0.5 );
	let kind = u32( pr.x + 0.5 );
	let flags = u32( pr.w + 0.5 );
	let inner = bodyRingInner( flags );
	let outer = bodyRingOuter( flags );
	let rr = length( P - cr.xyz ) / cr.w;
	let u = clamp( ( rr - inner ) / ( outer - inner ), 0.0, 1.0 );
	let off = hash33( vec3f( f32( seed ), 5.0, 29.0 ) ) * 61.0;
	let vr = hash33( vec3f( f32( seed ), 7.0, 43.0 ) );
	let n = mx_fractal_noise_float3( vec3f( rr * 13.0, off.x, off.y ), 3, 2.3, 0.55 );
	let gapAt = 0.3 + 0.4 * vr.x;
	let gap = 1.0 - 0.9 * ( 1.0 - smoothstep( 0.0, 0.05, abs( u - gapAt ) ) );
	let edge = smoothstep( 0.0, 0.05, u ) * ( 1.0 - smoothstep( 0.9, 1.0, u ) );
	let dens = clamp( 0.25 + 0.75 * smoothstep( - 0.4, 0.45, n ), 0.0, 1.0 );
	let op = clamp( dens * gap * edge * mix( 0.45, 0.8, vr.y ), 0.0, 0.9 );
	let tintG = mix( vec3f( 0.46, 0.34, 0.24 ), vec3f( 0.66, 0.56, 0.42 ), 0.5 + 0.5 * n );
	let tintI = mix( vec3f( 0.42, 0.55, 0.62 ), vec3f( 0.62, 0.72, 0.78 ), 0.5 + 0.5 * n );
	let alb = select( tintG, tintI, kind == BODY_ICEGIANT ) * mix( 0.8, 1.15, smoothstep( - 0.3, 0.3, n ) );
	let ax = bodyAxis( seed );
	var irr = vec3f( 0.0 );
	let side = sign( dot( V, ax ) );
	let toC = cr.xyz - P;
	for ( var k = 0u; k < LIGHT_COUNT; k ++ ) {
		let Lv = traceParams.lightPos[ k ].xyz - P;
		let d2 = max( dot( Lv, Lv ), 1.0 );
		let L = Lv * inverseSqrt( d2 );
		var f = abs( dot( L, ax ) );
		if ( dot( L, ax ) * side < 0.0 ) { f *= 0.55; } // backlit: light comes through the dust
		// the planet's shadow: the light ray from P passes within one radius of the centre
		let tb = dot( toC, L );
		let dist2 = dot( toC, toC ) - tb * tb;
		let shadow = select( 1.0, smoothstep( 0.9 * cr.w, 1.04 * cr.w, sqrt( max( dist2, 0.0 ) ) ), tb > 0.0 );
		irr += traceParams.lightCol[ k ].rgb * ( f * shadow / d2 );
	}
	return vec4f( alb * ( irr * INV_PI + vec3f( 0.7, 0.85, 1.0 ) * AMBIENT ), op );
}

// Shades the sphere point P (world) with outward normal N seen along V (unit, towards the viewer).
fn bodyShade( i: u32, P: vec3f, N: vec3f, V: vec3f ) -> vec3f {
	let pr = bodies[ 2u * i + 1u ];
	let C = bodies[ 2u * i ].xyz;
	let kind = u32( pr.x + 0.5 );
	let seed = u32( pr.y + 0.5 );
	let hue = pr.z;
	let variant = ( u32( pr.w + 0.5 ) >> 9u ) & 15u; // seed.js: ordinal among the system's bodies of this archetype
	let off = hash33( vec3f( f32( seed ), 5.0, 29.0 ) ) * 61.0;
	let vr = hash33( vec3f( f32( seed ), 7.0, 43.0 ) );
	// spin: a slightly tilted axis, angle timeM * 0.02 + seed; q is N in the body's own frame
	let axis = bodyAxis( seed );
	let ang = kerrParams.timeM * 0.02 + f32( seed ) * ( TWO_PI / 16777216.0 );
	let q = bodyRotate( N, axis, - ang );
	let qCloud = bodyRotate( N, axis, - ang * 1.7 - 1.3 );
	// the pixel's footprint on the unit sphere's lattice scale, for the city lattice fade
	let camD = length( P - ( frame.origin + frame.cameraPos ) ); // P is absolute, frame positions are origin-relative
	let pxAng = 2.0 / ( frame.proj[ 1 ][ 1 ] * frame.resolution.y );
	let cellPx = ( 1.0 / mix( 26.0, 46.0, vr.z ) ) * bodies[ 2u * i ].w / max( camD * pxAng, 1e-6 );

	// the body's own ring shades it: one ray toward the brightness weighted light direction through the ring plane ( the
	// lights sit close together seen from any body, so one ray stands for all of them ). Worked out first, while little else
	// is live, and kept as one factor on the direct light ( not on the night side test: no city lights under a ring )
	var ringSh = 1.0;
	let flags = u32( pr.w + 0.5 );
	if ( ( flags & 1u ) != 0u ) {
		var lSum = vec3f( 0.0 );
		for ( var k = 0u; k < LIGHT_COUNT; k ++ ) {
			let Lv = traceParams.lightPos[ k ].xyz - P;
			let lc = traceParams.lightCol[ k ].rgb;
			let d2 = max( dot( Lv, Lv ), 1.0 );
			lSum += Lv * ( ( lc.r + lc.g + lc.b ) * inverseSqrt( d2 ) / d2 );
		}
		let Ld = normalize( lSum + vec3f( 0.0, 1e-20, 0.0 ) );
		let dn = dot( Ld, axis );
		let tr = dot( C - P, axis ) / select( dn, 1e-4, abs( dn ) < 1e-4 );
		let rr = length( P + Ld * tr - C ) / bodies[ 2u * i ].w;
		if ( tr > 0.0 && rr > bodyRingInner( flags ) && rr < bodyRingOuter( flags ) ) {
			// the dust as seen from here, softened a little: the shadow falls a ring width away from the dust
			ringSh = 1.0 - 0.92 * bodyRingShadowDust( seed, flags, rr );
		}
	}

	var s: BodySurf;
	switch kind {
		case BODY_GAS: { s = bodySurfGas( q, off, seed, hue, vr, variant, camD * pxAng / bodies[ 2u * i ].w ); }
		case BODY_ICE: { s = bodySurfIce( q, off, hue, vr, variant ); }
		case BODY_OCEAN: { s = bodySurfTerran( q, qCloud, off, hue, vr ); }
		case BODY_LAVA: { s = bodySurfLava( q, off, hue, vr, variant ); }
		case BODY_MOON: { s = bodySurfRocky( q, off, hue, true, vr, 0u ); }
		case BODY_WATER: { s = bodySurfWater( q, qCloud, off, seed, hue, vr, variant ); }
		case BODY_DESERT: { s = bodySurfDesert( q, off, hue, vr ); }
		case BODY_HAZE: { s = bodySurfHaze( q, off, hue, vr, variant ); }
		case BODY_ICEGIANT: { s = bodySurfIceGiant( q, off, seed, hue, vr ); }
		case BODY_CITY: { s = bodySurfCity( q, off, hue, vr, variant, cellPx ); }
		case BODY_CRYSTAL: { s = bodySurfCrystal( q, N, off, hue, vr, variant ); }
		case BODY_EYEBALL: { s = bodySurfEyeball( N, dot( N, normalize( - C ) ), off, hue, vr, variant ); }
		default: { s = bodySurfRocky( q, off, hue, false, vr, variant ); }
	}

	// facets and the like shade with their own normal
	var Ns = N;
	if ( s.nrmW > 0.0 ) { Ns = normalize( mix( N, s.nrm, s.nrmW ) ); }

	var irr = vec3f( 0.0 ); // sum of light colour * cos / d^2
	var irrMax = 0.0; // the same with cos = 1: what a point facing every light would get
	var spec = vec3f( 0.0 );
	let a = s.rough * s.rough;
	let a2 = a * a;
	for ( var k = 0u; k < LIGHT_COUNT; k ++ ) {
		let Lv = traceParams.lightPos[ k ].xyz - P;
		let d2 = max( dot( Lv, Lv ), 1.0 );
		let L = Lv * inverseSqrt( d2 );
		let lc = traceParams.lightCol[ k ].rgb;
		irrMax += ( lc.r + lc.g + lc.b ) / d2;
		let ndl = dot( Ns, L );
		if ( ndl <= 0.0 ) { continue; }
		let E = lc * ( ndl / d2 );
		irr += E;
		let H = normalize( L + V );
		let ndh = max( dot( Ns, H ), 0.0 );
		let ldh = max( dot( L, H ), 0.05 );
		let dd = ndh * ndh * ( a2 - 1.0 ) + 1.0;
		let D = a2 / ( PI * dd * dd );
		let F = s.f0 + ( 1.0 - s.f0 ) * pow5( 1.0 - ldh );
		spec += E * ( D * F * 0.25 / ( ldh * ldh ) );
	}

	// night side: how little of the possible disk light reaches this point ( the geometric N: the terminator ), before the
	// ring's shadow, so city lights do not come on under a ring
	var litFrac = 0.0;
	if ( irrMax > 0.0 ) { litFrac = ( irr.r + irr.g + irr.b ) / irrMax; }

	irr *= ringSh;
	spec *= ringSh;

	let mu = max( dot( N, V ), 0.0 );
	let rim = s.rimCol * pow( 1.0 - mu, s.rimPow ) * ( irr + vec3f( AMBIENT ) * 20.0 ) * INV_PI;
	let ambient = vec3f( 0.7, 0.85, 1.0 ) * AMBIENT;
	let nightW = 1.0 - smoothstep( 0.0, 0.16, litFrac );
	var col = s.albedo * ( irr * INV_PI + ambient ) + spec * s.specMask + rim + s.emissive + s.night * nightW;
	if ( kind == BODY_GAS || kind == BODY_ICEGIANT || kind == BODY_HAZE ) { col = col * ( 0.45 + 0.55 * mu ); } // limb darkening
	if ( ( kind == BODY_GAS || kind == BODY_ICEGIANT ) && mu < 0.6 ) {
		// a thin atmosphere at the limb, added after the limb darkening: a pale glow of the planet's light colours a few pixels
		// wide, lit with a wrapped cosine so it runs a little past the terminator ( its own loop, so the main one stays lean )
		var irrWrap = vec3f( 0.0 );
		for ( var k = 0u; k < LIGHT_COUNT; k ++ ) {
			let Lv = traceParams.lightPos[ k ].xyz - P;
			let d2 = max( dot( Lv, Lv ), 1.0 );
			irrWrap += traceParams.lightCol[ k ].rgb * ( max( dot( N, Lv ) * inverseSqrt( d2 ) + 0.35, 0.0 ) / ( 1.35 * d2 ) );
		}
		let tintA = select( mix( s.albedo, vec3f( 0.9, 0.85, 0.75 ), 0.6 ), vec3f( 0.55, 0.8, 1.0 ), kind == BODY_ICEGIANT );
		col += tintA * ( pow( 1.0 - mu, 6.0 ) * 1.1 * ringSh ) * irrWrap * INV_PI;
	}
	return col;
}
`})}var Ya=3,Xa=new C,Za=new C,Qa=0xffffffff,$a=`
const STAR_SEGMENTS: u32 = 6u;
const STAR_SURF: f32 = 3.0; // mid-disc radiance of a lum 1 star: colour survives the tone curve there
const STAR_CORE: f32 = 7.0; // the extra at the very centre of the disc ( the bloom's source )

// a star's colour, richer than the blackbody's ( which is near white from 5000 K up ): the hot ones blue, the cool ones orange-red
fn trStarColor( T: f32 ) -> vec3f {
	let c = pow( blackbodyColor( T ), vec3f( 2.3 ) );
	return c / max( max( c.x, c.y ), max( c.z, 1e-6 ) );
}

fn trStarSurface( N: vec3f, mu: f32, cellPx: f32 ) -> vec3f {
	let sp = traceParams.star;
	let t = kerrParams.timeM;
	let a = t * 0.0035;
	let ca = cos( a );
	let sa = sin( a );
	let q = vec3f( N.x * ca - N.z * sa, N.y, N.x * sa + N.z * ca );
	// granulation: bright cell centres, dark lanes, slowly boiling; faded out where the cells shrink under a few pixels, and
	// foreshortened away at the limb
	let g = bodyVoronoi( q * 40.0 + vec3f( 0.0, t * 0.006, t * 0.004 ) );
	let gAmp = 0.32 * smoothstep( 1.2, 3.5, cellPx ) * smoothstep( 0.05, 0.4, mu );
	let gran = 1.0 - gAmp + gAmp * smoothstep( 0.02, 0.35, g.edge ) * ( 0.8 + 0.4 * g.id.x );
	// supergranulation and turbulence
	let n = perlin3( q * 3.2 + vec3f( t * 0.0021, - t * 0.0013, 0.0 ) ) + 0.5 * perlin3( q * 7.5 - vec3f( 0.0, t * 0.003, t * 0.002 ) );
	// spots: low and mid latitudes, more on cool stars; a dark umbra inside a penumbra, drifting slowly
	let sn = perlin3( q * 2.4 + vec3f( 17.0, 3.0, 5.0 + t * 0.0004 ) ) + 0.25 * perlin3( q * 9.0 );
	let band = 1.0 - smoothstep( 0.4, 0.72, abs( q.y ) );
	let pen = smoothstep( 0.42, 0.5, sn ) * band * mix( 1.0, 0.55, sp.w );
	let umb = smoothstep( 0.55, 0.62, sn ) * band * mix( 1.0, 0.55, sp.w );
	// limb darkening ( a strong power law: the edge falls to a few per cent ) and reddening: the edge shows cooler, higher layers
	let limb = 0.06 + 0.94 * pow( mu, 0.75 );
	let T = sp.z * ( 0.68 + 0.32 * sqrt( mu ) ) * ( 1.0 + 0.04 * n ) * ( 1.0 - 0.12 * pen - 0.25 * umb );
	let col = trStarColor( T );
	// the core: the disc's centre brightens past white for the bloom, its colour kept at the edge of the hot spot
	let core = STAR_CORE * pow( mu, 16.0 );
	let lit = pow( sp.y, 0.35 ) * limb * gran * ( 1.0 + 0.12 * n ) * ( 1.0 - 0.45 * pen ) * ( 1.0 - 0.8 * umb );
	return col * ( STAR_SURF * lit ) + mix( col, vec3f( 1.0 ), 0.3 ) * ( core * pow( sp.y, 0.35 ) * gran * ( 1.0 - 0.9 * umb ) );
}

// the corona's glow for a sight line passing the centre at impact parameter b, its closest point along u ( a unit vector from the
// centre ): a bright inner corona a few tenths of a radius thick, a wide faint halo, and streamers: rays that come and go with
// the angle around the star, turning slowly
fn trCorona( b: f32, u: vec3f ) -> vec3f {
	let sp = traceParams.star;
	let R = sp.x;
	let x = max( b, R ) / R;
	let col = trStarColor( sp.z * 1.05 );
	let t = kerrParams.timeM;
	let sv = perlin3( u * 3.0 + vec3f( 0.0, t * 0.0008, 0.0 ) ) + 0.5 * perlin3( u * 7.0 - vec3f( t * 0.0011, 0.0, 0.0 ) );
	let rays = pow( sat( 0.5 + 0.9 * sv ), 4.0 );
	let streamer = rays * 0.7 * exp( - ( x - 1.0 ) / 0.45 ) * smoothstep( 1.0, 1.08, x );
	return col * ( pow( sp.y, 0.8 ) * ( 2.2 * exp( - ( x - 1.0 ) / 0.1 ) + 0.55 * exp( - ( x - 1.0 ) / 0.5 ) + 0.1 * pow( 1.0 / x, 2.5 ) + streamer ) );
}

@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let size = textureDimensions( trColor );
	if ( gid.x >= size.x || gid.y >= size.y ) { return; }
	let px = vec2i( gid.xy );
	let uv = ( vec2f( gid.xy ) + 0.5 ) / vec2f( size );
	let nView = viewRay( uv );
	let C = frame.origin + frame.cameraPos;
	let nLoc = normalize( vec3f( dot( nView, traceParams.camRight.xyz ), dot( nView, traceParams.camUp.xyz ), dot( nView, traceParams.camBack.xyz ) ) );
	let P0 = kerrToKS( C );
	let gCam = kerrTetradEnergy( P0, traceParams.camE0, traceParams.camE1, traceParams.camE2, traceParams.camE3, nLoc );
	let dark = ! ( gCam > 0.0 && gCam < 1.0e4 );
	let pxAng = length( viewRay( uv + vec2f( 1.0 / f32( size.x ), 0.0 ) ) - nView );
	let Rs = traceParams.star.x;
	// the ray's direction as the camera's observer sees it ( aberration from the tetrad ), then a straight line
	let st = kerrInitPhotonTetrad( P0, traceParams.camE0, traceParams.camE1, traceParams.camE2, traceParams.camE3, nLoc );
	var dir = normalize( kerrFromKS( kerrRHS( st.P, st.p, 1.0 ).dP ) );
	var p = C;
	var acc = vec3f( 0.0 );
	var T = select( 1.0, 0.0, dark );
	var s = 0.0;
	var sDepth = - 1.0;
	var pickId = NO_BODY;
	var velBody = NO_BODY;
	var bent = NO_BODY;
	var endKind = HIT_NONE;
	var endId = NO_BODY;
	var endT = 0.0;
	var endP = vec3f( 0.0 );
	var endV = vec3f( 0.0 );
	var endB = 0.0;
	var starHit = false;
	var escaped = false;
	let hasBodies = traceParams.bodyCount > 0u;

	for ( var k = 0u; k < select( STAR_SEGMENTS, 0u, dark ); k ++ ) {
		// the segment: from p to well past every body
		let L = length( p ) + traceParams.bodyRMax + Rs + 4.0;
		let w1 = p + dir * L;
		// the star along it ( distance, or L + 1 for none )
		let bq = dot( p, dir );
		let cq = dot( p, p ) - Rs * Rs;
		let disc = bq * bq - cq;
		var tStar = L + 1.0;
		if ( disc > 0.0 && cq > 0.0 ) {
			let ts = - bq - sqrt( disc );
			if ( ts > 0.0 ) { tStar = ts; }
		}
		var hit: TrHit;
		hit.t = 2.0;
		hit.kind = HIT_NONE;
		hit.bendAngle = 0.0;
		hit.ringT = 2.0;
		hit.ringId = NO_BODY;
		if ( hasBodies ) {
			// the radial range the line covers: its closest approach to the centre ( inside the segment ) out to its farther end
			let xc = clamp( - bq, 0.0, L );
			let rLo = length( p + dir * xc );
			let rHi = max( length( p ), length( w1 ) );
			if ( rHi >= traceParams.bodyRMin && rLo <= traceParams.bodyRMax ) {
				hit = trBodies( p, w1, rLo, rHi, C, k == 0u, bent );
			}
		}
		// in distances along the line
		let tHit = select( L + 2.0, hit.t * L, hit.kind != HIT_NONE );
		let tRing = select( L + 2.0, hit.ringT * L, hit.ringId != NO_BODY );
		let tBend = select( L + 2.0, max( hit.bendT, 0.0 ) * L, hit.bendAngle > 0.0 );
		let tEnd = min( tHit, tStar );

		// the corona, for the part of the line up to whatever comes first ( it is centred on the closest approach )
		let tNext = min( tEnd, min( tRing, tBend ) );
		let x0 = - bq;
		let b = length( p + dir * x0 );
		let w = max( Rs, 0.5 * b );
		let cov = sat( 0.5 + ( min( tNext, L ) - x0 ) / ( 2.0 * w ) ) * sat( 0.5 + x0 / ( 2.0 * w ) );
		let cp = p + dir * x0;
		// in front of the disc only a little of it shows: the disc must not be fogged
		acc += T * trCorona( b, cp / max( length( cp ), 1e-6 ) ) * cov * select( 1.0, 0.2, tStar <= L );

		if ( tRing < tEnd && tRing <= tBend ) {
			// a planetary ring: a translucent layer, then the line goes on from just past it
			let P = p + dir * tRing;
			let rg = bodyRing( hit.ringId, P, - dir );
			acc += T * rg.a * rg.rgb;
			T *= 1.0 - rg.a;
			if ( rg.a > 0.3 && pickId == NO_BODY ) { pickId = hit.ringId; }
			if ( rg.a > 0.5 && sDepth < 0.0 ) { sDepth = s + tRing; velBody = hit.ringId; }
			s += tRing + 1e-3;
			p = P + dir * 1e-3;
			if ( T < 0.01 ) { break; }
			continue;
		}
		if ( hit.bendAngle > 0.0 && tBend < tEnd ) {
			// a wormhole's lens: the line turns at its closest approach ( or here, for a camera inside the sphere )
			let Pc = p + dir * tBend;
			dir = normalize( bodyRotate( dir, hit.bendAxis, hit.bendAngle ) );
			s += tBend;
			p = Pc;
			bent = hit.bendId;
			continue;
		}
		if ( hit.kind == HIT_SURFACE && tHit <= tStar ) {
			endKind = HIT_SURFACE;
			endId = hit.id;
			endT = T;
			endP = p + dir * tHit;
			endV = - dir;
			if ( pickId == NO_BODY ) { pickId = hit.id; }
			if ( sDepth < 0.0 ) { sDepth = s + tHit; velBody = hit.id; }
			T = 0.0;
			break;
		}
		if ( hit.kind == HIT_PORTAL && tHit <= tStar ) {
			endKind = HIT_PORTAL;
			endId = hit.id;
			endT = T;
			endP = hit.toC;
			endV = dir;
			endB = hit.b;
			pickId = hit.id;
			T = 0.0;
			break;
		}
		if ( tStar <= L ) {
			starHit = true;
			let P = p + dir * tStar;
			let N = P / Rs;
			let mu = sat( - dot( N, dir ) );
			let cellPx = ( Rs / 40.0 ) / max( ( s + tStar ) * pxAng, 1e-6 );
			acc += T * trStarSurface( N, mu, cellPx );
			if ( sDepth < 0.0 ) { sDepth = s + tStar; }
			T = 0.0;
			break;
		}
		escaped = true;
		break;
	}

	if ( endKind == HIT_SURFACE ) {
		acc += endT * bodyShade( endId, endP, normalize( endP - bodies[ 2u * endId ].xyz ), endV );
	} else if ( endKind == HIT_PORTAL ) {
		let dxPix = pxAng * length( bodies[ 2u * endId ].xyz - C ) / bodyThroat( endId );
		acc += endT * trPortalSky( endId, endV, endB, endP, gCam, dxPix );
	}
	if ( escaped ) { acc += T * trSky( dir, gCam, 0.0 ); }

	var depth = 0.0;
	var vel = vec2f( 0.0 );
	if ( sDepth >= 0.0 ) {
		let A = vec4f( frame.cameraPos + nView * sDepth, 1.0 );
		let clip = frame.viewProj * A;
		depth = select( 0.0, clamp( clip.z / clip.w, 0.0, 1.0 ), clip.w > 1e-4 );
		var Ap = A;
		if ( velBody != NO_BODY ) { Ap = vec4f( A.xyz - ( bodies[ 2u * velBody ].xyz - bodiesAux[ 4u * velBody ].xyz ), 1.0 ); }
		let cur = trProject( frame.viewProjNoJitter, A );
		let prev = trProject( frame.prevViewProjNoJitter, Ap );
		vel = cur.xy - prev.xy;
		if ( prev.z <= 1e-4 || cur.z <= 1e-4 ) { vel = vec2f( 8.0 ); }
	} else {
		let cur = trProject( frame.viewProjNoJitter, vec4f( nView, 0.0 ) );
		let prev = trProject( frame.prevViewProjNoJitter, vec4f( nView, 0.0 ) );
		vel = cur.xy - prev.xy;
		if ( prev.z <= 1e-4 ) { vel = vec2f( 8.0 ); }
	}

	if ( all( px == traceParams.cursor ) ) { trPick[ 0 ] = pickId; }
	textureStore( trColor, px, vec4f( max( acc, vec3f( 0.0 ) ) * traceParams.fade, 1.0 ) );
	textureStore( trDepth, px, vec4f( depth, 0.0, 0.0, 0.0 ) );
	textureStore( trVelocity, px, vec4f( vel, 0.0, 0.0 ) );
	textureStore( trHit, px, vec4u( pickId, 0u, 0u, 0u ) );
}
`,eo=class{constructor({starfield:e,blackbody:t,color:n,velocity:r,depth:i}){this.starfield=e,this.cameraTetrad=null,this.color=n,this.velocity=r,this.depth=i,this.depthStore=new N({label:`trace depth`,format:`r32float`,usage:[`sample`,`storage`]}),this.hitTexture=new N({label:`trace hits`,format:`r32uint`,usage:[`sample`,`storage`]}),this.params=new ot(`TraceParams`,{obsBeta:[`vec3f`,[0,0,0]],camE0:[`vec4f`,[1,0,0,0]],camE1:[`vec4f`,[0,1,0,0]],camE2:[`vec4f`,[0,0,1,0]],camE3:[`vec4f`,[0,0,0,1]],camRight:[`vec4f`,[1,0,0,0]],camUp:[`vec4f`,[0,1,0,0]],camBack:[`vec4f`,[0,0,1,0]],fade:[`f32`,1],maxSteps:[`u32`,600],quality:[`f32`,1],diskBrightness:[`f32`,9],bodyCount:[`u32`,0],bodyRMin:[`f32`,0],bodyRMax:[`f32`,0],cursor:[`vec2i`,[-1,-1]],rEscape:[`f32`,400],farStep:[`f32`,1.2],starMode:[`u32`,0],star:[`vec4f`,[0,0,0,0]],binMask:[`vec4u[16]`],lightPos:[`vec4f[16]`],lightCol:[`vec4f[16]`]}),this.bodyBuffer=new Cr({label:`trace bodies`,count:128,type:`vec4f`}),this.bodyAux=new Cr({label:`trace bodies aux`,count:256,type:`vec4f`}),this._auxData=new Float32Array(1024),this._centres=new Float32Array(256),this._wormSeeds=[],this._rotKey=``,this._hasCentres=!1,this.maxStepsRest=600,this.maxStepsMoving=300,this._lastView=null,this._stepsOwned=600;let a=this.bodyBuffer.write.bind(this.bodyBuffer);this.bodyBuffer.write=(e,t=0)=>{t===0&&this._onBodies(e),a(e,t)},this.pickBuffer=new Cr({label:`trace pick`,count:1,type:`u32`,data:new Uint32Array([Qa])}),this.pickReadback=new Ui({byteLength:4,label:`trace pick`}),this._pickWaiting=[],this._pickInflight=[],this.pickReadback.onData=e=>{let t=new Uint32Array(e)[0];for(let e of this._pickInflight)e(t===Qa?null:t);this._pickInflight=[]};let o=Ja({params:this.params,buffer:this.bodyBuffer,aux:this.bodyAux,blackbody:t}),s=`
const TAU0: f32 = ${Ya.toFixed(1)};
const BODY_BINS: u32 = 32u;
const HIT_NONE: u32 = 0u;
const HIT_SURFACE: u32 = 1u;
const HIT_PORTAL: u32 = 2u;

// uv (0..1, y down) and clip w of a homogeneous point; w <= 0 means behind the lens
fn trProject( m: mat4x4f, v: vec4f ) -> vec3f {
	let c = m * v;
	return vec3f( c.x / c.w * 0.5 + 0.5, 0.5 - c.y / c.w * 0.5, c.w );
}

// the sky seen with a total frequency factor gD: intensity gD^4 (clamped to 50), colour tinted by the
// blackbody ratio at 6500 K * gD so gD = 1 is neutral
fn trSky( dir: vec3f, gD: f32, lod: f32 ) -> vec3f {
	let boost = min( pow4( gD ), 50.0 );
	let tint = blackbodyColor( 6500.0 * gD ) / blackbodyColor( 6500.0 );
	return starsSample( dir, lod ) * ( boost * tint );
}

struct TrHit {
	t: f32, // step fraction of the nearest opaque hit or portal view, 2 = none
	id: u32,
	kind: u32,
	b: f32, // portal impact parameter
	toC: vec3f, // portal: unit vector from the closest approach to the centre
	bendAxis: vec3f, // unit axis of the strongest wormhole bend this step
	bendAngle: f32,
	bendId: u32, // the wormhole of that bend
	bendT: f32, // step fraction of its closest approach; below 0 ( behind a camera inside the sphere ) the step is not turned
	ringT: f32, // step fraction of the nearest planetary ring crossing, 2 = none
	ringId: u32,
};

// the straight step w0 -> w1 (world) against the bodies in the radial bins it spans. cam: the camera ( world ), first: this is the
// ray's first step ( w0 = cam ), bent: the wormhole that last bent this ray ( it does not bend it again )
fn trBodies( w0: vec3f, w1: vec3f, rLo: f32, rHi: f32, cam: vec3f, first: bool, bent: u32 ) -> TrHit {
	var hit: TrHit;
	hit.t = 2.0;
	hit.id = NO_BODY;
	hit.kind = HIT_NONE;
	hit.b = 0.0;
	hit.toC = vec3f( 0.0, 1.0, 0.0 );
	hit.bendAxis = vec3f( 0.0, 1.0, 0.0 );
	hit.bendAngle = 0.0;
	hit.bendId = NO_BODY;
	hit.bendT = - 1.0;
	hit.ringT = 2.0;
	hit.ringId = NO_BODY;
	let d = w1 - w0;
	let dd = max( dot( d, d ), 1e-12 );
	let dh = d * inverseSqrt( dd );
	let inv = 1.0 / dd;
	// the bins are even in log r ( World._bins ): a system's orbits grow geometrically
	let binLo = max( traceParams.bodyRMin, 1.0 );
	let invBin = f32( BODY_BINS ) / max( log( max( traceParams.bodyRMax, binLo * 1.001 ) / binLo ), 1e-3 );
	let b0 = u32( clamp( floor( log( max( rLo, binLo ) / binLo ) * invBin ), 0.0, f32( BODY_BINS - 1u ) ) );
	let b1 = u32( clamp( floor( log( max( rHi, binLo ) / binLo ) * invBin ), 0.0, f32( BODY_BINS - 1u ) ) );
	var mask = vec2u( 0u );
	for ( var b = b0; b <= b1; b ++ ) {
		let e = traceParams.binMask[ b >> 1u ];
		mask |= select( e.xy, e.zw, ( b & 1u ) == 1u );
	}

	for ( var word = 0u; word < 2u; word ++ ) {
		var m = select( mask.x, mask.y, word == 1u );
		while ( m != 0u ) {
			let i = word * 32u + firstTrailingBit( m );
			m &= m - 1u;
			let cr = bodies[ 2u * i ];
			let R = cr.w;
			// closest approach first: most candidates die here. A ringed body is bounded by its ring's outer radius
			let flags = u32( bodies[ 2u * i + 1u ].w + 0.5 );
			let ringed = ( flags & 1u ) != 0u;
			let Rb = select( R, R * bodyRingOuter( flags ), ringed );
			let tc = dot( cr.xyz - w0, d ) * inv;
			let oc = cr.xyz - ( w0 + d * clamp( tc, 0.0, 1.0 ) );
			if ( dot( oc, oc ) >= Rb * Rb ) { continue; }
			let kind = u32( bodies[ 2u * i + 1u ].x + 0.5 );
			if ( kind == BODY_WORMHOLE ) {
				// the closest approach of the whole line must fall inside this step: once per ray. A camera inside the sphere
				// also takes rays whose closest approach is behind it, on their first step ( then w0 is the camera )
				if ( tc >= 1.0 || i == bent ) { continue; }
				if ( tc < 0.0 && ! ( first && dot( oc, oc ) < R * R ) ) { continue; }
				let ocl = cr.xyz - ( w0 + d * tc );
				let b = length( ocl );
				if ( b >= R ) { continue; }
				let rho = bodyThroat( i );
				let toC = ocl / max( b, 1e-4 );
				if ( b < rho && tc >= 0.0 ) {
					if ( tc < hit.t ) {
						hit.t = tc;
						hit.id = i;
						hit.kind = HIT_PORTAL;
						hit.b = b;
						hit.toC = toC;
					}
				} else {
					// bent once toward the centre at the closest approach; the bend fades to nothing at the influence sphere
					// so the lens has no visible outline. No glow is added: the rim is the sky's own light
					var alpha = 0.7853982 * pow2( rho / max( b, rho ) ) * ( 1.0 - smoothstep( 0.0, 1.0, ( b - rho ) / ( R - rho ) ) );
					if ( dot( cam - cr.xyz, cam - cr.xyz ) < R * R ) {
						// only the bend still ahead: the Ellis bend builds up symmetrically about the closest approach
						let xs = dot( w0 + d * tc - cam, dh );
						alpha *= 0.5 + 0.5 * xs * inverseSqrt( xs * xs + b * b + 1e-6 );
					}
					if ( alpha > hit.bendAngle ) {
						hit.bendAngle = alpha;
						hit.bendAxis = normalize( cross( dh, toC ) );
						hit.bendId = i;
						hit.bendT = tc;
					}
				}
			} else {
				if ( ringed ) {
					// the ring: the equatorial plane ( the spin axis of bodyShade ) crossed inside the annulus
					let ax = bodyAxis( u32( bodies[ 2u * i + 1u ].y + 0.5 ) );
					let dn = dot( d, ax );
					if ( abs( dn ) > 1e-9 ) {
						let tr = dot( cr.xyz - w0, ax ) / dn;
						if ( tr >= 0.0 && tr <= 1.0 && tr < hit.ringT ) {
							let rr = length( w0 + d * tr - cr.xyz ) / R;
							if ( rr > bodyRingInner( flags ) && rr < bodyRingOuter( flags ) ) {
								hit.ringT = tr;
								hit.ringId = i;
							}
						}
					}
				}
				let o = w0 - cr.xyz;
				let bq = dot( o, d );
				let cq = dot( o, o ) - R * R;
				if ( cq < 0.0 ) { continue; } // the step starts inside: the camera is in the body
				let disc = bq * bq - dd * cq;
				if ( disc < 0.0 ) { continue; }
				let t = ( - bq - sqrt( disc ) ) / dd;
				if ( t < 0.0 || t > 1.0 || t >= hit.t ) { continue; }
				hit.t = t;
				hit.id = i;
				hit.kind = HIT_SURFACE;
			}
		}
	}

	return hit;
}

// What a ray with impact parameter b < rho0 sees through wormhole i: the destination's sky, deflected by the
// Ellis lens. Rays through the middle go straight on; toward the throat edge the deflection diverges (the rays
// wind round the throat), so the whole destination sky crowds into a thin rim: the Einstein-ring-like edge is
// that sky's own light. The destination is another galaxy: its seed rotation ( bodiesAux, relative to the
// current sky ), a slightly brighter and hue-tinted overall light so the lens reads from far away.
// dxPix: impact parameter change per pixel over rho0, it sets the sky mip where the sky is compressed.
fn trPortalSky( i: u32, dh: vec3f, b: f32, toC: vec3f, gD: f32, dxPix: f32 ) -> vec3f {
	let pr = bodies[ 2u * i + 1u ];
	let rho = bodyThroat( i );
	let x = clamp( b / rho, 0.0, 0.9995 );
	let alpha = 0.9 * ( inverseSqrt( 1.0 - x * x ) - 1.0 );
	let slope = 0.9 * x * pow( 1.0 - x * x, - 1.5 );
	var axis = cross( dh, toC );
	if ( dot( axis, axis ) < 1e-8 ) { axis = cross( dh, vec3f( 0.0, 1.0, 0.1 ) ); }
	let bent = bodyRotate( dh, normalize( axis ), alpha );
	let dir = vec3f( dot( bodiesAux[ 4u * i + 1u ].xyz, bent ), dot( bodiesAux[ 4u * i + 2u ].xyz, bent ), dot( bodiesAux[ 4u * i + 3u ].xyz, bent ) );
	// angular sweep per pixel over one texel of the sky cube ( 2048 per face, 7.9e-4 rad )
	let lod = clamp( log2( max( slope * dxPix / 7.9e-4, 1.0 ) ), 0.0, 5.0 );
	let hc = bodyHueColor( pr.z );
	let hn = hc / max( max( hc.x, hc.y ), max( hc.z, 1e-3 ) );
	let tint = mix( vec3f( 1.0 ), hn, 0.3 );
	// a faint wash of the destination's diffuse light ( its Milky Way, mip 5 ) on top of the sharp stars
	var col = trSky( dir, gD, lod ) * 2.5 + trSky( dir, gD, 5.0 ) * 12.0 + vec3f( 0.01, 0.012, 0.016 ) * min( pow4( gD ), 50.0 );
	if ( ( u32( pr.w + 0.5 ) & BODY_FLAG_HOME_PORTAL ) != 0u ) {
		// the portal home: the destination is the black hole system, so its light leans toward the accretion disk's colour
		// ( the warm body of the disk, about 0.4 of its outer radius, not its blue-white inner edge ) in place of the hue tint:
		// a warm wash over the whole view and the disk's own light crowding into the Einstein-ring-like edge
		let dc = blackbodyColor( kerrDiskTemperature( 0.4 * kerrParams.rDiskOut ) );
		let dn = dc / max( max( dc.x, dc.y ), max( dc.z, 1e-6 ) );
		let dw = pow( dn, vec3f( 1.8 ) ); // a little richer than the blackbody, as the disk reads on screen
		col = col * dw + dw * ( 0.008 + 0.12 * smoothstep( 0.7, 1.0, x ) ) * min( pow4( gD ), 50.0 );
	} else {
		col *= tint;
	}
	return col;
}

`,c=`
@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let size = textureDimensions( trColor );
	if ( gid.x >= size.x || gid.y >= size.y ) { return; }
	let px = vec2i( gid.xy );
	let uv = ( vec2f( gid.xy ) + 0.5 ) / vec2f( size );
	let nView = viewRay( uv );
	let C = frame.origin + frame.cameraPos; // absolute world position ( frame positions are relative to frame.origin )
	let nLoc = normalize( vec3f( dot( nView, traceParams.camRight.xyz ), dot( nView, traceParams.camUp.xyz ), dot( nView, traceParams.camBack.xyz ) ) );
	let P0 = kerrToKS( C );
	let gCam = kerrTetradEnergy( P0, traceParams.camE0, traceParams.camE1, traceParams.camE2, traceParams.camE3, nLoc );
	// negative energy at infinity (inside the ergosphere): the ray cannot come from the sky
	let dark = ! ( gCam > 0.0 && gCam < 1.0e4 );
	let timeM = kerrParams.timeM;
	let rHorizon = kerrParams.rHorizon;
	let rIsco = kerrParams.rIsco;
	let rCapture = 1.01 * rHorizon;
	let hasBodies = traceParams.bodyCount > 0u;
	// pixel footprint: angle per pixel, for the band limit of the disk noise and the wormhole sky mip
	let pxAng = length( viewRay( uv + vec2f( 1.0 / f32( size.x ), 0.0 ) ) - nView );

	var st = kerrInitPhotonTetrad( P0, traceParams.camE0, traceParams.camE1, traceParams.camE2, traceParams.camE3, nLoc );
	var rPrev = kerrR( P0 );
	var acc = vec3f( 0.0 );
	var T = 1.0;
	var s = 0.0; // coordinate path length so far
	var sDepth = - 1.0;
	var pickId = NO_BODY;
	var velBody = NO_BODY; // the body that set the depth ( its own motion goes into the velocity )
	var escaped = false;
	var bent = NO_BODY; // the wormhole that last bent this ray
	var endKind = HIT_NONE; // the surface or portal that ended the ray, shaded after the loop
	var endId = NO_BODY;
	var endT = 0.0; // the transmittance in front of it
	var endP = vec3f( 0.0 ); // surface: the hit point; portal: toC
	var endV = vec3f( 0.0 ); // surface: towards the viewer; portal: the ray direction
	var endB = 0.0; // portal: the impact parameter
	var goingOut = false; // the last step moved outward

	for ( var i = 0u; i < select( traceParams.maxSteps, 0u, dark ); i ++ ) {
		// far from the hole the field is weak and the step may grow: the shadow and the photon ring ( r < 12 ) keep the
		// original step, the far sky gets up to 2.2x
		// ... and outbound far out ( the outer planets, the wormholes: thousands of M ) the field is so weak that a step of half r
		// still bends the ray by under a hundredth of a radian: the sky past the planets costs a dozen steps, not a hundred
		let h = kerrStepSize( st.P, traceParams.quality ) * ( 1.0 + traceParams.farStep * smoothstep( 12.0, 30.0, rPrev ) ) * select( 1.0, 1.0 + 2.0 * smoothstep( 80.0, 400.0, rPrev ), goingOut );
		var nx = kerrStepRK4( st.P, st.p, 1.0, h );
		var r1 = kerrR( nx.P );
		let seg = length( nx.P - st.P );
		var stop = false;

		var hit: TrHit;
		hit.t = 2.0;
		hit.kind = HIT_NONE;
		hit.bendAngle = 0.0;
		hit.ringT = 2.0;
		hit.ringId = NO_BODY;
		let w0 = kerrFromKS( st.P );
		let w1 = kerrFromKS( nx.P );
		if ( hasBodies && max( rPrev, r1 ) >= traceParams.bodyRMin && min( rPrev, r1 ) <= traceParams.bodyRMax ) {
			hit = trBodies( w0, w1, min( rPrev, r1 ), max( rPrev, r1 ), C, i == 0u, bent );
		}

		// the disk plane Z = 0, unless an opaque body is in front of the crossing
		if ( ( st.P.z > 0.0 ) != ( nx.P.z > 0.0 ) ) {
			var td = st.P.z / ( st.P.z - nx.P.z );
			var Pc = mix( st.P, nx.P, td );
			// the ray curves inside a step, so the chord crossing moves with the step phase: at grazing views that showed as
			// contour lines in the disk, and as stair steps along streak edges. Where the crossing matters, intersect the plane
			// with the cubic Hermite curve through the end points and their tangents instead ( two extra derivative
			// evaluations, only at disk crossings )
			let rcl = kerrR( Pc );
			if ( rcl > 0.9 * rHorizon && rcl < 1.05 * kerrParams.rDiskOut ) {
				let m0 = kerrRHS( st.P, st.p, 1.0 ).dP * h;
				let m1 = kerrRHS( nx.P, nx.p, 1.0 ).dP * h;
				for ( var k = 0; k < 3; k ++ ) {
					let t2 = td * td;
					let z = st.P.z * ( 2.0 * t2 * td - 3.0 * t2 + 1.0 ) + m0.z * ( t2 * td - 2.0 * t2 + td ) + nx.P.z * ( 3.0 * t2 - 2.0 * t2 * td ) + m1.z * ( t2 * td - t2 );
					let dz = st.P.z * ( 6.0 * t2 - 6.0 * td ) + m0.z * ( 3.0 * t2 - 4.0 * td + 1.0 ) + nx.P.z * ( 6.0 * td - 6.0 * t2 ) + m1.z * ( 3.0 * t2 - 2.0 * td );
					if ( abs( dz ) > 1e-5 ) { td = clamp( td - z / dz, 0.0, 1.0 ); }
				}
				let t2 = td * td;
				Pc = st.P * ( 2.0 * t2 * td - 3.0 * t2 + 1.0 ) + m0 * ( t2 * td - 2.0 * t2 + td ) + nx.P * ( 3.0 * t2 - 2.0 * t2 * td ) + m1 * ( t2 * td - t2 );
			}
			let rc = kerrR( Pc );
			if ( td < hit.t && rc > rHorizon && rc < kerrParams.rDiskOut ) {
				let pc = mix( st.p, nx.p, td );
				// inside the ISCO there is only a faint plunging glow, so the photon ring and the shadow edge stay crisp.
				// No circular orbit exists there: the glow is shifted as if it moved on the ISCO orbit (the crossing
				// point scaled out along the plane to r = rIsco; in the plane r^2 + a^2 = X^2 + Y^2)
				let plunge = rc < rIsco;
				let a2 = kerrParams.spin * kerrParams.spin;
				let Po = select( Pc, Pc * sqrt( ( rIsco * rIsco + a2 ) / ( rc * rc + a2 ) ), plunge );
				let g = gCam * kerrDiskRedshift( Po, pc, 1.0 );
				let rEm = select( rc, 1.12 * rIsco, plunge );
				// footprint of the pixel on the disk in ln r: path length so far times the pixel angle, stretched at grazing incidence
				let dz = abs( ( nx.P.z - st.P.z ) / max( seg, 1e-6 ) );
				let fpl = min( pxAng * ( s + seg * td ) / ( max( dz, 0.3 ) * rc ), 0.6 );
				let dens = select( diskDensityAA( rc, atan2( Pc.y, Pc.x ), timeM, fpl ), 0.05 * smoothstep( rHorizon, rIsco, rc ), plunge );
				let flux = kerrDiskFlux( rEm ) * select( 1.0, 0.5, plunge );
				let emission = blackbodyColor( g * kerrDiskTemperature( rEm ) ) * ( traceParams.diskBrightness * flux * pow4( g ) );
				let opacity = 1.0 - exp( - dens * TAU0 );
				acc += T * opacity * emission;
				T *= 1.0 - opacity;
				if ( sDepth < 0.0 && opacity > 0.5 ) { sDepth = s + seg * td; }
				if ( T < 0.01 ) { stop = true; }
			}
		}

		// a planetary ring in front of the surface hit ( or alone ): a translucent layer
		if ( hit.ringId != NO_BODY && hit.ringT < hit.t ) {
			let rg = bodyRing( hit.ringId, mix( w0, w1, hit.ringT ), normalize( w0 - w1 ) );
			acc += T * rg.a * rg.rgb;
			T *= 1.0 - rg.a;
			if ( rg.a > 0.3 && pickId == NO_BODY ) { pickId = hit.ringId; }
			if ( rg.a > 0.5 && ( sDepth < 0.0 || ( s + seg * hit.ringT ) < sDepth ) ) { sDepth = s + seg * hit.ringT; velBody = hit.ringId; }
			if ( T < 0.01 ) { stop = true; }
		}

		// a surface or a portal ends the ray: it is shaded after the loop, so the march itself stays lean ( the kernel is register
		// bound, and the shading's registers would otherwise count inside the loop too )
		if ( hit.kind == HIT_SURFACE ) {
			endKind = HIT_SURFACE;
			endId = hit.id;
			endT = T;
			endP = mix( w0, w1, hit.t );
			endV = normalize( w0 - w1 );
			T = 0.0;
			if ( pickId == NO_BODY ) { pickId = hit.id; }
			if ( sDepth < 0.0 || ( s + seg * hit.t ) < sDepth ) { sDepth = s + seg * hit.t; velBody = hit.id; }
			break;
		} else if ( hit.kind == HIT_PORTAL ) {
			endKind = HIT_PORTAL;
			endId = hit.id;
			endT = T;
			endP = hit.toC;
			endV = normalize( w1 - w0 );
			endB = hit.b;
			T = 0.0;
			pickId = hit.id;
			break;
		} else if ( hit.bendAngle > 0.0 ) {
			nx.p = bodyRotate( nx.p, kerrToKS( hit.bendAxis ), hit.bendAngle );
			if ( hit.bendT >= 0.0 ) {
				// the ray turned at the closest approach, not at the step's end
				let Pc = mix( w0, w1, hit.bendT );
				nx.P = kerrToKS( Pc + bodyRotate( w1 - Pc, hit.bendAxis, hit.bendAngle ) );
				r1 = kerrR( nx.P );
			}
			bent = hit.bendId;
		}

		let outward = r1 > rPrev;
		goingOut = outward;
		s += seg;
		rPrev = r1;
		st = nx;
		if ( stop || r1 < rCapture ) { break; }
		if ( outward && r1 > traceParams.rEscape ) {
			escaped = true;
			break;
		}
	}

	if ( endKind == HIT_SURFACE ) {
		acc += endT * bodyShade( endId, endP, normalize( endP - bodies[ 2u * endId ].xyz ), endV );
	} else if ( endKind == HIT_PORTAL ) {
		let dxPix = pxAng * length( bodies[ 2u * endId ].xyz - C ) / bodyThroat( endId );
		acc += endT * trPortalSky( endId, endV, endB, endP, gCam, dxPix );
	}

	if ( escaped ) {
		var dir = kerrFromKS( normalize( kerrRHS( st.P, st.p, 1.0 ).dP ) );
		// the ray left the loop at rEscape, not at infinity: the rest of the weak-field bend, ( 2 M / b ) ( 1 - x / r ) toward
		// the hole, is added here ( b the impact parameter, x the distance along the ray past the closest approach )
		let Pw = kerrFromKS( st.P );
		let xAlong = dot( Pw, dir );
		let perp = Pw - dir * xAlong;
		let bImp = max( length( perp ), 1e-3 );
		dir = normalize( dir - ( perp / bImp ) * ( 2.0 / bImp ) * max( 1.0 - xAlong / length( Pw ), 0.0 ) );
		acc += T * trSky( dir, gCam, 0.0 );
	}

	// depth and velocity: the apparent position along the pixel ray, or the sky's rotation only
	var depth = 0.0;
	var vel = vec2f( 0.0 );
	if ( sDepth >= 0.0 ) {
		// relative to the render origin, as the frame matrices take it: exact however far the camera is from the hole
		let A = vec4f( frame.cameraPos + nView * sDepth, 1.0 );
		let clip = frame.viewProj * A;
		depth = select( 0.0, clamp( clip.z / clip.w, 0.0, 1.0 ), clip.w > 1e-4 );
		// a body carries its surface point along: the same apparent point one frame ago sat one body step back
		var Ap = A;
		if ( velBody != NO_BODY ) { Ap = vec4f( A.xyz - ( bodies[ 2u * velBody ].xyz - bodiesAux[ 4u * velBody ].xyz ), 1.0 ); }
		let cur = trProject( frame.viewProjNoJitter, A );
		let prev = trProject( frame.prevViewProjNoJitter, Ap );
		vel = cur.xy - prev.xy;
		if ( prev.z <= 1e-4 || cur.z <= 1e-4 ) { vel = vec2f( 8.0 ); }
	} else {
		let cur = trProject( frame.viewProjNoJitter, vec4f( nView, 0.0 ) );
		let prev = trProject( frame.prevViewProjNoJitter, vec4f( nView, 0.0 ) );
		// behind last frame's camera (a turn of more than 90 degrees in one frame): no history
		vel = cur.xy - prev.xy;
		if ( prev.z <= 1e-4 ) { vel = vec2f( 8.0 ); }
	}

	if ( all( px == traceParams.cursor ) ) { trPick[ 0 ] = pickId; }
	textureStore( trColor, px, vec4f( max( acc, vec3f( 0.0 ) ) * traceParams.fade, 1.0 ) );
	textureStore( trDepth, px, vec4f( depth, 0.0, 0.0, 0.0 ) );
	textureStore( trVelocity, px, vec4f( vel, 0.0, 0.0 ) );
	textureStore( trHit, px, vec4u( pickId, 0u, 0u, 0u ) );
}
`,l=$a,u=(n,r)=>({label:n,modules:[j,Ea,e.module,t.module,Ka,o],bindings:{trColor:{storageTexture:()=>this.color},trDepth:{storageTexture:()=>this.depthStore},trHit:{storageTexture:()=>this.hitTexture},trVelocity:{storageTexture:()=>this.velocity},trPick:{storage:this.pickBuffer,access:`read_write`}},workgroupSize:[8,8,1],code:s+r});this._mains={hole:c,star:l},this._kernelOpts=u,this._capture=null,this.kernel=new gi(u(`trace`,c)),this.starKernel=new gi(u(`trace star`,l)),this.depthCopy=new Gi({label:`trace depth copy`,colorFormats:[],depthFormat:`depth32float`,depthCompare:`always`,depthWrite:!0,bindings:{trDepthSrc:{texture:()=>this.depthStore}},code:`
struct DepthOut { @builtin( frag_depth ) depth: f32 };
@fragment fn fs( in: FSIn ) -> DepthOut {
	var o: DepthOut;
	o.depth = textureLoad( trDepthSrc, vec2i( in.pos.xy ), 0 ).r;
	return o;
}
`})}setCursor(e,t){this.params.set(`cursor`,[Math.floor(e),Math.floor(t)])}pick(){return new Promise(e=>this._pickWaiting.push(e))}setCameraTetrad(e){this.cameraTetrad=e}_uploadTetrad(){let e=this.cameraTetrad;if(!e){let t=Jn.fields.cameraPos.value,n=Jn.fields.origin.value;e=Ua(Ji([t.x+n.x,t.y+n.y,t.z+n.z]));let r=this.params.fields.obsBeta.value,i=Array.isArray(r)||ArrayBuffer.isView(r)?[r[0],r[1],r[2]]:[r.x,r.y,r.z];e=Wa(e,i)}let t=this.params;t.set(`camE0`,e.e0),t.set(`camE1`,e.e1),t.set(`camE2`,e.e2),t.set(`camE3`,e.e3),t.set(`camRight`,[...e.basis[0],0]),t.set(`camUp`,[...e.basis[1],0]),t.set(`camBack`,[...e.basis[2],0])}_onBodies(e){let t=this._auxData,n=this._centres;this._wormSeeds.length=0;for(let r=0;r<64;r++){let i=r*8,a=e[i]||0,o=e[i+1]||0,s=e[i+2]||0;t[r*16]=this._hasCentres?n[r*4]:a,t[r*16+1]=this._hasCentres?n[r*4+1]:o,t[r*16+2]=this._hasCentres?n[r*4+2]:s,n[r*4]=a,n[r*4+1]=o,n[r*4+2]=s,Math.round(e[i+4])===I.WORMHOLE&&e[i+3]>0&&this._wormSeeds.push([r,Math.round(e[i+5])])}this._hasCentres=!0,this._rotKey=``,this.bodyAux.write(t)}_uploadWormholeRotations(){let e=this.starfield.view&&this.starfield.view.fields,t=e?[e.row0.value,e.row1.value,e.row2.value].map(e=>[e.x??e[0],e.y??e[1],e.z??e[2]]):[[1,0,0],[0,1,0],[0,0,1]],n=t.flat().join(`,`)+`|`+this._wormSeeds.join(`,`);if(n===this._rotKey&&this._rotWritten)return;this._rotKey=n,this._rotWritten=!0;let r=this._auxData;for(let[e,n]of this._wormSeeds){let i=Bi(n);for(let n=0;n<3;n++)for(let a=0;a<3;a++){let o=0;for(let e=0;e<3;e++)o+=t[e][n]*i[e][a];r[e*16+4*(n+1)+a]=o}}this.bodyAux.write(r)}capture(e,t,n,r){let i=this._ensureCapture(e);i.params.set(`face`,t),i.params.set(`size`,r),i.params.set(`skyLod`,Math.max(0,Math.log2(this.starfield.size/r))),i.params.set(`maxSteps`,this.maxStepsMoving),(this.params.fields.starMode.value?i.star:i.hole).dispatch([Math.ceil(r/8),Math.ceil(r/8),n])}_ensureCapture(e){if(this._capture&&this._capture.target===e)return this._capture;let t=new ot(`EnvCapture`,{face:[`u32`,0],size:[`u32`,64],skyLod:[`f32`,0],maxSteps:[`u32`,this.maxStepsMoving]}),n=new A({name:`env capture`,uniforms:t,code:`
// cube face texel ( uv 0..1, y down ) -> world direction, WebGPU cube conventions ( EnvProbe's envCubeDir )
fn envRay( face: u32, uv: vec2f ) -> vec3f {
	let u = uv.x * 2.0 - 1.0;
	let v = uv.y * 2.0 - 1.0;
	var d: vec3f;
	switch ( face ) {
		case 0u: { d = vec3f( 1.0, - v, - u ); }
		case 1u: { d = vec3f( - 1.0, - v, u ); }
		case 2u: { d = vec3f( u, 1.0, v ); }
		case 3u: { d = vec3f( u, - 1.0, - v ); }
		case 4u: { d = vec3f( u, - v, 1.0 ); }
		default: { d = vec3f( - u, - v, - 1.0 ); }
	}
	return normalize( d );
}
`}),r=(t,r)=>{let i=r.indexOf(`	var depth = 0.0;`);if(i<0)throw Error(`Trace.capture: main changed shape`);let a=r.slice(0,i).replace(`let size = textureDimensions( trColor );`,`let size = vec2u( envCapture.size, envCapture.size );
	let envFace = envCapture.face + gid.z;`).replace(/viewRay\( /g,`envRay( envFace, `).replace(/trSky\( dir, gCam, 0\.0 \)/g,`trSky( dir, gCam, envCapture.skyLod )`).replace(/traceParams\.maxSteps/g,`min( traceParams.maxSteps, envCapture.maxSteps )`)+`
	let outC = max( acc, vec3f( 0.0 ) ) * traceParams.fade;
	textureStore( envOut, px, envFace, vec4f( select( vec3f( 0.0 ), min( outC, vec3f( 60000.0 ) ), outC == outC ), 1.0 ) );
}
`,o=this._kernelOpts(t,a);return o.modules=[...o.modules,n],o.bindings={envOut:{storageTexture:e,access:`write`,view:{dimension:`2d-array`,baseMipLevel:0,mipLevelCount:1}}},new gi(o)};return this._capture={target:e,params:t,hole:r(`trace env face`,this._mains.hole),star:r(`trace env face star`,this._mains.star)},this._capture}render(e,t){this.depthStore.resize(e,t),this.hitTexture.resize(e,t),this._uploadTetrad(),this._uploadWormholeRotations();let n=this.params,r=n.fields,i=Math.max(Ca.fields.rDiskOut.value+4,r.bodyCount.value>0?r.bodyRMax.value+2:0,30);n.set(`rEscape`,i);let a=Jn.fields.origin.value,o=Xa.copy(Jn.fields.viewProjNoJitter.value).multiply(Za.makeTranslation(-a.x,-a.y,-a.z)).elements,s=!this._lastView;if(!this._lastView)this._lastView=new Float32Array(16);else for(let e=0;e<16;e++)Math.abs(o[e]-this._lastView[e])>1e-4*(1+Math.abs(o[e]))&&(s=!0);this._lastView.set(o),this._stillFrames=s?0:(this._stillFrames||0)+1,r.maxSteps.value===this._stepsOwned&&(this._stepsOwned=this._stillFrames>8?this.maxStepsRest:this.maxStepsMoving,n.set(`maxSteps`,this._stepsOwned));let c=r.starMode.value?this.starKernel:this.kernel;c.dispatch(c.groups(e,t)),this.depthCopy.render({colorViews:[],depthView:this.depth.view({dimension:`2d`,mipLevelCount:1})}),this._pickWaiting.length&&!this._pickInflight.length&&this.pickReadback.request(this.pickBuffer)&&(this._pickInflight=this._pickWaiting,this._pickWaiting=[])}},to=32,no=e=>{let t=String(e);return t.includes(`.`)||t.includes(`e`)?t:t+`.0`},ro=`
fn envCubeDir( face: u32, x: u32, y: u32, size: u32 ) -> vec3f {
	let u = ( f32( x ) + 0.5 ) / f32( size ) * 2.0 - 1.0;
	let v = ( f32( y ) + 0.5 ) / f32( size ) * 2.0 - 1.0;
	var d: vec3f;
	switch ( face ) {
		case 0u: { d = vec3f( 1.0, -v, -u ); }
		case 1u: { d = vec3f( -1.0, -v, u ); }
		case 2u: { d = vec3f( u, 1.0, v ); }
		case 3u: { d = vec3f( u, -1.0, -v ); }
		case 4u: { d = vec3f( u, -v, 1.0 ); }
		default: { d = vec3f( -u, -v, -1.0 ); }
	}
	return normalize( d );
}
`,io=new ot(`EnvProbeParams`,{weight:[`f32`,0],levels:[`f32`,5]},{label:`env probe`}),ao=null,oo=null,so=null,co=()=>oo||=new N({label:`env probe blank`,width:4,height:4,dimension:`cube`,format:`rgba16float`,usage:[`sample`]}),lo=()=>so||=new Cr({label:`env probe blank SH`,count:9,type:`vec4f`}),uo=new A({name:`env probe`,deps:[j],uniforms:io,uniformName:`envProbe`,bindings:{envProbeCube:{texture:()=>ao?ao.texture:co(),viewDimension:`cube`},envProbeSH:{storage:()=>ao?ao.shBuffer:lo(),access:`read`,type:`vec4f`}},code:`
fn envProbeRadiance( R: vec3f, roughness: f32 ) -> vec3f {
	return textureSampleLevel( envProbeCube, smpLinearClamp, R, sat( roughness ) * envProbe.levels ).rgb;
}
fn envProbeIrradiance( N: vec3f ) -> vec3f {
	let d = N;
	let e = envProbeSH[ 0 ].rgb * 0.282095
		+ envProbeSH[ 1 ].rgb * 0.488603 * d.y + envProbeSH[ 2 ].rgb * 0.488603 * d.z + envProbeSH[ 3 ].rgb * 0.488603 * d.x
		+ envProbeSH[ 4 ].rgb * 1.092548 * d.x * d.y + envProbeSH[ 5 ].rgb * 1.092548 * d.y * d.z
		+ envProbeSH[ 6 ].rgb * 0.315392 * ( 3.0 * d.z * d.z - 1.0 ) + envProbeSH[ 7 ].rgb * 1.092548 * d.x * d.z
		+ envProbeSH[ 8 ].rgb * 0.546274 * ( d.x * d.x - d.y * d.y );
	return max( e, vec3f( 0.0 ) );
}
`}),fo=class{constructor({trace:e,size:t=128,facesPerStep:n=2,interval:r=.5}){this.trace=e,this.size=t,this.facesPerStep=n,this.interval=r,this.timer=0,this.step=-1,this.primed=!1,this.enabled=!0,this.refreshes=0,this.source=new N({label:`envProbeSource`,width:t,height:t,dimension:`cube`,format:`rgba16float`,mips:!0,usage:[`sample`,`storage`,`copySrc`]});let i=e=>new N({label:e,width:t,height:t,dimension:`cube`,format:`rgba16float`,mips:6,usage:[`sample`,`storage`]});this.targets=[i(`envProbeA`),i(`envProbeB`)],this.front=0,this.sh=[new Cr({label:`envProbeSH_A`,count:9,type:`vec4f`}),new Cr({label:`envProbeSH_B`,count:9,type:`vec4f`})],this._build(),this.mips=new po(this.source,`envProbeSource`),this.steps=this._buildSteps()}get texture(){return this.targets[this.front]}get shBuffer(){return this.sh[this.front]}install(){ao=this,io.set(`weight`,0),this.primed=!1}uninstall(){ao===this&&(ao=null),io.set(`weight`,0)}_build(){let e=this.size;this.filterKernels=[[],[]];for(let t=0;t<2;t++)for(let n=0;n<6;n++){let r=n/5,i=Math.max(1,e>>n);this.filterKernels[t].push(new gi({label:`Env probe GGX `+n,modules:[j],bindings:{srcCube:{texture:this.source,viewDimension:`cube`},outCube:{storageTexture:this.targets[t],access:`write`,view:{dimension:`2d-array`,baseMipLevel:n,mipLevelCount:1}}},workgroupSize:[8,8,1],code:`${ro}
fn hammersley( i: u32, n: u32 ) -> vec2f {
	var b = i;
	b = ( b << 16u ) | ( b >> 16u );
	b = ( ( b & 0x55555555u ) << 1u ) | ( ( b & 0xAAAAAAAAu ) >> 1u );
	b = ( ( b & 0x33333333u ) << 2u ) | ( ( b & 0xCCCCCCCCu ) >> 2u );
	b = ( ( b & 0x0F0F0F0Fu ) << 4u ) | ( ( b & 0xF0F0F0F0u ) >> 4u );
	b = ( ( b & 0x00FF00FFu ) << 8u ) | ( ( b & 0xFF00FF00u ) >> 8u );
	return vec2f( f32( i ) / f32( n ), f32( b ) * 2.3283064365386963e-10 );
}
@compute @workgroup_size( WG_X, WG_Y, WG_Z ) fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	if ( gid.x >= ${i}u || gid.y >= ${i}u ) { return; }
	let N = envCubeDir( gid.z, gid.x, gid.y, ${i}u );
${n===0?`
	textureStore( outCube, gid.xy, gid.z, vec4f( textureSampleLevel( srcCube, smpLinearClamp, N, 0.0 ).rgb, 1.0 ) );
}`:`
	// filtered importance sampling ( Karis 2013 / GPU Gems 3 ch. 20 ), N = V = R
	let alpha = ${no(r*r)};
	let a2 = alpha * alpha;
	let tb = basis( N );
	const COUNT = 96u;
	let saTexel = ${no(4*Math.PI/(6*e*e))};
	var sum = vec3f( 0.0 );
	var wsum = 0.0;
	for ( var i = 0u; i < COUNT; i++ ) {
		let xi = hammersley( i, COUNT );
		let phi = TWO_PI * xi.x;
		let cosT = sqrt( ( 1.0 - xi.y ) / ( 1.0 + ( a2 - 1.0 ) * xi.y ) );
		let sinT = sqrt( 1.0 - cosT * cosT );
		let H = tb * vec3f( sinT * cos( phi ), sinT * sin( phi ), cosT );
		let L = 2.0 * dot( N, H ) * H - N;
		let NdotL = dot( N, L );
		if ( NdotL > 0.0 ) {
			let NdotH = cosT;
			let d = NdotH * NdotH * ( a2 - 1.0 ) + 1.0;
			let D = a2 / ( PI * d * d );
			let pdf = D * 0.25; // D * NdotH / ( 4 VdotH ), N = V
			let saSample = 1.0 / ( f32( COUNT ) * pdf + 1e-4 );
			let lod = clamp( 0.5 * log2( saSample / saTexel ) + 1.0, 0.0, ${no(Math.log2(e))} );
			sum += textureSampleLevel( srcCube, smpLinearClamp, L, lod ).rgb * NdotL;
			wsum += NdotL;
		}
	}
	textureStore( outCube, gid.xy, gid.z, vec4f( sum / max( wsum, 1e-4 ), 1.0 ) );
}`}`}))}let t=Math.min(to,e),n=Math.max(0,Math.log2(e/t));this.shKernels=[0,1].map(e=>new gi({label:`Env probe SH`,modules:[j],bindings:{srcCube:{texture:this.source,viewDimension:`2d-array`},shOut:{storage:this.sh[e],access:`read_write`}},workgroupSize:[128,1,1],code:`${ro}
var<workgroup> acc: array<array<vec3f, 9>, 128>;
@compute @workgroup_size( 128 ) fn main( @builtin( local_invocation_index ) li: u32 ) {
	var c: array<vec3f, 9>;
	for ( var k = 0; k < 9; k++ ) { c[ k ] = vec3f( 0.0 ); }
	let total = ${6*t*t}u;
	for ( var idx = li; idx < total; idx += 128u ) {
		let face = idx / ${t*t}u;
		let r = idx % ${t*t}u;
		let x = r % ${t}u; let y = r / ${t}u;
		let d = envCubeDir( face, x, y, ${t}u );
		// solid angle of the texel
		let u = ( f32( x ) + 0.5 ) / ${no(t)} * 2.0 - 1.0;
		let v = ( f32( y ) + 0.5 ) / ${no(t)} * 2.0 - 1.0;
		let tmp = 1.0 + u * u + v * v;
		let w = 4.0 / ( sqrt( tmp ) * tmp ) * ${no(1/(t*t))};
		let L = textureLoad( srcCube, vec2u( x, y ), face, ${n} ).rgb * w;
		c[ 0 ] += L * 0.282095;
		c[ 1 ] += L * 0.488603 * d.y;
		c[ 2 ] += L * 0.488603 * d.z;
		c[ 3 ] += L * 0.488603 * d.x;
		c[ 4 ] += L * 1.092548 * d.x * d.y;
		c[ 5 ] += L * 1.092548 * d.y * d.z;
		c[ 6 ] += L * 0.315392 * ( 3.0 * d.z * d.z - 1.0 );
		c[ 7 ] += L * 1.092548 * d.x * d.z;
		c[ 8 ] += L * 0.546274 * ( d.x * d.x - d.y * d.y );
	}
	acc[ li ] = c;
	workgroupBarrier();
	for ( var s = 64u; s > 0u; s >>= 1u ) {
		if ( li < s ) { for ( var k = 0; k < 9; k++ ) { acc[ li ][ k ] += acc[ li + s ][ k ]; } }
		workgroupBarrier();
	}
	if ( li == 0u ) {
		// cosine lobe convolution ( A0 = PI, A1 = 2 PI / 3, A2 = PI / 4 ), stored as irradiance / PI
		let A = array<f32, 9>( 1.0, 0.6666667, 0.6666667, 0.6666667, 0.25, 0.25, 0.25, 0.25, 0.25 );
		for ( var k = 0; k < 9; k++ ) { shOut[ k ] = vec4f( acc[ 0 ][ k ] * A[ k ], 0.0 ); }
	}
}`}))}_buildSteps(){let e=[],t=this.size,n=Math.max(1,Math.min(6,this.facesPerStep));for(let r=0;r<6;r+=n)e.push(()=>this.trace.capture(this.source,r,Math.min(n,6-r),t));this._faceSteps=e.length,e.push(()=>this.mips.dispatch());for(let n=0;n<6;n++){let r=Math.max(1,Math.ceil((t>>n)/8));e.push(()=>this.filterKernels[1-this.front][n].dispatch([r,r,6]))}return e.push(()=>this.shKernels[1-this.front].dispatch(1)),e.push(()=>{this.front=1-this.front,this.refreshes++,io.set(`weight`,1)}),e}refreshAll(){this.trace.capture(this.source,0,6,this.size);for(let e=this._faceSteps;e<this.steps.length;e++)this.steps[e]()}update(e,t=!1){if(this.enabled&&ao===this){if(this.timer-=e,t||!this.primed)this.primed=!0,this.timer=this.interval,this.step=-1,this.refreshAll();else{if(this.step<0){if(this.timer>0)return;this.timer=this.interval,this.step=0}this.steps[this.step++](),this.step===this.steps.length&&(this.step=-1)}}}},po=class{constructor(e,t=e.label){let n=e.width;if(e.height!==n||n&n-1||n<32||n>512)throw Error(`ComputeMips: square power-of-two 32..512 only`);this.res=n,this.layers=e.dimension===`3d`?1:e.depth;let r=e.mipLevelCount,i=Math.min(5,r-1),a=t=>({storageTexture:e,access:`write`,view:{dimension:`2d-array`,baseMipLevel:t,mipLevelCount:1}}),o=t=>({texture:e,view:{dimension:`2d-array`,baseMipLevel:t,mipLevelCount:1}}),s=(e,t,n,r)=>`
	if ( lx < ${n}u && ly < ${n}u ) {
		let i = ly * ${4*n}u + lx * 2u;
		let v = ( ${e}[ i ] + ${e}[ i + 1u ] + ${e}[ i + ${2*n}u ] + ${e}[ i + ${2*n+1}u ] ) * 0.25;
		textureStore( out${r}, vec2u( gx * ${n}u + lx, gy * ${n}u + ly ), layer, v );
		${t?`${t}[ ly * ${n}u + lx ] = v;`:``}
	}
	workgroupBarrier();`,c={src0:o(0)},l=``;for(let e=1;e<=i;e++)c[`out`+e]=a(e);for(let e=2,t=8;e<=i;e++,t>>=1)l+=s(`s`+(e-1),e<i?`s`+e:null,t,e);this.kernelA=new gi({label:t+` mips A`,bindings:c,workgroupSize:[16,16,1],code:`
var<workgroup> s1: array<vec4f, 256>;
var<workgroup> s2: array<vec4f, 64>;
var<workgroup> s3: array<vec4f, 16>;
var<workgroup> s4: array<vec4f, 4>;
@compute @workgroup_size( WG_X, WG_Y, WG_Z )
fn main( @builtin( local_invocation_id ) lid: vec3u, @builtin( workgroup_id ) wid: vec3u ) {
	let lx = lid.x; let ly = lid.y;
	let gx = wid.x; let gy = wid.y; let layer = wid.z;
	let x1 = gx * 16u + lx; let y1 = gy * 16u + ly;
	let p = vec2u( x1, y1 ) * 2u;
	let v1 = ( textureLoad( src0, p, layer, 0 ) + textureLoad( src0, p + vec2u( 1u, 0u ), layer, 0 ) + textureLoad( src0, p + vec2u( 0u, 1u ), layer, 0 ) + textureLoad( src0, p + vec2u( 1u, 1u ), layer, 0 ) ) * 0.25;
	textureStore( out1, vec2u( x1, y1 ), layer, v1 );
	s1[ ly * 16u + lx ] = v1;
	workgroupBarrier();
${l}
}`}),this.kernelB=null;let u=n>>5;if(r>6&&u>1){let e={src5:o(5)},n=``,i=``,c=`s5`;for(let t=6,o=u>>1;t<r&&o>=1;t++,o>>=1){e[`out`+t]=a(t);let l=o>1&&t<r-1?`s`+t:null;l&&(i+=`var<workgroup> ${l}: array<vec4f, ${o*o}>;\n`),n+=s(c,l,o,t),c=l}this.kernelB=new gi({label:t+` mips B`,bindings:e,workgroupSize:[u,u,1],code:`
var<workgroup> s5: array<vec4f, ${u*u}>;
${i}
@compute @workgroup_size( WG_X, WG_Y, WG_Z )
fn main( @builtin( local_invocation_id ) lid: vec3u, @builtin( workgroup_id ) wid: vec3u ) {
	let lx = lid.x; let ly = lid.y; let layer = wid.z;
	let gx = 0u; let gy = 0u;
	s5[ ly * ${u}u + lx ] = textureLoad( src5, vec2u( lx, ly ), layer, 0 );
	workgroupBarrier();
${n}
}`})}}dispatch(e=null){let t=e?{pass:e}:void 0;this.kernelA.dispatch([this.res/32,this.res/32,this.layers],t),this.kernelB&&this.kernelB.dispatch([1,1,this.layers],t)}},mo=new C,ho=[0,0,0,0];function go(e,t){let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r}var _o=class{static DEBUG_VIEWS=[`Off`,`Locks (green: holding, blue: new)`,`Luma instability (red)`,`Clamped (red) / kept (green)`,`New frame weight`,`Motion (px / frame)`,`Resampling blur (blue)`,`Still pixels kept (yellow)`];constructor(e,t,n,r,i=null,a=null){this.beauty=e,this.depthTexture=t,this.velocityTexture=n,this.waterMaskTexture=i,this.camera=r,this.exposure=a||new Cr({label:`taauExposure`,count:1,type:`f32`,data:new Float32Array([1])}),this.uniforms=new ot(`TAAUParams`,{prevInvViewProj:[`mat4x4f`,new C],jitterOffset:[`vec2f`,new k],cameraNearFar:[`vec2f`,new k(.1,1e3)],depthThreshold:[`f32`,5e-4],edgeDepthDiff:[`f32`,.001],hasWaterMask:[`f32`,+!!i],jitterPhases:[`f32`,8],reset:[`f32`,1],skipDepth:[`f32`,0],debugView:[`f32`,0],boxStill:[`f32`,3],boxMotion:[`f32`,1],maxAccumulation:[`f32`,2],motionAccumulation:[`f32`,10],blurComp:[`f32`,.5],locks:[`f32`,1],instability:[`f32`,1],lockThreshold:[`f32`,1.05],staticKeep:[`f32`,1]},{label:`taau`}),this.settings=this.uniforms.fields,this.jitterPhaseOverride=4,this.jitterScale=.5,this.jitterMoving=.35,this._camMotion=0,this._camPrev=null,this.debugView=0;let o=this.uniforms.fields;this._jitterOffset=o.jitterOffset,this._jitterIndex=0,this._outW=1;let s=()=>({colors:[{format:`rgba16float`,name:`color`},{format:`rgba16float`,name:`lock`},{format:`rgba8unorm`,name:`lumaHistory`}],label:`taauHistory`});this.history=[new xr(1,1,s()),new xr(1,1,s())],this._cur=0,this._prevDepth=new N({label:`taauPrevDepth`,width:1,height:1,format:`depth32float`,usage:[`sample`,`copyDst`]}),this._hasPrevInvVP=!1,this._needsRestart=!0,this._build()}get texture(){return this.history[this._cur].textures[0]}get output(){return this.debugView>0&&this._debugTarget?this._debugTarget.texture:this.texture}getTextureNode(){return this.texture}setSize(e,t){let n=this.history[0].setSize(e,t);this.history[1].setSize(e,t),this._outW=e,n&&(this._needsRestart=!0)}_beautyTexture(){return typeof this.beauty==`function`?this.beauty():this.beauty}jitter(){let e=this._beautyTexture(),t=e&&e.width?this._outW/e.width:1,n=this.jitterPhaseOverride||Math.max(1,Math.ceil(8*t*t));this.uniforms.fields.jitterPhases.value=n;let r=this._jitterIndex%n,i=this.jitterScale*(1+(this.jitterMoving-1)*this._cameraMotion());this.jitterNow=i;let a=(go(r+1,2)-.5)*i,o=(go(r+1,3)-.5)*i;return this._jitterOffset.value.set(a,o),[a,o]}_cameraMotion(){let e=this.camera&&this.camera.matrixWorld;if(!e)return 0;let t=e.elements,n=[t[12],t[13],t[14],t[8],t[9],t[10]],r=0;if(this._camPrev){let e=this._camPrev,t=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),i=Math.hypot(n[3]-e[3],n[4]-e[4],n[5]-e[5]);r=Math.min(1,Math.max((t-.002)/.008,(i-5e-4)/.0015)),r=Math.max(0,r)}return this._camPrev=n,this._camMotion=r>this._camMotion?r:this._camMotion+(r-this._camMotion)*.15,this._camMotion}clearViewOffset(){this._jitterIndex=(this._jitterIndex+1)%1024}_build(){let e=()=>this._beautyTexture(),t=t=>({taau:{uniform:this.uniforms},taauBeauty:{texture:e},taauDepth:{texture:()=>this.depthTexture},taauPrevDepth:{texture:()=>this._prevDepth},taauVelocity:{texture:()=>this.velocityTexture},taauMask:{texture:()=>this.waterMaskTexture||this.velocityTexture},taauHistory:{texture:()=>this.history[t].textures[0]},taauLock:{texture:()=>this.history[t].textures[1]},taauLumaHistory:{texture:()=>this.history[t].textures[2]},taauExposure:{storage:this.exposure,access:`read`}}),n=`
const TAAU_EPS = 1e-3;
const TAAU_LANCZOS_WEIGHT_SCALE = 1.0 / 12.0;
const TAAU_AVG_LANCZOS_WEIGHT_PER_FRAME = 0.74 / 12.0;

fn taauToYCoCg( c: vec3f ) -> vec3f {
	return vec3f( dot( c, vec3f( 0.25, 0.5, 0.25 ) ), dot( c, vec3f( 0.5, 0.0, -0.5 ) ), dot( c, vec3f( -0.25, 0.5, -0.25 ) ) );
}
fn taauFromYCoCg( c: vec3f ) -> vec3f { return vec3f( c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z ); }
// FSR2 Tonemap / InverseTonemap (max channel Reinhard)
fn taauTonemap( c: vec3f ) -> vec3f { return c / ( max( max( 0.0, c.r ), max( c.g, c.b ) ) + 1.0 ); }
fn taauTonemapInverse( c: vec3f ) -> vec3f { return c / max( 1e-4, 1.0 - max( c.r, max( c.g, c.b ) ) ); }
fn taauMinDivMax( a: f32, b: f32 ) -> f32 { let m = max( a, b ); return select( 0.0, min( a, b ) / m, m != 0.0 ); }
// Lanczos-2 of the squared distance (FSR2 Lanczos2ApproxSq)
fn taauLanczos2Sq( x2In: f32 ) -> f32 {
	let x2 = min( x2In, 4.0 );
	let a = 0.4 * x2 - 1.0;
	let b = 0.25 * x2 - 1.0;
	return ( 1.5625 * a * a - 0.5625 ) * ( b * b );
}
// luma for the lock logic (FSR2 ComputeLockInputLuma: perceived lightness of the tone mapped colour, ^1/6)
fn taauLockLuma( rgb: vec3f ) -> f32 {
	let l = luminance( taauTonemap( rgb ) );
	let p = select( pow( l, 1.0 / 3.0 ) * 116.0 - 16.0, l * ( 24389.0 / 27.0 ), l <= 216.0 / 24389.0 ) * 0.01;
	return pow( max( p, 0.0 ), 1.0 / 6.0 );
}

// Catmull-Rom history lookup with 5 bilinear taps (the 4 corner taps are dropped)
fn taauSampleHistory( uvIn: vec2f ) -> vec4f {
	let size = vec2f( textureDimensions( taauHistory ) );
	let samplePos = uvIn * size;
	let texPos1 = floor( samplePos - 0.5 ) + 0.5;
	let f = samplePos - texPos1;
	let w0 = f * ( f * ( f * -0.5 + 1.0 ) - 0.5 );
	let w1 = f * f * ( f * 1.5 - 2.5 ) + 1.0;
	let w2 = f * ( f * ( f * -1.5 + 2.0 ) + 0.5 );
	let w3 = f * f * ( f * 0.5 - 0.5 );
	let w12 = w1 + w2;
	let tp0 = ( texPos1 - 1.0 ) / size;
	let tp3 = ( texPos1 + 2.0 ) / size;
	let tp12 = ( texPos1 + w2 / w12 ) / size;
	let wa = w12.x * w0.y; let wb = w0.x * w12.y; let wc = w12.x * w12.y; let wd = w3.x * w12.y; let we = w12.x * w3.y;
	let sum = textureSampleLevel( taauHistory, smpLinearClamp, vec2f( tp12.x, tp0.y ), 0.0 ) * wa
		+ textureSampleLevel( taauHistory, smpLinearClamp, vec2f( tp0.x, tp12.y ), 0.0 ) * wb
		+ textureSampleLevel( taauHistory, smpLinearClamp, vec2f( tp12.x, tp12.y ), 0.0 ) * wc
		+ textureSampleLevel( taauHistory, smpLinearClamp, vec2f( tp3.x, tp12.y ), 0.0 ) * wd
		+ textureSampleLevel( taauHistory, smpLinearClamp, vec2f( tp12.x, tp3.y ), 0.0 ) * we;
	return max( sum / ( wa + wb + wc + wd + we ), vec4f( 0.0 ) );
}

fn taauLoadBeauty( p: vec2i ) -> vec4f {
	let s = vec2i( textureDimensions( taauBeauty ) );
	return textureLoad( taauBeauty, clamp( p, vec2i( 0 ), s - 1 ), 0 );
}

// standard (0 near .. 1 far) perspective depth of the reversed-Z buffer at p (clamped)
fn taauDepthAt( p: vec2i ) -> f32 {
	let s = vec2i( textureDimensions( taauDepth ) );
	return 1.0 - textureLoad( taauDepth, clamp( p, vec2i( 0 ), s - 1 ), 0 );
}

// last frame's depth at uv, reprojected into this frame's camera (standard perspective depth)
fn taauPreviousDepth( uv: vec2f ) -> f32 {
	let s = vec2i( textureDimensions( taauPrevDepth ) );
	let d = textureLoad( taauPrevDepth, clamp( vec2i( uv * vec2f( s ) ), vec2i( 0 ), s - 1 ), 0 );
	let pw = taau.prevInvViewProj * vec4f( uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, d, 1.0 );
	let world = pw.xyz / pw.w;
	let viewZ = ( frame.view * vec4f( world, 1.0 ) ).z;
	let near = taau.cameraNearFar.x; let far = taau.cameraNearFar.y;
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

fn taauInside( uv: vec2f ) -> bool { return all( uv >= vec2f( 0.0 ) ) && all( uv <= vec2f( 1.0 ) ); }

struct TaauOut { @location( 0 ) color: vec4f, @location( 1 ) lock: vec4f, @location( 2 ) lumaHistory: vec4f, DEBUG_FIELD };
@fragment fn fs( in: FSIn ) -> TaauOut {
	let uv = in.uv;
	let inSize = vec2f( textureDimensions( taauBeauty ) );
	let outSize = vec2f( textureDimensions( taauHistory ) );
	let downscale = inSize / outSize; // FSR2 DownscaleFactor (render / display)
	let exposure = taauExposure[ 0 ] * frame.exposure;

	// output pixel centre in input pixels; the input tap whose jittered sample is closest
	let pIn = uv * inSize;
	let closestTap = vec2i( round( pIn - ( vec2f( 0.5 ) + taau.jitterOffset ) ) );

	// ---- reprojection (three's TAAUNode): velocity of the nearest depth in the 3x3, disocclusion
	var closestDepth = 2.0;
	var closestPositionTexel = vec2i( 0 );
	var farthestDepth = -1.0;
	for ( var y = -1; y <= 1; y++ ) {
		for ( var x = -1; x <= 1; x++ ) {
			let neighbor = closestTap + vec2i( x, y );
			let depth = taauDepthAt( neighbor );
			if ( depth < closestDepth ) {
				closestDepth = depth;
				closestPositionTexel = neighbor;
			}
			farthestDepth = max( farthestDepth, depth );
		}
	}
	let vs = vec2i( textureDimensions( taauVelocity ) );
	let velocity4 = textureLoad( taauVelocity, clamp( closestPositionTexel, vec2i( 0 ), vs - 1 ), 0 );
	let velocity = velocity4.xy;
	// a surface that flags itself in the velocity's z ( the cockpit's screens: lettering that changes in place ) keeps little
	// history and no locks, clamped to a tight box, so a changed digit does not leave its old glyph behind
	let isReactive = velocity4.z > 0.5;
	let historyUV = uv - velocity;
	let hrVelocity = length( velocity * outSize ); // output pixels per frame
	let isEdge = farthestDepth - closestDepth > taau.edgeDepthDiff;
	let isDisocclusion = taau.skipDepth < 0.5 && closestDepth - taauPreviousDepth( historyUV ) > taau.depthThreshold;
	// the water surface keeps its history (its depth changes with the waves, not with occlusion)
	let ms = vec2i( textureDimensions( taauMask ) );
	let isWater = taau.hasWaterMask > 0.5 && textureLoad( taauMask, clamp( closestTap, vec2i( 0 ), ms - 1 ), 0 ).g > 0.5;
	let isExistingSample = taauInside( historyUV );
	let depthClip = select( 0.0, 1.0, isDisocclusion && ! isEdge && ! isWater );
	let isNewSample = ! isExistingSample || taau.reset > 0.5;

	// ---- history (FSR2 ReprojectHistoryColor / ReprojectHistoryLockStatus)
	var historyColor = vec3f( 0.0 );
	var lockStatus = vec2f( 0.0 );
	var temporalReactive = 0.0;
	var inMotionLastFrame = false;
	var blurPrev = 0.0;
	if ( ! isNewSample ) {
		historyColor = taauToYCoCg( min( taauSampleHistory( historyUV ).rgb * exposure, vec3f( 65504.0 ) ) );
		let ls = textureSampleLevel( taauLock, smpLinearClamp, historyUV, 0.0 );
		lockStatus = ls.xy;
		temporalReactive = sat( abs( ls.z ) );
		inMotionLastFrame = ls.z < 0.0;
		blurPrev = ls.w;
	}

	// ---- the 3x3 input taps: prepared (exposed) YCoCg colour, lock luma
	var samples: array<vec3f, 9>;
	var lumas: array<f32, 9>;
	var lumaSum = 0.0;
	for ( var i = 0; i < 9; i++ ) {
		let tap = closestTap + vec2i( i % 3 - 1, i / 3 - 1 );
		let rgb = min( max( taauLoadBeauty( tap ).rgb, vec3f( 0.0 ) ) * exposure, vec3f( 65504.0 ) );
		samples[ i ] = taauToYCoCg( rgb );
		lumas[ i ] = taauLockLuma( rgb );
		lumaSum += lumas[ i ];
	}

	// ---- new lock: the centre tap is a thin feature (FSR2 ComputeThinFeatureConfidence)
	var newLock = false;
	{
		let nucleus = lumas[ 4 ];
		var mask = 1u << 4u;
		var dMin = 3.4e38;
		var dMax = 0.0;
		for ( var i = 0; i < 9; i++ ) {
			if ( i == 4 ) { continue; }
			let l = lumas[ i ];
			let diff = max( l, nucleus ) / min( l, nucleus );
			if ( diff > 0.0 && diff < taau.lockThreshold ) { mask |= 1u << u32( i ); } else { dMin = min( dMin, l ); dMax = max( dMax, l ); }
		}
		let isRidge = nucleus > dMax || nucleus < dMin;
		let q0 = ( 1u << 0u ) | ( 1u << 1u ) | ( 1u << 3u ) | ( 1u << 4u );
		let q1 = ( 1u << 1u ) | ( 1u << 2u ) | ( 1u << 4u ) | ( 1u << 5u );
		let q2 = ( 1u << 3u ) | ( 1u << 4u ) | ( 1u << 6u ) | ( 1u << 7u );
		let q3 = ( 1u << 4u ) | ( 1u << 5u ) | ( 1u << 7u ) | ( 1u << 8u );
		newLock = isRidge && ( mask & q0 ) != q0 && ( mask & q1 ) != q1 && ( mask & q2 ) != q2 && ( mask & q3 ) != q3;
	}

	// ---- lock status (FSR2 UpdateLockStatus). The shading change luma is the local mean lock luma
	// (FSR2 reads a coarse mip of the luma)
	var thisFrameReactive = temporalReactive;
	let shadingLuma = lumaSum / 9.0;
	if ( lockStatus.y == 0.0 ) { lockStatus.y = shadingLuma; }
	let luminanceDiff = 1.0 - taauMinDivMax( lockStatus.y, shadingLuma );
	if ( newLock ) {
		lockStatus.y = shadingLuma;
		lockStatus.x = select( 1.0, 2.0, lockStatus.x != 0.0 );
	} else if ( lockStatus.x <= 1.0 ) {
		lockStatus.y = mix( lockStatus.y, shadingLuma, 0.5 );
	} else if ( luminanceDiff > 0.1 ) {
		lockStatus.x = 0.0;
	}
	thisFrameReactive = max( thisFrameReactive, sat( ( luminanceDiff - 0.1 ) * 10.0 ) );
	lockStatus.x *= 1.0 - thisFrameReactive;
	lockStatus.x *= select( 0.0, 1.0, depthClip < 0.1 );
	let lockContribution = sat( sat( sat( lockStatus.x - 1.0 ) * 4.0 ) * sat( taauMinDivMax( lockStatus.y, shadingLuma ) ) ) * taau.locks;

	// ---- this frame at the output pixel: Lanczos-2 over the 3x3 taps, and the rectification box
	// (FSR2 ComputeUpsampledColorAndWeight)
	let kernelReactive = max( thisFrameReactive, select( 0.0, 1.0, isNewSample ) );
	let maxKernelWeight = min( 1.99, 1.0 + ( 1.0 / downscale.x - 1.0 ) );
	let kernelBiasMax = maxKernelWeight * ( 1.0 - kernelReactive );
	let kernelBiasMin = max( 1.0, ( 1.0 + kernelBiasMax ) * 0.3 );
	let kernelBias = mix( kernelBiasMax, kernelBiasMin, max( 0.25 * depthClip, kernelReactive ) );
	let rectCurveBias = mix( -2.0, -3.0, sat( hrVelocity / 50.0 ) );
	var colorSum = vec3f( 0.0 );
	var weightSum = 0.0;
	var boxCenter = vec3f( 0.0 );
	var boxVec = vec3f( 0.0 );
	var boxWeight = 0.0;
	var aabbMin = vec3f( 3.4e38 );
	var aabbMax = vec3f( -3.4e38 );
	let iSize = vec2i( inSize );
	for ( var i = 0; i < 9; i++ ) {
		let tap = closestTap + vec2i( i % 3 - 1, i / 3 - 1 );
		let offset = vec2f( tap ) + vec2f( 0.5 ) + taau.jitterOffset - pIn; // sample position - output position
		let onScreen = all( tap >= vec2i( 0 ) ) && all( tap < iSize );
		let ob = offset * kernelBias;
		let w = select( 0.0, taauLanczos2Sq( dot( ob, ob ) ), onScreen );
		let c = samples[ i ];
		colorSum += c * w;
		weightSum += w;
		let bw = exp( rectCurveBias * dot( offset, offset ) );
		boxCenter += c * bw;
		boxVec += c * c * bw;
		boxWeight += bw;
		aabbMin = min( aabbMin, c );
		aabbMax = max( aabbMax, c );
	}
	boxCenter /= boxWeight;
	boxVec = sqrt( abs( boxVec / boxWeight - boxCenter * boxCenter ) );
	var upsampledWeight = select( 0.0, weightSum, weightSum > TAAU_EPS );
	var upsampled = vec3f( 0.0 );
	if ( upsampledWeight > TAAU_EPS ) {
		// deringing: the Lanczos lobes can't leave the neighbourhood's range
		upsampled = clamp( colorSum / upsampledWeight, aabbMin, aabbMax );
		upsampledWeight *= TAAU_LANCZOS_WEIGHT_SCALE;
	}

	// ---- luma instability (FSR2 ComputeLumaInstabilityFactor): the local luma returning to an older
	// value instead of the last one
	var lumaInstability = 0.0;
	var lumaHist = vec4f( 0.0 );
	var staticKeep = 0.0;
	{
		var curLuma = boxCenter.x / ( 1.0 + max( 0.0, boxCenter.x ) );
		curLuma = round( curLuma * 255.0 ) / 255.0;
		let sampleHist = max( depthClip, luminanceDiff ) < 0.1 && ! isNewSample;
		if ( sampleHist ) { lumaHist = textureSampleLevel( taauLumaHistory, smpLinearClamp, historyUV, 0.0 ); }
		let d0 = curLuma - lumaHist.x;
		var dmin = abs( d0 );
		if ( dmin >= 1.0 / 255.0 ) {
			for ( var i = 1; i < 4; i++ ) {
				let d1 = curLuma - lumaHist[ i ];
				if ( sign( d0 ) == sign( d1 ) ) { dmin = min( dmin, abs( d1 ) ); }
			}
			let boxSizeFactor = pow( sat( boxVec.x / 0.1 ), 6.0 );
			lumaInstability = select( 0.0, 1.0, dmin != abs( d0 ) ) * boxSizeFactor;
			lumaInstability = select( 0.0, 1.0, lumaInstability > 1.0 / 255.0 );
		}
		lumaInstability *= select( 0.0, 1.0, lumaHist.w != 0.0 ) * taau.instability;
		// Still pixels (not in FSR2): with the camera and the surface still, a clamp can only be the
		// jitter's doing (a sub-pixel plank gap that the 3x3 misses in this frame's samples), unless the
		// lighting changed. A real change (a shadow moving in) leaves the local luma away from all of
		// the last 4 frames'; the jitter brings it back to one of them. Such pixels keep their history.
		let dAll = min( min( abs( curLuma - lumaHist.x ), abs( curLuma - lumaHist.y ) ), min( abs( curLuma - lumaHist.z ), abs( curLuma - lumaHist.w ) ) );
		staticKeep = taau.staticKeep * select( 0.0, 1.0, hrVelocity < 0.05 && lumaHist.w != 0.0 && ! isWater ) * sat( 1.0 - ( dAll - 0.01 ) / 0.03 );
		lumaHist = vec4f( curLuma, lumaHist.xyz );
	}

	// ---- accumulation weight (FSR2 ComputeBaseAccumulationWeight)
	var accumulation = taau.maxAccumulation * select( 0.0, 1.0, isExistingSample ) * ( 1.0 - thisFrameReactive ) * ( 1.0 - depthClip );
	if ( isReactive ) { accumulation = min( accumulation, upsampledWeight * 2.0 ); }
	accumulation = min( accumulation, mix( accumulation, upsampledWeight * taau.motionAccumulation, max( select( 0.0, 1.0, inMotionLastFrame ), sat( hrVelocity * 10.0 ) ) ) );
	accumulation = min( accumulation, mix( accumulation, upsampledWeight, sat( hrVelocity / 20.0 ) ) );

	// Resampling blur (not in FSR2): even the Catmull-Rom loses fine detail when it samples between
	// texels, and in motion the history is resampled that way every frame (at 0.2 px ~80% of the
	// finest detail survives a resample). The blur the history has gathered (the variance its
	// resamples added, f (1 - f) per axis, decayed by the blend) caps the accumulation, so a blurred
	// history takes a larger share of the sharp new frame; a still camera resamples at texel centres.
	let hf = fract( historyUV * outSize - 0.5 );
	let hv = hf * ( 1.0 - hf );
	let blurAcc = blurPrev + hv.x + hv.y;
	let blurAlpha = min( blurAcc * taau.blurComp, select( 1.0, 0.15, isWater ) );
	accumulation = min( accumulation, upsampledWeight * ( 1.0 - blurAlpha ) / max( blurAlpha, 1e-3 ) );

	var outColor: vec3f;
	var alphaOut = 1.0;
	var dbgClamp = vec2f( 0.0 );
	if ( isNewSample ) {
		outColor = taauFromYCoCg( upsampled );
	} else {
		// rectify (FSR2 RectifyHistory): clamp to the variance box, but keep locked and oscillating
		// pixels' history; a clamp drops the accumulated weight
		// FSR2 widens the box while still by the upscale factor (1 at native: a 1 sigma box that clamped
		// the sub-pixel plank gaps out of the history, frame after frame); at least 3 sigma here
		let scaleInfluence = max( taau.boxStill, min( 20.0, pow( 1.0 / abs( downscale.x * downscale.y ), 3.0 ) ) );
		let boxScaleT = max( depthClip, sat( hrVelocity / 20.0 ) );
		let boxScale = select( mix( scaleInfluence, taau.boxMotion, boxScaleT ), 1.0, isReactive );
		let boxMin = max( aabbMin, boxCenter - boxVec * boxScale );
		let boxMax = min( aabbMax, boxCenter + boxVec * boxScale );
		if ( any( boxMin > historyColor ) || any( historyColor > boxMax ) ) {
			let clamped = clamp( historyColor, boxMin, boxMax );
			// (not on the water: its glints move on their own and would leave trails)
			let contribution = select( sat( max( max( lumaInstability, lockContribution ), staticKeep ) ), 0.0, isWater || isReactive );
			dbgClamp = vec2f( length( clamped - historyColor ) / max( boxVec.x * 2.0, 0.02 ), contribution );
			historyColor = mix( clamped, historyColor, contribution );
			accumulation = mix( min( accumulation, 0.1 ), accumulation, contribution );
		}
		// accumulate (FSR2 Accumulate), blending tone mapped colours
		let acc = max( TAAU_EPS, accumulation + upsampledWeight );
		let alpha = upsampledWeight / acc;
		alphaOut = alpha;
		let up = taauToYCoCg( taauTonemap( taauFromYCoCg( upsampled ) ) );
		let hi = taauToYCoCg( taauTonemap( taauFromYCoCg( historyColor ) ) );
		outColor = taauTonemapInverse( taauFromYCoCg( mix( hi, up, alpha ) ) );
	}

	// ---- lock lifetime (FSR2 FinalizeLockStatus)
	if ( ! taauInside( uv + velocity ) ) {
		lockStatus.x = 0.0;
	} else {
		lockStatus.x = max( 0.0, lockStatus.x - upsampledWeight / ( taau.jitterPhases * TAAU_AVG_LANCZOS_WEIGHT_PER_FRAME ) );
	}

	// ---- temporal reactive factor for the next frame (FSR2 ComputeTemporalReactiveFactor)
	var newReactive = min( 0.99, thisFrameReactive );
	newReactive = max( newReactive, mix( newReactive, 0.4, sat( hrVelocity ) ) );
	newReactive = max( newReactive * newReactive, depthClip * 0.1 );
	newReactive = select( newReactive, 1.0, isNewSample );
	if ( sat( hrVelocity * 10.0 ) >= 1.0 ) { newReactive = -max( TAAU_EPS, newReactive ); }

	var out: TaauOut;
	out.color = vec4f( max( outColor, vec3f( 0.0 ) ) / exposure, 1.0 );
	out.lock = vec4f( lockStatus, newReactive, select( blurAcc * ( 1.0 - alphaOut ), 0.0, isNewSample ) );
	out.lumaHistory = lumaHist;
DEBUG_OUTPUT
	return out;
}
`,r=[`rgba16float`,`rgba16float`,`rgba8unorm`],i=n.replace(`, DEBUG_FIELD`,``).replace(`DEBUG_OUTPUT
`,``);this._resolve=[0,1].map(e=>new Gi({label:`TAAU`,bindings:t(e),colorFormats:r,code:i})),this._buildDebug=()=>{let e=n.replace(`DEBUG_FIELD`,`@location( 3 ) debug: vec4f`).replace(`DEBUG_OUTPUT`,`
	// grey image, the chosen quantity over it (colours are divided by the exposure: the final pass
	// multiplies them back)
	let gray = vec3f( luminance( taauTonemap( outColor * exposure ) ) * 0.35 );
	let view = u32( taau.debugView );
	var v = gray;
	if ( view == 1u ) { v = gray + vec3f( 0.0, lockContribution, select( 0.0, 1.0, newLock ) ); }
	else if ( view == 2u ) { v = gray + vec3f( lumaInstability, 0.0, 0.0 ); }
	else if ( view == 3u ) { v = gray + vec3f( sat( dbgClamp.x ) * ( 1.0 - dbgClamp.y ), sat( dbgClamp.x ) * dbgClamp.y, 0.0 ); }
	else if ( view == 7u ) { v = gray + vec3f( staticKeep * 0.8, staticKeep * 0.8, 0.0 ); }
	else if ( view == 4u ) { v = vec3f( sat( alphaOut * 3.0 ) ); }
	else if ( view == 5u ) { v = gray + vec3f( sat( hrVelocity / 4.0 ), sat( hrVelocity / 16.0 ), 0.0 ); }
	else if ( view == 6u ) { v = gray + vec3f( 0.0, 0.0, sat( blurAlpha * 2.0 ) ); }
	out.debug = vec4f( v / max( exposure, 1e-4 ), 1.0 );`),i=[...r,`rgba16float`];this._resolveDebug=[0,1].map(n=>new Gi({label:`TAAU debug`,bindings:t(n),colorFormats:i,code:e})),this._debugTarget=new xr(1,1,{colors:[`rgba16float`],label:`taauDebug`})}}render(){let e=Jn.fields,t=this.uniforms.fields;t.cameraNearFar.value.set(e.near.value,e.far.value),this._hasPrevInvVP||t.prevInvViewProj.value.copy(e.invViewProj.value),this._hasPrevInvVP=!0;let n=this.depthTexture;(this._prevDepth.width!==n.width||this._prevDepth.height!==n.height)&&(this._prevDepth.resize(n.width,n.height),this._skipDepth=!0),t.reset.value=+!!this._needsRestart,this._needsRestart=!1,t.skipDepth.value=+!!this._skipDepth,this._skipDepth=!1;let r=1-this._cur;if(this.debugView>0){this._resolveDebug||this._buildDebug();let e=this.history[r];this._debugTarget.setSize(e.textures[0].width,e.textures[0].height),t.debugView.value=this.debugView,this._resolveDebug[this._cur].render({colorViews:[...e.textures,this._debugTarget.texture],clear:ho})}else this._resolve[this._cur].render({colorViews:this.history[r].textures,clear:ho});this._cur=r;let i=this.depthTexture;o.getEncoder().copyTextureToTexture({texture:i.getGPU()},{texture:this._prevDepth.getGPU()},{width:i.width,height:i.height})}endFrame(){this._nextPrev=this._nextPrev||new C,this._nextPrev.copy(Jn.fields.invViewProj.value),(this._nextOrigin=this._nextOrigin||new m).copy(tr())}advance(){if(!this._nextPrev)return;let e=tr(),t=this._nextOrigin;this.uniforms.fields.prevInvViewProj.value.copy(this._nextPrev).premultiply(mo.makeTranslation(t.x-e.x,t.y-e.y,t.z-e.z))}},vo=16,yo=8,bo=500,xo=282,So=`
const MB_TILE: f32 = ${vo}.0;
const MB_MAX_TILES_X: i32 = ${bo};

// uv motion (current - previous) of the pixel at uv with reversed-Z depth d (sky = 0): sky pixels
// reproject their far-plane points with last frame's unjittered camera
fn mbUvVelocity( vel: vec4f, uv: vec2f, d: f32 ) -> vec2f {
	let ndc = ( uv * 2.0 - 1.0 ) * vec2f( 1.0, -1.0 );
	let prev = mbParams.skyReproj * vec4f( ndc, 0.0, 1.0 );
	return select( ( ndc - prev.xy / prev.w ) * vec2f( 0.5, -0.5 ), vel.xy, d > 1e-7 );
}

// uv velocity -> half streak vector in output pixels (shutter applied, capped at one tile)
fn mbToPx( vel: vec2f ) -> vec2f {
	let v = vel * mbParams.outSize * ( mbParams.shutter * 0.5 );
	let l = length( v );
	return v * min( 1.0, MB_TILE / max( l, 1e-6 ) );
}
`,Co=class{constructor({velocityTexture:e,depthTexture:t,color:n}){this.uniforms=new ot(`MotionBlurParams`,{skyReproj:[`mat4x4f`,new C],outSize:[`vec2f`,new k(1,1)],tileCount:[`vec2f`,new k(1,1)],shutter:[`f32`,.5],frameIndex:[`f32`,0]},{label:`motionBlur`});let r=this.uniforms.fields;this.shutter=r.shutter,this.outSize=r.outSize,this.tileCount=r.tileCount,this.frameIndex=r.frameIndex,this.skyReproj=r.skyReproj,this._vp=new C,this._prevVP=new C,this._hasPrev=!1,this.color=n,this.velocityTexture=e,this.depthTexture=t,this.tileMax=new Cr({label:`mbTileMax`,count:bo*xo,type:`vec4f`}),this.neighborMax=new Cr({label:`mbNeighborMax`,count:bo*xo,type:`vec4f`}),this._frame=0,this._buildKernels();let i=()=>typeof this.color==`function`?this.color():this.color;this.module=new A({name:`motionBlur`,deps:[j],uniforms:this.uniforms,uniformName:`mbParams`,bindings:{mbVelocity:{texture:()=>this.velocityTexture},mbDepth:{texture:()=>this.depthTexture},mbColor:{texture:i},mbNeighbor:{storage:this.neighborMax,access:`read`}},code:So+`
fn mbTexel( uv: vec2f, inSize: vec2f ) -> vec2i { return clamp( vec2i( uv * inSize ), vec2i( 0 ), vec2i( inSize ) - 1 ); }
fn mbSample( uv: vec2f ) -> vec3f { return textureSampleLevel( mbColor, smpLinearClamp, uv, 0.0 ).rgb; }

// Motion-blurred colour at uv. sharpColor = the (sharpened) unblurred colour at uv, returned
// unchanged where nothing moves; the blur itself reads the unsharpened resolved image, so
// sharpening never acts on blurred pixels.
fn mbApply( sharpColor: vec3f, uvIn: vec2f ) -> vec3f {
	var out = sharpColor;
	if ( mbParams.shutter > 0.0 ) {
		let pix = uvIn * mbParams.outSize;
		let tile = clamp( vec2i( floor( pix / MB_TILE ) ), vec2i( 0 ), vec2i( mbParams.tileCount ) - 1 );
		let nm = mbNeighbor[ tile.y * MB_MAX_TILES_X + tile.x ];
		let nmLen = nm.z;
		if ( nmLen >= 0.5 ) {
			let inSize = vec2f( textureDimensions( mbVelocity ) );
			let cX = mbTexel( uvIn, inSize );
			let dX = textureLoad( mbDepth, cX, 0 );
			let vX = mbToPx( mbUvVelocity( textureLoad( mbVelocity, cX, 0 ), uvIn, dX ) );
			let lenX = length( vX );
			// interleaved gradient noise, shifted every frame
			let pn = floor( pix ) + mbParams.frameIndex * 5.588238;
			let jitter = fract( fract( dot( pn, vec2f( 0.06711056, 0.00583715 ) ) ) * 52.9829189 ) - 0.5;
			// sample pairs: ~3 px apart along the streak, 2..6 pairs
			let pairs = i32( clamp( ceil( nmLen / 3.0 ), 2.0, 6.0 ) );
			let invSize = 1.0 / mbParams.outSize;
			var acc = vec3f( 0.0 );
			let fade = sat( nmLen - 0.5 ); // continuous with the early-out below 0.5 px

			if ( nm.w > nmLen * 0.75 ) {
				// fast path: all streaks in the neighbourhood alike (camera rotation, distant scenery):
				// a plain directional average along the pixel's own motion
				for ( var i = 0; i < pairs; i++ ) {
					let tt = ( f32( i ) + 0.5 + jitter ) / f32( pairs );
					let o = vX * tt * invSize;
					acc += mbSample( uvIn + o );
					acc += mbSample( uvIn - o );
				}
				out = mix( sharpColor, acc / ( f32( pairs ) * 2.0 ), fade );
			} else {
				// full reconstruction: soft depth classification of each sample against the centre
				var wSum = 0.0;
				let dirX = select( nm.xy, vX, lenX > 0.5 );
				for ( var i = 0; i < pairs; i++ ) {
					let tt = ( f32( i ) + 0.5 + jitter ) / f32( pairs );
					// alternate between the neighbourhood's dominant direction and the pixel's own (Jimenez 2014)
					let dir = select( nm.xy, dirX, ( i & 1 ) == 1 );
					let off = dir * tt;
					let offLen = length( off );
					for ( var k = 0; k < 2; k++ ) {
						let sgn = select( -1.0, 1.0, k == 0 );
						let uvY = uvIn + off * invSize * sgn;
						let tY = mbTexel( uvY, inSize );
						let dY = textureLoad( mbDepth, tY, 0 );
						let lenY = length( mbToPx( mbUvVelocity( textureLoad( mbVelocity, tY, 0 ), uvY, dY ) ) );
						// reversed-Z depth ~ 1/distance: q > 0 when the sample is farther than the centre
						let q = ( dX - dY ) / max( max( dX, dY ), 1e-12 );
						let behind = sat( q * 40.0 + 0.5 );
						// a sample behind the centre shows through the centre's own streak; one in front
						// covers the centre when its streak reaches it (1 px soft cylinders)
						let spreadX = sat( lenX - max( offLen - 1.0, 0.0 ) );
						let spreadY = sat( lenY - max( offLen - 1.0, 0.0 ) );
						let w = behind * spreadX + ( 1.0 - behind ) * spreadY;
						acc += mbSample( uvY ) * w;
						wSum += w;
					}
				}
				// whatever the samples don't cover is this pixel's own (sharpened) colour
				let n = f32( pairs ) * 2.0;
				let res = acc / n + sharpColor * max( 1.0 - wSum / n, 0.0 );
				out = mix( sharpColor, res, fade );
			}
		}
	}
	return out;
}
`})}_buildKernels(){let e=``;for(let t=32;t>0;t>>=1)e+=`
	if ( t < ${t}u && t + ${t}u < 64u ) {
		let a = mbShared[ t ];
		let b = mbShared[ t + ${t}u ];
		let m = select( a, b, b.z > a.z );
		mbShared[ t ] = vec4f( m.xyz, min( a.w, b.w ) );
	}
	workgroupBarrier();`;let t={mbParams:{uniform:this.uniforms}};this.tileKernel=new gi({label:`Motion Blur Tiles`,modules:[j],bindings:{...t,mbVelocity:{texture:()=>this.velocityTexture},mbDepth:{texture:()=>this.depthTexture},mbTileMaxRW:{storage:this.tileMax,access:`read_write`}},workgroupSize:[yo,yo,1],code:So+`
var<workgroup> mbShared: array<vec4f, 64>;
@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( local_invocation_id ) lid: vec3u, @builtin( workgroup_id ) wid: vec3u ) {
	let t = lid.y * ${yo}u + lid.x;
	let inSize = vec2i( textureDimensions( mbVelocity ) );
	var best = vec2f( 0.0 ); var bestL = 0.0; var minL = 1e8;
	for ( var k = 0; k < 4; k++ ) {
		let o = vec2u( u32( k & 1 ), u32( k >> 1u ) );
		let p = vec2f( wid.xy * ${vo}u + lid.xy * 2u + o ) + 0.5;
		let q = min( vec2i( p / mbParams.outSize * vec2f( inSize ) ), inSize - 1 );
		let v = mbToPx( mbUvVelocity( textureLoad( mbVelocity, q, 0 ), p / mbParams.outSize, textureLoad( mbDepth, q, 0 ) ) );
		let l = dot( v, v );
		if ( l > bestL ) {
			bestL = l;
			best = v;
		}
		minL = min( minL, l );
	}
	mbShared[ t ] = vec4f( best, bestL, minL );
	workgroupBarrier();
${e}
	if ( t == 0u ) {
		let r = mbShared[ 0 ];
		let idx = i32( wid.y ) * MB_MAX_TILES_X + i32( wid.x );
		// xy = longest half streak (px), z = its length, w = shortest length in the tile
		mbTileMaxRW[ idx ] = vec4f( r.xy, sqrt( r.z ), sqrt( r.w ) );
	}
}
`});let n=``;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=`m.z > best.z`;if(t!==0&&e!==0){let n=[-t*Math.SQRT1_2,-e*Math.SQRT1_2];r+=` && abs( dot( m.xy, vec2f( ${n[0]}, ${n[1]} ) ) ) > m.z * 0.7`}n+=`
		{
			let x = clamp( tx + ${t}, 0, nx - 1 ); let y = clamp( ty + ${e}, 0, ny - 1 );
			let m = mbTileMaxR[ y * MB_MAX_TILES_X + x ];
			if ( ${r} ) { best = m; }
			minL = min( minL, m.w );
		}`}this.neighborKernel=new gi({label:`Motion Blur Neighbourhood`,modules:[j],bindings:{...t,mbTileMaxR:{storage:this.tileMax,access:`read`},mbNeighborRW:{storage:this.neighborMax,access:`read_write`}},workgroupSize:[8,8,1],code:`
const MB_MAX_TILES_X: i32 = ${bo};
@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let tx = i32( gid.x ); let ty = i32( gid.y );
	let nx = i32( mbParams.tileCount.x ); let ny = i32( mbParams.tileCount.y );
	if ( tx < nx && ty < ny ) {
		var best = vec4f( 0.0 ); var minL = 1e8;
${n}
		// xy = dominant half streak (px), z = its length, w = shortest streak in the neighbourhood
		mbNeighborRW[ ty * MB_MAX_TILES_X + tx ] = vec4f( best.xyz, minL );
	}
}
`})}updateCamera(e){e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert(),this._vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._hasPrev||this._prevVP.copy(this._vp),this._hasPrev=!0,this.skyReproj.value.copy(this._vp).invert().premultiply(this._prevVP),this._prevVP.copy(this._vp)}compute(e,t){if(this.shutter.value<=0)return;let n=Math.min(bo,Math.ceil(e/vo)),r=Math.min(xo,Math.ceil(t/vo));this.outSize.value.set(e,t),this.tileCount.value.set(n,r),this._frame=(this._frame+1)%64,this.frameIndex.value=this._frame,this.tileKernel.dispatch([n,r,1]),this.neighborKernel.dispatch([Math.ceil(n/8),Math.ceil(r/8),1])}},wo=new m,To=new m,Eo=new m,Do=new m,Oo=new M,ko=new M,Ao=new M,jo=new D,Mo=class{constructor(e,t){this.post=e,this.sharedCode=t,this.items=[],this.enabled=!0,this.drawn=0,this.sharpen=.5,this.timestampWrites=null}add({mesh:e,quad:t,texture:n,gain:r=1.35,seam:i=0}){let a=new ot(`ScreenOverlayItem`,{inv0:[`vec4f`,new M],inv1:[`vec4f`,new M],inv2:[`vec4f`,new M],zRow:[`vec4f`,new M],wRow:[`vec4f`,new M],p0:[`vec4f`,new M],pu:[`vec4f`,new M],pv:[`vec4f`,new M],nrm:[`vec4f`,new M],look:[`vec4f`,new M]},{label:`screen overlay`}),o=new Gi({label:`crisp screen`,colorFormats:[this.post.outputFormat],blend:`normal`,modules:[j],bindings:{...this.post._finishBindings(),ov:{uniform:a},ovTex:{texture:n},ovDepth:{texture:()=>this.post.depth}},code:this.sharedCode+`
fn fragment( in: FSIn ) -> vec4f {
	let outSize = frame.outputResolution;
	let uvFull = in.pos.xy / outSize;
	let ndc = vec3f( uvFull.x * 2.0 - 1.0, 1.0 - uvFull.y * 2.0, 1.0 );
	let h = vec3f( dot( ov.inv0.xyz, ndc ), dot( ov.inv1.xyz, ndc ), dot( ov.inv2.xyz, ndc ) );
	let uv = h.xy / h.z;
	let uvw = vec3f( uv, 1.0 );
	let cw = dot( ov.wRow.xyz, uvw );
	let depth = dot( ov.zRow.xyz, uvw ) / cw;
	// the canvas: four rotated-grid taps a quarter pixel apart, each at half the footprint ( a mip level finer ), which keeps
	// thin strokes that one trilinear tap blurs, plus a light unsharp step against the plain trilinear tap
	let gx = dpdx( uv ); let gy = dpdy( uv );
	let hx = gx * 0.5; let hy = gy * 0.5;
	let t1 = textureSampleGrad( ovTex, smpAnisoClamp, uv + gx * 0.125 + gy * 0.375, hx, hy );
	let t2 = textureSampleGrad( ovTex, smpAnisoClamp, uv - gx * 0.125 - gy * 0.375, hx, hy );
	let t3 = textureSampleGrad( ovTex, smpAnisoClamp, uv + gx * 0.375 - gy * 0.125, hx, hy );
	let t4 = textureSampleGrad( ovTex, smpAnisoClamp, uv - gx * 0.375 + gy * 0.125, hx, hy );
	let ts = ( t1 + t2 + t3 + t4 ) * 0.25;
	let tw = textureSampleGrad( ovTex, smpAnisoClamp, uv, gx, gy );
	let t = clamp( ts + ( ts - tw ) * ov.look.z, vec4f( 0.0 ), vec4f( 1.0 ) );
	// coverage of the quad's edges, in pixels
	let fw = max( abs( gx ) + abs( gy ), vec2f( 1e-6 ) );
	let edge = min( min( uv, 1.0 - uv ) / fw, vec2f( 1e9 ) );
	var cov = clamp( min( edge.x, edge.y ) + 0.5, 0.0, 1.0 );
	// the screen's own look ( CockpitMaterials.screenMaterial ): emissive canvas, a faint glass sheen and fresnel rim
	let P = ov.p0.xyz + ov.pu.xyz * uv.x + ov.pv.xyz * uv.y;
	let V = -normalize( P );
	let ndv = dot( ov.nrm.xyz, V );
	let fres = pow( 1.0 - clamp( ndv, 0.0, 1.0 ), 4.0 );
	var e = t.rgb * t.a * ov.nrm.w;
	let sw = uv.x * 0.8 - uv.y * 0.55 + 0.25;
	let sweep = smoothstep( 0.0, 0.35, sw ) * ( 1.0 - smoothstep( 0.35, 0.8, sw ) );
	e = e * ( 1.0 - 0.04 ) + vec3f( 0.55, 0.62, 0.75 ) * ( 0.006 + 0.012 * sweep + 0.12 * fres );
	if ( ov.look.x > 0.0 ) {
		let sd = abs( uv.x - 0.5 ) * ov.look.y;
		e = mix( e, vec3f( 0.0 ), 1.0 - smoothstep( ov.look.x, ov.look.x + 0.0008, sd ) );
	}
	e = e / max( 1.0, frame.exposure );
	// in front of the camera and facing it
	if ( h.z == 0.0 || cw <= 0.0 || ndv <= 0.0 ) { cov = 0.0; }
	// visibility against the scene's depth ( reversed Z: nearer is larger ), the 4 nearest internal texels: a texel more than
	// 1.5 % nearer than the screen is an occluder
	let g = textureGather( ovDepth, smpNearestClamp, uvFull );
	let occ = select( vec4f( 0.0 ), vec4f( 1.0 ), g > vec4f( depth * 1.015 + 1e-7 ) );
	let vis = 1.0 - dot( occ, vec4f( 0.25 ) );
	let a = cov * vis;
	if ( a <= 0.0 ) { discard; }
	let o = postFinish( e + postHudDelta( uvFull ) + bloomAt( uvFull ) + glareAt( uvFull ), uvFull, in.pos.xy );
	return vec4f( o.rgb, a );
}
`});this.items.push({mesh:e,quad:t,texture:n,gain:r,seam:i,uniforms:a,pass:o,rect:[0,0,0,0]})}_prepare(e,t){let n=Jn.fields.viewProjNoJitter.value,r=tr(),i=!1;for(let a of this.items){if(a.on=!1,!this.enabled||!No(a.mesh))continue;let o=a.quad,s=a.mesh.matrixWorld;if(wo.copy(o.center).addScaledVector(o.right,-o.w/2).addScaledVector(o.up,o.h/2).applyMatrix4(s).sub(r),To.copy(o.right).multiplyScalar(o.w).transformDirection(s).multiplyScalar(o.w*Po(s,o.right)),Eo.copy(o.up).multiplyScalar(-o.h).transformDirection(s).multiplyScalar(o.h*Po(s,o.up)),Do.copy(o.normal).transformDirection(s),Oo.set(wo.x,wo.y,wo.z,1).applyMatrix4(n),ko.set(To.x,To.y,To.z,0).applyMatrix4(n),Ao.set(Eo.x,Eo.y,Eo.z,0).applyMatrix4(n),jo.set(ko.x,Ao.x,Oo.x,ko.y,Ao.y,Oo.y,ko.w,Ao.w,Oo.w),Math.abs(jo.determinant())<1e-30)continue;jo.invert();let c=jo.elements,l=a.uniforms.fields;l.inv0.value.set(c[0],c[3],c[6],0),l.inv1.value.set(c[1],c[4],c[7],0),l.inv2.value.set(c[2],c[5],c[8],0),l.zRow.value.set(ko.z,Ao.z,Oo.z,0),l.wRow.value.set(ko.w,Ao.w,Oo.w,0),l.p0.value.set(wo.x,wo.y,wo.z,0),l.pu.value.set(To.x,To.y,To.z,0),l.pv.value.set(Eo.x,Eo.y,Eo.z,0);let u=a.mesh.material?.uniforms?.gain?.value??a.gain;l.nrm.value.set(Do.x,Do.y,Do.z,u),l.look.value.set(a.seam/2,o.w,this.sharpen,0);let d=1/0,f=1/0,p=-1/0,m=-1/0,h=!1;for(let[n,r]of[[0,0],[1,0],[0,1],[1,1]]){let i=Oo.w+ko.w*n+Ao.w*r;if(i<=1e-9){h=!0;break}let a=((Oo.x+ko.x*n+Ao.x*r)/i*.5+.5)*e,o=(.5-(Oo.y+ko.y*n+Ao.y*r)/i*.5)*t;d=Math.min(d,a),p=Math.max(p,a),f=Math.min(f,o),m=Math.max(m,o)}h&&(d=0,f=0,p=e,m=t),d=Math.max(0,Math.floor(d)-1),f=Math.max(0,Math.floor(f)-1),p=Math.min(e,Math.ceil(p)+1),m=Math.min(t,Math.ceil(m)+1),p-d<1||m-f<1||(a.rect[0]=d,a.rect[1]=f,a.rect[2]=p-d,a.rect[3]=m-f,a.on=i=!0)}return i}render(e,t,n){if(this.drawn=0,!this.items.length||!this._prepare(t,n))return;let r={label:`crisp screens`,colorAttachments:[{view:e,loadOp:`load`,storeOp:`store`}]};this.timestampWrites&&(r.timestampWrites=this.timestampWrites);let i=o.getEncoder().beginRenderPass(r);for(let e of this.items){if(!e.on)continue;let[r,a,o,s]=e.rect;i.setViewport(0,0,t,n,0,1),i.setScissorRect(r,a,o,s),e.pass.draw(i),this.drawn++}i.end()}};function No(e){for(;e;e=e.parent)if(e.visible===!1)return!1;return!0}function Po(e,t){let n=e.elements,r=t.x,i=t.y,a=t.z,o=n[0]*r+n[4]*i+n[8]*a,s=n[1]*r+n[5]*i+n[9]*a,c=n[2]*r+n[6]*i+n[10]*a;return Math.hypot(o,s,c)/Math.max(Math.hypot(r,i,a),1e-30)}var Fo=[60,300,180,240,120,0],Io=[0,.5,.25,.75],Lo=class{constructor(e,t,{samples:n=16,depthIsColor:r=!1}={}){this.depthTexture=e,this.depthIsColor=r,this.camera=t,this.resolutionScale=1,this.useTemporalFiltering=!1,this.uniforms=new ot(`GTAOParams`,{proj:[`mat4x4f`,new C],invProj:[`mat4x4f`,new C],resolution:[`vec2f`,new k],radius:[`f32`,.25],thickness:[`f32`,1],distanceExponent:[`f32`,1],distanceFallOff:[`f32`,1],scale:[`f32`,1],temporalDirection:[`f32`,0],temporalOffset:[`f32`,0],resolutionScaleU:[`f32`,0]},{label:`gtao`});let i=this.uniforms.fields;this.radius=i.radius,this.thickness=i.thickness,this.distanceExponent=i.distanceExponent,this.distanceFallOff=i.distanceFallOff,this.scale=i.scale,this.samples={value:n},this.target=new xr(1,1,{colors:[`r8unorm`],label:`GTAO.AO`}),this.noiseTexture=Ro(),this._currentSamples=-1,this._pass=null,this._frame=0,this._jp=new C}get texture(){return this.target.texture}getTextureNode(){return this.target.texture}setSize(e,t){e=Math.round(this.resolutionScale*e),t=Math.round(this.resolutionScale*t),this.uniforms.fields.resolutionScaleU.value=this.resolutionScale,this.uniforms.fields.resolution.value.set(e,t),this.target.setSize(e,t)}_build(){let e=this.samples.value,t=e<30?3:5,n=Math.ceil(e/t);this._pass=new Gi({label:`GTAO`,colorFormats:[`r8unorm`],bindings:{gtao:{uniform:this.uniforms},gtaoDepth:{texture:()=>this.depthTexture},gtaoNoise:{texture:this.noiseTexture}},code:`
const GTAO_DIRECTIONS: i32 = ${t};
const GTAO_STEPS: i32 = ${n};

// (a colour depth copy may mark texels negative: under the water, no AO wanted; see PostFX)
fn gtaoSampleDepthRaw( uv: vec2f ) -> f32 {
	let s = vec2i( textureDimensions( gtaoDepth ) );
	return textureLoad( gtaoDepth, clamp( vec2i( floor( uv * vec2f( s ) ) ), vec2i( 0 ), s - 1 ), 0 )${this.depthIsColor?`.x`:``};
}
fn gtaoSampleDepth( uv: vec2f ) -> f32 { return abs( gtaoSampleDepthRaw( uv ) ); }
fn gtaoLoad( p: vec2i ) -> f32 {
	let s = vec2i( textureDimensions( gtaoDepth ) );
	return abs( textureLoad( gtaoDepth, clamp( p, vec2i( 0 ), s - 1 ), 0 )${this.depthIsColor?`.x`:``} );
}
// three's getViewPosition (WebGPU coordinate system)
fn gtaoViewPosition( uv: vec2f, depth: f32 ) -> vec3f {
	let sp = vec2f( uv.x, 1.0 - uv.y ) * 2.0 - 1.0;
	let v = gtao.invProj * vec4f( sp, depth, 1.0 );
	return v.xyz / v.w;
}
fn gtaoScreenFromClip( c: vec4f ) -> vec2f {
	let s = c.xy / c.w * 0.5 + 0.5;
	return vec2f( s.x, 1.0 - s.y );
}
// three's getNormalFromDepth
fn gtaoNormalFromDepth( uv: vec2f ) -> vec3f {
	let size = vec2f( textureDimensions( gtaoDepth ) );
	let p = vec2i( uv * size );
	let c0 = gtaoLoad( p );
	let l2 = gtaoLoad( p - vec2i( 2, 0 ) ); let l1 = gtaoLoad( p - vec2i( 1, 0 ) );
	let r1 = gtaoLoad( p + vec2i( 1, 0 ) ); let r2 = gtaoLoad( p + vec2i( 2, 0 ) );
	let b2 = gtaoLoad( p + vec2i( 0, 2 ) ); let b1 = gtaoLoad( p + vec2i( 0, 1 ) );
	let t1 = gtaoLoad( p - vec2i( 0, 1 ) ); let t2 = gtaoLoad( p - vec2i( 0, 2 ) );
	let dl = abs( ( 2.0 * l1 - l2 ) - c0 );
	let dr = abs( ( 2.0 * r1 - r2 ) - c0 );
	let db = abs( ( 2.0 * b1 - b2 ) - c0 );
	let dt = abs( ( 2.0 * t1 - t2 ) - c0 );
	let ce = gtaoViewPosition( uv, c0 );
	let dpdx = select( - ce + gtaoViewPosition( uv + vec2f( 1.0 / size.x, 0.0 ), r1 ), ce - gtaoViewPosition( uv - vec2f( 1.0 / size.x, 0.0 ), l1 ), dl < dr );
	let dpdy = select( - ce + gtaoViewPosition( uv - vec2f( 0.0, 1.0 / size.y ), t1 ), ce - gtaoViewPosition( uv + vec2f( 0.0, 1.0 / size.y ), b1 ), db < dt );
	return normalize( cross( dpdx, dpdy ) );
}
fn gtaoRand( uv: vec2f ) -> f32 {
	let dt = dot( uv, vec2f( 12.9898, 78.233 ) );
	let sn = dt - PI * floor( dt / PI );
	return fract( sin( sn ) * 43758.5453 );
}

fn fragment( in: FSIn ) -> vec4f {
	let uvNode = in.uv;
	// Sidestep the nearest-rounding during depth access for the unjittered center pixel to avoid banding
	var depth: f32;
	if ( gtao.resolutionScaleU < 1.0 ) {
		let g = abs( textureGather( ${this.depthIsColor?`0, `:``}gtaoDepth, smpNearestClamp, uvNode ) );
		depth = min( min( g.x, g.y ), min( g.z, g.w ) );
	} else {
		depth = gtaoSampleDepth( uvNode );
	}
	// nothing there (sky: the depth is reversed-Z, 0 at infinity): unoccluded, and never shown
	if ( depth <= 0.0 || gtaoSampleDepthRaw( uvNode ) < 0.0 ) { return vec4f( 1.0 ); }
	let viewPosition = gtaoViewPosition( uvNode, depth );
	let viewNormal = gtaoNormalFromDepth( uvNode );
	let radius = gtao.radius;
	let invRadius = 1.0 / radius;
	let viewDir = normalize( - viewPosition );
	let clipPosition = gtao.proj * vec4f( viewPosition, 1.0 );

	// 5x5 magic square rotation noise (nearest, repeat)
	let noiseRes = vec2f( textureDimensions( gtaoNoise ) );
	let noiseUv = vec2f( uvNode.x, 1.0 - uvNode.y ) * ( gtao.resolution / noiseRes );
	let nt = vec2i( floor( fract( noiseUv ) * noiseRes ) );
	let noiseTexel = textureLoad( gtaoNoise, nt, 0 );
	let randomVec = noiseTexel.xyz * 2.0 - 1.0;
	let tangent = normalize( vec3f( randomVec.xy, 0.0 ) );
	let bitangent = vec3f( - tangent.y, tangent.x, 0.0 );
	let kernelMatrix = mat3x3f( tangent, bitangent, vec3f( 0.0, 0.0, 1.0 ) );

	let invSteps = 1.0 / f32( GTAO_STEPS );
	var ao = 0.0;
	// Per-step phase jitter for spatio-temporal decorrelation.
	let noiseJitterIdx = gtao.temporalDirection * 0.02;
	let stepJitter = interleavedGradientNoise( in.pos.xy + gtao.temporalOffset ) + gtaoRand( ( uvNode + noiseJitterIdx ) * 2.0 - 1.0 );

	// Each iteration analyzes one vertical "slice" of the 3D space around the fragment.
	for ( var i = 0; i < GTAO_DIRECTIONS; i++ ) {
		let angle = f32( i ) / f32( GTAO_DIRECTIONS ) * PI + gtao.temporalDirection;
		let sampleDir = kernelMatrix * vec3f( cos( angle ), sin( angle ), 0.0 );
		let clipDirRadius = gtao.proj * vec4f( sampleDir, 0.0 ) * radius;
		let sliceBitangent = normalize( cross( sampleDir, viewDir ) );
		let sliceTangent = cross( sliceBitangent, viewDir );
		// Project the view normal onto the slice plane (remove component along sliceBitangent).
		// The unnormalized length is the foreshortening weight applied at slice integration.
		// (Activision GTAO paper, Section 3.2 "Per-pixel sampling".)
		let projNRaw = viewNormal - sliceBitangent * dot( viewNormal, sliceBitangent );
		let projNLen = length( projNRaw );
		let projN = projNRaw / max( projNLen, 0.0001 );
		// gamma: angle of projN within the slice plane, signed by the tangent direction.
		let nSin = dot( projN, sliceTangent );
		let nCos = clamp( dot( projN, viewDir ), 0.0, 1.0 );
		let signNSin = select( -1.0, 1.0, nSin >= 0.0 );
		let angleN = signNSin * acos( nCos );
		let tangentToNormalInSlice = cross( projN, sliceBitangent );
		let cosHorizon = dot( viewDir, tangentToNormalInSlice );
		var cosHorizons = vec2f( cosHorizon, - cosHorizon );
		// For each slice, the inner loop performs ray marching to find the horizons.
		for ( var j = 0; j < GTAO_STEPS; j++ ) {
			// Quadratic step distribution ( sampleDist = t^2 ) concentrates samples in the
			// near-field. (Blender's Eevee adaptation)
			let t = ( f32( j ) + 1.0 + stepJitter ) * invSteps;
			let sampleDist = t * t;
			let clipOffset = clipDirRadius * sampleDist;
			// The loop marches in two opposite directions (x and y) along the slice's line to find the horizon on both sides.
			// x
			let sampleScreenPositionX = gtaoScreenFromClip( clipPosition + clipOffset );
			let sampleDepthX = gtaoSampleDepth( sampleScreenPositionX );
			let viewDeltaX = gtaoViewPosition( sampleScreenPositionX, sampleDepthX ) - viewPosition;
			let lenX = length( viewDeltaX );
			// Manual normalize guards against zero-length delta.
			let sHX = dot( viewDir, viewDeltaX ) / max( lenX, 0.0001 );
			// Sphere falloff: ( dist / radius )^2 fades the sample's horizon contribution
			// back toward the prior horizon as it approaches the radius boundary.
			// (squared variant of the paper's near-field attenuation;
			// Activision GTAO paper, Section 4.3 "Bounding the sampling area")
			let distFacX = min( lenX * invRadius, 1.0 );
			let distFacSqX = distFacX * distFacX;
			if ( abs( viewDeltaX.z ) < gtao.thickness ) {
				cosHorizons.x = mix( max( cosHorizons.x, sHX ), cosHorizons.x, distFacSqX );
			}
			// y
			let sampleScreenPositionY = gtaoScreenFromClip( clipPosition - clipOffset );
			let sampleDepthY = gtaoSampleDepth( sampleScreenPositionY );
			let viewDeltaY = gtaoViewPosition( sampleScreenPositionY, sampleDepthY ) - viewPosition;
			let lenY = length( viewDeltaY );
			let sHY = dot( viewDir, viewDeltaY ) / max( lenY, 0.0001 );
			let distFacY = min( lenY * invRadius, 1.0 );
			let distFacSqY = distFacY * distFacY;
			if ( abs( viewDeltaY.z ) < gtao.thickness ) {
				cosHorizons.y = mix( max( cosHorizons.y, sHY ), cosHorizons.y, distFacSqY );
			}
		}
		// Cosine-weighted inner integral, closed-form (Activision GTAO paper, Eq. 7).
		// Per horizon h_i:    term_i = -cos( 2 h_i - gamma ) + cos( gamma ) + 2 h_i sin( gamma )
		// The 0.25 factor is 1/2 (integral normalization) x 1/2 (averaging the two horizons).
		// In this slice setup sliceTangent = cross( sliceBitangent, viewDir ) works out
		// opposite to sampleDir, so the +sampleDir samples (cosHorizons.x) live on the
		// -T side of the slice and -sampleDir samples (cosHorizons.y) on the +T side.
		// gamma is signed by +T (sliceTangent), so hPos must read from cosHorizons.y.
		let hPos = acos( clamp( cosHorizons.y, -1.0, 1.0 ) );
		let hNeg = - acos( clamp( cosHorizons.x, -1.0, 1.0 ) );
		let termPos = - cos( hPos * 2.0 - angleN ) + nCos + hPos * 2.0 * nSin;
		let termNeg = - cos( hNeg * 2.0 - angleN ) + nCos + hNeg * 2.0 * nSin;
		let a = ( termPos + termNeg ) * 0.25;
		// |projN| is the foreshortening weight from the per-slice normal projection.
		ao += projNLen * a;
	}
	ao = clamp( ao / f32( GTAO_DIRECTIONS ), 0.0, 1.0 );
	ao = pow( ao, gtao.scale );
	return vec4f( ao, 0.0, 0.0, 1.0 );
}
`}),this._currentSamples=e}render(){let e=this.uniforms.fields;if(this.useTemporalFiltering===!0){let t=this._frame++;e.temporalDirection.value=Fo[t%6]/360,e.temporalOffset.value=Io[t%4]}else e.temporalDirection.value=0,e.temporalOffset.value=1;this.samples.value!==this._currentSamples&&this._build();let t=Jn.fields,n=t.jitter.value;this._jp.makeTranslation(n.x,n.y,0).multiply(t.proj.value),e.proj.value.copy(this._jp),e.invProj.value.copy(this._jp).invert(),this._pass.render({colorViews:[this.target.texture],clear:[1,1,1,1]})}};function Ro(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=zo(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new m(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}return new N({label:`GTAO.noise`,width:t,height:t,format:`rgba8unorm`,data:i,sampler:`nearestRepeat`})}function zo(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}async function Bo(e,t){if(globalThis.__assetImage)return globalThis.__assetImage(e,t);let n=await createImageBitmap(new Blob([e],{type:t}),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=new OffscreenCanvas(n.width,n.height).getContext(`2d`,{willReadFrequently:!0});r.drawImage(n,0,0);let i=n.width,a=n.height,o=r.getImageData(0,0,i,a).data;return n.close&&n.close(),{data:new Uint8Array(o.buffer,o.byteOffset,o.byteLength),width:i,height:a}}var Vo=[0,0,0,0],Ho=`
fn aaIn( uv: vec2f ) -> vec3f { return textureSampleLevel( aaSrc, smpLinearClamp, uv, 0.0 ).rgb; }
// display-like value for edge detection: exposed, Reinhard on the max channel, square root
fn aaP( c: vec3f ) -> vec3f {
	let e = max( c, vec3f( 0.0 ) ) * aaExposure[ 0 ] * frame.exposure;
	return sqrt( e / ( 1.0 + max( e.r, max( e.g, e.b ) ) ) );
}
fn aaLuma( uv: vec2f ) -> f32 { return dot( aaP( aaIn( uv ) ), vec3f( 0.3, 0.59, 0.11 ) ); }
`,Uo=class{constructor({src:e,exposure:t}){this.src=e,this.exposure=t,this.edges=new xr(1,1,{colors:[`rgba8unorm`],label:`smaaEdges`}),this.weights=new xr(1,1,{colors:[`rgba8unorm`],label:`smaaWeights`}),this.area=null,this.search=null,this._passes=null,this._load()}async _load(){let e=async(e,t)=>{let n=await Bo(new Uint8Array(await(await fetch(`./textures/smaa/`+e)).arrayBuffer()),`image/png`);return new N({label:t,width:n.width,height:n.height,format:`rgba8unorm`,data:n.data})};try{[this.area,this.search]=await Promise.all([e(`area.png`,`smaaArea`),e(`search.png`,`smaaSearch`)])}catch(e){console.warn(`SMAA textures failed to load`,e)}}_build(){let e={aaSrc:{texture:this.src},aaExposure:{storage:this.exposure,access:`read`}},t=new Gi({label:`AA none`,colorFormats:[`rgba16float`],bindings:{aaSrc:{texture:this.src}},code:`fn fragment( in: FSIn ) -> vec4f { return textureSampleLevel( aaSrc, smpLinearClamp, in.uv, 0.0 ); }`}),n=new Gi({label:`FXAA`,colorFormats:[`rgba16float`],bindings:e,code:Ho+`
fn fragment( in: FSIn ) -> vec4f {
	var FXAA_STEPS = array<f32, 6>( 1.0, 1.5, 2.0, 2.0, 2.0, 4.0 );
	let uv = in.uv;
	let ts = 1.0 / vec2f( textureDimensions( aaSrc ) );
	let m = aaLuma( uv );
	let n = aaLuma( uv + ts * vec2f( 0.0, -1.0 ) ); let e = aaLuma( uv + ts * vec2f( 1.0, 0.0 ) );
	let s = aaLuma( uv + ts * vec2f( 0.0, 1.0 ) ); let w = aaLuma( uv + ts * vec2f( -1.0, 0.0 ) );
	let ne = aaLuma( uv + ts * vec2f( 1.0, -1.0 ) ); let nw = aaLuma( uv + ts * vec2f( -1.0, -1.0 ) );
	let se = aaLuma( uv + ts * vec2f( 1.0, 1.0 ) ); let sw = aaLuma( uv + ts * vec2f( -1.0, 1.0 ) );
	let highest = max( max( max( s, e ), max( n, w ) ), m );
	let lowest = min( min( min( s, e ), min( n, w ) ), m );
	let contrast = highest - lowest;
	if ( contrast < max( 0.0312, 0.063 * highest ) ) { return vec4f( aaIn( uv ), 1.0 ); }

	// sub-pixel blend
	var f = ( 2.0 * ( s + e + n + w ) + ( se + sw + ne + nw ) ) / 12.0;
	f = clamp( abs( f - m ) / max( contrast, 1e-6 ), 0.0, 1.0 );
	let bf = smoothstep( 0.0, 1.0, f );
	let pixelBlend = bf * bf;

	// edge orientation and the side the edge lies on
	let horizontal = abs( s + n - 2.0 * m ) * 2.0 + abs( se + ne - 2.0 * e ) + abs( sw + nw - 2.0 * w );
	let vertical = abs( e + w - 2.0 * m ) * 2.0 + abs( se + sw - 2.0 * s ) + abs( ne + nw - 2.0 * n );
	let isH = horizontal >= vertical;
	let pL = select( e, s, isH ); let nL = select( w, n, isH );
	let pG = abs( pL - m ); let nG = abs( nL - m );
	var pixelStep = select( ts.x, ts.y, isH );
	var oppL = pL; var grad = pG;
	if ( pG < nG ) { pixelStep = - pixelStep; oppL = nL; grad = nG; }

	// walk along the edge both ways to its ends
	var uvEdge = uv;
	var edgeStep = vec2f( 0.0, ts.y );
	if ( isH ) { uvEdge.y += pixelStep * 0.5; edgeStep = vec2f( ts.x, 0.0 ); } else { uvEdge.x += pixelStep * 0.5; }
	let edgeL = ( m + oppL ) * 0.5;
	let gt = grad * 0.25;
	var puv = uvEdge + edgeStep * FXAA_STEPS[ 0 ];
	var pD = aaLuma( puv ) - edgeL;
	var pEnd = abs( pD ) >= gt;
	for ( var i = 1; i < 6 && ! pEnd; i++ ) { puv += edgeStep * FXAA_STEPS[ i ]; pD = aaLuma( puv ) - edgeL; pEnd = abs( pD ) >= gt; }
	if ( ! pEnd ) { puv += edgeStep * 8.0; }
	var nuv = uvEdge - edgeStep * FXAA_STEPS[ 0 ];
	var nD = aaLuma( nuv ) - edgeL;
	var nEnd = abs( nD ) >= gt;
	for ( var i = 1; i < 6 && ! nEnd; i++ ) { nuv -= edgeStep * FXAA_STEPS[ i ]; nD = aaLuma( nuv ) - edgeL; nEnd = abs( nD ) >= gt; }
	if ( ! nEnd ) { nuv -= edgeStep * 8.0; }
	let pDist = select( puv.y - uv.y, puv.x - uv.x, isH );
	let nDist = select( uv.y - nuv.y, uv.x - nuv.x, isH );
	let shortest = min( pDist, nDist );
	let deltaSign = select( nD >= 0.0, pD >= 0.0, pDist <= nDist );
	let edgeBlend = select( 0.5 - shortest / ( pDist + nDist ), 0.0, deltaSign == ( m - edgeL >= 0.0 ) );

	let fb = max( pixelBlend, edgeBlend );
	var fuv = uv;
	if ( isH ) { fuv.y += pixelStep * fb; } else { fuv.x += pixelStep * fb; }
	return vec4f( aaIn( fuv ), 1.0 );
}
`});this._passes={none:t,fxaa:n}}_buildSMAA(){let e=new Gi({label:`SMAA edges`,colorFormats:[`rgba8unorm`],bindings:{aaSrc:{texture:this.src},aaExposure:{storage:this.exposure,access:`read`}},code:Ho+`
fn smaaDelta( a: vec3f, b: vec3f ) -> f32 { let t = abs( a - b ); return max( t.r, max( t.g, t.b ) ); }
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let px = 1.0 / vec2f( textureDimensions( aaSrc ) );
	let C = aaP( aaIn( uv ) );
	var delta = vec4f( smaaDelta( C, aaP( aaIn( uv + vec2f( - px.x, 0.0 ) ) ) ), smaaDelta( C, aaP( aaIn( uv + vec2f( 0.0, - px.y ) ) ) ), 0.0, 0.0 );
	var edges = step( vec2f( 0.1 ), delta.xy );
	if ( dot( edges, vec2f( 1.0 ) ) == 0.0 ) { return vec4f( 0.0 ); }
	delta.z = smaaDelta( C, aaP( aaIn( uv + vec2f( px.x, 0.0 ) ) ) );
	delta.w = smaaDelta( C, aaP( aaIn( uv + vec2f( 0.0, px.y ) ) ) );
	var maxDelta = max( max( delta.x, delta.y ), max( delta.z, delta.w ) );
	let dLL = smaaDelta( C, aaP( aaIn( uv + vec2f( - 2.0 * px.x, 0.0 ) ) ) );
	let dTT = smaaDelta( C, aaP( aaIn( uv + vec2f( 0.0, - 2.0 * px.y ) ) ) );
	maxDelta = max( maxDelta, max( dLL, dTT ) );
	// local contrast adaptation
	edges *= step( vec2f( 0.5 * maxDelta ), delta.xy );
	return vec4f( edges, 0.0, 0.0 );
}
`}),t=new Gi({label:`SMAA weights`,colorFormats:[`rgba8unorm`],bindings:{aaEdges:{texture:()=>this.edges.texture},aaArea:{texture:()=>this.area},aaSearch:{texture:()=>this.search}},code:`
const SMAA_STEPS: i32 = 8;
fn smaaE( uv: vec2f ) -> vec2f { return textureSampleLevel( aaEdges, smpLinearClamp, uv, 0.0 ).rg; }
fn smaaSearchLength( e: vec2f, bias: f32, scale: f32 ) -> f32 {
	return 255.0 * textureSampleLevel( aaSearch, smpNearestClamp, vec2f( bias + e.x * scale, e.y ), 0.0 ).r;
}
fn smaaArea( dist: vec2f, e1: f32, e2: f32, offset: f32 ) -> vec2f {
	let ps = vec2f( 1.0 / 160.0, 1.0 / 560.0 );
	var tc = ps * ( 16.0 * round( 4.0 * vec2f( e1, e2 ) ) + dist ) + 0.5 * ps;
	tc.y += offset / 7.0;
	return textureSampleLevel( aaArea, smpLinearClamp, tc, 0.0 ).rg;
}
fn smaaXLeft( tc: vec2f, end: f32, inv: vec2f ) -> f32 {
	var e = vec2f( 0.0, 1.0 ); var c = tc;
	for ( var i = 0; i < SMAA_STEPS; i++ ) {
		e = smaaE( c ); c.x -= 2.0 * inv.x;
		if ( c.x <= end || e.y <= 0.8281 || e.x != 0.0 ) { break; }
	}
	c.x += 0.25 * inv.x + inv.x + 2.0 * inv.x;
	return c.x - inv.x * smaaSearchLength( e, 0.0, 0.5 );
}
fn smaaXRight( tc: vec2f, end: f32, inv: vec2f ) -> f32 {
	var e = vec2f( 0.0, 1.0 ); var c = tc;
	for ( var i = 0; i < SMAA_STEPS; i++ ) {
		e = smaaE( c ); c.x += 2.0 * inv.x;
		if ( c.x >= end || e.y <= 0.8281 || e.x != 0.0 ) { break; }
	}
	c.x -= 0.25 * inv.x + inv.x + 2.0 * inv.x;
	return c.x + inv.x * smaaSearchLength( e, 0.5, 0.5 );
}
fn smaaYUp( tc: vec2f, end: f32, inv: vec2f ) -> f32 {
	var e = vec2f( 1.0, 0.0 ); var c = tc;
	for ( var i = 0; i < SMAA_STEPS; i++ ) {
		e = smaaE( c ); c.y -= 2.0 * inv.y;
		if ( c.y <= end || e.x <= 0.8281 || e.y != 0.0 ) { break; }
	}
	c.y += 0.25 * inv.y + inv.y + 2.0 * inv.y;
	return c.y - inv.y * smaaSearchLength( e.yx, 0.0, 0.5 );
}
fn smaaYDown( tc: vec2f, end: f32, inv: vec2f ) -> f32 {
	var e = vec2f( 1.0, 0.0 ); var c = tc;
	for ( var i = 0; i < SMAA_STEPS; i++ ) {
		e = smaaE( c ); c.y += 2.0 * inv.y;
		if ( c.y >= end || e.x <= 0.8281 || e.y != 0.0 ) { break; }
	}
	c.y -= 0.25 * inv.y + inv.y + 2.0 * inv.y;
	return c.y + inv.y * smaaSearchLength( e.yx, 0.5, 0.5 );
}
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let inv = 1.0 / vec2f( textureDimensions( aaEdges ) );
	let pix = uv / inv;
	let o0 = vec4f( uv, uv ) + vec4f( inv, inv ) * vec4f( -0.25, -0.125, 1.25, -0.125 );
	let o1 = vec4f( uv, uv ) + vec4f( inv, inv ) * vec4f( -0.125, -0.25, -0.125, 1.25 );
	let o2 = vec4f( o0.xz, o1.yw ) + vec4f( -2.0, 2.0, -2.0, 2.0 ) * vec4f( inv.xx, inv.yy ) * f32( SMAA_STEPS );
	var w = vec4f( 0.0 );
	let e = smaaE( uv );
	if ( e.y > 0.0 ) {
		// edge at north: distances to its ends left and right, and the crossing edges there
		let xl = smaaXLeft( o0.xy, o2.x, inv );
		let e1 = textureSampleLevel( aaEdges, smpLinearClamp, vec2f( xl, o1.y ), 0.0 ).r;
		let xr = smaaXRight( o0.zw, o2.y, inv );
		let d = vec2f( xl, xr ) / inv.x - pix.x;
		let e2 = textureSampleLevel( aaEdges, smpLinearClamp, vec2f( xr + inv.x, o1.y ), 0.0 ).r;
		let a = smaaArea( sqrt( abs( d ) ), e1, e2, 0.0 );
		w = vec4f( a, w.zw );
	}
	if ( e.x > 0.0 ) {
		// edge at west: up and down
		let yu = smaaYUp( o1.xy, o2.z, inv );
		let e1 = textureSampleLevel( aaEdges, smpLinearClamp, vec2f( o0.x, yu ), 0.0 ).g;
		let yd = smaaYDown( o1.zw, o2.w, inv );
		let d = vec2f( yu, yd ) / inv.y - pix.y;
		let e2 = textureSampleLevel( aaEdges, smpLinearClamp, vec2f( o0.x, yd + inv.y ), 0.0 ).g;
		let a = smaaArea( sqrt( abs( d ) ), e1, e2, 0.0 );
		w = vec4f( w.xy, a );
	}
	return w;
}
`}),n=new Gi({label:`SMAA blend`,colorFormats:[`rgba16float`],bindings:{aaSrc:{texture:this.src},aaWeights:{texture:()=>this.weights.texture}},code:`
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let inv = 1.0 / vec2f( textureDimensions( aaWeights ) );
	let w0 = textureSampleLevel( aaWeights, smpLinearClamp, uv, 0.0 );
	let a = vec4f( w0.x, textureSampleLevel( aaWeights, smpLinearClamp, uv + vec2f( 0.0, inv.y ), 0.0 ).y,
		w0.z, textureSampleLevel( aaWeights, smpLinearClamp, uv + vec2f( inv.x, 0.0 ), 0.0 ).w );
	let C = textureSampleLevel( aaSrc, smpLinearClamp, uv, 0.0 );
	if ( dot( a, vec4f( 1.0 ) ) < 1e-5 ) { return C; }
	// the line with the largest weight through each direction; the stronger direction wins
	var off = vec2f( select( - a.z, a.w, a.w > a.z ), select( - a.x, a.y, a.y > a.x ) );
	if ( abs( off.x ) > abs( off.y ) ) { off.y = 0.0; } else { off.x = 0.0; }
	let Cop = textureSampleLevel( aaSrc, smpLinearClamp, uv + sign( off ) * inv, 0.0 );
	return mix( C, Cop, max( abs( off.x ), abs( off.y ) ) );
}
`});Object.assign(this._passes,{edges:e,weights:t,blend:n}),this._smaa=!0}render(e,t){this._passes||this._build();let n=this._passes;if(e===`smaa`&&this.area&&this.search){this._smaa||this._buildSMAA();let e=typeof this.src==`function`?this.src():this.src;this.edges.setSize(e.width,e.height),this.weights.setSize(e.width,e.height),n.edges.render({colorViews:[this.edges.texture],clear:Vo}),n.weights.render({colorViews:[this.weights.texture],clear:Vo}),n.blend.render({colorViews:[t],clear:Vo})}else e===`fxaa`||e===`smaa`?n.fxaa.render({colorViews:[t],clear:Vo}):n.none.render({colorViews:[t],clear:Vo})}};new m,new en,new cn,new C,new C;var Wo={OPAQUE:0,WATER:1,TRANSPARENT:2,REFLECT_ONLY:3},Go=class{constructor(e){this.post=e,this._enabled=!0,this.meshes=[],this.scene=null,this.meshRenderer=null,this.camera=null,this.block=Yn(`holoView`),this.target=new xr(1,1,{colors:[`rgba16float`],label:`holo (output res)`}),this.depth=new N({label:`holo depth`,format:`depth32float`,usage:[`render`,`sample`]}),this.none=new N({label:`holo (none)`,width:1,height:1,format:`rgba16float`,usage:[`sample`,`copyDst`],data:new Uint16Array(4)}),this.drawn=!1,this.timestampWrites=null,this._depthPass=new Gi({label:`holo depth up`,colorFormats:[],depthFormat:`depth32float`,depthCompare:`always`,depthWrite:!0,bindings:{hoSceneDepth:{texture:()=>e.depth}},code:`
struct DepthOut { @builtin( frag_depth ) depth: f32 };
@fragment fn fs( in: FSIn ) -> DepthOut {
	let si = vec2f( textureDimensions( hoSceneDepth ) );
	let so = vec2f( frame.outputResolution );
	let p = clamp( vec2i( floor( in.pos.xy * si / so ) ), vec2i( 0 ), vec2i( si ) - 1 );
	var o: DepthOut;
	o.depth = textureLoad( hoSceneDepth, p, 0 );
	return o;
}
`})}set({meshes:e,scene:t,meshRenderer:n,camera:r}){this.meshes=e,this.scene=t,this.meshRenderer=n,this.camera=r,this.enabled=this._enabled}get enabled(){return this._enabled}set enabled(e){this._enabled=e;for(let t of this.meshes)t.layers.set(e?7:Wo.TRANSPARENT)}get texture(){return this.drawn?this.target.texture:this.none}_visible(){for(let e of this.meshes){let t=e,n=!0;for(;t;){if(t.visible===!1){n=!1;break}t=t.parent}if(n)return!0}return!1}render(e,t){if(this.drawn=!1,!this.enabled||!this.meshes.length||!this._visible())return;this.target.setSize(e,t),this.depth.resize(e,t);let n=this.depth.view({dimension:`2d`,mipLevelCount:1});this._depthPass.render({colorViews:[],depthView:n}),nr(this.camera,e,t,{block:this.block}),this.meshRenderer.render(this.scene,{label:`holo (output res)`,camera:this.camera,kind:`color`,late:!0,frameBlock:this.block,colorViews:[this.target.texture.view()],colorFormats:[`rgba16float`],clearColors:[[0,0,0,0]],depthView:n,depthFormat:`depth32float`,clearDepth:null,layerMask:128,timestampWrites:this.timestampWrites||void 0}),this.drawn=!0}},L=Math.PI/180,Ko=.33,qo=3.2,Jo=[{p:[-48,-12],r:5},{p:[0,-17],r:30},{p:[48,-12],r:5},{p:[56,33],r:14},{p:[0,41],r:30},{p:[-56,33],r:14}],Yo=-7*Math.PI/180;function Xo(e){let t=Math.min(1,e||1),n=Math.min(105,2*Math.atan(Math.tan(40*Math.PI/180)/t)*180/Math.PI),r=Math.min(1,Math.max(0,(.9-t)/.35));return r=r*r*(3-2*r),{fov:n+(76-n)*r,pitch:Yo*r}}function Zo(e,t,n=new m){let r=e*L,i=t*L;return n.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}var Qo=-.27,$o=-.3,es=.3,ts=e=>-1+e/1.3*.16*(e/1.3),ns=(e,t)=>ts(e)+.04+($o-t)*es,rs=(e,t,n=new m)=>n.set(-.32*e/1.69,es,1).normalize(),is=1.49,as=Math.tan(40*L);function os(e,t,n=new m){let r=(e-800)/800*is,i=(405-t)/405*as,a=1;for(let e=0;e<12;e++)a=-ns(r*a,i*a);return n.set(r*a,i*a,-a)}function ss(e,t,n,r,i=.004){let a=os(e,t),o=os(e-n/2,t),s=os(e+n/2,t),c=o.distanceTo(s),l=rs(a.x,a.y),u=new m().subVectors(s,o);u.addScaledVector(l,-u.dot(l)).normalize();let d=new m().crossVectors(l,u).normalize();return a.addScaledVector(l,i),{center:a,right:u,up:d,normal:l,w:c,h:c/r}}var cs={worlds:[1032,480],nav:[1016,296],flight:[616,352],galaxy:[600,344],clocks:[1192,248],mars:[752,552]},ls={clocks:[795.5,449,232],nav:[795.5,510.5,200],worlds:[786,612,204],flight:[550,586,122],galaxy:[1033,590,116]},R={h:1.33,d:.16,slab:.21,gap:.004,base:new m(1.15,-1.66,-1.25),normal:new m,right:new m,screenTop:.08,screenBottom:.08+.369/1.33};R.normal.set(-R.base.x,0,-R.base.z).normalize(),R.right.set(R.normal.z,0,-R.normal.x),R.pitch=R.slab+R.gap;var us={x:3.327,z:8,y0:-.8,w:.9,h:2.12};function ds(e){let t=us;return{center:new m(t.x-e.x,t.y0+t.h/2-e.y,t.z-e.z),right:new m(0,0,1),up:new m(0,1,0),normal:new m(-1,0,0),w:t.w,h:t.h}}function fs(){let e={};for(let t in ls){let[n,r,i]=ls[t];e[t]=ss(n,r,i,cs[t][0]/cs[t][1])}let t=(R.screenBottom-R.screenTop)*R.h,n=t*cs.mars[0]/cs.mars[1],r=R.base.y+R.h*(1-(R.screenTop+R.screenBottom)/2),i=R.base.clone().addScaledVector(R.normal,R.d/2+.003);return i.y=r,e.mars={center:i,right:R.right.clone(),up:new m(0,1,0),normal:R.normal.clone(),w:n,h:t},e}var ps=[{x:558,y:632,cols:3,rows:3,seed:1},{x:930,y:633,cols:4,rows:3,seed:2},{x:704,y:548,cols:7,rows:1,seed:3,pitchPx:30.5},{x:366,y:534,cols:6,rows:1,seed:4,pitchPx:30},{x:1006,y:541,cols:4,rows:1,seed:5,pitchPx:30}],ms={base:new m(0,-1.66,3.3),yaw:Math.PI/2,top:.88,w:1.4,l:2.5,rail:.14,railH:.035,holoY:.2,holoUp:.36,ceil:2.36,volBot:.03,volTop:2.06,fitR:.95},hs={bridge:[-12.5,-8.7,12.5,5.8],corridor:[-1.5,5.8,1.5,17.6],crew:[-4.5,5.8,-1.5,13.8],systems:[1.5,5.8,4.5,13.8],portStore:[-4.5,13.8,-1.5,17.6],stbdStore:[1.5,13.8,4.5,17.6],engineering:[-4.5,17.6,4.5,21.1],aft:[-4.5,21.1,4.5,23.4]},gs=[-1.2,2.6],_s=[[-6.4,5.6],[5.9,17.5],[17.7,21],[21.2,23]],vs=[1,.44,.055],ys=[..._s.flatMap(([e,t])=>[-1,1].map(n=>({a:[n*1.12,-.94,e],b:[n*1.12,-.94,t],col:vs,k:.22,n:[0,1,0],soft:.08,range:1.8}))),...[-1,1].map(e=>({a:[e*2.5,.9,18.75],b:[e*2.5,.9,19.65],col:vs,k:.3,n:[-e,0,0],soft:.06,range:2.2})),{a:[3.33,.02,9.05],b:[3.33,.02,11.15],col:vs,k:.25,n:[-1,0,0],soft:.06,range:2},{a:[3.3,1.36,7.7],b:[3.3,1.36,8.3],col:[.25,1,.45],k:.35,n:[-1,0,0],soft:.04,range:2.2,led:!0}],bs={base:new m(3.35,-1.66,.55),yaw:22*L,eye:new m(0,1.66,-.2),deskY:.98,deskIn:.36,deskOut:1.22,deskSpan:60*L,pitch:-6*L,yawLim:72*L,pitchMin:-55*L,pitchMax:40*L,sitR:1.9,canvas:{spectrum:[640,360],eoir:[400,400],radio:[640,360],target:[640,120]},screens:{spectrum:[-28.5,-7,1.05,.58],eoir:[0,-8,1.05,.4],radio:[28.5,-7,1.05,.58],target:[0,-27,.82,.6]},dish:[47,-30,.8]},xs=[`spectrum`,`eoir`,`radio`,`target`];function Ss(){let e=bs.yaw,t=new m(Math.cos(e),0,Math.sin(e)),n=new m(-Math.sin(e),0,Math.cos(e)),r=new m(0,1,0);return{right:t,up:r,back:n,at:(e,i,a,o=new m)=>o.copy(bs.base).addScaledVector(t,e).addScaledVector(r,i).addScaledVector(n,a)}}function Cs(e,t,n){let r=bs.eye,i=e*L,a=t*L;return[r.x+n*Math.sin(i)*Math.cos(a),r.y+n*Math.sin(a),r.z-n*Math.cos(i)*Math.cos(a)]}function ws(){let e=Ss(),t=bs,n={};for(let r of xs){let[i,a,o,s]=t.screens[r],[c,l]=t.canvas[r],u=i*L,d=a*L,f=e.at(...Cs(i,a,o)),p=new m().addScaledVector(e.right,Math.sin(u)*Math.cos(d)).addScaledVector(e.up,Math.sin(d)).addScaledVector(e.back,-Math.cos(u)*Math.cos(d)).clone().negate(),h=new m().addScaledVector(e.right,Math.cos(u)).addScaledVector(e.back,Math.sin(u)).normalize(),g=new m().crossVectors(p,h).normalize();n[`sci_`+r]={center:f,right:h,up:g,normal:p,w:s,h:s*l/c}}return n}function Ts(){return{eye:Ss().at(bs.eye.x,bs.eye.y,bs.eye.z),yaw:-bs.yaw}}var Es=1/48,Ds=new m,Os=.004,ks=1/300,As=[0,0,0,0],js=`
fn RRTAndODTFit( v: vec3f ) -> vec3f {
	let a = v * ( v + 0.0245786 ) - 0.000090537;
	let b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
fn acesFilmicToneMapping( colorIn: vec3f, exposure: f32 ) -> vec3f {
	let ACESInputMat = transpose( mat3x3f(
		0.59719, 0.35458, 0.04823,
		0.07600, 0.90834, 0.01566,
		0.02840, 0.13383, 0.83777 ) );
	let ACESOutputMat = transpose( mat3x3f(
		1.60475, -0.53108, -0.07367,
		-0.10208, 1.10813, -0.00605,
		-0.00327, -0.07276, 1.07602 ) );
	var color = colorIn * exposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return clamp( color, vec3f( 0.0 ), vec3f( 1.0 ) );
}

fn tm( c: vec3f ) -> vec3f { return c / ( max( c.r, max( c.g, c.b ) ) + 1.0 ); }
// integer hash (per pixel and frame) -> [0, 1)
fn postHash( p: vec2u, f: u32 ) -> f32 {
	var x = p.x * 1664525u + p.y * 1013904223u + f * 2654435761u;
	x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; x ^= x >> 16u;
	return f32( x >> 8u ) / 16777216.0;
}

fn bloomAt( uv: vec2f ) -> vec3f { return textureSampleLevel( postBloom, smpLinearClamp, uv, 0.0 ).rgb * post.bloom; }

// Lens glare, in HDR before the tonemap. A veil: the two widest thresholded bloom levels, faintly. Streaks: the four arms of a
// diffraction cross ( up, down, left, right ) gathered from the quarter resolution bloom level, only from sources the picture
// shows well over white, falling off fast. Low intensity, no ghosts.
fn glareAt( uv: vec2f ) -> vec3f {
	let veil = ( textureSampleLevel( postVeilA, smpLinearClamp, uv, 0.0 ).rgb + textureSampleLevel( postVeilB, smpLinearClamp, uv, 0.0 ).rgb ) * 0.5 * post.veil;
	var arms = vec3f( 0.0 );
	if ( post.streak > 0.0 ) {
		let texel = 1.0 / vec2f( textureDimensions( postStreakSrc ) );
		let e = postExposure[ 0 ];
		var offs = array<f32, 6>( 1.5, 3.0, 5.0, 8.0, 12.0, 18.0 );
		for ( var i = 0; i < 6; i++ ) {
			let o = offs[ i ];
			let w = exp( - o * 0.2 );
			let a = textureSampleLevel( postStreakSrc, smpLinearClamp, uv + vec2f( o, 0.0 ) * texel, 0.0 ).rgb;
			let b = textureSampleLevel( postStreakSrc, smpLinearClamp, uv - vec2f( o, 0.0 ) * texel, 0.0 ).rgb;
			let c = textureSampleLevel( postStreakSrc, smpLinearClamp, uv + vec2f( 0.0, o ) * texel, 0.0 ).rgb;
			let d = textureSampleLevel( postStreakSrc, smpLinearClamp, uv - vec2f( 0.0, o ) * texel, 0.0 ).rgb;
			arms += ( a * smoothstep( 1.0, 4.0, luminance( a ) * e ) + b * smoothstep( 1.0, 4.0, luminance( b ) * e )
				+ c * smoothstep( 1.0, 4.0, luminance( c ) * e ) + d * smoothstep( 1.0, 4.0, luminance( d ) * e ) ) * w;
		}
		arms *= post.streak * 0.25;
	}
	return veil + arms;
}

// Filmic tone map with a hue-keeping highlight shoulder. Per channel ACES alone drives every channel of a very bright
// colour to 1, so a blue-white 15 000 K disk and an orange 4500 K one both end as flat white. Here the ACES curve is also
// applied to the largest channel only and the colour is scaled to match ( the hue survives ), the two are blended by how
// bright the pixel is, and the last stretch toward white is a gentle desaturation instead of a clip: a very bright blue-white
// keeps a blue tint, and the streaks in the hot region stay in the shoulder of the curve.
fn filmicTone( c: vec3f, exposure: f32 ) -> vec3f {
	let ch = acesFilmicToneMapping( c, exposure );
	let n = max( max( c.r, c.g ), c.b );
	let tn = acesFilmicToneMapping( vec3f( n ), exposure ).x;
	let hp = c * ( tn / max( n, 1e-6 ) );
	let k = smoothstep( 0.15, 1.5, n * exposure / 0.6 ) * 0.85;
	var o = mix( ch, hp, k );
	let l = luminance( o );
	o = mix( o, vec3f( l ), 0.22 * smoothstep( 0.7, 1.0, tn ) );
	return clamp( o, vec3f( 0.0 ), vec3f( 1.0 ) );
}

// the HUD's own contribution at this pixel ( the resolved image with the HUD minus the one without )
// the chart table's hologram, drawn at output resolution outside the upscale ( HoloOverlay ), HDR, added before the grade
fn holoAt( uv: vec2f ) -> vec3f { return textureSampleLevel( postHolo, smpLinearClamp, uv, 0.0 ).rgb; }
fn postHudDelta( uv: vec2f ) -> vec3f {
	let ipx = clamp( vec2i( uv * vec2f( textureDimensions( postResolved ) ) ), vec2i( 0 ), vec2i( textureDimensions( postResolved ) ) - 1 );
	return textureLoad( postResolved, ipx, 0 ).rgb - textureLoad( postPlain, ipx, 0 ).rgb;
}

// exposure, grade, vignette, grain, tone map and sRGB of an HDR colour ( the scene, bloom, glare and HUD summed ) at a pixel
fn postFinish( cIn: vec3f, uv: vec2f, pos: vec2f ) -> vec4f {
	var c = cIn * postExposure[ 0 ];
	// white balance nudge + saturation + contrast around mid grey (in linear HDR)
	c = c * vec3f( 1.0 + post.warmth, 1.0, 1.0 - post.warmth );
	let l = luminance( c );
	c = mix( vec3f( l ), c, post.saturation );
	c = pow( max( c, vec3f( 0.0 ) ) / 0.18, vec3f( post.contrast ) ) * 0.18;
	// vignette (elliptical, soft)
	let dv = ( uv - 0.5 ) * vec2f( 1.0, 0.8 );
	let v = 1.0 - smoothstep( 0.25, 0.75, length( dv ) ) * post.vignette;
	c = c * v;
	// fine film grain (luminance-weighted): triangular white noise on the real pixel grid, new every
	// frame (a fixed pattern on a fixed grid showed as diagonal hatching in dark gradients)
	let px = vec2u( pos );
	let fi = frame.frameIndex;
	let n = ( postHash( px, fi ) + postHash( px + vec2u( 7919u, 104729u ), fi ) - 1.0 ) * 0.5;
	c = c + c * ( n * post.grain );
	// ACES filmic tone mapping with the exposure, sRGB transfer
	let t = filmicTone( c, frame.exposure );
	// +-1 LSB triangular dither before the 8-bit output: no banding in the sky gradients
	let dq = ( postHash( px + vec2u( 31337u, 271u ), fi ) + postHash( px + vec2u( 1013u, 65537u ), fi ) - 1.0 ) / 255.0;
	return vec4f( linearToSrgb( t ) + vec3f( dq ), 1.0 );
}

`,Ms=class{constructor({camera:e,color:t,depth:n,velocity:r}){this.camera=e,this.color=t,this.depth=n,this.velocity=r,this.scale=1,this.outputTexture=null,this.outputSize=null,this.outputFormat=o.context?o.format:`rgba8unorm`,this.uniforms=new ot(`PostParams`,{exposure:[`f32`,1],bloom:[`f32`,.08],vignette:[`f32`,.22],saturation:[`f32`,1.04],contrast:[`f32`,1.04],warmth:[`f32`,0],grain:[`f32`,.012],sharpen:[`f32`,.3],veil:[`f32`,0],streak:[`f32`,0],aoStrength:[`f32`,.85],aoView:[`f32`,0]},{label:`post`}),this.params=this.uniforms.fields,this.aeUniforms=new ot(`AutoExposureParams`,{enabled:[`f32`,1],refLum:[`f32`,.012],min:[`f32`,4e-4],max:[`f32`,2],peak:[`f32`,1.5],up:[`f32`,1.6],down:[`f32`,1.8]},{label:`autoExposure`}),this.autoExposure={...this.aeUniforms.fields,ref:this.aeUniforms.fields.refLum},this.exposure=new Cr({label:`autoExposure`,count:1,type:`f32`,data:new Float32Array([1])}),this.holo=new Go(this),this.traceScale=1,this.cabinView=!1,this._trW=0,this._trH=0,this.traceColor=new N({label:`trace color ( low )`,format:`rgba16float`,usage:[`sample`,`storage`,`render`]}),this.traceVelocity=new N({label:`trace velocity ( low )`,format:`rgba16float`,usage:[`sample`,`storage`,`render`]}),this.traceDepth=new N({label:`trace depth ( low )`,format:`depth32float`,usage:[`sample`,`render`]}),this.tagDepth=new N({label:`scene depth at trace size ( tags )`,format:`r32float`,usage:[`sample`,`render`]}),this._traceUp=null,this.waterMask=new N({label:`waterMask (zero)`,width:1,height:1,format:`r8unorm`,data:new Uint8Array([0]),usage:[`sample`,`copyDst`]});let i=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches,a=typeof location<`u`?new URLSearchParams(location.search).get(`ao`):null;this.aoEnabled=a===null?!i:a!==`0`,this._aoBuilt=!1,this._aoOn=!1,this.taau=new _o(()=>this._aoOn?this.beauty.texture:this.color,this.depth,this.velocity,e,this.waterMask,this.exposure),this.taau.settings.staticKeep.value=0;let s=typeof location<`u`?new URLSearchParams(location.search).get(`aa`):null;this.aaMode=[`taa`,`smaa`,`fxaa`,`none`].includes(s)?s:i?`smaa`:`taa`,this.aa=new Uo({src:()=>this._aoOn?this.beauty.texture:this.color,exposure:this.exposure});let c=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.taau),`texture`).get;this._plain=()=>this.taau.debugView>0?this.taau.output:c.call(this.taau),this.motionBlur=new Co({velocityTexture:this.velocity,depthTexture:this.depth,color:this._plain}),this._outW=0,this._outH=0,this._inW=0,this._inH=0,this._prevVP=new C,this._prevCamPos=new m,this._hasPrev=!1,this._size=new k,this._buildBloom(),this._buildMeter(),this._buildFinal()}_buildAO(){this._aoBuilt=!0,this.aoDepth=new xr(1,1,{colors:[`r16float`],label:`aoDepth`}),this.beauty=new xr(1,1,{colors:[`rgba16float`],label:`beauty (AO)`}),this._aoDepthPass=new Gi({label:`AO depth`,colorFormats:[`r16float`],bindings:{aoFullDepth:{texture:()=>this.depth}},code:`
fn fragment( in: FSIn ) -> vec4f {
	let s = vec2i( textureDimensions( aoFullDepth ) );
	let p = min( vec2i( in.pos.xy ) * 2, s - 2 );
	let d = max( max( textureLoad( aoFullDepth, p, 0 ), textureLoad( aoFullDepth, p + vec2i( 1, 0 ), 0 ) ), max( textureLoad( aoFullDepth, p + vec2i( 0, 1 ), 0 ), textureLoad( aoFullDepth, p + vec2i( 1, 1 ), 0 ) ) );
	return vec4f( d, 0.0, 0.0, 1.0 );
}
`});let e=this.gtao=new Lo(this.aoDepth.texture,this.camera,{samples:12,depthIsColor:!0});e.resolutionScale=.5,e.radius.value=Os,e.thickness.value=ks,e.scale.value=1.3,e.useTemporalFiltering=!0,e._build(),this.aoBlurX=new xr(1,1,{colors:[`r16float`],label:`aoBlurX`}),this.aoBlurY=new xr(1,1,{colors:[`r16float`],label:`aoBlurY`});let t=(e,t,n)=>{let r=``;for(let e=-2;e<=2;e++)r+=`
	{
		let uvK = in.uv + vec2f( ${t*e}.0, ${n*e}.0 ) / size;
		let rel = abs( aoD( uvK ) - dC ) / max( dC, 1e-7 );
		let w = 1.0 / pow2( rel * 40.0 + 1.0 );
		sum += textureSampleLevel( aoSrc, smpLinearClamp, uvK, 0.0 ).r * w;
		wSum += w;
	}`;return new Gi({label:`AO blur `+(t?`x`:`y`),colorFormats:[`r16float`],bindings:{aoSrc:{texture:e},aoDepthC:{texture:()=>this.aoDepth.texture}},code:`
fn aoD( uv: vec2f ) -> f32 {
	let s = vec2i( textureDimensions( aoDepthC ) );
	return textureLoad( aoDepthC, clamp( vec2i( floor( uv * vec2f( s ) ) ), vec2i( 0 ), s - 1 ), 0 ).r;
}
fn fragment( in: FSIn ) -> vec4f {
	let size = vec2f( textureDimensions( aoSrc ) );
	let dC = aoD( in.uv );
	var sum = 0.0; var wSum = 0.0;
${r}
	return vec4f( sum / wSum, 0.0, 0.0, 1.0 );
}
`})};this._aoBlurXPass=t(()=>this.gtao.texture,1,0),this._aoBlurYPass=t(()=>this.aoBlurX.texture,0,1),this._beautyPass=new Gi({label:`AO composite`,colorFormats:[`rgba16float`],bindings:{post:{uniform:this.uniforms},aoScene:{texture:()=>this.color},aoSceneDepth:{texture:()=>this.depth},aoTex:{texture:()=>this.aoBlurY.texture},aoDepthH:{texture:()=>this.aoDepth.texture},aoExposure:{storage:this.exposure,access:`read`}},code:`
fn fragment( in: FSIn ) -> vec4f {
	let s = vec2i( textureDimensions( aoScene ) );
	let p = min( vec2i( in.pos.xy ), s - 1 );
	let c = textureLoad( aoScene, p, 0 );
	let dO = textureLoad( aoSceneDepth, p, 0 );
	if ( dO < 1e-6 || post.aoStrength <= 0.0 ) { return c; }
	let aoSizeI = vec2i( textureDimensions( aoTex ) );
	let pa = in.uv * vec2f( aoSizeI ) - 0.5;
	let i0 = floor( pa );
	let fr = pa - i0;
	var aSum = 0.0; var wSum = 1e-4;
	for ( var k = 0; k < 4; k++ ) {
		let o = vec2i( k & 1, k >> 1u );
		let pT = clamp( vec2i( i0 ) + o, vec2i( 0 ), aoSizeI - 1 );
		let dT = textureLoad( aoDepthH, pT, 0 ).r;
		let wBil = select( 1.0 - fr.x, fr.x, o.x == 1 ) * select( 1.0 - fr.y, fr.y, o.y == 1 );
		let rel = abs( dT - dO ) / max( dO, 1e-7 );
		let wt = wBil / pow2( rel * 40.0 + 1.0 ) + 1e-5;
		aSum += textureLoad( aoTex, pT, 0 ).r * wt;
		wSum += wt;
	}
	let a = aSum / wSum;
	// multi-bounce approximation ( Jimenez 2016 ) for an albedo of about 0.35
	let aMB = max( a, ( ( a * 0.382 - 1.036 ) * a + 1.654 ) * a );
	let lum = luminance( c.rgb ) * aoExposure[ 0 ] * frame.exposure;
	let ambientOnly = 1.0 - smoothstep( 0.15, 1.0, lum );
	let k = post.aoStrength * mix( 0.3, 1.0, ambientOnly );
	if ( post.aoView > 0.5 ) { return vec4f( vec3f( a ) * 0.05, c.a ); }
	return vec4f( c.rgb * mix( 1.0, aMB, k ), c.a );
}
`})}_buildBloom(){let e=e=>new xr(1,1,{colors:[`rgba16float`],label:e});this.bloomScales=[.5,.25,.125,.0625,.03125],this.bloomDown=this.bloomScales.map((t,n)=>e(`bloomDown`+(n+1))),this.bloomUp=this.bloomScales.slice(0,4).map((t,n)=>e(`bloomUp`+(n+1)));let t=`
fn bTap( uv: vec2f, texel: vec2f, x: f32, y: f32 ) -> vec3f { return textureSampleLevel( bSrc, smpLinearClamp, uv + texel * vec2f( x, y ), 0.0 ).rgb; }
fn karis( c: vec3f ) -> vec3f { return c / ( luminance( c ) + 1.0 ); }
`,n=(e,n)=>new Gi({label:`bloom down`,colorFormats:[`rgba16float`],bindings:n?{bSrc:{texture:e},bHolo:{texture:()=>this.holo.texture},bExp:{storage:this.exposure,access:`read`}}:{bSrc:{texture:e}},code:(n?t.replace(`.rgb; }`,`.rgb + textureSampleLevel( bHolo, smpLinearClamp, uv + texel * vec2f( x, y ), 0.0 ).rgb; }`):t)+(n?`
// soft threshold in exposed units: a low, wide knee, so the dim body of the disk feeds the wider bloom levels a little and the
// hot streaks still dominate ( a hard cut at a quarter of white washed the disk haze to white, no knee left the disk flat )
fn bTapT( uv: vec2f, texel: vec2f, x: f32, y: f32 ) -> vec3f {
	let c = bTap( uv, texel, x, y );
	return c * smoothstep( 0.12, 1.0, luminance( c ) * bExp[ 0 ] );
}
`:``)+`
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let texel = 1.0 / vec2f( textureDimensions( bSrc ) );
${[`a`,`b`,`c`,`d`,`e`,`f`,`g`,`h`,`i`,`j`,`k`,`l`,`m`].map((e,t)=>{let r=[[-2,-2],[0,-2],[2,-2],[-2,0],[0,0],[2,0],[-2,2],[0,2],[2,2],[-1,-1],[1,-1],[-1,1],[1,1]][t];return`	let ${e} = ${n?`bTapT`:`bTap`}( uv, texel, ${r[0].toFixed(1)}, ${r[1].toFixed(1)} );`}).join(`
`)}
${n?`
	// weighted groups of four (Karis average) suppress fireflies
	let g0 = karis( ( j + k + l + m ) * 0.25 ) * 0.5;
	let g1 = karis( ( a + b + d + e ) * 0.25 ) * 0.125;
	let g2 = karis( ( b + c + e + f ) * 0.25 ) * 0.125;
	let g3 = karis( ( d + e + g + h ) * 0.25 ) * 0.125;
	let g4 = karis( ( e + f + h + i ) * 0.25 ) * 0.125;
	let s = g0 + g1 + g2 + g3 + g4;
	// undo the Karis tonemap on the result
	return vec4f( s / max( 1.0 - luminance( s ), 0.02 ), 1.0 );`:`
	let s = e * 0.125 + ( a + c + g + i ) * 0.03125 + ( b + d + f + h ) * 0.0625 + ( j + k + l + m ) * 0.125;
	return vec4f( s, 1.0 );`}
}
`}),r=(e,n)=>new Gi({label:`bloom up`,colorFormats:[`rgba16float`],bindings:{bSrc:{texture:e},bBase:{texture:n}},code:t+`
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let texel = 1.0 / vec2f( textureDimensions( bSrc ) );
	let s = ( bTap( uv, texel, 0.0, 0.0 ) * 4.0
		+ ( bTap( uv, texel, -1.0, 0.0 ) + bTap( uv, texel, 1.0, 0.0 ) + bTap( uv, texel, 0.0, -1.0 ) + bTap( uv, texel, 0.0, 1.0 ) ) * 2.0
		+ ( bTap( uv, texel, -1.0, -1.0 ) + bTap( uv, texel, 1.0, -1.0 ) + bTap( uv, texel, -1.0, 1.0 ) + bTap( uv, texel, 1.0, 1.0 ) ) ) / 16.0;
	return vec4f( textureSampleLevel( bBase, smpLinearClamp, uv, 0.0 ).rgb + s, 1.0 );
}
`}),i=this.bloomDown,a=this.bloomUp;this._bloomPasses=[[n(()=>this.taau.texture,!0),i[0]],[n(()=>i[0].texture,!1),i[1]],[n(()=>i[1].texture,!1),i[2]],[n(()=>i[2].texture,!1),i[3]],[n(()=>i[3].texture,!1),i[4]],[r(()=>i[4].texture,()=>i[3].texture),a[3]],[r(()=>a[3].texture,()=>i[2].texture),a[2]],[r(()=>a[2].texture,()=>i[1].texture),a[1]],[r(()=>a[1].texture,()=>i[0].texture),a[0]]],this.bloomTex=a[0],this.half=i[0],this.meterA=e(`meterDown1`),this.meterRT=e(`meterDown2`),this._bloomPasses.unshift([n(()=>this.meterA.texture,!1),this.meterRT]),this._bloomPasses.unshift([n(()=>this.taau.texture,!1),this.meterA])}_buildMeter(){let e=``;for(let t=128;t>0;t>>=1)e+=`
	if ( t < ${t}u ) {
		sumL[ t ] += sumL[ t + ${t}u ];
		sumW[ t ] += sumW[ t + ${t}u ];
		sumP[ t ] += sumP[ t + ${t}u ];
	}
	workgroupBarrier();`;this.meterKernel=new gi({label:`Auto Exposure`,modules:[j],bindings:{ae:{uniform:this.aeUniforms},aeTex:{texture:()=>this.meterRT.texture},aeExposure:{storage:this.exposure,access:`read_write`}},workgroupSize:[256,1,1],code:`
var<workgroup> sumL: array<f32, 256>;
var<workgroup> sumW: array<f32, 256>;
var<workgroup> sumP: array<f32, 256>;
@compute @workgroup_size( WG_X, 1, 1 )
fn main( @builtin( local_invocation_id ) lid: vec3u ) {
	let t = lid.x;
	let size = textureDimensions( aeTex );
	let n = size.x * size.y;
	var accL = 0.0; var accW = 0.0; var accP = 0.0;
	for ( var i = 0u; i < 160u; i++ ) {
		let idx = t + i * 256u;
		if ( idx < n ) {
			let x = idx % size.x; let y = idx / size.x;
			let c = textureLoad( aeTex, vec2i( i32( x ), i32( y ) ), 0 ).rgb;
			let l = log2( max( luminance( c ), 1e-4 ) );
			let uvc = vec2f( ( f32( x ) + 0.5 ) / f32( size.x ), ( f32( y ) + 0.5 ) / f32( size.y ) ) - 0.5;
			let w = max( 1.0 - length( uvc * vec2f( 1.0, 1.4 ) ) * 1.2, 0.15 );
			accL += l * w;
			accW += w;
			// bright-area meter: the 4th-power mean of the luminance ( area weighted ) follows the bright parts, not the dark sky
			let lin = min( luminance( c ), 400.0 );
			accP += lin * lin * lin * lin * w;
		}
	}
	sumL[ t ] = accL;
	sumW[ t ] = accW;
	sumP[ t ] = accP;
	workgroupBarrier();
${e}
	if ( t == 0u ) {
		let avg = exp2( sumL[ 0 ] / max( sumW[ 0 ], 1e-4 ) );
		// the eye only partly compensates: dark scenes stay darker
		let ratio = ae.refLum / avg;
		let partial = select( ratio, pow( ratio, 0.8 ), ratio > 1.0 );
		// highlight protection: never expose so that the bright area passes ae.peak
		let peakLum = sqrt( sqrt( sumP[ 0 ] / max( sumW[ 0 ], 1e-4 ) ) );
		let tgt = clamp( min( partial, ae.peak / max( peakLum, 1e-4 ) ), ae.min, ae.max );
		let cur = aeExposure[ 0 ];
		let stops = abs( log2( max( tgt, 1e-5 ) / max( cur, 1e-5 ) ) );
		let rate = select( ae.down, ae.up, tgt > cur ) * ( 1.0 + 2.0 * stops );
		let k = 1.0 - exp( - frame.dt * rate );
		let next = exp2( mix( log2( max( cur, 1e-3 ) ), log2( tgt ), k ) );
		aeExposure[ 0 ] = select( 1.0, next, ae.enabled > 0.5 );
	}
}
`})}_finishBindings(){return{post:{uniform:this.uniforms},postResolved:{texture:()=>this.taau.output},postPlain:{texture:this._plain},postStreakSrc:{texture:()=>this.bloomDown[1].texture},postVeilA:{texture:()=>this.bloomDown[3].texture},postVeilB:{texture:()=>this.bloomDown[4].texture},postBloom:{texture:()=>this.bloomTex.texture},postExposure:{storage:this.exposure,access:`read`},postHolo:{texture:()=>this.holo.texture}}}addHoloTable(e,t){this.holo.set({meshes:Object.values(e.meshes),scene:t.scene,meshRenderer:t.mr,camera:this.camera})}addCockpitScreens(e){for(let t of Object.keys(e.meshes))this.screens.add({mesh:e.meshes[t],quad:e.quads[t],texture:e.tex[t],seam:t===`mars`?R.gap:0})}_buildFinal(){this.screens=new Mo(this,js),this._finalPass=new Gi({label:`final (grade + tonemap)`,colorFormats:[this.outputFormat],modules:[j,this.motionBlur.module],bindings:this._finishBindings(),code:js+`

fn loadResolved( p: vec2i ) -> vec3f { return textureLoad( postPlain, p, 0 ).rgb; }

// RCAS (AMD FSR1 robust contrast-adaptive sharpening) on the resolved image: TAA converges to a
// slightly soft image, RCAS restores the detail without halos (the lobe is limited by local
// contrast). Done on a tonemapped proxy of the HDR values and inverted afterwards.
fn rcas( uvIn: vec2f ) -> vec3f {
	let size = vec2i( textureDimensions( postPlain ) );
	let pc = clamp( vec2i( uvIn * vec2f( size ) ), vec2i( 1 ), size - 2 );
	let e = tm( loadResolved( pc ) );
	let b = tm( loadResolved( pc + vec2i( 0, -1 ) ) ); let d = tm( loadResolved( pc + vec2i( -1, 0 ) ) );
	let f = tm( loadResolved( pc + vec2i( 1, 0 ) ) ); let h = tm( loadResolved( pc + vec2i( 0, 1 ) ) );
	let mn4 = min( min( b, d ), min( f, h ) );
	let mx4 = max( max( b, d ), max( f, h ) );
	let hitMin = min( mn4, e ) / ( mx4 * 4.0 + 1e-5 );
	let hitMax = ( vec3f( 1.0 ) - max( mx4, e ) ) / ( mn4 * 4.0 - 4.0 );
	let lobeRGB = max( - hitMin, hitMax );
	// the sky ( depth 0 ) is only sharpened lightly: the lensed star field is soft by nature and the lobe turns its sampling noise into grain
	let ds = vec2i( textureDimensions( mbDepth ) );
	let dS = textureLoad( mbDepth, clamp( vec2i( uvIn * vec2f( ds ) ), vec2i( 0 ), ds - 1 ), 0 );
	let skyK = select( 1.0, 0.3, dS < 1e-7 );
	let lobe = max( -0.1875, min( max( lobeRGB.r, max( lobeRGB.g, lobeRGB.b ) ), 0.0 ) ) * post.sharpen * skyK;
	let r = max( ( ( b + d + f + h ) * lobe + e ) / ( lobe * 4.0 + 1.0 ), vec3f( 0.0 ) );
	// back to HDR (inverse of the max-channel Reinhard)
	return r / max( 1.0 - max( r.r, max( r.g, r.b ) ), 1e-3 );
}

fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	// motion blur on the resolved image without the HUD, the HUD's own contribution added back crisp
	return postFinish( mbApply( rcas( uv ), uv ) + holoAt( uv ) + postHudDelta( uv ) + bloomAt( uv ) + glareAt( uv ), uv, in.pos.xy );
}
`})}_outputSize(){return this.outputSize?this.outputSize:o.canvas?{width:o.canvas.width,height:o.canvas.height}:{width:1,height:1}}_resize(){let{width:e,height:t}=this._outputSize(),n=Math.max(1,Math.round(e*this.scale)),r=Math.max(1,Math.round(t*this.scale)),i=Math.min(this.traceScale,this.scale),a=i<this.scale?Math.max(1,Math.round(e*i)):n,o=i<this.scale?Math.max(1,Math.round(t*i)):r;this._trW=a,this._trH=o,(e!==this._outW||t!==this._outH||n!==this._inW||r!==this._inH)&&(this._outW=e,this._outH=t,this._inW=n,this._inH=r,this.color.resize(n,r),this.velocity.resize(n,r),this.depth.resize(n,r),this.taau.setSize(e,t),this._aoBuilt&&this._sizeAO(),this.bloomScales.forEach((n,r)=>this.bloomDown[r].setSize(Math.round(e*n),Math.round(t*n))),this.bloomScales.slice(0,4).forEach((n,r)=>this.bloomUp[r].setSize(Math.round(e*n),Math.round(t*n))),this.meterA.setSize(Math.round(e*.25),Math.round(t*.25)),this.meterRT.setSize(Math.round(e*.0625),Math.round(t*.0625)))}_sizeAO(){let e=Math.max(1,Math.round(this._inW/2)),t=Math.max(1,Math.round(this._inH/2));this.gtao.resolutionScale=e/this._outW,this.gtao.setSize(this._outW,this._outH),this.gtao.target.setSize(e,t),this.gtao.uniforms.fields.resolution.value.set(e,t),this.aoDepth.setSize(e,t),this.aoBlurX.setSize(e,t),this.aoBlurY.setSize(e,t),this.beauty.setSize(this._inW,this._inH)}setScale(e){this.scale=e}setTraceScale(e){this.traceScale=e}get decoupled(){return this._trW!==this._inW||this._trH!==this._inH}traceSize(e=new k){return e.set(this._trW||this._inW,this._trH||this._inH)}renderTrace(e){this.decoupled?(this.traceColor.width!==this._trW&&(this.traceColor.resize(this._trW,this._trH),this.traceVelocity.resize(this._trW,this._trH),this.traceDepth.resize(this._trW,this._trH),this.tagDepth.resize(this._trW,this._trH)),e.color=this.traceColor,e.velocity=this.traceVelocity,e.depth=this.traceDepth,e.render(this._trW,this._trH),this._traceUp||=new Gi({label:`trace up`,colorFormats:[`rgba16float`,`rgba16float`],depthFormat:`depth32float`,depthCompare:`always`,depthWrite:!0,bindings:{tuColor:{texture:()=>this.traceColor},tuVel:{texture:()=>this.traceVelocity},tuDepth:{texture:()=>e.depthStore}},code:`
struct TraceUpOut { @location( 0 ) color: vec4f, @location( 1 ) vel: vec4f, @builtin( frag_depth ) depth: f32 };
@fragment fn fs( in: FSIn ) -> TraceUpOut {
	let st = vec2i( textureDimensions( tuColor ) );
	let p = clamp( vec2i( floor( in.uv * vec2f( st ) ) ), vec2i( 0 ), st - 1 );
	var o: TraceUpOut;
	o.color = vec4f( textureSampleLevel( tuColor, smpLinearClamp, in.uv, 0.0 ).rgb, 1.0 );
	o.vel = textureLoad( tuVel, p, 0 );
	o.depth = textureLoad( tuDepth, p, 0 ).r;
	return o;
}
`}),this._traceUp.render({colorViews:[this.color,this.velocity],depthView:this.depth.view({dimension:`2d`,mipLevelCount:1})})):(e.color=this.color,e.velocity=this.velocity,e.depth=this.depth,e.render(this._inW,this._inH))}tagSceneDepth(){return this.decoupled?(this._tagDepthPass||=new Gi({label:`tag depth down`,colorFormats:[`r32float`],bindings:{tdScene:{texture:()=>this.depth}},code:`
fn fragment( in: FSIn ) -> vec4f {
	let si = vec2i( textureDimensions( tdScene ) );
	let p = clamp( vec2i( floor( in.uv * vec2f( si ) ) ), vec2i( 0 ), si - 1 );
	return vec4f( textureLoad( tdScene, p, 0 ), 0.0, 0.0, 1.0 );
}
`}),this._tagDepthPass.render({colorViews:[this.tagDepth],clear:[0,0,0,0]}),this.tagDepth):this.depth}setBloom(e){this.params.bloom.value=e}internalSize(e=new k){return e.set(this._inW,this._inH)}beginFrame(){this._resize();let e=this.camera;e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert(),er(Ds.setFromMatrixPosition(e.matrixWorld)),this.motionBlur.updateCamera(e),this.taau.advance();let[t,n]=this.aaMode===`taa`?this.taau.jitter():[0,0];nr(e,this._inW,this._inH,{jitterX:-t,jitterY:n,prevViewProj:this._hasPrev?this._prevVP:null,prevCameraPos:this._hasPrev?this._prevCamPos:null,prevOrigin:this._hasPrev?this._prevOrigin:null});let r=Jn.fields;r.outputResolution.value.set(this._outW,this._outH),r.exposure.value=this.params.exposure.value,this._prevVP.copy(r.viewProjNoJitter.value),this._prevCamPos.copy(r.cameraPos.value),(this._prevOrigin=this._prevOrigin||Ds.clone()).copy(Ds),this._hasPrev=!0}render(){if(this._inW||this.beginFrame(),this._aoOn=this.aoEnabled&&this.params.aoStrength.value>0,this._aoOn&&(this._aoBuilt||(this._buildAO(),this._sizeAO()),this._aoDepthPass.render({colorViews:[this.aoDepth.texture],clear:As}),this.gtao.render(),this._aoBlurXPass.render({colorViews:[this.aoBlurX.texture],clear:As}),this._aoBlurYPass.render({colorViews:[this.aoBlurY.texture],clear:As}),this._beautyPass.render({colorViews:[this.beauty.texture],clear:As})),this.aaMode===`taa`)this.taau.render();else{let e=this.taau,t=1-e._cur;this.aa.render(this.aaMode,e.history[t].textures[0]),e._cur=t,e._needsRestart=!0}this.motionBlur.shutter.value=this.cabinView?0:Oe.clamp(Es/Math.max(Jn.fields.dt.value,1e-4),.08,.6),this.motionBlur.compute(this._outW,this._outH),this.holo.render(this._outW,this._outH);for(let[e,t]of this._bloomPasses)e.render({colorViews:[t.texture],clear:As});let e=this.outputTexture?this.outputTexture.view({dimension:`2d`,mipLevelCount:1}):o.context.getCurrentTexture().createView();this._finalPass.render({colorViews:[e],clear:As}),this.screens.render(e,this._outW,this._outH),this.meterKernel.dispatch([1,1,1])}endFrame(){this.taau.clearViewOffset(),this.taau.endFrame()}passes(){let e=this._aoBuilt?[[`AO depth`,this._aoDepthPass],[`GTAO`,this.gtao._pass],[`AO blur x`,this._aoBlurXPass],[`AO blur y`,this._aoBlurYPass],[`AO composite`,this._beautyPass]]:[];if(e.push([`TAAU`,this.taau._resolve[0]],[`TAAU `,this.taau._resolve[1]]),this.aa._passes)for(let t in this.aa._passes)e.push([`AA `+t,this.aa._passes[t]]);return this._bloomPasses.forEach(([t],n)=>e.push([`bloom `+n,t])),e.push([`motion blur tiles`,this.motionBlur.tileKernel],[`motion blur neighbours`,this.motionBlur.neighborKernel]),e.push([`holo`,this.holo],[`final`,this._finalPass],[`crisp screens`,this.screens],[`auto exposure`,this.meterKernel]),e}},Ns=[{name:`BRIDGE`,x:0,z:5.8,axis:`z`,width:2.2},{name:`CREW`,x:-1.5,z:10.1,axis:`x`,width:1.8},{name:`SYSTEMS`,x:1.5,z:10.1,axis:`x`,width:1.8},{name:`ENGINEERING`,x:0,z:17.6,axis:`z`,width:2.2},{name:`AFT COMMON`,x:0,z:21.1,axis:`z`,width:2.2}],Ps=class{constructor(e){this.seat=e,this.open=Ns.map(()=>0),this.hold=Ns.map(()=>0)}local(e,t){let n=t.x+this.seat.x-e.x,r=t.z+this.seat.z-e.z;return e.axis===`z`?[n,r]:[r,n]}update(e,t){e=Math.min(Math.max(e,0),.1),Ns.forEach((n,r)=>{let[i,a]=t?this.local(n,t):[1/0,1/0];Math.abs(i)<n.width/2+.7&&Math.abs(a)<2.4?this.hold[r]=1.2:this.hold[r]=Math.max(0,this.hold[r]-e);let o=+(this.hold[r]>0),s=o?1.8:.65;this.open[r]+=Math.sign(o-this.open[r])*Math.min(Math.abs(o-this.open[r]),e*s)})}blocks(e,t,n=.23){return Ns.some((r,i)=>{let[a,o]=this.local(r,{x:e,z:t});return Math.abs(o)>.09+n||Math.abs(a)>r.width/2+n?!1:Math.abs(a)+n>this.open[i]*(r.width/2+.06)})}},Fs=new m,Is=new m,Ls=new m,Rs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[]}get count(){return this.p.length/3}vert(e,t,n,r,i){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,r),this.c.push(i[0],i[1],i[2])}tri(e,t,n,r,i,a,o,s,c,l,u=null){Fs.subVectors(t,e),Is.subVectors(n,e),Ls.crossVectors(Fs,Is);let d=u||r;Ls.dot(d)<0?(this.vert(e,r,o[0],o[1],l),this.vert(n,a,c[0],c[1],l),this.vert(t,i,s[0],s[1],l)):(this.vert(e,r,o[0],o[1],l),this.vert(t,i,s[0],s[1],l),this.vert(n,a,c[0],c[1],l))}quad(e,t,n,r,i,a,o=[[0,0],[1,0],[1,1],[0,1]]){this.tri(e,t,n,i,i,i,o[0],o[1],o[2],a),this.tri(e,n,r,i,i,i,o[0],o[2],o[3],a)}box(e,t,n,r,i,a,o,s,c=0){let l=[[t,n,r,i,a,o],[n,r,t,a,o,i],[r,t,n,o,i,a]],u=0;for(let[t,n,r,i,a,o]of l)for(let l of[1,-1]){if(!(c&1<<u)){let c=t.clone().multiplyScalar(l),d=e.clone().addScaledVector(c,i),f=d.clone().addScaledVector(n,-a).addScaledVector(r,-o),p=d.clone().addScaledVector(n,a).addScaledVector(r,-o),m=d.clone().addScaledVector(n,a).addScaledVector(r,o),h=d.clone().addScaledVector(n,-a).addScaledVector(r,o);this.quad(f,p,m,h,c,typeof s==`function`?s(u):s)}u++}}addGeometry(e,t,n=null){let r=n?e.clone().applyMatrix4(n):e,i=r.attributes.position,a=r.attributes.normal,o=r.attributes.uv,s=r.index,c=s?s.count:i.count,l=new m,u=new m,d=new m,f=new m,p=new m,h=new m;for(let e=0;e<c;e+=3){let n=s?s.getX(e):e,r=s?s.getX(e+1):e+1,c=s?s.getX(e+2):e+2;l.fromBufferAttribute(i,n),u.fromBufferAttribute(i,r),d.fromBufferAttribute(i,c),f.fromBufferAttribute(a,n),p.fromBufferAttribute(a,r),h.fromBufferAttribute(a,c);let m=o?[o.getX(n),o.getY(n)]:[0,0],g=o?[o.getX(r),o.getY(r)]:[0,0],_=o?[o.getX(c),o.getY(c)]:[0,0];this.tri(l,u,d,f,p,h,m,g,_,t)}}append(e){for(let t of[`p`,`n`,`uv`,`c`])for(let n of e[t])this[t].push(n)}toGeometry(){let e=new qr;return e.setAttribute(`position`,new P(new Float32Array(this.p),3)),e.setAttribute(`normal`,new P(new Float32Array(this.n),3)),e.setAttribute(`uv`,new P(new Float32Array(this.uv),2)),e.setAttribute(`color`,new P(new Float32Array(this.c),3)),e.userData.keepUV=!0,e}};function zs(e,t,n,r){return new C().makeBasis(e,t,n).setPosition(r)}var Bs=(e,t,n)=>new m(e,t,n),Vs=Bs(0,1,0);function Hs(e,t=10){let n=e.length,r=[];for(let i=0;i<n;i++){let a=e[i].p,o=e[(i+n-1)%n].p,s=e[(i+1)%n].p,c=Math.hypot(o[0]-a[0],o[1]-a[1]),l=Math.hypot(s[0]-a[0],s[1]-a[1]),u=Math.min(e[i].r,.5*c,.5*l),d=[a[0]+(o[0]-a[0])/c*u,a[1]+(o[1]-a[1])/c*u],f=[a[0]+(s[0]-a[0])/l*u,a[1]+(s[1]-a[1])/l*u];for(let e=0;e<=t;e++){let n=e/t,i=(1-n)*(1-n),o=2*(1-n)*n,s=n*n;r.push([i*d[0]+o*a[0]+s*f[0],i*d[1]+o*a[1]+s*f[1]])}}return r}function Us(e,t){let n=e.length,r=[0];for(let t=1;t<=n;t++){let i=e[t-1],a=e[t%n];r.push(r[t-1]+Math.hypot(a[0]-i[0],a[1]-i[1]))}let i=r[n],a=[],o=0;for(let s=0;s<t;s++){let c=s/t*i;for(;r[o+1]<c;)o++;let l=e[o],u=e[(o+1)%n],d=(c-r[o])/(r[o+1]-r[o]||1);a.push([l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d])}return a}var Ws=168;function Gs(e,t,n){return e.map((e,r)=>[e[0]+t[r][0]*n,e[1]+t[r][1]*n])}function Ks(e){let t=e.length,n=[];for(let r=0;r<t;r++){let i=e[(r+t-1)%t],a=e[(r+1)%t],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s)||1;n.push([s/c,-o/c])}return n}function qs(e,t,n,r,i=Bs(0,0,0)){let a=t.length,o=t[0].length,s=[],c=new m,l=new m,u=new m;for(let e=0;e<a-1;e++){let n=[];for(let r=0;r<o;r++)c.subVectors(t[e][(r+1)%o],t[e][(r+o-1)%o]),l.subVectors(t[e+1][r],t[e][r]),u.crossVectors(c,l).normalize(),u.dot(new m().subVectors(i,t[e][r]))<0&&u.negate(),n.push(u.clone());s.push(n)}let d=(e,t,n)=>{if(r[e]){let n=s[Math.max(0,e-1)][t],r=s[Math.min(a-2,e)][t];return n.clone().add(r).normalize()}return s[n][t]};for(let r=0;r<a-1;r++){let i=typeof n==`function`?n(r):n;for(let n=0;n<o;n++){let c=(n+1)%o,l=t[r][n],u=t[r][c],f=t[r+1][c],p=t[r+1][n],m=d(r,n,r),h=d(r,c,r),g=d(r+1,c,r),_=d(r+1,n,r),v=s[r][n],y=n/o,b=(n+1)/o,x=r/(a-1),S=(r+1)/(a-1);e.tri(l,u,f,m,h,g,[y,x],[b,x],[b,S],i,v),e.tri(l,f,p,m,g,_,[y,x],[b,S],[y,S],i,v)}}}function Js(){let e=Us(Hs(Jo),Ws),t=Ks(e),n=qo,r=[{w:0,r:n+0,v:1,s:!1},{w:.5,r:n-.26,v:1,s:!1},{w:.6,r:n-.285,v:0,s:!1},{w:1.3,r:n-.3,v:0,s:!0},{w:2.4,r:n-.3,v:0,s:!0},{w:2.9,r:n-.285,v:0,s:!0},{w:3.3,r:n-.23,v:0,s:!0},{w:3.6,r:n-.16,v:0,s:!0},{w:3.85,r:n-.08,v:0,s:!1}],i=new Rs,a=r.map(n=>Gs(e,t,n.w).map(e=>Zo(e[0],e[1]).multiplyScalar(n.r)));qs(i,a,e=>[+!!r[e+1].v,0,0],r.map(e=>e.s));let o=new ni(.032,8,5).scale(1,1,.45),s=Gs(e,t,1.85);for(let e=3;e<Ws;e+=8){let t=Zo(s[e][0],s[e][1]),r=t.clone().multiplyScalar(n-.3),a=t.clone(),c=new m().crossVectors(Vs,a).normalize(),l=new m().crossVectors(a,c).normalize();i.addGeometry(o,[2,0,0],zs(c,l,a,r))}let c=a[a.length-1],l=Bs(0,0,1),u=[0,.03,.07,.12,.19,.28,.4,.55,.72,.88,1],d=n-.08,f=u.map(e=>c.map(t=>{let n=t.clone().normalize().lerp(l,e).normalize(),r=e*e*(3-2*e);return n.multiplyScalar(d+(3.55-d)*Math.min(1,r*1.6))})),p=new Rs;qs(p,f,[0,0,0],u.map(()=>!0));let h=new Rs,g=[0,14],_=[1,.8,.6,.4,.2,0].map(t=>e.map(e=>Zo(g[0]+(e[0]-g[0])*t,g[1]+(e[1]-g[1])*t).multiplyScalar(n+0)));return qs(h,_,[0,0,0],_.map(()=>!0)),{frame:i,wall:p,glass:h}}var Ys=-.65,Xs=[[-.2,-.31],[0,Qo],[.022,$o+.013],[.04,$o],[.04+($o-Ys)*es,Ys],[.04+($o+.72)*es,-.72]];function Zs(e,t,n,r){let i=Math.max(4,Math.round((n-t)/.06)),a=Xs.map(e=>{let r=[];for(let a=0;a<=i;a++){let o=t+(n-t)*a/i;r.push(Bs(o,e[1],ts(o)+e[0]))}return r}),o=new m,s=new m;for(let t=0;t<Xs.length-1;t++)for(let n=0;n<i;n++){let i=a[t][n],c=a[t][n+1],l=a[t+1][n+1],u=a[t+1][n];o.subVectors(c,i),s.subVectors(u,i);let d=new m().crossVectors(o,s).normalize();d.negate(),e.quad(i,c,l,u,d,r)}let c=e=>Bs(a[0][e].x,-.72,a[0][e].z);for(let t=0;t<i;t++)e.quad(a[0][t],a[0][t+1],c(t+1),c(t),Bs(0,0,-1),r),e.quad(c(t),c(t+1),a.at(-1)[t+1],a.at(-1)[t],Bs(0,-1,0),r);for(let t of[0,i]){let n=[...a.map(e=>e[t]),c(t)],i=n.reduce((e,t)=>e.add(t),new m).multiplyScalar(1/n.length),o=Bs(t===0?-1:1,0,0);for(let t=0;t<n.length;t++)e.tri(i,n[t],n[(t+1)%n.length],o,o,o,[0,0],[0,0],[0,0],r,o)}}function Qs(e,t,n,r,i,a=0){let o=t.w/2+a,s=t.h/2+a,c=r/2,l=(n,r,a,o)=>{let s=t.center.clone().addScaledVector(t.right,n).addScaledVector(t.up,r).addScaledVector(t.normal,c-.004),l=new ui(a*2,o*2,c*2,1,Math.min(.0035,a,o,c));e.addGeometry(l,i,zs(t.right,t.up,t.normal,s))};l(0,s+n/2,o+n,n/2),l(0,-s-n/2,o+n,n/2),l(-o-n/2,0,n/2,s),l(o+n/2,0,n/2,s)}function $s(e){let t=new Rs,n=new Rs,r=[1,0,0],i=[0,0,0],a=[2,0,0];{let e=[4,0,0],t=[5,0,0],r=[6,0,0],i=(e,t,n)=>new C().makeTranslation(e,t,n),a=(t,r,a,o,s,c,l,u=e)=>n.addGeometry(new ui(o,s,c,1,l),u,i(t,r,a)),o=(e,r,i,a,o,s,c=t)=>n.box(Bs(e,r,i),Bs(1,0,0),Vs,Bs(0,0,1),a/2,o/2,s/2,c);a(0,-1.62,.2,.86,.08,.85,.035,t),n.addGeometry(new ri(.13,.18,.43,16),r,i(0,-1.365,.2)),n.addGeometry(new ri(.25,.25,.08,20),t,i(0,-1.115,.2)),a(0,-1.04,.14,.85,.16,.86,.06,t),a(0,-.92,.08,.66,.16,.72,.065);for(let e of[-.355,.355])a(e,-.83,.1,.15,.24,.72,.06);a(0,-.38,.56,.85,1.3,.18,.075,t),a(0,-.63,.432,.64,.36,.17,.055),a(0,-.21,.445,.6,.43,.16,.055),a(0,.23,.49,.48,.32,.17,.06);for(let e of[-.355,.355])a(e,-.27,.43,.16,.7,.24,.055);for(let e of[-.25,.25])o(e,-.835,.06,.008,.004,.57,r),o(e,-.25,.358,.006,.33,.004,r);for(let e of[-.16,.02,.2])o(0,-.837,e,.49,.003,.005);for(let e of[-1,1])a(e*.49,-.77,.35,.075,.48,.13,.02,t),a(e*.49,-.55,-.02,.18,.12,.69,.035,t),a(e*.49,-.477,.12,.15,.05,.31,.024),o(e*.49,-.482,-.22,.14,.015,.17,r),n.addGeometry(new ri(.028,.035,.035,12),t,i(e*.49,-.46,-.22)),n.addGeometry(new ri(.012,.016,.09,10),r,i(e*.49,-.405,-.22)),a(e*.49,-.35,-.22,.055,.055,.075,.018,t);a(0,-.41,.665,.56,.68,.035,.025,t);for(let e of[-.32,.32])o(e,-.38,.67,.026,.86,.025,r);for(let e of[-.21,.21])a(e,.12,.6,.1,.045,.12,.015,r);a(0,-1.45,-.37,.62,.055,.14,.02,r)}let o=os(669,420),s=os(923,420),c=o.x,l=s.x;Zs(t,-.72,c,i),Zs(t,l,.72,i);let u=[o,s,Bs(l,-.79,ns(l,-.79)),Bs(c,-.79,ns(c,-.79))],d=u.map(e=>Bs(e.x,e.y,e.z-.2)),f=o.y,p=-.79;for(let e=0;e<10;e++){let n=c+(l-c)*e/10,r=c+(l-c)*(e+1)/10,a=Bs(n,f,ns(n,f)),o=Bs(r,f,ns(r,f)),s=Bs(r,p,ns(r,p)),u=Bs(n,p,ns(n,p)),d=rs((n+r)/2,(f+p)/2);t.quad(a,o,s,u,d,i)}t.quad(u[0],u[1],d[1],d[0],Vs,i),t.quad(u[0],d[0],d[3],u[3],Bs(-1,0,0),i),t.quad(u[1],d[1],d[2],u[2],Bs(1,0,0),i),t.quad(d[1],d[0],d[3],d[2],Bs(0,0,-1),i),t.quad(u[3],u[2],d[2],d[3],Bs(0,-1,0),i);let h=(e,n,r,a,o,s,c=i)=>t.addGeometry(new ui(a,o,s,1,Math.min(.025,o/4,s/4)),c,new C().makeTranslation(e,n,r));h(0,-1.285,-1.05,1.02,.09,.66,r),h(0,-1.02,-1.05,.46,.48,.36,i),h(0,-.79,-1.05,1.4,.07,.24,r),h(0,-.41,-1.253,.4,.62,.028,r),h(0,-.32,-1.272,.31,.32,.018,i);for(let e=0;e<5;e++)h(0,-.55-e*.026,-1.274,.26,.008,.015,a);for(let e of[-.49,.49]){let n=ts(e)-.214;h(e,-.51,n,.34,.31,.025,r);for(let t=0;t<5;t++)h(e,-.43-t*.027,n-.017,.25,.009,.012,a);h(e,-.68,n-.017,.09,.018,.025,a);for(let r of[-.14,.14])for(let i of[-.38,-.63])t.addGeometry(new ri(.007,.007,.005,6).rotateX(Math.PI/2),[6,0,0],new C().makeTranslation(e+r,i,n-.018))}for(let e of[-1,1])h(e*.713,-.51,-.99,.025,.39,.26,r),h(e*.731,-.51,-.99,.012,.25,.16,a);for(let n of[`clocks`,`nav`,`worlds`,`flight`,`galaxy`])Qs(t,e[n],n===`worlds`?.016:.012,.014,r,.004);for(let n of[`clocks`,`nav`,`worlds`,`flight`,`galaxy`]){let r=e[n],i=r.center.clone().addScaledVector(r.normal,-.0055);t.box(i,r.right,r.up,r.normal,r.w/2+.004,r.h/2+.004,.003,a)}let g=new ri(.011,.012,.016,14,1).rotateX(Math.PI/2);for(let[e,n]of[[505,640],[521,640],[505,657],[521,657],[505,675],[521,675],[688,674],[708,674],[727,674],[855,674],[875,674],[893,674]]){let r=os(e,n),i=rs(r.x,r.y),o=new m().crossVectors(Vs,i).normalize(),s=new m().crossVectors(i,o);t.addGeometry(g,a,zs(o,s,i,r.addScaledVector(i,.007)))}{let e=os(750,668),n=os(815,695),r=rs(e.x,e.y),i=new m().crossVectors(Vs,r).normalize(),o=new m().crossVectors(r,i),s=e.clone().add(n).multiplyScalar(.5).addScaledVector(r,.002);t.box(s,i,o,r,e.distanceTo(n)*.42,.017,.004,a)}return t.seat=n,t}function ec(){let e=new Rs,t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t of ps)for(let r=0;r<t.rows;r++)for(let i=0;i<t.cols;i++){let a=os(t.x+i*(t.pitchPx||14.5),t.y+r*15),o=rs(a.x,a.y),s=new m().crossVectors(Vs,o).normalize(),c=new m().crossVectors(o,s),l=n(),u=l<.18?.06:l<.5?.45:1,d=+(n()<.15);e.box(a.addScaledVector(o,.003),s,c,o,.0072,.0036,.0025,[u,n()*6.28,d])}return e}function tc(){let e=new Rs,t=new ui(R.slab,R.h,R.d,3,.0035);for(let n=0;n<4;n++){let r=R.base.clone().addScaledVector(R.right,(n-1.5)*R.pitch);r.y+=R.h/2,e.addGeometry(t,[n,0,0],zs(R.right,Vs,R.normal,r))}return e}function nc(e){let t=new Rs,n=R.base.clone().addScaledVector(R.right,(e-1.5)*R.pitch);return n.y+=R.h/2,t.addGeometry(new ui(R.slab,R.h,R.d,3,.0035),[e,0,0],zs(R.right,Vs,R.normal,n)),t.toGeometry()}function rc(e){let t=new Rs,n=R.base.clone().addScaledVector(R.right,.5*R.pitch).addScaledVector(R.normal,R.d/2+.0012);return n.y=R.base.y+R.h*.96,t.box(n,R.right,Vs,R.normal,.009,.009,.0012,[e,0,0]),t.toGeometry()}function ic(e=null){let t=fs(),n=e?{frame:{toGeometry:()=>e.frame},wall:{toGeometry:()=>e.wall},glass:{toGeometry:()=>e.glass}}:Js(),r=$s(t);for(let e in t)e!==`mars`&&(t[e].center.y-=Ko);let i=ec(),a=tc(),o=cc();return Object.assign(t,o.quads),{quads:t,frame:n.frame.toGeometry(),wall:n.wall.toGeometry(),glass:n.glass.toGeometry(),dash:r.toGeometry().translate(0,-Ko,0),scienceFrame:o.dash.toGeometry(),seat:fi([r.seat.toGeometry(),o.seat.toGeometry()]),lamps:fi([i.toGeometry().translate(0,-Ko,0),o.lamps.toGeometry()]),mars:a.toGeometry()}}var ac=[0,0,0],oc=[1,0,0],sc=[2,0,0];function cc(){let e=bs,t=Ss(),n=zs(t.right,t.up,t.back,e.base),r=new Rs,i=new Rs,a=new Rs,o=(e,n,r)=>t.at(e,n,r),s=(e,n,r)=>new m().addScaledVector(t.right,e).addScaledVector(t.up,n).addScaledVector(t.back,r).normalize(),c=(e,t,r,i,a,o,s,c,l=.02)=>e.addGeometry(new ti(a,o,s),c,new C().multiplyMatrices(n,new C().makeTranslation(t,r,i))),l=e.eye.x,u=e.eye.z,d=(e,t,n)=>o(l+t*Math.sin(e),n,u-t*Math.cos(e)),f=(e,t)=>s(t*Math.sin(e),0,-t*Math.cos(e));c(r,0,.011,-.25,2.3,.022,1.95,oc,.01);let p=-e.deskSpan,h=e.deskSpan,g=e.deskY,_=.045,v=e.deskIn,y=e.deskOut;for(let e=0;e<12;e++){let n=p+(h-p)*e/12,i=p+(h-p)*(e+1)/12,o=(n+i)/2;r.quad(d(n,v,g),d(n,y,g),d(i,y,g),d(i,v,g),t.up,ac),r.quad(d(n,v,g-_),d(i,v,g-_),d(i,y,g-_),d(n,y,g-_),t.up.clone().negate(),ac),r.quad(d(n,v,g),d(i,v,g),d(i,v,g-_),d(n,v,g-_),f(o,-1),oc),r.quad(d(i,y,g),d(n,y,g),d(n,y,g-_),d(i,y,g-_),f(o,1),ac);let s=y-.08,c=.022;r.quad(d(i,s,g-_),d(n,s,g-_),d(n,s,c),d(i,s,c),f(o,-1),ac),r.quad(d(n,y-.02,g-_),d(i,y-.02,g-_),d(i,y-.02,c),d(n,y-.02,c),f(o,1),ac);let l=.12;a.quad(d(n,v+.012,g-_-5e-4),d(i,v+.012,g-_-5e-4),d(i,v+.012+l*.03,g-_-5e-4),d(n,v+.012+l*.03,g-_-5e-4),t.up.clone().negate(),[.35,0,0])}for(let t of[-1,1]){let i=t*(e.deskSpan-.06),a=(v+y)/2+.06,o=[l+a*Math.sin(i),u-a*Math.cos(i)],s=new C().multiplyMatrices(n,new C().makeTranslation(o[0],(g-_)/2+.011,o[1])).multiply(new C().makeRotationY(-i));r.addGeometry(new ti(.06,g-_-.022,y-v-.1),oc,s)}let b=ws();for(let t of xs){let n=b[`sci_`+t];r.box(n.center.clone().addScaledVector(n.normal,-.0055),n.right,n.up,n.normal,n.w/2+.004,n.h/2+.004,.003,sc);{let e=n.w/2+.004,t=n.h/2+.004,i=.006,a=(e,t)=>n.center.clone().addScaledVector(n.right,e).addScaledVector(n.up,t).addScaledVector(n.normal,.003);r.box(a(0,t+i),n.right,n.up,n.normal,e+2*i,i,.007,oc),r.box(a(0,-t-i),n.right,n.up,n.normal,e+2*i,i,.007,oc),r.box(a(e+i,0),n.right,n.up,n.normal,i,t,.007,oc),r.box(a(-e-i,0),n.right,n.up,n.normal,i,t,.007,oc)}if(t===`target`)continue;let i=n.center.clone().addScaledVector(n.normal,-.03);r.addGeometry(new ti(n.w+.03,n.h+.03,.04),ac,zs(n.right,n.up,n.normal,i));let o=i.clone().addScaledVector(n.normal,-.03).addScaledVector(n.up,-n.h*.2),s=o.y,c=e.base.y+g;r.addGeometry(new ri(.018,.018,s-c,8),[6,0,0],new C().makeTranslation(o.x,(s+c)/2,o.z)),r.addGeometry(new ri(.06,.07,.014,14),oc,new C().makeTranslation(o.x,c+.007,o.z));let l=n.center.clone().addScaledVector(n.up,n.h/2+.024).addScaledVector(n.normal,-.004);r.box(l,n.right,n.up,n.normal,n.w/2-.02,.009,.026,oc),a.box(l.clone().addScaledVector(n.up,-.0095).addScaledVector(n.normal,.012),n.right,n.up,n.normal,n.w/2-.04,.0012,.006,[.4,0,0])}{let n=b.sci_target,i=n.center.clone().addScaledVector(n.normal,-.025);r.addGeometry(new ti(n.w+.09,n.h+.06,.04),ac,zs(n.right,n.up,n.normal,i));let o=e.base.y+g;for(let e of[-1,1]){let a=i.clone().addScaledVector(n.right,e*(n.w/2-.06)).addScaledVector(n.normal,-.03),s=a.y-o;r.addGeometry(new ti(.03,s,.05),oc,zs(n.right,t.up,new m().crossVectors(n.right,t.up),new m(a.x,o+s/2,a.z)))}for(let e of[-1,1])for(let t=0;t<4;t++){let r=n.center.clone().addScaledVector(n.right,e*(n.w/2+.026)).addScaledVector(n.up,(1.5-t)*.022).addScaledVector(n.normal,-.0035),i=e<0?[1,.45,.06][t%3]:t===3?1:.45;a.box(r,n.right,n.up,n.normal,.0072,.0036,.0025,[i,t*1.7+e,+(e>0&&t===3)])}}{let e=-.62,n=d(e,.56,g+.006),i=t.up,a=f(e+Math.PI/2,1),o=new m().crossVectors(a,i);r.box(n,a,i,o,.12,.006,.075,oc);for(let e=0;e<4;e++)for(let t=0;t<3;t++)r.box(n.clone().addScaledVector(a,(e-1.5)*.054).addScaledVector(o,(t-1)*.044).addScaledVector(i,.009),a,i,o,.02,.004,.016,sc);let s=d(.34,.5,g+.004);r.addGeometry(new ri(.055,.06,.012,16),oc,new C().makeTranslation(s.x,s.y+.002,s.z)),r.addGeometry(new ni(.032,10,6),sc,new C().makeTranslation(s.x,s.y+.02,s.z))}{let n=lc(),i=new m(n.x,e.base.y+g,n.z);r.addGeometry(new ri(.085,.09,.012,20),oc,new C().makeTranslation(i.x,i.y+.006,i.z)),r.addGeometry(new ri(.066,.066,.003,20),sc,new C().makeTranslation(i.x,i.y+.0135,i.z));for(let e=0;e<12;e++){let n=e/12*Math.PI*2,r=new m(Math.sin(n),0,-Math.cos(n));a.box(i.clone().addScaledVector(r,.076).setY(i.y+.0125),new m().crossVectors(t.up,r),t.up,r,.004,.0015,.004,[.12,e,0])}r.addGeometry(new ri(.012,.016,n.y-i.y-.015,8),[6,0,0],new C().makeTranslation(n.x,(n.y+i.y+.015)/2,n.z))}{let e=[4,0,0],t=[5,0,0],r=[6,0,0],a=(e,t,r)=>new C().multiplyMatrices(n,new C().makeTranslation(e,t,r)),o=(t,n,r,o,s,c,l,u=e)=>i.addGeometry(u===e?new ui(o,s,c,1,l):new ti(o,s,c),u,a(t,n,r));for(let e=0;e<5;e++){let n=e/5*Math.PI*2+.3,o=new C().multiplyMatrices(a(0,.075,0),new C().makeRotationY(n));i.addGeometry(new ti(.05,.035,.34),t,o.clone().multiply(new C().makeTranslation(0,0,.17))),i.addGeometry(new ni(.03,6,4),r,o.clone().multiply(new C().makeTranslation(0,-.045,.32)))}i.addGeometry(new ri(.06,.07,.07,6),t,a(0,.1,0)),i.addGeometry(new ri(.032,.032,.44,8),r,a(0,.36,0)),i.addGeometry(new ri(.12,.12,.05,12),t,a(0,.6,0)),o(0,.66,.02,.58,.08,.56,.03,t),o(0,.735,0,.52,.09,.52,.04),o(0,1,.32,.56,.62,.1,.04,t),o(0,1,.27,.48,.5,.06,.035),o(0,1.43,.33,.34,.18,.11,.045),i.addGeometry(new ri(.018,.018,.2,6),r,a(0,1.28,.36));for(let e of[-1,1])i.addGeometry(new ri(.016,.016,.2,6),r,a(e*.28,.78,.05)),o(e*.28,.89,.02,.07,.04,.3,.015,t)}return{dash:r,seat:i,lamps:a,quads:b}}function lc(){let e=bs,t=Ss(),[n,,r]=Cs(e.dish[0],0,e.dish[2]*Math.cos(e.dish[1]*uc));return t.at(n,e.deskY+.11,r)}var uc=Math.PI/180;function dc(){let e=new Rs,t=.065,n=.022,r=[];for(let e=0;e<=8;e++){let i=t*e/8;r.push(new k(i,-.022+n*(i/t)**2))}for(let e=8;e>=0;e--){let i=t*e/8;r.push(new k(Math.max(1e-4,i*.98),-.022+n*(i/t)**2-.006))}e.addGeometry(new oi(r,28),[6,0,0]),e.addGeometry(new ri(.018,.024,.03,14),[5,0,0],new C().makeTranslation(0,-.037,0));for(let n=0;n<3;n++){let r=n/3*Math.PI*2,i=new m(Math.sin(r)*t*.85,0,Math.cos(r)*t*.85),a=new m(0,.05,0),o=i.clone().add(a).multiplyScalar(.5),s=i.distanceTo(a),c=new C().lookAt(i,a,new m(0,0,1).applyAxisAngle(new m(0,1,0),r+1.3));e.addGeometry(new ri(.002,.002,s,6).rotateX(Math.PI/2),[6,0,0],c.setPosition(o))}e.addGeometry(new ri(.008,.006,.016,10),[5,0,0],new C().makeTranslation(0,.052,0)),e.addGeometry(new ri(.006,.006,.07,10).rotateZ(Math.PI/2),[6,0,0],new C().makeTranslation(0,-.032,0));let i=new Rs;return i.box(new m(0,-.0965,.076),new m(1,0,0),Vs,new m(0,0,1),.0045,.0018,.0045,[1,0,0]),{dish:e.toGeometry(),lit:i.toGeometry()}}var fc=new m(0,1,0),z=(e,t,n)=>new m(e,t,n),B=z(0,.71,-3.4),pc=z(0,0,0),mc=B.clone().negate(),hc=mc.clone(),gc=[{z:-9,w:1.8},{z:-5.5,w:3.75},{z:0,w:2.6},{z:8.6,w:2.4}],V={x:0,z:3.8,radius:12.8,cabinRadius:12.45,segments:32},_c=Array.from({length:V.segments},(e,t)=>{let n=(t-.5)*Math.PI*2/V.segments;return[V.cabinRadius*Math.sin(n),V.z-V.cabinRadius*Math.cos(n)]}),vc={floor:-.95,ceil:1.65,halfW:12.45,zFront:-8.65,zAft:23.4},yc=21.6,bc=24.6,xc=[-1,1].map(e=>({name:e<0?`port`:`starboard`,x:e*12.35,y:.15,r:1.55,startZ:yc,exitZ:bc,throatR:1.55*.36})),Sc=e=>e.r/.95,Cc=[-125,-65,65,125].map((e,t)=>{let n=e*Math.PI/180;return{name:`rim attitude jets `+t,x:12.62*Math.sin(n),y:-.32,z:V.z-12.62*Math.cos(n)}}),wc=[];for(let e of Cc)for(let t of[[0,1,0],[0,-1,0],[-(e.z-V.z)/12.62,0,e.x/12.62],[(e.z-V.z)/12.62,0,-e.x/12.62]]){let n=z(...t),r=z(e.x,e.y,e.z).addScaledVector(n,.3);wc.push({quad:e.name,dir:n,pos:r,torque:r.clone().cross(n.clone().negate())})}var Tc=class{constructor(){this.p=[],this.n=[]}tri(e,t,n,r){let i=new m().crossVectors(new m().subVectors(t,e),new m().subVectors(n,e));if(i.lengthSq()<1e-14)return;i.normalize();let a=new m().add(e).add(t).add(n).multiplyScalar(1/3);(r.isVector3?i.dot(a.clone().sub(r)):i.dot(r.n))<0&&(i.negate(),[t,n]=[n,t]),this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<3;e++)this.n.push(i.x,i.y,i.z)}quad(e,t,n,r,i,a=.8){let o=Math.max(1,Math.ceil(Math.max(e.distanceTo(t),r.distanceTo(n))/a)),s=Math.max(1,Math.ceil(Math.max(e.distanceTo(r),t.distanceTo(n))/a)),c=(i,a)=>{let c=i/o,l=a/s;return e.clone().lerp(t,c).lerp(r.clone().lerp(n,c),l)};for(let e=0;e<o;e++)for(let t=0;t<s;t++){let n=c(e,t),r=c(e+1,t),a=c(e+1,t+1),o=c(e,t+1);this.tri(n,r,a,i),this.tri(n,a,o,i)}}poly(e,t){for(let n=1;n<e.length-1;n++)this.tri(e[0],e[n],e[n+1],t)}tess(e,t,n,r,i=2){if(i<=0){this.tri(e,t,n,r);return}let a=e.clone().lerp(t,.5),o=t.clone().lerp(n,.5),s=n.clone().lerp(e,.5);this.tess(e,a,s,r,i-1),this.tess(a,t,o,r,i-1),this.tess(s,o,n,r,i-1),this.tess(a,o,s,r,i-1)}box(e,t,n,r){for(let i of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){let a=z(...i);z(i[1]||i[2]?1:0,+!!i[0],0),z(0,0,0);let o=[z(1,0,0),z(0,1,0),z(0,0,1)],s=[t,n,r],c=i.findIndex(e=>e!==0),l=(c+1)%3,u=(c+2)%3,d=e.clone().addScaledVector(a,s[c]),f=o[l].clone().multiplyScalar(s[l]),p=o[u].clone().multiplyScalar(s[u]);this.quad(d.clone().sub(f).sub(p),d.clone().add(f).sub(p),d.clone().add(f).add(p),d.clone().sub(f).add(p),{n:a},9)}}bevelBox(e,t,n,r,i=.12){let a=[t,n,r],o=[z(1,0,0),z(0,1,0),z(0,0,1)];i=Math.min(i,t*.4,n*.4,r*.4);let s=t=>e.clone().add(z(...t));for(let e=0;e<3;e++)for(let t of[-1,1]){let n=(e+1)%3,r=(e+2)%3,c=(o,c)=>{let l=[0,0,0];return l[e]=t*a[e],l[n]=o*(a[n]-i),l[r]=c*(a[r]-i),s(l)};this.quad(c(-1,-1),c(1,-1),c(1,1),c(-1,1),{n:o[e].clone().multiplyScalar(t)},2)}for(let t=0;t<3;t++){let n=(t+1)%3,r=(t+2)%3;for(let o of[-1,1])for(let c of[-1,1]){let l=(e,l)=>{let u=[0,0,0];return u[t]=e*(a[t]-i),u[n]=o*(a[n]-(l?i:0)),u[r]=c*(a[r]-(l?0:i)),s(u)};this.quad(l(-1,0),l(1,0),l(1,1),l(-1,1),e,2)}}for(let t of[-1,1])for(let n of[-1,1])for(let r of[-1,1]){let o=[t,n,r],c=a.map((e,t)=>s(a.map((e,n)=>o[n]*(e-(n===t?0:i)))));this.tri(...c,e)}}geometry({color:e=null}={}){let t=new qr;t.setAttribute(`position`,new P(new Float32Array(this.p),3)),t.setAttribute(`normal`,new P(new Float32Array(this.n),3));let n=this.p.length/3;if(t.setAttribute(`uv`,new P(new Float32Array(n*2),2)),e){let r=new Float32Array(n*3);for(let t=0;t<n;t++)r.set(e,t*3);t.setAttribute(`color`,new P(r,3)),t.userData.keepUV=!0}return t}get empty(){return this.p.length===0}};function Ec(e){let t=e.index?e.toNonIndexed():e,n=new qr;return n.setAttribute(`position`,new P(t.attributes.position.array.slice(),3)),t.attributes.normal||t.computeVertexNormals(),n.setAttribute(`normal`,new P(t.attributes.normal.array.slice(),3)),n.setAttribute(`uv`,new P(new Float32Array(t.attributes.position.count*2),2)),n}var Dc=e=>fi(e.filter(Boolean)),Oc={outer:[[.4,0],[.33,.08],[.37,.19],[.5,.39],[.66,.61],[.84,.83],[1,1]],inner:[[.95,1],[.8,.83],[.61,.61],[.44,.39],[.31,.19],[.25,.08],[0,.08]]};function kc(){let e=[];for(let t of xc){let n=[...Oc.outer,[1.02,1.008],...Oc.inner].map(e=>new k(e[0]*t.r,e[1]*3));e.push(Ec(new oi(n,28).rotateX(Math.PI/2).translate(t.x,t.y,t.startZ)))}return Dc(e)}function Ac(){return Ec(new ii(1,1,28,10,!0).translate(0,.5,0).rotateX(Math.PI/2))}function jc(){let e=[];for(let t=0;t<=14;t++){let n=t/14;e.push(new k(1+.5*n,n))}return Ec(new oi(e,24).rotateX(Math.PI/2))}function Mc(){return Ec(new oi([new k(0,0),new k(1,0)],20).rotateX(Math.PI/2))}var Nc=e=>e.translate(-B.x,-B.y,-B.z),Pc=[15,16],Fc=_c.map((e,t)=>t).filter(e=>e<13||e>19),Ic=-.12,Lc=(e,t)=>z(_c[e][0],t,_c[e][1]),Rc=e=>{let[t,n]=_c[e];return z(t*.88,vc.ceil,V.z+(n-V.z)*.88)},zc=V.cabinRadius*.88,Bc=e=>vc.ceil+.78*(1-(e/zc)**2),Vc=(e,t,n)=>z(e*Math.sin(t),n,V.z-e*Math.cos(t));function Hc(e,t){let n=(e,t)=>{let n=zc*t/12;return Vc(n,(e/96-.5/V.segments)*Math.PI*2,Bc(n))},r=(e,n)=>{let r=zc*n/12,i=(e/96-.5/V.segments)*Math.PI*2,a=1.56*r/(zc*zc);return z(a*Math.sin(i),1,-a*Math.cos(i)).normalize().multiplyScalar(t?-1:1)},i=(t,n,r,i,a,o)=>{let s=n.clone().sub(t).cross(r.clone().sub(t));if(!(s.lengthSq()<1e-14)){s.dot(i)<0&&([n,r]=[r,n],[a,o]=[o,a]);for(let i of[t,n,r])e.p.push(i.x,i.y,i.z);for(let t of[i,a,o])e.n.push(t.x,t.y,t.z)}};for(let e=0;e<12;e++)for(let t=0;t<96;t++){let a=n(t,e),o=n(t+1,e),s=n(t+1,e+1),c=n(t,e+1),l=r(t,e),u=r(t+1,e),d=r(t+1,e+1),f=r(t,e+1);i(a,o,s,l,u,d),i(a,s,c,l,d,f)}}var Uc=Fc.map(e=>{let t=(e+1)%_c.length,n=Lc(e,Ic),r=Lc(t,Ic),i=Rc(t),a=Rc(e),o=.0275/n.distanceTo(r);return{name:e===0?`front`:e<V.segments/2?`starboard`:`port`,index:e,pts:[n.clone().lerp(r,o),r.clone().lerp(n,o),i.clone().lerp(a,o).add(z(0,-.06,0)),a.clone().lerp(i,o).add(z(0,-.06,0))]}}),Wc=Uc.map(e=>({...e,pts:e.pts.map(e=>e.clone().sub(B)),normal:e.pts[1].clone().sub(e.pts[0]).cross(e.pts[2].clone().sub(e.pts[0])).normalize()}));function Gc(){return Wc}function H(e,t,n,r=.035){let i=n.clone().sub(t).normalize(),a=new m().crossVectors(i,Math.abs(i.y)>.95?z(1,0,0):fc).normalize().multiplyScalar(r),o=new m().crossVectors(i,a).normalize().multiplyScalar(r),s=e=>[e.clone().add(a).add(o),e.clone().sub(a).add(o),e.clone().sub(a).sub(o),e.clone().add(a).sub(o)],c=s(t),l=s(n),u=t.clone().add(n).multiplyScalar(.5);for(let t=0;t<4;t++)e.quad(c[t],c[(t+1)%4],l[(t+1)%4],l[t],u,4);e.poly(c,u),e.poly(l,u)}function Kc(e){let t=new Tc,n=new Tc,r=new Tc,i=z(0,.6,-2),a=(t,n,r,a,o,s=1.5)=>{let c=new m().crossVectors(r.clone().sub(n),a.clone().sub(n)).normalize();c.dot(n.clone().sub(i))<0&&c.negate(),e&&c.negate(),t.quad(n,r,a,o,{n:c},s)};for(let r=0;r<_c.length;r++){let i=(r+1)%_c.length,o=Lc(r,vc.floor),s=Lc(i,vc.floor),c=Rc(i),l=Rc(r);Fc.includes(r)?(a(t,o,s,Lc(i,Ic),Lc(r,Ic)),H(t,Lc(r,Ic),l,.0275),H(t,l,c,.055),H(t,Lc(r,Ic),Lc(i,Ic),.045)):!Pc.includes(r)&&!(e&&r>=14&&r<=18)&&a(n,o,s,c,l),t.tess(o,s,z(0,vc.floor,V.z),{n:e?fc:z(0,-1,0)},1)}Hc(t,e);for(let e of Uc)a(r,...e.pts,5);return{frame:t,wall:n,glass:r}}var qc=[{a:[-5.8,-.65,-7.2],b:[-5.2,-.65,-7.5],col:[.18,.65,1],k:.5,wall:!0},{a:[5.8,-.65,-7.2],b:[5.2,-.65,-7.5],col:[.18,.65,1],k:.5,wall:!0},{a:[-1,2,-4.2],b:[1,2,-4.2],col:[.45,.7,1],k:.6},{a:[0,.2,-4.5],b:[0,.2,-4.5],col:[.2,.5,1],k:.6,glow:!0},...[7.5,13.5,19.5,22.5].map(e=>({a:[-.8,1.48,e],b:[.8,1.48,e],col:[1,.7,.42],k:1.1})),...[-1,1].map(e=>({a:[e*3,1.4,8.5],b:[e*3,1.4,12],col:e<0?[1,.65,.35]:[.4,.7,1],k:1})),((e,t)=>({a:[e.base.x+B.x-t[0],e.base.y+B.y+e.top+.3,e.base.z+B.z-t[1]],b:[e.base.x+B.x+t[0],e.base.y+B.y+e.top+.3,e.base.z+B.z+t[1]],col:[.2,.75,1],k:.18,glow:!0}))(ms,[ms.l*.3*Math.sin(ms.yaw||0),ms.l*.3*Math.cos(ms.yaw||0)])],U=(e,t,n,r)=>({min:[e-B.x,vc.floor-B.y,t-B.z],max:[n-B.x,vc.floor-B.y+.02,r-B.z]}),Jc=()=>{let e=[],t=[];for(let n of[-.5,.5])for(let r of[R.d/2,-.165]){let i=R.base.clone().add(B).addScaledVector(R.right,n).addScaledVector(R.normal,r);e.push(i.x),t.push(i.z)}return U(Math.min(...e)-.23,Math.min(...t)-.23,Math.max(...e)+.23,Math.max(...t)+.23)},Yc=()=>{let e=ms,t=e.base.x+B.x,n=e.base.z+B.z,r=Math.abs(Math.sin(e.yaw||0))>.5,i=e.w/2+e.rail+.23,a=e.l/2+e.rail+.23,o=r?a:i,s=r?i:a;return U(t-o,n-s,t+o,n+s)},Xc=()=>{let e=bs,t=Ss(),n=(e,n)=>t.at(e,0,n).add(B),r=e=>U(Math.min(...e.map(e=>e.x))-.23,Math.min(...e.map(e=>e.z))-.23,Math.max(...e.map(e=>e.x))+.23,Math.max(...e.map(e=>e.z))+.23),i=[];for(let t=0;t<=12;t++)for(let r of[e.deskIn+.1,e.deskOut]){let[a,,o]=Cs((t/6-1)*e.deskSpan/Zc,0,r);i.push(n(a,o))}let a=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.push(n(.3*Math.sin(t),.3*Math.cos(t)))}return[r(i),r(a)]},Zc=Math.PI/180,Qc={eye:1.65,floor:vc.floor-B.y,ceiling:1.95-B.y,seat:[-1.3,vc.floor-B.y,.2],areas:[U(-12.45,-8.65,12.45,16.25),U(-4.3,5.5,4.3,23.1)],boundary:_c.map(([e,t])=>[e*.945-B.x,V.z+(t-V.z)*.945-B.z]),radius:.23,extension:U(-4.3,6.1,4.3,23.1),obstacles:[U(-1.04,-5.22,1.03,-3.86),U(-.65,-3.92,.65,-2.37),Jc(),Yc(),U(-13,5.48,-.87,6.12),U(.87,5.48,13,6.12),...[-1,1].flatMap(e=>[U(e*1.5-.3,6.12,e*1.5+.3,9.43),U(e*1.5-.3,10.77,e*1.5+.3,17.3)]),U(-4.6,6.1,-4.25,23.4),U(4.25,6.1,4.6,23.4),U(-4.6,13.5,-1.5,14.1),U(1.5,13.5,4.6,14.1),U(-4.6,17.3,-.87,17.9),U(.87,17.3,4.6,17.9),U(-4.6,20.8,-.87,21.4),U(.87,20.8,4.6,21.4),U(-4.6,23.1,4.6,23.6),U(-4.25,7.2,-3.25,12.6),U(3.2,7.2,4.25,12.6),U(-3.85,18.3,-2.2,20.4),U(2.2,18.3,3.85,20.4),U(-3.48,11.8,-2.12,13.2),U(-4.13,21.37,-2.67,23.1),U(2.67,21.37,4.13,23.1),...Xc()]};function $c(e,t,n,r,i,a=0){let o=(e,t)=>Vc(t,e,Bc(t)+a);e.quad(o(t,r),o(n,r),o(n,i),o(t,i),{n:fc},1.2)}function el(){let e=Kc(!1),t=e.frame,n=new Tc,r=e.wall,i=new Tc,a=new Tc,o=new Tc,s=new Tc,c=[],l=e=>(e/96-.5/V.segments)*Math.PI*2,u=[[V.cabinRadius,-.12],[V.radius,-.32],[V.radius,-.4],[12.45,-.95],[8.8,-1.42],[0,-1.42]];for(let e=0;e<u.length-1;e++)for(let t=0;t<96;t++){let[r,a]=u[e],[s,c]=u[e+1];(e<3?o:n).quad(Vc(r,l(t),a),Vc(r,l(t+1),a),Vc(s,l(t+1),c),Vc(s,l(t),c),z(0,0,V.z),1.2),e===1&&H(i,Vc(r,l(t),a),Vc(r,l(t+1),a),.018)}for(let e of[4.4,7.7,10.45])for(let t=0;t<48;t++){let n=t*Math.PI/24,i=(t+1)*Math.PI/24;$c(r,n,i,e-.09,e+.1,.015),$c(o,n+.007,i-.007,e-.07,e+.07,.045)}for(let e of[-1,1]){let c=e*135*Math.PI/180;$c(r,c-.19,c+.19,3.9,6.8,.04);for(let e=0;e<13;e++){let t=4.05+e*.205;H(a,Vc(t,c-.17,Bc(t)+.085),Vc(t,c+.17,Bc(t)+.085),.035)}for(let e of[c-.2,c+.2])H(o,Vc(3.85,e,Bc(3.85)+.07),Vc(6.85,e,Bc(6.85)+.07),.055);H(s,Vc(6.95,c-.1,Bc(6.95)+.035),Vc(6.95,c+.1,Bc(6.95)+.035),.022);for(let r of[-3.6,3.6]){let o=e*3.1;n.bevelBox(z(o,-1.44,r),.4,.04,.75,.035),H(a,z(o,-1.47,r-.5),z(o+e*.3,-1.7,r+.35),.06),H(t,z(o+e*.3,-1.7,r+.35),z(o,-1.73,r-.05),.07),t.bevelBox(z(o,-1.78,r-.1),.22,.045,.4,.03),H(i,z(o,-1.49,r-.35),z(o+e*.2,-1.65,r+.22),.018)}}let f=[[2.05,2.38],[1.94,2.45],[1.5,2.62],[.2,2.67]];for(let e=0;e<f.length-1;e++)for(let t=0;t<48;t++){let n=t*Math.PI/24,i=(t+1)*Math.PI/24,[a,s]=f[e],[c,l]=f[e+1];(e===0?r:o).quad(Vc(a,n,s),Vc(a,i,s),Vc(c,i,l),Vc(c,n,l),z(0,1,V.z),1)}o.poly(Array.from({length:48},(e,t)=>Vc(.2,t*Math.PI/24,2.67)),{n:fc}),c.push(Ec(new ni(.34,20,10).scale(1,.55,1).translate(0,2.7,V.z))),c.push(Ec(new ai(.66,.065,6,40).rotateX(Math.PI/2).translate(0,2.28,V.z+3.5))),c.push(Ec(new ai(.49,.025,5,32).rotateX(Math.PI/2).translate(0,2.29,V.z+3.5)));for(let e=0;e<8;e++){let t=e*Math.PI/4;i.box(z(Math.sin(t)*.66,2.34,V.z+3.5+Math.cos(t)*.66),.05,.025,.05)}for(let e of[-1,1]){H(a,z(e*.45,2.35,2),z(e*.5,3.05,2.3),.018);for(let t=0;t<3;t++)H(a,z(e*.5,2.55+t*.16,2.1+t*.07),z(e*.82,2.55+t*.16,2.1+t*.07),.012)}for(let e of xc){let l=[[3,.05,.06],[5.8,1.2,.72],[9,1.82,1.05],[15.2,1.9,1.15],[20.3,1.78,1.3],[23.6,1.63,1.5],[24.6,1.56,1.55]],u=(t,n)=>{let[r,i,a]=t,o=n*Math.PI/16;return z(e.x+i*Math.cos(o),e.y+a*Math.sin(o),r)};for(let e=0;e<l.length-1;e++)for(let t=0;t<32;t++){let n=t<17?o:r,i=(e,t)=>{let n=l[Math.max(0,e-1)],r=l[Math.min(l.length-1,e+1)],i=l[e],a=t*Math.PI/16;return z(Math.cos(a)/i[1],Math.sin(a)/i[2],-((r[1]-n[1])*Math.cos(a)**2/i[1]+(r[2]-n[2])*Math.sin(a)**2/i[2])/(r[0]-n[0])).normalize()},a=[u(l[e],t),u(l[e],t+1),u(l[e+1],t+1),u(l[e+1],t)],s=[i(e,t),i(e,t+1),i(e+1,t+1),i(e+1,t)];for(let e of[[0,1,2],[0,2,3]]){let[t,r,i]=e.map(e=>a[e]);r.clone().sub(t).cross(i.clone().sub(t)).dot(s[e[0]])<0&&e.reverse();for(let t of e)n.p.push(...a[t].toArray()),n.n.push(...s[t].toArray())}}r.poly(Array.from({length:32},(e,t)=>u(l[0],t)),{n:z(0,0,-1)});let d=Math.sign(e.x),f=[z(d*4.4,1.55,9),z(d*11.8,1,8),z(d*12.6,1.2,19),z(d*4.4,1.55,18.5)];o.poly(f,{n:fc});let p=f.map(e=>z(e.x,-1.05,e.z));n.poly(p,{n:z(0,-1,0)});for(let e=0;e<4;e++)t.quad(f[e],f[(e+1)%4],p[(e+1)%4],p[e],z(d*8,0,15),2.5);let m=[z(d*6.2,1.58,12),z(d*10.4,1.36,11.1),z(d*10.7,1.4,17.4),z(d*6.2,1.58,16.3)];r.poly(m,{n:fc});for(let e=0;e<12;e++){let t=(e+.5)/12;H(r,m[0].clone().lerp(m[3],t).add(z(0,.07,0)),m[1].clone().lerp(m[2],t).add(z(0,.07,0)),.045)}for(let e=0;e<4;e++)H(i,m[e],m[(e+1)%4],.045);for(let t=0;t<5;t++){let n=e.x+d*(t-2)*.42;H(r,z(n,1.25,11+t*.25),z(n,1.5,19.8),.1),H(o,z(n,1.35,11+t*.25),z(n,1.6,19.8),.065)}for(let t=0;t<10;t++)H(a,z(e.x-d*1.85,-.35,13+t*.45),z(e.x-d*1.85,.7,13.3+t*.45),.045);H(s,z(e.x+d*1.8,.25,11),z(e.x+d*1.78,.35,19.5),.025),c.push(Ec(new ai(e.r*1.025,.045,6,48).translate(e.x,e.y,e.exitZ)));for(let t=0;t<20;t++){let n=t*Math.PI/10;H(a,z(e.x+Math.cos(n)*e.r*.5,e.y+Math.sin(n)*e.r*.5,e.startZ+.6),z(e.x+Math.cos(n)*e.r,e.y+Math.sin(n)*e.r,e.exitZ-.08),.022)}}let p=[[7.5,4.7,1.8],[14,4.9,2],[21.5,4.8,1.8],[23.6,4.5,1.4]],m=([e,t,n])=>[z(-t,-1.15,e),z(-t,1.1,e),z(-t+.5,n,e),z(t-.5,n,e),z(t,1.1,e),z(t,-1.15,e)];for(let e=0;e<p.length-1;e++){let n=m(p[e]),r=m(p[e+1]);for(let e=0;e<6;e++)t.quad(n[e],n[(e+1)%6],r[(e+1)%6],r[e],z(0,0,15),2)}t.poly(m(p.at(-1)),{n:z(0,0,1)}),r.bevelBox(z(0,.18,23.615),1.25,1.05,.025,.02),c.push(Ec(new ai(.78,.065,6,32).translate(0,.18,23.66))),c.push(Ec(new ai(.62,.025,4,32).translate(0,.18,23.68)));for(let e of[-1,1]){H(s,z(e*1.35,-.6,23.65),z(e*1.35,.95,23.65),.018);for(let t=0;t<3;t++)a.box(z(e*2.9,-.5+t*.55,23.65),.27,.06,.035,.02)}for(let e of[-1,1]){H(s,z(e*4.6,.95,15),z(e*4.45,.9,22.8),.023);for(let t=0;t<6;t++)o.bevelBox(z(e*2.9,2.01,15+t*.65),.55,.035,.19,.03)}let h=[[2,.35,2.9],[4.5,1.1,3.05],[8,1.8,2.9],[13,2.6,2.4],[19.8,2.2,2.12]];for(let e=0;e<h.length-1;e++){let t=([e,t,n])=>[z(-t,2.02,e),z(-t*.7,n,e),z(t*.7,n,e),z(t,2.02,e)],n=t(h[e]),r=t(h[e+1]);for(let e=0;e<3;e++)o.quad(n[e],n[e+1],r[e+1],r[e],{n:e===1?fc:z(e===0?-1:1,.5,0)},2)}for(let e of[-1,1])H(r,z(e*.9,2.7,6),z(e*2.35,2.15,16),.065),H(s,z(e*1.7,2.4,10.5),z(e*2.1,2.2,13.2),.022);H(a,z(0,3,6.1),z(0,4,7),.022);for(let e of[-120,-75,-30,30,75,120,180]){let t=e*Math.PI/180,n=10.6;for(let e=0;e<4;e++)H(s,Vc(n,t+(e-2)*.018,Bc(n)+.045),Vc(n,t+(e-1)*.018,Bc(n)+.045),.014)}for(let e of Uc){let[,,t,n]=e.pts;H(r,t,n,.035)}for(let e of Cc)r.bevelBox(z(e.x,e.y,e.z),.08,.12,.08,.025);for(let e of wc){let t=new ii(.055,.11,10,1,!0);t.applyQuaternion(new d().setFromUnitVectors(fc,e.dir.clone().negate()));let n=e.pos.clone().addScaledVector(e.dir,-.055);c.push(Ec(t.translate(n.x,n.y,n.z)))}let g=e=>{let t=new Tc;for(let n of[65,110]){let r=Vc(12.78,e*n*Math.PI/180,-.3);t.box(r,.025,.035,.08)}return t.geometry()};return t.bevelBox(z(0,-1.45,V.z),.55,.03,.8,.025),c.push(Ec(new ai(.22,.025,5,24).rotateX(Math.PI/2).translate(0,-1.49,V.z))),{hull:t.geometry(),armor:o.geometry(),practicals:s.geometry(),tiles:n.geometry(),carbon:r.geometry(),glass:e.glass.geometry(),edge:i.geometry(),metal:Dc([a.geometry(),...c]),nozzle:kc(),lights:{port:g(-1),starboard:g(1),strobe:Ec(new ni(.045,8,6).translate(0,2.91,V.z))},plume:Ac(),exhaust:jc(),throat:Mc(),cockpitEye:pc.clone()}}function tl(e,t=[0,0,0]){return e.geometry({color:t})}function nl(e,t,n){let r=ms,i=r.base.x+B.x,a=r.base.z+B.z,o=vc.floor,s=r.w/2,c=r.l/2,l=r.rail,u=s+l,d=c+l,f=r.top,p=Math.cos(r.yaw||0),m=Math.sin(r.yaw||0),h=Math.abs(m)>.5,g=(e,t,n)=>z(i+e*p+n*m,o+t,a-e*m+n*p),_=(e,t,n,r,i,a,...o)=>e[t](n,h?a:r,i,h?r:a,...o);_(t,`box`,g(0,.04,0),u-.22,.04,d-.22),_(e,`bevelBox`,g(0,.4,0),u-.1,.32,d-.1,.05),_(e,`bevelBox`,g(0,(.7+f-.005)/2,0),u,(f-.005-.7)/2,d,.03),_(t,`box`,g(0,f-.0025,0),s,.0025,c);let v=f+r.railH/2;for(let t of[-1,1]){_(e,`bevelBox`,g(t*(s+l/2),v,0),l/2,r.railH/2,d,.012),_(e,`bevelBox`,g(0,v,t*(c+l/2)),s,r.railH/2,l/2,.012),_(n,`box`,g(t*(s+.004),f+.012,0),.004,.006,c),_(n,`box`,g(0,f+.012,t*(c+.004)),s,.006,.004),_(n,`box`,g(t*(u+.004),.712,0),.004,.006,d),_(n,`box`,g(0,.712,t*(d+.004)),u,.006,.004),_(n,`box`,g(t*(u-.21),.003,0),.008,.002,d-.21),_(n,`box`,g(0,.003,t*(d-.21)),u-.21,.002,.008);for(let e of[-1,1])_(n,`box`,g(t*(s-.03),f+.004,e*(c-.03)),.016,.004,.016)}}function rl(){let e=Kc(!0),t=new Tc,n=new Tc,r=new Tc,i=new Tc,a=new Tc,o=new Tc;for(let e of Uc){let[n,r]=e.pts;H(t,n.clone().add(z(0,-.035,0)),r.clone().add(z(0,-.035,0)),.065),H(a,n.clone().add(z(0,-.15,.01)),r.clone().add(z(0,-.15,.01)),.009)}t.box(z(0,vc.floor-.045,14.7),4.5,.035,8.7),t.box(z(0,1.56,14.7),4.5,.04,8.7);for(let e of[-1,1])r.box(z(e*4.5,.3,14.7),.07,1.25,8.7);r.box(z(0,.3,23.4),4.5,1.25,.07);let s=(e,t,n,i)=>{let a=(n+i)/2,o=(i-n)/2;e===`z`?r.box(z(a,.3,t),o,1.25,.06):r.box(z(t,.3,a),.06,1.25,o)};s(`z`,5.8,-12.1,-1.1),s(`z`,5.8,1.1,12.1);for(let e of[-1,1])s(`x`,e*1.5,5.8,9.2),s(`x`,e*1.5,11,17.6),s(`z`,13.8,e<0?-4.5:1.5,e<0?-1.5:4.5);for(let e of[17.6,21.1])s(`z`,e,-4.5,-1.1),s(`z`,e,1.1,4.5);for(let e of Ns){let n=(t,n,r=0)=>e.axis===`z`?z(e.x+t,n,e.z+r):z(e.x+r,n,e.z+t);for(let r of[-1,1])H(t,n(r*(e.width/2+.07),vc.floor),n(r*(e.width/2+.07),1.4),.07),H(a,n(r*(e.width/2+.02),-.6,-.085),n(r*(e.width/2+.02),1.1,-.085),.008);H(t,n(-e.width/2-.1,1.42),n(e.width/2+.1,1.42),.08)}for(let e of qc){if(e.glow)continue;let n=z(...e.a),r=z(...e.b);H(t,n,r,.04),H(a,n.clone().add(z(0,-.045,0)),r.clone().add(z(0,-.045,0)),.009)}for(let e of[-1,1]){for(let t=-6.4;t<23;t+=.85){let n=Qc.obstacles[2],r=e*1.12-B.x,a=t-B.z;if(r>n.min[0]&&r<n.max[0]&&a+.105>n.min[2]&&a-.105<n.max[2])continue;let o=Qc.obstacles[3];r>o.min[0]&&r<o.max[0]&&a+.105>o.min[2]&&a-.105<o.max[2]||i.box(z(e*1.12,vc.floor+.003,t),.014,.002,.21)}for(let t=6.7;t<23;t+=2.2)n.bevelBox(z(e*1.4,.15,t),.035,1.04,.035,.02),n.box(z(e*1.39,-.7,t),.018,.05,.5)}let c=R.base.clone().add(B).clone().addScaledVector(R.normal,-.13),l=(e,t)=>c.clone().addScaledVector(R.right,e).add(z(0,t,0));H(t,l(-.49,.06),l(.49,.06),.06),H(t,l(-.49,R.h-.04),l(.49,R.h-.04),.045);for(let e of[-.49,.49])H(t,l(e,.05),l(e,R.h-.04),.035);t.bevelBox(z(-3.85,-.65,10),.42,.3,2.4,.09);for(let e=0;e<5;e++)o.bevelBox(z(-3.75,-.29,8.05+e*.94),.45,.1,.43,.06),o.bevelBox(z(-4.18,.12,8.05+e*.94),.1,.4,.43,.07);t.bevelBox(z(-2.8,-.25,12.5),.45,.045,.45,.08),t.box(z(-2.8,-.6,12.5),.07,.35,.07);for(let e=0;e<4;e++){let n=8+e*1.05;if(e===0){let e=us,n=e.y0+e.h/2;t.box(z(e.x+.32,n,e.z),.31,e.h/2,.48);for(let r of[-1,1])t.box(z(e.x-.012,n,e.z+r*(e.w/2+.016)),.014,e.h/2+.02,.016);for(let n of[e.y0-.012,e.y0+e.h+.012])t.box(z(e.x-.012,n,e.z),.014,.012,e.w/2+.032)}else{t.bevelBox(z(3.8,-.34,n),.42,.6,.45,.055),t.bevelBox(z(3.75,.3,n),.48,.035,.48,.03),t.box(z(4.22,.8,n),.08,.45,.45);for(let e=0;e<6;e++)t.box(z(3.36,-.5+e*.08,n),.018,.018,.35);i.box(z(3.33,.02,n),.006,.012,.14)}}for(let e of[-1,1])for(let n=0;n<2;n++){t.bevelBox(z(e*3.1,0,18.75+n*.9),.55,.95,.38,.07);for(let r=0;r<7;r++)t.box(z(e*2.52,.2+r*.1,18.75+n*.9),.02,.018,.28);i.box(z(e*2.5,.9,18.75+n*.9),.008,.02,.11)}for(let e of[-1,1])t.bevelBox(z(e*3.4,-.68,22.3),.5,.25,.7,.07),o.bevelBox(z(e*3.4,-.36,22.3),.49,.08,.68,.06);let u=[];Ns.forEach((e,t)=>{for(let n of[-1,1]){let r=new Tc,i=e.axis===`z`?z(e.x+n*e.width/4,.2,e.z):z(e.x,.2,e.z+n*e.width/4);r.bevelBox(i,e.axis===`z`?e.width/4-.008:.065,1.14,e.axis===`z`?.065:e.width/4-.008,.025),u.push(tl(r,[t,n,e.axis===`z`?0:1]))}}),nl(t,r,a);let d=ic({frame:Nc(tl(e.frame)),wall:Nc(tl(e.wall)),glass:Nc(tl(e.glass))});return d.cabin={frame:Dc([Nc(tl(t)),Nc(tl(n,[2,0,0])),d.scienceFrame]),wall:Nc(tl(r)),lamps:Nc(tl(i,[.3,0,0])),lights:Nc(tl(a,[1,0,0]))},d.seat=Dc([d.seat,Nc(tl(o))]),d.doors=Nc(Dc(u)),d}var il=e=>e.toFixed(5),al=e=>`vec3f(${e.toArray().map(il).join(`,`)})`,ol;function sl(){if(ol)return ol;let e=fs();for(let[t,n]of Object.entries(e))t!==`mars`&&(n.center.y-=Ko);return ol=new A({name:`Asterline interior reflections`,deps:[j],code:`
// The circular glass band is approximated by its tapered envelope for soft light
// transport. Visible glass and HUD clipping still use the exact planar windows.
fn cabinWindow(p: vec3f, ray: vec3f) -> f32 {
    let q = p + vec3f(${il(B.x)},${il(B.y)},${il(B.z-V.z)});
    let taper = ${il(V.cabinRadius*.12/(vc.ceil+.12))};
    let radius = ${il(V.cabinRadius)} - taper*(q.y+0.12);
    let a = dot(ray.xz,ray.xz)-taper*taper*ray.y*ray.y;
    let b = dot(q.xz,ray.xz)+radius*taper*ray.y;
    let c = dot(q.xz,q.xz)-radius*radius;
    let disc = b*b-a*c;
    let den = select(-1.0,1.0,a>=0.0)*max(abs(a),0.00001);
    let t0 = (-b-sqrt(max(disc,0.0)))/den;
    let t1 = (-b+sqrt(max(disc,0.0)))/den;
    let t = min(select(1e5,t0,t0>0.001),select(1e5,t1,t1>0.001));
    let hit = q+ray*t;
    let height = smoothstep(-0.12,-0.05,hit.y)*(1.0-smoothstep(1.50,1.59,hit.y));
    // The aft bulkhead blocks outside light from entering the inhabited spine.
    let bridge = (1.0-smoothstep(5.65,5.8,p.z+${il(B.z)}))*(1.0-smoothstep(5.65,5.8,hit.z+${il(V.z)}));
    let angle = atan2(hit.x,-hit.z);
    let seam = abs(fract(angle/${il(Math.PI*2/V.segments)}+0.5)-0.5);
    let mullion = 1.0-smoothstep(0.477,0.493,seam);
    return height*bridge*mullion*select(0.0,1.0,disc>0.0 && t<1e4);
}
fn cabinDisplayReflection(p: vec3f, R: vec3f, roughness: f32) -> vec3f {
    var glow = vec3f(0.0);
    ${Object.entries(e).map(([e,t])=>`{
        let N=${al(t.normal)}; let den=dot(R,N);
        let t=dot(${al(t.center)}-p,N)/(select(-1.0,1.0,den>=0.0)*max(abs(den),0.0001));
        let hit=p+R*t-${al(t.center)};
        let xy=vec2f(dot(hit,${al(t.right)}),dot(hit,${al(t.up)}));
        let blur=0.008+max(t,0.0)*roughness*0.08;
        let edge=abs(xy)-vec2f(${il(t.w/2)},${il(t.h/2)});
        let mask=(1.0-smoothstep(-blur,blur,edge.x))*(1.0-smoothstep(-blur,blur,edge.y));
        // A filtered luminance proxy, not a second upload of rapidly changing screen text.
        let row=0.6+0.4*cos(xy.y*180.0)*exp(-blur*70.0);
        glow+=vec3f(${e===`clocks`?`0.65,0.55,0.32`:`0.18,0.55,0.85`})*mask*row*select(0.0,0.38,t>0.0 && den<0.0);
    }`).join(`
`)}
    return glow;
}
`}),ol}var cl=a({DECK_G:()=>ll,DECK_MAPS:()=>_l,deck:()=>bl,default:()=>yl}),ll=.25,ul=ll.toFixed(3),dl=`
fn deck_lat( c: vec2i, per: vec2i, seed: u32 ) -> f32 {
	let w = vec2u( u32( ( ( c.x % per.x ) + per.x ) % per.x ), u32( ( ( c.y % per.y ) + per.y ) % per.y ) );
	return hashU( w.x * 7919u + seed * 131u + 13u, w.y * 104729u + seed + 7u );
}
fn deck_pn( p: vec2f, per: vec2i, seed: u32 ) -> f32 {
	let q = p * vec2f( per );
	let i = vec2i( floor( q ) );
	let u = fract( q );
	let s = u * u * ( 3.0 - 2.0 * u );
	return mix( mix( deck_lat( i, per, seed ), deck_lat( i + vec2i( 1, 0 ), per, seed ), s.x ),
		mix( deck_lat( i + vec2i( 0, 1 ), per, seed ), deck_lat( i + vec2i( 1, 1 ), per, seed ), s.x ), s.y ) * 2.0 - 1.0;
}
fn deck_fbm( p: vec2f, base: i32, seed: u32 ) -> f32 {
	return deck_pn( p, vec2i( base ), seed ) * 0.5 + deck_pn( p, vec2i( base * 2 ), seed + 1u ) * 0.27
		+ deck_pn( p, vec2i( base * 4 ), seed + 2u ) * 0.14 + deck_pn( p, vec2i( base * 8 ), seed + 3u ) * 0.09;
}
fn deck_h( c: vec2i, per: i32, seed: u32 ) -> f32 { return deck_lat( c, vec2i( per ), seed ); }
`,fl=(e,t)=>`
	let e = ${(1/t).toFixed(8)};
	let sx = ( ${e}( uv + vec2f( e, 0.0 ) ) - ${e}( uv - vec2f( e, 0.0 ) ) ) / ( 2.0 * e * m );
	let sy = ( ${e}( uv + vec2f( 0.0, e ) ) - ${e}( uv - vec2f( 0.0, e ) ) ) / ( 2.0 * e * m );
	let grad = clamp( vec2f( 0.5 ) + vec2f( sx, sy ) * ${ul}, vec2f( 0.0 ), vec2f( 1.0 ) );
`,pl=`
${dl}
const DECK_PIT_PER: i32 = 80;
fn deck_pit( uv: vec2f ) -> f32 {
	let q = uv * f32( DECK_PIT_PER );
	let i = vec2i( floor( q ) );
	var depth = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let on = deck_h( c, DECK_PIT_PER, 3u );
			if ( on > 0.36 ) { continue; }
			let o = vec2f( deck_h( c, DECK_PIT_PER, 4u ), deck_h( c, DECK_PIT_PER, 5u ) );
			// radius in cells ( one cell is 6.25 mm ): 0.25 .. 0.9 mm, the small ones far more common
			let rr = deck_h( c, DECK_PIT_PER, 6u );
			let r = ( 0.04 + 0.1 * rr * rr ) ;
			let d = length( q - ( vec2f( c ) + o ) ) / r;
			depth = max( depth, sat( 1.0 - d * d ) * ( 0.5 + 0.5 * rr ) );
		}
	}
	return depth;
}
fn deck_plateH( uv: vec2f ) -> f32 {
	// metres: pits up to 0.12 mm deep, orange peel 0.015 mm at 4 mm
	return - 0.00012 * deck_pit( uv ) + 0.000015 * deck_pn( uv, vec2i( 125 ), 9u ) + 0.000008 * deck_pn( uv, vec2i( 250 ), 10u );
}
// scratches: one short straight segment per 25 mm cell ( up to 45 mm long, any angle ), 0.3 .. 0.6 mm wide
fn deck_scratch( uv: vec2f ) -> f32 {
	let per = 20;
	let q = uv * f32( per );
	let i = vec2i( floor( q ) );
	var s = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			if ( deck_h( c, per, 21u ) > 0.55 ) { continue; }
			let a = deck_h( c, per, 22u ) * 3.14159265;
			let dir = vec2f( cos( a ), sin( a ) );
			let len = 0.3 + 0.6 * deck_h( c, per, 23u );
			let ctr = vec2f( c ) + vec2f( deck_h( c, per, 24u ), deck_h( c, per, 25u ) );
			let rel = q - ctr;
			let t = clamp( dot( rel, dir ), - len, len );
			let d = length( rel - dir * t ) * 25.0; // mm
			let w = 0.15 + 0.15 * deck_h( c, per, 26u );
			let taper = 1.0 - abs( t ) / len;
			s = max( s, ( 1.0 - smoothstep( w * 0.5, w + 0.5, d ) ) * ( 0.35 + 0.65 * deck_h( c, per, 27u ) ) * sqrt( taper ) );
		}
	}
	return s;
}
fn bake_deck_plate( uv: vec2f, m: f32 ) -> vec4f {
${fl(`deck_plateH`,1024)}
	return vec4f( grad, deck_scratch( uv ), deck_pit( uv ) );
}
`,ml=`
${dl}
fn bake_deck_grime( uv: vec2f, m: f32 ) -> vec4f {
	// soft fields, never clipped: wear and dirt fade in and out without island edges
	let dirt = sat( deck_fbm( uv, 4, 31u ) * 0.8 + 0.12 * deck_fbm( uv, 32, 32u ) + 0.5 );
	let tone = sat( deck_fbm( uv + 0.31, 2, 33u ) * 0.9 + 0.5 );
	let smear = sat( deck_fbm( uv, 8, 34u ) * 1.4 + 0.5 );
	// scuffs: rubber heel marks, short and elongated along +v ( 2 cm across, 15 cm along ), sparse
	let sc1 = deck_pn( uv, vec2i( 200, 26 ), 35u );
	let sc2 = deck_pn( uv, vec2i( 320, 40 ), 36u );
	let gate = smoothstep( 0.1, 0.5, deck_pn( uv, vec2i( 24, 6 ), 37u ) );
	let scuff = sat( smoothstep( 0.42, 0.78, sc1 ) * 0.7 + smoothstep( 0.5, 0.85, sc2 ) * 0.6 ) * gate;
	return vec4f( dirt, tone, smear, scuff );
}
`,hl=`
${dl}
fn deck_lugH( uv: vec2f ) -> f32 {
	let q = uv * 4.0; // 0.12 m tile, 4 cells of 30 mm
	let i = floor( q );
	let f = ( fract( q ) - 0.5 ) * 30.0; // mm
	let flip = ( i32( i.x ) + i32( i.y ) ) & 1;
	let a = select( vec2f( 0.7071, 0.7071 ), vec2f( 0.7071, -0.7071 ), flip == 1 );
	let s = dot( f, a );
	let t = dot( f, vec2f( - a.y, a.x ) );
	let d = length( vec2f( max( abs( s ) - 10.0, 0.0 ), t ) ); // capsule, 3 mm radius
	let x = sat( 1.0 - d / 3.2 );
	return 0.0013 * sqrt( x * ( 2.0 - x ) ) * smoothstep( 0.0, 0.25, x );
}
fn bake_deck_tread( uv: vec2f, m: f32 ) -> vec4f {
${fl(`deck_lugH`,512)}
	return vec4f( grad, deck_lugH( uv ) / 0.0013, 1.0 );
}
`,gl=`
${dl}
fn deck_gritH( uv: vec2f ) -> f32 {
	let per = 50;
	let q = uv * f32( per );
	let i = vec2i( floor( q ) );
	var h = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let o = vec2f( deck_h( c, per, 41u ), deck_h( c, per, 42u ) );
			let r = 0.2 + 0.2 * deck_h( c, per, 43u );
			let d = length( q - vec2f( c ) - o ) / r;
			h = max( h, sat( 1.0 - d * d ) * ( 0.6 + 0.4 * deck_h( c, per, 44u ) ) );
		}
	}
	return 0.00025 * h;
}
fn bake_deck_grit( uv: vec2f, m: f32 ) -> vec4f {
${fl(`deck_gritH`,512)}
	return vec4f( grad, deck_gritH( uv ) / 0.00025, 1.0 );
}
`,_l=[{label:`plate`,width:1024,height:1024,metres:.5,wgsl:pl},{label:`grime`,width:1024,height:1024,metres:4,wgsl:ml},{label:`tread`,width:512,height:512,metres:.12,wgsl:hl},{label:`grit`,width:512,height:512,metres:.1,wgsl:gl}],vl=`
const DECK_G: f32 = ${ul};
fn deck_slope( t: vec4f ) -> vec2f { return ( t.xy - vec2f( 0.5 ) ) / DECK_G; }
fn deck_hash( p: vec2f ) -> f32 { return fract( sin( dot( p, vec2f( 127.1, 311.7 ) ) ) * 43758.5453 ); }
fn deck_segD( p: vec2f, a: vec2f, b: vec2f ) -> f32 {
	let e = b - a;
	return length( p - a - e * clamp( dot( p - a, e ) / dot( e, e ), 0.0, 1.0 ) );
}
// distance to the nearest walk line ( hull x, z ): the bridge aisles, the seat crossing, the centre line aft, the room doors
fn deck_walkD( h: vec2f ) -> f32 {
	var d = deck_segD( h, vec2f( -1.12, -6.4 ), vec2f( -1.12, 5.6 ) );
	d = min( d, deck_segD( h, vec2f( 1.12, -6.4 ), vec2f( 1.12, 5.6 ) ) );
	d = min( d, deck_segD( h, vec2f( -1.3, -3.2 ), vec2f( -1.12, -1.0 ) ) );
	d = min( d, deck_segD( h, vec2f( -1.12, 2.0 ), vec2f( 1.12, 2.0 ) ) );
	d = min( d, deck_segD( h, vec2f( 0.0, 2.0 ), vec2f( 0.0, 22.6 ) ) );
	d = min( d, deck_segD( h, vec2f( -2.6, 10.1 ), vec2f( 2.6, 10.1 ) ) );
	d = min( d, deck_segD( h, vec2f( -1.8, 19.2 ), vec2f( 1.8, 19.2 ) ) );
	d = min( d, deck_segD( h, vec2f( -2.2, 22.4 ), vec2f( 2.2, 22.4 ) ) );
	return d;
}
// distance to the nearest wall of the room ( hull x, z ) and a corner factor ( both walls near )
fn deck_wallD( h: vec2f, room: i32 ) -> vec2f {
	var box = vec4f( -4.5, 17.6, 4.5, 21.1 );
	switch room {
		case 0: {
			let disc = 12.45 * 0.945 - length( h - vec2f( 0.0, 3.8 ) );
			let bulk = 5.45 - h.y;
			return vec2f( min( disc, bulk ), max( disc, bulk ) );
		}
		case 1: { box = vec4f( -1.2, 5.8, 1.2, 23.1 ); }
		case 2: { box = vec4f( -4.25, 6.12, -1.8, 13.5 ); }
		case 3: { box = vec4f( 1.8, 6.12, 4.25, 13.5 ); }
		case 4: { box = vec4f( -4.25, 14.1, -1.8, 17.3 ); }
		case 5: { box = vec4f( 1.8, 14.1, 4.25, 17.3 ); }
		case 6: { box = vec4f( -4.25, 17.9, 4.25, 20.8 ); }
		case 7: { box = vec4f( -4.25, 21.4, 4.25, 23.1 ); }
		default: { return vec2f( 9.0 ); }
	}
	let dx = min( h.x - box.x, box.z - h.x );
	let dz = min( h.y - box.y, box.w - h.y );
	return vec2f( min( dx, dz ), max( dx, dz ) );
}

struct deck_Pan { id: vec2f, l: vec2f, hs: vec2f }
// plates of size ( x, z ) laid from origin; every other column slides by stagger * size.z
fn deck_panel( q: vec2f, size: vec2f, origin: vec2f, stagger: f32 ) -> deck_Pan {
	var o: deck_Pan;
	let col = floor( ( q.x - origin.x ) / size.x );
	let off = stagger * size.y * ( col - 2.0 * floor( col * 0.5 ) );
	let row = floor( ( q.y - origin.y - off ) / size.y );
	let ctr = origin + vec2f( col + 0.5, row + 0.5 ) * size + vec2f( 0.0, off );
	o.id = vec2f( col, row );
	o.l = q - ctr;
	o.hs = size * 0.5;
	return o;
}

struct deck_Fx { h: vec2f, alb: f32, dark: f32, metal: f32, rough: f32, ao: f32, cov: f32 }

// one countersunk screw at local s ( metres from its centre ), 8 mm head. kind: 0 Phillips, 1 hex, 2 Torx;
// state: 0 seated, 1 turned proud, 2 missing ( only the countersunk hole )
fn deck_screw( s: vec2f, seed: f32, fp: f32 ) -> deck_Fx {
	var f: deck_Fx;
	f.h = vec2f( 0.0 ); f.alb = 0.0; f.dark = 0.0; f.metal = 0.0; f.rough = 0.0; f.ao = 1.0; f.cov = 0.0;
	let r = length( s );
	let R = 0.004;
	let aa = max( fp * 0.75, 0.00015 );
	let st = select( select( 0.0, 1.0, seed < 0.09 ), 2.0, seed < 0.025 );
	let k = fract( seed * 7.13 );
	let ang = fract( seed * 31.7 ) * 6.2831853;
	let cs = vec2f( cos( ang ), sin( ang ) );
	let lr = vec2f( dot( s, cs ), dot( s, vec2f( - cs.y, cs.x ) ) );
	let head = 1.0 - smoothstep( R - aa, R + aa, r );
	// the ring gap round the head and the chamfer of the countersink ( 0.4 mm )
	let ring = ( 1.0 - smoothstep( 0.0002, 0.0002 + aa, abs( r - R - 0.0002 ) ) ) * min( 1.0, 0.0006 / max( fp, 1e-5 ) );
	let detail = 1.0 - smoothstep( 0.0006, 0.0025, fp );
	f.cov = 1.0 - smoothstep( R + 0.0004 - aa, R + 0.0004 + aa, r );
	let dir = s / max( r, 1e-6 );
	if ( st > 1.5 ) {
		// missing: a bright cone sloping into a dark threaded hole of 2.5 mm radius
		let hole = 1.0 - smoothstep( 0.0025 - aa, 0.0025 + aa, r );
		let cone = f.cov * ( 1.0 - hole );
		f.h = dir * 0.6 * cone * detail;
		f.alb = 0.22; f.metal = 0.85 * cone; f.rough = 0.4;
		f.dark = hole * 0.92;
		f.ao = 1.0 - 0.85 * hole - 0.25 * cone;
		return f;
	}
	// recess: Phillips cross 4.4 x 0.9 mm, hex of 1.5 mm apothem, Torx six lobes
	var rec = 0.0;
	if ( k < 0.4 ) {
		let a = abs( lr );
		let arm = max( 1.0 - smoothstep( 0.00045 - aa, 0.00045 + aa, min( a.x, a.y ) ) - smoothstep( 0.0022 - aa, 0.0022 + aa, max( a.x, a.y ) ), 0.0 );
		rec = max( arm, 1.0 - smoothstep( 0.0008 - aa, 0.0008 + aa, r ) );
	} else if ( k < 0.75 ) {
		let a = abs( lr );
		let hx = max( a.x * 0.8660254 + a.y * 0.5, a.y );
		rec = 1.0 - smoothstep( 0.0015 - aa, 0.0015 + aa, hx );
	} else {
		let th = atan2( lr.y, lr.x );
		rec = 1.0 - smoothstep( 0.0016 - aa, 0.0016 + aa, r * ( 1.0 + 0.2 * cos( 6.0 * th ) ) );
	}
	rec *= head * detail;
	// a slight crown on the head; a turned screw stands proud and tilts, its ring catching light on one side
	var hgrad = - dir * 0.08 * head * sat( r / R );
	if ( st > 0.5 ) { hgrad += cs * 0.12 * head; }
	hgrad += - dir * 0.9 * ring * select( 0.4, 1.0, st > 0.5 );
	f.h = hgrad * detail;
	// head finish: zinc-plated steel, the edge of the recess bright, the slot packed with dirt
	f.alb = 0.34 + 0.06 * k;
	f.metal = 0.6 * head;
	f.rough = 0.4 + 0.12 * k;
	f.dark = max( rec * 0.7, ring * 0.5 * select( 1.0, 0.6, st > 0.5 ) );
	f.ao = 1.0 - 0.7 * rec - 0.45 * ring;
	return f;
}

// the nearest screw of a plate: rows inset by inset along every edge at about pitch
fn deck_nearScrew( l: vec2f, hs: vec2f, inset: f32, pitch: f32 ) -> vec2f {
	let e = hs - vec2f( inset );
	let nx = max( 1.0, round( 2.0 * e.x / pitch ) );
	let nz = max( 1.0, round( 2.0 * e.y / pitch ) );
	let sx = 2.0 * e.x / nx;
	let sz = 2.0 * e.y / nz;
	// on the x edges ( x = +- e.x ), stepping along z
	let a = vec2f( sign( l.x ) * e.x, clamp( round( ( l.y + e.y ) / sz ), 0.0, nz ) * sz - e.y );
	// on the z edges, stepping along x
	let b = vec2f( clamp( round( ( l.x + e.x ) / sx ), 0.0, nx ) * sx - e.x, sign( l.y ) * e.y );
	return select( b, a, length( l - a ) < length( l - b ) );
}

fn surf_deck( c: SurfCtx ) -> Surf {
	var o: Surf;
	let h = c.hull.xz;
	let fp = max( c.footprint, 1e-5 );
	let room = i32( round( c.room ) );
	let bridgeLike = room == 0 || room == 2 || room == 7 || room < 0;
	let eng = room == 6;
	let corridor = room == 1;

	// ---- layout
	var size = vec2f( 0.8, 1.0 ); var origin = vec2f( -1.2, 0.0 ); var stagger = 0.0; var pitch = 0.2;
	if ( bridgeLike ) { size = vec2f( 1.0, 0.75 ); origin = vec2f( 0.5, 0.0 ); stagger = 0.5; pitch = 0.25; }
	if ( eng ) { size = vec2f( 1.0, 1.0 ); origin = vec2f( 0.5, 17.9 ); pitch = 0.15; }
	let P = deck_panel( h, size, origin, stagger );
	let pid = P.id + vec2f( f32( room ) * 17.0, 3.0 );
	let ph = deck_hash( pid );
	let access = ph < 0.1 && ! eng;
	if ( access ) { pitch = 0.1; }

	// ---- maps ( sampled at world metres so the patterns stay glued to the hull )
	let tPlate = sxTexUV( t_deck_plate, h, c, 0.5 );
	let tGrime = sxTexUV( t_deck_grime, h, c, 4.0 );
	let tGrime2 = sxTexUV( t_deck_grime, h.yx * vec2f( 1.0, -1.0 ) + vec2f( 1.7, 0.3 ), c, 4.0 );
	let tTread = sxTexUV( t_deck_tread, h, c, 0.12 );
	let tGrit = sxTexUV( t_deck_grit, h, c, 0.1 );

	// ---- masks
	let walk = exp( - pow( deck_walkD( h ) / select( 0.5, 0.38, corridor ), 2.0 ) );
	let wd = deck_wallD( h, room );
	let wall = exp( - max( wd.x, 0.0 ) / 0.16 );
	let corner = wall * exp( - max( wd.y, 0.0 ) / 0.35 );
	let dirt = tGrime.x;
	let tone = tGrime.y;
	// scuffs follow the walk direction: along z on the long lines, along x on the cross paths
	let scuffZ = tGrime.w; let scuffX = tGrime2.w;
	let scuff = max( scuffZ, scuffX * 0.7 ) * ( 0.25 + 0.75 * walk ) * ( 1.0 - wall * 0.6 );

	// ---- base finish
	var alb = vec3f( 0.0 ); var rough = 0.0; var metal = 0.0;
	var grad = deck_slope( tPlate ) ; // micro: pits and orange peel
	let pit = tPlate.w; let scratch = tPlate.z;
	var ao = 1.0;
	let panelTone = 0.88 + 0.24 * deck_hash( pid + 5.3 );
	let panelRough = deck_hash( pid + 8.1 ) - 0.5;
	if ( bridgeLike ) {
		// graphite coated plate ( linear 0.11 ), hard polished clear coat, scuffs haze it
		alb = vec3f( 0.105, 0.11, 0.118 ) * panelTone * ( 0.92 + 0.16 * tone );
		rough = 0.13 + 0.05 * tGrime.z + 0.06 * panelRough + 0.16 * scuff + 0.14 * scratch * ( 0.3 + 0.7 * walk ) + 0.06 * walk;
		alb *= 1.0 + 0.35 * scuff * walk;
		// a hard clear coat levels most of the micro relief: pits stay, the orange peel is faint
		grad *= 0.3;
		// access hatches: brushed satin
		if ( access ) { alb *= vec3f( 1.25, 1.24, 1.2 ); rough += 0.12; }
	} else if ( eng ) {
		// bare steel diamond plate: bright lug tops worn smooth, grime in the flats
		let lug = tTread.z;
		let lugK = 1.0 - smoothstep( 0.0008, 0.004, fp );
		grad = grad * 1.3 + deck_slope( tTread ) * lugK;
		let flat = 1.0 - smoothstep( 0.05, 0.5, lug );
		alb = vec3f( 0.36, 0.36, 0.35 ) * panelTone * ( 0.85 + 0.2 * tone );
		alb *= 1.0 - flat * ( 0.3 + 0.12 * dirt );
		alb = mix( alb, vec3f( 0.55, 0.55, 0.54 ), smoothstep( 0.7, 1.0, lug ) * ( 0.3 + 0.5 * walk ) );
		metal = 0.85 + 0.15 * ( 1.0 - flat );
		rough = mix( 0.55 + 0.08 * dirt, 0.34 - 0.08 * walk, smoothstep( 0.4, 1.0, lug ) );
		ao *= 1.0 - flat * 0.25 * lugK;
	} else {
		// painted plate ( grey-green, linear 0.17 ), satin; along the walk line the paint is rubbed through to steel
		alb = vec3f( 0.2, 0.212, 0.208 ) * panelTone * ( 0.9 + 0.2 * tone );
		rough = 0.46 + 0.1 * tGrime.z + 0.08 * panelRough;
		// traffic polishes the paint along the walk line and leaves rubber heel marks; scratches there go through to steel
		// the polished band carries a soft streak of the ceiling strip; rubber scuffs break it up
		rough = mix( rough, 0.3 + 0.06 * tGrime.z, walk * 0.9 );
		rough += 0.2 * scuff;
		alb *= 1.0 - 0.35 * scuff * walk;
		alb = mix( alb, vec3f( 0.32, 0.32, 0.31 ), sat( scratch * 1.6 - 0.5 ) * ( 0.04 + 0.35 * walk ) );
		grad *= 1.2;
		if ( access ) { alb *= vec3f( 0.82, 0.86, 0.9 ); }
		// anti-slip strips: two dark grit tapes 50 mm wide, 0.25 m either side of the corridor's walk line, cut at every seam
		if ( corridor ) {
			let ds = abs( abs( h.x ) - 0.25 ) - 0.025;
			let aaS = fp * 0.75 + 0.0002;
			let endCut = P.hs.y - abs( P.l.y ) - 0.04;
			let strip = ( 1.0 - smoothstep( - aaS, aaS, ds ) ) * smoothstep( - aaS, aaS, endCut );
			let gk = 1.0 - smoothstep( 0.0008, 0.003, fp );
			let gritH = tGrit.z;
			let tapeWear = smoothstep( 0.55, 0.9, tGrime.z * 0.7 + scuff * 0.6 );
			// dark grey binder with pale mineral grains; worn tape loses grit and goes smooth and greyer
			let grain = smoothstep( 0.55, 0.95, gritH ) * gk;
			let tape = mix( vec3f( 0.085, 0.085, 0.088 ) * ( 0.8 + 0.4 * gritH ) + vec3f( 0.08 ) * grain, vec3f( 0.12, 0.12, 0.118 ), tapeWear * 0.6 );
			alb = mix( alb, tape, strip );
			rough = mix( rough, 0.85 - 0.2 * tapeWear, strip );
			// the tape stands 0.6 mm proud: its cut edge catches the light
			let sideX = sign( h.x ) * sign( abs( h.x ) - 0.25 );
			let edgeBand = ( 1.0 - smoothstep( 0.0, 0.0008 + aaS, abs( ds ) ) ) * smoothstep( - aaS, aaS, endCut ) * gk;
			metal = mix( metal, 0.0, strip );
			grad = mix( grad, deck_slope( tGrit ) * gk * ( 1.0 - 0.6 * tapeWear ), strip );
			grad.x -= sideX * 0.6 * edgeBand;
			// the tape's lifted edge collects dirt
			let tapeEdge = exp( - abs( ds ) / max( 0.0015, fp ) ) * smoothstep( - aaS, aaS, endCut );
			ao *= 1.0 - 0.25 * tapeEdge;
		}
	}

	// pitting: worse toward walls ( cleaning misses it ) and in the working rooms; the pits hold dirt
	let pitAmt = select( select( 0.6, 1.0, eng ), 0.35, bridgeLike ) * ( 0.6 + 0.8 * wall + 0.4 * dirt );
	alb *= 1.0 - 0.45 * pit * pitAmt;
	ao *= 1.0 - 0.35 * pit * pitAmt;
	// scratches: brighter and smoother on the coat, bright steel on the paint
	alb += vec3f( 0.05 ) * scratch * select( 0.25, 1.0, bridgeLike ) * ( 0.3 + 0.7 * walk );

	// ---- the seam: 3 mm gap, 2 mm chamfer each side
	let ex = P.hs.x - abs( P.l.x );
	let ez = P.hs.y - abs( P.l.y );
	let dEdge = min( ex, ez );
	let towards = select( vec2f( 0.0, sign( P.l.y ) ), vec2f( sign( P.l.x ), 0.0 ), ex < ez );
	let gap = 0.0015;
	let gapW = ( 1.0 - smoothstep( gap - fp, gap + fp, dEdge ) ) * min( 1.0, 2.0 * gap / fp + 0.15 );
	let bev = ( 1.0 - smoothstep( gap + 0.0015, gap + 0.0025, dEdge ) ) * ( 1.0 - gapW );
	let bevK = 1.0 - smoothstep( 0.0008, 0.004, fp );
	grad += - towards * 0.55 * bev * bevK;
	// grime packed along the seam, more where dirt lies anyway; the chamfer is rubbed bright on the walk lines
	let seamDirt = exp( - max( dEdge - gap, 0.0 ) / 0.006 ) * ( 0.4 + 0.6 * dirt );
	alb *= 1.0 - 0.35 * seamDirt;
	alb += vec3f( 0.08 ) * bev * bevK * walk * select( 0.5, 1.0, bridgeLike );
	ao *= 1.0 - 0.3 * seamDirt;

	// ---- access hatch: finger-lift slot 60 x 18 mm, 60 mm in from the +z edge
	if ( access ) {
		let sp = P.l - vec2f( 0.0, P.hs.y - 0.06 );
		let slotD = length( vec2f( max( abs( sp.x ) - 0.021, 0.0 ), sp.y ) ) - 0.009;
		let aaH = fp * 0.75 + 0.0002;
		let slot = 1.0 - smoothstep( - aaH, aaH, slotD );
		let lip = ( 1.0 - smoothstep( 0.0, 0.0015 + aaH, abs( slotD ) ) ) * bevK;
		let sdir = normalize( vec2f( sign( sp.x ) * max( abs( sp.x ) - 0.021, 0.0 ), sp.y ) + vec2f( 1e-6 ) );
		grad += sdir * 0.7 * lip;
		alb = mix( alb, vec3f( 0.012 ), slot * 0.9 );
		ao *= 1.0 - 0.7 * slot;
	}

	// ---- screws
	let inset = select( 0.022, 0.03, eng );
	let sc = deck_nearScrew( P.l, P.hs, inset, pitch );
	let sseed = deck_hash( pid * 1.37 + sc * 97.0 );
	let fx = deck_screw( P.l - sc, sseed, fp );
	let far = smoothstep( 0.004, 0.012, fp ); // past this a head is under a pixel: keep only its average tint
	let cov = fx.cov * ( 1.0 - far );
	grad = mix( grad, fx.h, cov );
	alb = mix( alb, vec3f( fx.alb ) * vec3f( 0.98, 1.0, 1.02 ) * ( 1.0 - 0.25 * dirt ), cov );
	alb *= 1.0 - fx.dark * ( 1.0 - far );
	metal = mix( metal, fx.metal, cov );
	rough = mix( rough, fx.rough, cov );
	ao *= mix( 1.0, fx.ao, 1.0 - far );

	// ---- dirt toward the walls and into the corners; the seam gap itself
	alb *= 1.0 - wall * ( 0.18 + 0.12 * dirt ) - corner * 0.18;
	rough = mix( rough, 0.75, sat( wall * ( 0.4 + 0.6 * dirt ) + corner * 0.4 ) * select( 0.7, 0.5, eng ) );
	ao *= 1.0 - 0.35 * corner - 0.15 * wall;
	alb = mix( alb, vec3f( 0.008, 0.008, 0.009 ), gapW );
	rough = mix( rough, 0.9, gapW );
	metal = mix( metal, 0.0, gapW );
	ao *= 1.0 - 0.75 * gapW;

	// micro normal fades out as its features drop under the pixel; the lost slope turns into roughness
	let microK = 1.0 - smoothstep( 0.0004, 0.003, fp );
	rough = clamp( rough + 0.08 * ( 1.0 - microK ) * select( select( 0.4, 1.0, eng ), 0.1, bridgeLike ), 0.08, 1.0 );
	grad = grad * mix( 0.35, 1.0, microK );
	o.albedo = max( alb, vec3f( 0.0 ) );
	o.rough = rough;
	o.metal = sat( metal );
	o.nT = normalize( vec3f( - grad, 1.0 ) );
	o.ao = clamp( ao, 0.05, 1.0 );
	return o;
}
`,yl={kind:`deck`,maps:_l,wgsl:vl},bl={kind:`deck`,maps:_l,wgsl:vl},xl=a({METAL_MACRO_M:()=>4,METAL_MICRO_M:()=>Sl,default:()=>kl}),Sl=.5,Cl=1,wl=`
fn metal_lat( c: vec2i, per: vec2i ) -> f32 {
	let w = vec2u( u32( ( ( c.x % per.x ) + per.x ) % per.x ), u32( ( ( c.y % per.y ) + per.y ) % per.y ) );
	return hashU( w.x * 7919u + 13u, w.y * 104729u + 7u );
}
// value noise, -1..1, period 1 in uv with per.x by per.y cells
fn metal_pn( uv: vec2f, per: vec2i ) -> f32 {
	let q = uv * vec2f( per );
	let i = vec2i( floor( q ) );
	let u = fract( q );
	let s = u * u * ( 3.0 - 2.0 * u );
	return mix( mix( metal_lat( i, per ), metal_lat( i + vec2i( 1, 0 ), per ), s.x ),
		mix( metal_lat( i + vec2i( 0, 1 ), per ), metal_lat( i + vec2i( 1, 1 ), per ), s.x ), s.y ) * 2.0 - 1.0;
}
fn metal_fbm( uv: vec2f, base: i32 ) -> f32 {
	let b = vec2i( base );
	return metal_pn( uv, b ) * 0.5 + metal_pn( uv + 0.31, b * 2 ) * 0.27 + metal_pn( uv + 0.57, b * 4 ) * 0.15 + metal_pn( uv + 0.83, b * 8 ) * 0.08;
}
// hash of a wrapped lattice cell
fn metal_cellH( c: vec2i, per: i32, salt: u32 ) -> vec4f {
	let w = vec2u( u32( ( ( c.x % per ) + per ) % per ), u32( ( ( c.y % per ) + per ) % per ) );
	let a = ( w.x * 73856093u ) ^ ( w.y * 19349663u ) ^ salt;
	return vec4f( hashU( a, 1u ), hashU( a, 2u ), hashU( a, 3u ), hashU( a, 4u ) );
}
`,Tl=wl+`
const METAL_PIT_PER: i32 = 400;
fn metal_pitCluster( uv: vec2f ) -> f32 {
	return smoothstep( 0.05, 0.55, metal_fbm( uv, 3 ) * 0.8 + metal_pn( uv, vec2i( 24 ) ) * 0.35 );
}
fn metal_pitH( uv: vec2f ) -> f32 {
	let q = uv * f32( METAL_PIT_PER );
	let i = vec2i( floor( q ) );
	var h = 0.0;
	let cl = metal_pitCluster( uv );
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let r = metal_cellH( c, METAL_PIT_PER, 0x51u );
			let keep = step( r.z, 0.04 + 0.5 * cl );
			let centre = vec2f( c ) + 0.2 + 0.6 * r.xy;
			let rad = ( 0.15 + 0.45 * r.w * r.w ) / ( 0.5 / f32( METAL_PIT_PER ) * 1000.0 ); // mm to cells ( a cell is 1.25 mm )
			let d = length( q - centre ) / rad;
			// crater: a bowl with a faint raised lip
			let bowl = - ( 1.0 - d * d ) * step( d, 1.0 );
			let lip = 0.18 * exp( - ( d - 1.1 ) * ( d - 1.1 ) / 0.04 );
			h += keep * ( bowl + lip ) * ( 0.04 + 0.08 * r.w ) * 0.001;
		}
	}
	return h;
}
fn bake_metal_panel_micro_n( uv: vec2f, m: f32 ) -> vec4f {
	let e = 1.0 / 1024.0;
	let hx = ( metal_pitH( uv + vec2f( e * 0.5, 0.0 ) ) - metal_pitH( uv - vec2f( e * 0.5, 0.0 ) ) ) / ( e * m );
	let hy = ( metal_pitH( uv + vec2f( 0.0, e * 0.5 ) ) - metal_pitH( uv - vec2f( 0.0, e * 0.5 ) ) ) / ( e * m );
	let h = metal_pitH( uv );
	let cav = sat( - h / 0.00008 );
	// chip shapes: ragged fbm from about 2 mm to 30 mm
	let chip = 0.5 + 0.5 * ( metal_fbm( uv, 16 ) * 0.45 + metal_fbm( uv + 0.5, 64 ) * 0.55 );
	return vec4f( sat( 0.5 + hx * ${Cl.toFixed(3)} ), sat( 0.5 + hy * ${Cl.toFixed(3)} ), cav, sat( chip ) );
}
`,El=wl+`
// thin straight scratches: one segment per 31 mm cell, mostly near horizontal, each 10 to 60 mm long
fn metal_scratch( uv: vec2f ) -> f32 {
	let per = 16;
	let q = uv * f32( per );
	let i = vec2i( floor( q ) );
	var s = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let r = metal_cellH( c, per, 0x9au );
			if ( r.w > 0.45 ) { continue; }
			let a = ( r.z - 0.5 ) * select( 0.5, 3.1, r.w < 0.1 );
			let dir = vec2f( cos( a ), sin( a ) );
			let len = 0.3 + 1.6 * r.y * r.y;
			let o = vec2f( c ) + r.xy;
			let t = clamp( dot( q - o, dir ), - len, len );
			let d = length( q - o - dir * t ) * ( 31.25 ); // to mm
			let taper = 1.0 - abs( t ) / len;
			s = max( s, exp( - d * d / 0.03 ) * taper * ( 0.4 + 0.6 * r.x ) );
		}
	}
	return s;
}
// oval prints about 11 x 15 mm with a mottled ridge pattern, scattered sparsely; plus broad greasy smears
fn metal_prints( uv: vec2f ) -> f32 {
	let per = 14;
	let q = uv * f32( per );
	let i = vec2i( floor( q ) );
	var s = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let r = metal_cellH( c, per, 0x3cu );
			if ( r.w > 0.4 ) { continue; }
			let o = vec2f( c ) + 0.25 + 0.5 * r.xy;
			let a = r.z * 6.283;
			let l = rotate2( ( q - o ) * 35.7, a ); // to mm ( a cell is 35.7 mm )
			let d = length( l / vec2f( 5.5, 7.5 ) );
			let ridge = 0.65 + 0.35 * sin( length( l / vec2f( 1.0, 1.35 ) ) * 12.0 + r.w * 20.0 );
			s = max( s, ( 1.0 - smoothstep( 0.6, 1.0, d ) ) * ridge );
		}
	}
	let smear = smoothstep( 0.15, 0.6, metal_fbm( uv * vec2f( 1.0, 1.0 ) + 0.2, 4 ) );
	return max( s, smear * 0.6 );
}
fn metal_specks( uv: vec2f ) -> f32 {
	let per = 220;
	let q = uv * f32( per );
	let i = vec2i( floor( q ) );
	let cl = smoothstep( 0.1, 0.6, metal_fbm( uv + 0.7, 4 ) );
	var s = 0.0;
	for ( var y = -1; y <= 1; y ++ ) {
		for ( var x = -1; x <= 1; x ++ ) {
			let c = i + vec2i( x, y );
			let r = metal_cellH( c, per, 0x77u );
			if ( r.z > 0.03 + 0.35 * cl ) { continue; }
			let o = vec2f( c ) + 0.2 + 0.6 * r.xy;
			let rad = ( 0.3 + 1.3 * r.w * r.w ) / 2.27; // mm to cells ( a cell is 2.27 mm )
			let d = length( q - o ) / rad;
			s = max( s, ( 1.0 - smoothstep( 0.5, 1.0, d ) ) * ( 0.5 + 0.5 * r.w ) );
		}
	}
	return s;
}
fn bake_metal_panel_micro_m( uv: vec2f, m: f32 ) -> vec4f {
	// brushing runs along u: long streaks, a fine and a coarse band
	let b = 0.5 + 0.30 * metal_pn( uv, vec2i( 6, 900 ) ) + 0.15 * metal_pn( uv + 0.3, vec2i( 2, 260 ) ) + 0.05 * metal_pn( uv, vec2i( 24, 1024 ) );
	return vec4f( sat( b ), sat( metal_scratch( uv ) ), sat( metal_prints( uv ) ), sat( metal_specks( uv ) ) );
}
`,Dl=wl+`
fn bake_metal_panel_macro( uv: vec2f, m: f32 ) -> vec4f {
	let tone = 0.5 + 0.5 * metal_fbm( uv, 3 );
	let grime = smoothstep( -0.1, 0.6, metal_fbm( uv + 0.41, 5 ) * 0.8 + metal_pn( uv, vec2i( 40 ) ) * 0.25 );
	// drips run down v ( walls: up is +v, so the streaks hang from features above )
	let drip = smoothstep( 0.2, 0.8, 0.5 + 0.5 * metal_pn( uv, vec2i( 90, 3 ) ) ) * smoothstep( -0.2, 0.5, metal_pn( uv + 0.13, vec2i( 7, 5 ) ) );
	let wear = 0.5 + 0.5 * ( metal_fbm( uv + 0.77, 6 ) * 0.7 + metal_pn( uv, vec2i( 64 ) ) * 0.3 );
	return vec4f( sat( tone ), sat( grime ), sat( drip ), sat( wear ) );
}
`,Ol=`
const METAL_FLOOR_Y: f32 = -1.66;
const METAL_BARE: f32 = 1.0;

struct MetalLay {
	d: vec2f,     // signed distance ( u, v ) to the nearest vertical / horizontal seam, metres ( + from the low edge, - from the high )
	q: vec2f,     // position inside the panel from its low corner, metres
	size: vec2f,  // the panel's size, metres
	id: vec2f,
	band: f32,
}

// panel layout by variant. uv: metres on the face; hf: height above the floor ( walls: v and hf run together )
fn metal_layout( uv: vec2f, hf: f32, variant: i32, room: f32 ) -> MetalLay {
	var o: MetalLay;
	if ( variant == 1 || variant == 3 ) {
		// ceiling plates 1.2 x 0.6 m, door skins 0.42 x 0.65 m
		let cell = select( vec2f( 1.2, 0.6 ), vec2f( 0.42, 0.65 ), variant == 3 );
		let k = floor( uv / cell );
		o.q = uv - k * cell;
		o.size = cell;
		o.id = k;
		o.band = select( 9.0, 8.0, variant == 3 );
	} else {
		// walls: columns 0.9 m ( offset per room so rooms do not share a seam line ), bands by height above the floor:
		// kick plate 0 to 0.30 m, main panel to 1.40 m, then 0.80 m panels
		let w = 0.9;
		let off = fract( room * 0.37 ) * w;
		let ku = floor( ( uv.x + off ) / w );
		var lo = 0.0; var hi = 0.30; var band = 0.0;
		if ( hf >= 0.30 ) { lo = 0.30; hi = 1.40; band = 1.0; }
		if ( hf >= 1.40 ) { let k = floor( ( hf - 1.40 ) / 0.8 ); lo = 1.40 + k * 0.8; hi = lo + 0.8; band = 2.0 + k; }
		if ( hf < 0.0 ) { lo = - 0.30; hi = 0.0; band = - 1.0; }
		o.q = vec2f( uv.x + off - ku * w, hf - lo );
		o.size = vec2f( w, hi - lo );
		o.id = vec2f( ku, band );
		o.band = band;
	}
	o.d = select( o.q - o.size, o.q, o.q < o.size * 0.5 );
	return o;
}

struct MetalF { h: f32, cav: f32, bare: f32, hole: f32, near: f32, below: f32, head: f32 }

// one fastener. l: offset from its centre ( metres, u / v ); kind 0 rivet, 1 screw; r: its hash; fp: footprint
fn metal_fastener( l: vec2f, kind: i32, r: vec4f, fp: f32 ) -> MetalF {
	var o: MetalF;
	let rr = length( l );
	// kinds: 0 rivet 6 mm, 1 countersunk screw 8 mm, 2 structural rivet 9 mm, 3 hex bolt 10 mm on a 13 mm washer
	var R = 0.003;
	if ( kind == 1 ) { R = 0.004; }
	if ( kind == 2 ) { R = 0.0045; }
	if ( kind == 3 ) { R = 0.0065; }
	o.near = 1.0 - smoothstep( R, R + 0.006, rr );
	// rust drip hangs below ( -v ) a fastener: narrow, fading over 60 mm
	let dn = - l.y;
	o.below = step( 0.0, dn ) * exp( - l.x * l.x / ( 0.0012 * 0.0012 * ( 1.0 + dn * 120.0 ) ) ) * exp( - dn / 0.05 ) * step( R * 0.6, dn );
	if ( rr > R + 0.0012 + fp ) { return o; }
	let aa = max( fp, 0.0001 );
	let fadeS = 1.0 - smoothstep( 0.0004, 0.0016, fp ); // sub-mm recess detail
	let fadeM = 1.0 - smoothstep( R * 0.45, R * 1.5, fp );  // the head itself, kept to about two pixels across
	if ( kind == 0 || kind == 2 ) {
		// domed universal rivet, its height 0.3 of its radius
		let t = sat( rr / R );
		o.h = R * 0.3 * sqrt( max( 1.0 - t * t, 0.0 ) ) * fadeM;
		o.cav = ( 1.0 - smoothstep( 0.0, aa * 1.5, abs( rr - R ) ) ) * 0.6 * fadeM;
		return o;
	}
	if ( kind == 3 ) {
		// hex bolt: a 13 mm washer 1 mm proud, a hex head 8.6 mm across flats 3.5 mm proud with a chamfered top
		let q = rotate2( l, r.y * 1.047 );
		let a = abs( q );
		let hx = max( a.x * 0.866 + a.y * 0.5, a.y );
		let washer = 1.0 - smoothstep( R - aa, R + aa, rr );
		let hexm = 1.0 - smoothstep( 0.0043 - aa, 0.0043 + aa, hx );
		let cham = 1.0 - smoothstep( 0.0032, 0.0043, hx ) * 0.3;
		o.h = ( 0.001 * washer + 0.0025 * hexm * cham ) * fadeM;
		o.cav = ( 1.0 - smoothstep( 0.0, aa * 1.5, abs( rr - R ) ) ) * 0.7 * fadeM;
		o.head = washer;
		o.bare = washer * step( r.w, 0.5 );
		return o;
	}
	// countersunk screw, 8 mm head; r.x picks the drive, r.y the angle, r.z turned out / missing, r.w > 0.5: painted over
	let missing = r.z < 0.025;
	let turned = r.z > 0.96;
	let head = 1.0 - smoothstep( R - aa, R + aa, rr );
	let gap = ( 1.0 - smoothstep( 0.0, max( 0.0003, aa ), abs( rr - R ) ) ) * select( 1.0, 1.8, turned );
	o.cav = gap * 0.8 * fadeM;
	o.h = - 0.0003 * gap * fadeM;
	if ( missing ) {
		// bare countersink cone round a 3.5 mm tapped hole
		let cone = - 0.0015 * ( 1.0 - rr / R ) * head;
		let bore = 1.0 - smoothstep( 0.00175 - aa, 0.00175 + aa, rr );
		o.h = ( cone - 0.003 * bore ) * fadeM;
		o.cav = max( o.cav, bore ) * fadeM + head * 0.35 * fadeM;
		o.hole = bore * fadeM;
		o.bare = head;
		o.head = head;
		return o;
	}
	// a turned screw cracks its paint: always bare
	o.bare = head * select( step( r.w, 0.5 ), 1.0, turned );
	o.head = head;
	o.h += select( 0.00004, 0.0006, turned ) * head * fadeM;
	let q = rotate2( l, r.y * 6.2832 ) * 1000.0; // millimetres, rotated with the drive
	var rec = 0.0;
	if ( r.x < 0.45 ) {
		// Phillips: two tapered slots, 0.9 mm wide, 2.6 mm arms, a cone to the centre
		let a = abs( q );
		let arm = min( max( a.x - 2.6, a.y - 0.45 * ( 1.0 - a.x / 3.4 ) ), max( a.y - 2.6, a.x - 0.45 * ( 1.0 - a.y / 3.4 ) ) );
		rec = ( 1.0 - smoothstep( - 0.08, 0.08, arm ) ) * ( 1.0 - length( q ) / 3.0 );
	} else if ( r.x < 0.75 ) {
		// hex socket, 3 mm across flats
		let a = abs( q );
		let hx = max( a.x * 0.866 + a.y * 0.5, a.y );
		rec = ( 1.0 - smoothstep( 1.45, 1.6, hx ) ) * 0.9;
	} else {
		// torx: six rounded lobes
		let ang = atan2( q.y, q.x );
		let rad = 1.45 * ( 1.0 + 0.2 * cos( 6.0 * ang ) );
		rec = ( 1.0 - smoothstep( rad - 0.1, rad + 0.1, length( q ) ) ) * 0.9;
	}
	o.h -= 0.0012 * rec * fadeS;
	o.cav = max( o.cav, rec * fadeS );
	return o;
}

struct MetalH {
	h: f32, cav: f32, bare: f32, hole: f32, near: f32, below: f32, seam: f32, rivet: f32, head: f32,
	frame: f32,   // on a stiffener strip or bolt plate
	weld: f32,    // on a weld bead
	hatch: f32,   // inside an access hatch
	grille: f32,  // on a vent grille ( its slots dark )
}

fn metal_acc( o: ptr<function, MetalH>, f: MetalF ) {
	( *o ).h += f.h;
	( *o ).cav = max( ( *o ).cav, f.cav );
	( *o ).bare = max( ( *o ).bare, f.bare );
	( *o ).hole = max( ( *o ).hole, f.hole );
	( *o ).near = max( ( *o ).near, f.near );
	( *o ).below = max( ( *o ).below, f.below );
	( *o ).head = max( ( *o ).head, f.head );
}

// is this vertical wall edge ( left or right of the panel ) a stiffener? every third column seam
fn metal_stiffEdge( L: MetalLay, right: bool ) -> bool {
	let k = L.id.x + select( 0.0, 1.0, right );
	return abs( k - 3.0 * floor( k / 3.0 + 0.001 ) ) < 0.5 && L.band >= 0.0;
}

// rounded rectangle signed distance
fn metal_rbox( p: vec2f, h: vec2f, r: f32 ) -> f32 {
	let q = abs( p ) - h + r;
	return length( max( q, vec2f( 0.0 ) ) ) + min( max( q.x, q.y ), 0.0 ) - r;
}

// The mid-distance structure: plate bevels, stiffener strips with bolt plates and weld beads, access hatches, vent grilles.
// Sized to read from 1.5 to 5 m ( 3 to 40 mm features ), each filtered by the footprint.
fn metal_features( o: ptr<function, MetalH>, cand: ptr<function, MetalCand>, L: MetalLay, uv: vec2f, hf: f32, variant: i32, room: f32, fp: f32 ) {
	let ad = abs( L.d );
	let ds = min( ad.x, ad.y );
	// plates stand 1.2 mm proud on a 6 mm chamfer, so every panel edge catches a light line
	let bev = smoothstep( 0.0, 0.006 + fp, ds );
	( *o ).h += 0.0012 * bev;
	if ( variant == 0 ) {
		// vertical stiffener: a 60 mm strip centred on every third column seam, 4 mm proud with a 3 mm chamfer
		let onStiff = ad.x < 0.04 && select( metal_stiffEdge( L, false ), metal_stiffEdge( L, true ), L.d.x < 0.0 );
		let sv = select( 0.0, 1.0 - smoothstep( 0.027, 0.03 + fp, ad.x ), onStiff && hf > 0.30 && hf < 2.50 );
		// horizontal bolt plates: 50 mm along the kick plate's top ( 0.30 m ) and 90 mm under the ceiling angle ( 2.50 to 2.60 m )
		let kickD = abs( hf - 0.30 );
		let sk = 1.0 - smoothstep( 0.022, 0.025 + fp, kickD );
		let sc = smoothstep( 2.50 - fp, 2.503, hf );
		let strip = max( sv, max( sk, sc ) );
		( *o ).h += 0.003 * strip;
		( *o ).frame = strip;
		// hex bolts down the middle of the horizontal plates, 150 mm apart
		if ( max( sk, sc ) > 0.0 ) {
			let yb = select( hf - 0.30, hf - 2.55, hf > 1.5 );
			let k = round( uv.x / 0.15 );
			let l = vec2f( uv.x - k * 0.15, yb );
			metal_cand( cand, l, 3, vec4f( hash21( vec2f( k, 1.0 ) ), hash21( vec2f( k, 2.0 ) ), 0.5, hash21( vec2f( k, 3.0 ) ) * 1.6 ) );
		}
		// fillet welds where a stiffener lands on the kick plate's bolt plate: 3 mm beads up both sides for 80 mm
		if ( onStiff && hf > 0.32 && hf < 0.41 ) {
			let x = ad.x - 0.0315;
			let along = hf * 1000.0 / 4.0; // ripples every 4 mm
			let bead = sqrt( max( 1.0 - x * x / ( 0.003 * 0.003 ), 0.0 ) ) * ( 0.85 + 0.15 * cos( fract( along ) * 6.2832 ) ) * ( 1.0 - smoothstep( 0.38, 0.41, hf ) );
			let fade = 1.0 - smoothstep( 0.0015, 0.004, fp );
			( *o ).h += 0.0018 * bead * fade;
			( *o ).weld = max( ( *o ).weld, step( 0.01, bead ) * mix( 0.6, 1.0, fade ) );
		}
	}
	// access hatches and vent grilles on some panels: main wall band and ceiling plates
	let mainWall = variant == 0 && L.band == 1.0 && L.size.x > 0.6;
	let ceil = variant == 1;
	if ( mainWall || ceil ) {
		let pr = hash21( L.id * vec2f( 3.1, 5.7 ) + vec2f( room * 7.0, f32( variant ) * 13.0 ) );
		if ( pr >= 0.18 ) { return; }
		let c = L.q - L.size * 0.5;
		if ( pr < select( 0.10, 0.08, ceil ) ) {
			// hatch 400 x 300 ( ceiling 500 x 400 ) with 20 mm corners: a 2 mm groove 1.5 mm deep, the lid 0.8 mm down, four
			// quarter-turn fasteners 30 mm in from its corners
			let hs = select( vec2f( 0.20, 0.15 ), vec2f( 0.25, 0.20 ), ceil );
			let off = select( vec2f( 0.0, 0.05 ), vec2f( 0.0 ), ceil );
			let d = metal_rbox( c - off, hs, 0.02 );
			let w = max( 0.001, fp );
			let groove = exp( - d * d / ( w * w ) ) * ( 0.001 / w );
			( *o ).h += - 0.0015 * groove - 0.0008 * ( 1.0 - smoothstep( - fp, fp, d ) );
			( *o ).cav = max( ( *o ).cav, groove );
			( *o ).hatch = 1.0 - smoothstep( - fp, fp, d );
			let qa = abs( c - off ) - ( hs - 0.03 );
			metal_cand( cand, qa, 1, vec4f( 0.5, hash21( L.id + sign( c ) ), 0.5, 0.0 ) );
		} else if ( pr < select( 0.18, 0.15, ceil ) ) {
			// grille: 450 x 120 high on the wall ( 300 x 300 overhead ), louvres 6 mm open on a 12 mm pitch in a 10 mm raised frame
			let hs = select( vec2f( 0.225, 0.06 ), vec2f( 0.15, 0.15 ), ceil );
			let off = select( vec2f( 0.0, 0.40 ), vec2f( 0.0 ), ceil );
			let d = metal_rbox( c - off, hs, 0.008 );
			let frame = ( 1.0 - smoothstep( 0.0, 0.01 + fp, abs( d + 0.005 ) ) );
			let inside = 1.0 - smoothstep( - 0.01 - fp, - 0.01 + fp, d );
			let t = ( c.y - off.y ) / 0.012;
			let sl = abs( fract( t ) - 0.5 ) * 0.012; // distance to a slot centre line
			let slot = ( 1.0 - smoothstep( 0.003 - fp * 0.5, 0.003 + fp * 0.5, sl ) );
			let slotF = mix( slot, 0.5, smoothstep( 0.003, 0.008, fp ) ) * inside; // averaged to half open when unresolved
			( *o ).h += 0.0015 * frame - 0.004 * slotF;
			( *o ).cav = max( ( *o ).cav, slotF );
			( *o ).grille = max( slotF, frame * 0.4 );
		}
	}
}

// The fastener nearest the point: rows, bolt plates and hatches offer candidates, and only the nearest is drawn, so
// a height sample pays for one fastener body ( fasteners never overlap ).
struct MetalCand { l: vec2f, kind: i32, r: vec4f, d2: f32 }

fn metal_cand( c: ptr<function, MetalCand>, l: vec2f, kind: i32, r: vec4f ) {
	let d = dot( l, l );
	if ( d < ( *c ).d2 ) { ( *c ).l = l; ( *c ).kind = kind; ( *c ).r = r; ( *c ).d2 = d; }
}

// a fastener's hash from its panel, edge and index
fn metal_fh( id: vec2f, edge: f32, i: f32, paintBias: f32 ) -> vec4f {
	let k = id * vec2f( 17.0, 31.0 ) + vec2f( edge * 5.0, i * 1.37 );
	return vec4f( hash21( k ), hash21( k + 0.31 ), hash21( k + 0.67 ), hash21( k + 0.89 ) * paintBias );
}

// height field and its masks at one point: the seam groove, the plate structure and the nearest fastener of its own panel.
// Every panel edge carries a row of fasteners parallel to it at a fixed edge distance, evenly divided so the end ones
// land on the panel corners ( screws ); the edge length sets the count, so the pitch stays within a few mm of nominal.
fn metal_height( uv: vec2f, hf: f32, variant: i32, room: f32, fp: f32 ) -> MetalH {
	var o: MetalH;
	let L = metal_layout( uv, hf, variant, room );
	let ad = abs( L.d );
	// seam: a 2.5 mm groove 1.5 mm deep between panels with rolled 2 mm edges; widened to the footprint, keeping its area
	let hw = 0.00125;
	let w = max( hw, fp );
	let ds = min( ad.x, ad.y );
	let g = exp( - ds * ds / ( w * w ) ) * ( hw / w );
	let roll = exp( - ds * ds / ( 0.003 * 0.003 + fp * fp ) );
	o.h = - 0.0015 * g - 0.0002 * roll;
	o.seam = g;
	o.cav = g;
	// rows: H rows run along the horizontal edges, V rows along the vertical edges
	var kindH = 2; var offH = 0.016; var pitH = 0.04;    // walls: 9 mm rivets along the horizontal seams
	var kindV = 1; var offV = 0.020; var pitV = 0.15;    //        screws up the vertical seams
	if ( variant == 1 ) { kindH = 1; offH = 0.02; pitH = 0.15; kindV = 1; offV = 0.02; pitV = 0.15; }
	if ( variant == 3 ) { kindH = 1; offH = 0.018; pitH = 0.10; kindV = 1; offV = 0.018; pitV = 0.12; }
	if ( variant == 2 ) { kindH = 2; offH = 0.016; pitH = 0.06; kindV = 2; offV = 0.016; pitV = 0.06; }
	// share of screw heads painted over with their panel ( r.w > 0.5 ): bulkheads most, ceilings nearly all, bare doors none
	let paintBias = select( select( 1.54, 3.3, variant == 1 ), 0.0, variant >= 2 );
	var cand: MetalCand;
	cand.d2 = 1e9;
	// H row: along the nearer horizontal edge; corners are screws ( rivets on ribs )
	{
		let top = L.q.y >= L.size.y * 0.5;
		let span = max( L.size.x - 2.0 * offV, 0.01 );
		let n = max( 1.0, round( span / pitH ) );
		let st = span / n;
		let i = clamp( round( ( L.q.x - offV ) / st ), 0.0, n );
		let l = vec2f( L.q.x - offV - i * st, select( L.q.y - offH, L.q.y - ( L.size.y - offH ), top ) );
		let corner = i < 0.5 || i > n - 0.5;
		let kind = select( kindH, select( 1, 0, variant == 2 ), corner );
		// the kick plate's top edge and the wall's top edge are bolted stiffeners ( metal_features ): no rivet row there
		let edgeHf = select( hf - L.q.y, hf + L.size.y - L.q.y, top );
		let bolted = variant == 0 && ( abs( edgeHf - 0.30 ) < 0.01 || edgeHf > 2.45 );
		if ( ! bolted ) { metal_cand( &cand, l, kind, metal_fh( L.id, select( 0.0, 1.0, top ), i, paintBias ) ); }
	}
	// V row: along the nearer vertical edge, without its two corners ( the H rows have them )
	{
		let right = L.q.x >= L.size.x * 0.5;
		// a vertical stiffener every third wall seam: two rows of 9 mm structural rivets at 60 mm instead of screws
		let stiff = variant == 0 && metal_stiffEdge( L, right );
		let span = max( L.size.y - 2.0 * offH, 0.01 );
		let n = max( 1.0, round( span / select( pitV, 0.06, stiff ) ) );
		let st = span / n;
		let j = clamp( round( ( L.q.y - offH ) / st ), 1.0, n - 1.0 );
		if ( n >= 2.0 ) {
			let l = vec2f( select( L.q.x - offV, L.q.x - ( L.size.x - offV ), right ), L.q.y - offH - j * st );
			metal_cand( &cand, l, select( kindV, 2, stiff ), metal_fh( L.id, select( 2.0, 3.0, right ), j, paintBias ) );
		}
	}
	metal_features( &o, &cand, L, uv, hf, variant, room, fp );
	if ( cand.d2 < 1e8 ) {
		metal_acc( &o, metal_fastener( cand.l, cand.kind, cand.r, fp ) );
		if ( cand.kind == 0 || cand.kind == 2 ) { o.rivet = 1.0 - smoothstep( 0.0025, 0.0045, sqrt( cand.d2 ) ); }
	}
	return o;
}

fn surf_metal_panel( c: SurfCtx ) -> Surf {
	var s: Surf;
	let variant = i32( c.variant + 0.5 );
	let room = c.room;
	let hf = c.p.y - METAL_FLOOR_Y;
	let fp = max( c.footprint, 0.00005 );
	let uv = c.uv;
	// walls lay out in ( u, height above floor ) so the bands sit at real heights in every room
	let lv = select( uv.y, hf, variant == 0 || variant == 2 );
	let luv = vec2f( uv.x, lv );

	// heights: centre and two forward differences one footprint apart ( the step doubles as the filter )
	let e = max( fp, 0.0002 );
	let H0 = metal_height( luv, hf, variant, room, fp );
	let Hx = metal_height( luv + vec2f( e, 0.0 ), hf, variant, room, fp );
	let Hy = metal_height( luv + vec2f( 0.0, e ), hf + select( 0.0, e, variant == 0 || variant == 2 ), variant, room, fp );
	var gx = ( Hx.h - H0.h ) / e;
	var gy = ( Hy.h - H0.h ) / e;

	let L = metal_layout( luv, hf, variant, room );
	let pid = L.id + vec2f( room * 7.0, f32( variant ) * 13.0 );
	let ph = vec4f( hash21( pid ), hash21( pid + 0.37 ), hash21( pid + 0.71 ), hash21( pid + 0.13 ) );
	// each panel reads the micro tiles at its own offset
	let mo = ph.xy * ${Sl.toFixed(3)};
	let mn = sxTexUV( t_metal_panel_micro_n, luv + mo, c, ${Sl.toFixed(3)} );
	let mm = sxTexUV( t_metal_panel_micro_m, luv + mo, c, ${Sl.toFixed(3)} );
	let ma = sxTexUV( t_metal_panel_macro, luv, c, ${4 .toFixed(3)} );

	// how hard each room works its metal: the bridge is kept, engineering and aft are worked
	// bridge 0.3, corridor and crew 0.45, systems and stores 0.55, engineering and aft 0.75
	let roomWear = select( select( select( 0.45, 0.75, room > 5.5 ), 0.55, room > 2.5 && room < 5.5 ), 0.3, room < 0.5 );
	let roomDirt = roomWear * select( 1.0, 0.4, variant == 3 ); // doors get wiped
	let kick = variant == 0 && hf < 0.30;
	let bareBase = variant >= 2 || kick;

	// paint colour: one blue-grey language aboard, lighter upper bands, a warmer grey in the working rooms
	var paint = vec3f( 0.30, 0.33, 0.35 );
	if ( variant == 1 ) { paint = vec3f( 0.24, 0.25, 0.26 ); }
	if ( variant == 0 && L.band >= 2.0 ) { paint = vec3f( 0.34, 0.36, 0.375 ); }
	paint = mix( paint, vec3f( 0.31, 0.32, 0.31 ), select( 0.0, 0.6, room > 5.5 ) );
	// every plate its own batch and wear: tone ±9 %, a slight hue drift, its own sheen ( set below )
	paint *= 0.91 + 0.18 * ph.z + 0.10 * ( ma.r - 0.5 );
	paint *= vec3f( 1.0 + 0.04 * ( ph.w - 0.5 ), 1.0, 1.0 - 0.04 * ( ph.w - 0.5 ) );
	// bare brushed steel: albedo is F0 ( the cabin path gives metals an ambient specular from the room fill )
	let steel = vec3f( 0.58, 0.59, 0.60 ) * ( 0.92 + 0.12 * mm.r );

	// chips: ragged micro shapes gated by the wear field, crowding seams, panel edges and fasteners
	let ds = min( abs( L.d.x ), abs( L.d.y ) );
	// where things hit: seams and panel edges, round fastener heads, outer corners and bevels ( curvature ), door feet
	let doorFoot = select( 0.0, 0.8 * ( 1.0 - smoothstep( 0.12, 0.3, hf ) ), variant == 3 );
	let edge = exp( - ds / 0.010 ) + 0.7 * H0.near + sat( c.curv / 80.0 ) + doorFoot;
	// shapes from the micro noise ( 2 to 30 mm ), how many from the room, the macro wear field and the nearness of an edge;
	// away from every edge chips are rare ( an occasional knock )
	let field = 0.5 + ( mn.a - 0.5 ) * 2.0; // not clamped: a saturated field would beat every threshold
	let thr = 0.985 + 0.09 * ( 1.0 - sat( edge ) ) - roomWear * ( 0.003 + 0.5 * edge ) * ( 0.4 + 1.2 * ma.a ) - 0.01 * ph.w;
	let fpChip = sat( fp / 0.002 ); // soften the chip edge as the pixel grows
	let cw = 0.008 + 0.04 * fpChip;
	// a chip opens to the dark primer first; deeper in, the coat is gone to bright metal
	let primer0 = smoothstep( thr, thr + cw, field ) * select( 1.0, 0.0, bareBase );
	let chip = smoothstep( thr + 0.06, thr + 0.06 + cw, field ) * select( 1.0, 0.0, bareBase );
	let primer = primer0 - chip;

	var alb: vec3f;
	var rough: f32;
	var metal: f32;
	if ( bareBase ) {
		// brushed steel: streaks along u, a doors-and-frames sheen; kick plates scuffed harder
		alb = steel;
		metal = METAL_BARE;
		rough = 0.28 + 0.10 * ( 1.0 - mm.r ) + select( 0.0, 0.08, kick ) + 0.12 * ph.z;
		alb *= 0.92 + 0.14 * ph.y;
	} else {
		alb = paint;
		metal = 0.0;
		rough = 0.36 + 0.22 * ph.y; // some plates satin, some flat
		// rivets wear through their paint on the dome
		let domeWear = H0.rivet * smoothstep( 0.4, 0.8, field + roomWear * 0.25 );
		// the broken paint edge: a thin dark lip where the coat lifts, then the dark grey-green primer
		let lip = ( smoothstep( thr - 0.01, thr, field ) - primer0 ) * ( 1.0 - fpChip );
		alb = mix( alb, vec3f( 0.13, 0.15, 0.13 ), primer );
		alb *= 1.0 - 0.3 * lip;
		rough = mix( rough, 0.7, primer );
		let bare = max( chip, domeWear );
		// under the primer: the aluminium skin, bright, scuffed
		alb = mix( alb, vec3f( 0.86, 0.87, 0.88 ), bare );
		metal = mix( metal, METAL_BARE, bare );
		rough = mix( rough, 0.38, bare );
	}
	// screw heads: painted over ( a shade darker, a little glossier from the brush ) or bare stainless
	let painted = sat( H0.head - H0.bare ) * select( 1.0, 0.0, bareBase );
	alb = mix( alb, alb * 0.9, painted );
	rough = mix( rough, rough - 0.06, painted );
	let scr = H0.bare;
	alb = mix( alb, vec3f( 0.62, 0.62, 0.63 ), scr );
	metal = mix( metal, METAL_BARE, scr );
	rough = mix( rough, 0.34, scr );

	// stiffeners and bolt plates: a darker gunmetal coat, glossier, its edges rubbed to metal
	let fr = H0.frame * select( 1.0, 0.0, bareBase && ! kick );
	alb = mix( alb, paint * vec3f( 0.62, 0.64, 0.66 ), fr * ( 1.0 - H0.head ) );
	rough = mix( rough, 0.32, fr * ( 1.0 - H0.head ) );
	// welds: heat-tinted bare steel, rough
	alb = mix( alb, vec3f( 0.30, 0.27, 0.24 ), H0.weld );
	metal = mix( metal, 1.0, H0.weld * 0.8 );
	rough = mix( rough, 0.55, H0.weld );
	// hatch lids: a fresher coat than the plate round them
	alb = mix( alb, alb * 1.08, H0.hatch );
	rough = mix( rough, rough - 0.05, H0.hatch );
	// hazard stripes: 45° yellow and black on engineering and aft kick plates and round some ceiling hatches, worn at the toe
	let hz = select( 0.0, 1.0, ( kick && room > 5.5 && ph.w > 0.45 ) || ( variant == 1 && H0.hatch > 0.0 && ph.w > 0.5 ) );
	if ( hz > 0.0 ) {
		// where: a 180 mm band on the kick plate; overhead a 50 mm frame round the hatch
		let hd = metal_rbox( L.q - L.size * 0.5, vec2f( 0.25, 0.20 ), 0.02 );
		let ceilRing = smoothstep( 0.008 - fp, 0.008 + fp, hd ) * ( 1.0 - smoothstep( 0.058 - fp, 0.058 + fp, hd ) );
		let kickBand = smoothstep( 0.06 - fp, 0.06 + fp, hf ) * ( 1.0 - smoothstep( 0.24 - fp, 0.24 + fp, hf ) );
		let zone = select( kickBand, ceilRing, variant == 1 );
		let sw = ( luv.x + luv.y ) / 0.10;
		let st = abs( fract( sw ) - 0.5 ) * 2.0;
		let stw = fp / 0.05;
		let yel = mix( smoothstep( 0.5 - stw, 0.5 + stw, st ), 0.5, sat( stw * 2.0 - 0.5 ) );
		let col = mix( vec3f( 0.035, 0.035, 0.035 ), vec3f( 0.55, 0.40, 0.07 ), yel );
		let worn = smoothstep( 0.80, 0.86, field + 0.25 * ( 1.0 - smoothstep( 0.06, 0.12, hf ) ) * select( 1.0, 0.0, variant == 1 ) + 0.3 * exp( - min( abs( L.d.x ), abs( L.d.y ) ) / 0.02 ) );
		let m = zone * ( 1.0 - worn ) * ( 1.0 - H0.head );
		alb = mix( alb, col, m );
		metal = mix( metal, 0.0, m );
		rough = mix( rough, 0.5, m );
	}
	// grilles: the louvre slots are dark
	alb *= 1.0 - 0.8 * H0.grille;

	// brushed and micro relief: pits show fully on bare metal, softened under paint
	let pit = vec2f( mn.r - 0.5, mn.g - 0.5 ) / ${Cl.toFixed(3)};
	let pitAmt = mix( 0.35, 1.0, metal ) * ( 0.5 + 0.5 * roomWear );
	gx += pit.x * pitAmt;
	gy += pit.y * pitAmt;
	if ( metal > 0.2 ) {
		// brushing roughens across the grain: a faint slope from the streak tone
		alb *= 0.96 + 0.08 * mm.r;
	}

	// scratches: bright on bare, lighter paint on paint
	let scratch = mm.g * ( 0.25 + 0.75 * roomWear ) * select( 0.6, 1.0, bareBase || hf < 1.2 );
	alb = mix( alb, select( paint * 1.25, steel * 1.15, metal > 0.2 ), scratch * 0.5 );
	rough = mix( rough, select( 0.32, 0.22, metal > 0.2 ), scratch * 0.6 );

	// corrosion specks: oxide brown, in the working rooms and low down
	let low = 1.0 - smoothstep( 0.2, 0.9, hf );
	// clustered by the grime field, crowding the low band and the panel edges
	let speckAmt = sat( 0.05 + 0.8 * roomWear * ( 0.3 + low ) * ( 0.3 + ma.g ) ) * ( 0.06 + 0.35 * mn.b + 0.9 * edge );
	let speck = smoothstep( 0.35, 0.8, mm.a ) * sat( speckAmt ) * select( 1.0, 0.35, metal > 0.2 );
	alb = mix( alb, alb * vec3f( 0.45, 0.33, 0.25 ), speck );
	rough = mix( rough, 0.8, speck );

	// rust streaks under fasteners, engineering and aft mostly
	let drip = H0.below * roomWear * roomWear * ( 0.3 + 0.7 * ma.b ) * select( 1.0, 0.0, variant == 1 );
	alb = mix( alb, vec3f( 0.20, 0.11, 0.06 ), drip * 0.45 );

	// grime: blotches, darker toward the floor and in every cavity; drips hang below horizontal seams
	let below = sat( - L.d.y / 0.05 ) * exp( - max( - L.d.y, 0.0 ) / 0.04 ) * select( 1.0, 0.0, variant == 1 );
	var grime = ma.g * 0.22 * roomDirt + low * 0.3 * roomDirt + below * 0.25 * ma.b * roomDirt;
	grime += H0.cav * 0.7 + mn.b * 0.4;
	grime += exp( - ds / 0.006 ) * 0.3 * roomDirt;
	// toward the inside corners: the floor angle and the ceiling angle collect dirt and shadow
	let toFloor = exp( - hf / 0.12 ) * select( 1.0, 0.0, variant == 1 );
	let toCeil = smoothstep( 2.25, 2.60, hf ) * select( 0.0, 1.0, variant == 0 );
	grime += ( 0.35 * toFloor + 0.2 * toCeil ) * ( 0.5 + roomDirt );
	grime = sat( grime );
	alb = mix( alb, alb * vec3f( 0.38, 0.36, 0.33 ), grime );
	rough = mix( rough, 0.8, grime * 0.6 );
	metal = mix( metal, metal * 0.7, grime * 0.5 );

	// hands: prints and smears around hand height ( 0.8 to 1.6 m ), doors near the leading edge everywhere they get pushed
	let hand = smoothstep( 0.7, 0.95, hf ) * ( 1.0 - smoothstep( 1.45, 1.75, hf ) );
	let prints = mm.b * hand * select( 0.45, 1.0, variant == 3 ) * ( 0.4 + 0.6 * roomWear );
	rough = mix( rough, select( rough - 0.14, rough + 0.12, metal > 0.2 ), prints );
	alb *= 1.0 - 0.06 * prints;

	// holes are dark
	alb *= 1.0 - 0.85 * H0.hole;

	s.albedo = clamp( alb, vec3f( 0.0 ), vec3f( 1.0 ) );
	s.rough = clamp( rough, 0.12, 0.95 );
	s.metal = sat( metal );
	s.nT = normalize( vec3f( - gx, - gy, 1.0 ) );
	s.ao = sat( 1.0 - 0.85 * H0.cav - 0.35 * mn.b * pitAmt - 0.9 * H0.hole ) * ( 1.0 - 0.35 * toFloor - 0.25 * toCeil );
	return s;
}
`,kl={kind:`metal_panel`,maps:[{label:`micro_n`,width:1024,height:1024,metres:Sl,wgsl:Tl},{label:`micro_m`,width:1024,height:1024,metres:Sl,wgsl:El},{label:`macro`,width:1024,height:1024,metres:4,wgsl:Dl}],wgsl:Ol},Al=[`bridge`,`corridor`,`crew`,`systems`,`portStore`,`stbdStore`,`engineering`,`aft`],jl=[`metal_panel`,`deck`,`soft`,`console`],Ml={cabin:.38,dash:.11},Nl=e=>e.toFixed(4),Pl={};try{Pl=Object.assign({"./deck.js":cl,"./metal.js":xl})}catch{}var Fl={};for(let e in Pl)for(let t of Object.values(Pl[e]))for(let e of Array.isArray(t)?t:[t])e&&typeof e==`object`&&typeof e.kind==`string`&&typeof e.wgsl==`string`&&jl.includes(e.kind)&&(Fl[e.kind]=e);var Il=typeof location<`u`?new URLSearchParams(location.search):new URLSearchParams,Ll=Il.get(`surf`)===`stub`,Rl=e=>Ll?null:Fl[e]||null,zl={off:0,uv:1,normal:2,albedo:3,rough:4,ao:5,metal:6,kind:7},Bl=Il.get(`surf`)||`off`,Vl=zl[Bl]??(jl.includes(Bl)?100+jl.indexOf(Bl):0),Hl=new A({name:`surfaceCore`,deps:[j],code:`
struct SurfCtx { p: vec3f, n: vec3f, uv: vec2f, footprint: f32, variant: f32, room: f32, duvdx: vec2f, duvdy: vec2f, t: vec3f, b: vec3f, hull: vec3f, curv: f32 }
struct Surf { albedo: vec3f, rough: f32, metal: f32, nT: vec3f, ao: f32 }
const SX_SEAT = vec3f( ${Nl(B.x)}, ${Nl(B.y)}, ${Nl(B.z)} );
fn sxRoom( h: vec3f ) -> f32 {
${Al.map((e,t)=>{let n=hs[e];return`	if ( h.x >= ${Nl(n[0])} && h.x <= ${Nl(n[2])} && h.z >= ${Nl(n[1])} && h.z <= ${Nl(n[3])} ) { return ${t}.0; }`}).join(`
`)}
	return -1.0;
}
// call in uniform control flow ( it takes derivatives ): p, n cabin-local, n normalized
fn sxCtx( p: vec3f, n: vec3f, variant: f32 ) -> SurfCtx {
	var c: SurfCtx;
	let a = abs( n );
	let useY = a.y >= a.x && a.y >= a.z;
	let useX = a.x >= a.z;
	c.p = p;
	c.n = n;
	c.uv = select( select( p.xy, p.zy, useX ), p.xz, useY );
	c.t = select( select( vec3f( 1.0, 0.0, 0.0 ), vec3f( 0.0, 0.0, 1.0 ), useX ), vec3f( 1.0, 0.0, 0.0 ), useY );
	c.b = select( vec3f( 0.0, 1.0, 0.0 ), vec3f( 0.0, 0.0, 1.0 ), useY );
	// the derivatives of uv straight from p ( continuous across the plane switch, unlike dpdx( uv ) )
	let px = dpdx( p );
	let py = dpdy( p );
	c.duvdx = vec2f( dot( px, c.t ), dot( px, c.b ) );
	c.duvdy = vec2f( dot( py, c.t ), dot( py, c.b ) );
	c.footprint = max( length( px ), length( py ) );
	c.variant = variant;
	c.hull = p + SX_SEAT;
	c.room = sxRoom( c.hull );
	c.curv = length( fwidth( n ) ) / max( c.footprint, 1e-5 );
	return c;
}
fn sxTexUV( t: texture_2d<f32>, uv: vec2f, c: SurfCtx, metres: f32 ) -> vec4f {
	return textureSampleGrad( t, sAniso, uv / metres, c.duvdx / metres, c.duvdy / metres );
}
fn sxTex( t: texture_2d<f32>, c: SurfCtx, metres: f32 ) -> vec4f { return sxTexUV( t, c.uv, c, metres ); }
// shading normal ( cabin-local ) from a Surf
fn sxNormal( c: SurfCtx, s: Surf ) -> vec3f {
	let nt = s.nT / max( length( s.nT ), 1e-4 );
	let N = normalize( c.t * nt.x + c.b * nt.y + c.n * nt.z );
	// never let a bump turn the normal past the face
	return normalize( N + c.n * max( 0.0, 0.05 - dot( N, c.n ) ) );
}
// antialiased line helper for analytic detail: 1 inside a band of half width w around d = 0, filtered by the footprint
fn sxBand( d: f32, w: f32, c: SurfCtx ) -> f32 {
	let aa = c.footprint * 0.75 + 1e-5;
	return 1.0 - smoothstep( w - aa, w + aa, abs( d ) );
}
// 1 while a feature of size s metres is resolved ( more than about 3 pixels ), fading to 0 below about 1 pixel
fn sxVisible( s: f32, c: SurfCtx ) -> f32 { return smoothstep( 1.0, 3.0, s / max( c.footprint, 1e-6 ) ); }
fn sxSurf() -> Surf {
	var s: Surf;
	s.albedo = vec3f( 0.3 );
	s.rough = 0.5;
	s.metal = 0.0;
	s.nT = vec3f( 0.0, 0.0, 1.0 );
	s.ao = 1.0;
	return s;
}
// the debug views ( ?surf=uv|normal|albedo|rough|ao|metal|kind ): colour to show, or a negative red channel for none
fn sxDebug( mode: i32, c: SurfCtx, s: Surf, N: vec3f, kind: i32 ) -> vec3f {
	if ( mode == 1 ) { let g = fract( c.uv ); let l = max( sxBand( g.x - 0.5, 0.49, c ), 0.0 ); return vec3f( g, 0.3 ) * ( 0.4 + 0.6 * l ); }
	if ( mode == 2 ) { return N * 0.5 + 0.5; }
	if ( mode == 3 ) { return s.albedo; }
	if ( mode == 4 ) { return vec3f( s.rough ); }
	if ( mode == 5 ) { return vec3f( s.ao ); }
	if ( mode == 6 ) { return vec3f( s.metal ); }
	if ( mode == 7 ) { return array<vec3f, 4>( vec3f( 0.8, 0.3, 0.2 ), vec3f( 0.2, 0.7, 0.3 ), vec3f( 0.3, 0.4, 0.9 ), vec3f( 0.9, 0.8, 0.2 ) )[ clamp( kind, 0, 3 ) ] * ( 0.45 + 0.55 * fract( c.variant * 0.29 + 0.5 ) ); } // shade by variant
	if ( mode >= 100 ) { return select( vec3f( 0.02 ), s.albedo, mode - 100 == kind ); }
	return vec3f( -1.0 );
}
`}),Ul={metal_panel:`
fn surf_metal_panel( c: SurfCtx ) -> Surf {
	var s = sxSurf();
	let fine = mx_noise_float3( c.p * 40.0 );
	let cell = select( vec2f( 1.2, 0.8 ), vec2f( 0.42, 0.65 ), c.variant > 2.5 );
	let d = abs( fract( c.uv / cell + 0.5 ) - 0.5 ) * cell;
	let g = max( sxBand( d.x, 0.0025, c ), sxBand( d.y, 0.0025, c ) );
	var alb = vec3f( 0.105, 0.12, 0.13 ) * ( 0.93 + 0.07 * fine );
	alb = mix( alb, alb * 0.35, g * 0.8 );
	alb *= mix( 1.0, 0.66, smoothstep( 0.8, 0.95, - c.n.y ) );
	if ( c.variant > 2.5 ) {
		let brushed = mx_noise_float3( c.p * vec3f( 120.0, 2.0, 120.0 ) );
		alb = vec3f( 0.20, 0.225, 0.24 ) * ( 0.96 + 0.04 * brushed ) * ( 1.0 - g * 0.32 );
	}
	let scuff = smoothstep( 0.25, 0.60, mx_noise_float3( c.p * vec3f( 2.0, 12.0, 28.0 ) ) );
	s.albedo = alb / ${Nl(Ml.cabin)};
	s.rough = select( mix( 0.38, 0.55, max( - c.n.y, 0.0 ) ), 0.3, c.variant > 2.5 ) + scuff * 0.035;
	s.nT = sxStubGrain( c, 0.003 );
	return s;
}
`,deck:`
fn surf_deck( c: SurfCtx ) -> Surf {
	var s = sxSurf();
	if ( c.variant > 0.5 ) {
		let rib = smoothstep( 0.2, 0.5, abs( fract( c.p.x * 14.0 ) - 0.5 ) ) * 0.6 + smoothstep( 0.2, 0.5, abs( fract( c.p.z * 14.0 ) - 0.5 ) ) * 0.4;
		s.albedo = vec3f( 0.006, 0.0062, 0.007 ) * ( 0.6 + 0.8 * rib ) / ${Nl(Ml.dash)};
		s.rough = 0.55 + 0.25 * rib;
		s.nT = sxStubGrain( c, 0.03 );
		return s;
	}
	let fine = mx_noise_float3( c.p * 40.0 );
	let d = abs( fract( c.uv / vec2f( 1.2, 0.8 ) + 0.5 ) - 0.5 ) * vec2f( 1.2, 0.8 );
	let g = max( sxBand( d.x, 0.0025, c ), sxBand( d.y, 0.0025, c ) );
	var alb = vec3f( 0.105, 0.12, 0.13 ) * ( 0.93 + 0.07 * fine ) * 0.6;
	alb = mix( alb, alb * 0.35, g * 0.8 );
	let scuff = smoothstep( 0.25, 0.60, mx_noise_float3( c.p * vec3f( 2.0, 12.0, 28.0 ) ) );
	s.albedo = alb / ${Nl(Ml.cabin)};
	s.rough = 0.21 + scuff * 0.035;
	s.nT = sxStubGrain( c, 0.003 );
	return s;
}
`,soft:`
fn surf_soft( c: SurfCtx ) -> Surf {
	var s = sxSurf();
	let fine = mx_noise_float3( c.p * 40.0 );
	if ( c.variant > 7.5 ) {
		let cell = vec2f( 0.8, 0.55 );
		let d = abs( fract( c.uv / cell + 0.5 ) - 0.5 ) * cell;
		let panels = max( sxBand( d.x, 0.0025, c ), sxBand( d.y, 0.0025, c ) );
		let weave = mx_noise_float3( c.p * vec3f( 90.0, 150.0, 90.0 ) );
		let perf = length( fract( c.uv * 70.0 ) - 0.5 );
		let micro = ( 1.0 - smoothstep( 0.10, 0.17, perf ) ) * ( 1.0 - smoothstep( 0.006, 0.02, c.footprint * 70.0 ) );
		var alb = vec3f( 0.14, 0.15, 0.155 ) * ( 0.97 + 0.03 * weave ) * ( 1.0 - micro * 0.25 );
		alb *= 1.0 - panels * 0.45;
		s.albedo = alb / ${Nl(Ml.cabin)};
		s.rough = 0.8;
		s.nT = sxStubGrain( c, 0.008 );
		return s;
	}
	var alb = mix( vec3f( 0.13, 0.125, 0.12 ), vec3f( 0.07, 0.07, 0.075 ), step( 4.5, c.variant ) );
	alb = mix( alb, vec3f( 0.5, 0.48, 0.45 ), step( 5.5, c.variant ) ) * ( 0.94 + 0.06 * fine );
	s.albedo = alb / ${Nl(Ml.cabin)};
	s.rough = 0.65;
	s.nT = sxStubGrain( c, 0.018 );
	return s;
}
`,console:`
fn surf_console( c: SurfCtx ) -> Surf {
	var s = sxSurf();
	let v = c.variant;
	let grainVis = 1.0 - smoothstep( 0.0007, 0.003, c.footprint );
	let grain = mx_noise_float3( c.p * 520.0 ) * grainVis;
	let weave = 0.5 + 0.5 * sin( c.p.x * 2400.0 ) * sin( ( c.p.y + c.p.z ) * 2400.0 ) * grainVis;
	var alb = vec3f( 0.0072, 0.0076, 0.0090 ) * ( 0.94 + 0.07 * grain + 0.05 * weave );
	var rough = 0.8 + 0.06 * grain;
	let isTrim = step( 0.5, v ) * step( v, 1.5 );
	let isKnob = step( 1.5, v ) * step( v, 2.5 );
	let isSeat = step( 3.5, v ) * step( v, 4.5 );
	let isPanel = step( 4.5, v ) * step( v, 5.5 );
	let isMetal = step( 5.5, v );
	alb = mix( alb, vec3f( 0.016, 0.0165, 0.019 ) * ( 0.96 + 0.06 * grain ), isTrim );
	rough = mix( rough, 0.42 + 0.05 * grain, isTrim );
	alb = mix( alb, vec3f( 0.004, 0.0045, 0.0055 ), isKnob );
	rough = mix( rough, 0.32 + 0.1 * grain, isKnob );
	let nap = 0.5 + 0.5 * sin( c.p.x * 900.0 ) * sin( c.p.z * 900.0 ) * grainVis;
	alb = mix( alb, vec3f( 0.0200, 0.0182, 0.0170 ) * ( 0.9 + 0.12 * grain + 0.06 * nap ), isSeat );
	alb = mix( alb, vec3f( 0.0055, 0.0058, 0.0066 ) * ( 0.9 + 0.1 * grain ), isPanel );
	rough = mix( rough, 0.94, max( isSeat, isPanel ) );
	let rub = sat( ( mx_noise_float3( c.p * 90.0 + 3.0 ) * 0.5 + 0.5 ) * 1.3 - 0.3 );
	alb = mix( alb, vec3f( 0.055, 0.060, 0.065 ) * ( 0.7 + 0.5 * rub ), isMetal );
	rough = mix( rough, 0.46 - 0.2 * rub, isMetal );
	s.albedo = alb / ${Nl(Ml.dash)};
	s.rough = clamp( rough, 0.2, 1.0 );
	s.metal = isKnob * 0.9 + isMetal * 0.6;
	s.nT = sxStubGrain( c, 0.03 * ( 1.0 - isKnob ) * grainVis / max( grainVis, 1e-3 ) );
	return s;
}
`},Wl=new A({name:`surfaceStubHelpers`,deps:[Hl],code:`
fn sxStubGrain( c: SurfCtx, w: f32 ) -> vec3f {
	let detail = 1.0 - smoothstep( 0.0015, 0.012, c.footprint );
	let g = vec3f( mx_noise_float3( c.p * 170.0 ), mx_noise_float3( c.p * 170.0 + 7.0 ), mx_noise_float3( c.p * 170.0 + 17.0 ) );
	return normalize( vec3f( dot( g, c.t ), dot( g, c.b ), 1.0 / max( w * detail, 1e-4 ) ) );
}
`}),Gl={};function Kl(e){if(Gl[e])return Gl[e];let t=Rl(e);return Gl[e]=new A({name:`surf_`+e+(t?``:`_stub`),deps:[Hl,Wl],code:t?t.wgsl:Ul[e]})}var ql={},Jl={bytes:0,ms:0,maps:[]},Yl=typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches&&!Il.has(`surfFull`);function Xl(e,t,n=Yl,r=!0){let i=n?Math.max(64,t.width>>1):t.width,a=n?Math.max(64,t.height>>1):t.height,s=t.label.startsWith(`alb`)?`rgba8unorm-srgb`:`rgba8unorm`,c=new N({label:`surf ${e} ${t.label}`,width:i,height:a,format:s,usage:[`sample`,`render`,`copySrc`],mips:!0,sampler:`aniso16Repeat`}),l=`bake_${e}_${t.label}`,u=new Gi({label:`surf bake `+e+` `+t.label,colorFormats:[s],code:`${t.wgsl}\nfn fragment( in: FSIn ) -> vec4f { return ${l}( in.uv, ${Number(t.metres).toFixed(6)} ); }\n`}),d=o.device.createCommandEncoder({label:`surf bake`});u.render({colorViews:[c],clear:[0,0,0,0],encoder:d}),Si(c,d),o.queue.submit([d.finish()]);let f=Math.round(i*a*4*4/3);return r&&(Jl.bytes+=f,Jl.maps.push({kind:e,label:t.label,width:i,height:a,metres:t.metres,format:s,bytes:f})),c}function Zl(e){let t=Rl(e),n={};for(let r of t?.maps||[]){let t=`t_${e}_${r.label}`;n[t]=()=>{if(!ql[t]){let n=performance.now();ql[t]=Xl(e,r),Jl.ms+=performance.now()-n}return ql[t]}}return n}function Ql(){for(let e of jl)for(let t of Object.values(Zl(e)))t();return $l()}function $l(){return{modules:Object.fromEntries(jl.map(e=>[e,Rl(e)?`module`:`stub`])),maps:Jl.maps.slice(),bytes:Jl.bytes,mib:+(Jl.bytes/1048576).toFixed(2),phoneMib:+(jl.flatMap(e=>Rl(e)?.maps||[]).reduce((e,t)=>e+Math.max(64,t.width>>1)*Math.max(64,t.height>>1)*16/3,0)/1048576).toFixed(2),desktopMib:+(jl.flatMap(e=>Rl(e)?.maps||[]).reduce((e,t)=>e+t.width*t.height*16/3,0)/1048576).toFixed(2),bakeRecordMs:+Jl.ms.toFixed(2),debug:Bl}}typeof window<`u`&&(window.__surf=$l);var eu=e=>e.toFixed(5),tu=e=>`vec3f( ${eu(e.x)}, ${eu(e.y)}, ${eu(e.z)} )`;function nu(){let e=Jo.length,t=``;for(let n=0;n<e;n++){let r=Jo[n].p,i=Jo[(n+1)%e].p,a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o),c=o/s,l=-a/s,u=c*r[0]+l*r[1];t+=`\td = max( d, ${eu(c)} * a.x + ${eu(l)} * a.y - ${eu(u)} );\n`}return t}var ru=new A({name:`cockpitCabin`,deps:[j],code:`
var<private> cpSun: f32 = 1.0;
fn materialSunModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( cpSun ); }
fn cpRot( m: mat4x4f ) -> mat3x3f {
	return mat3x3f( normalize( m[ 0 ].xyz ), normalize( m[ 1 ].xyz ), normalize( m[ 2 ].xyz ) );
}
// signed distance ( degrees, > 0 outside ) of ( yaw, elevation ) from the windshield opening
fn cpWindowSd( a: vec2f ) -> f32 {
	var d = -1e6;
${nu()}	return d;
}
fn cpAngles( h: vec3f ) -> vec2f {
	return vec2f( degrees( atan2( h.x, -h.z ) ), degrees( asin( clamp( h.y / max( length( h ), 1e-4 ), -1.0, 1.0 ) ) ) );
}
// how much of the key light at ship-space point q arrives through the glass ( the sphere of the windshield around the eye )
fn cpSunVis( q: vec3f, L: vec3f ) -> f32 {
	let b = dot( q, L );
	let c = dot( q, q ) - ${eu(qo*qo)};
	let t = -b + sqrt( max( b * b - c, 0.0 ) );
	return 1.0 - smoothstep( -1.2, 4.5, cpWindowSd( cpAngles( q + L * t ) ) );
}
// the window as seen in a mirror: what a ship-space direction R reflects when it leaves through the glass
fn cpWindowEnv( R: vec3f, L: vec3f ) -> vec3f {
	let inside = 1.0 - smoothstep( -2.0, 6.0, cpWindowSd( cpAngles( R ) ) );
	let lobe = exp( ( dot( R, L ) - 1.0 ) / 0.35 );
	let band = exp( - R.y * R.y / 0.02 ) * exp( ( dot( normalize( R.xz + vec2f( 1e-4 ) ), normalize( L.xz + vec2f( 1e-4 ) ) ) - 1.0 ) / 0.5 );
	let warm = frame.sunColor * ( 0.06 * lobe + 0.05 * band );
	return inside * ( vec3f( 0.012, 0.014, 0.02 ) + warm );
}
// distance ( degrees ) of ( yaw, elevation ) from the nearest corner of the windshield polygon
fn cpCornerD( a: vec2f ) -> f32 {
	var d = 1e6;
${Jo.map(e=>`	d = min( d, length( a - vec2f( ${eu(e.p[0])}, ${eu(e.p[1])} ) ) );
`).join(``)}	return d;
}
fn cpHash( p: vec3f ) -> f32 { return fract( sin( dot( p, vec3f( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
`}),iu=`o.vL = v.position; o.vLN = v.normal;`,au={vL:`vec3f`,vLN:`vec3f`},ou=`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let rot = cpRot( draw.model );
	let Ls = normalize( transpose( rot ) * frame.sunDir );
	cpSun = cpSunVis( p, Ls );
	let winEye = cpSunVis( vec3f( 0.0 ), Ls );
`,su=(e,t,n,r=`0.0`,i=1,a=.1)=>`
	let dif = 1.0 - ( ${r} );
	let wr = pow( sat( dot( ln, Ls ) * 0.5 + 0.5 ), 2.0 );
	s.emissive += dif * alb * ( frame.sunColor * ( ${eu(t)} * winEye * ( 0.55 + 0.45 * ln.z ) + ${eu(a)} * wr * cpSun ) + vec3f( 0.92, 1.0, 1.14 ) * ${eu(n)} * ( 0.55 + 0.45 * ln.y ) );
	{
		let ndv = sat( dot( s.normal, in.V ) );
		let fr = 0.04 + 0.96 * pow( 1.0 - ndv, 5.0 );
		let Rm = normalize( transpose( rot ) * reflect( -in.V, s.normal ) );
		s.emissive += cpWindowEnv( Rm, Ls ) * fr * ( 1.0 - 0.6 * s.roughness ) * ( ${typeof i==`number`?eu(i):i} );
	}
`;function cu(e,t){return new Hn({name:e,modules:[ru],varyings:au,vertex:iu,vertexColors:!0,receiveShadows:!1,output:`r.color = vec4f(r.color.rgb / max(1.0, frame.exposure * frame.exposure), r.color.a);`,defines:{MATERIAL_SUN_MODULATION:1},...t})}function lu(){return cu(`cockpit dash`,{roughness:.75,metalness:0,modules:[ru,Hl,Kl(`console`),Kl(`deck`)],textures:{...Zl(`console`),...Zl(`deck`)},surface:ou+`
	cpSun *= 0.18; // shaded helm and chair, with practical/screen bounce retained
	// the look comes from the surface modules ( src/ship/interior/surface.js ): the floor ( r = 3 ) is deck 1, the rest console
	let variant = in.color.r;
	let isTrim = step( 0.5, variant ) * step( variant, 1.5 );
	let isFloor = step( 2.5, variant ) * step( variant, 3.5 );
	let isSeat = step( 3.5, variant ) * step( variant, 4.5 );
	let isPanel = step( 4.5, variant ) * step( variant, 5.5 );
	let isMetal = step( 5.5, variant );
	let c = sxCtx( p, ln, select( variant, 1.0, isFloor > 0.5 ) );
	var sf: Surf;
	var kindId = 3;
	if ( isFloor > 0.5 ) { sf = surf_deck( c ); kindId = 1; } else { sf = surf_console( c ); }
	let N = sxNormal( c, sf );
	let metal = sat( sf.metal );
	let alb = sf.albedo * ${Ml.dash.toFixed(4)} * sat( sf.ao );
	s.normal = rot * N;
	s.albedo = alb;
	s.roughness = clamp( sf.rough, 0.04, 1.0 );
	s.metalness = metal;
	s.ao = sat( sf.ao );
	s.emissive = vec3f( 0.0 );
`+su(8,.06,.8,`metal`,`1.0 - 0.9 * isSeat - 0.6 * isPanel - 0.75 * isMetal`,.1)+`
	// the lip and the seat edge catch the disk light: a warm grazing rim where the window sees them
	let rimT = ( isTrim + 0.15 * isSeat ) * cpSun * pow( sat( dot( ln, Ls ) ), 1.5 );
	let grazing = pow( 1.0 - sat( dot( s.normal, in.V ) ), 2.0 );
	s.emissive += frame.sunColor * rimT * ( 0.12 + 0.5 * grazing );
	${Vl?`{ let dbg = sxDebug( ${Vl}, c, sf, N, kindId ); if ( dbg.x >= 0.0 ) { s.albedo = vec3f( 0.0 ); s.emissive = dbg * 0.35; } }`:``}
`,defines:{MATERIAL_SUN_MODULATION:1}})}new A({name:`cockpitQuilt`,deps:[j],code:`
// diamond pillow height 0 .. 1 over metric coordinates ( mu, mv ), seams where the lattice lines are
fn cpQuilt( mu: f32, mv: f32, cell: f32 ) -> f32 {
	let a = ( mu + mv ) / ( cell * 1.41421 );
	let b = ( mu - mv ) / ( cell * 1.41421 );
	let sa = sin( PI * fract( a ) );
	let sb = sin( PI * fract( b ) );
	return sqrt( max( sa * sb, 0.0 ) );
}
// stitching along the seams: pale thread dashes ( 0 .. 1 ) on both lattice directions
fn cpStitch( mu: f32, mv: f32, cell: f32 ) -> f32 {
	let a = ( mu + mv ) / ( cell * 1.41421 );
	let b = ( mu - mv ) / ( cell * 1.41421 );
	let da = min( fract( a ), 1.0 - fract( a ) );
	let db = min( fract( b ), 1.0 - fract( b ) );
	let lineA = 1.0 - smoothstep( 0.008, 0.016, abs( da - 0.045 ) );
	let lineB = 1.0 - smoothstep( 0.008, 0.016, abs( db - 0.045 ) );
	let dashA = step( 0.5, fract( b * 7.0 ) );
	let dashB = step( 0.5, fract( a * 7.0 ) );
	return max( lineA * dashA, lineB * dashB );
}
`});function uu(){return cu(`mars aluminium`,{roughness:.35,metalness:1,modules:[ru,du],surface:ou+`
	let q = p - MARS_O;
	let lx = dot( q, MARS_R );
	let ly = p.y - MARS_O.y;
	let vt = 1.0 - ly / MARS_H;
	let ff = smoothstep( 0.8, 0.95, dot( ln, MARS_N ) );
	let top = smoothstep( 0.8, 0.95, ln.y );
	let aluMask = max( ff, top );
	let sl = clamp( floor( ( lx + 2.0 * MARS_P ) / MARS_P ), 0.0, 3.0 );
	let su = ( lx + 2.0 * MARS_P - sl * MARS_P ) / MARS_SLAB;
	let outer = step( sl, 0.5 ) + step( 2.5, sl );

	let streak = mx_noise_float3( vec3f( lx * 1100.0, ly * 2.0, sl * 11.0 ) );
	let fine = mx_noise_float3( vec3f( lx * 1300.0, ly * 6.0, 3.0 ) );
	let blotch = mx_fractal_noise_float3( vec3f( lx * 5.0, ly * 1.2, sl * 3.0 ), 3, 2.0, 0.5 );
	let grime = mx_fractal_noise_float3( vec3f( lx * 14.0, ly * 0.8, 9.0 + sl ), 3, 2.0, 0.5 );

	let joint = marsJoint( vt, su, sl );
	// louvred grille on the outer slabs
	let inGrille = outer * step( 0.235, vt ) * ( 1.0 - step( 0.52, vt ) ) * step( 0.1, su ) * ( 1.0 - step( 0.9, su ) );
	let gy = fract( ly / 0.0125 );
	let slot = ( smoothstep( 0.28, 0.4, gy ) * ( 1.0 - smoothstep( 0.6, 0.72, gy ) ) ) * inGrille;
	let louverTilt = ( smoothstep( 0.0, 0.28, gy ) - smoothstep( 0.72, 1.0, gy ) ) * inGrille;

	var alb = vec3f( 0.24, 0.3, 0.33 ) * ( 0.95 + 0.022 * streak + 0.012 * fine ) * ( 0.92 + 0.12 * blotch ) * ( 1.0 - 0.18 * sat( grime + 0.2 ) );
	alb = mix( vec3f( 0.025, 0.026, 0.03 ), alb, aluMask );
	alb *= 1.0 - 0.9 * joint * ff;
	alb = mix( alb, vec3f( 0.004, 0.0045, 0.006 ), slot );
	var rough = clamp( 0.33 + 0.05 * streak + 0.03 * fine + 0.12 * ( 0.5 + 0.5 * blotch ), 0.2, 0.7 );
	rough = mix( 0.55, rough, aluMask );
	rough = mix( rough, 0.8, max( joint * ff, slot ) );
	let metal = mix( 0.6, 1.0, aluMask ) * ( 1.0 - 0.7 * max( joint * ff, slot ) );

	// brushing: the grooves run vertically, so the normal wobbles across; joints and louvres tilt it up and down
	var nl = ln + MARS_R * ( streak * 0.012 + fine * 0.01 ) * aluMask;
	nl += vec3f( 0.0, 1.0, 0.0 ) * ( louverTilt * 0.5 - joint * ff * 0.2 );
	nl = normalize( nl );
	let nw = rot * nl;
	s.normal = nw;
	s.albedo = alb;
	s.roughness = rough;
	s.metalness = metal;
	// the cabin has no radiosity: give the metal a mirror image of the window so it reads as polished alloy
	let Rs = normalize( transpose( rot ) * reflect( -in.V, nw ) );
	s.emissive = alb * metal * cpWindowEnv( Rs, Ls ) * 0.9 * ( 1.0 - slot ) + alb * ( 0.055 + 0.008 * streak ) * ( 1.2 - 0.5 * vt ) * ( 1.0 - slot );
`+su(0,0,0,`metal`,0,.6),defines:{MATERIAL_SUN_MODULATION:1}})}var du=new A({name:`cockpitMars`,deps:[j],code:`
const MARS_O: vec3f = ${tu(R.base)};
const MARS_R: vec3f = ${tu(R.right)};
const MARS_N: vec3f = ${tu(R.normal)};
const MARS_H: f32 = ${eu(R.h)};
const MARS_SLAB: f32 = ${eu(R.slab)};
const MARS_P: f32 = ${eu(R.pitch)};
fn marsLine( x: f32, j: f32 ) -> f32 { return 1.0 - smoothstep( 0.0007, 0.0017, abs( x - j ) * MARS_H ); }
// panel joints ( 1 in a joint ): horizontal across the front, vertical splits in the lower half of the outer slabs
fn marsJoint( vt: f32, su: f32, sl: f32 ) -> f32 {
	var m = 0.0;
	m = max( m, marsLine( vt, 0.045 ) );
	m = max( m, marsLine( vt, 0.165 ) );
	m = max( m, marsLine( vt, 0.355 ) );
	m = max( m, marsLine( vt, 0.545 ) );
	m = max( m, marsLine( vt, 0.64 ) );
	m = max( m, marsLine( vt, 0.655 ) );
	m = max( m, marsLine( vt, 0.93 ) );
	let outer = step( sl, 0.5 ) + step( 2.5, sl );
	let lowerHalf = step( 0.655, vt );
	let vs = 1.0 - smoothstep( 0.0007, 0.0017, abs( su - 0.5 ) * MARS_SLAB );
	m = max( m, vs * outer * lowerHalf );
	return m;
}
`});function fu(){return new Hn({name:`cockpit lamps`,modules:[ru],varyings:au,vertex:iu,vertexColors:!0,lit:!1,receiveShadows:!1,surface:`
	let on = in.color.r;
	let blink = in.color.b;
	let pulse = mix( 1.0, 0.25 + 0.75 * smoothstep( -0.2, 0.3, sin( frame.time * 2.2 + in.color.g ) ), blink );
	s.albedo = vec3f( 0.0 );
	s.emissive = vec3f( 1.0, 0.44, 0.055 ) * ( 0.12 + 2.6 * on * on ) * pulse;
`})}function pu(e,t,{seam:n=0,width:r=1}={}){return new Hn({name:`cockpit screen `+e,modules:[ru],varyings:au,vertex:iu,lit:!1,receiveShadows:!1,textures:{cpScreenTex:t},uniforms:{gain:[`f32`,1.35]},output:`r.velocity.z = 1.0;`,surface:`
	let t = textureSample( cpScreenTex, smpAnisoClamp, in.uv );
	var e = t.rgb * t.a * mat.gain;
	let ndv = sat( dot( in.N, in.V ) );
	let fres = pow( 1.0 - ndv, 4.0 );
	// glass: a soft diagonal sheen and a fresnel rim, plus a little of the cabin's dark reflected on top
	let sweep = smoothstep( 0.0, 0.35, in.uv.x * 0.8 - in.uv.y * 0.55 + 0.25 ) * ( 1.0 - smoothstep( 0.35, 0.8, in.uv.x * 0.8 - in.uv.y * 0.55 + 0.25 ) );
	e = e * ( 1.0 - 0.04 ) + vec3f( 0.55, 0.62, 0.75 ) * ( 0.006 + 0.012 * sweep + 0.12 * fres );
	${n>0?`let sd = abs( in.uv.x - 0.5 ) * ${eu(r)}; e = mix( e, vec3f( 0.0 ), 1.0 - smoothstep( ${eu(n/2)}, ${eu(n/2+8e-4)}, sd ) );`:``}
	s.albedo = vec3f( 0.0 );
	s.emissive = e / max(1.0, frame.exposure);
`})}function mu(e){return new Hn({name:`mars lettering`,modules:[ru,du],varyings:au,vertex:iu,vertexColors:!0,receiveShadows:!1,defines:{MATERIAL_SUN_MODULATION:1},textures:{cpLetterTex:e},roughness:.55,metalness:0,alphaTest:.5,depthBias:2,depthBiasSlopeScale:1,surface:ou+`
	let t = textureSample( cpLetterTex, smpAnisoClamp, in.uv );
	let fine = mx_noise_float3( p * 400.0 );
	let wear = mx_fractal_noise_float3( p * 30.0, 3, 2.0, 0.5 );
	let alb = vec3f( 0.55, 0.22, 0.012 ) * ( 0.8 + 0.25 * fine ) * ( 1.0 - 0.3 * sat( wear * 1.5 ) );
	s.albedo = alb;
	s.alpha = t.a;
	s.roughness = 0.55;
	s.metalness = 0.0;
	s.normal = rot * ln;
	s.emissive = vec3f( 0.0 );
`+su(0,.5,6)})}function hu(){return new Hn({name:`cockpit glass`,modules:[ru,sl()],varyings:au,vertex:iu,receiveShadows:!1,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,surface:`
	let p = in.vs.vL;
	let ndv = abs( dot( in.N, in.V ) );
	let fres = 0.035+0.965*pow( 1.0 - ndv, 5.0 );
	let rot=cpRot(draw.model);
	let R=transpose(rot)*reflect(-in.V,in.N);
	let ghost=cabinDisplayReflection(p,R,0.08);
	let outside=cabinWindow(p+R*0.08,R);
	s.albedo = vec3f( 0.0 );
	// Clean anti-reflection glass: the panorama stays clear; reflections move with the eye.
	s.emissive = (ghost+shCelestial(rot*R,0.08)*outside*0.12)*fres + vec3f(0.0003,0.0005,0.0007);
`})}var gu={x0:-14.5,x1:14.5,z0:-9.2,z1:25},_u=2.4,vu=.4,yu=e=>e.toFixed(5),bu=`

const RING_N: i32 = ${_c.length};
var<private> RING: array<vec2f, ${_c.length}> = array<vec2f, ${_c.length}>( ${_c.map(e=>`vec2f( ${yu(e[0])}, ${yu(e[1])} )`).join(`, `)} );
// signed distance to the pressure-shell footprint (negative inside), including the concave aft shoulders
fn ringSd( p: vec2f ) -> f32 {
 var d = 1e9;
 var inside = false;
 for ( var i = 0; i < RING_N; i ++ ) {
  let a = RING[ i ]; let b = RING[ ( i + 1 ) % RING_N ];
  let e = b - a;
  let t = clamp( dot( p - a, e ) / dot( e, e ), 0.0, 1.0 );
  d = min( d, length( p - a - t * e ) );
  if ( ( a.y > p.y ) != ( b.y > p.y ) ) {
   if ( p.x < a.x + e.x * ( p.y - a.y ) / e.y ) { inside = !inside; }
  }
 }
 return select( d, -d, inside );
}

// Deck half width by z
fn deckW( z: f32 ) -> f32 {
 let t = (z - ${yu(V.z)}) / ${yu(V.cabinRadius)};
 return ${yu(V.cabinRadius)}*sqrt(max(0.0,1.0-t*t));
}
struct Pan { line: f32, id: vec2f, heavy: f32, rivet: f32 }
fn panelGrid( p: vec2f ) -> Pan {
	var o: Pan;
	let hump = ringSd( p );
	// rows along z: 1.9 m on the aft deck, 0.85 m over the observation bow; panels staggered by row
	let rowH = select( 1.9, 0.85, hump < 0.35 );
	let row = floor( p.y / rowH );
	let colW = select( 1.25, 0.8, hump < 0.35 );
	let off = hash21( vec2f( row, 3.0 ) ) * colW;
	let cx = ( p.x + off ) / colW;
	let dz = abs( fract( p.y / rowH + 0.5 ) - 0.5 ) * rowH;
	let dx = abs( fract( cx + 0.5 ) - 0.5 ) * colW;
	let w = 0.0055;
	let aa = 0.0035;
	let lz = 1.0 - smoothstep( w - aa, w + aa, dz );
	let lx = 1.0 - smoothstep( w - aa, w + aa, dx );
	o.line = max( lz, lx );
	o.id = vec2f( floor( cx + 0.5 ), row );
	// Circular armour courses and staggered radial joints follow the saucer's shallow dome.
	if(length(p-vec2f(0.0,${yu(V.z)}))<${yu(V.cabinRadius)}) {
	 let v=p-vec2f(0.0,${yu(V.z)});
	 let radius=length(v);
	 let ring=floor(radius/1.1);
	 let angle=atan2(v.y,v.x)+3.14159265;
	 let sectors=48.0;
	 let angular=angle/6.2831853*sectors+0.5*fract(ring*0.5);
	 let radialGap=abs(fract(radius/1.1+0.5)-0.5)*1.1;
	 let jointGap=abs(fract(angular+0.5)-0.5)*6.2831853*max(radius,0.2)/sectors;
	 o.line=1.0-smoothstep(0.0025,0.008,min(radialGap,jointGap));
	 o.id=vec2f(floor(angular),ring);
	}
	// the one transverse seam, a wider step, at z = 1.0, plus the outline of a hatch panel on the aft deck
	let hz = abs( p.y - 1.0 );
	var heavy = 1.0 - smoothstep( 0.012, 0.02, hz );
	let hx = abs( abs( p.x ) - 1.45 );
	let inHatch = step( 2.6, p.y ) * step( p.y, 5.4 );
	heavy = max( heavy, ( 1.0 - smoothstep( 0.008, 0.014, hx ) ) * inHatch * step( abs( p.x ), 1.6 ) );
	heavy = max( heavy, ( 1.0 - smoothstep( 0.008, 0.014, abs( p.y - 2.6 ) ) ) * step( abs( p.x ), 1.5 ) );
	heavy = max( heavy, ( 1.0 - smoothstep( 0.008, 0.014, abs( p.y - 5.4 ) ) ) * step( abs( p.x ), 1.5 ) );
	o.heavy = heavy * step( 0.0, hump );
	// rivets every 0.12 m along the lines
	let rv = length( vec2f( dx, dz ) - vec2f( 0.0 ) );
	let along = select( p.y, p.x, lz > 0.5 );
	let rp = abs( fract( along / 0.12 + 0.5 ) - 0.5 ) * 0.12;
	o.rivet = ( 1.0 - smoothstep( 0.003, 0.0055, length( vec2f( rp, min( dx, dz ) ) ) ) ) * 0.0 + ( 1.0 - smoothstep( 0.0022, 0.0042, length( vec2f( rp, select( dz, dx, lz > 0.5 ) ) ) ) );
	return o;
}
fn deckHeight( p: vec2f ) -> f32 {
	let g = panelGrid( p );
	let step_ = ( hash21( g.id + vec2f( 11.0, 5.0 ) ) - 0.5 ) * 0.0012;
	let fine = mx_noise_float2( p * 90.0 ) * 0.00018 + mx_noise_float2( p * 22.0 ) * 0.0004;
	return step_ - 0.0035 * g.line - 0.0065 * g.heavy + fine;
}
struct BakeOut { @location( 0 ) a: vec4f, @location( 1 ) n: vec4f }
@fragment fn fs( in: FSIn ) -> BakeOut {
	let p = vec2f( mix( ${yu(gu.x0)}, ${yu(gu.x1)}, in.uv.x ), mix( ${yu(gu.z0)}, ${yu(gu.z1)}, in.uv.y ) );
	let g = panelGrid( p );
	let n1 = mx_fractal_noise_float3( vec3f( p.x * 2.2, p.y * 0.35, 1.7 ), 4, 2.0, 0.5 );
	let n2 = mx_fractal_noise_float3( vec3f( p * 7.0, 4.1 ), 3, 2.0, 0.5 );
	let streak = mx_fractal_noise_float3( vec3f( p.x * 5.0, p.y * 0.18, 9.3 ), 3, 2.0, 0.55 );
	let fine = mx_noise_float2( p * 160.0 );
	let tone = hash21( g.id + vec2f( 2.0, 7.0 ) );
	var alb = vec3f( 0.28, 0.295, 0.30 ) * ( 0.95 + 0.1 * tone );
	// Copper maintenance bands and ceramic registration bars are baked into the same map.
 let band = step( 1.8, p.y ) * step( p.y, 4.9 ) * step( 0.09, abs( p.x ) ) * ( 1.0 - smoothstep( 0.12, 0.16, abs( abs( p.x ) - 1.35 ) ) );
 alb = mix( alb, vec3f( 0.58, 0.25, 0.095 ), band * 0.88 );
 let reg = step( 1.8, p.y ) * step( p.y, 3.0 ) * step( 0.3, abs( p.x ) ) * step( abs( p.x ), 0.6 ) * step( 0.4, fract( p.y * 6.0 ) );
 alb = mix( alb, vec3f( 0.6, 0.66, 0.64 ), reg );
 // panels a touch warmer or cooler
	alb *= mix( vec3f( 1.0 ), mix( vec3f( 1.03, 1.0, 0.95 ), vec3f( 0.96, 0.99, 1.04 ), step( 0.5, hash21( g.id.yx + 13.0 ) ) ), 0.6 * step( 0.7, tone ) );
	alb *= 1.0 - 0.1 * sat( n1 * 1.4 + 0.25 ) - 0.05 * sat( n2 * 1.6 );
	// soot and scorch: heavy aft, streaked along the flow, along the deck edges
	let aft = smoothstep( 17.0, 25.0, p.y );
	alb *= 1.0 - aft * ( 0.14 + 0.22 * sat( streak * 1.6 + 0.4 ) );
	let edge = deckW( p.y ) - abs( p.x );
	alb *= 1.0 - 0.08 * exp( - max( edge, 0.0 ) / 0.22 ) * sat( n2 * 1.5 + 0.55 );
	// grime in the seams, the heavy seam darker still
	alb = mix( alb, alb * vec3f( 0.28, 0.28, 0.3 ), g.line * 0.65 );
	alb = mix( alb, alb * vec3f( 0.2, 0.2, 0.22 ), g.heavy * 0.8 );
	alb = mix( alb, vec3f( 0.32, 0.32, 0.33 ), g.rivet * 0.55 * ( 1.0 - g.heavy ) );
	// scuffs: short pale and dark strokes
	let sc = mx_noise_float3( vec3f( p.x * 34.0, p.y * 3.4, 2.2 ) );
	let sc2 = mx_noise_float3( vec3f( p.x * 4.0, p.y * 40.0, 8.8 ) );
	let scuff = smoothstep( 0.44, 0.62, sc ) + smoothstep( 0.46, 0.66, sc2 );
	alb *= 1.0 + 0.1 * scuff * ( fine * 0.5 + 0.8 ) * ( 1.0 - 0.8 * aft );
	// Satin ceramic panels alternate with smoother service panels. Wear affects
	// roughness more than colour, so scuffs emerge as the viewing angle changes.
	var rough = 0.29 + 0.16 * tone + 0.07 * n1 + 0.025 * fine - 0.11 * scuff;
	rough = mix( rough, 0.9, g.line * 0.6 );
	rough = clamp( rough, 0.22, 0.85 );

	// slope of the height field
	let e = 0.012;
	let hx = ( deckHeight( p + vec2f( e, 0.0 ) ) - deckHeight( p - vec2f( e, 0.0 ) ) ) / ( 2.0 * e );
	let hz = ( deckHeight( p + vec2f( 0.0, e ) ) - deckHeight( p - vec2f( 0.0, e ) ) ) / ( 2.0 * e );
	// ambient occlusion: the canopy foot, the deck edges, the seams
	let sd = ringSd( p );
	var ao = 1.0 - 0.55 * exp( - max( sd, 0.0 ) / 0.3 ) * step( 0.0, sd );
	ao *= 1.0 - 0.25 * exp( - max( edge, 0.0 ) / 0.12 );
	ao *= 1.0 - 0.4 * g.line - 0.3 * g.heavy;
	ao *= 1.0 - 0.15 * aft * sat( streak + 0.5 );
	var o: BakeOut;
	o.a = vec4f( alb, rough );
	o.n = vec4f( clamp( 0.5 + hx * ${vu.toFixed(3)}, 0.0, 1.0 ), clamp( 0.5 + hz * ${vu.toFixed(3)}, 0.0, 1.0 ), clamp( ao, 0.0, 1.0 ), 1.0 );
	return o;
}
`,xu=`
fn lat( c: vec2i, per: i32 ) -> f32 {
	let w = vec2u( u32( ( ( c.x % per ) + per ) % per ), u32( ( ( c.y % per ) + per ) % per ) );
	return hashU( w.x * 7919u + 13u, w.y * 104729u + 7u );
}
fn pnoise( p: vec2f, per: i32 ) -> f32 {
	let q = p * f32( per );
	let i = vec2i( floor( q ) );
	let u = fract( q );
	let s = u * u * ( 3.0 - 2.0 * u );
	return mix( mix( lat( i, per ), lat( i + vec2i( 1, 0 ), per ), s.x ), mix( lat( i + vec2i( 0, 1 ), per ), lat( i + vec2i( 1, 1 ), per ), s.x ), s.y ) * 2.0 - 1.0;
}
fn pfbm( p: vec2f, base: i32 ) -> f32 {
	return pnoise( p, base ) * 0.5 + pnoise( p, base * 2 ) * 0.28 + pnoise( p, base * 4 ) * 0.14 + pnoise( p, base * 8 ) * 0.08;
}
// 2 x 2 smooth panels of 1.2 m per patch, a shallow groove between them
fn grooveD( uv: vec2f ) -> f32 {
	let f = fract( uv * 2.0 );
	return min( min( f.x, 1.0 - f.x ), min( f.y, 1.0 - f.y ) ) * ${yu(_u/2)};
}
fn tileHeight( uv: vec2f ) -> f32 {
	let d = grooveD( uv );
	let id = floor( uv * 2.0 );
	let crown = 0.0012 * smoothstep( 0.0, 0.25, d );
	return - 0.0035 * exp( - d * d / ( 0.011 * 0.011 ) ) + crown + pfbm( uv, 8 ) * 0.0004 + pnoise( uv, 96 ) * 0.00006;
}
struct BakeOut { @location( 0 ) a: vec4f, @location( 1 ) n: vec4f }
@fragment fn fs( in: FSIn ) -> BakeOut {
	let uv = in.uv;
	let d = grooveD( uv );
	let line = exp( - d * d / ( 0.013 * 0.013 ) );
	let n1 = pfbm( uv, 2 );
	let n2 = pfbm( uv + vec2f( 0.37, 0.11 ), 8 );
	let streak = pnoise( vec2f( uv.x, uv.y * 0.25 ), 8 );
	// matte dark ceramic: a little lighter than pure black, soft large-scale tone drift, faint soot streaks
	var alb = vec3f( 0.058, 0.058, 0.061 ) * ( 1.0 + 0.3 * n1 + 0.12 * n2 );
	alb += vec3f( 0.01 ) * sat( streak * 1.4 );
	alb = mix( alb, alb * 0.45, line );
	let sc = pnoise( vec2f( uv.x * 3.0, uv.y * 48.0 ), 3 );
	let sc2 = pnoise( vec2f( uv.x * 48.0, uv.y * 3.0 ), 3 );
	let scr = smoothstep( 0.78, 0.94, sc ) + smoothstep( 0.8, 0.95, sc2 );
	alb += vec3f( 0.02 ) * scr;
	var rough = 0.66 + 0.2 * n1 + 0.1 * n2 - 0.12 * line - 0.2 * scr;
	rough = clamp( rough, 0.38, 0.95 );
	let e = 1.0 / 1024.0;
	let hx = ( tileHeight( uv + vec2f( e, 0.0 ) ) - tileHeight( uv - vec2f( e, 0.0 ) ) ) / ( 2.0 * e * ${yu(_u)} );
	let hy = ( tileHeight( uv + vec2f( 0.0, e ) ) - tileHeight( uv - vec2f( 0.0, e ) ) ) / ( 2.0 * e * ${yu(_u)} );
	var o: BakeOut;
	o.a = vec4f( alb, rough );
	o.n = vec4f( clamp( 0.5 + hx * ${vu.toFixed(3)}, 0.0, 1.0 ), clamp( 0.5 + hy * ${vu.toFixed(3)}, 0.0, 1.0 ), 1.0 - 0.55 * line, 1.0 );
	return o;
}
`;function Su(e,t,n,r){let i=new N({label:e+` albedo`,width:t,height:n,format:`rgba8unorm-srgb`,usage:[`sample`,`render`],mips:!0,sampler:`anisoRepeat`}),a=new N({label:e+` normal`,width:t,height:n,format:`rgba8unorm`,usage:[`sample`,`render`],mips:!0,sampler:`anisoRepeat`});return new Gi({label:`ship bake `+e,code:r,colorFormats:[`rgba8unorm-srgb`,`rgba8unorm`]}).render({colorViews:[i,a],clear:[0,0,0,0]}),Si(i),Si(a),{alb:i,nrm:a}}function Cu(){let e=performance.now(),t=Su(`ship top`,2048,2048,bu),n=Su(`ship tile`,1024,1024,xu),r=(e,t)=>Math.round(e*t*4*4/3);return{topAlb:t.alb,topNrm:t.nrm,tileAlb:n.alb,tileNrm:n.nrm,bytes:2*r(2048,2048)+2*r(1024,1024),recordMs:performance.now()-e}}var wu;function Tu(){if(wu)return wu;let e=document.createElement(`canvas`);e.width=1024,e.height=1024;let t=e.getContext(`2d`),n=[`ASTERLINE  /  07`,`01  /  OBSERVATION`,`02  /  CREW COMMON`,`03  /  SYSTEMS`,`AFT  /  COMMON`,`SURVEY LAUNCH  /  A07`,`AFT DECK / ACCESS`,`04  /  ENGINEERING`,`GHZ-01  /  PROJECT ARCHIVE`,`KEEP CLEAR  /  AUTO DOOR`,`SERVICE  /  07-A`,`NO STEP  /  THERMAL SHIELD`,`02  /  QUIET HOURS`,`04  /  POWER DISTRIBUTION`,`RETURN TO BRIDGE`,`CAUTION  /  HOT EXHAUST`];t.textBaseline=`middle`,t.textAlign=`center`;for(let e=0;e<n.length;e++)t.fillStyle=e===0||e===5?`#d9dedb`:`#82adb7`,t.font=`500 37px monospace`,t.fillText(n[e],512,e*64+30),t.fillStyle=`#b96d38`,t.fillRect(30,e*64+28,62,4),t.fillRect(932,e*64+28,62,4);return wu=new N({label:`Asterline markings`,width:1024,height:1024,format:`rgba8unorm-srgb`,usage:[`sample`,`copyDst`,`render`],mips:!0,sampler:`anisoClamp`}),o.queue.copyExternalImageToTexture({source:e},{texture:wu.getGPU()},[1024,1024]),Si(wu),wu}function Eu(e){let t=[],n=[],r=[],i=(i,a,o,s,c)=>{let l=new m(...a);e&&l.sub(B);let u=new m(...o),d=new m(...s),f=new m().crossVectors(u,d),p=(e,t)=>l.clone().addScaledVector(u,e*c/2).addScaledVector(d,t*c/32),h=[p(-1,1),p(-1,-1),p(1,-1),p(1,1)],g=[[0,i/16],[0,(i+1)/16],[1,(i+1)/16],[1,i/16]];for(let e of[0,1,2,0,2,3])t.push(...h[e].toArray()),n.push(...f.toArray()),r.push(...g[e])};if(e){i(0,[0,1.6,-7],[1,0,0],[0,1,0],2.3),i(1,[0,-.944,-6.6],[1,0,0],[0,0,-1],2.3),i(2,[-1.4,1.43,10.1],[0,0,-1],[0,1,0],2.1),i(3,[1.4,1.43,10.1],[0,0,1],[0,1,0],2.1),i(4,[0,1.43,21],[-1,0,0],[0,1,0],1.9),i(7,[0,1.43,17.5],[-1,0,0],[0,1,0],1.3),i(6,[0,1.43,5.7],[-1,0,0],[0,1,0],1.6),i(8,[3.31,1.4,8],[0,0,1],[0,1,0],1.1),i(12,[-4.42,.95,10.1],[0,0,-1],[0,1,0],2.2),i(13,[2.5,.65,19.1],[0,0,1],[0,1,0],1.3),i(14,[0,-.954,15.2],[-1,0,0],[0,0,1],1.5);for(let e of[5.15,16.95,20.45])i(9,[0,-.944,e],[-1,0,0],[0,0,1],1.7)}else{i(0,[0,2.63,10.5],[1,0,0],[0,0,-1],1.6),i(5,[12.35,1.37,17.5],[0,0,-1],[-1,0,0],1.9),i(5,[-12.35,1.37,17.5],[0,0,1],[1,0,0],1.9);for(let e of[-12.35,12.35])i(15,[e,1.53,20.3],[1,0,0],[0,0,-1],1.5),i(10,[e,1.53,12],[0,0,-1],[1,0,0],1.4)}let a=new qr;return a.setAttribute(`position`,new P(new Float32Array(t),3)),a.setAttribute(`normal`,new P(new Float32Array(n),3)),a.setAttribute(`uv`,new P(new Float32Array(r),2)),a.userData.keepUV=!0,a}var Du=18.4,Ou=9.4,ku=5.5,Au=7.9,ju=.8,Mu=132712440018e9,Nu=299792458,Pu=9.80665,Fu=1e8;function Iu(e,t=Fu){let n=Mu*t/(Nu*Nu);return 2*Nu*Nu/(n*n*e*e*e)/Pu}var Lu=e=>e>0?Math.min(7,.12*(Math.exp(e/1.3)-1)):0,Ru=e=>e>0?1+.02*(Math.exp(e/1.1)-1):1,zu=e=>e>5.5?40/560*Du*(Math.exp((e-ku)/.6)-1):0;function Bu(e,t,n){return Du*n*(t<1e-4?e:(Math.exp(t*e)-1)/t)}function Vu(e){let t=Math.min(1,Math.max(0,(e-7.2)/ju));return(1-t)*(1-t)}function Hu(e,t,n,r){let i=e!==`outside`,a=i?t:0,o=i?Lu(a):0,s=i?Ru(a):1,c=i?zu(a):0,l=Iu(r);return{phase:e,tau:a,k:o,l0:s,slide:c,tailZ:Ou,noseZ:-9,stretchNose:s*Math.exp(o),noseAheadM:Bu(1,o,s),tideGPerM:i?l*Math.exp(2.1*o)*s:Iu(n),toSingularityS:Math.max(0,Au-a)}}var Uu={worlds:0,nav:1,flight:2,galaxy:3,clocks:4,mars:5,ghz:6,sci_spectrum:7,sci_eoir:8,sci_radio:9,sci_target:10},Wu=12,Gu=()=>Array.from({length:32},()=>new M),Ku=new ot(`CabinLightParams`,{pa:[`vec4f[32]`,Gu()],pb:[`vec4f[32]`,Gu()],col:[`vec4f[32]`,Gu()],nrm:[`vec4f[32]`,Gu()],bmin:[`vec4f[32]`,Gu()],bmax:[`vec4f[32]`,Gu()],toEye:[`mat4x4f`,new C],count:[`i32`,0],spec:[`i32`,8],gain:[`f32`,.35],pad:[`f32`,0]},{label:`cabinLights`}),qu=Ku.fields,Ju=null;function Yu(){if(!Ju){Ju=o.device.createBuffer({label:`cabin screen colours`,size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let e=new Uint32Array(Wu).fill(-0x9fb7d0);o.queue.writeBuffer(Ju,0,e)}return Ju}function Xu(e,t,n=o.getEncoder()){let r=Uu[e];r===void 0||t.mipLevelCount<2||n.copyTextureToBuffer({texture:t.getGPU(),mipLevel:t.mipLevelCount-1},{buffer:Yu(),offset:r*4},[1,1,1])}var Zu=new A({name:`cabinLights`,deps:[j,Mn],uniforms:Ku,uniformName:`cabinLights`,bindings:{cabinScreens:{uniformBuffer:()=>Yu(),wgslType:`array<vec4u, ${Wu/4}>`}},code:`
struct CabinLit { diffuse: vec3f, spec: vec3f }
fn cabinScreenColor( i: i32 ) -> vec3f {
	// the sRGB bytes as they are: a dark UI with bright lettering still throws a visible tint ( the linear average of a
	// mostly black screen is a few percent, which would leave the strength to the lettering's coverage alone )
	return unpack4x8unorm( cabinScreens[ i >> 2u ][ i & 3 ] ).rgb * 2.5;
}
// p, n, V in the eye frame ( metres ); rough perceptual roughness; f0 / f90 the specular reflectance.
// diffuse: irradiance-like ( multiply by albedo ); spec: radiance in the same units.
fn cabinLightsEval( p: vec3f, n: vec3f, V: vec3f, rough: f32, f0: vec3f, f90: f32 ) -> CabinLit {
	var o: CabinLit;
	o.diffuse = vec3f( 0.0 );
	o.spec = vec3f( 0.0 );
	let R = reflect( -V, n );
	let a = max( rough * rough, 0.0025 );
	let dotNV = max( dot( n, V ), 1e-3 );
	for ( var i = 0; i < cabinLights.count; i++ ) {
		// the light's box: its room cut down to its reach ( CPU side ), soft by 0.12 m. The room is the cheap stand-in for
		// shadows: no light through a bulkhead. Outside it nothing else is computed.
		let bmn = cabinLights.bmin[ i ];
		let e = max( bmn.xyz - p, p - cabinLights.bmax[ i ].xyz );
		let edge = max( e.x, max( e.y, e.z ) );
		if ( edge >= 0.12 ) { continue; }
		let A = cabinLights.pa[ i ];
		let B = cabinLights.pb[ i ];
		let ab = B.xyz - A.xyz;
		let ab2 = max( dot( ab, ab ), 1e-6 );
		let t = clamp( dot( p - A.xyz, ab ) / ab2, 0.0, 1.0 );
		let d = A.xyz + ab * t - p;
		let d2 = dot( d, d );
		if ( d2 >= A.w ) { continue; }
		let L = d * inverseSqrt( max( d2, 1e-6 ) );
		let dotNL = dot( n, L );
		if ( dotNL < -0.2 ) { continue; } // turned away ( past the wrap, and the highlight with it )
		let room = 1.0 - smoothstep( -0.12, 0.12, edge );
		let x = d2 / A.w;
		let win = sat( 1.0 - x * x );
		let nl = cabinLights.nrm[ i ];
		let c = cabinLights.col[ i ];
		var rgb = c.rgb * ( room * win * win );
		if ( c.w >= 0.0 ) { rgb *= cabinScreenColor( i32( c.w ) ); }
		let face = mix( 1.0, sat( dot( -L, nl.xyz ) * 0.85 + 0.15 ), nl.w );
		let E = rgb * face / ( d2 + B.w );
		// a little wrap: the strips are broad, so faces just past the terminator still catch some
		o.diffuse += E * max( dotNL * 0.85 + 0.15, 0.0 );
		if ( i < cabinLights.spec && rough < 0.75 ) {
			// rough faces show no highlight worth its cost. The point of the segment nearest the reflected ray
			let ap = A.xyz - p;
			let ar = dot( ab, R );
			let rt = clamp( ( dot( ap, R ) * ar - dot( ab, ap ) ) / max( ab2 - ar * ar, 1e-5 ), 0.0, 1.0 );
			let toL = ap + ab * rt;
			let dl2 = dot( toL, toL );
			let il = inverseSqrt( max( dl2, 1e-6 ) );
			let Ls = toL * il;
			let sNL = sat( dot( n, Ls ) );
			if ( sNL > 0.0 ) {
				// lobe widened by the emitter's size across ( sphere normalisation ) and along ( line normalisation )
				let aS = min( a + bmn.w * il * 0.5, 1.0 );
				let aL = min( a + sqrt( ab2 ) * il * 0.25, 1.0 );
				let energy = ( a / aS ) * ( a / aS ) * ( a / aL );
				let H = normalize( Ls + V );
				let Fs = F_Schlick( f0, f90, sat( dot( V, H ) ) );
				let brdf = Fs * V_GGX_SmithCorrelated( aS, sNL, dotNV ) * D_GGX( aS, sat( dot( n, H ) ) );
				let sface = mix( 1.0, sat( dot( -Ls, nl.xyz ) * 0.85 + 0.15 ), nl.w );
				o.spec += rgb * sface / ( dl2 + B.w ) * sNL * brdf * energy * PI;
			}
		}
	}
	return o;
}

fn hookLocalLights( s: Surface, P: vec3f, N: vec3f, V: vec3f, acc: ptr<function, LightAccum> ) {
#if !IS_WATER && !NO_LOCAL_LIGHTS
	if ( cabinLights.count == 0 ) { return; }
	let m = cabinLights.toEye;
	let r3 = mat3x3f( m[ 0 ].xyz, m[ 1 ].xyz, m[ 2 ].xyz );
	let pe = ( m * vec4f( P, 1.0 ) ).xyz;
	let ne = normalize( r3 * N );
	let ve = normalize( r3 * V );
	let diffuseColor = s.albedo * ( 1.0 - s.metalness );
	let specF0 = mix( vec3f( 0.04 ) * s.specularIntensity, s.albedo, s.metalness );
	let specF90 = mix( s.specularIntensity, 1.0, s.metalness );
	let cl = cabinLightsEval( pe, ne, ve, clamp( s.roughness, 0.03, 1.0 ), specF0, specF90 );
	( *acc ).directDiffuse += cl.diffuse * diffuseColor * cabinLights.gain;
	( *acc ).directSpecular += cl.spec * cabinLights.gain;
#endif
}
`});Cn.set(`localLights`,Zu);var Qu=()=>[B.x,B.y,B.z],$u=e=>e.map((e,t)=>e-Qu()[t]),ed=[.25,.65,1],td=[1,.66,.32];function nd(e,t,n=.05){for(let r in hs){let[i,a,o,s]=hs[r];if(e>=i-.001&&e<=o+.001&&t>=a-.001&&t<=s+.001)return rd(i-n,a-n,o+n,s+n)}return rd(-13,-9,13,24)}function rd(e,t,n,r){let i=Qu();return{min:[e-i[0],gs[0]-i[1],t-i[2]],max:[n-i[0],gs[1]-i[1],r-i[2]]}}function id(){let e=[],t=t=>(t.mid=t.a.map((e,n)=>(e+t.b[n])/2),t.half=Math.hypot(...t.a.map((e,n)=>e-t.b[n]))/2,t.tight={min:t.a.map((e,n)=>Math.max(t.box.min[n],Math.min(e,t.b[n])-t.range)),max:t.a.map((e,n)=>Math.min(t.box.max[n],Math.max(e,t.b[n])+t.range))},e.push(t),t);for(let e of qc){let n=(e.a[2]+e.b[2])/2,r=(e.a[0]+e.b[0])/2,i=e.glow?1/.35:1/.22,a=!e.glow&&!e.wall;t({kind:e.glow?`glow`:e.wall?`wall`:`ceiling`,a:$u(e.a),b:$u(e.b),col:e.col,k:e.k*.8*i,soft:i,range:e.glow?4:7,n:a?[0,-1,0]:[0,1,0],oneSided:+!!a,size:.05,box:nd(r,n)})}let n=Gc().filter(e=>(e.pts[0].z+e.pts[1].z)/2+B.z<hs.bridge[3]-.2).sort((e,t)=>(e.index+16)%32-(t.index+16)%32);for(let e=0;e<n.length;e+=2){let r=n[e],i=n[Math.min(e+1,n.length-1)],a=r.pts[0].clone().add(new m(0,-.15,0)),o=i.pts[1].clone().add(new m(0,-.15,0)),s=new m(V.x-B.x-(a.x+o.x)/2,0,V.z-B.z-(a.z+o.z)/2).normalize().setY(.4).normalize();t({kind:`sill`,a:a.toArray(),b:o.toArray(),col:ed,k:.7,soft:.6,range:5,n:s.toArray(),oneSided:1,size:.02,box:nd(0,0)})}Ns.forEach((e,n)=>{for(let r of[-1,1]){let i=(t,n,r)=>e.axis===`z`?[e.x+t,n,e.z+r]:[e.x+r,n,e.z+t],a=e.axis===`z`?[-r,0,0]:[0,0,-r],o=2.2,s=e.width/2+.35,c=e.axis===`z`?rd(e.x-s,e.z-o,e.x+s,e.z+o):rd(e.x-o,e.z-s,e.x+o,e.z+s);t({kind:`door`,door:n,a:$u(i(r*(e.width/2+.02),-.6,-.085)),b:$u(i(r*(e.width/2+.02),1.1,-.085)),col:td,k:.3,soft:.25,range:3.5,n:a,oneSided:1,size:.01,box:c})}});for(let e of ys){let n=(e.a[0]+e.b[0])/2,r=(e.a[2]+e.b[2])/2;t({kind:e.led?`led`:`practical`,a:$u(e.a),b:$u(e.b),col:e.col,k:e.k,soft:e.soft,range:e.range,n:e.n,oneSided:1,size:.01,box:nd(n,r)})}{let e=ws(),n=e.sci_spectrum,r=e.sci_radio,i=e=>e.center.clone().addScaledVector(e.up,e.h/2+.015).addScaledVector(e.normal,.02),a=i(n),o=i(r),s=a.clone().add(o).multiplyScalar(.5).clone().add(B),c=e.sci_eoir.normal.clone().setY(0).normalize().setY(-1.4).normalize();t({kind:`practical`,a:a.toArray(),b:o.toArray(),col:[1,.78,.52],k:.3,soft:.05,range:1.9,n:c.toArray(),oneSided:1,size:.01,box:nd(s.x,s.z)})}let r=fs();for(let[e,t]of Object.entries(r))e!==`mars`&&(t.center.y-=Ko);r.ghz=ds(B),Object.assign(r,ws());for(let[e,n]of Object.entries(r)){let r=n.w*.35,i=n.center.clone().addScaledVector(n.right,-r).addScaledVector(n.normal,.02),a=n.center.clone().addScaledVector(n.right,r).addScaledVector(n.normal,.02),o=n.w*n.h,s=n.center.clone().add(B),c=e.startsWith(`sci_`);t({kind:`screen`,screen:Uu[e],a:i.toArray(),b:a.toArray(),col:[1,1,1],k:o*(e===`ghz`?4:c?12:40),soft:n.h*n.h*.25+.01,range:e===`ghz`?3.5:c?2.2:2.6,n:n.normal.toArray(),oneSided:1,size:n.h/2,box:e===`ghz`||c?nd(s.x,s.z):nd(0,0)})}return e}var ad=new C,od=new C,sd=new m,cd=new m,ld=new m,ud=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},dd=class{constructor({max:e=32,phone:t=!1}={}){this.lights=id(),this.max=Math.min(32,e),this.enabled=!0,this.only=null,this.boost=1,this.active=0,this.time=0,qu.spec.value=t?0:8,this._list=[]}update(e,{ship:t,camera:n,on:r=!0,doors:i=null,ledsOn:a=!1}){if(this.time+=e,!r||!this.enabled||!t){qu.count.value=0,this.active=0;return}let o=t.group;o.updateWorldMatrix(!0,!1),ad.copy(o.matrixWorld).invert();let s=tr();od.makeTranslation(s.x,s.y,s.z),qu.toEye.value.multiplyMatrices(ad,od),n.updateMatrixWorld(),sd.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ad);let c=n.matrixWorld.elements;cd.set(-c[8],-c[9],-c[10]).transformDirection(ad);let l=Math.tan((n.fov||80)*Math.PI/360),u=Math.atan(l*Math.hypot(1,n.aspect||1)),d=this._list;d.length=0;for(let e of this.lights){if(this.only&&!this.only.includes(e.kind))continue;ld.set(e.mid[0]-sd.x,e.mid[1]-sd.y,e.mid[2]-sd.z);let t=ld.length(),n=e.range+e.half;if(t>n&&Math.acos(Math.min(1,Math.max(-1,ld.dot(cd)/t)))-Math.asin(Math.min(1,n/t))>u)continue;let r=e.box,i=sd.x>r.min[0]&&sd.x<r.max[0]&&sd.z>r.min[2]&&sd.z<r.max[2];e.score=e.k*Math.max(.05,e.screen===void 0?1:.3)*(i?1:.35)/(Math.max(0,t-e.half)**2+1),d.push(e)}d.sort((e,t)=>t.score-e.score);let f=Math.min(this.max,d.length),p=d.length>f?d[f].score:0,m=qu.pa.value,h=qu.pb.value,g=qu.col.value,_=qu.nrm.value,v=qu.bmin.value,y=qu.bmax.value;for(let e=0;e<f;e++){let t=d[e],n=p>0?ud(t.score,p,p*1.6):1,r=t.k*n*this.boost;t.kind===`door`&&i&&(r*=.55+.45*(i.open[t.door]||0)),t.kind===`led`&&(r*=a?.6+.4*Math.sin(this.time*7.3)*Math.sin(this.time*3.1+1.3):.25),m[e].set(t.a[0],t.a[1],t.a[2],t.range*t.range),h[e].set(t.b[0],t.b[1],t.b[2],t.soft),g[e].set(t.col[0]*r,t.col[1]*r,t.col[2]*r,this.noTint?-1:t.screen??-1),_[e].set(t.n[0],t.n[1],t.n[2],t.oneSided),v[e].set(t.tight.min[0],t.tight.min[1],t.tight.min[2],t.size),y[e].set(t.tight.max[0],t.tight.max[1],t.tight.max[2],0)}qu.count.value=f,this.active=f}},fd=new A({name:`shipHelpers`,deps:[j],code:`
fn shRot( m: mat4x4f ) -> mat3x3f {
	return mat3x3f( normalize( m[ 0 ].xyz ), normalize( m[ 1 ].xyz ), normalize( m[ 2 ].xyz ) );
}
// plane coordinates of p on the face whose dominant normal axis is dropped (branch free: derivatives stay valid)
fn shPlane( p: vec3f, n: vec3f ) -> vec2f {
	let a = abs( n );
	let useY = a.y >= a.x && a.y >= a.z;
	let useX = a.x >= a.z;
	return select( select( p.xy, p.zy, useX ), p.xz, useY );
}
fn shLine( d: f32, width: f32, aa: f32 ) -> f32 { return 1.0 - smoothstep( width - aa, width + aa, d ); }
// x: 1 on a grid line, yz: the cell id
fn shGrid( p: vec2f, cell: vec2f, width: f32 ) -> vec3f {
	let q = p / cell;
	let d = abs( fract( q + 0.5 ) - 0.5 ) * cell;
	let aa = max( fwidth( p.x ), fwidth( p.y ) ) * 0.7 + 1e-5;
	return vec3f( max( shLine( d.x, width, aa ), shLine( d.y, width, aa ) ), floor( q + 0.5 ) );
}
// distance to the nearest multiple of s
fn shDist( x: f32, s: f32 ) -> f32 { return ( 0.5 - abs( fract( x / s ) - 0.5 ) ) * s; }
// seam groove height of a panel grid on the face of normal n: 0 on the panel, -1 at a seam
fn shSeamH( p: vec3f, n: vec3f, cell: vec2f ) -> f32 {
	let q = shPlane( p, n ) / cell;
	let d = abs( fract( q + 0.5 ) - 0.5 ) * cell;
	let m = min( d.x, d.y );
	return - exp( - m * m / ( 0.014 * 0.014 ) );
}
// ---- tidal spaghettification ( math mirrored in src/flight/tide.js ). u runs from the held tail ( u 0, z = tailZ ) to the
// nose ( u 1, z = noseZ ); axial position s( u ) = L0 l0 ( e^( k u ) - 1 ) / k from the tail, plus the slide toward the nose;
// the cross-section about the centreline scales by max( lam^-0.75, 0.012 ). The normal is pushed through the inverse
// transpose of that map ( transverse / cs, axial / lam ) and renormalised.
struct TideOut { p: vec3f, n: vec3f, d: f32 }
fn tideMap( p: vec3f, n: vec3f, k: f32, l0: f32, slide: f32, tailZ: f32, noseZ: f32 ) -> TideOut {
	let L0 = tailZ - noseZ;
	let u = ( tailZ - p.z ) / L0;
	let lam = l0 * exp( k * u );
	let cs = max( pow( lam, -0.75 ), 0.012 );
	let s = L0 * l0 * select( ( exp( k * u ) - 1.0 ) / k, u, k < 1e-4 );
	var o: TideOut;
	o.p = vec3f( p.x * cs, p.y * cs, tailZ - s - slide );
	o.n = normalize( vec3f( n.x / cs, n.y / cs, n.z / lam ) );
	o.d = s + slide;
	return o;
}
// far-from-the-tail parts dim and redden; dn = distance from the tail in hull lengths. dn = 0 returns c unchanged.
fn tideShade( c: vec3f, dn: f32 ) -> vec3f {
	let f = exp( - max( 0.0, dn - 0.46 ) / 1.16 );
	let red = 1.0 - exp( - max( 0.0, dn - 1.0 ) / 1.25 );
	let lum = dot( c, vec3f( 0.3, 0.59, 0.11 ) );
	return f * mix( c, vec3f( 1.0, 0.1, 0.04 ) * lum * 1.1, red );
}
// a cool rim from the disk side, so the dark hull always separates from the black sky: n, v world, key = sat( sun luma / 3 )
fn shRim( n: vec3f, v: vec3f, sunDir: vec3f, key: f32 ) -> vec3f {
	let r = pow( 1.0 - sat( dot( n, v ) ), 2.6 );
	let side = 0.55 + 0.45 * sat( dot( n, sunDir ) + 0.35 );
	return vec3f( 0.38, 0.55, 1.0 ) * r * side * ( 0.035 + 0.05 * key );
}
// box mask: 1 inside a box of half extent h at c (ship metres), soft by 0.02
fn shBox( p: vec3f, c: vec3f, h: vec3f ) -> f32 {
	let d = abs( p - c ) - h;
	return 1.0 - smoothstep( -0.01, 0.02, max( d.x, max( d.y, d.z ) ) );
}
`}),pd=`o.vL = v.position; o.vLN = v.normal;`,md={vL:`vec3f`,vLN:`vec3f`},hd=`
	o.vTide = 0.0;
	if ( mat.tideA.x > 0.0 || mat.tideA.y != 1.0 || mat.tideA.z != 0.0 || mat.tideB.y > 0.0 || mat.tideB.z != 1.0 || mat.tideB.w != 0.0 ) {
		let cur = tideMap( v.position, v.normal, mat.tideA.x, mat.tideA.y, mat.tideA.z, mat.tideA.w, mat.tideB.x );
		let prv = tideMap( v.position, v.normal, mat.tideB.y, mat.tideB.z, mat.tideB.w, mat.tideA.w, mat.tideB.x );
		v.useWorld = true;
		v.worldPos = ( v.model * vec4f( cur.p, 1.0 ) ).xyz + v.worldOffset;
		v.worldNormal = cofactor3( v.model ) * cur.n;
		v.prevWorldPos = ( v.prevModel * vec4f( prv.p, 1.0 ) ).xyz + v.worldOffset;
		o.vTide = cur.d / ( mat.tideA.w - mat.tideB.x );
	}
`,gd=`r.color = vec4f( tideShade( r.color.rgb, in.vs.vTide ), r.color.a );`,_d=new Set,vd={k:0,l0:1,slide:0,tailZ:bc,noseZ:gc[0].z};function yd(e){let t=new Hn({...e,modules:[...new Set([fd,...e.modules||[]])],varyings:{...e.varyings,vTide:`f32`},vertex:(e.vertex||``)+hd,output:gd,uniforms:{...e.uniforms,tideA:[`vec4f`,[0,1,0,bc]],tideB:[`vec4f`,[gc[0].z,0,1,0]]}});return _d.add(t),t}function bd(e){let t=new Hn({...e,output:`r.color = r.color * ( 1.0 - smoothstep( 0.0, 0.6, mat.tideA.x + 0.5 * ( mat.tideA.y - 1.0 ) ) );`,uniforms:{...e.uniforms,tideA:[`vec4f`,[0,1,0,bc]],tideB:[`vec4f`,[gc[0].z,0,1,0]]}});return _d.add(t),t}function xd(e){let t=e===void 0;e??={};let n=(bc-gc[0].z)/(Ou- -9),r={k:e.k??0,l0:e.l0??1,slide:(e.slide??0)*n,tailZ:bc,noseZ:gc[0].z},i=t?r:vd;for(let e of _d)e.set(`tideA`,[r.k,r.l0,r.slide,r.tailZ]),e.set(`tideB`,[r.noseZ,i.k,i.l0,i.slide]);vd=r}var Sd=(e,t,n)=>new Kt().setRGB(e,t,n),Cd=new ot(`ShipSpaceLight`,{disk:[`f32`,1]});function wd(e){Cd.fields.disk.value=+!!e}function Td(e,t=!1){return yd({name:`ship hull`,modules:[fd],varyings:md,vertex:pd,roughness:.6,metalness:0,defines:{CLEARCOAT:1},textures:{topAlb:e.topAlb,topNrm:e.topNrm},surface:`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let uvT = vec2f( ( p.x - ${gu.x0.toFixed(4)} ) / ${(gu.x1-gu.x0).toFixed(4)}, ( p.z - ${gu.z0.toFixed(4)} ) / ${(gu.z1-gu.z0).toFixed(4)} );
	let ta = textureSample( topAlb, smpAnisoClamp, uvT );
	let tn = textureSample( topNrm, smpAnisoClamp, uvT );
	let up = smoothstep( 0.45, 0.7, ln.y );
	// fallback for steep faces
	let q = shPlane( p, ln );
	let panels = shGrid( q, vec2f( 1.9, 1.35 ), 0.007 );
	let grime = mx_fractal_noise_float3( p * vec3f( 0.8, 1.6, 0.22 ), 3, 2.0, 0.5 );
	var alb2 = vec3f( 0.26, 0.275, 0.285 ) * ( 1.0 - 0.07 * sat( grime * 1.4 + 0.25 ) );
	alb2 = mix( alb2, alb2 * vec3f( 0.25, 0.25, 0.27 ), panels.x * 0.6 );
	let g = ( tn.xy - 0.5 ) / ${vu.toFixed(3)};
	// Baked centimetre-scale wear plus filtered sub-millimetre ceramic grain.
	let footprint=max(length(dpdx(p)),length(dpdy(p)));
	let microVisible=1.0-smoothstep(0.001,0.008,footprint);
	let micro=vec3f(mx_noise_float3(p*210.0),mx_noise_float3(p*210.0+9.0),mx_noise_float3(p*210.0+21.0))*microVisible;
	let nc = normalize( ln - vec3f( g.x, 0.0, g.y ) * up + (micro-ln*dot(micro,ln))*0.018 );
	s.normal = shRot( draw.model ) * nc;
	s.albedo = mix( alb2, ta.rgb, up ) * ${t?`vec3f(1.12,1.10,1.06)`:`vec3f(1.0)`};
	s.roughness = clamp(mix( 0.38, ta.a, up )+micro.x*0.035,0.2,0.9);
	s.metalness = 0.32;
	s.clearcoat = 0.32;
	s.clearcoatRoughness = 0.14;
	s.clearcoatNormal = s.normal;
	s.ao = mix( 1.0 - 0.3 * panels.x, tn.z, up );
	// Minimal residual bounce; directional environment lighting supplies the shape.
	s.emissive = s.albedo * 0.025 * s.ao;
`})}function Ed(e){return yd({name:`ship tiles`,modules:[fd],varyings:md,vertex:pd,roughness:.7,metalness:0,textures:{tileAlb:e.tileAlb,tileNrm:e.tileNrm},surface:`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let a = abs( ln );
	let useY = a.y >= a.x && a.y >= a.z;
	let useX = a.x >= a.z;
	let q = shPlane( p, ln ) / ${_u.toFixed(2)};
	let ta = textureSample( tileAlb, smpAnisoRepeat, q );
	let tn = textureSample( tileNrm, smpAnisoRepeat, q );
	let eu = select( select( vec3f( 1.0, 0.0, 0.0 ), vec3f( 0.0, 0.0, 1.0 ), useX ), vec3f( 1.0, 0.0, 0.0 ), useY );
	let ev = select( select( vec3f( 0.0, 1.0, 0.0 ), vec3f( 0.0, 1.0, 0.0 ), useX ), vec3f( 0.0, 0.0, 1.0 ), useY );
	let g = ( tn.xy - 0.5 ) / ${vu.toFixed(3)};
	let nc = normalize( ln - ( eu * g.x + ev * g.y ) );
	s.normal = shRot( draw.model ) * nc;
	// the 2.4 m patch repeats, so every 1.2 m panel gets its own tone and gloss from its world position, plus a slow drift
	let salt = dot( a, vec3f( 7.0, 13.0, 29.0 ) );
	let pid = floor( q * 2.0 );
	let h1 = hash21( pid + vec2f( salt, salt * 0.37 ) );
	let h2 = hash21( pid.yx * 1.31 + vec2f( salt * 0.61, 4.0 ) );
	let drift = mx_fractal_noise_float3( p * 0.42, 3, 2.0, 0.5 );
	s.albedo = ta.rgb * ( 0.8 + 0.4 * h1 ) * ( 1.0 + 0.3 * drift );
	s.roughness = clamp( ta.a + ( h2 - 0.5 ) * 0.28 + 0.1 * drift, 0.3, 0.95 );
	s.metalness = 0.0;
	s.ao = tn.z;
	s.specularIntensity = 0.7;
	let key = sat( dot( frame.sunColor, vec3f( 0.3, 0.59, 0.11 ) ) / 3.0 );
	s.emissive = shRim( in.N, in.V, frame.sunDir, key );
`})}function Dd(){return yd({name:`ship carbon`,modules:[fd],varyings:md,vertex:pd,roughness:.5,metalness:0,surface:`
	let p = in.vs.vL;
	let n = mx_fractal_noise_float3( p * 9.0, 2, 2.0, 0.5 );
	let big = mx_fractal_noise_float3( p * 0.6, 2, 2.0, 0.5 );
	s.albedo = vec3f( 0.038, 0.043, 0.05 ) * ( 0.9 + 0.14 * sat( n + 0.5 ) ) * ( 1.0 + 0.2 * big );
	s.roughness = 0.38 + 0.1 * n;
	s.metalness = 0.35;
	s.emissive = s.albedo * 0.015;
`})}function Od(){return yd({name:`ship wing edge`,modules:[fd],varyings:md,vertex:pd,roughness:.5,metalness:0,surface:`
	let p = in.vs.vL;
	let n = mx_fractal_noise_float3( p * 14.0, 2, 2.0, 0.5 );
	s.albedo = vec3f( 0.58, 0.23, 0.085 ) * ( 0.94 + 0.08 * n );
	s.roughness = 0.28 + 0.045 * n;
	s.metalness = 0.88;
	s.emissive = s.albedo * 0.012;
`})}var kd=e=>e.toFixed(4),Ad=`
 let index=u32(v.color.r+0.5);
 let widths=array<f32,5>(${Ns.map(e=>(e.width/2+.06).toFixed(4)).join(`,`)});
 let amount=select(mat.doorOpenA[min(index,3u)],mat.doorOpenB.x,index==4u);
 let offset=v.color.g*amount*widths[index];
 v.position.x+=select(offset,0.0,v.color.b>0.5);
 v.position.z+=select(0.0,offset,v.color.b>0.5);
`,jd=()=>Md(`door`);function Md(e){let t=e===`quilt`,n=e===`seat`,r=e===`door`,i=!(t||n||r),a=i?[`metal_panel`,`deck`]:r?[`metal_panel`]:[`soft`],o=Object.assign({},...a.map(Zl)),s=n?`in.color.r`:t?`8.0`:r?`3.0`:`select( select( 0.0, 1.0, baseNormal.y < -0.7 ), 2.0, in.color.r > 1.5 )`,c=i?`
	let isFloor = baseNormal.y > 0.7 && p.y < -1.55;
	var sf: Surf;
	var kindId = 0;
	if ( isFloor ) { sf = surf_deck( c ); kindId = 1; } else { sf = surf_metal_panel( c ); }`:`
	let sf = surf_${a[0]}( c );
	let kindId = ${jl.indexOf(a[0])};`;return new Hn({name:`ship cabin `+e,modules:[fd,sl(),Zu,Hl,...a.map(Kl)],varyings:md,vertex:r?Ad+pd:pd,lit:!1,receiveShadows:!1,vertexColors:!0,uniforms:r?{doorOpenA:[`vec4f`,[0,0,0,0]],doorOpenB:[`vec4f`,[0,0,0,0]]}:{},textures:o,surface:`
	let p = in.vs.vL;
	let baseNormal = normalize( in.vs.vLN );
	let c = sxCtx( p, baseNormal, ${s} );
	${c}
	let n = sxNormal( c, sf );
	let metal = sat( sf.metal );
	let rough = clamp( sf.rough, 0.04, 1.0 );
	let f0 = mix( vec3f( 0.04 ), sf.albedo, metal );
	let ao = sat( sf.ao );
	var acc = vec3f( 0.0 );
	var spec = vec3f( 0.0 );
	let V = transpose( shRot( draw.model ) ) * in.V;
	{
		let cl = cabinLightsEval( p, n, V, rough, f0, 1.0 );
		acc += cl.diffuse;
		spec += cl.spec;
	}
	spec *= ( 1.0 - 0.8 * max( - baseNormal.y, 0.0 ) ) * mix( 1.0, ao, 0.7 ); // satin crown, polished deck; cavities hold no highlight
	let fill = vec3f( 0.12, 0.15, 0.19 ) + vec3f( 0.025, 0.04, 0.06 ) * ( 0.5 + 0.5 * n.y );
	var alb = sf.albedo * ${Ml.cabin.toFixed(4)} * ( 1.0 - metal ) * ao;
	// Analytic contact occlusion grounds furniture on the continuous floor without new shadow passes.
	let ground = step( p.y, -1.62 ) * max( n.y, 0.0 );
	var contact = 1.0;
	${[[-3.85,10,.42,2.4],[3.8,9.6,.42,2.5],[-3.1,19.2,.55,.9],[3.1,19.2,.55,.9],[-3.4,22.3,.5,.7],[3.4,22.3,.5,.7],[0,-3.15,.5,.5]].map(([e,t,n,r])=>`{
		let distance = length( max( abs( p.xz - vec2f( ${kd(e)}, ${kd(t-B.z)} ) ) - vec2f( ${kd(n)}, ${kd(r)} ), vec2f( 0.0 ) ) );
		contact *= 1.0 - ground * 0.42 * exp( - distance / 0.18 );
	}`).join(`
	`)}
	alb *= contact;
	let rot = shRot( draw.model );
	let L = transpose( rot ) * frame.sunDir;
	let windowLight = cabinWindow( p, L );
	let direct = frame.sunColor * windowLight * ( 0.035 + 0.32 * max( dot( n, L ), 0.0 ) );
	let R = reflect( - V, n );
	let fresnel = f0 + ( 1.0 - f0 ) * pow( 1.0 - max( dot( n, V ), 0.0 ), 5.0 );
	let outside = cabinWindow( p, R );
	let reflection = ( shCelestial( rot * R, rough ) * outside + cabinDisplayReflection( p, R, rough ) ) * fresnel * ${n?`0.08`:t?`0.06`:`0.7`} * contact * mix( 1.0, ao, 0.7 );
	// metals reflect the lit cabin round them: the fill as an ambient specular, by the same path gain as the diffuse, so bare metal
	// is not black between the lamps' highlights ( dielectrics keep today's balance: the term scales with metalness )
	let ambientSpec = fill * fresnel * metal * ${Ml.cabin.toFixed(4)} * ( 1.0 - 0.4 * rough ) * ao * contact;
	s.albedo = vec3f( 0.0 );
	// The opening lifts manual exposure for the galaxy. Keep practical cabin lighting dark-adapted.
	s.emissive = ( alb * ( fill + acc + direct ) + ambientSpec + spec * ${n?`0.2`:t?`0.15`:`1.0`} + reflection ) * 0.35 / max( 1.0, frame.exposure * frame.exposure );
	${Vl?`{ let dbg = sxDebug( ${Vl}, c, sf, n, kindId ); if ( dbg.x >= 0.0 ) { s.emissive = dbg * 0.35 / max( 1.0, frame.exposure * frame.exposure ); } }`:``}
`})}function Nd(){return new Hn({name:`ship cabin lights`,modules:[fd],varyings:md,vertex:pd,lit:!1,receiveShadows:!1,surface:`
	s.albedo = vec3f( 0.0 );
	s.emissive = select( vec3f( 0.25, 0.65, 1.0 ), vec3f( 1.0, 0.66, 0.32 ), in.vs.vL.z > 3.0 ) * 1.8 / max(1.0, frame.exposure);
`})}function Pd(e,t=!1){return(t?e=>new Hn(e):yd)({name:`Asterline markings`,lit:!1,receiveShadows:!1,alphaTest:.2,textures:{lettering:e},surface:`let t = textureSample( lettering, smpAnisoClamp, in.uv ); s.alpha = t.a; s.albedo = vec3f( 0.0 ); s.emissive = t.rgb * ${t?`0.5`:`0.2`};`})}function Fd(){return yd({name:`ship glass`,modules:[fd],varyings:md,vertex:pd,roughness:.04,metalness:.5,defines:{CLEARCOAT:1},surface:`
	s.albedo = vec3f( 0.006, 0.012, 0.018 );
	s.metalness = 0.08;
	s.roughness = 0.04;
	s.clearcoat = 1.0;
	s.clearcoatRoughness = 0.03;
	let fr = pow( 1.0 - sat( dot( in.N, in.V ) ), 3.0 );
	let p = in.vs.vL;
	let strip = exp(-pow((p.y - 1.52) / 0.025, 2.0)) + 0.5 * exp(-pow((p.y - 0.04) / 0.035, 2.0));
	let glow = exp(-pow((p.y - 1.6) / 0.35, 2.0));
	let ribs = smoothstep(0.03,0.07,abs(fract((p.x+p.z)*1.8)-0.5));
	// A shallow parallax view of the lit observation deck behind the coated pane.
    let into=-(transpose(shRot(draw.model))*in.V);
    let depth=clamp((-0.95-p.y)/min(into.y,-0.08),0.0,4.0);
    let deck=p+into*depth;
    let grid=shGrid(deck.xz,vec2f(0.9,0.9),0.015).x;
    let floorLight=vec3f(0.012,0.037,0.052)*(0.55+0.45*abs(into.y))*(1.0-grid*0.18);
    let interior=vec3f(0.10,0.27,0.35)*strip*ribs+floorLight+vec3f(0.018,0.025,0.03)*glow;
    s.emissive=interior*(1.0-fr);
`})}function Id(){return yd({name:`ship metal`,modules:[fd],varyings:md,vertex:pd,roughness:.4,metalness:1,surface:`
	let p = in.vs.vL;
	let brush = mx_noise_float3( p * vec3f( 30.0, 30.0, 4.0 ) );
	s.albedo = vec3f( 0.26, 0.27, 0.29 ) * ( 0.9 + 0.1 * brush );
	s.metalness = 0.95;
	s.roughness = 0.38 + 0.08 * brush;
`})}function Ld(){return yd({name:`ship nozzle`,modules:[fd],varyings:md,vertex:pd,roughness:.35,metalness:1,uniforms:{heat:[`f32`,0]},surface:`
	let p = in.vs.vL;
	let t = sat( ( p.z - ${yc.toFixed(4)} ) / ${3 .toFixed(4)} );
	let n = mx_fractal_noise_float3( p * 5.0, 2, 2.0, 0.5 );
	let temper = mix( vec3f( 0.11, 0.115, 0.125 ), vec3f( 0.23, 0.15, 0.09 ), smoothstep( 0.6, 1.0, t ) );
	s.albedo = mix(temper, vec3f(0.12,0.18,0.30), exp(-pow((t-0.72)/0.13,2.0))) * ( 0.92 + 0.12 * n );
	s.metalness = 0.92;
	s.roughness = 0.38 + 0.08 * n + 0.1 * t;
	// thin hot rim right at the throat
	let rim = exp( - ( p.z - ${(xc[0].exitZ-.03).toFixed(4)} ) * ( p.z - ${(xc[0].exitZ-.03).toFixed(4)} ) / 0.008 );
	s.emissive = vec3f( 1.0, 0.45, 0.16 ) * ( 0.25 + 0.75 * mat.heat ) * 0.5 * rim * ( 0.7 + 0.5 * n );
`})}function Rd(e,t){return yd({name:e,color:Sd(.02,.02,.02),roughness:.2,emissive:t})}function zd(e,t,{falloff:n=1.6,sharp:r=1.4,floor:i=.3,diamonds:a=0,power:o=4,temp:s=9e3}={}){return bd({name:e,modules:[t.module],varyings:md,vertex:pd,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{temp:[`f32`,s],power:[`f32`,o],len:[`f32`,8],seed:[`f32`,0],flick:[`f32`,1]},surface:`
	let p = in.vs.vL;
	let t = clamp( p.z, 0.0, 1.0 );
	let facing = sat( dot( normalize( in.N ), normalize( in.V ) ) );
	let axial = pow( 1.0 - t, ${n.toFixed(3)} ) * smoothstep( 0.0, 0.03, t + 0.03 );
	let edge = ${i.toFixed(3)} + ( 1.0 - ${i.toFixed(3)} ) * pow( facing, ${r.toFixed(3)} );
	let dia = 1.0 + ${a.toFixed(3)} * 0.45 * pow( 0.5 + 0.5 * cos( p.z * mat.len * 6.0 ), 3.0 ) * ( 1.0 - t );
	let fl = 1.0 + 0.22 * mx_noise_float3( vec3f( p.xy * 2.6, p.z * mat.len * 0.9 - frame.time * 32.0 + mat.seed ) );
	s.albedo = vec3f( 0.0 );
	s.emissive = blackbodyColor( mat.temp ) * mat.power * mat.flick * axial * edge * dia * fl;
`})}function Bd(e,{ef:t=7,sharp:n=1.2,power:r=.1,diamonds:i=0}={}){return bd({name:e,varyings:md,vertex:pd,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{power:[`f32`,r],len:[`f32`,30],seed:[`f32`,0],flick:[`f32`,1]},surface:`
	let p = in.vs.vL;
	let t = clamp( p.z, 0.0, 1.0 );
	let zm = t * mat.len; // metres past the nozzle
	let facing = abs( dot( normalize( in.N ), normalize( in.V ) ) );
	let edge = pow( smoothstep( 0.0, 0.85, facing ), ${n.toFixed(3)} );
	let axial = exp( - zm / ${t.toFixed(3)} ) * smoothstep( 0.0, 0.03, t ) * ( 1.0 - smoothstep( 0.7, 1.0, t ) );
	let ang = atan2( p.y, p.x );
	let n1 = mx_fractal_noise_float3( vec3f( cos( ang ) * 1.4, sin( ang ) * 1.4, zm * 0.16 - frame.time * 34.0 + mat.seed ), 2, 2.1, 0.5 );
	let fl = clamp( 0.8 + 0.7 * n1, 0.25, 1.6 ) * mat.flick;
	// shock diamonds: slightly brighter bands every 1.7 m, fading after ~6 m
	let dia = 1.0 + ${i.toFixed(3)} * pow( 0.5 + 0.5 * cos( ( zm - 1.1 ) * 3.7 ), 5.0 ) * exp( - zm / 3.2 );
	let col = mix( vec3f( 0.6, 0.66, 1.0 ), vec3f( 0.55, 0.5, 1.0 ), sat( zm / 8.0 ) );
	s.albedo = vec3f( 0.0 );
	s.emissive = col * mat.power * axial * edge * fl * dia;
`})}function Vd(){return bd({name:`throat glow`,varyings:md,vertex:pd,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{power:[`f32`,1]},surface:`
	let p = in.vs.vL;
	let r = length( p.xy );
	let core = exp( - r * r * 5.0 );
	let fl = 0.9 + 0.2 * mx_noise_float3( vec3f( p.xy * 3.0, frame.time * 45.0 ) );
	s.albedo = vec3f( 0.0 );
	s.emissive = mix( vec3f( 0.5, 0.62, 1.0 ), vec3f( 0.9, 0.95, 1.0 ), core ) * mat.power * ( 0.3 + 0.7 * core ) * fl * ( 1.0 - smoothstep( 0.8, 1.0, r ) );
`})}function Hd(e){let t=new A({name:`space environment`,uniforms:Cd,deps:[Mn,uo,...e?[e.module]:[]],code:`
const SPACE_FILL: vec3f = vec3f( 0.78, 0.86, 1.0 );
// the probe's radiance as reflected and as diffuse light ( 1: as traced, the radiance the screen shows )
const ENV_PROBE_SPECULAR: f32 = 1.0;
const ENV_PROBE_DIFFUSE: f32 = 1.0;
// A soft presentation fill keeps the hull readable in otherwise unlit deep
// space. It is directional radiance, not albedo emission: curved surfaces and
// material roughness respond to it, and the disk still supplies the key light.
const SPACE_SOFT_KEY: vec3f = vec3f( -0.4364, 0.8729, -0.2182 );
// Reuse the tracer's HDR sky and its seed rotation. Mip filtering suppresses star
// sparkle on satin panels; glass retains the actual Milky Way and bright stars.
fn shSky( R: vec3f, roughness: f32 ) -> vec3f {
	return ${e?`starsSample( R, clamp( roughness * 9.0, 0.0, 10.0 ) ) * 1.8`:`frame.skyIrradiance`};
}
fn shCelestial( R: vec3f, roughness: f32 ) -> vec3f {
	let L = frame.sunDir;
	let w = 0.04 + roughness * roughness * 1.5;
	let lobe = exp( ( dot( R, L ) - 1.0 ) / w );
	let az = 0.5 + 0.5 * dot( normalize( R.xz + vec2f( 1e-4 ) ), normalize( L.xz + vec2f( 1e-4 ) ) );
	let dy = R.y - L.y;
	let band = exp( - dy * dy / ( 0.004 + roughness * roughness * 0.5 ) ) * az * az * az;
	let key = frame.sunColor*(0.5*lobe+0.1*band*shipSpaceLight.disk);
	// the environment probe, once it has a refresh, replaces the sky: the tracer's own view around the ship ( the lensed disk,
	// the Einstein ring, the star, the planets and the stars, Doppler shifted ), GGX prefiltered for this roughness. The key
	// light's lobe stays: it is the highlight of the disk's light as a broad area source, which the direct term's point light lacks
	if ( envProbe.weight <= 0.0 ) { return (key+shSky(R,roughness))*frame.envIntensity; }
	return (key+mix( shSky(R,roughness), envProbeRadiance( R, roughness ) * ENV_PROBE_SPECULAR, envProbe.weight ))*frame.envIntensity;
}
fn hookEnvSpecular( R: vec3f, roughness: f32 ) -> vec3f {
	// Broad cool sky bounce gives curved panels a readable reflection gradient.
	let softKey = exp( (dot(R,SPACE_SOFT_KEY)-1.0)/(0.09+roughness*roughness*0.7) );
	let fill = SPACE_FILL * (0.25 * pow( 0.5 + 0.5 * R.y, 2.0 ) + 2.8 * softKey);
	return shCelestial(R,roughness) + fill * frame.envIntensity;
}
fn hookEnvDiffuse( N: vec3f ) -> vec3f {
	let L = frame.sunDir;
	let wrap = pow( sat( dot( N, L ) * 0.5 + 0.5 ), 2.0 );
	// the probe's SH9 irradiance in place of the analytic sky ( it holds the disk's light too, so the disk's wrap is halved )
	let sky = mix( shSky( N, 1.0 ) * 0.3 + frame.skyIrradiance, envProbeIrradiance( N ) * ENV_PROBE_DIFFUSE, envProbe.weight );
	let probeSky = sky + frame.sunColor * ( 0.035 * INV_PI ) * wrap * ( 1.0 - 0.5 * envProbe.weight );
	return ( probeSky + SPACE_FILL * (0.12 + 0.36 * sat(dot(N,SPACE_SOFT_KEY))) ) * frame.envIntensity;
}
`});Cn.set(`envSpecular`,t),Cn.set(`envDiffuse`,t)}var Ud=1/300,Wd=new m(0,0,1),Gd=new d,Kd=new m,qd=class{constructor({blackbody:e,starfield:t}){this.blackbody=e,Hd(t),this.group=new Er,this.group.name=`ship`,this.group.scale.setScalar(Ud),this.position=this.group.position,this.quaternion=this.group.quaternion,this.velocity=new m,this.throttle=0,this.time=0,this.cockpitEye=pc,this.hull=new Er,this.hull.name=`ship hull`,this.hull.position.copy(mc),this.group.add(this.hull),this.parts={},this.plumes=[],this.throats=[],this.puffs=[],this.exteriorBuilt=!1,this.interiorBuilt=!1,this.stats={exteriorMs:0,interiorMs:0,textureBytes:0},this.view=`external`,this.group.quaternion.set(0,0,0,1)}ensureExterior(){if(this.exteriorBuilt)return;this.exteriorBuilt=!0;let e=performance.now(),t=this.blackbody,n=this.textures=Cu();this.stats.textureBytes=n.bytes+5592405;let r=this.geometry=el(),i=this.materials={hull:Td(n),armor:Td(n,!0),tiles:Ed(n),carbon:Dd(),edge:Od(),glass:Fd(),metal:Id(),nozzle:Ld(),practicals:Rd(`hull practicals`,new Kt().setRGB(1.8,.42,.08)),port:Rd(`port light`,new Kt().setRGB(0,0,0)),starboard:Rd(`starboard light`,new Kt().setRGB(0,0,0)),strobe:Rd(`strobe`,new Kt().setRGB(0,0,0))},a=(e,t,n)=>{let r=new Yr(t,n);return r.castShadow=e!==`lights`,r.name=`ship `+e,this.hull.add(r),this.parts[e]=r,r};a(`hull`,r.hull,i.hull),a(`armor`,r.armor,i.armor),a(`practicals`,r.practicals,i.practicals).castShadow=!1,a(`glass`,r.glass,i.glass),a(`tiles`,r.tiles,i.tiles),a(`carbon`,r.carbon,i.carbon),a(`edge`,r.edge,i.edge),a(`metal`,r.metal,i.metal),a(`nozzle`,r.nozzle,i.nozzle),a(`markings`,Eu(!1),Pd(Tu())).castShadow=!1,a(`lights`,r.lights.port,i.port),a(`lights2`,r.lights.starboard,i.starboard).castShadow=!1,a(`lights3`,r.lights.strobe,i.strobe).castShadow=!1,this.plumeLayers=[{mat:Bd(`exhaust outer`,{ef:4.5,sharp:1.6}),width:1.1,lenF:.55,seed:0,power:.022},{mat:Bd(`exhaust mid`,{ef:6,sharp:1.3}),width:.7,lenF:.8,seed:3.1,power:.05},{mat:Bd(`exhaust core`,{ef:7.4,sharp:1,diamonds:1.2}),width:.36,lenF:1,seed:7.7,power:.14}],this.throatMat=Vd();for(let e of xc){let t=new Yr(r.throat,this.throatMat);t.position.set(e.x,e.y,e.startZ+.28*(e.exitZ-e.startZ)),t.scale.setScalar(e.throatR),t.layers.set(Wo.TRANSPARENT),t.frustumCulled=!1,this.hull.add(t),this.throats.push(t);for(let t of this.plumeLayers){let n=new Yr(r.exhaust,t.mat);n.position.set(e.x,e.y,e.exitZ-.1),n.layers.set(Wo.TRANSPARENT),n.frustumCulled=!1,n.visible=!1,n.userData.layer=t,n.userData.k=Sc(e),this.hull.add(n),this.plumes.push(n)}}this.puffMat=zd(`rcs puff`,t,{falloff:1.2,sharp:1,power:7,temp:1e4}),this.puffs=wc.map(e=>{let t=new Yr(r.plume,this.puffMat);return t.position.copy(e.pos),t.quaternion.setFromUnitVectors(Wd,e.dir),t.layers.set(Wo.TRANSPARENT),t.frustumCulled=!1,t.visible=!1,this.hull.add(t),{mesh:t,level:0,thruster:e}}),this.setView(this.view),this.stats.exteriorMs=performance.now()-e}ensureInterior(){if(this.interiorBuilt)return;this.interiorBuilt=!0;let e=performance.now(),t=rl();this.stats.surfaces=Ql(),this.cockpitQuads=t.quads;let n=this.cockpitMaterials={frame:Md(`panel`),wall:Md(`quilt`),dash:lu(),mars:uu(),lamps:fu(),glass:hu()};for(let e of[`wall`,`frame`,`dash`,`mars`,`lamps`,`glass`]){let r=this.addInterior(`cockpit_`+e,new Yr(t[e],n[e]));e===`glass`&&r.layers.set(Wo.TRANSPARENT)}this.addInterior(`cockpit_seat`,new Yr(t.seat,Md(`seat`)));for(let e of[`frame`,`wall`,`lamps`])this.addInterior(`cabin_`+e,new Yr(t.cabin[e],n[e]));this.addInterior(`cabin_lights`,new Yr(t.cabin.lights,Nd())),this.addInterior(`cabin_markings`,new Yr(Eu(!0),Pd(Tu(),!0))),this.doors=new Ps(B),this.doorMaterial=jd(),this.addInterior(`cabin_doors`,new Yr(t.doors,this.doorMaterial)),this.stats.interiorMs=performance.now()-e}updateDoors(e,t){this.doors&&(this.doors.update(e,t),this.doorMaterial.set(`doorOpenA`,this.doors.open.slice(0,4)),this.doorMaterial.set(`doorOpenB`,[this.doors.open[4],0,0,0]))}addInterior(e,t){return t.name=`ship `+e,t.userData.interior=!0,t.castShadow=!1,t.frustumCulled=!1,t.visible=this.view===`cockpit`,this.group.add(t),this.parts[e]=t,t}setView(e){this.view=e;let t=e===`cockpit`;t&&this.ensureInterior();for(let e in this.parts)this.parts[e].visible=t===!!this.parts[e].userData.interior;for(let e of this.plumes)e.userData.hidden=t;for(let e of this.throats)e.userData.hidden=t;for(let e of this.puffs)e.mesh.userData.hidden=t}lookAt(e){Gd.setFromRotationMatrix(new C().lookAt(this.position,e,Kd.set(0,1,0))),this.quaternion.copy(Gd)}update(e,{throttle:t=this.throttle,rcs:n=null}={}){if(this.time+=e,!this.exteriorBuilt){this.throttle=Math.min(1,Math.max(0,t));return}this.throttle=Math.min(1,Math.max(0,t));let r=this.throttle,i=this.time,a=1+.08*Math.sin(i*61)+.06*Math.sin(i*97+1.3)+.05*Math.sin(i*143+.4),o=(2.2+33.8*r**1.1)*(.97+.03*Math.sin(i*37)),s=.12+.88*r**.8;for(let e=0;e<this.plumes.length;e++){let t=this.plumes[e],n=t.userData.layer;t.visible=!t.userData.hidden;let i=n.width*t.userData.k*(.8+.2*r);t.scale.set(i,i,o*n.lenF);let c=n.mat.uniforms;c.power.value=n.power*s,c.len.value=t.scale.z,c.seed.value=n.seed+(e&1)*1.7,c.flick.value=a}this.throatMat.uniforms.power.value=.9+.7*r;for(let e of this.throats)e.visible=!e.userData.hidden;this.materials.nozzle.uniforms.heat.value+=(r-this.materials.nozzle.uniforms.heat.value)*Math.min(1,e*1.5);for(let t of this.puffs){let r=0;if(n){let e=t.thruster.torque,i=(e.x*n.x+e.y*n.y+e.z*n.z)/(e.length()+1e-6);r=i>.35?Math.min(1,i):0}t.level=Math.max(r,t.level-e*7);let i=t.level;t.mesh.visible=i>.04&&!t.mesh.userData.hidden,t.mesh.scale.set(.07+.06*i,.07+.06*i,.25+.9*i),this.puffMat.uniforms.len.value=.5,this.puffMat.uniforms.flick.value=.7+.5*i}let c=i%1.4<.22?1:.05,l=(i+.7)%1.4<.22?1:.05,u=i%2,d=+(u<.07||u>.27&&u<.34);this.materials.port.emissive.setRGB(14*c,.2*c,.07*c),this.materials.starboard.emissive.setRGB(.1*l,11*l,1.4*l),this.materials.strobe.emissive.setRGB(60*d+.05,60*d+.05,60*d+.06)}},Jd=new C,Yd=[];for(let e=0;e<8;e++)Yd.push(new m);var Xd=new m,Zd=new m(0,1,0),Qd=new C,$d=new m,ef=new M,tf=class{constructor({size:e=2048,splits:t=[10,60,400],lightMargin:n=200,normalBias:r=[.015,.06,.3],bias:i=2e-5,pcssCascades:a=1}={}){this.size=e,this.splits=t,this.count=t.length,this.lightMargin=n,this.normalBias=r,this.periods=t.map((e,t)=>t===0?1:t===1?2:4),this.texture=new N({label:`sunShadowMap`,width:e,height:e,depth:this.count,dimension:`2d-array`,format:`depth32float`,usage:[`sample`,`render`]}),An(this.texture),this.cascades=t.map((e,t)=>({camera:{matrixWorld:new C,matrixWorldInverse:new C,projectionMatrix:new C,near:0,far:1,reversedDepth:!1,updateMatrixWorld(){},isCamera:!0,isShadowCamera:!0},block:Yn(`shadowView`+t),viewProj:new C,radius:0,dirty:!0})),this.enabled=!0,this.layerMask=0xffffffff,this.frame=0,this.lastSun=new m(0,-2,0);let o=On.fields;o.count.value=this.count,o.mapSize.value=e,o.bias.value=i,o.pcssCascades.value=a,o.enabled.value=1}_margin(e){let t=this.splits[this.count-1],n=e/t;return Math.max(.25*n*n,.25*n)*t}_fit(e,t,n){let r=this.cascades[e],i=e===0?0:this.splits[e-1],a=this.splits[e],o=this._margin(i),s=this._margin(a),c=Math.max(t.near,i-o*.5),l=e===this.count-1?a:a+s*.5;On.fields.blend.value[e]=new M(i,a,o,s);let u=Math.tan(t.fov*Math.PI/360),d=u*t.aspect,f=0;for(let e of[c,l])for(let n of[-1,1])for(let r of[-1,1])Yd[f++].set(n*d*e,r*u*e,-e).applyMatrix4(t.matrixWorld);let p=Math.min(l,(c+l)/2*(1+d*d+u*u));Xd.set(0,0,-p).applyMatrix4(t.matrixWorld);let h=0;for(let e of Yd)h=Math.max(h,e.distanceTo(Xd));h=Math.ceil(h*16)/16,r.radius=h;let g=r.camera,_=n,v=Math.abs(_.y)>.99?$d.set(1,0,0):Zd;g.matrixWorld.lookAt(_,new m(0,0,0),v),Qd.copy(g.matrixWorld).invert();let y=2*h/this.size,b=ef.set(Xd.x,Xd.y,Xd.z,1).applyMatrix4(Qd);b.x=Math.round(b.x/y)*y,b.y=Math.round(b.y/y)*y;let x=h+this.lightMargin,S=new m(b.x,b.y,b.z+x).applyMatrix4(g.matrixWorld);g.matrixWorld.setPosition(S),g.matrixWorldInverse.copy(g.matrixWorld).invert();let C=.1,w=x+h;g.near=C,g.far=w,nf(g.projectionMatrix,-h,h,h,-h,C,w),r.viewProj.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);let T=On.fields;r.fitted=!0,T.cascades.value[e]=new M(l,y,this.normalBias[e]??.05,w-C)}update(e,t){if(this.frame++,On.fields.enabled.value=this.enabled&&t.y>-.05?1:0,!this.enabled)return[];e.updateMatrixWorld();let n=this.lastSun.angleTo(t)>1e-4;this.lastSun.copy(t);let r=[];for(let i=0;i<this.count;i++)(n||this.cascades[i].dirty||(this.frame+i)%this.periods[i]===0)&&(this._fit(i,e,t),this.cascades[i].dirty=!1,r.push(i));let i=tr();for(let e=0;e<this.count;e++){let t=this.cascades[e];t.fitted&&(On.fields.matrices.value[e]=t.viewProj.clone().multiply(Jd.makeTranslation(i.x,i.y,i.z)))}return r}render(e,t,n){for(let r of n){let n=this.cascades[r];nr(n.camera,this.size,this.size,{block:n.block}),t.render(e,{label:`shadow cascade `+r,kind:`depth`,camera:n.camera,frameBlock:n.block,depthView:this.texture.view({dimension:`2d`,baseArrayLayer:r,arrayLayerCount:1}),depthFormat:`depth32float`,clearDepth:1,depthCompare:`less-equal`,layerMask:this.layerMask,depthBias:2,depthBiasSlopeScale:1.5})}}};function nf(e,t,n,r,i,a,o){let s=1/(n-t),c=1/(r-i),l=1/(o-a);return e.set(2*s,0,0,-(n+t)*s,0,2*c,0,-(r+i)*c,0,0,-l,-a*l,0,0,0,1),e}var rf=[`rgba16float`,`rgba16float`,`rgba8unorm`],af=4400,of=5500,sf=60,cf={temp:0,scale:1,flat:!0,rgb:Oi(of)};function lf({temp:e=0,scale:t=1,flat:n=!0}={}){cf.temp=e,cf.scale=t,cf.flat=n,wd(n),cf.rgb=Oi(e>0?e:of)}function uf(e,t={}){let n=e.lengthSq(),r=Math.min(af*cf.scale/Math.max(n,4),sf),i=new m().copy(e).negate().normalize();cf.flat&&(i.y*=.75),i.normalize();let a=cf.rgb;return Zn.sunDir.value.copy(i),Zn.sunColor.value.setRGB(a[0]*r,a[1]*r,a[2]*r),Zn.skyIrradiance.value.setRGB(.0017,.002,.0026),Zn.horizonColor.value.setRGB(7e-4,8e-4,.001),Zn.night.value=0,Zn.envIntensity.value=1,t.intensity=r,t.distance=Math.sqrt(n),t}var df=class{constructor({engine:e,ship:t,color:n,velocity:r,depth:i}){this.mr=e.meshRenderer,this.ship=t,this.color=n,this.velocity=r,this.depth=i,this.scene=new $e,this.scene.add(t.group),this.mask=new N({label:`ship mask`,format:`rgba8unorm`,usage:[`sample`,`render`]}),this.shadows=new tf({size:2048,splits:[.3,1.2,6],lightMargin:.15,normalBias:[22e-5,.001,.005],bias:2e-5}),this.shadows.layerMask=1<<Wo.OPAQUE,this.enabled=!0}render(e,t,n){if(!this.enabled)return;let{mr:r,scene:i,ship:a}=this;a.ensureExterior(),this.mask.resize(t,n),this.scene.updateMatrixWorld();let o=this.shadows.update(e,Zn.sunDir.value);On.fields.enabled.value=1,this.shadows.render(i,r,o);let s={camera:e,kind:`main`,colorViews:[this.color.view(),this.velocity.view(),this.mask.view()],colorFormats:rf,depthView:this.depth.view({dimension:`2d`,mipLevelCount:1}),depthFormat:`depth32float`,clearColors:[null,null,null],clearDepth:null};r.render(i,{...s,label:`ship opaque`,layerMask:1<<Wo.OPAQUE}),r.render(i,{...s,label:`ship plumes`,late:!0,layerMask:1<<Wo.TRANSPARENT})}},ff=new C,pf=new m,mf=new m,hf=new m,gf=new m,_f=new m,vf=.12,yf=new m,bf=new m(0,.063,.21),xf=.09,Sf=.01,Cf=class{constructor(e,t){this.camera=e,this.ship=t,this.mode=`chase`,this.rel=new m,this.relVel=new m,this.quat=new d,this.snapNext=!0,this.cockpit=null}setMode(e){this.mode=e,this.snapNext=!0;let t=this.camera;e===`cockpit`?(t.fov=80,t.near=vf*Ud):(t.fov=62,t.near=.002),t.far=5e3,t.updateProjectionMatrix(),this.ship.setView(e===`cockpit`?`cockpit`:`external`),this.cockpit&&this.cockpit.setActive(e===`cockpit`)}update(e){let t=this.ship,n=this.camera;if(this.mode===`cockpit`){let e=this.cockpit&&this.cockpit.active?this.cockpit.fov():Xo(n.aspect).fov,r=(this.cockpit?this.cockpit.nearM:vf)*Ud;(Math.abs(n.fov-e)>.001||n.near!==r)&&(n.fov=e,n.near=r,n.updateProjectionMatrix());let i=this.cockpit;_f.copy(i?i.eye:t.cockpitEye),n.quaternion.copy(t.quaternion),i&&n.quaternion.multiply(i.headQuat),n.position.copy(_f).multiplyScalar(Ud).applyQuaternion(t.quaternion).add(t.position);return}this.snapNext&&this.quat.copy(t.quaternion),this.quat.slerp(t.quaternion,1-Math.exp(-e*4));let r=n.aspect<1?Math.min(1.9,(1/n.aspect)**.75):1;gf.copy(bf).multiplyScalar(r).applyQuaternion(this.quat),this.snapNext&&=(this.rel.copy(gf),this.relVel.set(0,0,0),!1);let i=2*Math.sqrt(70),a=Math.max(1,Math.ceil(e/.004)),o=e/a;for(let e=0;e<a;e++)this.relVel.addScaledVector(hf.copy(gf).sub(this.rel).multiplyScalar(70).addScaledVector(this.relVel,-i),o),this.rel.addScaledVector(this.relVel,o);yf.copy(hc).multiplyScalar(Ud).applyQuaternion(t.quaternion).add(t.position),n.position.copy(yf).add(this.rel),hf.set(0,0,-1).applyQuaternion(this.quat),pf.set(0,1,0).applyQuaternion(this.quat),mf.copy(yf).addScaledVector(hf,xf).addScaledVector(pf,Sf),ff.lookAt(n.position,mf,pf),n.quaternion.setFromRotationMatrix(ff)}},wf=new m(1,0,0),Tf=new m(0,1,0),Ef=new m(0,0,1),Df=new d,Of=new d,kf=new d,Af=new m,jf=.5,Mf=1.4,Nf=.0022,Pf=1.1,Ff=.6*Mf,If=25,Lf=class{constructor(e,t){this.ship=e,this.input=t,this.omega=new m,this.rcs=new m,this.forced=null,this.cmd=null,this.mouseSteer=!0,this._tgt=new m,this._lookX=0,this._lookY=0}update(e,t){let n=this.ship,r=this.input,i=0,a=0,o=1,s=this._tgt.set(0,0,0);if(t){let t=r.consumeLook();this.mouseSteer||(t.x=0,t.y=0,this._lookX=this._lookY=0),i=this.cmd?this.cmd.throttle:+!!r.down(`KeyW`)-!!r.down(`KeyS`),a=+!!r.down(`KeyD`)-!!r.down(`KeyA`),o=(this.cmd?this.cmd.afterburner:r.down(`ShiftLeft`)||r.down(`ShiftRight`))?2:1;let n=1-Math.exp(-e*If);this._lookX+=t.x*Nf,this._lookY+=t.y*Nf;let c=this._lookX*n,l=this._lookY*n;this._lookX-=c,this._lookY-=l,s.set(-l/e,-c/e,-a*Pf),s.x=Oe.clamp(s.x,-1.4,Mf),s.y=Oe.clamp(s.y,-1.4,Mf),s.x=Oe.clamp(s.x+(+!!r.down(`ArrowDown`)-!!r.down(`ArrowUp`))*Ff,-1.4,Mf),s.y=Oe.clamp(s.y+(+!!r.down(`ArrowLeft`)-!!r.down(`ArrowRight`))*Ff,-1.4,Mf)}this.forced&&(i=this.forced.throttle);let c=1-Math.exp(-e*8);this.rcs.copy(s).sub(this.omega).multiplyScalar(1/Mf),this.rcs.x=Oe.clamp(this.rcs.x,-1,1),this.rcs.y=Oe.clamp(this.rcs.y,-1,1),this.rcs.z=Oe.clamp(this.rcs.z,-1,1),this.forced&&this.forced.rcs&&this.rcs.set(...this.forced.rcs),this.omega.lerp(s,c),Df.setFromAxisAngle(wf,this.omega.x*e),Of.setFromAxisAngle(Tf,this.omega.y*e),kf.setFromAxisAngle(Ef,this.omega.z*e),n.quaternion.multiply(Of).multiply(Df).multiply(kf).normalize(),Af.set(0,0,-1).applyQuaternion(n.quaternion),n.velocity.addScaledVector(Af,(this.forced?0:i)*jf*o*e),n.position.addScaledVector(n.velocity,e);let l=this.forced?this.forced.throttle:i>0?o>1?1:.15+.4*i:0;n.update(e,{throttle:n.throttle+(l-n.throttle)*(1-Math.exp(-e*5)),rcs:this.rcs})}},Rf=Math.PI*2;function zf(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function Bf(e,t){let n=(e^Math.imul(t+1,0x9e3779b1))>>>0;return n=Math.imul(n^n>>>16,0x85ebca6b)>>>0,n=Math.imul(n^n>>>13,0xc2b2ae35)>>>0,n=(n^n>>>16)>>>0,n/4294967296}function Vf(e,t,n){return Math.min(n,Math.max(t,e))}var Hf=[`terran`,`water`,`desert`,`haze`,`iceGiant`,`city`,`crystal`,`eyeball`,`barren`,`lava`,`ice`,`gas`],Uf={lava:[`forge`,`hell`,`fire`,`burn`,`exploit`,`pentest`,`penetration`,`attack`,`offensive`,`red team`,`malware`,`rust`],city:[`hud`,`ui`,`dashboard`,`web`,`browser`,`network`,`server`,`infra`,`docker`,`unraid`,`store`,`status`,`frontend`],haze:[`private`,`privacy`,`secret`,`ghost`,`stealth`,`encrypt`,`vpn`,`anonymous`],desert:[`gold`,`mineral`,`prospect`,`mining`,`terrain`,`map`,`geo`,`horizon`,`claim`],gas:[`exchange`,`market`,`trade`,`commodit`,`finance`,`stock`,`llm`,`model`,`orchestrat`,`vllm`],crystal:[`data`,`science`,`elastic`,`search`,`index`,`knowledge`,`semantic`,`vector`,`embed`,`router`],iceGiant:[`stream`,`pipeline`,`audio`,`voice`,`tts`,`sound`,`speech`,`flow`],ice:[`cert`,`archive`,`docs`,`documentation`,`backup`,`cold`],eyeball:[`prometheus`,`archon`,`os`,`kernel`,`agent`],barren:[`robot`,`actuator`,`hardware`,`3d`,`print`,`drive`,`motor`,`cad`,`qdd`],water:[`bot`,`book`,`chat`,`gpt`,`assistant`,`voice-bot`],terran:[`portfolio`,`homepage`,`github.io`,`home`,`site`]},Wf={Rust:[`lava`],C:[`lava`],"C++":[`lava`],Go:[`lava`],Python:[`water`,`crystal`],JavaScript:[`city`,`gas`],TypeScript:[`city`,`gas`],HTML:[`terran`,`city`],CSS:[`city`],PHP:[`city`],Shell:[`barren`],"Jupyter Notebook":[`crystal`]},Gf=.6,Kf={name:3,topics:2,description:1};function qf(e){return String(e||``).replace(/([a-z0-9])([A-Z])/g,`$1 $2`).replace(/([A-Z]+)([A-Z][a-z])/g,`$1 $2`).toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean)}function Jf(e,t,n,r){return/[ .-]/.test(e)?n.includes(e):e.length<=3?r.includes(e):t===`name`?n.includes(e):r.some(t=>t.startsWith(e))}function Yf(e){let t={name:String(e.name||``),topics:(e.topics||[]).join(` `),description:String(e.description||``)},n={};for(let e of Hf)n[e]=0;for(let e of Object.keys(t)){let r=t[e].toLowerCase(),i=[...new Set([...qf(t[e]),...r.split(/[^a-z0-9+]+/).filter(Boolean)])];for(let t of Hf)for(let a of Uf[t])Jf(a,e,r,i)&&(n[t]+=Kf[e])}for(let t of Wf[e.language||e.lang]||[])n[t]+=Gf;return e.archived&&(n.ice+=Kf.topics),n}function Xf(e){return zf(e.full||e.name||``)}function Zf(e,t){let n=Math.abs(e-t)%1;return Math.min(n,1-n)}function Qf(...e){let t=0,n={};return e.map((e,r)=>{let i=e.length,a=Math.max(1,Math.ceil(i/Hf.length)),o={};for(let e of Hf)o[e]=0;let s=e.map(Yf),c=e.map(e=>Bf(Xf(e),11)),l=e=>o[e]<a&&!(e===`terran`&&t>=1),u=Array.from({length:i},()=>null),d=[];e.forEach((e,t)=>{for(let e of Hf)s[t][e]>0&&d.push({i:t,a:e,v:s[t][e]+.001*c[t]})}),d.sort((e,t)=>t.v-e.v);for(let e of d)u[e.i]===null&&l(e.a)&&(u[e.i]=e.a,o[e.a]++,e.a===`terran`&&t++);e.forEach((e,n)=>{if(u[n]!==null)return;let r=null,i=1/0;Hf.forEach((t,a)=>{if(!l(t))return;let c=o[t]*10-s[n][t]+Bf(Xf(e),20+a);c<i&&(i=c,r=t)}),u[n]=r||Hf[0],o[u[n]]++,u[n]===`terran`&&t++});let f=u.map((e,t)=>(.12+.37*r+t*.6180339887)%1),p={};return u.forEach((e,t)=>{let n=p[e]||(p[e]=[]),r=f[t];if(n.length){let e=r,t=Math.min(...n.map(e=>Zf(r,e)));for(let i of[.5,.25,.75]){let a=(r+i)%1,o=Math.min(...n.map(e=>Zf(a,e)));t<.3&&o>t&&(t=o,e=a)}r=e}n.push(r),f[t]=r}),u.map((e,t)=>({surface:e,hue:f[t],variant:n[e]=(n[e]??-1)+1}))})}function $f(e){let t=Yf(e),n=`barren`,r=0;for(let e of Hf)t[e]>r&&(r=t[e],n=e);return n}var ep={gas:!0,iceGiant:!0};function tp(e,t,n){if(!ep[t])return null;let r=e.stars||e.sg||0,i=e.forks||0;if(!(r>=1||i>=1||Bf(n,8)<1/3))return null;let a=Math.floor(Bf(n,9)*16),o=Math.floor(Bf(n,10)*16);return{inner:1.4+.4*a/15,outer:2+.6*o/15,flags:1|a<<1|o<<5}}var np=[1.4,1.8],rp=.07,ip=16e3,ap=[1.3,2.2],op=[1.4,1.7];function sp(e,t,n=0,r=null){let i=zf(`orbits:`+String(e)),a=(r&&r.kind===`star`?Math.max(14,2*r.radius+2):14)*(1+.12*Bf(i,1)),o=np[0]+(np[1]-np[0])*Bf(i,2),s=Array.from({length:Math.max(0,t-1)},(e,t)=>Math.log(Vf(o*(1+rp*(2*Bf(i,11+t)-1)),np[0],np[1]))),c=s.reduce((e,t)=>e+t,0),l=Math.log(np[0]),u=Math.log(ip/a);if(c>u){let e=c-l*s.length,t=(u-l*s.length)/Math.max(e,1e-9);for(let e=0;e<s.length;e++)s[e]=t>=0?l+t*(s[e]-l):u/s.length}let d=[];for(let e=0,n=a;e<t;e++)e&&(n*=Math.exp(s[e-1])),d.push(n);let f=d.length?d[d.length-1]:a,p=f*ap[0],m=f*ap[1],h=Array.from({length:n},(e,t)=>p*(m/p)**(n>1?t/(n-1):0)*(1+.02*(2*Bf(i,100+t)-1))),g=Math.max(f,...h);return{planets:d,forks:h,inner:a,outer:g,ratio:d.length>1?(f/a)**(1/(d.length-1)):o,wormholes:[g*op[0],g*op[1]]}}function cp(e,t,n,r,i,a){let o=Xf(e),s=n===`fork`,c=r||15,l=e.stars||0,u=e.size||0,d=.45+.25*Math.log10(1+l)+.15*Math.min(1,Math.log10(1+u)/5),f;f=s?.25+.2*Vf((d-.45)/1.15,0,1):Vf(d,.45,1.6);let p=a??(s?sp(`Ramnet-Lab`,15,c).forks[t]:sp(`Ramnet-Lab`,c).planets[t]),m;if(s)m=(Bf(o,2)*2-1)*.6;else if(m=(Bf(o,2)*2-1)*.35,p<26){let e=Math.max(.18,p<22?Math.asin(Math.min(1,3.2/p)):0);Math.abs(m)<e&&(m=(m<0?-1:1)*e)}let h=i?i.surface:$f(e),g=tp(e,h,o);return{seed:o,surface:h,archetype:h,radius:f,ring:!!g,ringInner:g?g.inner:0,ringOuter:g?g.outer:0,flags:(g?g.flags:0)|(i?i.variant:0)<<9,reach:f*(g?g.outer:1),orbitRadius:p,orbitPhase:Bf(o,3)*Rf,orbitTilt:m,hue:i?i.hue:Bf(o,4),variant:i?i.variant:0}}function lp(e,t,n){let r=zf(String(e));return{seed:r,radius:n*(.12+.1*Bf(r,5)),orbitRadius:n*(2.2+.7*t),phase:Bf(r,6)*Rf}}var up=`~opening`,dp=Math.PI/180;function fp(e,t){let n=e*dp,r=t*dp;return[Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)]}function pp(e,t){let n=Math.round((e-1.4)/.4*15),r=Math.round((t-2)/.6*15);return{inner:1.4+.4*n/15,outer:2+.6*r/15,flags:1|n<<1|r<<5}}var mp={hole:[40,14],giant:[-22,-8,130],wormhole:[13,-2,300],look:[-2,0]};function hp(){let e=mp,t=(e,t,n)=>[e,t,-n],n=t(...fp(...e.hole).map(e=>-1e5*e)),r=(e,r,i)=>{let a=t(...fp(e,r).map(e=>i*e));return[n[0]+a[0],n[1]+a[1],n[2]+a[2]]},i=n,a=pp(1.5,2.35),o={name:`Ringed giant`,seed:zf(`opening/giant`),surface:`gas`,radius:50,position:r(...e.giant),flags:a.flags|512,ring:!0,ringInner:a.inner,ringOuter:a.outer,reach:50*a.outer,hue:.11};return{login:up,giant:o,moons:[{name:`Inner moon`,seed:zf(`opening/moon-1`),radius:6,orbitRadius:160,phase:2.5},{name:`Outer moon`,seed:zf(`opening/moon-2`),radius:4,orbitRadius:200,phase:.3}],wormhole:{name:`Wormhole`,seed:zf(`opening/wormhole`),radius:28,position:r(...e.wormhole),hue:.08,flags:8192},camera:i,look:r(...e.look,200),lightRef:Math.hypot(...o.position)}}var gp=.05,_p=[3.2,7.5],vp=[.45,3.2],yp=[3e3,11500],bp=1,xp=[14,30];function Sp(e){return e===`Ramnet-Lab`||Bf(zf(`centre:`+String(e)),31)<gp}function Cp(e,t){if(e&&Number.isFinite(e.dp))return Math.max(0,e.dp);if(!t||!t.length)return null;let n=!1,r=0;for(let e of t)(e.dep!=null||e.homepage!=null)&&(n=!0),(e.dep||e.homepage&&/^https?:\/\//.test(e.homepage))&&r++;return n?r:null}var wp=(e,t)=>Vf(Math.log10(1+Math.max(0,e))/Math.log10(1+t),0,1);function Tp(e,t,n){let r=t&&Number.isFinite(t.fw)?Math.max(0,t.fw):0,i=Cp(t,n),a=wp(r,3e5),o=i===null?null:wp(i,60),s=o===null?bp:vp[0]*(vp[1]/vp[0])**+o,c=o===null?.3:o,l={login:e,fw:r,dp:i,size:a,bright:o??.3,lum:s};return e===`Ramnet-Lab`?{...l,kind:`hole`,home:!0,lum:1,diskOut:22,temp:0,radius:0}:Sp(e)?{...l,kind:`hole`,home:!1,diskOut:xp[0]+(xp[1]-xp[0])*a,temp:0,radius:0}:{...l,kind:`star`,home:!1,radius:_p[0]+(_p[1]-_p[0])*a,temp:yp[0]*(yp[1]/yp[0])**c**.85,diskOut:0}}var Ep={barren:I.ROCKY,gas:I.GAS,ice:I.ICE,terran:I.OCEAN,lava:I.LAVA,water:I.WATER,desert:I.DESERT,haze:I.HAZE,iceGiant:I.ICEGIANT,city:I.CITY,crystal:I.CRYSTAL,eyeball:I.EYEBALL},Dp=`Ramnet-Lab`,Op=.94,kp=7,Ap=8,jp=24,Mp=3,Np=.5,Pp=.3,Fp=2200,Ip=2.399963229728653,Lp=16,Rp=.1,zp=9,Bp=Math.PI*2,Vp=e=>e-Math.floor(e),Hp=class{constructor({trace:e,starfield:t,home:n,galaxy:r}){this.trace=e,this.starfield=t,this.home=n,this.galaxy=r,this.bodies=[],this.focused=-1,this.login=Dp,this.timeM=0,this._bodyData=new Float32Array(512),this._bins=new Uint32Array(64),this._lightPos=new Float32Array(64),this._lightCol=new Float32Array(64),this._lights=[],this._homeSeed=t.seed,this.prologue=null,this._lightBoost=1,this.center=Tp(Dp,null,null),this._build(Dp)}setSystem(e){return this._build(e)?(this.starfield.setSeed(this.skySeed(e)),!0):!1}skySeed(e){return e===Dp?this._homeSeed:zf(e)%9973+2}hasSystem(e){return e===Dp||!!this.galaxy.system(e)}_build(e){let t=e===Dp,n=this.galaxy.system(e);if(!t&&!n)return!1;this.login=e,this.focused=-1,this.bodies=[],this.prologue=null,this._lightBoost=1;let r,i;if(t)r=this.home.repos.filter(e=>e.kind===`planet`),i=this.home.repos.filter(e=>e.kind===`fork`);else{let e=new Set,t=n.planets.slice(0,jp).map(t=>{let n=e.has(t.name)&&t.full||t.name;return e.add(n),n===t.name?t:{...t,name:n}});r=t.filter(e=>!e.fork),i=t.filter(e=>e.fork)}this.repoTotal=t?r.length+i.length:n.planets.length;let[a,o]=Qf(r,i),s=Tp(e,t?this.galaxy.accounts.get(e)||this.home.account:n.account,t?null:n.planets),c=this.layout=sp(e,r.length,i.length,s);r.forEach((e,t)=>this._addBody(`planet`,e,cp(e,t,`planet`,r.length,a[t],c.planets[t]))),i.forEach((e,t)=>this._addBody(`fork`,e,cp(e,t,`fork`,i.length,o[t],c.forks[t])));let l=n?[...new Set(n.wormholes)].filter(t=>t!==e).slice(0,Ap):[];return l.forEach((e,t)=>this._addWormhole(e,t,l.length,n.communities)),this._moonStart=this.bodies.length,this._setCenter(s),this.setSpin(t?Op:this.center.kind===`star`?Rp:.3+.65*((zf(e)>>>8)/16777216)),this._placeAll(),!0}setPrologue(){let e=hp();this.login=e.login,this.layout=null,this.focused=-1,this.bodies=[],this.prologue=e;let t=e.giant;this.bodies.push({index:0,kind:`prologue`,name:t.name,prologue:!0,fixed:new m(...t.position),params:{seed:t.seed,hue:t.hue,flags:t.flags,orbitRadius:Math.hypot(...t.position)},radius:t.radius,reach:t.reach,surface:I.GAS,position:new m,parent:null});let n=e.wormhole;this.bodies.push({index:1,kind:`wormhole`,login:Dp,name:n.name,prologue:!0,fixed:new m(...n.position),params:{seed:n.seed,hue:n.hue,flags:n.flags,radius:n.radius,orbitRadius:Math.hypot(...n.position)},radius:n.radius,surface:I.WORMHOLE,position:new m,parent:null});for(let t of e.moons)this.bodies.push({index:this.bodies.length,kind:`moon`,branch:t.name,prologue:!0,params:{seed:t.seed,radius:t.radius,orbitRadius:t.orbitRadius,phase:t.phase},radius:t.radius,surface:I.MOON,position:new m,parent:0});return this._moonStart=this.bodies.length,this._setCenter(Tp(Dp,null,null)),this.setSpin(Op),this.starfield.setSeed(this._homeSeed),this._lightBoost=(Math.hypot(...t.position)/Lp)**2,this._placeAll(),!0}_setCenter(e){let t=e.kind===`star`;e.color=t?Oi(e.temp):null,this.center=e;let n=this.trace.params;n.set(`starMode`,+!!t),n.set(`star`,[t?e.radius:0,t?e.lum:0,t?e.temp:0,t?e.bright:0]),n.set(`diskBrightness`,t?0:zp*e.lum**.6),F.rSurface=t?e.radius:0,qi.rSurface=F.rSurface,lf(t?{temp:e.temp,scale:e.lum,flat:!1}:{temp:0,scale:e.lum,flat:!0})}setSpin(e){Ta(e,this.center.kind===`hole`?this.center.diskOut:22),this._rebuildLights()}get isPrologue(){return!!this.prologue}_addBody(e,t,n){this.bodies.push({index:this.bodies.length,kind:e,repo:t,params:n,radius:n.radius,surface:Ep[n.surface]??I.ROCKY,reach:n.reach,position:new m,parent:null})}_addWormhole(e,t,n,r){let i=this.galaxy.accounts.get(e),a=zf(e),[o,s]=this.layout.wormholes,c=o+(s-o)*(t%2?1:.2),l=Bp*t/n+.4,u=(t%2?-.3:.3)*(.6+.4*Vp(a/977)),d=(i&&i.c!=null?i.c:r&&r[e]!=null?r[e]:null)??a;this.bodies.push({index:this.bodies.length,kind:`wormhole`,login:e,account:i,params:{seed:a,radius:Mp,orbitRadius:c,orbitPhase:l,orbitTilt:u,hue:Vp(d*.61803398875)},radius:Mp,surface:I.WORMHOLE,position:new m,parent:null})}focus(e){this.bodies.length=this._moonStart,this.focused=-1;let t=this.bodies[e];t&&!this.prologue&&(t.kind===`planet`||t.kind===`fork`)&&(this.focused=e,(t.repo.branches||t.repo.moons||[]).filter(e=>e!=null).slice(0,kp).forEach((n,r)=>{let i=lp(n,r,t.radius);this.bodies.push({index:this.bodies.length,kind:`moon`,branch:n,params:i,radius:i.radius,surface:I.MOON,position:new m,parent:e})})),this._placeAll()}_placeAll(){this._place(this.timeM)}_place(e){let t=Ca.get(`spin`);for(let n of this.bodies){let r=n.params;if(n.kind===`moon`)continue;if(n.fixed){n.position.copy(n.fixed);continue}let i=1/(r.orbitRadius**1.5+t),a=r.orbitPhase+i*e,o=r.orbitRadius*Math.cos(a),s=-r.orbitRadius*Math.sin(a);n.position.set(o,-Math.sin(r.orbitTilt)*s,Math.cos(r.orbitTilt)*s)}for(let t of this.bodies){if(t.kind!==`moon`)continue;let n=t.params,r=n.phase+Np*e/n.orbitRadius**1.5;t.position.set(n.orbitRadius*Math.cos(r),.25*n.orbitRadius*Math.sin(r),-n.orbitRadius*Math.sin(r)).add(this.bodies[t.parent].position)}}_rebuildLights(){let e=F,t=this.center;if(t&&t.kind===`star`){let e=[],n=t.color;for(let r=0;r<16;r++){let i=1-2*(r+.5)/16,a=Math.sqrt(1-i*i),o=Ip*r;e.push({pos:[.5*t.radius*a*Math.cos(o),.5*t.radius*i,.5*t.radius*a*Math.sin(o)],rgb:n,scale:Fp*t.lum/16})}this._lights=e;return}let n=1.15*e.rIsco,r=[],i=0;for(let t=0;t<16;t++){let a=n*(10/n)**((t+.5)/16),o=ga(a)*a*a;r.push({r:a,w:o,rgb:Oi(_a(a)),omega:1/(a**1.5+e.spin),phi:Ip*t}),i+=o}let a=t?t.lum:1;for(let e of r)e.scale=Fp*a*e.w/i;this._lights=r}_updateLights(e){let t=this._lightBoost;this._lights.forEach((n,r)=>{let i=n.scale*t;if(n.pos)this._lightPos.set([...n.pos,1],r*4);else{let t=n.phi+n.omega*e;this._lightPos.set([n.r*Math.cos(t),0,-n.r*Math.sin(t),1],r*4)}this._lightCol.set([n.rgb[0]*i,n.rgb[1]*i,n.rgb[2]*i,1],r*4)}),this.trace.params.set(`lightPos`,this._lightPos),this.trace.params.set(`lightCol`,this._lightCol)}update(e,t){this.timeM=t,Ca.set(`timeM`,t),this._place(t);let n=this._bodyData,r=1/0,i=0;this.bodies.forEach((e,t)=>{let a=t*8,o=e.position;n[a]=o.x,n[a+1]=o.y,n[a+2]=o.z,n[a+3]=e.radius,n[a+4]=e.surface,n[a+5]=e.params.seed&0xffffff,n[a+6]=e.params.hue??Vp(e.params.seed*1e-4),n[a+7]=e.params.flags|0;let s=o.length(),c=e.reach??e.radius;r=Math.min(r,s-c),i=Math.max(i,s+c)}),this.trace.bodyBuffer.write(n);let a=this.trace.params,o=this.bodies.length?Math.max(r-Pp,0):0,s=i+Pp;a.set(`bodyCount`,this.bodies.length),a.set(`bodyRMin`,o),a.set(`bodyRMax`,s);let c=this._bins.fill(0),l=Math.max(o,1),u=32/Math.max(Math.log(Math.max(s,l*1.001)/l),.001),d=e=>Math.floor(Math.log(Math.max(e,l)/l)*u);this.bodies.forEach((e,t)=>{let n=e.position.length(),r=e.reach??e.radius,i=Math.max(d((n-r-Pp)*.999),0),a=Math.min(d((n+r+Pp)*1.001),31);for(let e=i;e<=a;e++)c[e*2+(t>>5)]|=1<<(t&31)}),a.set(`binMask`,c),this._updateLights(t)}};function Up(e,t){let n=t*e**-1.5;return Math.sqrt(Math.max(0,1-3/e+2*n))/(1+n)}function Wp(e,t){let n=e*e-2*e+t*t;return(e*e-2*t*Math.sqrt(e)+t*t)/(Math.sqrt(Math.max(1e-12,n))*(e**1.5+t))}var W=qi,Gp=F,Kp=.05,qp=[0,4,40],Jp=1.02,Yp=1.15,Xp=1.35,Zp=()=>W.rSurface||0,Qp=()=>Math.max(Jp*Gp.rHorizon,Zp()),$p=[1,2,5,10,50,100,1e3];function em(e){let t=ra(e,W);return Math.max(.02,Math.min(.03*t*Math.sqrt(t),.25*t))}var tm=1.2,nm=50,rm=.3,im=4e3,am=.2,om=1/Math.sqrt(1-am*am),sm=.5,cm=1/Math.sqrt(1-sm*sm),lm=15,um=250,dm=300,fm=e=>{let t=e.x??e[0],n=e.y??e[1],r=e.z??e[2],i=Math.hypot(t,n,r)||1;return[t/i,n/i,r/i]},pm=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function mm(e,t=[0,1,0]){let n=fm(e).map(e=>-e),r=pm(fm(t),n);return Math.hypot(...r)<1e-6&&(r=pm([0,0,1],n)),r=fm(r),[r,fm(pm(n,r)),n]}var hm=e=>Number.isFinite(e.pt)&&Number.isFinite(e.t)&&e.P.every(Number.isFinite)&&e.p.every(Number.isFinite),gm=(e,t)=>{for(let n=0;n<3;n++)e.P[n]=t.P[n],e.p[n]=t.p[n];e.pt=t.pt,e.t=t.t,e.tau=t.tau};function _m(e){return Math.min(.1,Math.max(.004,.1*fa(e,1,W)))}function vm(e,t=15){let n=ra(e,W),r=n>6?Math.min(1,(n-6)/6):0;return t+(2-t)*r*r*(3-2*r)}function ym(e,t,n,r=20){let i=ja(e.P,W),a=ka(0,e.P,W),o=Fa(e.P,e.p,e.pt,W),s=Ma(i,o),c=sa(a.P,Gp),l=Ji(n),u=[0,l[0],l[1],l[2]],d=Pa(c,s,u),f=u.map((e,t)=>e+d*s[t]),p=Math.sqrt(Pa(c,f,f));if(!(p>1e-9))return!1;let m=Ma(Na(i),f.map(e=>e/p)),h=Ia(e.P,o.map((e,n)=>e+t*m[n]),W),g=Ra(e.P,h.p,h.pt,W);return!Number.isFinite(g)||g>r&&g>Ra(e.P,e.p,e.pt,W)?!1:(e.p=h.p,e.pt=h.pt,!0)}var bm=class{constructor({startWorld:e=qp,timeRate:t=10}={}){this.timeRate=t,this.warp=1,this.warpNow=1,this.thrust=Kp,this.afterburner=15,this.startWorld=e,this.reset()}reset(e=this.startWorld){let t=Ji(e),n=Math.hypot(t[0],t[1]),r=ra(t,Gp);this.setPose({world:e,beta:Wp(r,Gp.spin),dir:Yi([-t[1]/n,t[0]/n,0]),observer:`zamo`}),this.forward=[0,0,-1],this._outputs()}_begin(){let e=ka(this.s.t,this.s.P,W);this.t0=e.t,this.s.tau=0,this.state=`flying`,this.epoch=(this.epoch||0)+1,this.dvTotal=0,this.dvVec=[0,0,0],this.crossT=0,this.lostT=0,this.lostCause=null,this.stretchT=0,this.fade=1,this.dtdtau=1,this._basis=mm([0,0,-1]),this._frozen=null,this._fc=null,this._fcJob=null,this.forward=[0,0,-1],this.up=[0,1,0],this._outputs()}respawn(){this.reset()}setPose({world:e,beta:t=0,dir:n=[0,0,-1],observer:r=`zamo`}){let i=Ji(e),a=Va(i,r===`static`?[1,0,0,0]:La(i,Gp),[[1,0,0],[0,1,0],[0,0,1]],Gp),o=fm(n),s=1/Math.sqrt(1-t*t),c=[a.e1,a.e2,a.e3],l=[0,1,2,3].map(e=>s*(a.e0[e]+t*(o[0]*c[0][e]+o[1]*c[1][e]+o[2]*c[2][e]))),u=Aa(0,i,W),d=Ma(Na(ja(u.P,W)),l);this.s=Ia(u.P,d,W),this.s.t=u.t,this._begin(),this.forward=o,this._outputs()}advanceProper(e,t=null,{force:n=!1}={}){let r=this.s,i=0,a=null,o=20;if(t&&(this.state===`flying`||n)&&t.throttle){let e=Math.max(-1,Math.min(1,t.throttle));i=this.thrust*Math.abs(e)*(t.afterburner?this._afterburnerGain(r.P):1),a=fm(t.forward).map(t=>t*Math.sign(e)),o=t.afterburner?cm:om}let s=this._good||={P:[0,0,0],p:[0,0,0],pt:0,t:0,tau:0};gm(s,r);let c=e,l=0;for(;c>1e-12&&l++<im;){let e=ra(r.P,W);if(e<Math.max(rm,Zp())||!Number.isFinite(e))break;let t=Math.min(c,_m(r.P));if(this._substep(r,t,i,a,o),!hm(r)){gm(r,s);break}gm(s,r),c-=t}return this}coastProper(e){let t=this.s,n=this._good||={P:[0,0,0],p:[0,0,0],pt:0,t:0,tau:0};gm(n,t);let r=e,i=0;for(;r>1e-12&&i++<im;){let e=ra(t.P,W);if(e<Math.max(rm,Qp())||!Number.isFinite(e))break;let i=Math.min(r,em(t.P));if(Sa(t,null,i,W),!hm(t)){gm(t,n);break}gm(n,t),r-=i}return this}_afterburnerGain(e){return vm(e,this.afterburner)}_substep(e,t,n,r,i=20){if(Sa(e,null,t,W),n>0&&this._kick(e,n*t,r,i)&&e===this.s){this.dvTotal+=n*t;for(let e=0;e<3;e++)this.dvVec[e]+=n*t*r[e]}}_kick(e,t,n,r=20){return ym(e,t,n,r)}escapeForecast(e=1/0){let t=ra(this.s.P,W);if(this.state!==`flying`)return`none`;if(t>=lm)return this._fcJob=null,`free`;let n=()=>typeof performance<`u`?performance.now():Date.now(),r=n();if(!this._fcJob&&(!this._fc||r-this._fcAt>=um)){let e={P:[...this.s.P],p:[...this.s.p],pt:this.s.pt,t:this.s.t,tau:0};this._fcJob={start:e,c:null,ab:!1,tau:0,r:t,r0:t,rGoal:Math.max(1.5*t,t+10),rFail:Qp(),out:this.positionOut?fm(this.positionOut):[0,0,1]}}let i=this._fcJob;if(!i)return this._fc;let a=0;for(;;){i.c||(i.c={...i.start,P:[...i.start.P],p:[...i.start.p]},i.tau=0,i.r=i.r0);let t=null;if(i.tau>=dm)t=i.r>i.r0;else{let e=Math.min(.25,Math.max(.01,.12*fa(i.c.P,1,W)));this._substep(i.c,e,this.thrust*(i.ab?this._afterburnerGain(i.c.P):1),i.out,i.ab?cm:om),i.tau+=e;let n=hm(i.c)?ra(i.c.P,W):NaN;n>=i.rFail?n>i.rGoal&&n>i.r&&(t=!0):t=!1,i.r=n}if(t!==null){if(t||i.ab)return this._fc=t?i.ab?`afterburner`:`free`:`none`,this._fcAt=n(),this._fcJob=null,this._fc;i.ab=!0,i.c=null}if(!(++a&31)&&n()-r>=e)return this._fc}}update(e,t={}){e=Math.min(Math.max(e,0),.1),t.forward&&(this.forward=fm(t.forward),t.up&&(this.up=fm(t.up)));let n=!!(t.forward&&t.throttle),r=this.state===`flying`?Math.max(1,this.warp||1):1;n&&(r=Math.min(r,4)),this.warpNow=r,r>4?this.coastProper(e*this.timeRate*r):this.advanceProper(e*this.timeRate*r,t.forward?{forward:this.forward,throttle:t.throttle||0,afterburner:!!t.afterburner}:null);let i=ra(this.s.P,W),a=Zp();return this.state===`flying`&&a>0&&i<=a*1.001?(this.state=`lost`,this.lostCause=`star`,this.lostT=0):this.state===`flying`&&i<=Jp*this.rHorizon?(this.state=`crossing`,this.crossT=0):this.state===`crossing`?(this.crossT+=e,i<this.rHorizon?(this.state=`stretching`,this.stretchT=0):this.crossT>=tm&&(this.state=`lost`)):this.state===`stretching`?(this.crossT+=e,this.stretchT+=e,this.stretchT>=8&&(this.state=`lost`)):this.state===`lost`&&(this.lostT+=e),this._outputs(),this}get rSurface(){return Zp()}get rHorizon(){return Gp.rHorizon}tetradAt(e){let t=this._frozen;if(!t)return this.cameraTetrad;let n=e?Ji(e):t.Pout;return this.state===`flying`?Ga(n,t.uout,this._basis,Gp):this._collapse(Va(n,t.uout,this._basis,Gp))}_collapse(e){let t=Math.min(1,this.crossT/tm),n=.995*t*t;return Wa(e,this._basis[2].map(e=>e*n))}_outputs(){let e=this.s,t=W.spin,n=ra(e.P,W),r=Gp.rHorizon;this.radiusM=n,this.rPhoton=2*(1+Math.cos(2/3*Math.acos(-t))),this.rIsco=Gp.rIsco,this.tau=e.tau,this.shipClock=e.tau/this.timeRate;let i=Zp();this.warn=i>0?n<Xp*i?`star`:`none`:n<Yp*r?`horizon`:n<this.rPhoton?`photon`:`none`;let a=Ra(e.P,e.p,e.pt,W);this.speedC=Number.isFinite(a)&&a>1?Math.sqrt(1-1/(a*a)):0;let o=ba(e.P,e.p,e.pt,W);if(n>Jp*r&&this.state===`flying`){let r=ka(e.t,e.P,W),i=Fa(e.P,e.p,e.pt,W),a=Ma(ja(e.P,W),i);this._basis=mm(this.forward,this.up),this._frozen={Pout:r.P,uout:a},this.tOut=r.t-this.t0,this.positionOut=Yi(r.P),this.cameraTetrad=Va(r.P,a,this._basis,Gp);let s=1e-5,c=i,l=(ra([e.P[0]+s*c[1],e.P[1]+s*c[2],e.P[2]+s*c[3]],W)-ra([e.P[0]-s*c[1],e.P[1]-s*c[2],e.P[2]-s*c[3]],W))/(2*s),u=n*n-2*n+t*t,d=o-4*n/u*l;this.dtdtau=Number.isFinite(d)?Math.min(nm,Math.max(0,d)):nm,this.fade=1}else this.dtdtau=nm,this.state===`flying`&&(this.dtdtau=Math.min(nm,Math.max(0,o))),this.fade=this.state===`lost`?0:this.state===`stretching`?Vu(this.stretchT):1,this._frozen&&(this.cameraTetrad=this.state===`flying`?this.cameraTetrad:this._collapse(Va(this._frozen.Pout,this._frozen.uout,this._basis,Gp)));this.outsideClock=(this.tOut??0)/this.timeRate;let s=this.state===`stretching`?`stretching`:this.state===`lost`?`gone`:`outside`;this.tide=Hu(s,s===`gone`?8:this.stretchT,n,r)}},xm=qi,Sm=F,Cm=e=>({P:[e.P[0],e.P[1],e.P[2]],p:[e.p[0],e.p[1],e.p[2]],pt:e.pt,t:e.t,tau:e.tau}),wm=e=>Number.isFinite(e.pt)&&Number.isFinite(e.t)&&e.P.every(Number.isFinite)&&e.p.every(Number.isFinite),Tm=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Em=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Dm=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Om=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],km=e=>Math.hypot(e[0],e[1],e[2]);function Am(e,t=1/0){let n=Math.min(t,em(e.P));return Sa(e,null,n,xm),n}function jm(e,t){let n=0;for(;e.tau<t-1e-9&&n++<1e5;)if(Am(e,t-e.tau),!wm(e)||ra(e.P,xm)<Qp())return!1;return!0}var Mm=e=>ka(e.t,e.P,xm).t;function Nm(e){return Yi(ka(0,e.P,xm).P)}function Pm(e){let t=ka(e.t,e.P,xm),n=Ma(ja(e.P,xm),Fa(e.P,e.p,e.pt,xm));return{pos:Yi(t.P),vel:Yi([n[1]/n[0],n[2]/n[0],n[3]/n[0]]),u:n,Pout:t.P,tOut:t.t}}function Fm(e){let t=Pm(e),n=Tm(t.vel),r=Tm(Em(t.pos,t.vel));return{pro:n,nor:r,rad:Tm(Em(n,r)),pos:t.pos,vel:t.vel,ob:t}}function Im(e,t){let n=Fm(e),r=[0,1,2].map(e=>t[0]*n.pro[e]+t[1]*n.nor[e]+t[2]*n.rad[e]),i=km(r);return{dir:i>0?Tm(r):n.pro,dv:i,frame:n}}var Lm=(e,t)=>Kp*(t?vm(e):1);function Rm(e,t,n,{afterburner:r=!0,maxTau:i=400}={}){let a=r?cm:om,o=0,s=0;for(;o<n-1e-12&&s<i;){let i=Lm(e.P,r),c=_m(e.P);Sa(e,null,c,xm),s+=c;let l=Math.min(i*c,n-o);if(ym(e,l,t,a)&&(o+=l),!wm(e)||ra(e.P,xm)<Qp())break}return{applied:o,tau:s}}function zm(e,t){let n=sa(e.Pout,Sm),r=Ji(t),i=[1,r[0],r[1],r[2]],a=-Pa(n,i,i);if(!(a>0))return 1;let o=-Pa(n,e.u,i)/Math.sqrt(a);return o>1?Math.sqrt(1-1/(o*o)):0}var Bm=.5;function Vm(e,t,n=``){let r=e.bodies[t];if(!r||r.prologue||r.fixed)return null;let i=r.params,a={index:t,kind:r.kind,name:n,radius:r.radius,orbitRadius:i.orbitRadius,orbitPhase:i.orbitPhase,orbitTilt:i.orbitTilt,login:e.login};if(r.kind===`wormhole`&&(a.to=r.login),r.kind===`moon`){let t=Vm(e,r.parent);if(!t)return null;a.moon={phase:i.phase,orbitRadius:i.orbitRadius},a.parent=t}return a}function Hm(e,t,n,r=[0,0,0]){if(e.moon){Hm(e.parent,t,n,r);let i=e.moon,a=i.phase+Bm*t/i.orbitRadius**1.5;return r[0]+=i.orbitRadius*Math.cos(a),r[1]+=.25*i.orbitRadius*Math.sin(a),r[2]-=i.orbitRadius*Math.sin(a),r}let i=1/(e.orbitRadius**1.5+n),a=e.orbitPhase+i*t,o=e.orbitRadius*Math.cos(a),s=-e.orbitRadius*Math.sin(a);return r[0]=o,r[1]=-Math.sin(e.orbitTilt)*s,r[2]=Math.cos(e.orbitTilt)*s,r}function Um(e,t,n){let r=.05,i=Hm(e,t+r,n),a=Hm(e,t-r,n);return[(i[0]-a[0])/(2*r),(i[1]-a[1])/(2*r),(i[2]-a[2])/(2*r)]}function Wm(e,t){return e.moon?2*Math.PI*e.moon.orbitRadius**1.5/Bm:2*Math.PI*(e.orbitRadius**1.5+t)}var Gm=e=>Math.max(2.5,4*e.radius),Km=.5;function qm(e,t,n){if(e.to)return 0;let r=Um(e,t,n);return Km*Gm(e)/(Math.hypot(r[0],r[1],r[2])||1)}function Jm(e,t,n){let r=qm(e,t,n);if(!e.moon)return Hm(e,t-r,n);let i=Hm(e,t,n),a=Um(e,t,n);return[i[0]-r*a[0],i[1]-r*a[1],i[2]-r*a[2]]}function Ym(e,t,n){return Um(e,e.moon?t:t-qm(e,t,n),n)}function Xm(e,t,n,r=96){let i=Wm(e,n),a=new Float32Array(r*3);for(let o=0;o<r;o++){let s=Hm(e,t+i*o/r,n);a[o*3]=s[0],a[o*3+1]=s[1],a[o*3+2]=s[2]}return a}var Zm=Math.PI*2,Qm=2400,$m=12e3;function eh(e,t={}){let n=Cm(e),r=-n.pt,i=r<1?1/(2*(1-r)):1/0,a=t.revs??2.5,o=t.maxSteps??Qm,s=t.maxTau??Math.min(1e10,Math.max($m,(a+.5)*Zm*i**1.5));Sm.rHorizon;let c=Qp(),l=ra(n.P,xm),u=r<1?Math.max(300,4*l,4*i):Math.max(300,4*l),d=new Float32Array((o+1)*3),f=new Float64Array(o+1),p=new Float64Array(o+1),m=new Float64Array(o+1),h=t.keep?[]:null,g=t.tOut0??Mm(n),_=0,v=0,y=null,b=`orbit`,x=1/0,S=()=>{let e=ka(n.t,n.P,xm),t=Yi(e.P);if(d[_*3]=t[0],d[_*3+1]=t[1],d[_*3+2]=t[2],f[_]=n.tau,p[_]=e.t-g,m[_]=ra(n.P,xm),h&&h.push(Cm(n)),y){let e=(t[0]*y[0]+t[1]*y[1]+t[2]*y[2])/(Math.hypot(...t)*Math.hypot(...y));v+=Math.acos(Math.max(-1,Math.min(1,e)))}y=t,x=Math.min(x,m[_]),_++};for(S();_<=o&&n.tau-e.tau<s&&v<a*Zm;){Am(n);let e=wm(n)?ra(n.P,xm):NaN;if(!(e>=c)){b=`plunge`;break}if(S(),e>u){b=`escape`;break}}b===`orbit`&&r>=1&&_>1&&m[_-1]>m[_-2]&&(b=`escape`);let C={n:_,pts:d.slice(0,_*3),tau:f.slice(0,_),tOut:p.slice(0,_),r:m.slice(0,_),fate:b,rMin:x,energy:r,revs:v/Zm,states:h};return th(C),C.isco=x<Sm.rIsco,t.target&&(C.closest=nh(C,t.target,t.timeM0??0)),C}function th(e){let t=[],n=e.r;for(let r=1;r<e.n-1;r++){let i=n[r]<n[r-1]&&n[r]<=n[r+1],a=n[r]>n[r-1]&&n[r]>=n[r+1];if(!i&&!a)continue;let o=n[r-1]-2*n[r]+n[r+1],s=Math.abs(o)>1e-15?Math.max(-1,Math.min(1,.5*(n[r-1]-n[r+1])/o)):0,c=n[r]-.25*(n[r-1]-n[r+1])*s,l=s<0?r-1:r+1,u=Math.abs(s),d=e=>e[r]+(e[l]-e[r])*u;t.push({kind:i?`peri`:`apo`,i:r,r:c,tau:d(e.tau),tOut:d(e.tOut),pos:[0,1,2].map(t=>e.pts[r*3+t]+(e.pts[l*3+t]-e.pts[r*3+t])*u)})}let r=t.filter((e,n)=>{let r=t[n+1]||t[n-1];return!r||Math.abs(e.r-r.r)>1e-4*e.r});e.apsides=r;let i=r.filter(e=>e.kind===`peri`),a=r.filter(e=>e.kind===`apo`);e.rPeri=i.length?i[0].r:e.n?Math.min(...e.r):NaN,e.rApo=e.fate===`escape`?1/0:a.length?a[0].r:e.n?Math.max(...e.r):NaN,e.ecc=Number.isFinite(e.rApo)?(e.rApo-e.rPeri)/(e.rApo+e.rPeri):1;let o=i.length>1?i:a;e.period=o.length>1?o[1].tau-o[0].tau:NaN,e.periodOut=o.length>1?o[1].tOut-o[0].tOut:NaN}function nh(e,t,n,r=Sm.spin){let i=1/0,a=-1,o=-1,s=Gm(t),c=[0,0,0];for(let l=0;l<e.n;l++){Hm(t,n+e.tOut[l],r,c);let u=Math.hypot(e.pts[l*3]-c[0],e.pts[l*3+1]-c[1],e.pts[l*3+2]-c[2]);u<i&&(i=u,a=l),o<0&&u<s&&(o=l)}if(a<0)return null;let l={i:a,w:0,dist:i};for(let i of[a-1,a+1])if(!(i<0||i>=e.n))for(let o=1;o<16;o++){let s=o/16;Hm(t,n+(e.tOut[a]+(e.tOut[i]-e.tOut[a])*s),r,c);let u=[0,1,2].map(t=>e.pts[a*3+t]+(e.pts[i*3+t]-e.pts[a*3+t])*s),d=Math.hypot(u[0]-c[0],u[1]-c[1],u[2]-c[2]);d<l.dist&&(l={i:a,j:i,w:s,dist:d})}let u=l.j??a,d=l.w,f=e=>e[a]+(e[u]-e[a])*d,p=f(e.tOut);return{dist:l.dist,i:a,tau:f(e.tau),tOut:p,shipPos:[0,1,2].map(t=>e.pts[a*3+t]+(e.pts[u*3+t]-e.pts[a*3+t])*d),targetPos:Hm(t,n+p,r),encounter:o>=0,encounterTau:o>=0?e.tau[o]:NaN,captureRadius:s}}function rh(e){let{state:t,target:n=null,timeM0:r=0}=e,i=Mm(t),a={base:eh(t,{revs:e.revs,target:n,timeM0:r,tOut0:i}),plan:null,node:null,t0:i},o=(e.nodes||[]).find(e=>e.tau>=t.tau-1e-6);if(!o)return a;let s=Cm(t),c=Cm(t);if(!jm(c,Math.max(t.tau,o.tau)))return a;let l=o.world?{dir:Tm(o.world),dv:km(o.world),frame:Fm(c)}:Im(c,o.dv),u=Lm(c.P,o.afterburner!==!1),d=l.dv/u,f=Math.max(t.tau,o.startTau??o.tau-d/2);if(!jm(s,f))return a;let p=Nm(c),m=Mm(s)-i,h=Rm(s,l.dir,l.dv,{afterburner:o.afterburner!==!1});return a.plan=eh(s,{revs:e.revs,target:n,timeM0:r,tOut0:i}),a.node={tau:o.tau,startTau:f,startOut:m,pos:p,dir:l.dir,dv:l.dv,applied:h.applied,dur:d,frame:{pro:l.frame.pro,nor:l.frame.nor,rad:l.frame.rad}},a}function ih(e,t,n,r=Sm.spin){let i=Pm(e),a=Hm(t,n,r),o=Um(t,n,r);return{dist:km(Om(i.pos,a)),speed:zm(i,o),relVel:Om(o,i.vel),toTarget:Om(a,i.pos),ob:i,targetPos:a,targetVel:o}}var ah=.15,oh=[.55,.7,.85,1,1.15],sh=.02,ch=4,lh=1e-6,uh=16,dh=e=>e>1e-6?(1-Math.cos(Math.sqrt(e)))/e:e<-1e-6?(Math.cosh(Math.sqrt(-e))-1)/-e:.5-e/24,fh=e=>{if(e>1e-6){let t=Math.sqrt(e);return(t-Math.sin(t))/(t*t*t)}if(e<-1e-6){let t=Math.sqrt(-e);return(Math.sinh(t)-t)/(t*t*t)}return 1/6-e/120};function ph(e,t,n,r){let i=km(e),a=km(t),o=Math.max(-1,Math.min(1,Dm(e,t)/(i*a))),s=Math.acos(o);Dm(Em(e,t),r)<0&&(s=2*Math.PI-s);let c=Math.sin(s)*Math.sqrt(i*a/(1-o));if(!(Math.abs(c)>1e-6))return null;let l=e=>i+a+c*(e*fh(e)-1)/Math.sqrt(dh(e)),u=e=>{let t=l(e);return t<0?NaN:(t/dh(e))**1.5*fh(e)+c*Math.sqrt(t)-n},d=-4*Math.PI*Math.PI,f=4*Math.PI*Math.PI*.999;for(;!(u(d)<0)&&d<f;)d=d<-1?d/2:d+.1;if(!(u(d)<0)||!(u(f)>0))return null;for(let e=0;e<80;e++){let e=.5*(d+f);u(e)<0?d=e:f=e}let p=l(.5*(d+f)),m=1-p/i,h=c*Math.sqrt(p),g=1-p/a;return{v1:[0,1,2].map(n=>(t[n]-m*e[n])/h),v2:[0,1,2].map(n=>(g*t[n]-e[n])/h)}}function mh(e,t){let n=Mm(e),r=ba(e.P,e.p,e.pt,xm),i=0,a=Qp();for(;n<t-1e-4&&i++<2e4;){let i=Math.min(em(e.P),Math.max(.001,(t-n)/Math.max(r,.001))),o=n;if(Am(e,i),!wm(e)||ra(e.P,xm)<a)return!1;n=Mm(e),r=(n-o)/i}return!0}function hh(e,t,n,r){let i=Cm(e),a=km(t);if(a>1e-9&&Rm(i,Tm(t),a,{afterburner:!0}),!wm(i)||!mh(i,n.t0+(r-n.timeM0)))return null;let o=Pm(i),s=n.timeM0+o.tOut-n.t0,c=Jm(n.target,s,n.spin);return{miss:Om(o.pos,c),state:i,ob:o,tw:s}}function gh(e,t){let n=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),r=n(e);return Math.abs(r)>1e-300?[0,1,2].map(i=>n(e.map((e,n)=>e.map((e,r)=>r===i?t[n]:e)))/r):null}function _h(e,t,n,r,i=uh){let a=[...t],o=hh(e,a,n,r);if(!o)return null;for(let t=0;t<i&&!(km(o.miss)<ah);t++){let t=lh,i=[[0,0,0],[0,0,0],[0,0,0]];for(let s=0;s<3;s++){let c=[...a];c[s]+=t;let l=hh(e,c,n,r);if(!l)return null;for(let e=0;e<3;e++)i[e][s]=(l.miss[e]-o.miss[e])/t}let s=gh(i,o.miss.map(e=>-e));if(!s)return null;let c=km(s),l=Math.max(.02,.5*km(a)),u=c>l?l/c:1,d=null;for(let t=u,i=0;i<3;t*=.5,i++){let c=a.map((e,n)=>e+t*s[n]),l=hh(e,c,n,r);if(l&&(km(l.miss)<km(o.miss)||i===2)){d={x:c,r:l};break}}if(!d)return null;a=d.x,o=d.r}if(km(o.miss)>=ah)return null;let s=Ym(n.target,o.tw,n.spin);return{x:a,dv1:km(a),miss:km(o.miss),dv2:zm(o.ob,s),arrTau:o.state.tau,arrW:o.tw}}function vh(e){let{state:t,target:n,timeM0:r}=e,i=e.spin??Sm.spin,a={target:n,timeM0:r,t0:Mm(t),spin:i},o=eh(t,{revs:1.5,keep:!0,maxSteps:900}),s=n.moon?km(Hm(n,r,i)):n.orbitRadius,c=sh/(Math.PI*(.5*(km(Pm(t).pos)+s))**1.5),l=[],u=Math.max(1,Math.floor(o.n/36));for(let e=0;e<o.n;e+=u){let a=o.states[e];if(a.tau-t.tau<40)continue;let u=Pm(a),d=r+o.tOut[e],f=km(u.pos),p=Tm(Em(u.pos,u.vel)),m=Math.PI*(.5*(f+s))**1.5;for(let e of oh){let t=m*e,o=Jm(n,d+t,i),s=ph(u.pos,o,t,p);if(!s)continue;let f=km(Om(s.v1,u.vel)),h=km(Om(Ym(n,d+t,i),s.v2));f>.45||l.push({sd:a,depW:d,T:t,guess:Om(s.v1,u.vel),est:f+h+c*(d-r+t)})}}l.sort((e,t)=>e.est-t.est);let d=null;for(let e of l.slice(0,ch)){let t=_h(e.sd,e.guess,a,e.depW+e.T);if(!t)continue;let n=t.dv1+t.dv2+c*(t.arrW-r);(!d||n<d.cost)&&(d={depTau:e.sd.tau,depW:e.depW,dv:t.x,dv1:t.dv1,dv2:t.dv2,arrTau:t.arrTau,arrW:t.arrW,tof:e.T,miss:t.miss,cost:n,est:e.est})}return d}function yh(e){let{target:t,arrW:n,lead:r=0}=e,i=e.spin??Sm.spin,a=Cm(e.state),o=Mm(a);if(r>0&&!jm(a,a.tau+r))return null;let s=Mm(a),c=e.timeM0+s-o,l={target:t,timeM0:c,t0:s,spin:i};if(n-c<20)return null;let u=_h(a,bh(a),l,n,8);return u?{depTau:a.tau,dv:u.x,dv1:u.dv1,dv2:u.dv2,miss:u.miss,arrTau:u.arrTau,arrW:u.arrW}:null}function bh(e){return Tm(Pm(e).vel).map(e=>e*1e-4)}function xh(e,t){if(t.spin!=null&&t.spin!==F.spin&&ya(t.spin),t.rSurface!=null&&(F.rSurface=qi.rSurface=t.rSurface),e===`predict`)return rh(t);if(e===`transfer`)return vh(t);if(e===`correct`)return yh(t);throw Error(`unknown orbit job ${e}`)}var Sh=class{constructor({worker:e=!0}={}){if(this._id=0,this._wait=new Map,this.worker=null,e&&typeof Worker<`u`)try{this.worker=new Worker(new URL(new URL(`orbit.worker-pRdiqePa.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>this._done(e.data),this.worker.onerror=()=>{this.worker=null;for(let[e]of this._wait)this._done({id:e,error:`orbit worker failed`})}}catch{this.worker=null}}get busy(){return this._wait.size>0}run(e,t){let n=++this._id;return t={...t,rSurface:qi.rSurface||0},new Promise((r,i)=>{this._wait.set(n,{resolve:r,reject:i}),this.worker?this.worker.postMessage({id:n,type:e,args:t}):setTimeout(()=>{try{this._done({id:n,result:xh(e,t)})}catch(e){this._done({id:n,error:String(e&&e.message||e)})}},0)})}_done({id:e,result:t,error:n}){let r=this._wait.get(e);r&&(this._wait.delete(e),n?r.reject(Error(n)):r.resolve(t))}dispose(){this.worker&&this.worker.terminate(),this.worker=null}},Ch=Math.cos(2.5*Math.PI/180),wh=[.45,.9],Th=.0015,Eh=.25,Dh=.003,Oh=.008,kh=.05,Ah=.002,jh=.25,Mh=5,Nh=class{constructor({solve:e,timeRate:t=10}){this.solve=e,this.timeRate=t,this.phase=`off`,this.text=``,this._token=0}get active(){return this.phase!==`off`&&this.phase!==`done`&&this.phase!==`failed`}startTransfer(e){this._reset(`transfer`),this.target=e,this.phase=`plan`,this._plan=null}startNode(e){this._reset(`node`),this.phase=`burn`,this._burn={label:`node burn`,startTau:e.startTau,dir:e.dir,dv:e.dv,left:e.dv,next:`done`}}cancel(e=`cancelled`){return this.active?(this._token++,this.phase=`off`,this.text=`Autopilot off: ${e}`,this.cancelled=e,!0):!1}clear(){this._token++,this.phase=`off`,this.text=``,this.target=null,this._burn=null}_reset(e){this._token++,this.kind=e,this._burn=null,this._plan=null,this._asked=!1,this._corrected=0,this._coastFrom=null,this.arrived=!1,this.cancelled=null,this.dvSpent=0,this.text=``}update(e){if(!this.active)return null;let t=e.flight;if(t.state!==`flying`)return this.cancel(`the flight ended`),null;let n=t.dvVec,r=this._lastDv&&this._burn?Dm([n[0]-this._lastDv[0],n[1]-this._lastDv[1],n[2]-this._lastDv[2]],this._burn.dir):0;this._lastDv=[...n];let i={aim:null,throttle:0,afterburner:!0},a=e=>Math.max(0,(e-t.s.tau)/this.timeRate),o=this.target?this.target.name:``;switch(this.phase){case`plan`:if(!this._asked&&ih(t.s,this.target,e.timeM,e.spin).dist<Mh*Gm(this.target)){this.phase=`capture`;break}this.text=`Autopilot: plotting a transfer to ${o}`,this._asked||this._ask(`transfer`,{state:Ph(t.s),target:this.target,timeM0:e.timeM,spin:e.spin},e=>{e?(this._plan=e,this._burn={label:`departure burn`,startTau:e.depTau,dir:Tm(e.dv),dv:e.dv1,left:e.dv1,next:`coast`},this.phase=`burn`):(this.phase=`failed`,this.text=`Autopilot: no transfer to ${o} found from this orbit`)});break;case`burn`:{let n=this._burn;t.s.tau>=n.startTau-.5&&(n.left-=Math.max(0,r)),this.dvSpent+=Math.max(0,r),i.aim=n.dir;let o=Lm(t.s.P,!0);if(n.left<=1e-5){this._burnDone(n),i.throttle=0;break}let s=Dm(e.nose,n.dir)>=Ch;t.s.tau>=n.startTau&&s?(i.throttle=Math.min(1,n.left/(o*Math.max(.001,e.dt*this.timeRate))),this.text=`Autopilot: ${n.label}, ${Fh(n.left)} left`):this.text=t.s.tau>=n.startTau?`Autopilot: turning to the ${n.label}`:`Autopilot: ${n.label} in ${Ih(a(n.startTau))}, ${Fh(n.dv)}${s?``:`, turning`}`;break}case`coast`:{let n=this._plan;this._coastFrom??=t.s.tau;let r=n.arrTau;if(this.text=`Autopilot: coasting to ${o}, arrival in ${Ih(a(r))}`,this._corrected<wh.length&&t.s.tau>=this._coastFrom+wh[this._corrected]*(r-this._coastFrom)&&!this._asked){let r=n.arrW-e.timeM;this._ask(`correct`,{state:Ph(t.s),target:this.target,timeM0:e.timeM,arrW:n.arrW,lead:20,spin:e.spin},e=>{this._corrected++,e&&(n.arrTau=e.arrTau),e&&(e.dv1>=Th||e.dv1*r>Eh*Gm(this.target))&&(this._burn={label:`mid-course correction`,startTau:e.depTau,dir:Tm(e.dv),dv:e.dv1,left:e.dv1,next:`coast`},this.phase=`burn`)})}let i=ih(t.s,this.target,e.timeM,e.spin),s=this._capDur=zm(i.ob,Ym(this.target,e.timeM,e.spin))/Lm(t.s.P,!0);t.s.tau>=r-s/2&&(this.phase=`capture`),t.s.tau>r+200&&(this.phase=`plan`,this._asked=!1);break}case`capture`:case`approach`:{let n=ih(t.s,this.target,e.timeM,e.spin),a=Gm(this.target),s=Lm(t.s.P,!0)*Math.max(.001,e.dt*this.timeRate),c=Ym(this.target,e.timeM,e.spin),l=Om(Jm(this.target,e.timeM,e.spin),n.ob.pos),u=km(l),d=zm(n.ob,c),f=Om(c,n.ob.vel);if(this.phase===`approach`){let e=this.target.to?Math.min(kh,u/30):Math.min(Oh,u/150),t=Tm(l);if(f=[0,1,2].map(n=>f[n]+e*t[n]),u<jh*a&&d<Dh){this.phase=`done`,this.text=`Autopilot: in ${o}'s orbit, trailing it by ${n.dist.toFixed(1)} M`,this.arrived=!0;break}if(n.dist>8*a){this.phase=`plan`,this._asked=!1,this._corrected=0;break}}let p=km(f);if(this.phase===`capture`?d<Dh:p<Ah){this.phase===`capture`&&(this.phase=`approach`),this.text=`Autopilot: closing on ${o}, ${n.dist.toFixed(1)} M`;break}let m=Tm(f);i.aim=m,this._burn={dir:m},this.dvSpent+=Math.max(0,r),Dm(e.nose,m)>=Ch&&(i.throttle=Math.min(1,p/s)),this.text=this.phase===`capture`?`Autopilot: capture burn, ${Fh(d)} to match`:`Autopilot: closing on ${o}, ${n.dist.toFixed(1)} M`;break}}return i}nextEventTau(e){if(!this.active)return null;let t=e.s.tau;if(this._asked||this.phase===`plan`||this.phase===`capture`||this.phase===`approach`)return t;if(this.phase===`burn`)return this._burn?this._burn.startTau:t;if(this.phase===`coast`&&this._plan){let e=this._plan,n=this._coastFrom??t,r=this._corrected>=wh.length?1/0:n+wh[this._corrected]*(e.arrTau-n);return Math.min(r,e.arrTau-(this._capDur||0)/2-40)}return t}_burnDone(e){this._burn=null,e.next===`coast`?(this.phase=`coast`,e.label===`departure burn`&&(this._coastFrom=null),this._asked=!1):(this.phase=`done`,this.text=`Autopilot: node burn complete`)}_ask(e,t,n){this._asked=!0;let r=this._token;this.solve(e,t).then(e=>{r===this._token&&(this._asked=!1,n(e))},()=>{r===this._token&&(this.phase=`failed`,this.text=`Autopilot: the plan could not be computed`)})}},Ph=e=>({P:[...e.P],p:[...e.p],pt:e.pt,t:e.t,tau:e.tau}),Fh=e=>`${Math.max(0,e).toFixed(3)} c`;function Ih(e){if(!Number.isFinite(e))return`--`;if(e<60)return`${Math.ceil(e)} s`;let t=Math.floor(e/60);return`${t} m ${String(Math.floor(e-60*t)).padStart(2,`0`)} s`}var Lh={transfer:`KeyT`,node:`KeyN`,del:`KeyX`,axis:`KeyV`,up:[`Equal`,`NumpadAdd`],down:[`Minus`,`NumpadSubtract`],burn:`KeyB`},Rh=[`KeyW`,`KeyS`,`ShiftLeft`,`ShiftRight`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`],zh=[`prograde`,`normal`,`radial`],Bh=.002,Vh=.03,Hh=.4,Uh=.08,Wh=20,Gh=9,Kh=`ru.orbitLog`,qh=class{constructor({flight:e,timeRate:t=10,worker:n=!0,client:r=null}){this.flight=e,this.timeRate=t,this.client=r||new Sh({worker:n}),this.autopilot=new Nh({solve:(e,t)=>this.client.run(e,t),timeRate:t}),this.target=null,this.node=null,this.axis=0,this.prediction=null,this.command=null,this.message=null,this.log=Jh(),this.mission=null,this.active=!1,this._t=0,this._lastPredict=-1/0,this._busy=!1,this._predId=0,this._dirty=!0,this._epoch=e.epoch,this._held=0,this._lastDv=[...e.dvVec],this.view={active:!1}}reset(){this.autopilot.clear(),this.node=null,this._burnAsk=!1,this.prediction=null,this.command=null,this._dirty=!0,this._epoch=this.flight.epoch,this._lastDv=[...this.flight.dvVec],this.target&&this._startMission()}setTarget(e){e&&this.target&&e.index===this.target.index&&e.kind===this.target.kind&&e.login===this.target.login&&e.name===this.target.name||(this.autopilot.active&&this.autopilot.kind===`transfer`&&this.autopilot.cancel(`new target`),this.target=e,this.targetOrbit=null,this._dirty=!0,e?this._startMission():this.mission=null)}_startMission(){let e=this.flight;this.mission={name:this.target.name,tau0:e.s.tau,dv0:e.dvTotal,done:!1,encounter:!1}}say(e,t=`info`,n=Gh){this.message={text:e,kind:t,until:this._t+n}}update(e,t){let n=this.flight;if(this._t+=e,this.message&&this._t>this.message.until&&(this.message=null),n.epoch!==this._epoch&&this.reset(),this.active=!!t.active&&n.state===`flying`,this.target&&t.world&&t.world.login!==this.target.login&&this.setTarget(null),t.world&&t.selected>=0&&!t.world.isPrologue){let e=t.world.bodies[t.selected];if(e&&(!this.target||this.target.index!==t.selected||this.target.kind!==e.kind)){let e=Vm(t.world,t.selected,t.nameOf?t.nameOf(t.selected):``);e&&this.setTarget(e)}}this.active?this._keys(e,t):(this.autopilot.cancel(t.reason||`out of the pilot seat`)&&this.say(this.autopilot.text,`warn`),this.command=null),this._nodeTrack(t),this.command=this.autopilot.update({flight:n,timeM:t.timeM,spin:t.spin,nose:t.nose,dt:e*(t.warp||1)}),this.autopilot.phase===`done`&&this.autopilot.kind===`node`&&(this.node=null,this._dirty=!0,this.autopilot.clear(),this.say(`Node burn complete`,`info`,4)),this.autopilot.phase===`failed`&&(this.say(this.autopilot.text,`warn`),this.autopilot.clear()),this._goal(t),this.active?this._predict(t):(this.prediction=null,this._dirty=!0,this._burnAsk=!1),this._burnAsk&&(!this.node||this.autopilot.active&&this.autopilot.kind===`node`)&&(this._burnAsk=!1),this._burnAsk&&!this._dirty&&!this._busy&&this.executeNode(),this._view(t)}_keys(e,t){let n=t.input,r=this.autopilot;r.active&&Rh.some(e=>n.down(e)||n.hit(e))&&(r.cancel(`pilot input`),this.say(`Autopilot off: you have the controls`,`warn`,4)),n.hit(Lh.transfer)&&this._transfer(),n.hit(Lh.node)&&this.placeNode(!0),n.hit(Lh.del)&&this.node&&(this.node=null,r.active&&r.kind===`node`&&r.cancel(`node deleted`),this._dirty=!0),n.hit(Lh.axis)&&(this.axis=(this.axis+1)%3);let i=Lh.up.some(e=>n.down(e)),a=Lh.down.some(e=>n.down(e)),o=Lh.up.some(e=>n.hit(e)),s=Lh.down.some(e=>n.hit(e));if(this.node&&(i||a||o||s)){let t=i||o?1:-1;this._held+=e;let n=o||s?t*Bh:this._held>.3?t*Vh*Math.min(3,this._held)*e:0;n&&this.adjustNode(this.axis,n)}else!this.node&&(o||s)&&this.say(`No maneuver node: N places one, then = / - set its delta-v`,`warn`,5),this._held=0;n.hit(Lh.burn)&&(r.active&&r.kind===`node`?(r.cancel(`cancelled`),this.say(`Autopilot off`,`warn`,4)):this.executeNode())}action(e){if(!this.active)return;let t=this.autopilot;switch(e.op){case`transfer`:this._transfer();break;case`node`:this.placeNode(!0);break;case`del`:this.node&&(this.node=null,t.active&&t.kind===`node`&&t.cancel(`node deleted`),this._dirty=!0);break;case`burn`:t.active&&t.kind===`node`?(t.cancel(`cancelled`),this.say(`Autopilot off`,`warn`,4)):this.executeNode();break;case`axis`:this.axis=e.axis;break;case`adj`:if(!this.node&&!this.placeNode(!0))break;this.axis=e.axis,this.adjustNode(e.axis,e.sign*Bh*5);break;case`nodeAt`:{let n=this.prediction;if(!n)break;if(t.active&&t.kind===`transfer`){this.say(`The autopilot is flying a transfer: T or XFER cancels it first`,`warn`,5);break}let r=n.base.tau[Math.max(0,Math.min(n.base.n-1,e.index))];if(r<this.flight.s.tau+Wh){this.say(`Too close: place the node further along the path`,`warn`,4);break}this.node={tau:r,dv:this.node?this.node.dv:[0,0,0],afterburner:!0,left:null},this._nodeKind=null,this._dirty=!0;break}}}_transfer(){let e=this.autopilot;e.active&&e.kind===`transfer`?(e.cancel(`cancelled`),this.say(`Autopilot off`,`warn`,4)):this.target?(e.startTransfer(this.target),this.node=null,this._dirty=!0):this.say(`Pick a target first: click a planet, or choose one on the WORLDS screen`,`warn`)}placeNode(e=!1){let t=this.flight,n=this.prediction;if(!n)return e&&this.say(`The orbit is still being predicted: try again in a moment`,`warn`,4),!1;if(this.autopilot.active&&this.autopilot.kind===`transfer`)return e&&this.say(`The autopilot is flying a transfer: T or XFER cancels it first`,`warn`,5),!1;let r=t.s.tau+Wh,i=n.base.apsides.filter(e=>e.tau>r),a;if(i.length){let e=this.node?i.find(e=>e.tau>this.node.tau+1):null;a=(e||i[0]).tau,this._nodeKind=(e||i[0]).kind}else{let e=Number.isFinite(n.base.period)?n.base.period:2*Math.PI*t.radiusM**1.5;a=(this.node?this.node.tau:t.s.tau)+e/4,a<r&&(a=r),this._nodeKind=null}return this.node={tau:a,dv:this.node?this.node.dv:[0,0,0],afterburner:!0,left:null},this._dirty=!0,!0}adjustNode(e,t){this.node&&(this.node.dv[e]=Math.round((this.node.dv[e]+t)*1e5)/1e5,this.node.left=null,this._dirty=!0)}executeNode(){let e=this.prediction&&this.prediction.node;return this.node?Math.hypot(...this.node.dv)>1e-5?!e||this._dirty||this._busy?(this._burnAsk=!0,this.say(`Planning the burn`,`info`,2),!0):(this._burnAsk=!1,this.autopilot.startNode({startTau:e.startTau,dir:e.dir,dv:this.node.burning&&this.node.left!=null?this.node.left:e.dv}),!0):(this.say(`The node has no burn yet: = / - ( or the NAV - / + buttons ) set its delta-v, then B`,`warn`,7),!1):(this.say(`No maneuver node to fly: N or NODE places one ( T flies a transfer without one )`,`warn`,6),!1)}_nodeTrack(){let e=this.flight,t=this.node,n=this.prediction&&this.prediction.node,r=e.dvVec,i=this._lastDv,a=[r[0]-i[0],r[1]-i[1],r[2]-i[2]];if(this._lastDv=[...r],!(!t||!n||this.autopilot.active&&this.autopilot.kind===`node`)){if(t.left!=null&&t.burning||(t.left=n.dv),e.s.tau>=n.startTau-5*this.timeRate){let e=Dm(a,n.dir);e>0&&(t.left-=e,t.burning=!0,this._dirty=!0)}t.burning&&t.left<=5e-4?(this.node=null,this._dirty=!0,this.say(`Node burn complete`,`info`,4)):e.s.tau>t.tau+Math.max(100,2*n.dur)&&!t.burning&&(this.node=null,this._dirty=!0,this.say(`The maneuver node passed`,`warn`,4))}}_goal(e){let t=this.flight,n=this.mission,r=this.target;if(this.rel=null,!r||!n||t.state!==`flying`)return;let i=ih(t.s,r,e.timeM,e.spin);i.speedAim=zm(i.ob,Ym(r,e.timeM,e.spin)),this.rel=i;let a=Gm(r);if(!n.done&&(!n.encounter&&i.dist<a&&(n.encounter=!0,this.say(`Encounter: ${r.name}, ${i.dist.toFixed(1)} M`,`info`,5)),i.dist<a&&Math.min(i.speed,i.speedAim)<.01)){n.done=!0;let e=(t.s.tau-n.tau0)/this.timeRate,i=t.dvTotal-n.dv0,a={name:r.name,login:r.login,seconds:Math.round(e*10)/10,dv:Math.round(i*1e4)/1e4,autopilot:this.autopilot.kind===`transfer`&&(this.autopilot.active||this.autopilot.arrived),at:Date.now()};this.log.unshift(a),this.log.length=Math.min(this.log.length,20),Yh(this.log),this.lastSuccess=a,this.say(`Captured into ${r.name}'s orbit: ${Ih(e)}, delta-v ${Fh(i)}`,`success`,12)}}_predict(e){let t=this.flight;if(this._busy||t.state!==`flying`)return;let n=this.command&&this.command.throttle>0||km([t.dvVec[0]-(this._predDv||[0,0,0])[0],t.dvVec[1]-(this._predDv||[0,0,0])[1],t.dvVec[2]-(this._predDv||[0,0,0])[2]])>1e-6||this._dirty?Uh:Hh;if(this._t-this._lastPredict<n)return;this._lastPredict=this._t,this._dirty=!1,this._predDv=[...t.dvVec];let r=[],i=this.autopilot;if(i.active&&i._burn&&i._burn.startTau!=null)r.push({tau:i._burn.startTau,startTau:i._burn.startTau,world:i._burn.dir.map(e=>e*Math.max(0,i._burn.left)),afterburner:!0,auto:!0});else if(this.node){let e=this.node,n=e.burning&&e.left!=null&&this.prediction&&this.prediction.node?Math.max(0,e.left)/Math.max(1e-9,this.prediction.node.dv):1;r.push({tau:e.burning?Math.max(t.s.tau,e.tau):e.tau,dv:e.dv.map(e=>e*Math.min(1,n)),afterburner:e.afterburner})}let a=t.epoch,o=e.timeM;this._busy=!0,this.client.run(`predict`,{state:Ph(t.s),nodes:r,target:this.target,timeM0:o,spin:e.spin}).then(e=>{this._busy=!1,a===t.epoch&&(e.timeM0=o,e.id=++this._predId,e.auto=r.length&&r[0].auto,this.prediction=e,e.node&&this.node&&!e.auto&&(this.node.startTau=e.node.startTau))},()=>{this._busy=!1})}_view(e){let t=this.flight,n=this.prediction,r=this.autopilot,i=this.target,a=this.view,o=t.s.tau,s=e=>(e-o)/this.timeRate;a.active=this.active,a.ship=t.positionOut,a.rHorizon=t.rHorizon,a.rIsco=t.rIsco,a.axis=zh[this.axis],a.path=n?n.base.pts:null,a.pathId=n?n.id:0,a.plan=n&&n.plan?n.plan.pts:null,a.planAuto=!!(n&&n.auto);let c=n?n.base:null;a.orbit=c?{rPeri:c.rPeri,rApo:c.rApo,ecc:c.ecc,periodS:c.period/this.timeRate,fate:c.fate,isco:c.isco,apsides:c.apsides.filter(e=>e.tau>o).slice(0,4).map(e=>({kind:e.kind,pos:e.pos,r:e.r,inS:s(e.tau)}))}:null;let l=n&&n.plan;if(a.planOrbit=l?{rPeri:l.rPeri,rApo:l.rApo,ecc:l.ecc,periodS:l.period/this.timeRate,fate:l.fate,isco:l.isco,apsides:l.apsides.slice(0,4).map(e=>({kind:e.kind,pos:e.pos,r:e.r,inS:s(e.tau)}))}:null,i){(!this.targetOrbit||this._t-(this._orbitT||0)>2)&&(this.targetOrbit=Xm(i,e.timeM,e.spin),this._orbitT=this._t),a.target={name:i.name,pos:Hm(i,e.timeM,e.spin),orbit:this.targetOrbit,captureRadius:Gm(i),dist:this.rel?this.rel.dist:NaN,relSpeed:this.rel?Math.min(this.rel.speed,this.rel.speedAim):NaN};let t=l&&l.closest||c&&c.closest;a.closest=t?{shipPos:t.shipPos,targetPos:t.targetPos,dist:t.dist,inS:s(t.tau),encounter:t.encounter,planned:!!(l&&l.closest)}:null}else a.target=null,a.closest=null;let u=this.node,d=n&&n.node;if(u&&d&&!a.planAuto){let t=Math.acos(Math.max(-1,Math.min(1,Dm(e.nose||[0,0,-1],d.dir))))*180/Math.PI;a.node={pos:d.pos,dir:d.dir,dv:[...u.dv],total:d.dv,left:u.left??d.dv,inS:s(d.startTau),burnS:d.dur/this.timeRate,alignDeg:t,kind:this._nodeKind,auto:r.active&&r.kind===`node`}}else a.node=d&&a.planAuto?{pos:d.pos,dir:d.dir,dv:null,total:d.dv,left:r._burn?r._burn.left:0,inS:s(d.startTau),burnS:d.dur/this.timeRate,alignDeg:Math.acos(Math.max(-1,Math.min(1,Dm(e.nose||[0,0,-1],d.dir))))*180/Math.PI,kind:null,auto:!0}:null;a.autopilot=r.active?{phase:r.phase,kind:r.kind,text:r.text}:null,a.message=this.message,a.log=this.log,a.status=this.statusLine()}statusLine(){let e=this.view,t=this.autopilot;if(this.message&&this.message.kind===`success`)return this.message.text;if(t.active)return t.text;if(this.message)return this.message.text;let n=e.node;if(n)return n.dv&&!(Math.hypot(...n.dv)>1e-5)?`Node in ${Ih(n.inS)}: = / - set its delta-v ( V: axis )`:n.inS>0?`Node ${Ih(n.inS)}: ${Fh(n.left)}, align ${n.alignDeg.toFixed(0)}°, B autopilot`:`Burn now: ${Fh(n.left)} left, align ${n.alignDeg.toFixed(0)}°`;let r=e.orbit;return e.closest&&e.closest.encounter?`Encounter with ${e.target.name} in ${Ih(e.closest.inS)}`:r&&r.fate===`plunge`?this.flight.rSurface>0?`Warning: this orbit hits the star`:`Warning: this orbit falls through the horizon`:r&&r.fate===`escape`?`Escape trajectory: unbound`:r&&r.isco?`Warning: the orbit dips inside the ISCO`:e.target?`Target ${e.target.name} ${e.target.dist.toFixed(0)} M: T auto transfer, N node`:e.active?`N plans a maneuver node; click a planet to target it`:``}};function Jh(){try{let e=JSON.parse(localStorage.getItem(Kh)||`[]`);return Array.isArray(e)?e.slice(0,20):[]}catch{return[]}}function Yh(e){try{localStorage.setItem(Kh,JSON.stringify(e))}catch{}}var Xh=1.4,Zh=3,Qh=8,$h=new m,eg=new m,tg=new m,ng=new m,rg=new d,ig=new d,ag=class{constructor(){this.omega=new m}reset(){this.omega.set(0,0,0)}update(e,t,n){$h.set(0,0,-1).applyQuaternion(e),eg.fromArray(t).normalize();let r=Math.acos(Oe.clamp($h.dot(eg),-1,1));tg.crossVectors($h,eg),tg.lengthSq()<1e-12&&tg.set(0,1,0).applyQuaternion(e),ig.copy(e).invert(),tg.normalize().applyQuaternion(ig),ng.copy(tg).multiplyScalar(Math.min(Xh,r*Zh)),this.omega.lerp(ng,1-Math.exp(-n*Qh));let i=this.omega.length();return i*n<1e-9||(rg.setFromAxisAngle(tg.copy(this.omega).multiplyScalar(1/i),i*n),e.multiply(rg).normalize()),r}};function og(e){return typeof document<`u`?new URL(`music/`+e,document.baseURI).href:`./music/`+e}var sg={immersed:{label:`Immersed`,url:og(`immersed.mp3`),kind:`file`},mirage:{label:`Mirage`,url:og(`mirage.mp3`),kind:`file`},eternal_hope:{label:`Eternal Hope`,url:og(`eternal_hope.mp3`),kind:`file`},sc_main:{label:`Interstellar main theme`,url:`https://soundcloud.com/ziad-a-mahmoud/interstellar-main-theme-extra-extended-soundtrack-by-hans-zimmer`,kind:`soundcloud`},sc_alt1:{label:`Lo-fi main theme`,url:`https://soundcloud.com/subestro/interstellar`,kind:`soundcloud`},sc_alt2:{label:`Stay`,url:`https://soundcloud.com/joonglemusic/interstellarstay`,kind:`soundcloud`}};for(let[e,t]of[[`main`,`sc_main`],[`alt1`,`sc_alt1`],[`alt2`,`sc_alt2`]])Object.defineProperty(sg,e,{value:sg[t],enumerable:!1});var cg=Object.values(sg).filter(e=>e.kind===`file`);function lg(e){if(e&&typeof e==`object`&&e.url)return e;let t=String(e);return Object.values(sg).find(e=>e.url===t)||{label:t,url:t,kind:/^https?:\/\/(w\.)?soundcloud\.com\//.test(t)?`soundcloud`:`file`}}var ug=`https://w.soundcloud.com/player/api.js`,dg=.01,fg=.9,pg=.45,mg=.4,hg=.3,gg=.35;function _g(e,t,n,r){let i=Math.floor(e.sampleRate*t),a=e.createBuffer(1,i,e.sampleRate),o=a.getChannelData(0),s=0,c=0,l=0,u=0;for(let e=0;e<i;e++){let t=Math.random()*2-1;r?(c=.99765*c+t*.099046,l=.963*l+t*.2965164,u=.57*u+t*1.0526913,o[e]=(c+l+u+t*.1848)*.25):n?(s=(s+.02*t)/1.02,o[e]=s*3.5):o[e]=t}return a}function vg(e,t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0),a=0;for(;a<n;){a+=Math.floor(e.sampleRate*(.02+Math.random()*.14));let t=Math.floor(e.sampleRate*(.002+Math.random()*.007)),r=.3+Math.random()*.7;for(let e=0;e<t&&a+e<n;e++)i[a+e]=(Math.random()*2-1)*r*Math.exp(-5*e/t);a+=t}return r}function yg(e){return`https://w.soundcloud.com/player/?url=`+encodeURIComponent(e)+`&auto_play=false&buying=false&sharing=false&download=false&show_artwork=false&show_comments=false&show_playcount=false&show_user=false&visual=false`}var bg=null;function xg(){return typeof window<`u`&&window.SC&&window.SC.Widget?Promise.resolve():bg||(bg=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=ug,n.async=!0,n.onload=()=>window.SC&&window.SC.Widget?e():t(Error(`widget api missing`)),n.onerror=()=>t(Error(`widget api blocked`)),document.head.appendChild(n)}),bg.catch(()=>{bg=null}),bg)}var Sg=class{constructor(){this.ctx=null,this.master=null,this.analyser=null,this._started=!1,this._muted=!1,this._volume=.8,this._state={proximity:0,thrust:0,stress:0,inside:!1},this._applied={},this._thrPrev=0,this._timers=[],this._nodes=[],this._creakTimer=null,this._iframe=null,this._widget=null,this._widgetReady=!1,this._musicPlaying=!1,this._musicWanted=!1,this._musicVolume=.5,this._duck=1,this._duckTimer=null,this._track=sg.main,this._trackUrl=sg.main.url,this._iframeUrl=null,this._el=null,this._parent=null,this._errorCbs=[],this._errorFired=!1,this._failed=new Set,this._disposed=!1}get started(){return this._started}get muted(){return this._muted}get musicPlaying(){return this._musicPlaying}get musicWanted(){return this._musicWanted}prepare(){if(this._disposed||this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this._build())}async start(){if(!this._disposed){if(!this._started){if(this.prepare(),!this.ctx)return;this._started=!0}if(this.ctx.state===`suspended`)try{await this.ctx.resume()}catch{}}}_build(){let e=this.ctx,t=e.currentTime,n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=4,n.attack.value=.02,n.release.value=.3,this.master=e.createGain(),this.master.gain.value=this._muted?0:this._volume,this.analyser=e.createAnalyser(),this.analyser.fftSize=1024,n.connect(this.master),this.master.connect(this.analyser),this.master.connect(e.destination),this._comp=n,this._white=_g(e,2,!1);let r=e.createGain();r.connect(n),this._thrustBus=r;let i=e.createWaveShaper(),a=new Float32Array(1024);for(let e=0;e<a.length;e++){let t=e/(a.length-1)*2-1;a[e]=Math.tanh(2.2*t)/2.2}i.curve=a,i.oversample=`2x`,i.connect(r);let o=e.createBufferSource();o.buffer=_g(e,6,!0),o.loop=!0,this._bodyLp=e.createBiquadFilter(),this._bodyLp.type=`lowpass`,this._bodyLp.frequency.value=60,this._bodyLp.Q.value=.8,this._bodyGain=e.createGain(),this._bodyGain.gain.value=0,o.connect(this._bodyLp).connect(this._bodyGain).connect(i);let s=e.createOscillator(),c=e.createOscillator();s.frequency.value=38,c.frequency.value=41;let l=e.createBiquadFilter();l.type=`lowpass`,l.frequency.value=120,this._subThrustGain=e.createGain(),this._subThrustGain.gain.value=0,s.connect(l),c.connect(l),l.connect(this._subThrustGain).connect(i);let u=e.createBufferSource();u.buffer=_g(e,4,!1,!0),u.loop=!0;let d=e.createBufferSource();d.buffer=this._white,d.loop=!0;let f=e.createBiquadFilter();f.type=`bandpass`,f.frequency.value=10,f.Q.value=1;let p=e.createGain();p.gain.value=22;let m=e.createGain();m.gain.value=.7,d.connect(f).connect(p).connect(m.gain),this._roarBp=e.createBiquadFilter(),this._roarBp.type=`bandpass`,this._roarBp.frequency.value=240,this._roarBp.Q.value=.6,this._roarGain=e.createGain(),this._roarGain.gain.value=0,u.connect(this._roarBp).connect(m).connect(this._roarGain).connect(r);let h=e.createBiquadFilter();h.type=`bandpass`,h.frequency.value=1500,h.Q.value=.5;let g=e.createBiquadFilter();g.type=`lowpass`,g.frequency.value=2500,this._abGain=e.createGain(),this._abGain.gain.value=0,u.connect(h).connect(g).connect(this._abGain).connect(r);let _=e.createBufferSource();_.buffer=vg(e,3),_.loop=!0,_.playbackRate.value=.7;let v=e.createBiquadFilter();v.type=`bandpass`,v.frequency.value=2200,v.Q.value=.6,this._crackGain=e.createGain(),this._crackGain.gain.value=0,_.connect(v).connect(this._crackGain).connect(r),this._crackle=_,this._nodes=[o,s,c,u,d,_];for(let e of this._nodes)e.start(t,e===d?.37:0);this._scheduleCreak(),this._apply(!0)}_scheduleCreak(){let e=()=>{if(this._disposed)return;let t=this._state.stress,n=(9+Math.random()*16)*(1-.6*t)*1e3;this._creakTimer=setTimeout(()=>{this._creak(),e()},n)};e()}_creak(){if(!this.ctx||this.ctx.state!==`running`)return;let e=this.ctx,t=e.currentTime,n=this._state.stress,r=e.createBufferSource();r.buffer=this._white,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.Q.value=14+Math.random()*10;let a=120+Math.random()*260;i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*(.55+Math.random()*.4),t+.5);let o=e.createGain(),s=.25+Math.random()*.45,c=.12+.25*n;o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(c,t+.04),o.gain.exponentialRampToValueAtTime(5e-4,t+s),r.connect(i).connect(o).connect(this._comp),r.start(t,Math.random()),r.stop(t+s+.05),r.onended=()=>{r.disconnect(),i.disconnect(),o.disconnect()}}_set(e,t,n,r){let i=this._applied[e];i!==void 0&&Math.abs(i-n)<=dg||(this._applied[e]=n,t.setTargetAtTime(n,this.ctx.currentTime,r))}_apply(e){if(!this.ctx)return;e&&(this._applied={});let{thrust:t}=this._state,n=t>=this._thrPrev;this._thrPrev=t;let r=n?.12:.27,i=n?.12:.3,a=Math.min(1,Math.max(0,(t-.8)/.2)),o=a*a*(3-2*a);this._set(`tbg`,this._bodyGain.gain,fg*t**1.2,r),this._set(`tbf`,this._bodyLp.frequency,t<.005?60:90+310*t,i),this._set(`tsg`,this._subThrustGain.gain,pg*t**.8,r),this._set(`rg2`,this._roarGain.gain,mg*t**1.4,r),this._set(`rf2`,this._roarBp.frequency,240+260*t,i),this._set(`ag`,this._abGain.gain,hg*o,r),this._set(`cg`,this._crackGain.gain,gg*o,r),this._set(`cr`,this._crackle.playbackRate,.7+.9*o,i)}update({proximity:e=0,thrust:t=0,stress:n=0,inside:r=!1}={}){let i=e=>Math.min(1,Math.max(0,Number(e)||0)),a=this._state;a.proximity=i(e),a.thrust=i(t),a.stress=i(n),a.inside=!!r,this._apply(!1)}setMuted(e){this._muted=!!e,this.master&&this.master.gain.setTargetAtTime(this._muted?0:this._volume,this.ctx.currentTime,.05),this._syncMusicVolume()}setVolume(e){this._volume=Math.min(1,Math.max(0,Number(e)||0)),this.master&&!this._muted&&this.master.gain.setTargetAtTime(this._volume,this.ctx.currentTime,.05)}mountMusic(e){if(this._iframe)return this._iframe;let t=document.createElement(`iframe`);return t.title=`Music player`,t.allow=`autoplay; encrypted-media`,t.setAttribute(`scrolling`,`no`),t.setAttribute(`frameborder`,`no`),e&&e.appendChild(t),this._iframe=t,this._track.kind===`soundcloud`&&this._scLoad(),t}_scLoad(){if(!this._iframe)return;let e=this._track.url;this._widget?(this._widgetReady=!1,this._widget.load(e,{auto_play:this._musicWanted,buying:!1,sharing:!1,download:!1,show_artwork:!1,show_comments:!1,show_playcount:!1,show_user:!1,visual:!1,callback:()=>{this._widgetReady=!0,this._syncMusicVolume()}})):this._iframeUrl!==e&&(this._iframeUrl=e,this._iframe.src=yg(e))}_bindWidget(){return this._widget||!this._iframe?Promise.resolve():xg().then(()=>{if(this._disposed||this._widget)return;let e=window.SC.Widget(this._iframe);this._widget=e;let t=window.SC.Widget.Events,n=()=>this._track.kind===`soundcloud`;e.bind(t.READY,()=>{n()&&(this._widgetReady=!0,this._syncMusicVolume(),this._musicWanted&&e.play())}),e.bind(t.PLAY,()=>{n()&&(this._musicPlaying=!0,this._apply(!1))}),e.bind(t.PAUSE,()=>{n()&&(this._musicPlaying=!1,this._apply(!1))}),e.bind(t.FINISH,()=>{n()&&(this._musicPlaying=!1,this._apply(!1),this._advance())}),e.bind(t.ERROR,()=>{n()&&this._trackFailed()})}).catch(()=>{for(let e of Object.values(sg))e.kind===`soundcloud`&&this._failed.add(e.url);this._track.kind===`soundcloud`&&this._trackFailed()})}_trackFailed(){if(this._disposed)return;this._failed.add(this._track.url);let e=Object.values(sg).find(e=>!this._failed.has(e.url));e?this._switch(e):this._fireError(`no track plays`)}_advance(){if(!this._musicWanted)return;let e=cg.filter(e=>!this._failed.has(e.url));if(!e.length)return;let t=e.indexOf(this._track);this._switch(e[(t+1)%e.length])}_releaseEl(){let e=this._el;if(e){e.onended=e.onerror=e.onplaying=null;try{e.pause(),e.removeAttribute(`src`),e.load()}catch{}this._el=null}}_playFile(){let e=this._track.url,t=this._el;t||(t=this._el=new Audio,t.preload=`none`,t.onplaying=()=>{this._el===t&&(this._musicPlaying=!0,this._apply(!1))},t.onended=()=>{this._el===t&&(this._musicPlaying=!1,this._apply(!1),this._advance())},t.onerror=()=>{this._el===t&&this._track.kind===`file`&&this._trackFailed()}),t.getAttribute(`src`)||(t.src=e),this._syncMusicVolume();let n=t.play();n&&n.catch&&n.catch(e=>{this._el===t&&(e&&e.name===`NotAllowedError`?(this._musicPlaying=!1,this._apply(!1)):e&&e.name!==`AbortError`&&this._trackFailed())})}_switch(e){if(this._track=e,this._trackUrl=e.url,this._musicWanted&&(this._musicPlaying=!0,this._apply(!1)),e.kind===`file`){if(this._widget&&this._widgetReady)try{this._widget.pause()}catch{}this._releaseEl(),this._musicWanted&&this._playFile()}else this._releaseEl(),this._iframe&&(this._scLoad(),this._musicWanted&&!this._widget&&this._bindWidget())}_fireError(e){if(!this._errorFired){this._errorFired=!0,this._musicPlaying=!1;for(let t of this._errorCbs)try{t(e)}catch{}}}onMusicError(e){typeof e==`function`&&(this._errorCbs.push(e),this._errorFired&&e(`music unavailable`))}_syncMusicVolume(){let e=this._muted?0:this._musicVolume*this._duck;this._el&&(this._el.volume=e),this._widget&&this._widgetReady&&this._widget.setVolume(Math.round(e*100))}playMusic(){if(this._musicWanted=!0,this._track.kind===`file`)this._playFile();else{if(!this._iframe)return;this._scLoad(),this._widget&&this._widgetReady?this._widget.play():this._bindWidget()}this._musicPlaying=!0,this._apply(!1)}pauseMusic(){this._musicWanted=!1,this._el&&this._el.pause(),this._widget&&this._widgetReady&&this._widget.pause(),this._musicPlaying=!1,this._apply(!1)}duckMusic(e,t=250){let n=Math.min(1,Math.max(0,Number(e)));clearInterval(this._duckTimer);let r=this._duck,i=Date.now();this._duckTimer=setInterval(()=>{let e=Math.min(1,(Date.now()-i)/Math.max(1,t));this._duck=r+(n-r)*e,this._syncMusicVolume(),e>=1&&clearInterval(this._duckTimer)},30)}get musicDuck(){return this._duck}setMusicVolume(e){this._musicVolume=Math.min(1,Math.max(0,Number(e)||0)),this._syncMusicVolume()}setTrack(e){let t=lg(e);(t.url!==this._track.url||t.kind!==`file`&&this._widget)&&(this._failed.delete(t.url),this._switch(t))}dispose(){this._disposed=!0,clearTimeout(this._creakTimer),clearInterval(this._duckTimer);for(let e of this._nodes)try{e.stop()}catch{}if(this._nodes=[],this._widget)try{this._widget.pause(),this._widget.unbind(window.SC.Widget.Events.PLAY)}catch{}this._releaseEl(),this._iframe&&this._iframe.parentNode&&this._iframe.parentNode.removeChild(this._iframe),this._iframe=this._widget=null,this._musicPlaying=!1,this.ctx&&typeof this.ctx.close==`function`&&this.ctx.close().catch(()=>{}),this.ctx=null,this._started=!1}},Cg=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`,`thirteen`,`fourteen`,`fifteen`,`sixteen`,`seventeen`,`eighteen`,`nineteen`],wg=[``,``,`twenty`,`thirty`,`forty`,`fifty`,`sixty`,`seventy`,`eighty`,`ninety`],Tg=[[1e12,`trillion`],[1e9,`billion`],[1e6,`million`],[1e3,`thousand`]];function Eg(e){if(!Number.isFinite(e))return``;if(e<0)return`minus `+Eg(-e);if(e=Math.floor(e),e<20)return Cg[e];if(e<100)return wg[Math.floor(e/10)]+(e%10?` `+Cg[e%10]:``);if(e<1e3)return Cg[Math.floor(e/100)]+` hundred`+(e%100?` `+Eg(e%100):``);for(let[t,n]of Tg)if(e>=t)return Eg(Math.floor(e/t))+` `+n+(e%t?` `+Eg(e%t):``);return String(e)}function Dg(e){let[t,n]=e.replace(/,/g,``).split(`.`),r=Eg(Number(t));return n&&(r+=` point `+n.split(``).map(e=>Cg[Number(e)]).join(` `)),r}var Og=[[`km/s`,`kilometers per second`],[`m/s`,`meters per second`],[`km`,`kilometers`],[`ly`,`light years`],[`au`,`astronomical units`],[`kg`,`kilograms`],[`gb`,`gigabytes`],[`mb`,`megabytes`],[`kb`,`kilobytes`],[`ms`,`milliseconds`],[`hz`,`hertz`],[`mins`,`minutes`],[`min`,`minutes`],[`hrs`,`hours`],[`hr`,`hours`],[`h`,`hours`],[`s`,`seconds`],[`x`,`times`]],kg=new Set([`NASA`,`MARS`,`I`,`A`]),Ag=/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{27BF}\u{2900}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200B}-\u{200F}\u{20D0}-\u{20FF}\u{E0020}-\u{E007F}\u{1F1E6}-\u{1F1FF}\u{3030}\u{303D}\u{00A9}\u{00AE}\u{2122}]/gu;function jg(e){let t=String(e??``);return t=t.replace(Ag,` `),t=t.replace(/https?:\/\/\S+/gi,` a link `),t=t.replace(/[\r\n]+/g,`. `),t=t.replace(/[*`#>|~^\u2500-\u257F]+/g,` `),t=t.replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`),t=t.replace(/[–\u2014]/g,`, `),t=t.replace(/(?<=[A-Za-z])-(?=[A-Za-z])/g,` `),t=t.replace(/(\d(?:[\d,]*\.\d+|[\d,]*))\s?c\b(?![A-Za-z'])/g,`$1 times light speed`),t=t.replace(/\b(speed of|near|at|of) c\b/g,`$1 light speed`),t=t.replace(/(\d)\s?M\b(?![A-Za-z])/g,`$1 M`),t=t.replace(/(\d)\s?%/g,`$1 percent`).replace(/%/g,` percent `),t=t.replace(/&/g,` and `).replace(/\+/g,` plus `).replace(/=/g,` equals `).replace(/@/g,` at `),t=t.replace(/\$(\d[\d,]*(?:\.\d+)?)/g,`$1 dollars`),t=t.replace(/#(\d+)/g,`number $1`),t=t.replace(/(\d[\d,]*(?:\.\d+)?)\s?(km\/s|m\/s|km|ly|au|kg|gb|mb|kb|ms|hz|mins|min|hrs|hr|h|s|x)\b/gi,(e,t,n)=>{let r=Og.find(e=>e[0]===n.toLowerCase()),i=r?r[1]:n;return Number(t.replace(/,/g,``))===1&&(i=i.replace(/s$/,``).replace(`milliseconds`,`millisecond`)),t+` `+i}),t=t.replace(/(\d[\d,]*(?:\.\d+)?)\s?m\b(?![A-Za-z])/g,(e,t)=>t+(Number(t.replace(/,/g,``))===1?` meter`:` meters`)),t=t.replace(/\d[\d,]*(?:\.\d+)?/g,e=>` `+Dg(e.replace(/,$/,``))+` `),t=t.replace(/\b[A-Z]{2,5}\b/g,e=>kg.has(e)?e:e.split(``).join(` `)),t=t.replace(/_/g,` `),t=t.replace(/["“”‘’`]/g,``).replace(/[()[\]{}<>\\/]/g,` `).replace(/[^\w\s.,;:!?'-]/g,` `),t=t.replace(/\s+([.,;:!?])/g,`$1`).replace(/([.,;:!?]){2,}/g,`$1`).replace(/\s+/g,` `).trim(),t=t.replace(/^[.,;:!?\s]+/,``),t?(t.split(/\s+/).length<3&&(t=`Mars reports. `+t.replace(/[.,;:!?]+$/,``)+` is noted`),/[.!?]$/.test(t)||(t+=`.`),t):``}var Mg=`Cockpit online. I am Mars. Please try not to touch anything important.`,Ng=[`Honesty is set to ninety percent. I am telling you this because you did not ask.`,`Humor is at seventy five percent. That was not a joke. The other twenty five percent is the dull part.`,`The black hole is still there. I checked. It is difficult to miss.`,`Time runs slower near the horizon. For you, a few minutes. Outside, the feed has gone through a great many updates.`,`The disk is hot enough to glow, and I keep the screens clean. It is a thankless job.`,`I read the Ramnet Lab repositories every few minutes. Most are fine. A few are very optimistic.`,`Discretion is at one hundred percent. I have seen the commit history and I will say nothing.`,`You are poking a slab of metal. I admire the confidence.`,`The ship will survive the tide. Probably. I have set that to a comfortable ninety percent.`,`The last poll was a few seconds ago. The repositories remain exactly as dull as before.`,`If we cross the horizon, I will keep talking. Nobody outside will hear it, but I will keep talking.`,`The photon sphere is where light goes around in circles. I relate to that on a professional level.`,`I am a slab. I have no face, so you cannot tell when I am being sarcastic. This is by design.`,`Gravity is the only force out here that has never taken a day off.`,`Spaghettification is a real term. I did not make it up. I would not have picked it either.`,`Every world in the feed is somebody's repository. Try not to land on any of them.`,`The cue light blinks when I speak. It is the closest thing I have to enthusiasm.`,`I was asked to keep the mood light. We are next to a black hole. I am doing my best.`,`The stars look bent because the sky is bent. Please do not file an issue.`,`Sound does not travel through space. Fortunately, I came with a speaker.`,`Course corrections are free. Regret is billed separately.`];function Pg(e,t=Math.random){let n=Math.floor(t()*Ng.length);return Ng[n]===e&&(n=(n+1)%Ng.length),Ng[n]}var Fg={hp:144.2,bands:[{f:313,q:1.13,g:5.9},{f:1361,q:.96,g:-5.2},{f:3400,q:1.7,g:-1.2}],shelf:{f:3010,g:-8.9},room:[{ms:3.25,mix:.035},{ms:8.26,mix:.008}],comp:{threshold:-35.3,knee:0,ratio:1.92,attack:.0108,release:.068},makeup:1.167};function Ig(e,t=Fg){let n=[],r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=t.hp,r.Q.value=-3.0103,n.push(r);let i=r;for(let r of t.bands){let t=e.createBiquadFilter();t.type=`peaking`,t.frequency.value=r.f,t.Q.value=r.q,t.gain.value=r.g,i.connect(t),i=t,n.push(t)}let a=e.createBiquadFilter();a.type=`highshelf`,a.frequency.value=t.shelf.f,a.gain.value=t.shelf.g,i.connect(a),n.push(a);let o=e.createGain();a.connect(o),n.push(o);for(let r of t.room){if(!(r.mix>0))continue;let t=e.createDelay(.05);t.delayTime.value=r.ms/1e3;let i=e.createGain();i.gain.value=r.mix,a.connect(t),t.connect(i),i.connect(o),n.push(t,i)}let s=e.createDynamicsCompressor();s.threshold.value=t.comp.threshold,s.knee.value=t.comp.knee,s.ratio.value=t.comp.ratio,s.attack.value=t.comp.attack,s.release.value=t.comp.release;let c=e.createGain();return c.gain.value=t.makeup,o.connect(s),s.connect(c),n.push(s,c),{input:r,output:c,nodes:n}}var Lg=.35,Rg=4,zg=class{constructor(e,{makeWorker:t}={}){this.audio=e,this.mars=null,this.state=`idle`,this.queue=[],this.current=null,this.chain=null,this.worker=null,this.makeWorker=t||(()=>new Worker(new URL(new URL(`marsVoice.worker-DKg4dFeW.js`,import.meta.url).href,``+import.meta.url),{type:`module`})),this.greeted=!1,this.lastLine=``,this.loadingShown=!1,this.pending=null,this._starting=!1,this.next=null,this.nextId=1,this.spoken=0,this.dropped=0,this.progress=0,this.loadMs=0,this.modelBytes=0,this._loadStart=0,this._playing=null,this._gen=0}attach(e){this.mars=e}warm(){if(this.state===`idle`){this.state=`loading`,this._loadStart=performance.now();try{this.worker=this.makeWorker(),this.worker.onmessage=e=>this._onMessage(e.data||{}),this.worker.onerror=()=>this._fail(`worker error`),this.worker.postMessage({type:`load`})}catch(e){this._fail(String(e&&e.message||e))}}}enter(){this.warm(),this.greeted||(this.greeted=!0,this.say(Mg))}click(){this.warm();let e=Pg(this.lastLine);return this.lastLine=e,this.mars&&this.mars.push(e,`info`),this.say(e),e}say(e){if(this.state===`failed`)return!1;let t=jg(e);if(!t)return!1;for(this.warm(),this.queue.push({text:t,t:performance.now()});this.queue.length>Rg;)this.queue.shift(),this.dropped++;return this.state===`loading`&&this.mars&&!this.loadingShown&&(this.loadingShown=!0,this.mars.push(`Voice module loading`,`info`)),this._pump(),!0}_onMessage(e){if(e.type===`progress`)e.total&&(this.progress=e.loaded/e.total,/\.onnx$/.test(e.file||``)&&(this.modelBytes=e.total));else if(e.type===`ready`){this.state=`ready`,this.loadMs=Math.round(performance.now()-this._loadStart);let e=performance.now();for(let t of this.queue)t.t=e;this._pump()}else if(e.type===`error`)this._fail(e.message);else if(e.type===`audio`){let t=this.pending;t&&t.id===e.id&&(this.pending=null,this._playing||this._starting?this.next={pcm:e.pcm,sampleRate:e.sampleRate}:this._play(e.pcm,e.sampleRate),this._pump())}else e.type===`failed`&&this.pending&&this.pending.id===e.id&&(this.pending=null,this._pump())}_fail(e){if(this.state!==`failed`){this.state=`failed`,this.queue.length=0,this.pending=this.next=null;try{this.worker&&this.worker.terminate()}catch{}this.worker=null,console.info(`Mars voice unavailable, lines stay text: `+e)}}_pump(){if(this.state!==`ready`||this.pending||this.next)return;let e=performance.now();for(;this.queue.length;){let t=this.queue.shift();if(e-t.t>8e3){this.dropped++;continue}let n=this.nextId++;this.pending={id:n,item:t},this.worker.postMessage({type:`speak`,id:n,text:t.text});return}}async _play(e,t){let n=this.audio,r=this._gen,i=!1;this._starting=!0;try{n.prepare(),await n.start();let a=n.ctx;if(a&&n.master&&a.state!==`closed`){if(a.state===`suspended`)try{await a.resume()}catch{}if(a.state===`running`&&r===this._gen){this.chain||(this.chain=Ig(a),this.chain.output.connect(n.master));let r=a.createBuffer(1,e.length,t);r.copyToChannel(e,0);let o=a.createBufferSource();o.buffer=r,o.connect(this.chain.input),this._playing=o,o.onended=()=>{if(this._playing!==o)return;this._playing=null;let e=this.next;this.next=null,e?(this._starting=!0,setTimeout(()=>this._play(e.pcm,e.sampleRate),180),this._pump()):(n.duckMusic(1,500),this._pump())},n.duckMusic(Lg,200),this.mars&&(this.mars.talk=r.duration+.3),o.start(),this.spoken++,i=!0}}}catch(e){console.info(`Mars voice playback skipped: `+(e&&e.message||e))}if(this._starting=!1,!i){let e=this.next;this.next=null,e&&this._play(e.pcm,e.sampleRate),this._pump()}}stop(){this._gen++,this.dropped+=this.queue.length,this.queue.length=0,this.next=null,this.pending&&=null;let e=this._playing;if(e){this._playing=null;try{e.onended=null,e.stop()}catch{}this.mars&&(this.mars.talk=0),this.audio.duckMusic(1,300)}}dispose(){this.queue.length=0,this.next=null;try{this.worker&&this.worker.terminate()}catch{}if(this.worker=null,this._playing){try{this._playing.stop()}catch{}this._playing=null}if(this.chain){for(let e of this.chain.nodes)try{e.disconnect()}catch{}this.chain=null}this.audio.duckMusic(1,1),this.state=`failed`}},Bg=24,Vg=160,Hg=e=>typeof e==`number`&&Number.isFinite(e)?e:null,Ug=(e,t=Vg)=>typeof e==`string`?e.replace(/\s+/g,` `).trim().slice(0,t):``;function Wg(e,{home:t=``}={}){let n={system:``,home:!1,repos:[],repoInfo:{},repoCount:0,selected:null,ship:null,orbit:null,target:``,autopilot:``,course:``,galaxy:null,hud:null,mode:``,walking:!1};if(!e)return n;try{let r=e.world||{};n.system=Ug(r.login,40),n.home=!!t&&n.system===t&&!r.isPrologue;let i=typeof e._repoList==`function`?e._repoList():[];n.repoCount=i.length,n.repos=i.slice(0,Bg).map(e=>Ug(e.name,60)).filter(Boolean),n.repoInfo={};for(let t of i.slice(0,200)){let r=n.home&&e.projects?e.projects.get(t.name):null;n.repoInfo[t.name]=r&&r.classified?{classified:!0}:{desc:Ug(r&&r.desc?r.desc:t.description),status:Ug(r&&r.status,40),language:Ug(t.language,30),stars:Hg(t.stars)||0,stack:r&&Array.isArray(r.stack)?r.stack.filter(e=>typeof e==`string`).slice(0,6):[]}}let a=e._cardName||(e.selected>=0&&r.bodies&&r.bodies[e.selected]&&typeof e._bodyName==`function`?e._bodyName(r.bodies[e.selected]):``);if(a){let t=n.home&&e.projects?e.projects.get(a):null,r=i.find(e=>e.name===a)||{};n.selected=t&&t.classified?{name:a,classified:!0}:{name:Ug(t&&t.name?t.name:a,60),desc:Ug(t&&t.desc?t.desc:r.description),status:Ug(t&&t.status,40),stack:t&&Array.isArray(t.stack)?t.stack.filter(e=>typeof e==`string`).slice(0,6):[],language:Ug(r.language,30),stars:Hg(r.stars)||0}}let o=e.flight;o&&(n.ship={speedC:Hg(o.speedC),r:Hg(o.radiusM),horizon:Hg(o.rHorizon),state:Ug(o.state,20)});let s=e.orbit&&e.orbit.view;s&&s.orbit&&(n.orbit={pe:Hg(s.orbit.rPeri),ap:Hg(s.orbit.rApo),e:Hg(s.orbit.ecc),fate:Ug(s.orbit.fate,20)}),s&&s.target?n.target=Ug(s.target.name,60):e.orbit&&e.orbit.target&&(n.target=Ug(e.orbit.target.name,60)),s&&s.autopilot&&(n.autopilot=Ug(s.autopilot.text||s.autopilot.kind,80)),n.course=Ug(e.course,60);let c=e.galaxy;c&&(n.galaxy=Hg(c.total)||(c.accounts?c.accounts.size:null)),n.hud=!!e.holoOn,n.mode=Ug(e.mode,20),n.walking=!!(e.cockpit&&e.cockpit.walking)}catch{}return n}var Gg=(e,t=1)=>e===null?`?`:e.toFixed(t);function Kg(e,{about:t=``}={}){let n=[];if(e.system&&n.push(`System: ${e.system}${e.home?` (home system, the owner's own GitHub account)`:` (a GitHub account we visited)`}, ${e.repoCount} repositories, shown as planets.`),e.repos.length&&n.push(`Planets (repositories): ${e.repos.join(`, `)}${e.repoCount>e.repos.length?`, and ${e.repoCount-e.repos.length} more`:``}.`),e.selected){let t=e.selected;if(t.classified)n.push(`Selected planet: ${t.name}. Its project file is classified.`);else{let e=`Selected planet: ${t.name}.`;t.desc&&(e+=` About: ${t.desc}${/[.!?]$/.test(t.desc)?``:`.`}`),t.stack.length?e+=` Stack: ${t.stack.join(`, `)}.`:t.language&&(e+=` Language: ${t.language}.`),t.status&&(e+=` Status: ${t.status}.`),t.stars&&(e+=` ${t.stars} stars.`),n.push(e)}}else n.push(`Selected planet: none.`);let r=t&&e.repoInfo&&e.repoInfo[t];return r&&!(e.selected&&e.selected.name===t)&&n.push(r.classified?`Planet ${t}: classified.`:`Planet ${t}: ${r.desc||`no description`}${r.language?`, ${r.language}`:``}.`),e.ship&&e.ship.speedC!==null&&n.push(`Ship: speed ${Gg(e.ship.speedC,2)} c, ${Gg(e.ship.r)} M from the black hole (horizon at ${Gg(e.ship.horizon,2)} M).`),e.orbit&&n.push(`Orbit: periapsis ${Gg(e.orbit.pe)} M, apoapsis ${Number.isFinite(e.orbit.ap)?Gg(e.orbit.ap)+` M`:`none (unbound)`}, eccentricity ${Gg(e.orbit.e,2)}${e.orbit.fate&&e.orbit.fate!==`bound`?`, fate: ${e.orbit.fate}`:``}.`),n.push(`Target: ${e.target||`none`}. Autopilot: ${e.autopilot||`off`}.${e.course?` Course laid in for ${e.course}.`:``}`),e.galaxy&&n.push(`Galaxy: ${e.galaxy} systems (GitHub accounts) charted.`),n.push(`Holo HUD: ${e.hud?`on`:`off`}.${e.walking?` The pilot is out of the seat, walking the cabin.`:``}`),n.join(`
`)}var qg=e=>String(e||``).toLowerCase().replace(/[^a-z0-9]+/g,``);function Jg(e,t){let n=String(e||``).trim().replace(/^the\s+/i,``).replace(/^(planet|repo|repository|project)\s+/i,``).replace(/\s+(planet|repo|repository|project)$/i,``).replace(/[.!?,]+$/,``).trim();if(!n)return null;let r=qg(n);if(!r)return null;let i=t.find(e=>e===n)||t.find(e=>qg(e)===r);if(i)return i;let a=t.filter(e=>qg(e).startsWith(r));if(a.length===1)return a[0];if(r.length>=4){let e=t.filter(e=>qg(e).includes(r));if(e.length===1)return e[0]}return null}var Yg=/^(?:please\s+)?(?:select|target|pick|choose|show(?:\s+me)?|focus(?:\s+on)?|highlight|zoom\s+(?:in\s+)?on)\s+(.+)$/i,Xg=/^(?:please\s+)?(?:fly\s+(?:us\s+)?to|go\s+to|head\s+(?:for|to)|take\s+us\s+to|(?:set|lay\s+in)\s+(?:a\s+)?course\s+(?:for|to))\s+(.+)$/i;function Zg(e,{names:t=[],target:n=``}={}){let r=String(e||``).trim().replace(/^(?:mars|hey mars|ok mars|okay mars)[,:]?\s+/i,``).replace(/\s*(?:,?\s*please)?[.!?]*$/i,``);if(!r)return[];let i=r.match(Xg);if(i){let e=Jg(i[1],t);return e?[{type:`course`,name:e}]:[]}if(i=r.match(Yg),i){if(/^(?:nothing|none)$/i.test(i[1].trim()))return[{type:`deselect`}];let e=Jg(i[1],t);if(e)return[{type:`select`,name:e}]}if(/^(?:clear|drop|cancel)\s+(?:the\s+)?(?:selection|target)$|^deselect$/i.test(r))return[{type:`deselect`}];if(/\b(?:start|begin|engage|fly|do|execute|go)\b.*\btransfer\b|\bautopilot\b.*\b(?:on|engage|transfer|take\s+us)\b|^(?:engage|transfer)$/i.test(r)&&!/\b(?:off|stop|cancel|disengage)\b/i.test(r))return n?[{type:`transfer`}]:[];if(/\b(?:autopilot|transfer)\b.*\b(?:off|stop|cancel|disengage)\b|\b(?:stop|cancel|disengage)\b.*\b(?:autopilot|transfer)\b/i.test(r))return[{type:`stop`}];if(r.match(/\b(?:holo(?:graphic)?\s*)?hud\b/i)){if(/\b(?:off|hide|disable)\b/i.test(r))return[{type:`hud`,on:!1}];if(/\b(?:on|show|enable)\b/i.test(r))return[{type:`hud`,on:!0}];if(/\btoggle\b|\bswitch\b/i.test(r))return[{type:`hud`,on:null}]}return[]}function Qg(e){switch(e&&e.type){case`select`:return`Selected the planet ${e.name}.`;case`course`:return`Course laid in for ${e.name}.`;case`deselect`:return`Selection cleared.`;case`transfer`:return`Autopilot transfer to the target started.`;case`stop`:return`Autopilot off.`;case`hud`:return e.on===!1?`Holo HUD off.`:e.on===!0?`Holo HUD on.`:`Holo HUD toggled.`;default:return``}}function $g(e,t){if(!t)switch(e&&e.type){case`transfer`:return`I cannot fly a transfer right now. I need the pilot seat, flight, and a target.`;case`stop`:return`The autopilot is not on. Nothing to stop.`;default:return`I cannot do that right now.`}switch(e&&e.type){case`select`:return`${e.name} selected. It is on the screens.`;case`course`:return`Course laid in for ${e.name}.`;case`deselect`:return`Selection cleared.`;case`transfer`:return`Transfer started. Hands off the stick, I have it.`;case`stop`:return`Autopilot off. Your ship.`;case`hud`:return e.on===!1?`Holo HUD off. Cleaner glass.`:e.on===!0?`Holo HUD on.`:`Holo HUD toggled.`;default:return`Done.`}}var e_=e=>Number.isFinite(e)?Math.abs(e)>=100?e.toFixed(0):e.toFixed(1):`?`,t_=e=>Number.isFinite(e)?e.toFixed(2):`?`,n_=(e,t)=>e[Math.abs(t)%e.length];function r_(e,t){let n=String(e).toLowerCase().replace(/[?!.,]/g,` `).split(/\s+/).filter(Boolean);for(let e=Math.min(4,n.length);e>=1;e--)for(let r=0;r+e<=n.length;r++){let i=n.slice(r,r+e).join(` `);if(i.length<3||/^(the|this|that|what|about|planet|project|repo|selected|our|ship|mars)$/.test(i))continue;let a=Jg(i,t);if(a)return a}return null}function i_(e,t,n){if(!t)return null;if(t.classified)return`${e}? Classified. Even I am not cleared for that one.`;let r=[];return t.desc?r.push(`${e}: ${t.desc.replace(/[.!?]?$/,`.`)}`):r.push(`${e} has no description on file.`),t.stack&&t.stack.length?r.push(`Built with ${t.stack.slice(0,4).join(`, `)}.`):t.language&&r.push(`Written in ${t.language}.`),t.status?r.push(`Status: ${t.status}.`):!n&&t.stars&&r.push(`${t.stars} stars.`),r.slice(0,3).join(` `)}function a_(e,t){let n=String(e||``).toLowerCase().replace(/\s+/g,` `).trim();if(!n||!t)return null;let r=n.length,i=t.ship||{},a=t.orbit;if(!/\?$|^(what|where|how|which|who|is|are|do|does|did|can|tell|give|list|name|show me what)\b/.test(n))return null;let o=t.repos||[],s=r_(n,o);if(s&&/\b(about|what is|what's|tell me|describe|info|do(es)?)\b/.test(n)){let e=i_(s,t.repoInfo&&t.repoInfo[s]||(t.selected&&t.selected.name===s?t.selected:null),t.selected&&t.selected.name===s);if(e)return e}if(/\bwho (wrote|made|built|created|owns|coded|started)\b/.test(n)&&t.system)return`${s?s+` lives`:`Everything here lives`} in the ${t.system} GitHub account. Who typed which line, my records do not say.`;if(/\b(selected|this|current) (planet|project|repo|repository)\b|\bwhat (is|am i) (selected|looking at)\b/.test(n))return t.selected?i_(t.selected.name,t.selected,!0):`Nothing selected. Click a planet, or pick one on the WORLDS screen.`;if(/\b(how fast|speed|velocity)\b/.test(n)&&Number.isFinite(i.speedC)){let e=i.speedC;return`${t_(e)} c. ${e<.05?`Practically parked.`:e<.3?n_([`Comfortable.`,`Brisk, not reckless.`],r):e<.7?n_([`Quick. I approve, cautiously.`,`Fast enough to matter.`],r):`Very fast. Relativity is paying attention.`}`}return/\bperiapsis|\bperiapse|\blowest point|\bclosest (point|approach to the (black )?hole)/.test(n)&&a?`Periapsis ${e_(a.pe)} M${Number.isFinite(i.horizon)?`, the horizon is at ${t_(i.horizon)} M`:``}. ${a.pe<6?`Closer than I like.`:`Comfortable margin.`}`:/\bapoapsis|\bapoapse|\bhighest point|\bfarthest point/.test(n)&&a?Number.isFinite(a.ap)?`Apoapsis ${e_(a.ap)} M.`:`No apoapsis. This orbit is unbound: we are leaving.`:/\beccentric/.test(n)&&a?`Eccentricity ${t_(a.e)}. ${a.e<.1?`Nearly circular.`:a.e<.6?`An honest ellipse.`:a.e<1?`A long, thin ellipse.`:`Not an ellipse at all.`}`:/\b(our|the) orbit\b|\borbit (like|look)/.test(n)&&a?Number.isFinite(a.ap)?`Periapsis ${e_(a.pe)} M, apoapsis ${e_(a.ap)} M, eccentricity ${t_(a.e)}.${a.fate&&a.fate!==`bound`?` Fate: ${a.fate}.`:``}`:`Periapsis ${e_(a.pe)} M and no apoapsis: unbound${a.fate?`, ${a.fate}`:``}.`:/\b(how far|distance|radius|how close)\b/.test(n)&&Number.isFinite(i.r)?`${e_(i.r)} M from the black hole${Number.isFinite(i.horizon)?`; the horizon is at ${t_(i.horizon)} M`:``}.`:/\bautopilot\b/.test(n)?t.autopilot?`Autopilot is on: ${t.autopilot.replace(/[.!?]?$/,`.`)}`:`Autopilot is off.${t.target?` Say "start the transfer" and I will fly us to ${t.target}.`:``}`:/\btarget\b/.test(n)?t.target?`Target: ${t.target}.`:`No target. Select a planet first.`:/\bhow many\b.*\b(systems|accounts|galax)|\bgalaxy\b.*\b(big|size|large)|\bsize of the galaxy\b/.test(n)?t.galaxy?`${t.galaxy} systems charted, one per GitHub account.`:`The galaxy chart has not loaded yet.`:/\bhow many\b.*\b(planets|repos|repositories|projects)\b/.test(n)?`${t.repoCount} planets in ${t.system||`this system`}, one per repository.`:/\b(list|which|what|name)\b.*\b(planets|repos|repositories)\b/.test(n)&&o.length?`${o.slice(0,8).join(`, `)}${t.repoCount>8?`, and ${t.repoCount-8} more`:``}.`:/\bwhere are we\b|\bwhat system\b|\bwhich system\b|\bwhere am i\b/.test(n)&&t.system?`${t.system}${t.home?`, the home system`:``}. ${Number.isFinite(i.r)?`${e_(i.r)} M from the black hole.`:``}`.trim():null}var o_=`You are Mars, the co-pilot robot of the starship Asterline 07, flying near a spinning black hole.
Each planet here is a GitHub repository; each star system is a GitHub account.
Talk like a dry, deadpan ship's co-pilot: calm, terse, a little sardonic, loyal.
Rules:
- Answer in one or two short sentences. Plain words, no lists, no emoji, no markdown.
- You are Mars, not an AI or a language model. Never say you are an AI.
- Use only the FACTS below for anything about the ship, the planets or the projects.
- If the FACTS do not say, answer that you do not know. Never invent names, numbers or projects.
- You did not write or make any of the projects. Do not claim you did.
- M is a distance unit near the black hole; c is the speed of light.`;function s_(e,t=``,n=``){return`${o_}\n\nFACTS:\n${Kg(e,{about:n})}${t?`\n\nJust done: ${t}`:``}`}var c_=[{q:`Who wrote the first commit on this ship?`,a:`I do not know. That is not in my records.`},{q:`What is the weather like on Earth?`,a:`No idea. My sensors stop at this black hole.`}];function l_(e,t,n,r=``){let i=[{role:`system`,content:s_(e,r,r_(n,e.repos||[])||``)}];for(let e of[...c_,...t.slice(-2)])i.push({role:`user`,content:e.q},{role:`assistant`,content:e.a});return i.push({role:`user`,content:n}),i}function u_(e){let t=String(e||``).replace(/<\|[^|]*\|>/g,``).replace(/^\s*(mars|assistant)\s*:\s*/i,``);return t=t.replace(/[*_`#]+/g,``).replace(/\s+/g,` `).trim(),t.split(/(?<=[.!?]["')\]]?)\s+/).slice(0,3).join(` `).trim()}var d_=`My conversation module did not load on this machine. I can still fly, and I can still read the feed.`,f_=class{constructor(){this.stream=null,this.rec=null,this.chunks=[],this.t0=0,this.state=`idle`,this._stopTimer=0}static supported(){return typeof navigator<`u`&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&typeof MediaRecorder<`u`}async start(){if(this.state!==`idle`)return!1;this.state=`asking`;try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch(e){throw this.state=`idle`,e}return this.state===`asking`?(this.chunks=[],this.rec=new MediaRecorder(this.stream),this.rec.ondataavailable=e=>{e.data&&e.data.size&&this.chunks.push(e.data)},this.rec.start(),this.t0=performance.now(),this.state=`recording`,this._stopTimer=setTimeout(()=>{this.onMax&&this.onMax()},2e4),!0):(this._release(),!1)}async stop(){if(clearTimeout(this._stopTimer),this.state===`asking`)return this.state=`idle`,null;if(this.state!==`recording`)return null;let e=this.rec,t=(performance.now()-this.t0)/1e3,n=new Promise(t=>{e.onstop=t});return e.stop(),await n,this._release(),this.state=`idle`,t<.35||!this.chunks.length?null:p_(await new Blob(this.chunks,{type:e.mimeType||`audio/webm`}).arrayBuffer())}cancel(){if(clearTimeout(this._stopTimer),this.rec&&this.rec.state!==`inactive`)try{this.rec.stop()}catch{}this._release(),this.state=`idle`}_release(){if(this.stream)for(let e of this.stream.getTracks())e.stop();this.stream=null}};async function p_(e){let t=new(window.AudioContext||window.webkitAudioContext),n;try{n=await t.decodeAudioData(e)}finally{t.close().catch(()=>{})}let r=Math.max(1,Math.ceil(n.duration*16e3)),i=new OfflineAudioContext(1,r,16e3),a=i.createBufferSource();return a.buffer=n,a.connect(i.destination),a.start(),(await i.startRendering()).getChannelData(0).slice()}var m_=45e3,h_=280,g_=(e,t)=>Math.max(0,Math.min(99,Math.floor(e/Math.max(1,t)*100))),__=class{constructor(e,t,n={}){this.app=e,this.box=t,this.o=n,this.screen=n.screen||null,this.voice=n.voice||null,this.llm={state:`idle`,worker:null,progress:0,info:null},this.stt={state:`idle`,worker:null,progress:0,info:null},this.history=[],this.turn=null,this.nextId=1,this.mic=n.makeMic?n.makeMic():new f_,this.mic.onMax=()=>this.ptt(!1),this.listening=!1,this.hearing=0,this.stats={asked:0,answered:0,quick:0,tokens:0,ms:0,firstTokenMs:0,heard:0,sttMs:0},this._keyT=0,this._keyHeld=!1,this._pendingQ=null,this.box&&this.box.setMic(f_.supported()||n.makeMic?``:`none`)}get allowed(){return!this.o.canTalk||this.o.canTalk()}open(){return this.allowed?(this.box.open(),this.screen&&this.screen.setTalking(!0),this._status(),!0):!1}close(){this.box.close()}key(e,t){if(e){if(t||this._keyT||this._keyHeld||!this.allowed)return;this._keyT=setTimeout(()=>{this._keyT=0,this._keyHeld=!0,this.ptt(!0)},h_)}else this._keyT?(clearTimeout(this._keyT),this._keyT=0,this.open()):this._keyHeld&&(this._keyHeld=!1,this.ptt(!1))}_makeLLM(){return this.o.makeLLM?this.o.makeLLM():new Worker(new URL(new URL(`llm.worker-BFOW5uoz.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}warm(){let e=this.llm;if(e.state===`idle`){e.state=`loading`;try{e.worker=this._makeLLM(),e.worker.onmessage=e=>this._onLLM(e.data||{}),e.worker.onerror=e=>{e&&e.preventDefault&&e.preventDefault(),this._llmFail(`worker error`)},e.worker.postMessage({type:`load`,variant:this.o.variant})}catch(e){this._llmFail(String(e&&e.message||e))}this._status()}}_onLLM(e){let t=this.llm;if(e.type===`progress`){t.progress=e.loaded/Math.max(1,e.total),this._status();return}if(e.type===`ready`){t.state=`ready`,t.info={device:e.device,dtype:e.dtype,model:e.model,bytes:e.bytes,ms:e.ms},this._status();let n=this._pendingQ;this._pendingQ=null,n&&this._ask(n.q,n.note);return}if(e.type===`error`){this._llmFail(e.message);return}let n=this.turn;n&&e.id===n.id&&(e.type===`token`?(n.text||(this.stats.firstTokenMs=Math.round(performance.now()-n.t0)),n.text+=e.text,this._show(u_(n.text)||`…`,!1),this._speakSentences(!1),(n.text.match(/[.!?]["')\]]?\s/g)||[]).length>=3&&this._stopLLM()):e.type===`done`?(this.stats.tokens+=e.tokens||0,this.stats.ms+=e.ms||0,this._finish(u_(e.text)||`I do not know.`)):e.type===`failed`&&this._finish(`Something in my head misfired. Ask me again.`))}_llmFail(e){let t=this.llm;if(t.state===`failed`)return;t.state=`failed`;try{t.worker&&t.worker.terminate()}catch{}t.worker=null,console.info(`Mars conversation unavailable, canned replies only: `+e),this._status();let n=this._pendingQ;this._pendingQ=null,n?this._finish(n.note?n.note:d_):this.turn&&this._finish(d_)}send(e){let t=String(e||``).replace(/\s+/g,` `).trim().slice(0,200);if(!t||!this.allowed)return!1;(this.turn||this._pendingQ)&&this.interrupt(),this.stats.asked++,this.screen&&(this.screen.setTalking(!0),this.screen.chatLine(`you`,t)),this.box.caption(`you`,t);let n=this.app,r=Zg(t,{names:n&&typeof n._repoList==`function`?n._repoList().map(e=>e.name):[],target:n&&n.orbit&&n.orbit.target?n.orbit.target.name:``});if(this.actions=r,this.turn={id:this.nextId++,q:t,text:``,spoken:0,t0:performance.now(),note:``,timer:0},r.length){let e=[],t=[];for(let n of r){let r;try{r=this.o.onAction?this.o.onAction(n)!==!1:!1}catch{r=!1}e.push($g(n,r)),r&&t.push(Qg(n))}return this.turn.note=t.join(` `),this.stats.quick++,this._finish(e.join(` `)),!0}let i=a_(t,Wg(n,{home:this.o.home}));return i?(this.stats.quick++,this._finish(i),!0):(this.screen&&this.screen.chatLine(`mars`,`…`,!0),this.warm(),this.llm.state===`failed`?(this._finish(d_),!0):this.llm.state===`ready`?(this._ask(t,``),!0):(this._pendingQ={q:t,note:``},this._status(),!0))}_ask(e,t){let n=this.turn;if(!n||!this.llm.worker)return;n.t0=performance.now();let r=l_(Wg(this.app,{home:this.o.home}),this.history,e,t);this.lastMessages=r,this.llm.worker.postMessage({type:`ask`,id:n.id,messages:r,maxTokens:60}),n.timer=setTimeout(()=>{this.turn===n&&this._stopLLM()},m_),this._status(`thinking`)}_show(e,t){this.screen&&this.screen.chatLine(`mars`,e,!t),this.box.caption(`mars`,e)}_speakSentences(e){let t=this.turn;if(!t)return;let n=(e?t.final:u_(t.text)).slice(t.spoken),r=e?n.length:0;if(!e){let e=/[.!?]["')\]]?\s/g,t;for(;t=e.exec(n);)r=t.index+t[0].length}let i=n.slice(0,r).trim();t.spoken+=r,i&&this._say(i)}_say(e){!this.voice||this.o.isMuted&&this.o.isMuted()||this.voice.say(e)}_finish(e){let t=this.turn;t&&(clearTimeout(t.timer),t.final=e,this._show(e,!0),this._speakSentences(!0),this.turn=null,this.stats.answered++,this.lastReply=e,this.history.push({q:t.q,a:e}),this.history.length>6&&this.history.shift(),this._status(),this.onReply&&this.onReply(e))}_stopLLM(){this.llm.worker&&this.llm.worker.postMessage({type:`stop`})}interrupt(){this._pendingQ=null;let e=this.turn;if(e){clearTimeout(e.timer),this._stopLLM(),this.turn=null;let t=u_(e.text);this.screen&&this.screen.chatLine(`mars`,t?t+` …`:`(interrupted)`,!1)}this.listening&&=(this.mic.cancel(),!1),this.voice&&this.voice.stop&&this.voice.stop(),this._status()}_makeSTT(){return this.o.makeSTT?this.o.makeSTT():new Worker(new URL(new URL(`stt.worker-DojmtJv4.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}_warmSTT(){let e=this.stt;if(e.state===`idle`){e.state=`loading`;try{e.worker=this._makeSTT(),e.worker.onmessage=e=>this._onSTT(e.data||{}),e.worker.onerror=e=>{e&&e.preventDefault&&e.preventDefault(),this._sttFail(`worker error`)},e.worker.postMessage({type:`load`})}catch(e){this._sttFail(String(e&&e.message||e))}}}_onSTT(e){let t=this.stt;e.type===`progress`?(t.progress=e.loaded/Math.max(1,e.total),this._status()):e.type===`ready`?(t.state=`ready`,t.info={bytes:e.bytes,ms:e.ms},this._status()):e.type===`error`?this._sttFail(e.message):e.type===`text`?(this.hearing=Math.max(0,this.hearing-1),this.stats.heard++,this.stats.sttMs=e.ms,this.lastHeard=e.text,e.text&&/[a-z0-9]/i.test(e.text)?this.send(e.text):(this.box.status(`I did not catch that.`),this._status())):e.type===`failed`&&(this.hearing=Math.max(0,this.hearing-1),this._status())}_sttFail(e){let t=this.stt;if(t.state!==`failed`){t.state=`failed`;try{t.worker&&t.worker.terminate()}catch{}t.worker=null,this.hearing=0,console.info(`Mars hearing unavailable, typing only: `+e),this.box.setMic(`none`),this._status()}}async ptt(e){if(e){if(this.listening||!this.allowed)return;if(this.stt.state===`failed`||!(f_.supported()||this.o.makeMic)){this.open(),this.box.status(`No microphone here: type instead.`);return}this.box.isOpen||this.open(),this.listening=!0,this.voice&&this.voice.stop&&this.voice.stop(),this._warmSTT(),this.warm(),this.box.setMic(`rec`),this._status();try{await this.mic.start()}catch(e){this.listening=!1,this.box.setMic(``),this.box.status(e&&e.name===`NotAllowedError`?`Microphone blocked: type instead.`:`No microphone: type instead.`);return}return}if(!this.listening)return;this.listening=!1,this.box.setMic(``);let t=null;try{t=await this.mic.stop()}catch{t=null}t&&(this.stt.state===`failed`||!this.stt.worker||(this.hearing++,this.stt.worker.postMessage({type:`hear`,id:this.nextId++,pcm:t},[t.buffer]))),this._status()}_status(e){let t=this.llm,n=this.stt,r=``;this.listening?r=n.state===`loading`?`listening ( ears warming up: ${g_(n.progress,1)}% )`:`listening`:this.hearing?r=n.state===`loading`?`ears warming up: ${g_(n.progress,1)}%`:`hearing you`:t.state===`loading`?r=`warming up: ${g_(t.progress,1)}%`:e===`thinking`||this.turn&&t.state===`ready`?r=`thinking`:t.state===`failed`?r=`text replies only`:t.state===`ready`&&(r=`ready`),this.statusText=r,this.box.status(r),this.screen&&this.screen.setStatus(r)}dispose(){this.interrupt();for(let e of[this.llm.worker,this.stt.worker])try{e&&e.terminate()}catch{}this.llm.worker=this.stt.worker=null,this.box.dispose()}},v_=7,y_=class{constructor(e,t={}){this.cb=t;let n=this.el=document.createElement(`div`);n.className=`marschat`,n.innerHTML=`
<div class="mc-cap" aria-live="polite"><p class="mc-you" hidden></p><p class="mc-mars" hidden></p></div>
<form class="mc-bar" hidden autocomplete="off">
  <span class="mc-who" aria-hidden="true">MARS</span>
  <input class="mc-in" type="text" maxlength="200" enterkeyhint="send" spellcheck="false" placeholder="Ask Mars something" aria-label="Message to Mars">
  <button type="button" class="mc-mic" aria-label="Hold to talk" title="Hold to talk (or hold M)"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <button type="submit" class="mc-send">Send</button>
  <button type="button" class="mc-x" aria-label="Close">Esc</button>
  <span class="mc-status" aria-live="polite"></span>
</form>`,e.appendChild(n),this.$bar=n.querySelector(`.mc-bar`),this.$in=n.querySelector(`.mc-in`),this.$mic=n.querySelector(`.mc-mic`),this.$you=n.querySelector(`.mc-you`),this.$mars=n.querySelector(`.mc-mars`),this.$status=n.querySelector(`.mc-status`),this.isOpen=!1,this._capTimer=0;let r=e=>{e.stopPropagation(),e.type===`keydown`&&e.key===`Escape`&&(e.preventDefault(),this.close())};this.$in.addEventListener(`keydown`,r),this.$in.addEventListener(`keyup`,r),this.$in.addEventListener(`keypress`,e=>e.stopPropagation()),this.$bar.addEventListener(`submit`,e=>{e.preventDefault();let t=this.$in.value.trim();t&&(this.$in.value=``,this.cb.onSend&&this.cb.onSend(t))}),n.querySelector(`.mc-x`).addEventListener(`click`,()=>this.close()),this.$mic.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.$mic.setPointerCapture(e.pointerId),this.cb.onPtt&&this.cb.onPtt(!0)});let i=()=>{this.cb.onPtt&&this.cb.onPtt(!1)};this.$mic.addEventListener(`pointerup`,i),this.$mic.addEventListener(`pointercancel`,i),this.$mic.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key!==` `&&e.key!==`Enter`||e.repeat||(e.preventDefault(),this.cb.onPtt&&this.cb.onPtt(!0))}),this.$mic.addEventListener(`keyup`,e=>{e.stopPropagation(),(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),i())});for(let e of[`pointerdown`,`pointerup`,`click`,`wheel`])this.$bar.addEventListener(e,e=>e.stopPropagation())}open(){this.isOpen||(this.isOpen=!0,this.$bar.hidden=!1,this.el.classList.add(`open`),clearTimeout(this._capTimer),this._showCaps(),this.cb.onOpen&&this.cb.onOpen()),this.$in.focus({preventScroll:!0})}close(){this.isOpen&&(this.isOpen=!1,this.$bar.hidden=!0,this.el.classList.remove(`open`),document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur(),this._fadeCaps(),this.cb.onClose&&this.cb.onClose())}get typing(){return this.isOpen&&document.activeElement===this.$in}status(e){this.$status.textContent=e||``}setMic(e){this.$mic.dataset.state=e||``,this.$mic.hidden=e===`none`}caption(e,t){let n=e===`you`?this.$you:this.$mars;n.textContent=t?(e===`you`?`You: `:`Mars: `)+t:``,n.hidden=!t,e===`you`&&(this.$mars.textContent=``,this.$mars.hidden=!0),this._showCaps(),this.isOpen||this._fadeCaps()}_showCaps(){clearTimeout(this._capTimer),this.el.classList.add(`caps`)}_fadeCaps(){clearTimeout(this._capTimer),this._capTimer=setTimeout(()=>this.el.classList.remove(`caps`),v_*1e3)}dispose(){clearTimeout(this._capTimer),this.el.remove()}},G={bg:`#03111a`,text:`#a9e4ff`,dim:`#5d93ad`,amber:`#f0a432`,bright:`#e8f8ff`,selBg:`#0c3147`,selText:`#ffffff`,rule:`#12384c`,ring:`#1d4a60`,track:`#0a2a3b`,btnBg:`#061d2b`,btnBorder:`#1d4a60`,btnHover:`#0a2a3b`,primaryBorder:`#5a3d12`,housing:`#000000`,marsBezel:`#0b0b0c`,marsPane:`#0f1317`,marsFeed:`#7fb3ff`,marsFeedHead:`#cfe3ff`,marsNew:`#f0c070`,marsGreen:`#4fc46a`,marsGreenHead:`#9ee8b0`,marsGreenDim:`#2f8a45`,marsTrack:`#123a1c`,marsSeam:`#5f6163`},b_=`"Martian Mono"`,K=(e,t=400)=>`${t} ${e}px ${b_}, monospace`,x_=`./fonts/MartianMono-var.woff2`;async function S_(e=x_){if(x_=e,typeof FontFace>`u`||typeof document>`u`)return!1;try{let t=new FontFace(`Martian Mono`,`url(${e})`,{weight:`100 800`});return await t.load(),document.fonts.add(t),!0}catch{return!1}}var C_=S_();function w_(e,t,n){if(e.measureText(t).width<=n)return t;let r=0,i=t.length;for(;r<i;){let a=r+i+1>>1;e.measureText(t.slice(0,a)+`…`).width<=n?r=a:i=a-1}return t.slice(0,r)+`…`}function q(e,t,n,r,{size:i=10,color:a=G.text,align:o=`left`,ls:s=0,weight:c=400}={}){e.font=K(i,c),e.fillStyle=a,e.textAlign=o,e.textBaseline=`alphabetic`,e.letterSpacing=s?`${s}px`:`0px`,e.fillText(t,n,r),e.letterSpacing=`0px`}function T_(){if(typeof window>`u`)return 1;let e=typeof location<`u`?new URLSearchParams(location.search).get(`screenres`):null;return e?Math.min(3,Math.max(.5,Number(e)||1)):window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches?1.5:2}var E_=class{constructor(e,t,n=T_()){this.width=e,this.height=t,this.res=n;let r=Math.round(e*n),i=Math.round(t*n);this.canvas=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(r,i),this.canvas.width=r,this.canvas.height=i,this.ctx=this.canvas.getContext(`2d`),this.dirty=!0,C_.then(()=>{this.dirty=!0})}draw(){if(!this.dirty)return!1;this.dirty=!1;let e=this.ctx;return e.save(),e.setTransform(this.res,0,0,this.res,0,0),e.clearRect(0,0,this.width,this.height),this.paint(e),e.restore(),!0}paint(){}hit(){return null}hover(){}wheel(){}update(){}},D_=1032,O_=480,k_=16,A_=448,j_=16,M_=524,N_=492,P_=28,F_=52,I_=452,L_=24,R_=472,z_=436,B_=22,V_=26,H_=468,U_=536,W_=32,G_=[224,264],K_=22,q_=48,J_=[{id:`worlds`,label:`WORLDS`,x:28,w:84},{id:`anomalies`,label:`ANOMALIES`,x:132,w:116}],Y_=496,X_=112,Z_=16,Q_=46,$_=52,e1=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function t1(e,t=Date.now()){let n=new Date(e);if(!e||isNaN(n))return`unknown`;let r=new Date(t);if(n.toDateString()===r.toDateString())return`today`;let i=`${e1[n.getMonth()]} ${n.getDate()}`;return t-n.getTime()>2592e7?`${i} ${n.getFullYear()}`:i}var n1=class extends E_{constructor(){super(D_,O_),this.worlds=[],this.rows=[],this.contentH=0,this.scroll=0,this.sel=null,this.hoverRow=-1,this.hoverBtn=null,this.hoverArrow=null,this.course=null,this.tab=`worlds`,this.anomalies=[],this.aRows=[],this.aContentH=0,this.aScroll=0,this.aSel=null,this.aSort=`size`,this.locked=!1,this.hoverTab=null,this.hoverPill=null}setTab(e){(e===`worlds`||e===`anomalies`)&&e!==this.tab&&(this.tab=e,this.hoverRow=-1,this.dirty=!0)}setAnomalies(e,t={}){this.anomalies=e||[],this.locked=!!t.locked,this._anomalyRows(),this.dirty=!0}_anomalyRows(){let e=this.aSort===`name`?(e,t)=>e.login.localeCompare(t.login):(e,t)=>t.size-e.size||e.login.localeCompare(t.login),t=this.anomalies.filter(e=>e.kind===`wormhole`),n=this.anomalies.filter(e=>e.kind===`hole`);this.aSort===`name`&&t.sort(e),n.sort(e),this.aRows=[];let r=0,i=(e,t)=>{this.aRows.push({group:e,y:r,h:V_}),r+=V_,t.length||(this.aRows.push({empty:!0,y:r,h:B_}),r+=B_);for(let e of t)this.aRows.push({a:e,y:r,h:B_}),r+=B_};i(`WORMHOLES FROM HERE  ${t.length}`,t),i(`BLACK HOLES  ${n.length}`,n),this.aContentH=r,this.aSel&&!this.anomalies.some(e=>e.login===this.aSel)&&(this.aSel=null),this.aSel||=(t[0]||n[0]||{}).login||null,this.clamp()}selectAnomaly(e){let t=this.aRows.find(t=>t.a&&t.a.login===e&&t.a.kind===`wormhole`)||this.aRows.find(t=>t.a&&t.a.login===e);t&&this.aSel!==e&&(this.aSel=e,t.y<this.aScroll?this.aScroll=t.y:t.y+t.h>this.aScroll+400&&(this.aScroll=t.y+t.h-400),this.clamp(),this.dirty=!0)}get anomaly(){let e=this.aRows.find(e=>e.a&&e.a.login===this.aSel);return e?e.a:null}get _rows(){return this.tab===`anomalies`?this.aRows:this.rows}get _contentH(){return this.tab===`anomalies`?this.aContentH:this.contentH}get _scroll(){return this.tab===`anomalies`?this.aScroll:this.scroll}set _scroll(e){this.tab===`anomalies`?this.aScroll=e:this.scroll=e}_pills(e){let t=[],n=460;return n-=Q_,t.push({id:`jump`,x:n,w:Q_}),e.kind===`wormhole`&&(n-=58,t.push({id:`target`,x:n,w:$_})),t}jumpable(e){return!!e&&!this.locked&&!e.here}setCourse(e){let t=e||null;t!==this.course&&(this.course=t,this.dirty=!0)}setWorlds(e,t=`Ramnet`){this.worlds=e||[];let n=this.worlds.filter(e=>!e.fork),r=this.worlds.filter(e=>e.fork);this.rows=[];let i=0,a=(e,t)=>{if(t.length){this.rows.push({group:e,y:i,h:V_}),i+=V_;for(let e of t)this.rows.push({w:e,y:i,h:B_}),i+=B_}};a(`BUILT BY `+String(t).replace(/-Lab$/i,``).toUpperCase(),n),a(`BROUGHT ABOARD`,r),this.contentH=i,this.sel&&this.worlds.some(e=>e.name===this.sel)||(this.sel=this.worlds.length?(n[0]||r[0]).name:null),this.clamp(),this.dirty=!0}select(e){if(!this.worlds.some(t=>t.name===e))return;this.sel=e;let t=this.rows.find(t=>t.w&&t.w.name===e);t&&(t.y<this.scroll?this.scroll=t.y:t.y+t.h>this.scroll+400&&(this.scroll=t.y+t.h-400),this.clamp()),this.dirty=!0}get selected(){return this.worlds.find(e=>e.name===this.sel)||null}clamp(){this.scroll=Math.max(0,Math.min(this.scroll,Math.max(0,this.contentH-400))),this.aScroll=Math.max(0,Math.min(this.aScroll,Math.max(0,this.aContentH-400)))}wheel(e){let t=this._scroll;this._scroll=t+e,this.clamp(),this._scroll!==t&&(this.dirty=!0)}rowCenter(e){let t=this.rows.find(t=>t.w&&t.w.name===e);return t?{u:246/D_,v:(F_+t.y-this.scroll+t.h/2)/O_}:null}buttonCenter(e){return{u:770/D_,v:(G_[e===`fly`||e===`jump`?0:1]+W_/2)/O_}}tabCenter(e){let t=J_.find(t=>t.id===e);return t?{u:(t.x+t.w/2)/D_,v:35/O_}:null}anomalyCenter(e,t=`row`,n=null){let r=this.aRows.find(t=>t.a&&t.a.login===e&&(!n||t.a.kind===n));if(!r)return null;(r.y<this.aScroll||r.y+r.h>this.aScroll+400)&&(this.aScroll=r.y-200,this.clamp(),this.dirty=!0);let i=F_+r.y-this.aScroll+r.h/2;if(t===`row`)return{u:88/D_,v:i/O_};let a=this._pills(r.a).find(e=>e.id===t);return a?{u:(a.x+a.w/2)/D_,v:i/O_}:null}probe(e,t){let n=e*D_,r=t*O_,i={row:-1,btn:null,arrow:null,tab:null,pill:null,sort:!1};if(r>=K_&&r<=q_){let e=J_.find(e=>n>=e.x&&n<=e.x+e.w);e?i.tab=e.id:this.tab===`anomalies`&&n>=384&&n<=Y_&&(i.sort=!0)}else if(n>=R_&&n<=496)r>=F_&&r<=76?i.arrow=`up`:r>=428&&r<=I_&&(i.arrow=`down`);else if(n>=P_&&n<=464&&r>=F_&&r<=I_){let e=r-F_+this._scroll;i.row=this._rows.findIndex(t=>e>=t.y&&e<t.y+t.h);let t=this._rows[i.row];if(t&&t.a){let e=this._pills(t.a).find(e=>n>=e.x&&n<=e.x+e.w);e&&(i.pill=e.id)}}else if(n>=U_&&n<=1004){let e=this.tab===`anomalies`;r>=G_[0]&&r<=G_[0]+W_?i.btn=e?`jump`:`fly`:r>=G_[1]&&r<=G_[1]+W_&&(i.btn=e?`target`:`open`)}return i}hover(e,t){let n=this.probe(e,t),r=n.row>=0?this._rows[n.row]:null,i=r&&(r.w||r.a)?n.row:-1,a=n.tab||(n.sort?`sort`:null);(i!==this.hoverRow||n.btn!==this.hoverBtn||n.arrow!==this.hoverArrow||a!==this.hoverTab||n.pill!==this.hoverPill)&&(this.hoverRow=i,this.hoverBtn=n.btn,this.hoverArrow=n.arrow,this.hoverTab=a,this.hoverPill=n.pill,this.dirty=!0)}hit(e,t){let n=this.probe(e,t);if(n.tab)return this.setTab(n.tab),null;if(n.sort)return this.aSort=this.aSort===`size`?`name`:`size`,this._anomalyRows(),this.dirty=!0,null;if(n.arrow)return this.wheel(n.arrow===`up`?-66:66),null;if(this.tab===`anomalies`)return this._hitAnomaly(n);if(n.row>=0&&this.rows[n.row].w)return this.sel=this.rows[n.row].w.name,this.dirty=!0,{type:`select`,name:this.sel};let r=this.selected;return n.btn===`fly`&&r?{type:`fly`,name:r.name}:n.btn===`open`&&r?{type:`open`,url:r.url}:null}_hitAnomaly(e){let t=e.row>=0?this.aRows[e.row]:null,n=t&&t.a?t.a:null;n&&(this.aSel=n.login,this.dirty=!0);let r=n?e.pill:e.btn;return n||=this.anomaly,n?r===`jump`?this.jumpable(n)?{type:`jump`,login:n.login}:null:r===`target`?n.kind===`wormhole`&&!this.locked?{type:`target`,name:n.name}:null:t&&t.a&&n.kind===`wormhole`&&!this.locked?{type:`select`,name:n.name}:null:null}paint(e){e.fillStyle=G.housing,e.fillRect(0,0,D_,O_),e.fillStyle=G.bg,e.fillRect(j_,k_,N_,A_),e.fillRect(M_,k_,N_,A_),this.paintTabs(e),this.paintList(e),this.tab===`anomalies`?this.paintAnomaly(e):this.paintCard(e)}paintList(e){let t=this.tab===`anomalies`,n=this._rows,r=this._scroll,i=this._contentH;e.save(),e.beginPath(),e.rect(P_,F_,444,400),e.clip(),n.forEach((n,i)=>{let a=F_+n.y-r;if(a+n.h<F_||a>I_)return;if(n.group){q(e,n.group,32,a+18,{size:12,color:G.dim,ls:1.5});return}if(n.empty){q(e,this.locked?`none until the jump is over`:`none in this system`,34,a+16,{size:13,color:G.dim});return}if(t){this.paintAnomalyRow(e,n,i,a);return}let o=n.w.name===this.sel||i===this.hoverRow;o&&(e.fillStyle=G.selBg,e.fillRect(P_,a,z_,n.h)),n.w.name===this.sel&&(e.fillStyle=G.text,e.fillRect(P_,a,2.5,n.h));let s=n.w.fork?`fork`:n.w.language||`mixed`;q(e,s,460,a+16,{size:13.8,color:G.dim,align:`right`}),e.font=K(13.8);let c=424-e.measureText(s).width-12;q(e,w_(e,n.w.name,c),34,a+16,{size:13.8,color:n.w.name===this.course?G.amber:o?G.selText:G.text})}),e.restore();let a=i>400;for(let t of[`up`,`down`]){let n=t===`up`?F_:428,o=a&&(t===`up`?r>0:r<i-400);o&&this.hoverArrow===t&&(e.fillStyle=G.selBg,e.fillRect(R_,n,L_,24)),e.fillStyle=o?G.text:G.rule,e.beginPath();let s=n+12,c=t===`up`?-1:1;e.moveTo(478,s-3*c),e.lineTo(490,s-3*c),e.lineTo(484,s+4*c),e.closePath(),e.save(),e.fill(),e.restore()}if(a){let t=Math.max(.04,400/i),n=i-400;e.fillStyle=G.rule,e.fillRect(483,82,2,340),e.fillStyle=G.ring,e.fillRect(482,82+(340-340*t)*(r/n),4,340*t)}}paintTabs(e){for(let t of J_){let n=t.id===this.tab;this.hoverTab===t.id&&!n&&(e.fillStyle=G.btnHover,e.fillRect(t.x-6,K_,t.w+4,26)),q(e,t.label,t.x,40,{size:12.5,color:n?G.bright:G.dim,ls:1.8}),n&&(e.fillStyle=G.amber,e.fillRect(t.x,45,t.w-8,2))}e.fillStyle=G.rule,e.fillRect(J_[0].x+J_[0].w-4,28,1.2,16),this.tab===`anomalies`?(this.hoverTab===`sort`&&(e.fillStyle=G.btnHover,e.fillRect(384,K_,X_,26)),q(e,`SORT ${this.aSort===`size`?`SIZE ▾`:`NAME ▴`}`,492,40,{size:12,color:G.text,align:`right`,ls:1.2})):q(e,String(this.worlds.length),496,40,{size:12.5,color:G.dim,align:`right`,ls:1.8})}paintAnomalyRow(e,t,n,r){let i=t.a,a=i.login===this.aSel&&(!this.anomaly||this.anomaly===i),o=a||n===this.hoverRow;o&&(e.fillStyle=G.selBg,e.fillRect(P_,r,z_,t.h)),a&&(e.fillStyle=G.text,e.fillRect(P_,r,2.5,t.h));let s=this._pills(i);for(let a of s){let o=n===this.hoverRow&&this.hoverPill===a.id,s=a.id===`jump`?this.jumpable(i):!this.locked,c=a.x,l=r+(t.h-Z_)/2;e.fillStyle=o&&s?G.btnHover:G.btnBg,e.fillRect(c,l,a.w,Z_),e.strokeStyle=s?a.id===`jump`?G.primaryBorder:G.btnBorder:G.rule,e.lineWidth=1,e.strokeRect(c+.5,l+.5,a.w-1,15),q(e,a.id===`jump`?i.here?`HERE`:`JUMP`:`TARGET`,c+a.w/2,l+12,{size:10,color:s?a.id===`jump`?G.amber:G.text:G.rule,align:`center`,ls:.8})}let c=s[s.length-1].x-10,l=0;if(i.kind===`wormhole`&&Number.isFinite(i.distanceM)){let t=i.distanceM;q(e,t<1e3?`${t.toFixed(0)} M`:t<1e6?`${(t/1e3).toFixed(+(t<1e4))}k M`:`${(t/1e6).toFixed(1)}M M`,c,r+16,{size:12,color:G.dim,align:`right`}),l=70}else if(i.kind===`hole`){let t=c-44;e.fillStyle=G.track,e.fillRect(t,r+9,44,4),e.fillStyle=i.home?G.amber:G.ring,e.fillRect(t,r+9,Math.max(2,44*Math.min(1,i.size)),4),l=48}e.font=K(13.8);let u=c-l-8-34;q(e,w_(e,i.login+(i.home?`  (home)`:``),u),34,r+16,{size:13.8,color:i.name===this.course&&i.kind===`wormhole`?G.amber:o?G.selText:G.text})}paintAnomaly(e){q(e,`SELECTED`,U_,40,{size:12.5,color:G.dim,ls:1.8});let t=this.anomaly;if(t){let n=e=>(e||0).toLocaleString(`en-US`);e.font=K(21,500),q(e,w_(e,t.login,H_),U_,72,{size:21,color:G.bright,weight:500}),q(e,t.kind===`wormhole`?`WORMHOLE  FROM THIS SYSTEM`:t.home?`BLACK HOLE  HOME SYSTEM`:`BLACK HOLE SYSTEM`,U_,94,{size:12.5,color:G.dim,ls:1.2}),[`Centre: ${t.centre||`unknown`}`,`${t.planets?n(t.planets)+` planets, `:``}${n(t.fw)} followers`,t.kind===`wormhole`?`Throat ${Number.isFinite(t.distanceM)?n(Math.round(t.distanceM))+` M away`:`in this system`}`:t.here?`You are in this system`:`Jump straight there, no flight`].forEach((t,n)=>q(e,t,U_,124+n*20,{size:13.8,color:G.text})),e.fillStyle=G.rule,e.fillRect(U_,188,H_,1.2),q(e,this.locked?`jumps wait for the opening or the jump in progress`:`size `+(t.size*100).toFixed(0)+` % ( followers, log scale )`,U_,212,{size:13,color:G.dim})}let n=this.jumpable(t);this.button(e,t&&t.here?`You are here`:`Jump now`,0,n,this.hoverBtn===`jump`&&n,!n);let r=!!t&&t.kind===`wormhole`&&!this.locked;this.button(e,t&&t.kind===`wormhole`?`Target & lay in course`:`Target: wormholes only`,1,!1,this.hoverBtn===`target`&&r,!r)}paintCard(e){q(e,`SELECTED`,U_,40,{size:12.5,color:G.dim,ls:1.8});let t=this.selected;t&&(e.font=K(21,500),q(e,w_(e,t.name,H_),U_,72,{size:21,color:G.bright,weight:500}),q(e,`${(t.language||`mixed`).toUpperCase()}  ${t.fork?`FORK`:`ORIGINAL`}`,U_,94,{size:12.5,color:G.dim,ls:1.2}),e.font=K(13.8),this.wrap(e,t.description||`No description yet.`,H_,3).forEach((t,n)=>q(e,t,U_,124+n*20,{size:13.8,color:G.text})),e.fillStyle=G.rule,e.fillRect(U_,188,H_,1.2),q(e,`pushed `+t1(t.pushed),U_,212,{size:13,color:G.dim}),q(e,`orbit ${Number(t.orbitM).toFixed(1)} M`,1004,212,{size:13,color:G.dim,align:`right`})),this.button(e,`Fly there`,0,!0,this.hoverBtn===`fly`),this.button(e,`Open on GitHub`,1,!1,this.hoverBtn===`open`)}button(e,t,n,r,i,a=!1){let o=G_[n];e.fillStyle=i?G.btnHover:G.btnBg,e.fillRect(U_,o,H_,W_),e.strokeStyle=a?G.rule:r?G.primaryBorder:G.btnBorder,e.lineWidth=1.2,e.strokeRect(536.6,o+.6,466.8,30.8),q(e,t,546,o+21,{size:13,color:a?G.ring:r?G.amber:G.text})}wrap(e,t,n,r){let i=t.split(/\s+/).filter(Boolean),a=[],o=``,s=0;for(;s<i.length;){let t=o?o+` `+i[s]:i[s];if(!o||e.measureText(t).width<=n)o=t,s++;else if(a.push(o),o=``,a.length===r)break}return o&&a.push(o),s<i.length&&(a[r-1]=w_(e,a[r-1]+` `+i.slice(s).join(` `),n)),a.slice(0,r).map(t=>w_(e,t,n))}},r1=4,i1=127,a1=42,o1=22/96,s1=10,c1=12,l1=22,u1=1e5,d1=(e,t=120)=>Math.max(12,Math.min(100,12+84*Math.log(Math.max(e,.001)*20/t)/Math.log(20))),f1=.0015,p1=.01,m1=14,h1=400,g1=1.15,_1=e=>Math.hypot(e[0],e[2]),v1=(e,t,n)=>{let r=d1(Math.hypot(e,t),n),i=Math.atan2(t,e);return[i1+r*Math.cos(i),a1+r*o1*Math.sin(i)]},y1=e=>{let t=1;for(let n=-1;n<6;n++)for(let r of[1,2,5]){let i=r*10**n;d1(i,e)<=84&&(t=i)}return t},b1=22,x1=8,S1=[{op:`transfer`,label:`XFER`,key:`T`},{op:`node`,label:`NODE`,key:`N`},{op:`burn`,label:`BURN`,key:`B`},{op:`del`,label:`DEL`,key:`X`}],C1=[`P`,`N`,`R`],w1=[];S1.forEach((e,t)=>w1.push({...e,x:3,y:18+t*10,w:b1,h:x1}));var T1={op:`fit`,label:`FIT`,key:``,x:228,y:48,w:25,h:x1};C1.forEach((e,t)=>{w1.push({op:`adj`,axis:t,sign:-1,label:`-`,x:228,y:18+t*10,w:5,h:x1}),w1.push({op:`axis`,axis:t,label:e,x:233.5,y:18+t*10,w:14,h:x1}),w1.push({op:`adj`,axis:t,sign:1,label:`+`,x:248,y:18+t*10,w:5,h:x1})});var E1=e=>Number.isFinite(e)?e<60?`${Math.max(0,Math.ceil(e))}s`:e<3600?`${Math.floor(e/60)}m${String(Math.floor(e%60)).padStart(2,`0`)}s`:e<172800?`${Math.floor(e/3600)}h${String(Math.floor(e/60%60)).padStart(2,`0`)}m`:`${Math.floor(e/86400)}d${String(Math.floor(e/3600%24)).padStart(2,`0`)}h`:`--`,D1=e=>Number.isFinite(e)?e<100?e.toFixed(1):e.toFixed(0):`inf`,O1=e=>`${e>=0?`+`:`-`}${Math.abs(e).toFixed(3).replace(/^0/,``)}`,k1=(e,t)=>{let n=d1(e.r,t);return[i1+n*Math.cos(e.angle),a1+n*o1*Math.sin(e.angle)]},A1=class extends E_{constructor(){super(1016,296),this.course=null,this.bodies=[],this.ship={angle:3.4,r:12,heading:NaN},this.selected=null,this.readout=``,this.system=``,this.pickable=!1,this.hoverBody=null,this.orbit=null,this._rings=new Map,this.hoverBtn=null,this.view=[0,1],this.rOut=120,this.rOutT=120,this._lastClick=-1e9}zoomWheel(e,t=!1){let n=Math.max(-.6,Math.min(.6,e*(t?p1:f1)));this.setScale(this.rOutT*Math.exp(n))}setScale(e,t=!1){this.rOutT=Math.min(u1,Math.max(6,e)),t&&this._applyScale(this.rOutT)}fit(e=!1){let t=0,n=e=>{if(e)for(let n=0;n<e.length;n+=3){let r=Math.hypot(e[n],e[n+2]);Number.isFinite(r)&&r>t&&(t=r)}},r=this.orbit;if(r&&(n(r.path),n(r.plan),r.target&&(n(r.target.orbit),n(r.target.pos))),this.ship&&Number.isFinite(this.ship.r)&&(t=Math.max(t,this.ship.r)),!r||!r.path)for(let e of this.bodies)Number.isFinite(e.r)&&!e.worm&&(t=Math.max(t,e.r));this.setScale(t>0?t*1.08:120,e)}update(e){if(this.rOut===this.rOutT)return;let t=Math.log(this.rOut),n=Math.log(this.rOutT),r=Math.abs(n-t)<.002?this.rOutT:Math.exp(t+(n-t)*(1-Math.exp(-Math.min(.1,e)*m1)));this._applyScale(r)}_applyScale(e){e!==this.rOut&&(this.rOut=e,this._path=j1(this._pathSrc,e),this._plan=j1(this._planSrc,e),this._tgt=j1(this._tgtSrc,e),this.dirty=!0)}setOrbit(e){this.orbit=e,e&&e.path!==this._pathSrc&&(this._pathSrc=e.path,this._path=j1(e.path,this.rOut)),e&&e.plan!==this._planSrc&&(this._planSrc=e.plan,this._plan=j1(e.plan,this.rOut)),e&&e.target&&e.target.orbit!==this._tgtSrc&&(this._tgtSrc=e.target.orbit,this._tgt=j1(e.target.orbit,this.rOut)),this.dirty=!0}setView(e,t){Math.abs(e-this.view[0])<.01&&Math.abs(t-this.view[1])<.01||(this.view[0]=e,this.view[1]=t,this.dirty=!0)}_buttonAt(e,t){if(!(e>=0&&e<=1&&t>=0&&t<=1))return null;let n=e*this.width/r1,r=t*this.height/r1,i=e=>n>=e.x-.5&&n<=e.x+e.w+.5&&r>=e.y-.5&&r<=e.y+e.h+.5;return i(T1)?T1:!this.orbit||!this.orbit.active?null:w1.find(i)||null}pathAt(e,t,n={}){let r=this._path;if(!this.orbit||!this.orbit.active||!r)return-1;let i=e*this.width/r1,a=t*this.height/r1,o=Math.max(s1,(n.touch?l1:c1)*(n.px>0?n.px:1))/r1,s=-1,c=o*o;for(let e=0;e<r.length/2;e++){let t=(r[e*2]-i)**2+(r[e*2+1]-a)**2;t<c&&(c=t,s=e)}return s}setPickable(e){e=!!e,e!==this.pickable&&(this.pickable=e,!e&&this.hoverBody&&(this.hoverBody=null,this.dirty=!0))}bodyAt(e,t,n={}){if(!this.pickable||!(e>=0&&e<=1&&t>=0&&t<=1))return null;let r=e*this.width,i=t*this.height,a=Math.max(s1,(n.touch?l1:c1)*(n.px>0?n.px:1)),o=null,s=a*a;for(let e of this.bodies){if(!e.name)continue;let[t,n]=k1(e,this.rOut),a=t*r1-r,c=n*r1-i,l=a*a+c*c;l<=s&&(s=l,o=e)}return o}markerUV(e){let t=this.bodies.find(t=>t.name===e);if(!t)return null;let[n,r]=k1(t,this.rOut);return{u:n*r1/this.width,v:r*r1/this.height}}onPlot(e,t){return Math.abs(e*this.width/r1-i1)<=100&&Math.abs(t*this.height/r1-a1)<=26}hover(e,t,n){let r=e<0?null:this._buttonAt(e,t);r!==this.hoverBtn&&(this.hoverBtn=r,this.dirty=!0);let i=e<0||r?null:this.bodyAt(e,t,n);i!==this.hoverBody&&(this.hoverBody=i,this.dirty=!0)}get pointsAt(){return!!this.hoverBody||!!this.hoverBtn}hit(e,t,n={}){let r=this._buttonAt(e,t);if(r===T1)return this.fit(),{type:`navFit`,zoom:!n.zoomed};if(r)return{type:`orbit`,op:r.op,axis:r.axis,sign:r.sign,zoom:!n.zoomed};let i=this.bodyAt(e,t,n);if(i)return this._lastClick=-1e9,this.setSelected(i.name),{type:`select`,name:i.name,zoom:!n.zoomed};let a=n.zoomed?this.pathAt(e,t,n):-1;if(a>=0)return this._lastClick=-1e9,{type:`orbit`,op:`nodeAt`,index:a};let o=n.now??(typeof performance<`u`?performance.now():0),s=this.onPlot(e,t)&&o-this._lastClick<h1;return this._lastClick=this.onPlot(e,t)&&!s?o:-1e9,s?(this.fit(),{type:`navFit`,zoom:!n.zoomed}):n.zoomed&&this.pickable&&!n.touch&&this.selected&&this.onPlot(e,t)?{type:`select`,name:null}:null}setSelected(e){let t=e||null;t!==this.selected&&(this.selected=t,this.dirty=!0)}setCenter(e){e!==this.center&&(this.center=e,this.dirty=!0)}setReadout(e,t=this.system){(e!==this.readout||t!==this.system)&&(this.readout=e,this.system=t,this.dirty=!0)}setCourse(e){let t=e||null;t!==this.course&&(this.course=t,this.dirty=!0)}setBodies(e){this.bodies=e||[],this.dirty=!0}setShip(e){this.ship=e,this.dirty=!0}paint(e){e.fillStyle=G.bg,e.fillRect(0,0,this.width,this.height),e.scale(r1,r1),q(e,`NAV`,8,12,{size:6,color:G.dim,ls:1}),this.system&&(e.font=K(5.5),q(e,w_(e,this.system.toUpperCase()+` SYSTEM`,90),246,12,{size:5.5,color:G.dim,align:`right`,ls:.6}));let t=this.rOut;e.save(),e.translate(i1,a1),e.lineWidth=1,e.strokeStyle=G.rule,e.beginPath(),e.ellipse(0,0,96,22,0,0,Math.PI*2),e.stroke();let n=d1(13.6,t),r=d1(3,t);e.strokeStyle=G.ring,n>12.5&&n<95&&(e.beginPath(),e.ellipse(0,0,n,n*o1,0,0,Math.PI*2),e.stroke()),e.globalAlpha=.7,e.strokeStyle=G.amber,r>12.5&&r<95&&(e.beginPath(),e.ellipse(0,0,r,r*o1*.75,0,0,Math.PI*2),e.stroke()),e.globalAlpha=1;let i=y1(t),a=d1(i,t);if(e.strokeStyle=G.rule,e.lineWidth=.5,e.setLineDash([1,2]),e.beginPath(),e.ellipse(0,0,a,a*o1,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.restore(),q(e,`${i>=1e3?i/1e3+`k`:i} M`,i1+a*.71,a1-a*o1*.71-1,{size:3.8,color:G.dim,align:`center`}),this.center===`star`){let t=e.createRadialGradient(i1,a1,2,i1,a1,11);t.addColorStop(0,`rgba(255,214,150,0.55)`),t.addColorStop(1,`rgba(255,214,150,0)`),e.fillStyle=t,e.beginPath(),e.arc(i1,a1,11,0,Math.PI*2),e.fill(),e.fillStyle=G.amber,e.beginPath(),e.arc(i1,a1,4.5,0,Math.PI*2),e.fill()}else e.fillStyle=`#000`,e.globalAlpha=1,e.beginPath(),e.arc(i1,a1,7,0,Math.PI*2),e.fill(),e.globalAlpha=.7,e.strokeStyle=G.text,e.lineWidth=1,e.stroke(),e.globalAlpha=1;for(let t of this.bodies){if(!t.worm||!t.orbit)continue;let n=this._rings.get(t.name),r=n&&n.src===t.orbit&&n.r===this.rOut?n.P:j1(t.orbit,this.rOut);n&&n.P===r||this._rings.set(t.name,{src:t.orbit,r:this.rOut,P:r}),e.save(),e.globalAlpha=t.name===this.selected||t.name===this.course?.5:.22,e.strokeStyle=G.amber,e.lineWidth=.45,e.setLineDash([1,2]),e.beginPath();let i=!1;for(let t=0;t<r.length;t+=2)r[t]===r[t]?(i?e.lineTo(r[t],r[t+1]):e.moveTo(r[t],r[t+1]),i=!0):i=!1;e.stroke(),e.restore()}let o=this.orbit;o&&this._paintOrbit(e,o);let s=null,c=null;for(let n of this.bodies){let[r,i]=k1(n,t);e.globalAlpha=n.r>t*g1?.45:1,this.course&&n.name&&n.name===this.course&&(s=[r,i]),this.selected&&n.name&&n.name===this.selected&&(c=[r,i]),n.worm?(e.strokeStyle=G.amber,e.lineWidth=.8,e.beginPath(),e.arc(r,i,2.4,0,Math.PI*2),e.stroke()):(e.fillStyle=n.fork?G.ring:G.dim,e.beginPath(),e.arc(r,i,2,0,Math.PI*2),e.fill())}e.globalAlpha=1;let l=()=>{e.fillStyle=G.bright,e.beginPath(),e.arc(c[0],c[1],2.2,0,Math.PI*2),e.fill(),e.strokeStyle=G.text,e.lineWidth=.8;let[t,n]=c,r=4.5,i=1.6;e.beginPath(),e.moveTo(t-r+i,n-r),e.lineTo(t-r,n-r),e.lineTo(t-r,n+r),e.lineTo(t-r+i,n+r),e.moveTo(t+r-i,n-r),e.lineTo(t+r,n-r),e.lineTo(t+r,n+r),e.lineTo(t+r-i,n+r),e.stroke()};c&&l();let u=this.hoverBody&&this.bodies.includes(this.hoverBody)?this.hoverBody:null,d=u||this.selected&&this.bodies.find(e=>e.name===this.selected)||null;if(u){let[n,r]=k1(u,t);e.strokeStyle=G.bright,e.lineWidth=.8,e.beginPath(),e.arc(n,r,5.5,0,Math.PI*2),e.stroke(),e.fillStyle=G.bright,e.beginPath(),e.arc(n,r,2.2,0,Math.PI*2),e.fill()}if(d){let[n,r]=k1(d,t),i=this.view[0]*this.width/r1+4,a=this.view[1]*this.width/r1-4;e.font=K(5.5);let o=Math.min(e.measureText(d.name).width,90)+2,s=n>167;!s&&n+8+o>a&&n-8-o>=i?s=!0:s&&n-8-o<i&&n+8+o<=a&&(s=!1);let f=s?n-8:n+8,p=Math.max(22,Math.min(56,r-1)),m=s?f-Math.max(4,i):Math.min(250,a)-f,h=s?`right`:`left`;e.font=K(5.5);let g=w_(e,d.name,m),_=e.measureText(g).width;e.font=K(4.2);let v=u&&u.sub?w_(e,u.sub,m):``,y=v?e.measureText(v).width:0,b=Math.max(_,y)+3;e.globalAlpha=.82,e.fillStyle=G.bg,e.fillRect(s?f-b+1.5:f-1.5,p-6,b,v?13.5:7.5),e.globalAlpha=1,q(e,g,f,p,{size:5.5,color:u?G.bright:G.text,align:h}),v&&q(e,v,f,p+6,{size:4.2,color:G.dim,align:h}),c&&d!==this.bodies.find(e=>e.name===this.selected)&&l()}let f=this.ship?k1(this.ship,t):null;if(f){let t=this.ship.heading;if(Number.isFinite(t)){let n=Math.cos(t),r=o1*Math.sin(t),i=7/Math.max(1e-6,Math.hypot(n,r));e.strokeStyle=G.text,e.lineWidth=1,e.beginPath(),e.moveTo(f[0],f[1]),e.lineTo(f[0]+n*i,f[1]+r*i),e.stroke()}e.fillStyle=G.text,e.beginPath(),e.arc(f[0],f[1],2.5,0,Math.PI*2),e.fill()}this.course&&s&&(e.strokeStyle=G.amber,e.lineWidth=1,e.beginPath(),e.arc(s[0],s[1],6,0,Math.PI*2),e.stroke(),f&&(e.setLineDash([3,3]),e.beginPath(),e.moveTo(f[0],f[1]),e.quadraticCurveTo((f[0]+s[0])/2,(f[1]+s[1])/2-24,s[0],s[1]),e.stroke(),e.setLineDash([])));let p=T1;e.fillStyle=this.hoverBtn===p?G.btnHover:G.btnBg,e.fillRect(p.x,p.y,p.w,p.h),e.strokeStyle=G.btnBorder,e.lineWidth=.5,e.strokeRect(p.x+.25,p.y+.25,p.w-.5,p.h-.5),q(e,p.label,p.x+p.w/2,p.y+5.6,{size:4.2,color:G.text,align:`center`}),e.font=K(6);let m=this.readout?e.measureText(this.readout).width+8:0;this.readout&&q(e,this.readout,246,68,{size:6,color:G.text,align:`right`}),e.font=K(6),o&&o.status?q(e,w_(e,o.status,238-m),8,68,{size:6,color:o.statusKind===`success`?G.bright:o.statusKind===`warn`||o.autopilot?G.amber:G.text}):this.course?q(e,w_(e,`COURSE `+this.course.toUpperCase(),238-m),8,68,{size:6,color:G.amber}):this.selected?q(e,w_(e,`SELECTED `+this.selected.toUpperCase(),238-m),8,68,{size:6,color:G.text}):q(e,`NO COURSE SET`,8,68,{size:6,color:G.dim})}_paintOrbit(e,t){let n=(t,n,r,i,a=1)=>{if(!t||t.length<4)return;e.save(),e.globalAlpha=a,e.strokeStyle=n,e.lineWidth=r,e.lineJoin=`round`,i&&e.setLineDash(i),e.beginPath();let o=!1;for(let n=0;n<t.length;n+=2)t[n]===t[n]?(o?e.lineTo(t[n],t[n+1]):e.moveTo(t[n],t[n+1]),o=!0):o=!1;e.stroke(),e.restore()},r=t.target;r&&this._tgt&&n(this._tgt,G.amber,.5,[1,1.5],.55),n(this._path,G.text,.6,null,.85),t.plan&&n(this._plan,t.planAuto?G.amber:G.bright,.7,[2.5,1.6]),e.font=K(3.8);for(let n of t.apsides||[]){if(_1(n.pos)>this.rOut*g1)continue;let[t,r]=v1(n.pos[0],n.pos[2],this.rOut);e.fillStyle=G.text,e.beginPath(),e.arc(t,r,1.1,0,Math.PI*2),e.fill(),q(e,n.kind===`peri`?`Pe`:`Ap`,t,r-2.2,{size:3.8,color:G.dim,align:`center`})}if(r&&_1(r.pos)<=this.rOut*g1){let[t,n]=v1(r.pos[0],r.pos[2],this.rOut);e.strokeStyle=G.amber,e.lineWidth=.7,e.beginPath(),e.arc(t,n,3.6,0,Math.PI*2),e.stroke()}let i=t.closest;if(i&&_1(i.shipPos)<=this.rOut*g1&&_1(i.targetPos)<=this.rOut*g1){let[t,n]=v1(i.shipPos[0],i.shipPos[2],this.rOut),[r,a]=v1(i.targetPos[0],i.targetPos[2],this.rOut),o=i.encounter?G.bright:G.amber;e.strokeStyle=o,e.lineWidth=.6,e.setLineDash([.8,.8]),e.beginPath(),e.moveTo(t,n),e.lineTo(r,a),e.stroke(),e.setLineDash([]);let s=(t,n)=>{e.beginPath(),e.moveTo(t-1.6,n-1.6),e.lineTo(t+1.6,n+1.6),e.moveTo(t+1.6,n-1.6),e.lineTo(t-1.6,n+1.6),e.stroke()};if(s(t,n),e.strokeStyle=G.amber,s(r,a),!(i.encounter&&i.inS<1)){let r=i.encounter?`ENCOUNTER ${E1(i.inS)}`:`CA ${D1(i.dist)} M ${E1(i.inS)}`,a=this.view[1]*this.width/r1-4,s=this.view[0]*this.width/r1+4;e.font=K(4.2);let c=e.measureText(r).width,l=t+3+c>a&&t-3-c>=s;e.globalAlpha=.82,e.fillStyle=G.bg,e.fillRect(l?t-3.5-c:t+2.5,n+1.2,c+1,5),e.globalAlpha=1,q(e,r,l?t-3:t+3,n+5.2,{size:4.2,color:o,align:l?`right`:`left`})}}let a=t.node;if(a&&_1(a.pos)<=this.rOut*g1){let[t,n]=v1(a.pos[0],a.pos[2],this.rOut),r=Math.hypot(a.pos[0],a.pos[2]),[i,o]=v1(a.pos[0]+a.dir[0]*r*.25,a.pos[2]+a.dir[2]*r*.25,this.rOut),s=a.auto?G.amber:G.bright;e.strokeStyle=s,e.lineWidth=.8,e.beginPath(),e.moveTo(t,n),e.lineTo(i,o),e.stroke(),e.fillStyle=s,e.beginPath(),e.moveTo(t,n-2.6),e.lineTo(t+2.6,n),e.lineTo(t,n+2.6),e.lineTo(t-2.6,n),e.closePath(),e.fill()}let o=t.planReadout?`PLAN `+t.planReadout:t.readout||``;if(o){e.font=K(5.5);let n=this.system?w_(e,this.system.toUpperCase()+` SYSTEM`,90):``,r=n?e.measureText(n).width+.6*n.length:0;e.font=K(4.6),q(e,w_(e,o,246-r-8-30),30,12,{size:4.6,color:t.warn?G.amber:t.planReadout?G.bright:G.dim})}t.active&&this._paintButtons(e,t,r,a)}_paintButtons(e,t,n,r){for(let i of w1){let a=i.op===`axis`&&i.axis===t.axis||i.op===`transfer`&&t.autopilot===`transfer`||i.op===`burn`&&t.autopilot===`node`;e.globalAlpha=i.op===`transfer`&&!n||(i.op===`burn`||i.op===`del`)&&!r?.45:1,e.fillStyle=a?G.selBg:this.hoverBtn===i?G.btnHover:G.btnBg,e.fillRect(i.x,i.y,i.w,i.h),e.strokeStyle=a?G.text:G.btnBorder,e.lineWidth=.5,e.strokeRect(i.x+.25,i.y+.25,i.w-.5,i.h-.5),i.op===`axis`?q(e,i.label+(t.nodeDv?O1(t.nodeDv[i.axis]):``),i.x+i.w/2,i.y+5.6,{size:3.6,color:a?G.bright:G.text,align:`center`}):i.op===`adj`?q(e,i.label,i.x+i.w/2,i.y+5.8,{size:4.6,color:a?G.bright:G.text,align:`center`}):(q(e,i.label,i.x+2,i.y+5.6,{size:4.2,color:a?G.bright:G.text}),q(e,i.key,i.x+i.w-2,i.y+5.6,{size:3.6,color:G.dim,align:`right`})),e.globalAlpha=1}}};function j1(e,t){if(!e)return null;let n=e.length/3,r=new Float32Array(n*2);for(let i=0;i<n;i++){if(Math.hypot(e[i*3],e[i*3+2])>t*g1){r[i*2]=r[i*2+1]=NaN;continue}let n=v1(e[i*3],e[i*3+2],t);r[i*2]=n[0],r[i*2+1]=n[1]}return r}var M1=4,N1=299792.458;function P1(e){if(!Number.isFinite(e))return`--`;let t=Math.abs(e);return t>9999?e.toExponential(1).replace(`e+`,`e`):t>=100?e.toFixed(0):t>=1?e.toFixed(2):t>=.001||t===0?e.toFixed(3):e.toExponential(1)}var F1=e=>Number.isFinite(e)?`${e.toFixed(3)} c`:`-.--- c`,I1=e=>Number.isFinite(e)?`${Math.round(e*N1).toLocaleString(`en-US`)} km/s`:`-- km/s`,L1=e=>Number.isFinite(e)?`r ${e<100?e.toFixed(1):e.toFixed(0)} M`:`r -- M`,R1=e=>Number.isFinite(e)?e<10?e.toFixed(2)+` M`:e<1e3?e.toFixed(1)+` M`:e.toExponential(1).replace(`e+`,`e`)+` M`:`--`,z1=e=>Number.isFinite(e)?Math.abs(e)<.5?`0°`:`${Math.abs(e).toFixed(0)}°${e>0?`R`:`L`}`:``,B1=e=>{if(!Number.isFinite(e))return`--%`;let t=e*100;return`${t<10&&Math.abs(t-Math.round(t))>.05?t.toFixed(1):Math.round(t)}%`},V1={x:55,y:9.5,w:28,h:4},H1=(e,t=!1)=>`WARP x${Number.isFinite(e)?e:1}${t?` AUTO`:``}`,U1=e=>Number.isFinite(e)?`${e>=0?`+`:`-`}${Math.abs(e).toFixed(3)} c`:``,W1=class extends E_{constructor(){super(616,352),this.f={speedC:NaN,radiusM:NaN,rHorizon:NaN,tideGPerM:0,hull:`OK`,spin:0,proximity:0,warn:!1,status:`STANDBY`,target:null,targetDist:NaN,bearing:NaN,closing:NaN,orbitLine:``,orbitKind:``,throttle:NaN,fine:!1,firing:!1,warp:1,autoWarp:!1},this.key=``}setFlight(e){Object.assign(this.f,e);let t=this.f,n=[F1(t.speedC),L1(t.radiusM),L1(t.rHorizon),+!!t.star,P1(t.tideGPerM),t.hull,Number(t.spin).toFixed(2),Math.round(t.proximity*138),t.warn,t.status,t.target,R1(t.targetDist),z1(t.bearing),U1(t.closing),t.orbitLine,t.orbitKind,B1(t.throttle),t.fine,t.firing,H1(t.warp,t.autoWarp)].join(`|`);n!==this.key&&(this.key=n,this.dirty=!0)}hit(e,t){let n=e*this.width/M1,r=t*this.height/M1;if(!Number.isFinite(this.f.throttle)||n<V1.x-3||n>V1.x+V1.w+3||r<V1.y-3||r>V1.y+V1.h+3)return null;let i=Math.max(0,Math.min(1,(n-V1.x)/V1.w));return{type:`throttle`,level:Math.max(.01,Math.round(i*i*100)/100)}}throttleUV(e){return{u:(V1.x+V1.w*Math.sqrt(e))*M1/this.width,v:(V1.y+V1.h/2)*M1/this.height}}paint(e){let t=this.f;e.fillStyle=G.bg,e.fillRect(0,0,this.width,this.height),e.scale(M1,M1);let n=t.warn?G.amber:G.text;if(q(e,`FLIGHT`,8,14,{size:6,color:G.dim,ls:1}),q(e,t.status,146,14,{size:6,color:t.warn||t.status!==`FLYING`?G.amber:G.dim,align:`right`,ls:.6}),Number.isFinite(t.throttle)){let n=t.fine?G.amber:t.firing?G.bright:G.text;q(e,`THR`,V1.x-2,14,{size:4.6,color:G.dim,align:`right`}),e.fillStyle=G.track,e.fillRect(V1.x,V1.y,V1.w,V1.h),e.fillStyle=n,e.fillRect(V1.x,V1.y,V1.w*Math.sqrt(Math.max(0,Math.min(1,t.throttle))),V1.h),q(e,B1(t.fine?t.throttle/10:t.throttle),V1.x+V1.w+2,14,{size:5.2,color:n})}q(e,F1(t.speedC),8,33,{size:14,color:n}),q(e,L1(t.radiusM),146,33,{size:8,color:n,align:`right`}),q(e,I1(t.speedC),8,44,{size:6.2,color:G.dim}),q(e,`SPIN ${Number(t.spin).toFixed(2)}  ${t.star?`R*`:`rH`} ${L1(t.rHorizon).slice(2)}`,146,44,{size:6.2,color:G.dim,align:`right`});let r=t.hull&&t.hull!==`OK`;if(q(e,`TIDE ${P1(t.tideGPerM)} g/m`,8,56,{size:6.2,color:n}),q(e,H1(t.warp,t.autoWarp),100,56,{size:6.2,color:t.warp>1?G.amber:G.dim,align:`center`}),q(e,`HULL ${t.hull}`,146,56,{size:6.2,color:r||t.warn?G.amber:G.dim,align:`right`}),e.fillStyle=G.track,e.fillRect(8,61,138,3),e.fillStyle=n,e.fillRect(8,61,138*Math.max(0,Math.min(1,t.proximity||0)),3),e.fillStyle=G.rule,e.fillRect(8,68,138,.5),t.orbitLine){e.font=K(5.2),q(e,w_(e,t.orbitLine.toUpperCase(),138),8,79,{size:5.2,color:t.orbitKind===`success`?G.bright:G.amber});return}let i=[z1(t.bearing),U1(t.closing)].filter(Boolean).join(`  `);q(e,i,146,80,{size:6.2,color:G.text,align:`right`}),e.font=K(6.2);let a=138-e.measureText(i).width-6;q(e,w_(e,t.target?`${t.target.toUpperCase()} ${R1(t.targetDist)}`:`NO TARGET`,a),8,80,{size:6.2,color:t.target?G.amber:G.dim})}},G1=70/86,K1=class extends E_{constructor(){super(600,344),this.hot=!1,this.g={systems:0,followed:0,system:``,wormholes:NaN,loading:!0}}setGalaxy(e){let t=this.g,n={...t,...e};(n.systems!==t.systems||n.followed!==t.followed||n.system!==t.system||n.wormholes!==t.wormholes||n.loading!==t.loading)&&(this.g=n,this.dirty=!0)}hit(e,t){return t>=G1&&e<=.75?{type:`chart`}:null}hover(e,t){let n=e>=0&&t>=G1&&e<=.75;n!==this.hot&&(this.hot=n,this.dirty=!0)}paint(e){let t=this.g;e.fillStyle=G.bg,e.fillRect(0,0,this.width,this.height),e.scale(4,4),q(e,`GALAXY`,8,14,{size:6,color:G.dim,ls:1}),t.loading&&q(e,`CHARTING`,142,14,{size:5.5,color:G.amber,align:`right`,ls:.6}),q(e,Number(t.systems||0).toLocaleString(`en-US`),8,34,{size:14,color:G.text}),q(e,`systems past the throat`,8,44,{size:6,color:G.dim}),e.font=K(6.5),t.system&&q(e,w_(e,`IN `+t.system.toUpperCase(),134),8,57,{size:6.5,color:G.bright});let n=Number.isFinite(t.wormholes)?`${t.wormholes} wormhole${t.wormholes===1?``:`s`} open`:`wormhole open`;q(e,w_(e,`${t.followed} followed, ${n}`,134),8,67,{size:6.5,color:G.text}),e.fillStyle=this.hot?G.btnHover:G.btnBg,e.fillRect(6,71.5,100,11),e.strokeStyle=G.primaryBorder,e.lineWidth=.4,e.strokeRect(6.2,71.7,99.6,10.6),q(e,`[G] open chart`,9,79.4,{size:6.5,color:G.amber})}},q1=e=>String(e).padStart(2,`0`);function J1(e,t=!1,n=!1){let r=Number.isFinite(e)?Math.max(0,e):0,i=Math.floor(r),a=Math.floor(i/86400),o=`${q1(Math.floor(i/3600)%24)}:${q1(Math.floor(i/60)%60)}:${q1(i%60)}`;return n&&a===0&&(o+=`.`+Math.min(9,Math.floor((r-i)*10))),(t?`+`:``)+(a>0?`${a}d ${o}`:o)}function Y1(e){return!Number.isFinite(e)||e<=0?`x -.---`:e<10?`x`+e.toFixed(3):e<1e3?`x`+e.toFixed(1):`x`+e.toExponential(1).replace(`e+`,`e`)}var X1=26,Z1=112,Q1=166,$1=112,e0=class extends E_{constructor(){super(1192,248),this.tenths=!1,this.ship=J1(872),this.outside=J1(11528,!0),this.dilation=``,this.warp=``}setClocks(e,t,n,r=1,i=!1){let a=J1(e,!1,this.tenths),o=J1(t,!0,this.tenths),s=n===void 0?``:Y1(n),c=r>1||i?`WARP x${r}${i?` AUTO`:``}`:``;(a!==this.ship||o!==this.outside||s!==this.dilation||c!==this.warp)&&(this.ship=a,this.outside=o,this.dilation=s,this.warp=c,this.dirty=!0)}paint(e){e.fillStyle=G.bg,e.fillRect(0,0,this.width,this.height),e.scale(4,4),q(e,`SHIP`,X1,17,{size:6,color:G.dim,ls:1}),this.warp&&q(e,this.warp,138,17,{size:6,color:G.amber,align:`right`}),q(e,`OUTSIDE`,Q1,17,{size:6,color:G.dim,ls:1}),this.dilation&&q(e,`dt/dτ `+this.dilation,278,17,{size:6,color:G.amber,align:`right`}),this.numerals(e,this.ship,X1,Z1,G.text),this.numerals(e,this.outside,Q1,$1,G.amber)}numerals(e,t,n,r,i){let a=19;e.font=K(a);let o=e.measureText(t).width;o>r&&(a=Math.floor(a*r/o*10)/10),q(e,t,n,47,{size:a,color:i})}},t0=4,n0=[6,8,84,122],r0=[98,8,84,122],i0=[91,0,6,138],a0=6.6,o0=10,s0=78,c0=102,l0={info:G.marsFeed,new:G.marsNew,warn:G.amber},u0=2,d0=3.2,f0=[102,83,70,12],p0=90,m0=15,h0={you:`YOU `,mars:`MARS `},g0={you:G.marsNew,mars:G.marsGreenHead},_0=[[`HONESTY`,.9,`90%`,160],[`HUMOR`,.75,`75%`,174],[`DISCRETION`,1,`100%`,188]],v0=class extends E_{constructor(){super(752,552),this.lines=[],this.queue=[],this.drip=0,this.t=0,this.blink=!0,this.talk=0,this.poll=0,this.pollT=0,this.pollShown=0,this.truncate=!0,this.chat=[],this.talking=!1,this.chatT=-1e9,this.status=``,this.talkHover=!1}chatLine(e,t,n=!1){let r=this.chat[this.chat.length-1];e===`mars`&&r&&r.who===`mars`&&r.live?(r.text=t,r.live=n):this.chat.push({who:e,text:t,live:n}),this.chat.length>40&&this.chat.shift(),this.chatT=this.t,e===`mars`&&(this.talk=d0),this.dirty=!0}setTalking(e){e&&(this.chatT=this.t),this.talking!==e&&(this.talking=e,this.dirty=!0)}setStatus(e){e!==this.status&&(this.status=e||``,this.dirty=!0)}get chatShown(){return this.chat.length>0&&(this.talking||this.t-this.chatT<p0)}hit(e,t){let n=e*this.width/t0,r=t*this.height/t0,[i,a,o,s]=f0;return n>=i-2&&n<=i+o+2&&r>=a-2&&r<=a+s+2?{type:`marsTalk`}:null}hover(e,t){let n=!!this.hit(e,t);n!==this.talkHover&&(this.talkHover=n,this.dirty=!0)}push(e,t=`info`){e&&(this.talk=d0),this.lines.push({text:e||``,tone:t}),this.lines.length>200&&this.lines.shift(),this.dirty=!0}setFeed(e){this.lines=[],this.queue=(e||[]).slice(),this.drip=0;for(let e=0;e<5&&this.queue.length;e++){let e=this.queue.shift();this.push(e.text,e.tone)}this.dirty=!0}say(e,t=`info`){this.push(e,t),this.onSay&&this.onSay(e,t)}setLastPoll(e){this.poll=e,this.pollT=0,this.pollShown=Math.floor(e),this.dirty=!0}update(e){this.t+=e,this.talk>0&&(this.talk=Math.max(0,this.talk-e));let t=this.talk>0?this.t%.5<.25:!0;if(t!==this.blink&&(this.blink=t,this.dirty=!0),this.queue.length&&(this.drip+=e,this.drip>=u0)){this.drip-=u0;let e=this.queue.shift();this.push(e.text,e.tone)}let n=this.chatShown;n!==this._chatWas&&(this._chatWas=n,this.dirty=!0),this.pollT+=e;let r=Math.floor(this.poll+this.pollT);r!==this.pollShown&&(this.pollShown=r,this.dirty=!0)}_paintChat(e){q(e,`MARS TALK`,o0,16,{size:3.6,color:G.marsFeedHead,ls:.4}),e.font=K(3.6);let t=[];for(let n=this.chat.length-1;n>=0&&t.length<m0;n--){let r=this.chat[n],i=y0(e,h0[r.who]+r.text,s0);for(let e=i.length-1;e>=0&&t.length<m0;e--)t.unshift({str:i[e],who:r.who,head:e===0})}t.forEach((t,n)=>{let r=16+a0*(n+1);if(t.head){let n=h0[t.who];q(e,n,o0,r,{size:3.6,color:g0[t.who]}),q(e,t.str.slice(n.length),o0+e.measureText(n).width,r,{size:3.6,color:t.who===`you`?G.marsFeedHead:G.marsFeed})}else q(e,t.str,o0,r,{size:3.6,color:t.who===`you`?G.marsFeedHead:G.marsFeed})})}paint(e){if(e.fillStyle=G.marsBezel,e.fillRect(0,0,this.width,this.height),e.scale(t0,t0),e.fillStyle=G.marsPane,e.fillRect(...n0),e.fillRect(...r0),e.fillStyle=G.marsSeam,e.fillRect(...i0),e.save(),e.beginPath(),e.rect(...n0),e.clip(),this.chatShown)this._paintChat(e);else{q(e,`MARS FEED`,o0,16,{size:3.6,color:G.marsFeedHead,ls:.4});let t=this.lines.slice(-16);e.font=K(3.6),t.forEach((t,n)=>{if(!t.text)return;let r=`> `+t.text;q(e,this.truncate?w_(e,r,s0):r,o0,16+a0*(n+1),{size:3.6,color:l0[t.tone]||G.marsFeed})})}e.restore(),e.save(),e.beginPath(),e.rect(...r0),e.clip(),q(e,`SETTINGS`,c0,16,{size:3.6,color:G.marsGreenHead,ls:.4});for(let[t,n,r,i]of _0){let a=i-132;q(e,t,c0,a,{size:3.6,color:G.marsGreen}),q(e,r,172,a,{size:3.6,color:G.marsGreen,align:`right`}),e.fillStyle=G.marsTrack,e.fillRect(c0,a+3,68,2.4),e.fillStyle=G.marsGreen,e.fillRect(c0,a+3,68*n,2.4)}q(e,`CUE LIGHT`,c0,78,{size:3.6,color:G.marsGreenDim}),e.fillStyle=G.marsGreen,e.globalAlpha=this.blink?1:.2,e.beginPath(),e.arc(174,76.6,2,0,Math.PI*2),e.fill(),e.globalAlpha=1;let[t,n,r,i]=f0;e.fillStyle=this.talking||this.talkHover?G.marsTrack:G.marsPane,e.fillRect(t,n,r,i),e.strokeStyle=this.talking?G.marsGreenHead:G.marsGreen,e.lineWidth=.6,e.strokeRect(t+.3,n+.3,r-.6,i-.6),q(e,this.talking?`TALKING`:`TALK`,t+4,n+8.2,{size:3.8,color:G.marsGreenHead,ls:.4}),q(e,`HOLD M`,t+r-3,n+8.2,{size:3,color:G.marsGreenDim,align:`right`}),e.font=K(3.2),q(e,w_(e,this.status?this.status.toUpperCase():`SOURCE GITHUB`,70),c0,104,{size:3.2,color:this.status?G.marsGreen:G.marsGreenDim}),q(e,`LAST POLL ${this.pollShown}s`,c0,114,{size:3.6,color:G.marsGreenDim}),e.restore(),e.fillStyle=`rgba(255,255,255,0.035)`,e.beginPath(),e.moveTo(6,130),e.lineTo(90,8),e.lineTo(90,22),e.lineTo(18,130),e.closePath(),e.moveTo(98,130),e.lineTo(182,8),e.lineTo(182,18),e.lineTo(108,130),e.closePath(),e.fill()}};function y0(e,t,n){let r=[],i=``;for(let a of String(t).split(/\s+/)){let t=i?i+` `+a:a;e.measureText(t).width<=n?i=t:(i&&r.push(i),i=e.measureText(a).width<=n?a:w_(e,a,n))}return i&&r.push(i),r.length?r:[``]}function b0(){return{worlds:new n1,nav:new A1,flight:new W1,galaxy:new K1,clocks:new e0,mars:new v0}}var x0=`https://ghzgod.github.io/`,S0=`ghz-rack-v1`,C0=18e5;function w0(e,t){for(;;){for(;t<e.length&&/\s/.test(e[t]);)t++;if(e.startsWith(`//`,t)){let n=e.indexOf(`
`,t);t=n<0?e.length:n+1}else if(e.startsWith(`/*`,t)){let n=e.indexOf(`*/`,t+2);t=n<0?e.length:n+2}else return t}}var T0={n:`
`,t:`	`,r:`\r`,b:`\b`,f:`\f`,v:`\v`,0:`\0`};function E0(e,t){let n=e[t],r=``;for(t++;t<e.length&&e[t]!==n;){if(n==="`"&&e.startsWith("${",t))throw Error(`template expression at `+t);if(e[t]===`\\`){let n=e[t+1];if(n===`u`){if(e[t+2]===`{`){let n=e.indexOf(`}`,t);r+=String.fromCodePoint(parseInt(e.slice(t+3,n),16)),t=n+1;continue}r+=String.fromCharCode(parseInt(e.slice(t+2,t+6),16)),t+=6;continue}if(n===`x`){r+=String.fromCharCode(parseInt(e.slice(t+2,t+4),16)),t+=4;continue}if(n===`
`){t+=2;continue}r+=T0[n]??n,t+=2}else r+=e[t++]}if(t>=e.length)throw Error(`unterminated string`);return{value:r,end:t+1}}function D0(e,t=0){t=w0(e,t);let n=e[t];if(n===`[`){let n=[];for(t=w0(e,t+1);e[t]!==`]`;){let r=D0(e,t);if(n.push(r.value),t=w0(e,r.end),e[t]===`,`)t=w0(e,t+1);else if(e[t]!==`]`)throw Error(`expected , or ] at `+t)}return{value:n,end:t+1}}if(n===`{`){let n={};for(t=w0(e,t+1);e[t]!==`}`;){let r;if(e[t]===`'`||e[t]===`"`){let n=E0(e,t);r=n.value,t=n.end}else{let n=/^[A-Za-z_$][\w$]*|^\d+/.exec(e.slice(t,t+64));if(!n)throw Error(`bad key at `+t);r=n[0],t+=r.length}if(t=w0(e,t),e[t]!==`:`)throw Error(`expected : at `+t);let i=D0(e,t+1);if(n[r]=i.value,t=w0(e,i.end),e[t]===`,`)t=w0(e,t+1);else if(e[t]!==`}`)throw Error(`expected , or } at `+t)}return{value:n,end:t+1}}if(n===`'`||n===`"`||n==="`")return E0(e,t);let r=/^-?(?:0x[\da-f]+|\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?|\.\d+)/i.exec(e.slice(t,t+40));if(r)return{value:Number(r[0].replace(/_/g,``)),end:t+r[0].length};for(let[n,r]of[[`true`,!0],[`false`,!1],[`null`,null],[`undefined`,void 0]])if(e.startsWith(n,t)&&!/[\w$]/.test(e[t+n.length]||``))return{value:r,end:t+n.length};throw Error(`not a literal at `+t+`: `+e.slice(t,t+24))}function O0(e,t){let n=RegExp(`\\bconst\\s+`+t+`\\s*=\\s*`).exec(e);return n?D0(e,n.index+n[0].length).value:void 0}function k0(e){if(typeof DOMParser<`u`){let t=new DOMParser().parseFromString(e,`text/html`),n=e=>t.querySelector(e);return{scripts:[...t.querySelectorAll(`script:not([src])`)].map(e=>e.textContent),name:n(`.who h1`)?.textContent?.trim(),github:n(`.who a`)?.getAttribute(`href`),slogan:n(`.slogan`)?.textContent?.trim(),avatar:n(`.who img`)?.getAttribute(`src`),rack:n(`.cab-top b`)?.textContent?.trim()}}let t=t=>t.exec(e)?.[1],n=e=>e?.replace(/<[^>]+>/g,``).replace(/&amp;/g,`&`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`).replace(/&#39;|&apos;/g,`'`).replace(/&quot;/g,`"`).trim();return{scripts:[...e.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(e=>e[1]),name:n(t(/class="who"[\s\S]*?<h1>([\s\S]*?)<\/h1>/)),github:t(/class="who"[\s\S]*?<a href="([^"]+)"/),slogan:n(t(/class="slogan">([\s\S]*?)<\/p>/)),avatar:t(/class="who">\s*<img src="([^"]+)"/),rack:n(t(/class="cab-top">[\s\S]*?<b>([\s\S]*?)<\/b>/))}}var A0=(e,t)=>{try{return e?new URL(e,t).href:null}catch{return null}},j0=e=>(Array.isArray(e)?e:[]).reduce((e,t)=>e+(Number(t)||0),0);function M0(e,t=x0){let n=k0(e),r=n.scripts.find(e=>/\bconst\s+LIVE\s*=/.test(e));if(!r)throw Error(`ghzgod page: no project data found`);let i=O0(r,`LIVE`)||[],a=O0(r,`GAMES`)||[],o=O0(r,`SRC`)||[],s=O0(r,`UPSTREAM`)||[],c=O0(r,`REPO`)||`https://github.com/ghzgod/`,l=/\bconst\s+CONTRIBUTIONS\s*=\s*\{[^}]*?years:\s*(\[[^\]]*\])[^}]*?months:\s*(\[[^\]]*\])/.exec(r),u=l?j0(D0(l[1]).value)+j0(D0(l[2]).value):null,d=Number(/'GitHub Stars',\s*'(\d+)'/.exec(r)?.[1])||null,f=(e,n)=>({id:String(e.id),name:String(e.n),group:n,host:e.host||``,url:A0(e.u,t),repo:A0(e.repo,t),go:e.go||`Open`,desc:e.d||``,highlights:Array.isArray(e.hi)?e.hi.map(String):[],stack:e.stack&&typeof e.stack==`object`?e.stack:{},built:Object.values(e.stack||{}).map(e=>Array.isArray(e)?e[0]:e).filter(Boolean),arch:Array.isArray(e.arch)?e.arch.map(String):[],thumb:A0(e.th||e.img,t)}),p=[...i.map(e=>f(e,`site`)),...a.map(e=>f(e,`game`))];if(!p.length||p.some(e=>!e.name||!e.url))throw Error(`ghzgod page: project list unreadable`);let m=o.map(e=>({name:String(e.n),repo:A0(e.name,c),desc:e.d||``,stars:Number(e.s)||0,downloads:Number(e.dl)||0,lang:e.lang||``,icon:A0(e.icon,t),app:!!e.app}));return{source:`live`,fetched:Date.now(),profile:{name:n.name||`ghzgod`,github:A0(n.github,t)||`https://github.com/ghzgod`,slogan:n.slogan||``,avatar:A0(n.avatar,t),rack:n.rack||`GHZ-01`,page:t,apps:p.length+m.filter(e=>e.app).length,sites:i.length,games:a.length,stars:d,contributions:u},servers:p,plugins:m,upstream:s.map(e=>({repo:String(e.repo),stars:Number(e.stars)||0,prs:Number(e.prs)||0,url:`https://github.com/`+e.repo+`/pulls?q=is%3Apr+author%3Aghzgod+is%3Amerged`,thumb:A0(e.thumb,t)})),status:{},checkedAt:null}}function N0(e,t,n){let r=typeof AbortController<`u`?new AbortController:null,i=setTimeout(()=>r&&r.abort(),n);return e(t,{cache:`no-store`,signal:r?r.signal:void 0,credentials:`omit`}).finally(()=>clearTimeout(i))}async function P0(e,t,n,r){try{let i=await N0(t,new URL(`status.json`,n).href,r),a=i.ok?await i.json():null;a&&a.status&&typeof a.status==`object`&&(e.status=a.status,e.checkedAt=Number(a.t)||null)}catch{}return e}async function F0(){let t=await e(()=>import(`./ghzRack-pXykICI8.js`),[],import.meta.url);return{...t.default||t,source:`snapshot`}}async function I0({fetchFn:e=globalThis.fetch?.bind(globalThis),storage:t=globalThis.sessionStorage,base:n=x0,timeout:r=8e3,snapshot:i=F0}={}){try{let e=JSON.parse(t?.getItem(S0)||`null`);if(e&&e.data&&Date.now()-e.t<C0)return{...e.data,source:`cache`}}catch{}try{if(!e)throw Error(`no fetch`);let i=await N0(e,n,r);if(!i.ok)throw Error(`HTTP `+i.status);let a=await P0(M0(await i.text(),n),e,n,r);try{t?.setItem(S0,JSON.stringify({t:Date.now(),data:a}))}catch{}return a}catch(e){let t=await i();return t.error=String(e&&e.message||e),t}}var L0=2120,R0=`#6aa2e2`,z0=`#43c486`,B0=`#5aa8ff`,V0=`#e7a740`,H0=`#e5534b`,U0=`#e9edf2`,W0=`#9ba6b4`,G0=`#c4ccd6`,K0=`#29313c`,q0=`#9cc8f6`,J0=`#73a5dd`,Y0=`rgba(82,142,220,.6)`,X0=40,Z0=40,Q0=46,$0=2056/Q0,ev=X0,tv=860,nv={oled:[0,4],pdu:[4,1],sw:[5,2],plate:[7,1],servers:[8,21],vent:[29,1],nas:[30,8],id:[38,7],blank:[45,1]},rv=e=>Z0+e*$0,iv=3,av=[`#7fb3c9`,`#6f9ee0`,`#8f86d8`,`#6fb0b8`,`#7c97dc`,`#9a8bd6`,`#76a9cf`,`#86a0c8`],ov=e=>`${e}px VT323, monospace`,sv=e=>`800 ${e}px Doto, monospace`,J=(e,t=400)=>`${t} ${e}px Archivo, system-ui, sans-serif`,cv=null;function lv(){if(cv)return cv;if(typeof FontFace>`u`||typeof document>`u`)return cv=Promise.resolve(!1);let e=(e,t,n)=>new FontFace(e,`url(./fonts/${t})`,n).load().then(e=>(document.fonts.add(e),!0),()=>!1);return cv=Promise.all([e(`VT323`,`VT323-400.woff2`),e(`Doto`,`Doto-800.woff2`,{weight:`800`}),e(`Archivo`,`Archivo-var.woff2`,{weight:`100 900`})]),cv}async function uv(e,t,n){let r=(n?[t,e]:[e,t]).filter(Boolean);for(let e of r)try{let t=typeof document<`u`?new URL(e,document.baseURI).href:e,n=await fetch(t,{mode:`cors`,credentials:`omit`});if(!n.ok)continue;return await createImageBitmap(await n.blob())}catch{}return null}function Y(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function dv(e,t,n,r){let i=String(t).split(/\s+/),a=[],o=``;for(let t of i){let r=o?o+` `+t:t;e.measureText(r).width<=n||!o?o=r:(a.push(o),o=t)}if(o&&a.push(o),a.length>r){a.length=r;let t=a[r-1];for(;t&&e.measureText(t+`…`).width>n;)t=t.slice(0,-1);a[r-1]=t+`…`}return a}var fv=e=>e>=1e3?(e/1e3).toFixed(1).replace(/\.0$/,``)+`k`:String(e),pv=class extends E_{constructor(){super(900,L0,1),this.awake=!1,this.near=!1,this.data=null,this.images=new Map,this.base=null,this.baseDirty=!0,this.regions=[],this.buttons=[],this.hoverKey=null,this.panel=null,this.panelBox={x:54,y:rv(nv.plate[0])+4,w:792,h:(nv.servers[1]+1)*$0-8},this.t=0,this.tick=0,this.loads=0}wake(){if(this.awake)return;this.awake=!0,this.dirty=!0,lv().then(()=>{this.baseDirty=!0,this.dirty=!0});let e=!1;F0().then(t=>{e||this.setData(t)}).catch(()=>{}),this.loading=I0().then(t=>{e=!0,this.setData(t)})}setData(e){this.data=e,this.loads++,this.baseDirty=!0,this.dirty=!0,this.panel&&=null;let t=e.source===`snapshot`,n=[[e.profile.avatar,e.profile.avatarLocal],...e.servers.map(e=>[e.thumb,e.thumbLocal]),...e.plugins.map(e=>[e.icon,e.iconLocal]),...(e.upstream||[]).map(e=>[e.thumb,e.thumbLocal])];for(let[e,r]of n){let n=e||r;n&&!this.images.has(n)&&(this.images.set(n,null),uv(e,r,t).then(e=>{e&&(this.images.set(n,e),this.baseDirty=!0,this.dirty=!0)}))}}img(e,t){return this.images.get(e||t)||null}draw(){return this.awake&&this.data?super.draw():!1}update(e){if(this.t+=e,!this.near)return;let t=Math.floor(this.t*4);t!==this.tick&&(this.tick=t,this.dirty=!0)}_at(e,t,n){for(let r=e.length-1;r>=0;r--){let i=e[r];if(t>=i.x&&t<=i.x+i.w&&n>=i.y&&n<=i.y+i.h)return i}return null}_target(e,t){let n=e*900,r=t*L0;if(this.panel){let e=this._at(this.buttons,n,r);if(e)return e;let t=this.panelBox;if(n>=t.x&&n<=t.x+t.w&&r>=t.y&&r<=t.y+t.h)return{kind:`inside`,key:`inside`}}return this._at(this.regions,n,r)}hover(e,t){let n=e<0?null:this._target(e,t),r=n?n.key:null;r!==this.hoverKey&&(this.hoverKey=r,this.hovered=n,this.dirty=!0)}hit(e,t){let n=this._target(e,t),r={type:`ghz`};return n?n.kind===`link`?{type:`open`,url:n.url}:n.kind===`close`?(this.panel=null,this.dirty=!0,r):n.kind===`inside`?r:n.url&&!n.detail?{type:`open`,url:n.url}:(this.panel=this.panel&&this.panel.key===n.key?null:{kind:n.kind,ref:n.ref,key:n.key},this.dirty=!0,r):(this.panel&&(this.panel=null,this.dirty=!0),r)}uvOf(e){let t=this.regions.find(t=>t.key===e)||this.buttons.find(t=>t.key===e);return t?[(t.x+t.w/2)/900,(t.y+t.h/2)/L0]:null}paint(e){(this.baseDirty||!this.base)&&this._paintBase(),e.drawImage(this.base,0,0),this._paintLive(e);let t=this.hovered;t&&t.kind!==`inside`&&t.kind!==`link`&&t.kind!==`close`&&this._paintHover(e,t),this.panel?this._paintPanel(e):this.buttons=[]}_paintBase(){this.baseDirty=!1,this.base||(this.base=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(900,L0),this.base.width=900,this.base.height=L0);let e=this.base.getContext(`2d`),t=this.data;this.regions=[],e.save(),e.clearRect(0,0,900,L0),e.fillStyle=`#12161c`,e.fillRect(0,0,900,L0),this._top(e,t),this._posts(e),this._oled(e),this._pdu(e),this._switch(e),this._plate(e,t),t.servers.forEach((t,n)=>this._server(e,t,n)),this._vent(e,rv(nv.vent[0]),$0),this._nas(e,t),this._idCard(e,t),this._blank(e,rv(nv.blank[0]),$0),this._cables(e,t),e.fillStyle=`#313944`,e.fillRect(0,2096,900,1),e.fillStyle=`#05070a`;for(let t=180;t<720;t+=14)e.fillRect(t,2105,8,6);e.restore()}_top(e,t){e.fillStyle=`#12161c`,e.fillRect(0,0,900,Z0),e.fillStyle=`#313944`,e.fillRect(0,39,900,1);let n=this.img(t.profile.avatar,t.profile.avatarLocal);e.save(),Y(e,22,9,22,22,4),e.clip(),n?e.drawImage(n,22,9,22,22):(e.fillStyle=R0,e.fill()),e.restore(),e.font=J(16,800),e.fillStyle=W0,e.textBaseline=`middle`,e.textAlign=`left`,e.letterSpacing=`0.4px`,e.fillText(t.profile.rack||`GHZ-01`,56,21);let r=e.measureText(t.profile.rack||`GHZ-01`).width;e.letterSpacing=`0px`,e.globalAlpha=.7,e.fillStyle=`#05070a`;for(let t=56+r+16;t<876;t+=20)e.fillRect(t,Z0/2-5,14,10);e.globalAlpha=1}_posts(e){for(let[t,n]of[[0,!0],[860,!1]]){e.fillStyle=`#191e25`,e.fillRect(t,Z0,X0,2056),e.font=J(10,600),e.fillStyle=W0,e.textBaseline=`middle`;for(let r=0;r<Q0;r++){let i=rv(r);e.fillStyle=`#05070a`;let a=n?t+X0-13:t+6;e.fillRect(a,i+5,7,7),e.fillRect(a,i+$0-12,7,7),e.fillStyle=W0,e.textAlign=n?`left`:`right`,e.fillText(String(Q0-r),n?t+4:t+X0-4,i+$0/2)}}}_face(e,t,n,{ears:r=!0}={}){let i=e.createLinearGradient(0,t,0,t+n);if(i.addColorStop(0,`#30353c`),i.addColorStop(.04,`#24282e`),i.addColorStop(.13,`#1c2026`),i.addColorStop(.89,`#171b20`),i.addColorStop(1,`#080a0d`),Y(e,34,t+1,832,n-2,3),e.fillStyle=i,e.fill(),r)for(let r of[34,848]){e.fillStyle=`#262d36`,e.fillRect(r,t+1,18,n-2),e.fillStyle=`rgba(255,255,255,.05)`,e.fillRect(r,t+1,1,n-2);for(let i of n>$0*1.5?[t+12,t+n-12]:[t+n/2])this._screw(e,r+9,i)}}_screw(e,t,n){let r=e.createRadialGradient(t-1.5,n-1.5,.5,t,n,5);r.addColorStop(0,`#c9d0d8`),r.addColorStop(.6,`#6c757f`),r.addColorStop(1,`#30363e`),e.beginPath(),e.arc(t,n,4.5,0,Math.PI*2),e.fillStyle=r,e.fill(),e.strokeStyle=`rgba(0,0,0,.6)`,e.lineWidth=1,e.beginPath(),e.moveTo(t-2.5,n),e.lineTo(t+2.5,n),e.stroke()}_glass(e,t,n,r,i,a=5){Y(e,t,n,r,i,a),e.fillStyle=`#03070d`,e.fill(),e.strokeStyle=`rgba(255,255,255,.07)`,e.lineWidth=1,e.stroke()}_glowText(e,t,n,r,i,a,o=Y0,s=6){e.font=i,e.fillStyle=a,e.shadowColor=o,e.shadowBlur=s,e.fillText(t,n,r),e.shadowBlur=0,e.shadowColor=`transparent`}_oled(e){let t=rv(nv.oled[0]),n=nv.oled[1]*$0;this._face(e,t,n);let r=t+12,i=n-24;this._glass(e,64,r,772,i),e.save(),Y(e,64,r,772,i,5),e.clip(),e.fillStyle=`rgba(80,130,200,.07)`;for(let t=r+4;t<r+i;t+=6)for(let n=68;n<836;n+=6)e.fillRect(n,t,2,2);let a=r+i*.46,o=(e,t)=>[558.0799999999999+(e-t)*5,a+(e+t)*2.6];e.fillStyle=`rgba(110,170,240,.2)`;for(let t=-7;t<=7;t+=2)for(let n=10;n<30;n++)for(let[r,i]of[[t,n],[t,-n],[n,t],[-n,t]]){let[t,n]=o(r,i);t>70&&t<828&&e.fillRect(t,n,2,2)}for(let t=-9;t<=9;t++)for(let n=-9;n<=9;n++){let r=Math.max(Math.abs(t),Math.abs(n)),[i,a]=o(t,n);e.fillStyle=r===9?`rgba(150,200,255,.75)`:r===8?`rgba(30,60,100,.6)`:r<=4?t+n&1?`rgba(110,170,240,.35)`:`rgba(170,215,255,.85)`:`rgba(110,170,240,.5)`,e.fillRect(i,a-(r<=4?4:0),3,3)}e.restore(),this.oledBox={x:64,y:r,w:772,h:i},this.regions.push({x:64,y:r,w:772,h:i,kind:`page`,key:`oled`,url:this.data.profile.page,detail:!1})}_pdu(e){let t=rv(nv.pdu[0]),n=$0;this._face(e,t,n),this._glass(e,66,t+8,64,28.695652173913047,3),e.font=J(10,700),e.fillStyle=G0,e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillText(`AMPS`,138,t+22),e.font=J(8,500),e.fillStyle=W0,e.fillText(`PDU / 120V`,138,t+33),this.pduOut=[];for(let r=0;r<8;r++){let i=220+r*66,a=t+7;Y(e,i,a,30,30.695652173913047,3),e.fillStyle=`#050608`,e.fill(),e.strokeStyle=`#41474c`,e.stroke();let o=e.createLinearGradient(i,a,i,a+n-14);o.addColorStop(0,`#3a3e43`),o.addColorStop(1,`#15171a`),Y(e,i+3,a+3,24,24.695652173913047,5),e.fillStyle=o,e.fill(),e.strokeStyle=`#0b0c0e`,e.stroke(),e.fillStyle=`#080a0b`,e.fillRect(i+8,a+10,14,2),e.fillRect(i+8,a+15,14,2),e.font=J(8,600),e.fillStyle=W0,e.fillText(String(r+1),i-10,t+n-8),this.pduOut.push([i+15,a+n-14])}Y(e,806,t+7,22,30.695652173913047,3),e.fillStyle=`#5a0e0c`,e.fill(),Y(e,809,t+9,16,24.695652173913047,2),e.fillStyle=`#d23a2c`,e.fill(),e.fillStyle=`#ffd9d0`,e.fillRect(816,t+14,2,8)}_switch(e){let t=rv(nv.sw[0]),n=nv.sw[1]*$0;this._face(e,t,n),this._glass(e,64,t+12,210,n-24,4),this.swLcd={x:64,y:t+12,w:210,h:n-24},e.fillStyle=`#05070a`,e.fillRect(284,t+10,4,n-20),e.font=J(8,700),e.fillStyle=W0,e.textAlign=`left`,e.textBaseline=`middle`,[`PWR`,`SYS`,`ALM`].forEach((n,r)=>e.fillText(n,308,t+18+r*12)),e.font=J(7,600),e.fillText(`24 × 1GbE`,298,t+60),e.fillText(`MANAGED SWITCH`,298,t+70),Y(e,362,t+22,24,20,2),e.fillStyle=`#0a0c0f`,e.fill(),e.strokeStyle=`#3a4048`,e.stroke(),e.fillText(`CONSOLE`,356,t+52),this.swLed={x:301,y:t+18},this.ports=[];for(let n=0;n<24;n++){let r=n>>1,i=n&1,a=406+r*27+(r>=6?6:0),o=t+14+i*34;Y(e,a,o,23,22,2),e.fillStyle=`#040507`,e.fill(),e.strokeStyle=`#2b3138`,e.stroke(),e.fillStyle=`#c9a24a`;for(let t=0;t<6;t++)e.fillRect(a+4+t*2.6,o+3,1.2,4);e.font=J(7,600),e.fillStyle=W0,e.textAlign=`center`,e.fillText(String(n+1),a+11.5,i?o+28:o-5),this.ports.push({x:a+11.5,y:o+11,row:i})}e.font=J(7,700),e.fillStyle=W0,e.textAlign=`left`,e.fillText(`10G SFP+ UPLINK`,748,t+12);for(let n=0;n<2;n++)Y(e,748+n*38,t+22,32,22,2),e.fillStyle=`#040507`,e.fill(),e.strokeStyle=`#3a4048`,e.stroke(),e.fillStyle=`#1b2026`,e.fillRect(748+n*38+5,t+28,22,10)}_plate(e,t){let n=rv(nv.plate[0]),r=$0;this._face(e,n,r),this._glass(e,66,n+9,200,26.695652173913047,3),this.plateLcd={x:66,y:n+9,w:200,h:26.695652173913047},e.fillStyle=K0,e.fillRect(280,n+r/2,554,1)}_fan(e,t,n,r){if(!this.fanSprite||this.fanSprite.width!==r){let e=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(r,r);e.width=e.height=r;let t=e.getContext(`2d`),n=r/2;Y(t,0,0,r,r,6),t.fillStyle=`#0b0e12`,t.fill(),t.beginPath(),t.arc(n,n,r*.46,0,Math.PI*2),t.fillStyle=`#080b0f`,t.fill(),t.strokeStyle=`#424950`,t.stroke(),t.save(),t.translate(n,n);for(let e=0;e<7;e++)t.rotate(Math.PI*2/7),t.beginPath(),t.moveTo(r*.04,-r*.08),t.quadraticCurveTo(r*.28,-r*.32,r*.34,-r*.16),t.quadraticCurveTo(r*.44,r*.06,r*.16,r*.14),t.closePath(),t.fillStyle=`#383e46`,t.fill(),t.strokeStyle=`#151a20`,t.lineWidth=.6,t.stroke();t.strokeStyle=`#5d646e`,t.lineWidth=1;for(let e of[.2,.32,.43])t.beginPath(),t.arc(0,0,r*e,0,Math.PI*2),t.stroke();t.strokeStyle=`#555d66`,t.lineWidth=1.2,t.beginPath(),t.moveTo(-r*.37,-r*.37),t.lineTo(r*.37,r*.37),t.moveTo(r*.37,-r*.37),t.lineTo(-r*.37,r*.37),t.stroke(),t.beginPath(),t.arc(0,0,r*.12,0,Math.PI*2),t.fillStyle=`#2b3036`,t.fill(),t.strokeStyle=`#464b52`,t.stroke(),t.restore(),this.fanSprite=e}e.drawImage(this.fanSprite,t,n)}_fans(e,t,n,r){let i=Math.min(56,Math.floor((r-22)/2)),a=n+(r-2*i-6)/2;for(let n=0;n<2;n++)for(let r=0;r<2;r++)this._fan(e,t+r*(i+6),a+n*(i+6),i);return 2*i+6}_nic(e,t,n,r){e.font=J(8,700),e.fillStyle=W0,e.textAlign=`center`,e.textBaseline=`middle`;let i=t+16,a=n+(r-118)/2;Y(e,i-6,a,12,10,2),e.fillStyle=`#1e242b`,e.fill(),e.strokeStyle=`#3a414a`,e.stroke(),e.fillText(`ID`,i,a+17),e.beginPath(),e.arc(i,a+34,7,0,Math.PI*2),e.fillStyle=`#10151a`,e.fill(),e.strokeStyle=`#3a414a`,e.stroke(),e.fillText(`PWR`,i,a+49);let o=[];for(let t=0;t<2;t++){let n=a+60+t*30;Y(e,i-11,n,22,18,2),e.fillStyle=`#040507`,e.fill(),e.strokeStyle=`#3a4048`,e.stroke(),e.fillStyle=`#c9a24a`;for(let t=0;t<6;t++)e.fillRect(i-7+t*2.6,n+3,1.2,4);e.fillStyle=W0,e.fillText(String(t+1),i,n+24),o.push({x:i,y:n+9})}return{id:{x:i,y:a+5},pwr:{x:i,y:a+34},ports:o}}_server(e,t,n){let r=iv*$0,i=rv(nv.servers[0])+n*r;this._face(e,i,r);let a=i+10,o=114.08695652173913;this._glass(e,62,a,196,o);let s=this.img(t.thumb,t.thumbLocal);if(s){e.save(),Y(e,63,a+1,194,112.08695652173913,4),e.clip();let n=Math.max(196/s.width,o/s.height),r=t.id===`vi`?(196-s.width*n)*.4:t.id===`cw`||t.id===`gw`?0:(196-s.width*n)/2;e.globalAlpha=.72,e.drawImage(s,62+r,a,s.width*n,s.height*n),e.globalAlpha=1,e.fillStyle=`rgba(3,7,13,.4)`,e.fillRect(62,a,196,o),e.fillStyle=`rgba(2,8,18,.16)`;for(let t=a;t<a+o;t+=3)e.fillRect(62,t,196,1);let i=e.createLinearGradient(62,a,160,a+o);i.addColorStop(0,`rgba(255,255,255,.1)`),i.addColorStop(.34,`rgba(255,255,255,0)`),e.fillStyle=i,e.fillRect(62,a,196,o),e.restore()}else e.font=sv(18),e.fillStyle=`rgba(115,165,221,.35)`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.name.toUpperCase(),160,a+o/2,180);this._glass(e,270,a,384,o),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.font=sv(28);let c=28;for(;c>18&&e.measureText(t.name).width>284;)--c,e.font=sv(c);this._glowText(e,t.name,284,a+34,sv(c),q0),e.font=ov(22),dv(e,t.desc,356,2).forEach((t,n)=>this._glowText(e,t,284,a+59+n*20,ov(22),J0,`rgba(82,142,220,.45)`,4)),e.font=ov(18);let l=`Built with `+t.built.join(`, `);this._glowText(e,dv(e,l,274,1)[0],284,a+o-9,ov(18),`#5f8fc4`,`rgba(82,142,220,.35)`,3);let u=[];for(let t=0;t<2;t++){let n=580+t*36,r=a+9;Y(e,n,r,30,30,4),e.fillStyle=`rgba(6,28,58,.88)`,e.fill(),e.strokeStyle=`rgba(140,188,242,.35)`,e.lineWidth=1,e.stroke(),e.strokeStyle=`#8cbcf2`,e.fillStyle=`#8cbcf2`,e.lineWidth=1.6,t===0?(e.beginPath(),e.arc(n+15,r+15,9,0,Math.PI*2),e.stroke(),e.fillRect(n+14,r+13,2.2,8),e.fillRect(n+14,r+9,2.2,2.2)):(e.strokeRect(n+7,r+9,14,14),e.beginPath(),e.moveTo(n+14,r+16),e.lineTo(n+23,r+7),e.moveTo(n+17,r+7),e.lineTo(n+23,r+7),e.lineTo(n+23,r+13),e.stroke()),u.push({x:n,y:r,w:30,h:30})}this._fans(e,666,i,r);let d=this._nic(e,794,i,r);t._ui={y:i,h:r,lcd:{x:270,y:a,w:384,h:o},nic:d,keys:u},this.regions.push({x:ev,y:i,w:820,h:r,kind:`server`,ref:t,key:`srv:`+t.id,detail:!0}),this.regions.push({...u[1],kind:`open`,ref:t,key:`open:`+t.id,url:t.url,detail:!1})}_vent(e,t,n){this._face(e,t,n,{ears:!0}),e.fillStyle=`#05070a`;for(let r=68;r<832;r+=5)e.fillRect(r,t+10,3,n-20)}_blank(e,t,n){this._face(e,t,n),e.fillStyle=`rgba(150,168,190,.12)`;for(let r=70;r<830;r+=3)e.fillRect(r,t+n/2-1,1,2)}_nas(e,t){let n=rv(nv.nas[0]),r=nv.nas[1]*$0;this._face(e,n,r),this._glass(e,66,n+12,686,92),this.nasLcd={x:66,y:n+12,w:686,h:92};for(let t=0;t<2;t++)this._fan(e,756+t*40,n+12+27,38);let i=t.plugins.filter(e=>e.app),a=i.reduce((e,t)=>e+t.stars,0),o=i.reduce((e,t)=>e+t.downloads,0);e.textAlign=`left`,e.textBaseline=`alphabetic`,e.strokeStyle=J0,e.lineWidth=2,e.beginPath(),[6,14,9,18,7,12].forEach((t,r)=>{e.moveTo(86+r*5,n+58-t/2),e.lineTo(86+r*5,n+58+t/2)}),e.stroke(),this._glowText(e,`My Unraid Plugins`,130,n+52,sv(26),q0),this._glowText(e,`⚡${i.length}   ⤓${o>=1e3?(o/1e3).toFixed(1)+`K`:o}   ★${a}`,130,n+82,ov(24),J0,`rgba(82,142,220,.45)`,4);let s=n+12+46-6;e.fillStyle=`rgba(115,165,221,.35)`;for(let t=0;t<48;t++)for(let n of[14,22,30])e.fillRect(692+Math.cos(t/48*Math.PI*2)*n,s+Math.sin(t/48*Math.PI*2)*n*.9,2,2);e.font=ov(14),e.fillStyle=J0,e.textAlign=`center`,e.fillText(`SEEKING`,692,n+92+6),this.platter={x:692,y:s};let c=n+12+92+14,l=r-(c-n)-12;for(let t=0;t<6;t++){let n=66+t*129,r=i[t];Y(e,n,c,123,l,4),e.fillStyle=`#0f1318`,e.fill(),e.strokeStyle=`#2f3742`,e.lineWidth=1,e.stroke(),e.fillStyle=`#05070a`;for(let t=n+8;t<n+123-30;t+=4)e.fillRect(t,c+8,2,6);if(!r){e.fillStyle=`rgba(150,168,190,.08)`;for(let t=n+6;t<n+123-6;t+=3)e.fillRect(t,c+24,1,l-60);e.font=J(13,500),e.fillStyle=W0,e.textAlign=`left`,e.fillText(`Open bay`,n+10,c+l-14);continue}e.fillStyle=z0,e.beginPath(),e.arc(n+123-12,c+11,3,0,Math.PI*2),e.fill(),e.fillStyle=B0,e.beginPath(),e.arc(n+123-22,c+11,3,0,Math.PI*2),e.fill();let a=this.img(r.icon,r.iconLocal),o=n+61.5-22,s=c+30;e.save(),Y(e,o,s,44,44,9),e.clip(),a?e.drawImage(a,o,s,44,44):(e.fillStyle=`#0b0d10`,e.fillRect(o,s,44,44),e.strokeStyle=`#e9edf2`,e.lineWidth=2.5,e.beginPath(),e.arc(o+20,s+20,7,0,Math.PI*2),e.moveTo(o+25,s+25),e.lineTo(o+31,s+31),e.stroke()),e.restore(),e.fillStyle=`#29313c`,e.fillRect(n+1,s+54,121,1),e.textAlign=`left`,e.font=J(15,700),e.fillStyle=U0;let u=dv(e,r.name,107,2);u.forEach((t,r)=>e.fillText(t,n+8,s+76+r*17)),e.font=J(12,400),e.fillStyle=W0,dv(e,r.desc,107,3).forEach((t,r)=>e.fillText(t,n+8,s+80+u.length*17+r*15)),e.font=J(12,600),r.downloads&&(e.fillStyle=W0,e.fillText(`⤓ `+r.downloads+` downloads`,n+8,c+l-30)),e.fillStyle=`#e8c45a`,e.fillText(`★`,n+8,c+l-12),e.fillStyle=G0,e.fillText(String(r.stars),n+24,c+l-12),this.regions.push({x:n,y:c,w:123,h:l,kind:`plugin`,ref:r,key:`plugin:`+r.name,detail:!0})}this.nasNic={x:810,y:n+30}}_idCard(e,t){let n=rv(nv.id[0]),r=nv.id[1]*$0,i=t.profile;this._face(e,n,r);let a=e.createLinearGradient(0,n+10,0,n+r-10);a.addColorStop(0,`#13203a`),a.addColorStop(1,`#09111f`),Y(e,66,n+10,768,r-20,10),e.fillStyle=a,e.fill(),e.strokeStyle=`rgba(106,162,226,.35)`,e.lineWidth=1.5,e.stroke();let o=this.img(i.avatar,i.avatarLocal);e.save(),Y(e,84,n+26,88,88,12),e.clip(),o?e.drawImage(o,84,n+26,88,88):(e.fillStyle=R0,e.fillRect(84,n+26,88,88)),e.restore(),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.font=J(46,800),e.fillStyle=U0,e.fillText(i.name,188,n+66),e.font=J(17,500),e.fillStyle=`#8fb8e8`,e.fillText(i.github.replace(/^https?:\/\//,``),190,n+90),e.font=J(17,600),e.fillStyle=G0,e.fillText(i.slogan,190,n+113),this.regions.push({x:78,y:n+20,w:440,h:100,kind:`profile`,ref:i,key:`profile`,url:i.github,detail:!1}),e.font=J(12,700),e.fillStyle=W0,e.textAlign=`right`,e.letterSpacing=`1.5px`,e.fillText(`GHZGOD’S RACK`,816,n+36),e.letterSpacing=`0px`,e.font=J(12,500),e.fillStyle=`#8fb8e8`,e.fillText(`after ghzgod.github.io`,816,n+54),this.regions.push({x:634,y:n+20,w:190,h:44,kind:`page`,ref:i,key:`page`,url:i.page,detail:!1});let s=n+132,c=(t,n,i,a,o)=>{Y(e,t,s,n,r-132-22,8),e.fillStyle=`rgba(8,16,30,.55)`,e.fill(),e.strokeStyle=`rgba(106,162,226,.18)`,e.stroke(),e.textAlign=`left`,e.font=J(13,600),e.fillStyle=G0,e.fillText(i,t+12,s+24),e.font=J(46,800),e.fillStyle=`#cfe2fa`,e.fillText(a,t+12,s+88),o&&(e.font=J(11,500),e.fillStyle=W0,e.fillText(o,t+12,s+112,n-20))};c(80,150,`Applications shipped`,String(i.apps),`${i.sites} sites · ${i.games} game · ${i.apps-i.sites-i.games} plugins`),c(240,130,`GitHub Stars`,i.stars==null?`–`:String(i.stars),`Across my own repos`),c(380,150,`GitHub contributions`,i.contributions==null?`–`:String(i.contributions),`since 2015`),Y(e,540,s,280,r-132-22,8),e.fillStyle=`rgba(8,16,30,.55)`,e.fill(),e.strokeStyle=`rgba(106,162,226,.18)`,e.stroke(),e.textAlign=`left`,e.font=J(13,600),e.fillStyle=G0,e.fillText(`Notable project contributions`,552,s+24),(t.upstream||[]).slice(0,2).forEach((t,n)=>{let r=s+38+n*50,i=this.img(t.thumb,t.thumbLocal);e.save(),Y(e,552,r,36,36,6),e.clip(),i?e.drawImage(i,552,r,36,36):(e.fillStyle=`#26354b`,e.fillRect(552,r,36,36)),e.restore(),e.font=J(15,700),e.fillStyle=U0,e.fillText(t.repo.split(`/`)[1],596,r+16),e.font=J(12,500),e.fillStyle=W0,e.fillText(t.prs+` merged pull request`+(t.prs===1?``:`s`),596,r+32),e.textAlign=`right`,e.font=J(13,700),e.fillStyle=G0,e.fillText(`★ `+fv(t.stars),808,r+22),e.textAlign=`left`,this.regions.push({x:546,y:r-4,w:268,h:44,kind:`upstream`,ref:t,key:`up:`+t.repo,url:t.url,detail:!1})})}_cables(e,t){this.pduOut.forEach(([t,n],r)=>{let i=rv(nv.pdu[0]+1)-3-(7-r)*.6,a=new Path2D;a.moveTo(t,n-4),a.lineTo(t,i-6),a.quadraticCurveTo(t,i,t+8,i),a.lineTo(844,i),e.lineCap=`round`,e.strokeStyle=`rgba(0,0,0,.65)`,e.lineWidth=6,e.stroke(a),e.strokeStyle=`#1b1e23`,e.lineWidth=4.5,e.stroke(a),e.strokeStyle=`rgba(255,255,255,.12)`,e.lineWidth=1,e.stroke(a)});let n=t.servers.map(e=>e._ui.nic.ports[0]).concat([{x:826,y:rv(nv.nas[0])+98}]),r=rv(nv.sw[0]),i=nv.sw[1]*$0;this.cablePaths=[],n.forEach((t,n)=>{let a=this.ports[n*2+1]||this.ports[n],o=852-n*2.4,s=r+i+6+n*3,c=new Path2D;c.moveTo(a.x,a.y),c.lineTo(a.x,s-14),c.quadraticCurveTo(a.x,s,a.x+16,s),c.lineTo(o-14,s),c.quadraticCurveTo(o,s,o,s+14),c.lineTo(o,t.y-16),c.quadraticCurveTo(o,t.y,o-16,t.y),c.lineTo(t.x,t.y),this.cablePaths.push({path:c,color:av[n%av.length],port:a,end:t}),this._cable(e,c,av[n%av.length],!1)});for(let t of this.cablePaths)for(let n of[t.port,t.end])Y(e,n.x-7,n.y-7,14,14,2),e.fillStyle=t.color,e.fill(),e.strokeStyle=`rgba(0,0,0,.6)`,e.stroke()}_cable(e,t,n,r){e.lineCap=`round`,e.lineJoin=`round`,r&&(e.shadowColor=`rgba(140,196,255,.8)`,e.shadowBlur=10),e.strokeStyle=`rgba(0,0,0,.55)`,e.lineWidth=6,e.stroke(t),e.strokeStyle=r?`#8cc4ff`:n,e.lineWidth=4,e.stroke(t),e.shadowBlur=0,e.strokeStyle=`rgba(255,255,255,.25)`,e.lineWidth=1.2,e.stroke(t)}_led(e,t,n,r,i,a){e.beginPath(),e.arc(t,n,r,0,Math.PI*2),a?(e.shadowColor=i,e.shadowBlur=8,e.fillStyle=i,e.fill(),e.shadowBlur=0):(e.fillStyle=`#1a1f25`,e.fill())}_paintLive(e){let t=this.data,n=this.t,r=t.servers.filter(e=>t.status[e.id]===`up`).length,i=t.servers.every(e=>t.status[e.id]),a=this.oledBox;e.textAlign=`left`,e.textBaseline=`alphabetic`;let o=i?`${r} OF ${t.servers.length} SYSTEMS ONLINE`:`${t.servers.length} SYSTEMS UNCHECKED`,s=t.checkedAt?new Date(t.checkedAt).toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}).toUpperCase():`--:--`;this._glowText(e,o,a.x+22,a.y+52,sv(30),q0),this._glowText(e,`LAST CHECK `+s,a.x+22,a.y+88,sv(30),q0),e.textAlign=`right`;let c=42+Math.round(Math.sin(n*.05)*1.4+.4);this._glowText(e,`SYS TEMP ${c}°C`,a.x+a.w-22,a.y+a.h-20,sv(26),q0),e.textAlign=`left`;let l=t.source===`snapshot`?`SNAPSHOT`:`LIVE `+new URL(t.profile.page).host.toUpperCase();this._glowText(e,l,a.x+22,a.y+a.h-20,ov(20),J0,`rgba(82,142,220,.45)`,3);let u=rv(nv.pdu[0]);e.font=sv(26),e.fillStyle=`#ff4d3d`,e.shadowColor=`rgba(255,60,40,.7)`,e.shadowBlur=6,e.fillText((2.3+.1*(Math.floor(n/3)%3)).toFixed(1),76,u+33),e.shadowBlur=0;let d=this.swLcd,f=Math.max(0,Math.floor(n/4)%t.servers.length);e.font=J(8,700),e.fillStyle=W0,e.fillText(`NETWORK MONITOR`,d.x+10,d.y+16),this._glowText(e,`${r+1} / 24`,d.x+10,d.y+44,sv(24),q0),this._glowText(e,`LINKED`,d.x+104,d.y+42,ov(18),J0,Y0,3),e.font=ov(15),e.fillStyle=J0,e.fillText(`PORT ${f*2+2} ${t.servers[f].name.toUpperCase()}`,d.x+10,d.y+58,d.w-20);for(let t=0;t<8;t++)this._led(e,d.x+132+t*9,d.y+18,2.2,z0,(Math.floor(n*6)+t*3)%7>1);this._led(e,this.swLed.x,this.swLed.y,3,z0,!0),this._led(e,this.swLed.x,this.swLed.y+12,3,z0,Math.floor(n*2)%2==0),this._led(e,this.swLed.x,this.swLed.y+24,3,V0,!1),this.cablePaths.forEach((r,i)=>{let a=i>=t.servers.length||t.status[t.servers[i].id]===`up`;this._led(e,r.port.x-8,r.port.y-13,1.8,z0,a&&Math.floor(n*(4+i*.7))%3!=0)});let p=this.plateLcd;this._glowText(e,`Online servers`,p.x+12,p.y+21,ov(22),J0,Y0,3),this._glowText(e,`${r} of ${t.servers.length}`,p.x+140,p.y+21,ov(22),q0,Y0,3),t.servers.forEach((r,i)=>{let a=r._ui,o=t.status[r.id],s=o===`up`;this._led(e,a.nic.pwr.x,a.nic.pwr.y,4.5,s?z0:o===`down`?H0:V0,s||!o||Math.floor(n*2)%2==0);let c=this.panel&&this.panel.ref===r||this.hovered&&this.hovered.ref===r;e.fillStyle=c?B0:`#1e242b`,c&&(e.shadowColor=B0,e.shadowBlur=8),e.fillRect(a.nic.id.x-4,a.nic.id.y-3,8,6),e.shadowBlur=0;let l=1.1+i*.37%.9,u=a.nic.ports[0];this._led(e,u.x-8,u.y-7,1.8,z0,s&&n%l>l*.35),this._led(e,u.x+8,u.y-7,1.8,V0,s),e.textAlign=`right`,e.font=ov(18),e.fillStyle=s?z0:o===`down`?H0:W0,e.fillText(s?`Online`:o===`down`?`No response`:`Unchecked`,a.lcd.x+a.lcd.w-14,a.lcd.y+a.lcd.h-9),e.textAlign=`left`}),this._led(e,this.nasNic.x,this.nasNic.y,4,z0,!0);let m=n*2.3;e.fillStyle=q0,e.fillRect(this.platter.x+Math.cos(m)*22-2,this.platter.y+Math.sin(m)*20-2,4,4)}_paintHover(e,t){if(e.save(),e.strokeStyle=R0,e.lineWidth=3,e.shadowColor=`rgba(106,162,226,.85)`,e.shadowBlur=14,Y(e,t.x+1.5,t.y+2.5,t.w-3,t.h-5,4),e.stroke(),e.restore(),t.kind===`server`){let n=t.ref,r=n._ui;e.save(),Y(e,r.lcd.x,r.lcd.y,r.lcd.w,r.lcd.h,5),e.globalCompositeOperation=`lighter`,e.fillStyle=`rgba(60,110,180,.13)`,e.fill(),e.restore();let i=r.keys[0];Y(e,i.x,i.y,i.w,i.h,4),e.fillStyle=`rgba(29,91,166,.7)`,e.fill(),e.strokeStyle=`#8cbcf2`,e.lineWidth=1.5,e.stroke();let a=this.cablePaths[this.data.servers.indexOf(n)];a&&this._cable(e,a.path,a.color,!0),this._tip(e,n.host+`  ·  click for details`,t)}else t.kind===`plugin`?this._tip(e,t.ref.repo.replace(/^https:\/\//,``)+`  ·  click for details`,t):t.url&&this._tip(e,t.url.replace(/^https:\/\//,``).replace(/\/pulls\?.*$/,``)+`  ·  click to open`,t)}_tip(e,t,n){e.font=ov(22);let r=e.measureText(t).width+24,i=Math.min(tv-r-8,Math.max(48,n.x+n.w/2-r/2)),a=n.y+n.h+30+6<2096?n.y+n.h+2:n.y-30-2;Y(e,i,a,r,30,5),e.fillStyle=`rgba(4,10,20,.94)`,e.fill(),e.strokeStyle=R0,e.lineWidth=1.5,e.stroke(),e.textAlign=`left`,e.textBaseline=`alphabetic`,this._glowText(e,t,i+12,a+21,ov(22),q0,Y0,3)}_paintPanel(e){let{kind:t,ref:n}=this.panel,{x:r,y:i,w:a,h:o}=this.panelBox;this.buttons=[],e.save(),e.shadowColor=`rgba(0,0,0,.7)`,e.shadowBlur=24,Y(e,r,i,a,o,12),e.fillStyle=`#0b1019`,e.fill(),e.shadowBlur=0,e.strokeStyle=`rgba(106,162,226,.6)`,e.lineWidth=2,e.stroke(),e.restore();let s=i+o-30-52;e.save(),e.beginPath(),e.rect(r,i,a,s-14-i),e.clip();let c=i+30;e.textAlign=`left`,e.textBaseline=`alphabetic`;let l=t===`server`?this.img(n.thumb,n.thumbLocal):t===`plugin`?this.img(n.icon,n.iconLocal):null,u=n.name,d=t===`server`?n.host:n.repo.replace(/^https:\/\//,``);if(t===`server`){let t=a-60,n=Math.round(t*.3);if(this._glass(e,r+30,c,t,n,8),l){e.save(),Y(e,r+30+1,c+1,t-2,n-2,7),e.clip();let i=Math.max(t/l.width,n/l.height);e.globalAlpha=.85,e.drawImage(l,r+30,c,l.width*i,l.height*i),e.globalAlpha=1,e.restore()}c+=n+50}else l&&(e.save(),Y(e,r+30,c,72,72,14),e.clip(),e.drawImage(l,r+30,c,72,72),e.restore()),c+=120;this._glowText(e,u,r+30,c,sv(44),q0),e.font=ov(24),e.fillStyle=`#8fb8e8`,e.fillText(d+(t===`server`?`   ·   `+(n.group===`game`?`GAME`:`LIVE SITE`):`   ·   UNRAID PLUGIN`),r+30,c+32),c+=74,e.font=ov(30);for(let t of dv(e,n.desc,a-60,3))this._glowText(e,t,r+30,c,ov(30),q0,Y0,3),c+=30;if(c+=14,t===`server`){e.font=ov(24);for(let t of n.highlights.slice(0,4)){let n=dv(e,t,a-60-26,2);e.fillStyle=R0,e.fillRect(r+30+2,c-11,8,8),n.forEach((t,n)=>{e.fillStyle=G0,e.fillText(t,r+30+24,c+n*24)}),c+=n.length*24+8}c+=10;for(let[t,i]of Object.entries(n.stack)){e.font=ov(22),e.fillStyle=W0,e.fillText(t.toUpperCase(),r+30,c);let n=r+30+130;for(let t of[].concat(i)){let r=e.measureText(t).width+18;Y(e,n,c-19,r,26,4),e.fillStyle=`rgba(47,111,187,.25)`,e.fill(),e.strokeStyle=`rgba(106,162,226,.45)`,e.stroke(),e.fillStyle=q0,e.fillText(t,n+9,c),n+=r+8}c+=34}if(n.arch.length){c+=8,e.font=ov(22),e.fillStyle=W0,e.fillText(`HOW IT WORKS`,r+30,c),c+=28;for(let t of dv(e,n.arch.join(`  →  `),a-60,3))e.fillStyle=J0,e.fillText(t,r+30,c),c+=24}}else e.font=ov(26),e.fillStyle=G0,e.fillText(`★ ${n.stars} stars on GitHub`,r+30,c),c+=32,n.downloads&&(e.fillText(`⤓ ${n.downloads.toLocaleString()} downloads through Community Applications`,r+30,c),c+=32),n.lang&&(e.fillStyle=W0,e.fillText(`Written in `+n.lang,r+30,c),c+=32);e.restore();let f=t===`server`?[[n.go+` ↗`,n.url,!0],n.repo?[`Source on GitHub ↗`,n.repo,!1]:null]:[[`Open on GitHub ↗`,n.repo,!0]],p=r+30;e.font=J(20,700);for(let t of f.filter(Boolean)){let[n,r,i]=t,a=e.measureText(n).width+40,o=this.hoverKey===`link:`+r;Y(e,p,s,a,52,8),e.fillStyle=i?o?`#3b80cf`:`#2f6fbb`:o?`rgba(29,91,166,.7)`:`rgba(6,28,58,.9)`,e.fill(),e.strokeStyle=o?`#cfe6ff`:`#8cbcf2`,e.lineWidth=1.5,e.stroke(),e.fillStyle=`#eef5ff`,e.fillText(n,p+20,s+34),this.buttons.push({x:p,y:s,w:a,h:52,kind:`link`,url:r,key:`link:`+r}),p+=a+14}let m=r+a-30-120,h=this.hoverKey===`close`;Y(e,m,s,120,52,8),e.fillStyle=h?`rgba(29,91,166,.7)`:`rgba(20,26,34,.95)`,e.fill(),e.strokeStyle=`#5b6878`,e.stroke(),e.fillStyle=G0,e.textAlign=`center`,e.fillText(`Close`,m+60,s+34),e.textAlign=`left`,this.buttons.push({x:m,y:s,w:120,h:52,kind:`close`,key:`close`})}},mv=[`worlds`,`nav`,`flight`,`galaxy`,`clocks`,`mars`,`ghz`],hv=3.5,gv=4.5,_v=100*L,vv=-60*L,yv=50*L,bv=.0034,xv=5,Sv=1/15,Cv=1/30,wv=1.2,Tv=.85,Ev=.62,Dv=.12,Ov=.015,kv=.3,X=new m,Av=new E(0,0,0,`YXZ`),jv=new E(0,0,0,`YXZ`),Mv=1.4,Nv=2.6,Pv=.0022,Fv=80*L;function Iv(){let e=Qc;if(e&&e.areas&&e.areas.length)return e;let t=pc,n=t.y-1.2;return{eye:1.65,seat:[t.x,n,t.z+.5],areas:[{min:[t.x-.5,n,t.z+.2],max:[t.x+.5,n+2,t.z+1.6]}]}}var Lv=new C,Rv=new d,zv=new d,Bv=.02,Vv=new m,Hv=new m,Uv=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function Wv(e,t){let n=e.w/2,r=e.h/2,i=[],a=(t,i)=>X.copy(e.center).addScaledVector(e.right,t*n).addScaledVector(e.up,i*r).toArray(),o=a(-1,1),s=a(1,1),c=a(1,-1),l=a(-1,-1);i.push(...o,...l,...c,...o,...c,...s);let u=new qr;u.setAttribute(`position`,new P(new Float32Array(i),3));let d=[];for(let t=0;t<6;t++)d.push(e.normal.x,e.normal.y,e.normal.z);return u.setAttribute(`normal`,new P(new Float32Array(d),3)),u.setAttribute(`uv`,new P(new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]),2)),t&&u.setAttribute(`color`,new P(new Float32Array(18),3)),u.userData.keepUV=!0,u}var Gv=class{constructor({ship:e,camera:t}){e.ensureInterior(),this.ship=e,this.camera=t,this.screens=b0(),this.screens.ghz=new pv,this.quads={...e.cockpitQuads,ghz:ds(B)},this.keys=[],this.active=!1,this.station=`helm`,this.science=null,this.sci=Ts(),this.yawT=0,this.pitchT=0,this.yaw=0,this.pitch=0,this.eye=pc.clone(),this.headQuat=new d,this.walking=!1,this.feet=new m,this.walkYaw=0,this.walkPitch=0,this._walk=null,this.seatQuat=new d,this.zoomName=null,this.zoomDir=0,this.zoomK=0,this.zoomPos=new m,this.zoomQuat=new d,this.aspect=16/9,this.viewH=900,this.zoomD=0,this.zoomPan=0,this.zoomPanMax=0,this.zoomTh=1,this.th=1,this.nearM=Dv,this.down=null,this.touch=!1,this.hoverName=null,this.hoverXY=[0,0],this.cursor=`grab`,this.time=0,this.ms=0,this.tex={},this.meshes={},this.last={};for(let e of mv)this._addScreen(e);this._buildLettering(),this._buildMarsSlabs(),this._buildDish(),this._updateHead(0)}_addScreen(e){let t=this.screens[e],n=this.tex[e]=new N({label:`cockpit `+e,width:t.canvas.width,height:t.canvas.height,format:`rgba8unorm-srgb`,usage:[`sample`,`copyDst`,`copySrc`,`render`],mips:!0,sampler:`anisoClamp`});n.getGPU(),this.last[e]=-1;let r=this.quads[e],i=e===`mars`?pu(e,n,{seam:R.gap,width:r.w}):pu(e,n);this.meshes[e]=this.ship.addInterior(`cockpit_screen_`+e,new Yr(Wv(r,!1),i)),this.keys.includes(e)||this.keys.push(e)}mountScience(e){if(this.science)return[];this.science=e;let t=[];for(let n of xs){let r=e.screens&&e.screens[n];if(!r||!r.canvas)continue;let i=`sci_`+n;this.screens[i]=r,this._addScreen(i),r.dirty=!0,t.push(i)}return t}get scienceNear(){return this.active?this.station===`science`&&!this.walking||this.walking&&Math.hypot(this.feet.x-bs.base.x,this.feet.z-bs.base.z)<hv:!1}get atScienceSeat(){return this.walking&&Math.hypot(this.feet.x-bs.base.x,this.feet.z-bs.base.z)<bs.sitR}_buildDish(){let e=dc(),t=this.ship.cockpitMaterials.lamps,n=this.ship.parts.cockpit_seat.material;this.dishPivot=lc(),this.dish=this.ship.addInterior(`science_dish`,new Yr(e.dish,n)),this.dishLit=this.ship.addInterior(`science_dish_lit`,new Yr(e.lit,t)),this.dish.position.copy(this.dishPivot),this.dishLit.position.copy(this.dishPivot),this.dishAz=0,this.dishEl=.6,this._dishFrame(0)}_dishFrame(e){if(!this.dish)return;let t=this.science&&this.science.telescope,n,r;t&&Number.isFinite(t.az)&&Number.isFinite(t.el)?(n=t.az,r=t.el):(n=.9*Math.sin(this.time*.11)+.4*Math.sin(this.time*.037),r=.55+.25*Math.sin(this.time*.07)),r=Math.min(Math.PI/2-.05,Math.max(.05,r));let i=e>0?1-Math.exp(-e*2.5):1,a=n-this.dishAz;a=Math.atan2(Math.sin(a),Math.cos(a)),this.dishAz+=a*i,this.dishEl+=(r-this.dishEl)*i;let o=-this.dishAz;this.dish.quaternion.setFromEuler(Av.set(0,o,0)).multiply(Rv.setFromEuler(jv.set(-(Math.PI/2-this.dishEl),0,0))),this.dishLit.quaternion.setFromEuler(Av.set(0,o+Math.PI,0))}_buildMarsSlabs(){let e=this.ship,t=e.parts.cockpit_mars;if(!t){this.slabs=[];return}e.group.remove(t),delete e.parts.cockpit_mars,this.slabs=[0,1,2,3].map(n=>e.addInterior(`cockpit_mars_`+n,new Yr(nc(n),t.material)));let n=e.cockpitMaterials.lamps;this.cueRest=e.addInterior(`cockpit_mars_cue_rest`,new Yr(rc(.2),n)),this.cueLit=e.addInterior(`cockpit_mars_cue_lit`,new Yr(rc(1),n)),this.idle={next:6+Math.random()*4,t:-1,sign:1,a:0,b:3}}_marsIdle(e){let t=this.idle;if(!t||!this.slabs.length)return;if(t.t<0){if(t.next-=e,t.next>0)return;t.t=0,t.sign=-t.sign}t.t+=e/2.4;let n=Math.min(1,t.t),r=Math.sin(n*Math.PI),i=r*r*(3-2*r);this.slabs[t.a].position.y=t.sign*.004*i,this.slabs[t.b].position.y=-t.sign*.0025*i,n>=1&&(t.t=-1,t.next=8+Math.random()*4,this.slabs[t.a].position.y=0,this.slabs[t.b].position.y=0)}_buildLettering(){let e=document.createElement(`canvas`);e.width=64,e.height=512;let t=()=>{let t=e.getContext(`2d`);t.clearRect(0,0,64,512),t.save(),t.translate(32,256),t.rotate(-Math.PI/2),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`400 38px 'Michroma', 'Barlow', sans-serif`,t.letterSpacing=`18px`,t.fillText(`MARS`,9,2),t.restore()};t();let n=this.letterTex=new N({label:`mars lettering`,width:64,height:512,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`],mips:!0,sampler:`anisoClamp`}),r=()=>{o.queue.copyExternalImageToTexture({source:e},{texture:n.getGPU()},[64,512]),Si(n)};n.getGPU(),this._letterUpload=()=>{t(),r()},this._letterPending=!0,document.fonts?.load(`400 38px 'Michroma'`).then(()=>{this._letterPending=!0}).catch(()=>{});let i=-.5*R.pitch,a=R.base.clone().addScaledVector(R.right,i).addScaledVector(R.normal,R.d/2+8e-4);a.y=R.base.y+R.h*(1-.78);let s={center:a,right:R.right,up:new m(0,1,0),normal:R.normal,w:.056,h:.448};this.ship.addInterior(`cockpit_lettering`,new Yr(Wv(s,!0),mu(n)))}setActive(e){if(this.active=!!e,!e)this.zoomName=null,this.zoomDir=0,this.zoomK=0,this.down=null,this._hover(null,0,0),this.walking=!1,this.station=`helm`,this.yaw=this.yawT=0,this.pitch=this.pitchT=0;else{for(let e of this.keys)this.screens[e].dirty=!0,this.last[e]=-1;this._letterPending=!0}}get zoomed(){return this.zoomName!==null&&this.zoomDir>0}zoomTo(e){if(!e||!this.quads[e]){this.zoomName!==null&&(this.zoomDir=-1);return}let t=this.quads[e],n=this._seatTh(),r=Math.max(t.h/Tv/(2*n),t.w/.92/(2*n*this.aspect)),i=this.screens[e].width,a=this.viewH/2/n,o=t.w*a/(i*Ev),s=t.h/.96/(2*n);o<r&&(r=Math.max(o,s)),this.zoomPanMax=Math.max(0,t.w/2-.96*r*n*this.aspect),this.zoomTh=n*r/kv,this.zoomD=r=kv,this.zoomPan=-this.zoomPanMax,this.zoomPos.copy(t.center).addScaledVector(t.normal,r).addScaledVector(t.right,this.zoomPan),Lv.makeBasis(t.right,t.up,t.normal),this.zoomQuat.setFromRotationMatrix(Lv),this.zoomName=e,this.zoomDir=1}escape(){return this.zoomName===null||this.zoomDir<0?!1:(this.zoomTo(null),!0)}_seatTh(){return Math.tan(Xo(this.aspect).fov*L/2)}fov(){return 2*Math.atan(this.th)/L}_updateHead(e){if(this.walking){this.headQuat.setFromEuler(Av.set(this.walkPitch,this.walkYaw,0)),this.eye.set(this.feet.x,this.feet.y+this._walk.eye,this.feet.z),this.th=this._seatTh(),this.nearM=Dv;return}let t=e>0?1-Math.exp(-e*12):1;this.yaw+=(this.yawT-this.yaw)*t,this.pitch+=(this.pitchT-this.pitch)*t;let n=this.station===`science`;this.seatQuat.setFromEuler(Av.set(this.pitch+Xo(this.aspect).pitch+(n?bs.pitch:0),this.yaw+(n?this.sci.yaw:0),0));let r=Uv(this.zoomK);this.headQuat.copy(this.seatQuat),this.eye.copy(n?this.sci.eye:pc);let i=this._seatTh();this.th=this.zoomName!==null&&r>0?i*(this.zoomTh/i)**+r:i,r>0&&(this.headQuat.slerp(this.zoomQuat,r),this.eye.lerp(this.zoomPos,r));let a=this.zoomName!==null&&this.zoomK>0?this.quads[this.zoomName]:null;this.nearM=a?Math.max(Ov,Math.min(Dv,.5*X.copy(this.eye).sub(a.center).dot(a.normal))):Dv}setWalking(e,t=`auto`){if(e=!!e&&this.active,e===this.walking)return;let n=this.station;if(e||(this.station=t===`auto`?this.atScienceSeat?`science`:`helm`:t===`science`?`science`:`helm`),this.walking=e,this.down=null,this.zoomName=null,this.zoomDir=0,this.zoomK=0,e){let e=this._walk=Iv();if(n===`science`){let t=Ss().at(0,0,.95);this.feet.set(t.x,e.seat[1],t.z),this.walkYaw=this.sci.yaw+this.yaw}else this.feet.set(e.seat[0],e.seat[1],e.seat[2]),this.walkYaw=this.yaw;this.walkPitch=0,this.screens.ghz.wake()}else this.yaw=this.yawT=0,this.pitch=this.pitchT=0;this._updateHead(0)}walkStep(e,t,n,r,i,a){if(!this.walking)return;this.walkYaw-=i*Pv,this.walkPitch=Math.min(Fv,Math.max(-Fv,this.walkPitch-a*Pv));let o=(r?Nv:Mv)*Math.min(e,.25)/Math.max(1,Math.hypot(t,n)),s=Math.sin(this.walkYaw),c=Math.cos(this.walkYaw),l=(-s*t+c*n)*o,u=(-c*t-s*n)*o,d=this.feet,f=Math.max(1,Math.ceil(Math.hypot(l,u)/.08));for(let e=0;e<f;e++)for(let[e,t]of[[l/f,u/f],[l/f,0],[0,u/f]])if((e||t)&&this._floorAt(d.x+e,d.z+t)){d.x+=e,d.z+=t;break}let p=this._floorAt(d.x,d.z);p&&(d.y+=(p.min[1]-d.y)*Math.min(1,e*10))}_floorAt(e,t){let n=this._walk;if(n.boundary&&!(n.extension&&e>=n.extension.min[0]&&e<=n.extension.max[0]&&t>=n.extension.min[2]&&t<=n.extension.max[2])){let r=!1;for(let i=0;i<n.boundary.length;i++){let a=n.boundary[i],o=n.boundary[(i+1)%n.boundary.length],s=o[0]-a[0],c=o[1]-a[1],l=Math.max(0,Math.min(1,((e-a[0])*s+(t-a[1])*c)/(s*s+c*c)));if(Math.hypot(e-a[0]-l*s,t-a[1]-l*c)<n.radius)return null;a[1]>t!=o[1]>t&&e<a[0]+s*(t-a[1])/c&&(r=!r)}if(!r)return null}if(this.ship?.doors?.blocks(e,t,n.radius))return null;for(let r of n.obstacles||[])if(e>r.min[0]&&e<r.max[0]&&t>r.min[2]&&t<r.max[2])return null;for(let n of this._walk.areas)if(e>=n.min[0]&&e<=n.max[0]&&t>=n.min[2]&&t<=n.max[2])return n;return null}update(e){if(!this.active)return;this.ship.updateDoors?.(e,this.walking?this.feet:null),this.time+=e,this.camera.aspect&&(this.aspect=this.camera.aspect),this.zoomDir!==0&&(this.zoomK=Math.min(1,Math.max(0,this.zoomK+this.zoomDir*e/wv)),this.zoomDir<0&&this.zoomK<=0&&(this.zoomName=null,this.zoomDir=0));let t=this.quads.nav;if(t&&this.zoomName===`nav`&&this.zoomDir>0&&this.zoomPanMax>0){let e=(t.w/2-this.zoomPanMax)/t.w,n=.5+this.zoomPan/t.w;this.screens.nav.setView(n-e,n+e)}else this.screens.nav.setView(0,1);if(this._updateHead(e),this._marsIdle(e),this._dishFrame(e),this._ghzFrame(),this.cueLit){let e=this.screens.mars,t=e.talk>0&&e.blink;this.cueLit.visible=t,this.cueRest.visible=!t}let n=performance.now(),r=this.scienceNear;for(let t of this.keys){let n=this.screens[t];if(t.startsWith(`sci_`)&&!r)continue;n.update(e);let i=t===this.zoomName?Cv:Sv;this.time-this.last[t]<i&&this.last[t]>=0||n.draw()&&(this.last[t]=this.time,o.queue.copyExternalImageToTexture({source:n.canvas},{texture:this.tex[t].getGPU()},[n.canvas.width,n.canvas.height]),Si(this.tex[t]),Xu(t,this.tex[t]))}this._letterPending&&(this._letterPending=!1,this._letterUpload()),this.ms+=(performance.now()-n-this.ms)*.05}windowPolygon(e,t,n,r=[]){let i=Gc(),a=t/2/Math.tan(n*L/2);Rv.copy(this.headQuat).invert();let o=0;for(let n of i){let i=this._winCam||=[];i.length=0;for(let e of n.pts)i.push(X.copy(e).sub(this.eye).applyQuaternion(Rv).toArray());let s=r[o]||(r[o]=[]);s.length=0;for(let n=0;n<i.length;n++){let r=i[n],o=i[(n+1)%i.length],c=r[2]<=-.02,l=o[2]<=-.02;if(c&&s.push(e/2+r[0]/-r[2]*a,t/2-r[1]/-r[2]*a),c!==l){let n=(-.02-r[2])/(o[2]-r[2]),i=r[0]+(o[0]-r[0])*n,c=r[1]+(o[1]-r[1])*n;s.push(e/2+i/Bv*a,t/2-c/Bv*a)}}if(s.length<6)continue;let c=0;for(let e=0,t=s.length-2;e<s.length;t=e,e+=2)c+=s[t]*s[e+1]-s[e]*s[t+1];if(c<0)for(let e=0,t=s.length-2;e<t;e+=2,t-=2)[s[e],s[t]]=[s[t],s[e]],[s[e+1],s[t+1]]=[s[t+1],s[e+1]];o++}return r.length=o,r}static inWindow(e,t,n){for(let r of e){let e=!1;for(let i=0,a=r.length-2;i<r.length;a=i,i+=2){let o=r[i],s=r[i+1],c=r[a],l=r[a+1];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(e=!e)}if(e)return!0}return!1}glassBand(e,t,n){let r=Gc().find(e=>e.name===`front`),i=Math.tan(n*L/2),a=t/2/i;Rv.setFromEuler(Av.set(Xo(e/t).pitch,0,0)).invert();let o=1/0,s=1/0,c=-1/0,l=-1/0;for(let n of r.pts){X.copy(n).sub(pc).applyQuaternion(Rv);let r=e/2+X.x/-X.z*a,i=t/2-X.y/-X.z*a;o=Math.min(o,r),c=Math.max(c,r),s=Math.min(s,i),l=Math.max(l,i)}return[o,s,c,l]}glassQuad(e,t,n,r,i,a,o,s=[]){let c=Math.tan(o*L/2),l=a/2/c,u=i/a,d=Gc().find(e=>e.name===`front`),f=d.normal,p=X.copy(d.pts[0]).sub(pc).dot(f);Rv.setFromEuler(Av.set(Xo(u).pitch,0,0)),zv.copy(this.headQuat).invert(),s.length=0;for(let o=0;o<4;o++){let d=o===1||o===2?e+n:e,m=o>=2?t+r:t;Vv.set((d/i*2-1)*c*u,(1-m/a*2)*c,-1).applyQuaternion(Rv);let h=Vv.dot(f);if(Math.abs(h)<1e-6||p/h<=0||(X.copy(Vv).multiplyScalar(p/h).add(pc).sub(this.eye).applyQuaternion(zv),X.z>-.05))return null;s.push(i/2+X.x/-X.z*l,a/2-X.y/-X.z*l)}return s}screenCenter(e,t,n){let r=this.quads[e];if(!r)return null;let i=n/2/this.th;if(Rv.copy(this.headQuat).invert(),X.copy(r.center).sub(this.eye).applyQuaternion(Rv),X.z>-.001)return null;let a=t/2+X.x/-X.z*i,o=n/2-X.y/-X.z*i;return a>=0&&a<=t&&o>=0&&o<=n?[a,o]:null}_ghzFrame(){let e=this.screens.ghz;e.near=this.walking&&this.eye.distanceTo(this.quads.ghz.center)<gv;let t=this._lastMove;if(this.walking&&e.near&&t&&!this.down){let e=this._pick(t[0],t[1],t[2],t[3]);e&&!e.body?this._hover(e.name,e.u,e.v,e.px):this._hover(null,0,0)}}_ray(e,t,n,r){this.aspect=n/r,this.viewH=r;let i=this.th;Vv.set((e/n*2-1)*i*this.aspect,(1-t/r*2)*i,-1).normalize().applyQuaternion(this.headQuat),Hv.copy(this.eye)}_pick(e,t,n,r){this._ray(e,t,n,r);let i=null,a=1e9;for(let e of this.keys){let t=this.quads[e],n=Vv.dot(t.normal);if(n>=-1e-4)continue;let o=X.copy(t.center).sub(Hv).dot(t.normal)/n;if(o<=0||o>=a)continue;X.copy(Hv).addScaledVector(Vv,o).sub(t.center);let s=X.dot(t.right),c=X.dot(t.up);if(Math.abs(s)>t.w/2||Math.abs(c)>t.h/2)continue;a=o;let l=this.screens[e].width/t.w*o*2*this.th/r/Math.max(.3,-n);i={name:e,u:s/t.w+.5,v:.5-c/t.h,t:o,body:!1,px:l}}{let e=Vv.dot(R.normal);if(e<-1e-4){X.copy(R.base).addScaledVector(R.normal,R.d/2);let t=X.sub(Hv).dot(R.normal)/e;if(t>0&&t<a){X.copy(Hv).addScaledVector(Vv,t).sub(R.base);let e=X.dot(R.right),n=X.y;Math.abs(e)<=R.pitch*2&&n>=0&&n<=R.h&&(i={name:`mars`,u:-1,v:-1,t,body:!0})}}}return i}_hover(e,t,n,r){this.hoverName&&this.hoverName!==e&&this.screens[this.hoverName].hover(-1,-1),this.hoverName=e,e&&this.screens[e].hover(t,n,{px:r,touch:this.touch,zoomed:this.zoomName===e&&this.zoomDir>0})}navHover(){let e=this.hoverName===`nav`&&!this.down?this.screens.nav.hoverBody:null;return e?{index:e.index,name:e.name,sub:e.sub,x:this.hoverXY[0],y:this.hoverXY[1]}:null}pointerDown(e,t,n,r,i=0){return!this.active||i!==0?{action:null,consumed:!1}:(this.down={x:e,y:t,px:e,py:t,moved:0},{action:null,consumed:!0})}pointerMove(e,t,n,r){if(!this.active)return{action:null,consumed:!1,cursor:``};let i=this.down;if(i){if(i.moved=Math.max(i.moved,Math.hypot(e-i.x,t-i.y)),this.zoomName&&this.zoomDir>0&&this.zoomPanMax>0&&i.moved>=3){let t=this.quads[this.zoomName],n=this.zoomD*2*this.zoomTh/r;this.zoomPan=Math.min(this.zoomPanMax,Math.max(-this.zoomPanMax,this.zoomPan-(e-i.px)*n)),this.zoomPos.copy(t.center).addScaledVector(t.normal,this.zoomD).addScaledVector(t.right,this.zoomPan)}if(!this.zoomName&&!this.walking&&i.moved>=3){let n=this.station===`science`,r=bs,a=n?r.yawLim:_v,o=n?r.pitchMin:vv,s=n?r.pitchMax:yv;this.yawT=Math.min(a,Math.max(-a,this.yawT-(e-i.px)*bv)),this.pitchT=Math.min(s,Math.max(o,this.pitchT+(t-i.py)*bv))}return i.px=e,i.py=t,this.cursor=this.zoomName?`default`:`grabbing`,{action:null,consumed:!0,cursor:this.cursor}}let a=this._pick(e,t,n,r);this._lastMove=[e,t,n,r],this.hoverXY[0]=e,this.hoverXY[1]=t,a&&!a.body?this._hover(a.name,a.u,a.v,a.px):this._hover(null,0,0);let o=a&&a.name===`nav`&&this.zoomName===`nav`&&this.zoomDir>0&&!this.screens.nav.pointsAt;return this.cursor=a&&!o?`pointer`:this.zoomName?`default`:`grab`,{action:null,consumed:!0,cursor:this.cursor}}pointerLeave(){this.down||this._hover(null,0,0)}pointerUp(e,t,n,r,i=0){let a=this.down;if(this.down=null,!this.active||!a||i!==0)return{action:null,consumed:!!a};if(a.moved>=xv)return{action:null,consumed:!0};let o=this._pick(e,t,n,r);if(!o)return this.zoomName?(this.zoomTo(null),{action:null,consumed:!0}):{action:null,consumed:!0,empty:!0};if(!o.body){let e=this.zoomName===o.name&&this.zoomDir>0,t=this.screens[o.name].hit(o.u,o.v,{px:o.px,touch:this.touch,zoomed:e});if(t)return t.zoom&&!e&&this.zoomTo(o.name),o.name.startsWith(`sci_`)?{action:null,science:t,consumed:!0}:{action:t,consumed:!0}}return o.name===`mars`&&this.onMarsClick&&this.onMarsClick(),(this.zoomName!==o.name||this.zoomDir<0)&&this.zoomTo(o.name),{action:null,consumed:!0}}wheel(e,t,n,r,i,a={}){if(!this.active)return!1;let o=this._pick(e,t,r,i);return o&&o.name===`nav`?(this.screens.nav.zoomWheel(a.px??n,!!a.pinch),!0):o&&o.name.startsWith(`sci_`)?(this.screens[o.name].wheel&&this.screens[o.name].wheel(n),!0):!o||o.name!==`worlds`?!1:(this.screens.worlds.wheel(n),!0)}},Kv=1/15,qv=.25,Jv=.5,Yv=4,Xv=22/96,Zv={flying:`FLYING`,crossing:`CROSSING`,stretching:`STRETCHING`,lost:`LOST`},Qv=new m,$v=new m,ey=new m,ty=(e,t=NaN)=>Number.isFinite(e)?e:t,ny=class{constructor(e){this.app=e,this.fastT=Kv,this.slowT=qv,this.shipT=0,this.outT=0,this.prevShip=NaN,this.prevOut=NaN,this.dist=NaN,this.closing=NaN,this.targetKey=``,this.login=null,this.worldsN=-1,this.galaxyKey=``,this.followed=0,this.flightQ={speedC:NaN,radiusM:NaN,rHorizon:NaN,tideGPerM:0,hull:`OK`,spin:0,proximity:0,warn:!1,status:`STANDBY`,target:null,targetDist:NaN,bearing:NaN,closing:NaN,orbitLine:``,orbitKind:``},this.orbitKey=``,this.navShip={angle:0,r:12,heading:NaN},this.navShipPx=[NaN,NaN,NaN],this.navList=[],this.navPos=[],this.ms=0}update(e){let t=performance.now(),n=this.app,r=n.cockpit.screens;r.clocks.tenths=!0;let i=Math.max(0,Math.min(ty(e,0),.25));this._clocks(i),this._target(i),n.world.login!==this.login&&(this.login=n.world.login,this.navList.length=0,this.navPos.length=0,this.worldsN=-1,this.slowT=qv,this.targetKey=``),this.fastT+=i,this.fastT>=Kv&&(this.fastT=0,this._flight(r.flight),r.clocks.setClocks(this.shipT,this.outT,this.transit?1:n.flight.dtdtau,n.warp||1,!!n.autoWarp),this._nav(r.nav)),this.slowT+=i,this.slowT>=qv&&(this.slowT=0,this._worlds(r.worlds,r.nav),this._galaxy(r.galaxy)),this.ms+=(performance.now()-t-this.ms)*.05}get transit(){return!!(this.app._travel||this.app._prologue)}_clocks(e){let t=this.app.flight,n=t.shipClock-this.prevShip,r=t.outsideClock-this.prevOut,i=!this.transit&&n>=0&&n<3600&&r>=0&&r<1e9;this.shipT+=i?n:e,this.outT+=i?r:e,this.prevShip=t.shipClock,this.prevOut=t.outsideClock}_target(e){let t=this.app,n=t.ship.position,r=t._courseIdx??-1,i=r>=0?t.world.bodies[r]:t.selected>=0?t.world.bodies[t.selected]:null,a=i?t.world.login+`:`+i.index:`hole`,o=i?Math.max(0,i.position.distanceTo(n)-(i.radius||0)):n.length();if(a!==this.targetKey||this.transit||!Number.isFinite(o))this.targetKey=a,this.closing=NaN;else if(e>0&&Number.isFinite(this.dist)){let t=(this.dist-o)/e/10;this.closing=Number.isFinite(this.closing)?this.closing+(t-this.closing)*(1-Math.exp(-e*4)):t}this.dist=o,this.target=i,Qv.set(0,0,-1).applyQuaternion(t.ship.quaternion),$v.set(1,0,0).applyQuaternion(t.ship.quaternion),ey.copy(i?i.position:ey.set(0,0,0)).sub(n).normalize(),this.bearing=Math.atan2(ey.dot($v),ey.dot(Qv))*180/Math.PI}_flight(e){let t=this.app,n=t.flight,r=this.flightQ,i=this.transit,a=!!(t.world.center&&t.world.center.kind===`star`),o=ty(a?t.world.center.radius:n.rHorizon),s=i?t.ship.position.length():ty(n.radiusM),c=!i&&n.warn!==`none`&&n.warn!==void 0;r.status=t._prologue?`OPENING`:t._travel?`WORMHOLE`:Zv[n.state]||`FLYING`,r.hull=n.state===`lost`?`LOST`:n.state===`stretching`?`FAILING`:c?`STRAIN`:`OK`,r.speedC=i?NaN:ty(n.speedC),r.radiusM=s,r.rHorizon=o,r.star=a,r.warp=t.warp||1,r.autoWarp=!!t.autoWarp,r.proximity=s>0&&o>0?s<=o?1:Math.max(0,Math.min(1,1-Math.log(s/o)/Math.log(40/o))):0,r.tideGPerM=n.tide&&Number(P1(n.tide.tideGPerM))||0,r.spin=ty(Ca.get(`spin`),0),r.warn=c;let l=this.target;r.target=l?t._bodyName(l):a?`the star`:`the hole`,r.targetDist=this.dist,r.bearing=i?NaN:this.bearing,r.closing=this.closing;let u=t.orbit&&!i&&!t.world.isPrologue?t.orbit.view:null,d=u&&(u.autopilot||u.message||u.node&&u.node.inS<30);r.orbitLine=d?u.status:``,r.orbitKind=d?u.message&&u.message.kind===`success`?`success`:`warn`:``,u&&u.autopilot&&r.status===`FLYING`&&(r.status=`AUTOPILOT`);let f=t.thrustCmd;r.throttle=i||!f?NaN:t.throttleLevel,r.fine=!!(f&&f.fine),r.firing=!!(f&&f.throttle!==0)||!!(u&&u.autopilot&&t.orbit.command&&t.orbit.command.throttle>0),e.setFlight(r)}_nav(e){let t=this.app,n=t.ship.position,r=this.navShip;r.angle=Math.atan2(n.z,n.x),r.r=Math.hypot(n.x,n.z),r.heading=Math.atan2(Qv.z,Qv.x);let i=d1(r.r,e.rOut)*Yv,a=508+i*Math.cos(r.angle),o=168+i*Xv*Math.sin(r.angle),s=this.navShipPx;Math.hypot(a-s[0],o-s[1])<=Jv&&Math.abs(r.heading-s[2])<.05||(s[0]=a,s[1]=o,s[2]=r.heading,e.setShip(r));let c=this.navList,l=this.navPos,u=t.world.bodies,d=0,f=!1;for(let n=0;n<u.length;n++){let r=u[n];if(r.kind!==`planet`&&r.kind!==`fork`&&(r.kind!==`wormhole`||r.prologue))continue;let i=c[d]||(c[d]={name:``,angle:0,r:0,fork:!1,worm:!1,index:-1,sub:``}),a=t._bodyName(r);(i.name!==a||i.index!==n)&&(i.name=a,i.fork=r.kind===`fork`,i.worm=r.kind===`wormhole`,i.index=n,i.sub=t._popSub(r),i.orbit=i.worm?ay(r.params):null,f=!0),i.angle=Math.atan2(r.position.z,r.position.x),i.r=Math.hypot(r.position.x,r.position.z);let o=d1(i.r,e.rOut)*Yv,s=508+o*Math.cos(i.angle),p=168+o*Xv*Math.sin(i.angle);Math.hypot(s-(l[d*2]??NaN),p-(l[d*2+1]??NaN))<=Jv||(l[d*2]=s,l[d*2+1]=p,f=!0),d++}c.length!==d&&(c.length=d,l.length=d*2,f=!0),f&&e.setBodies(c),e.setCenter&&e.setCenter(t.world.center?t.world.center.kind:`hole`),e.setPickable(!this.transit&&!t.world.isPrologue&&d>0),this._orbit(e),e.setCourse(t.course);let p=this.target;e.setReadout(p||t.course?[R1(this.dist),this.transit?``:z1(this.bearing)].filter(Boolean).join(` `):``,t.world.login||``)}_worlds(e,t){let n=this.app,r=n.world.bodies,i=0;for(let e=0;e<r.length;e++)(r[e].kind===`planet`||r[e].kind===`fork`)&&i++;i!==this.worldsN&&(this.worldsN=i,i!==e.worlds.length&&e.setWorlds(n._cockpitWorlds(),n.world.login));let a=n.selected>=0?r[n.selected]:null,o=a&&(a.kind===`planet`||a.kind===`fork`)&&a.repo?a.repo.name:null;o&&o!==e.sel&&e.select(o),t.setSelected(a?n._bodyName(a):null),e.setCourse(n.course)}_galaxy(e){let t=this.app,n=t.galaxy;if(!n)return;let r=n.accounts,i=(r?r.size:0)+`:`+n.root+`:`+n.full;if(i!==this.galaxyKey){this.galaxyKey=i;let e=r&&r.get(n.root),t=0;if(e)for(let n of e.follows||[])r.has(n)&&t++;this.followed=t}let a=0,o=t.world.bodies;for(let e=0;e<o.length;e++)o[e].kind===`wormhole`&&!o[e].prologue&&a++;e.setGalaxy({systems:n.total||(r?r.size:0),followed:this.followed,system:t.world.login||``,wormholes:a,loading:n.full===!1||!!n.charting})}_orbit(e){let t=this.app,n=t.orbit,r=n&&!this.transit&&!t.world.isPrologue?n.view:null;if(!r||!(r.path||r.active)){this.orbitKey!==``&&(this.orbitKey=``,e.setOrbit(null));return}let i=e=>Number.isFinite(e)?Math.round(e*10)/10:`x`,a=e=>e?`Pe ${ry(e.rPeri)}  Ap ${ry(e.rApo)}  e ${e.ecc.toFixed(2)}${Number.isFinite(e.periodS)?`  T `+iy(e.periodS):``}${e.fate===`plunge`?`  PLUNGE`:e.fate===`escape`?`  ESCAPE`:e.isco?`  ISCO`:``}`:``,o=this.orbitQ||={};o.active=r.active,o.path=r.path,o.plan=r.plan,o.planAuto=r.planAuto,o.readout=a(r.orbit),o.planReadout=r.plan?a(r.planOrbit):``,o.warn=!(!r.orbit||r.orbit.fate===`orbit`&&!r.orbit.isco)||!(!r.planOrbit||r.planOrbit.fate===`orbit`&&!r.planOrbit.isco),o.apsides=r.orbit?r.orbit.apsides.slice(0,2):null,o.target=r.target,o.closest=r.closest,o.node=r.node,o.nodeDv=r.node&&r.node.dv?r.node.dv:null,o.axis=[`prograde`,`normal`,`radial`].indexOf(r.axis),o.autopilot=r.autopilot?r.autopilot.kind:null,o.status=r.status?r.status.toUpperCase():``,o.statusKind=r.message?r.message.kind:``;let s=r.target,c=r.closest,l=r.node,u=[r.active,r.pathId,o.planAuto,o.status,o.statusKind,o.axis,o.autopilot,o.readout,o.planReadout,s?`${s.name}:${i(s.pos[0])}:${i(s.pos[2])}`:``,c?`${i(c.dist)}:${Math.ceil(c.inS)}:${c.encounter}`:``,l?`${l.dv?l.dv.join(`,`):``}:${i(l.pos[0])}:${i(l.pos[2])}:${l.auto}`:``].join(`|`);u!==this.orbitKey&&(this.orbitKey=u,e.setOrbit(o))}},ry=e=>Number.isFinite(e)?e<100?e.toFixed(1):e.toFixed(0):`inf`,iy=e=>e<60?`${Math.round(e)}s`:`${Math.floor(e/60)}m${String(Math.round(e%60)).padStart(2,`0`)}s`;function ay(e,t=96){let n=new Float32Array((t+1)*3),r=e.orbitRadius,i=Math.sin(e.orbitTilt||0),a=Math.cos(e.orbitTilt||0);for(let e=0;e<=t;e++){let o=2*Math.PI*e/t,s=-r*Math.sin(o);n[e*3]=r*Math.cos(o),n[e*3+1]=-i*s,n[e*3+2]=a*s}return n}var oy=e=>e.toFixed(5),sy=ms,cy=1e3,ly=1.8,uy=sy.fitR/Math.log(1001),dy=sy.w/2-.02,fy=sy.l/2-.02,py=sy.volBot-sy.holoY,my=sy.volTop-sy.holoY;function hy(e,t){return ly*Math.tanh(uy*Math.log(1+t*e)/ly)}function gy(e,t,n=0,r=0){return(1-n)*hy(e,t)+n*r*e}var _y=new A({name:`holoTable`,code:`
fn holoSys( p: vec3f, k: f32, lam: f32, ls: f32 ) -> vec3f {
	let r = length( p );
	if ( r < 1e-9 ) { return vec3f( 0.0 ); }
	let g = ${oy(uy)} * log( 1.0 + k * r );
	return p * ( ( 1.0 - lam ) * ${oy(ly)} * tanh( g / ${oy(ly)} ) / r + lam * ls );
}
// a map point -> table metres. hm: mode, k, lam, ls. hc: the view centre ( mapped ), zoom. hv: pole stretch, yaw, tilt. ho: place
fn holoPlace( p: vec3f, hm: vec4f, hc: vec4f, hv: vec4f, ho: vec3f ) -> vec3f {
	var m = p;
	if ( hm.x < 0.5 ) { m = holoSys( p, hm.y, hm.z, hm.w ); }
	var d = ( m - hc.xyz ) * hc.w;
	d.y = d.y * hv.x;
	let cy = cos( hv.y );
	let sy = sin( hv.y );
	let e = vec3f( d.x * cy + d.z * sy, d.y, - d.x * sy + d.z * cy );
	let ct = cos( hv.z );
	let st = sin( hv.z );
	return vec3f( e.x * ct - e.y * st, e.x * st + e.y * ct, e.z ) + ho;
}
`});function vy(e,t=0){return new Hn({name:t?`holo table galaxy`:`holo table`,modules:[_y],lit:!1,receiveShadows:!1,vertexColors:!0,transparent:!0,blending:`additive`,depthWrite:!1,side:`double`,attributes:{aOther:`vec3f`,aParam:`vec4f`},varyings:{vUV:`vec2f`,vKind:`f32`,vH:`vec3f`},uniforms:{hk:[`f32`,1/60],hMode:[`f32`,t],hYaw:[`f32`,0],hGain:[`f32`,1],gx:[`f32`,0],gy:[`f32`,0],gz:[`f32`,0],hZ:[`f32`,1],hEx:[`f32`,1],hTilt:[`f32`,0],hLam:[`f32`,0],hLs:[`f32`,0],ox:[`f32`,0],oy:[`f32`,0],oz:[`f32`,0]},textures:{holoLabels:e},vertex:`
	let P = v.aParam;
	// the map and the view, packed for holoPlace
	let hm = vec4f( mat.hMode, mat.hk, mat.hLam, mat.hLs );
	let hc = vec4f( mat.gx, mat.gy, mat.gz, mat.hZ );
	let hv = vec4f( mat.hEx, mat.hYaw, mat.hTilt, 0.0 );
	let ho = vec3f( mat.ox, mat.oy, mat.oz );
	let kind = P.w;
	let M = v.model;
	let cam = frame.cameraPos;
	let sc = length( M[ 0 ].xyz ); // world units per table metre ( the ship group is scaled from metres )
	var H = v.position;
	var wp = vec3f( 0.0 );
	var uv = vec2f( 0.0 );
	if ( kind < 1.5 ) {
		// a ribbon: both ends to the cabin, then widened sideways to the eye
		var A = v.position;
		var B = v.aOther;
		if ( kind < 0.5 ) {
			A = holoPlace( A, hm, hc, hv, ho ); B = holoPlace( B, hm, hc, hv, ho );
		}
		H = A;
		let wa = ( M * vec4f( A, 1.0 ) ).xyz;
		let wb = ( M * vec4f( B, 1.0 ) ).xyz;
		var d = wb - wa;
		d = d / max( length( d ), 1e-7 );
		var sd = cross( d, normalize( cam - wa ) );
		sd = sd / max( length( sd ), 1e-7 );
		let dist = distance( cam, wa );
		// at least ~1.3 px wide, so thin orbits stay unbroken lines rather than dashes of coverage
		let px = 2.0 * dist / ( abs( frame.proj[ 1 ][ 1 ] ) * frame.resolution.y );
		let w0 = P.z * sc * ( 1.0 + 0.5 * dist / sc );
		let w = max( w0, 1.3 * px );
		wp = wa + sd * P.x * w * 0.5;
		uv = vec2f( w0 / w, P.y ); // x: the coverage kept when widened, so a widened line is not brighter
	} else if ( ( kind > 5.5 && kind < 6.5 ) || kind > 11.5 ) {
		wp = ( M * vec4f( H, 1.0 ) ).xyz;
		uv = v.uv;
	} else {
		// sprites and labels face the eye: the camera's right and up out of the view matrix
		let right = vec3f( frame.view[ 0 ][ 0 ], frame.view[ 1 ][ 0 ], frame.view[ 2 ][ 0 ] );
		let up = vec3f( frame.view[ 0 ][ 1 ], frame.view[ 1 ][ 1 ], frame.view[ 2 ][ 1 ] );
		if ( kind < 9.5 && ( kind < 7.5 || kind > 8.5 ) ) {
			H = holoPlace( H, hm, hc, hv, ho );
		}
		let wc = ( M * vec4f( H, 1.0 ) ).xyz;
		if ( kind < 8.5 ) {
			wp = wc + ( right * P.x + up * P.y ) * P.z * sc * 0.5;
			uv = P.xy;
		} else {
			let oth = v.aOther;
			wp = wc + ( right * ( oth.z + P.x * oth.x ) + up * ( P.z + ( P.y - 0.5 ) * oth.y ) ) * sc;
			uv = v.uv;
		}
	}
	o.vUV = uv;
	o.vKind = kind;
	o.vH = H;
	v.useWorld = true;
	v.worldPos = wp;
	// moves with the cabin: last frame's position is this one carried by the ship's motion, so TAA sees no smear
	v.prevWorldPos = wp + ( v.prevModel * vec4f( H, 1.0 ) ).xyz - ( M * vec4f( H, 1.0 ) ).xyz;
	v.worldNormal = vec3f( 0.0, 1.0, 0.0 );
`,surface:`
	let lab = textureSample( holoLabels, smpAnisoClamp, in.vs.vUV ); // anisotropic: the labels lie flat on the table, seen at a slant
	let kind = in.vs.vKind;
	let uv = in.vs.vUV;
	let H = in.vs.vH;
	let d = length( uv );
	var a = 0.0;
	var scanK = 1.0;
	if ( kind < 1.5 ) {
		a = ( 1.0 - smoothstep( 0.2, 1.0, abs( uv.y ) ) ) * uv.x;
	} else if ( kind < 2.5 || ( kind > 7.5 && kind < 8.5 ) ) {
		a = ( exp( - d * d * 9.0 ) * 1.5 + exp( - d * d * 2.5 ) * 0.3 ) * ( 1.0 - smoothstep( 0.8, 1.0, d ) );
	} else if ( kind < 3.5 ) {
		// a black hole: dark inside the shadow, a thin photon rim, a soft glow outside
		a = ( 1.0 - smoothstep( 0.02, 0.1, abs( d - 0.58 ) ) ) * 1.2 + smoothstep( 0.55, 0.62, d ) * ( 1.0 - smoothstep( 0.62, 1.0, d ) ) * 0.35;
	} else if ( kind < 4.5 ) {
		a = 1.0 - smoothstep( 0.0, 0.13, abs( d - 0.8 ) );
	} else if ( kind < 5.5 ) {
		a = max( 1.0 - smoothstep( 0.0, 0.17, abs( uv.x - uv.y ) ), 1.0 - smoothstep( 0.0, 0.17, abs( uv.x + uv.y ) ) ) * ( 1.0 - smoothstep( 0.75, 0.95, d ) );
	} else if ( kind < 6.5 ) {
		a = 1.0;
		scanK = 0.25;
	} else if ( kind < 7.5 ) {
		let m = abs( uv.x ) + abs( uv.y );
		a = ( 1.0 - smoothstep( 0.0, 0.14, abs( m - 0.68 ) ) ) + ( 1.0 - smoothstep( 0.0, 0.3, m ) ) * 0.9;
	} else {
		a = lab.a * 0.55; // text stays crisp under bloom
		scanK = 0.2;
	}
	// the map's volume: soft walls at the table's rectangle, a soft floor just over the surface and a ceiling under the cabin's
	// ( map kinds only; H is in table metres )
	var vol = 1.0;
	let mapped = kind < 0.5 || ( kind > 1.5 && kind < 5.5 ) || ( kind > 6.5 && kind < 7.5 ) || ( kind > 8.5 && kind < 9.5 );
	if ( mapped ) {
		vol = ( 1.0 - smoothstep( ${oy(dy-.05)}, ${oy(dy)}, abs( H.x ) ) )
			* ( 1.0 - smoothstep( ${oy(fy-.05)}, ${oy(fy)}, abs( H.z ) ) )
			* ( 1.0 - smoothstep( ${oy(my-.1)}, ${oy(my)}, H.y ) )
			* smoothstep( ${oy(py)}, ${oy(py+.05)}, H.y );
	}
	// a slow scanline shimmer up the volume and a faint flicker
	let t = frame.time;
	let scan = 1.0 - scanK * ( 0.14 * ( 0.5 + 0.5 * sin( H.y * 90.0 - t * 4.0 ) ) + 0.12 * smoothstep( 0.92, 1.0, sin( H.y * 21.0 - t * 1.7 ) ) );
	let flick = 0.94 + 0.06 * sin( t * 47.0 ) * sin( t * 6.1 + 1.3 );
	s.albedo = vec3f( 0.0 );
	s.emissive = in.color.rgb * max( in.color.a, 0.0 ) * a * vol * scan * flick * mat.hGain;
	s.alpha = 1.0;
`})}var yy=`https://ramnet-lab.github.io/graph.json`,by=`/graph.json`,xy=`./data/graph.json`,Sy=`./data/galaxy-home.json`,Cy=`ru-systems`,wy=8,Ty=4;async function Ey(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),t);try{let t=await fetch(e,{signal:r.signal,cache:n||`default`});if(!t.ok)throw Error(`HTTP `+t.status+` for `+e);return await t.json()}finally{clearTimeout(i)}}var Dy=class extends Map{get(e){let t=super.get(e);return typeof t==`string`&&(t=JSON.parse(t),super.set(e,t)),t}*values(){for(let e of this.keys())yield this.get(e)}*entries(){for(let e of this.keys())yield[e,this.get(e)]}[Symbol.iterator](){return this.entries()}forEach(e,t){for(let[n,r]of this.entries())e.call(t,r,n,this)}};function Oy(e,t,n=6e4){let r=new URL(e,document.baseURI).href,i=performance.now(),a=async()=>{let e=await Ey(r,n,t);return{root:e.root,built:e.built,accounts:e.accounts||{},repos:new Map(Object.entries(e.repos||{})),count:Object.keys(e.accounts||{}).length,timing:{worker:!1,fetchParseMs:performance.now()-i}}},o;try{o=new Worker(new URL(new URL(`graphWorker-ou4uDj40.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return a()}return new Promise((e,s)=>{let c=setTimeout(()=>{o.terminate(),s(Error(`timeout for `+r))},n),l=()=>{clearTimeout(c),o.terminate()};o.onmessage=t=>{l();let n=t.data;n.ok?(n.timing.worker=!0,n.timing.totalMs=performance.now()-i,e(n)):s(Error(n.error))},o.onerror=t=>{t.preventDefault(),l(),a().then(e,s)},o.postMessage({id:1,url:r,cache:t})})}function ky(e){let t=e.split(`/`);return{n:t[1]||e,full:e,sg:0,lang:null,d:``,owner:t[0],db:`main`,url:`https://github.com/`+e,by:[],b:[],nb:0,stub:!0}}function Ay(e,t){let n=(Array.isArray(e.b)?e.b:[]).filter(e=>typeof e==`string`||typeof e==`number`).map(String),r=Number.isFinite(e.nb)?e.nb:null;return{...e,starred:!!t,name:e.n||e.name||(e.full?e.full.split(`/`)[1]:``),description:e.d||e.description||``,language:e.lang||e.language||null,stars:e.sg||e.stars||0,fork:!!e.fork,archived:!!e.archived,branches:n,branchCount:r===null?e.stub?0:null:Math.max(r,n.length),moons:n.slice()}}function jy(e,t){return[...new Set(t||[])].filter(t=>typeof t==`string`&&t&&t!==e)}function My(e){let t=new Map(Object.entries(e.accounts||{})),n=new Dy(Object.entries(e.repos||{})),r=new Map;for(let e of t.values())e.c!==void 0&&e.c!==null&&r.set(e.c,(r.get(e.c)||0)+1);function i(e,t){return Ay(n.get(e)||ky(e),t)}function a(e){let n=t.get(e);if(!n)return null;let r=new Set,a=[];for(let e of n.top||[])r.has(e)||(r.add(e),a.push(i(e,!0)));for(let e of n.own||[])r.has(e)||(r.add(e),a.push(i(e,!1)));if(!s.full&&n.wh)return{account:n,planets:a,wormholes:jy(e,n.wh).slice(0,wy),uncharted:jy(e,n.un).slice(0,Ty),communities:n.whc||{}};let o=jy(e,n.follows),c=o.filter(e=>t.has(e));return c.sort((e,n)=>(t.get(n).fw||0)-(t.get(e).fw||0)),{account:n,planets:a,wormholes:c.slice(0,wy),uncharted:o.filter(e=>!t.has(e)).slice(0,Ty)}}function o(e){let r=String(e||``).trim().toLowerCase();if(!r)return[];let i=[],a=[],o=[];for(let e of t.values())e.login.toLowerCase().includes(r)?a.push(e):e.name&&e.name.toLowerCase().includes(r)&&o.push(e);for(let e of a)i.push({type:`account`,login:e.login,name:e.name});for(let e of o)i.push({type:`account`,login:e.login,name:e.name});if(i.length<20){for(let e of n.keys())if(e.toLowerCase().includes(r)&&i.push({type:`repo`,full:e,owner:n.get(e).owner}),i.length>=20)break}return i.slice(0,20)}let s={root:e.root,built:e.built,accounts:t,repos:n,communities:r,system:a,search:o,full:!0,total:t.size,ensureFull:()=>Promise.resolve(s),onFull:()=>{},onChange:()=>{},refresh:()=>Promise.resolve(s)};return s}function Ny(e){let t=new Map;for(let n of e.values())n.c!==void 0&&n.c!==null&&t.set(n.c,(t.get(n.c)||0)+1);return t}var Py=e=>Cy+(e&&e.site?`-site`:``);function Fy(e){let t=0;try{t=Number(localStorage.getItem(Py(e)))||0}catch{}return e&&e.site?Math.max(t,e.total||0,e.siteCount||0):t>0?t:e.total}var Iy=1e4,Ly=3e5;function Ry(e,{site:t=!1}={}){let n=My({root:e.root,built:e.built,accounts:e.accounts,repos:e.repos}),r=new Set(n.accounts.keys()),i=new Set(n.repos.keys()),a=[],o=[],s=t?[by,xy,yy]:[xy,yy],c=new Set,l=new Set,u=null,d=Promise.resolve(),f=null,p=0,m=!1;n.full=!1,n.site=t,n.siteCount=0,n.charting=t,n.siteError=null,n.total=e.totals&&e.totals.systems||n.accounts.size,t&&(n.total=Fy(n)),n.onFull=e=>{n.full?e():a.push(e)},n.onChange=e=>{o.push(e)};function h(e,s){let u=performance.now(),d=[...n.accounts.keys()].filter(t=>!r.has(t)&&!c.has(t)&&!(t in e.accounts)).map(e=>[e,n.accounts.get(e)]),m=[...n.repos.keys()].filter(t=>!i.has(t)&&!l.has(t)&&!e.repos.has(t)).map(e=>[e,n.repos.get(e)]);n.accounts.clear(),n.repos.clear();for(let t in e.accounts)n.accounts.set(t,e.accounts[t]);for(let[t,r]of e.repos)n.repos.set(t,r);c=new Set(n.accounts.keys()),l=new Set(n.repos.keys());for(let[e,t]of d)n.accounts.set(e,t);for(let[e,t]of m)n.repos.set(e,t);n.communities.clear();for(let[e,t]of Ny(n.accounts))n.communities.set(e,t);n.root=e.root||n.root,n.built=e.built||n.built;let h=t&&s!==`site`?Fy(n):0;n.source=s,n.total=Math.max(e.count,h),n.timing={...e.timing,mergeMs:performance.now()-u};let g=!n.full;if(n.full=!0,t&&s===`site`&&(n.charting=!1,n.siteError=null,clearTimeout(f),f=null,p=0),!t||s===`site`)try{localStorage.setItem(Py(n),String(n.total))}catch{}if(g)for(let e of a.splice(0))try{e()}catch{}for(let e of o)try{e()}catch{}}function g(e){if(n.siteError=String(e&&e.message||e),m||(m=!0,console.warn(`Ramnets Universe: the site's galaxy graph ( ${by} ) did not load: ${n.siteError}. Showing the site's count and trying again.`)),f||!n.charting)return;let t=Math.min(Iy*2**p,Ly);p++,f=setTimeout(async()=>{try{h(await Oy(by,void 0,3e5),`site`)}catch(e){f=null,g(e)}},t)}return n.setSiteCount=e=>{if(!(!t||!Number.isFinite(e)||e<=0)&&(n.siteCount=e,n.charting)){n.total=Math.max(e,n.full?n.accounts.size:0);try{localStorage.setItem(Py(n),String(e))}catch{}}},n.ensureFull=()=>n.full?Promise.resolve(n):u||(u=(async()=>{let e;for(let t of s)try{return h(await Oy(t,void 0,t===by?3e5:6e4),t===by?`site`:t===yy?`live`:`snapshot`),n}catch(n){e=n,t===by&&g(n)}throw e})(),u.catch(()=>{u=null}),u),n.refresh=(e,{canApply:r=()=>!0}={})=>{let i=async()=>{if(n.full||await n.ensureFull(),e&&e===n.built)return n;let i=await Oy(s[0],`no-cache`);if(i.built&&i.built===n.built&&i.count===n.total&&!n.charting)return n;for(;!r();)await new Promise(e=>setTimeout(e,250));return h(i,t?`site`:n.source),n};return d=d.then(i,i),d},n}async function zy({site:e=!1}={}){try{let t=Ry(await Ey(Sy,12e3),{site:e});return t.source=`slice`,e&&(window.requestIdleCallback||(e=>setTimeout(e,1500)))(()=>t.ensureFull().catch(()=>{}),{timeout:4e3}),t}catch{}let t,n=`snapshot`;try{t=await Ey(e?by:xy,e?3e5:12e3),e&&(n=`site`)}catch{t=await Ey(yy,12e3),n=`live`}let r=My(t);return r.source=n,r}function By(e,t,n){let r=Error(n);if(r.code=t,t===`rate_limited`){let t=Number(e.headers.get(`X-RateLimit-Reset`)),n=Number(e.headers.get(`Retry-After`));r.resetAt=t?new Date(t*1e3):n?new Date(Date.now()+n*1e3):null}return r}async function Vy(e){let t=await fetch(e,{headers:{Accept:`application/vnd.github+json`}});if(t.status===403||t.status===429)throw By(t,`rate_limited`,`GitHub rate limit reached`);if(t.status===404)throw By(t,`not_found`,`Account not found`);if(!t.ok)throw Error(`GitHub `+t.status);return t.json()}async function Hy(e){let t=encodeURIComponent(e),n=await Vy(`https://api.github.com/users/`+t),r=await Vy(`https://api.github.com/users/`+t+`/repos?sort=pushed&per_page=16`),i=await Vy(`https://api.github.com/users/`+t+`/following?per_page=30`).catch(()=>[]);return{account:{login:n.login,name:n.name,bio:n.bio||``,av:n.avatar_url,fw:n.followers,fg:n.following,rp:n.public_repos,org:n.type===`Organization`,follows:Array.isArray(i)?i.map(e=>e&&e.login).filter(Boolean):[],top:[],own:r.map(e=>e.full_name),depth:null,c:null},planets:r.map(e=>Ay({n:e.name,full:e.full_name,sg:e.stargazers_count,lang:e.language||null,d:e.description||``,owner:e.owner.login,db:e.default_branch,url:e.html_url,homepage:e.homepage||``,topics:e.topics||[],size:e.size||0,forks:e.forks_count||0,fork:!!e.fork,archived:!!e.archived,by:[],b:e.default_branch?[e.default_branch]:[],nb:null},!1)),wormholes:[],uncharted:[]}}function Uy(e,t){let n=t.account;e.accounts.set(n.login,n);for(let n of t.planets){let t={...n};for(let e of[`starred`,`moons`,`name`,`description`,`language`,`stars`,`branches`,`branchCount`])delete t[e];e.repos.set(n.full,t)}return e.system(n.login)}function Wy(e){let t=e&&e.resetAt instanceof Date&&!isNaN(e.resetAt)?e.resetAt:null;return t?`GitHub's hourly limit is reached. Try this system again after `+t.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`})+`.`:`GitHub's hourly limit is reached. Try this system again later.`}var Z=ms,Gy=Z.base.clone().add(new m(0,Z.top+Z.holoY,0)),Ky=new d().setFromAxisAngle(new m(0,1,0),Z.yaw||0),qy=Ky.clone().invert(),Jy=-Z.holoY,Yy=Jy+Z.railH,Xy=cy/3e5,Zy=cy/12,Qy=4,$y=Z.fitR,e2=.3,t2=120,n2=2.5,r2=12,i2=1.8,a2=1.35,o2=1.75,s2=(py+my)/2,c2=4,l2=.8,u2=10,d2=.06,f2=.03,p2=.016,m2=5,h2=1.4,g2=1.8,_2=Math.PI/6,v2={w:.152,d:.094,gap:.011,groupGap:.05,tilt:.5,lift:.006},y2=[`layer`,`zoomOut`,`zoomIn`,`fit`,`center`,`grab`,`rotL`,`rotR`,`reset`,`|`,`a0`,`a1`,`a2`,`a3`,`a4`,`|`,`anom`],b2=[1,-1],x2=[.96,.95,.92],S2=[.3,.85,1],C2=[.55,.9,1],w2=[1,.62,.18],T2=[1,1,1],E2=[1,.32,.26],D2=[.72,.5,1],O2=[.4,.5,.56],k2=class{constructor(e){this.geometry=new qr,this.n=0,this.visible=!0,this._alloc(e)}_alloc(e){this.cap=e;let t=this.arr;if(this.arr={position:new Float32Array(e*3),aOther:new Float32Array(e*3),aParam:new Float32Array(e*4),color:new Float32Array(e*4),uv:new Float32Array(e*2)},t)for(let e in t)this.arr[e].set(t[e]);let n={position:3,aOther:3,aParam:4,color:4,uv:2};for(let e in this.arr)this.geometry.setAttribute(e,new jr(this.arr[e],n[e]))}reset(){this.n=0}_room(e){this.n+e>this.cap&&this._alloc(Math.max(this.cap*2,this.n+e))}_v(e,t,n,r,i,a,o,s=0,c=0){let l=this.n++,u=this.arr;u.position[l*3]=e[0],u.position[l*3+1]=e[1],u.position[l*3+2]=e[2],u.aOther[l*3]=t[0],u.aOther[l*3+1]=t[1],u.aOther[l*3+2]=t[2],u.aParam[l*4]=n,u.aParam[l*4+1]=r,u.aParam[l*4+2]=i,u.aParam[l*4+3]=a,u.color[l*4]=o[0],u.color[l*4+1]=o[1],u.color[l*4+2]=o[2],u.color[l*4+3]=o[3],u.uv[l*2]=s,u.uv[l*2+1]=c}seg(e,t,n,r,i=!1){this._room(6);let a=+!!i;this._v(e,t,-1,-1,n,a,r),this._v(e,t,1,1,n,a,r),this._v(t,e,-1,1,n,a,r),this._v(e,t,-1,-1,n,a,r),this._v(t,e,-1,1,n,a,r),this._v(t,e,1,-1,n,a,r)}line(e,t,n,r,i,{closed:a=!1,dash:o=!1,local:s=!1}={}){let c=[0,0,0],l=[0,0,0],u=0;for(let d=0;d+n<t||a&&d<t;d+=n,u++){let f=d+n<t?d+n:a?0:t-1;o&&u%2||(c[0]=e[d*3],c[1]=e[d*3+1],c[2]=e[d*3+2],l[0]=e[f*3],l[1]=e[f*3+1],l[2]=e[f*3+2],Number.isFinite(c[0]+c[1]+c[2]+l[0]+l[1]+l[2])&&this.seg(c,l,r,i,s))}}sprite(e,t,n,r){this._room(6);let i=[0,0,0];for(let[a,o]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])this._v(e,i,a,o,t,n,r)}label(e,t,n,r,i,a,o=!1){if(!t)return;this._room(6);let s=[n*t.aspect,n,r],c=o?10:9;for(let[n,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])this._v(e,s,n,r,i,c,a,t.u0+n*(t.u1-t.u0),t.v1+r*(t.v0-t.v1))}flatLabel(e,t,n,r,i,a){if(!i)return;this._room(6);let o=r*i.aspect,s=[0,0,0],c=(i,a)=>[e.x+t.x*(i-.5)*o+n.x*(a-.5)*r,e.y+t.y*(i-.5)*o+n.y*(a-.5)*r,e.z+t.z*(i-.5)*o+n.z*(a-.5)*r];for(let[e,t]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])this._v(c(e,t),s,0,0,0,12,a,i.u0+e*(i.u1-i.u0),i.v1+t*(i.v0-i.v1))}tri(e,t,n,r,i,a){this._room(3);let o=[0,0,0];this._v(e,o,0,0,0,6,r),this._v(t,o,0,0,0,6,i),this._v(n,o,0,0,0,6,a)}quad(e,t,n,r,i){this.tri(e,t,n,i,i,i),this.tri(e,n,r,i,i,i)}commit(){let e=this.geometry;for(let t in this.arr){let n=e.attributes[t];n.clearUpdateRanges(),this.n&&n.addUpdateRange(0,this.n*n.itemSize),n.needsUpdate=!0}this.show(this.visible)}show(e){this.visible=e,this.geometry.setDrawRange(0,e?this.n:0)}},A2=1024,j2=56,M2=40,N2=class{constructor(){this.canvas=typeof OffscreenCanvas<`u`?new OffscreenCanvas(A2,2240):Object.assign(document.createElement(`canvas`),{width:A2,height:2240}),this.ctx=this.canvas.getContext(`2d`),this.texture=new N({label:`holo table labels`,width:A2,height:2240,format:`rgba8unorm-srgb`,usage:[`sample`,`copyDst`,`render`],mips:!0,sampler:`anisoClamp`}),this.texture.getGPU(),this.rows=new Map,this.key=``}need(e){let t=e.map(([e,t])=>e+`|`+t).join(`
`);if(t===this.key)return this.rows;this.key=t;let n=this.ctx;n.clearRect(0,0,A2,2240),this.rows.clear(),n.textBaseline=`middle`,n.fillStyle=`#fff`;let r=new Set,i=0;for(let[t,a]of e){let e=t+`|`+a;if(r.has(e)||i>=M2)continue;r.add(e),n.font=a===`mono`?`500 30px 'Martian Mono', ui-monospace, monospace`:a===`wide`?`400 27px 'Michroma', 'Barlow', sans-serif`:a===`btn`?`400 34px 'Michroma', 'Barlow', sans-serif`:`600 36px 'Barlow', system-ui, sans-serif`,`letterSpacing`in n&&(n.letterSpacing=a===`wide`||a===`btn`?`3px`:`0px`);let o=t;for(;n.measureText(o).width>1008&&o.length>4;)o=o.slice(0,-2)+`…`;let s=Math.ceil(n.measureText(o).width)+12;n.fillText(o,6,i*j2+j2/2+2),this.rows.set(e,{u0:0,u1:s/A2,v0:i*j2/2240,v1:(i+1)*j2/2240,aspect:s/j2}),i++}return o.queue.copyExternalImageToTexture({source:this.canvas},{texture:this.texture.getGPU()},[A2,2240]),Si(this.texture),this.rows}},P2=new m,Q=new m,F2=new m,I2=new m,L2=new m,R2=(e,t=0)=>Number.isFinite(e)?e:t,$=(e,t)=>[e[0],e[1],e[2],t],z2=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},B2=()=>({yaw:0,yawT:0,tilt:a2,tiltT:a2,z:1,zT:1,zq:null,off:[0,s2,0],offT:[0,s2,0],vel:[0,0,0],spin:0}),V2=()=>({k:0,lam:0,ls:0,c:[0,0,0],z:1,ex:1,yaw:0,tilt:0,cy:1,sy:0,ct:1,st:0,o:[0,0,0]}),H2=e=>e&&(e.kind===`planet`||e.kind===`fork`)&&!e.prologue,U2=e=>H2(e)||!!e&&e.kind===`wormhole`&&!e.prologue&&!e.fixed&&R2(e.params.orbitRadius)>0;function W2(e){let t=y2.reduce((e,t)=>e+(t===`|`?v2.groupGap:v2.w+v2.gap),-v2.gap),n=new m(0,0,-e),r=new m(-e*Math.cos(v2.tilt),Math.sin(v2.tilt),0),i=new m().crossVectors(n,r).normalize();i.y<0&&i.negate();let a=e*(Z.w/2+Z.rail/2),o=Yy+v2.lift+v2.d/2*Math.sin(v2.tilt),s=[],c=-t/2;for(let t of y2){if(t===`|`){c+=v2.groupGap;continue}let l=new m(a,o,0).addScaledVector(n,c+v2.w/2);s.push({id:t,side:e,c:l,u:n,v:r,n:i}),c+=v2.w+v2.gap}return s}var G2=b2.flatMap(W2),K2=class{constructor(e){this.ship=e,this.table=Z,this.atlas=new N2,this.material=vy(this.atlas.texture,0),this.gMaterial=vy(this.atlas.texture,1);let t={static:[8192,0],path:[8192,0],live:[2048,0],gcloud:[16384,1],gover:[4096,1],glive:[1024,1],ui:[4096,2]};this.bufs={},this.meshes={};for(let n in t){let[r,i]=t[n],a=this.bufs[n]=new k2(r),o=this.meshes[n]=e.addInterior(`holo_table_`+n,new Yr(a.geometry,i===1?this.gMaterial:this.material));o.layers.set(Wo.TRANSPARENT),o.position.copy(Gy),o.quaternion.copy(Ky),o.renderOrder=2}this.layer=`system`,this.anom=!1,this.views={system:B2(),galaxy:B2()},this.side=1,this.sideT=1,this.k=this.kT=1/60,this.gc=[0,0,0],this.gcT=[0,0,0],this.lock={system:!1,galaxy:!1},this.lockAmt=0,this.sc=[0,0,0],this._cFrom=[0,0,0],this._cGoal=[0,0,0],this._cU=1,this.P={system:V2(),galaxy:V2()},this.keyGrab=!1,this._grabT=0,this.idle=u2,this.charting=!0,this.staticKey=null,this.pathKey=null,this.gKey=null,this.gOverKey=null,this.planets=[],this.worms=[],this.sel=-1,this._appSel=-1,this.hover=-1,this.hoverBtn=null,this.hoverBill=null,this.g=null,this.gVer=0,this.gHover=-1,this.gSel=null,this._jumpTo=null,this.btn=new Map,this.pressed=null,this.fired=[],this.pointer=null,this.down=null,this.bills=[],this.ms=0,this.stats={orbits:0,planets:0,path:0,labels:[],galaxy:0,wormLinks:0,holes:0,buttons:0},this._gPickAt=0,this._apply()}get view(){return this.views[this.layer]}mapRaw(e,t=new m){let n=e[0]??e.x,r=e[1]??e.y,i=e[2]??e.z,a=this.P.system,o=Math.hypot(n,r,i),s=o>1e-9?gy(o,a.k,a.lam,a.ls)/o:0;return t.set(n*s,r*s,i*s)}place(e,t,n,r,i=new m){let a=(e-r.c[0])*r.z,o=(t-r.c[1])*r.z*r.ex,s=(n-r.c[2])*r.z,c=a*r.cy+s*r.sy,l=-a*r.sy+s*r.cy;return i.set(c*r.ct-o*r.st+r.o[0],c*r.st+o*r.ct+r.o[1],l+r.o[2])}placeDir(e,t=this.P[this.layer],n=new m){let r=e[0]??e.x,i=(e[1]??e.y)*t.ex,a=e[2]??e.z,o=r*t.cy+a*t.sy,s=-r*t.sy+a*t.cy;return n.set(o*t.ct-i*t.st,o*t.st+i*t.ct,s).normalize()}mapPoint(e,t=new m){let n=this.mapRaw(e,t);return this.place(n.x,n.y,n.z,this.P.system,t)}footPoint(e,t=new m){let n=this.mapRaw(e,t);return this.place(n.x,0,n.z,this.P.system,t)}galPoint(e,t=new m){let n=this.g.P;return this.place(n[e*3],n[e*3+1],n[e*3+2],this.P.galaxy,t)}tableToShip(e,t=new m){return t.copy(e).applyQuaternion(Ky).add(Gy)}toShip(e,t=new m){return this.tableToShip(e,t)}buttonShip(e,t=1){let n=G2.find(n=>n.side===t&&this._slotId(n.id)===e);return n?this.tableToShip(n.c):null}inside(e){return Math.abs(e.x)<dy&&Math.abs(e.z)<fy&&e.y<my&&e.y>py}_apply(){let e=this.P.system,t=this.P.galaxy,n=this.views.system,r=this.views.galaxy,i=Math.hypot(this.sc[0],this.sc[1],this.sc[2]);e.k=this.k,e.ls=i>1e-6?hy(i,this.k)/i:uy*this.k,e.lam=this.lockAmt*z2(n2,r2,n.z);let a=i>1e-9?gy(i,e.k,e.lam,e.ls)/i:0;e.c[0]=this.sc[0]*a,e.c[1]=this.sc[1]*a,e.c[2]=this.sc[2]*a,e.z=n.z,e.ex=i2,t.c[0]=this.gc[0],t.c[1]=this.gc[1],t.c[2]=this.gc[2],t.z=$y*r.z,t.ex=1;for(let[i,a]of[[e,n],[t,r]])i.yaw=a.yaw,i.tilt=-this.side*a.tilt,i.cy=Math.cos(i.yaw),i.sy=Math.sin(i.yaw),i.ct=Math.cos(i.tilt),i.st=Math.sin(i.tilt),i.o[0]=a.off[0],i.o[1]=a.off[1],i.o[2]=a.off[2];for(let[n,r]of[[this.material,e],[this.gMaterial,t]]){let e=n.uniforms;e.hk.value=r.k||this.k,e.hLam.value=r.lam||0,e.hLs.value=r.ls||0,e.gx.value=r.c[0],e.gy.value=r.c[1],e.gz.value=r.c[2],e.hZ.value=r.z,e.hEx.value=r.ex,e.hYaw.value=r.yaw,e.hTilt.value=r.tilt,e.ox.value=r.o[0],e.oy.value=r.o[1],e.oz.value=r.o[2]}}tableR(e){let t=this.P.system;return gy(e,t.k,t.lam,t.ls)*t.z}fit(e,t){this.idle=0;let n=this.view;if(this.lock[this.layer]||(n.offT=[0,s2,0],n.zq=null),this.layer===`galaxy`){n.zT=1,n.zq=null,this.lock.galaxy||(this.gcT=[0,0,0]);return}let r=[],i=e;if(i&&i.path)for(let e=0;e<i.path.length;e+=3)r.push([i.path[e],i.path[e+1],i.path[e+2]]);if(i&&i.target&&r.push(i.target.pos),this._shipP&&r.push(this._shipP),!this.lock.system){let e=0;for(let t of r){let n=Math.hypot(t[0],t[1],t[2]);n<3e5&&n>e&&(e=n)}if(t)for(let n of t.bodies)H2(n)&&(e=Math.max(e,R2(n.params.orbitRadius)));e>0&&(this.kT=Math.min(Zy,Math.max(Xy,cy/e))),n.zT=1,this._cFrom=this.sc.slice(),this._cGoal=[0,0,0],this._cU=0;return}let a=this.mapRaw(this.sc,new m),o=new m,s=0;for(let e of r)Math.hypot(e[0],e[1],e[2])>3e5||(this.mapRaw(e,o),s=Math.max(s,o.distanceTo(a)));s>1e-4&&(n.zT=Math.min(t2,Math.max(e2,Z.fitR/s))),n.zq=null}zoomBy(e,t=null){let n=this.view;n.zT=Math.min(t2,Math.max(e2,n.zT*e)),n.zq=this.lock[this.layer]||!t?null:[t.x,t.y,t.z],this.idle=0}zoom(e,t=null){this.zoomBy(Math.exp(-e*.0016),t)}turn(e,t){if(!e)return;let n=this.view;n.yaw+=e*h2*t,n.yawT=n.yaw,this.idle=0}grabMove(e,t,n,r,i,a){if(!e&&!t)return;let o=this.view,s=performance.now()/1e3,c=Math.min(.1,Math.max(1/240,s-this._grabT));if(this._grabT=s,this.idle=0,n===`spin`){let n=e*.008;o.yaw+=n,o.yawT=o.yaw,o.tilt=o.tiltT=Math.min(o2,Math.max(0,o.tiltT-t*.006)),o.spin=Math.max(-2,Math.min(2,o.spin*.5+n/c*.5));return}this.lock[this.layer]&&this.setCenter(!1);let l=[0,0,0];if(n===`lift`)l[1]=-t*r;else for(let n=0;n<3;n++)l[n]=(i[n]*e-a[n]*t)*r;for(let e=0;e<3;e++)o.offT[e]+=l[e],o.vel[e]=o.vel[e]*.5+l[e]/c*.5;let u=Math.hypot(...o.vel);if(u>l2)for(let e=0;e<3;e++)o.vel[e]*=l2/u;o.zq=null,this._clamp(o)}_clamp(e){let t=[-dy,py+.05,-fy],n=[dy,my-.05,fy];for(let r of[e.offT,e.off])for(let i=0;i<3;i++)r[i]<t[i]&&(r[i]=t[i],e.vel[i]=0),r[i]>n[i]&&(r[i]=n[i],e.vel[i]=0)}holding(){let e=this.down;return this.keyGrab||!(!e||!e.hit||e.hit.kind===`button`&&e.hit.id!==`grab`||e.hit.kind===`bill`)}_viewFrame(e,t){let n=1-Math.exp(-e*7),r=this.holding();if(t){let e=I2.copy(t.eye).sub(Gy).applyQuaternion(qy).x;Math.abs(e)>Z.w/2&&(this.sideT=Math.sign(e))}this.side+=(this.sideT-this.side)*(1-Math.exp(-e*2.5));for(let t in this.views){let i=this.views[t];if(t===this.layer&&this.idle>u2&&!this.down&&(i.yaw+=d2*e,i.yawT=i.yaw),r){i.spin*=Math.exp(-e*12);for(let t=0;t<3;t++)i.vel[t]*=Math.exp(-e*12)}else{let t=Math.exp(-e*c2);for(let n=0;n<3;n++)i.offT[n]+=i.vel[n]*e,i.vel[n]*=t,Math.abs(i.vel[n])<1e-4&&(i.vel[n]=0);i.yaw+=i.spin*e,i.yawT+=i.spin*e,i.spin*=t,Math.abs(i.spin)<.001&&(i.spin=0)}if(i.yaw+=(i.yawT-i.yaw)*n,Math.abs(i.yaw)>Math.PI*4){let e=Math.round(i.yaw/(Math.PI*2))*Math.PI*2;i.yaw-=e,i.yawT-=e}i.tilt+=(i.tiltT-i.tilt)*n;let a=i.z;if(i.z*=(i.zT/i.z)**(1-Math.exp(-e*6)),i.zq){let e=i.z/a;for(let t=0;t<3;t++)i.off[t]=i.zq[t]+(i.off[t]-i.zq[t])*e,i.offT[t]=i.zq[t]+(i.offT[t]-i.zq[t])*e}for(let t=0;t<3;t++)i.off[t]+=(i.offT[t]-i.off[t])*(r?1-Math.exp(-e*25):n);this._clamp(i)}let i=1-Math.exp(-e*6);this.k*=(this.kT/this.k)**+i;for(let e=0;e<3;e++)this.gc[e]+=(this.gcT[e]-this.gc[e])*i;this.lockAmt+=(+!!this.lock.system-this.lockAmt)*i}_centreTarget(){let e=this.sel>=0?this.planets.find(e=>e.index===this.sel):null;return e?e.p:null}setCenter(e,t=this.layer){if(t===`system`){let t=!!e;if(t===this.lock.system)return;this.lock.system=t,this._cFrom=this.sc.slice(),this._cU=+!t,this._cGoal=this.sc.slice()}else this.lock.galaxy=!!e&&!!this.gSel,this.lock.galaxy||(this.gcT=this.gc.slice());if(e){let e=this.views[t];e.zq=null,e.vel=[0,0,0]}this.idle=0}_centreFrame(e){let t=this.lock.system?this._centreTarget():null;this.lock.system&&!t&&(this.lock.system=!1,this._cFrom=this.sc.slice(),this._cGoal=this.sc.slice(),this._cU=1),t||=this._cGoal,this._cU=Math.min(1,this._cU+e*2.5);let n=this._cU*this._cU*(3-2*this._cU);for(let e=0;e<3;e++)this.sc[e]=this._cFrom[e]+(t[e]-this._cFrom[e])*n;let r=this.g;if(this.lock.galaxy&&r&&this.gSel&&r.at.has(this.gSel)){let e=r.at.get(this.gSel);this.gcT=[r.P[e*3],r.P[e*3+1],r.P[e*3+2]]}}resetView(e,t){let n=this.view;this.setCenter(!1),n.yawT=Math.round(n.yaw/(Math.PI*2))*Math.PI*2,n.tiltT=a2,n.vel=[0,0,0],n.spin=0,n.offT=[0,s2,0],n.zq=null,this.layer===`galaxy`&&(this.gcT=[0,0,0]),this.fit(e,t)}setLayer(e,t){e!==this.layer&&(this.layer=e,this.hover=-1,this.gHover=-1,this.idle=0,e===`galaxy`&&t&&(this._needGalaxy(t.galaxy),this.gSel||=t.world.login))}_needGalaxy(e){e&&(!this._gHooked&&e.onChange&&(this._gHooked=!0,e.onChange(()=>{this.gVer++})),e.full||this._gLoading||(this._gLoading=!0,this.gFailed=!1,e.ensureFull().then(()=>{this._gLoading=!1,this.gVer++}).catch(()=>{this._gLoading=!1,this.gFailed=!0})))}update(e,t,n){let r=performance.now();this.idle+=t,this._viewFrame(t,n);let i=e.world;this._login=i.login;let a=this._openingNow=!!(e._prologue||i.isPrologue);a&&this.layer===`galaxy`&&(this.layer=`system`);let o=!!(a||e._travel||!i.bodies.length);this.charting=o,this._jumpTo&&!e._travel&&i.login===this._jumpTo&&(this._jumpTo=null,this.setLayer(`system`,e)),this._jumpTo&&!e._travel&&i.login!==this._jumpTo&&this._jumpSeen&&(this._jumpTo=null),this._jumpSeen=!!e._travel;let s=!o&&e.orbit?this._held(e.orbit,i):null,c=e.ship.position;this.shipR=Math.hypot(c.x,c.y,c.z),this._shipP=[c.x,c.y,c.z];let l=this.planets,u=this.worms,d=0,f=0;if(!o)for(let t=0;t<i.bodies.length;t++){let n=i.bodies[t];if(n.kind===`wormhole`&&!n.prologue){let e=u[f]||(u[f]={login:``,p:[0,0,0]});e.login=n.login,e.p[0]=n.position.x,e.p[1]=n.position.y,e.p[2]=n.position.z,f++}if(!U2(n))continue;let r=l[d]||(l[d]={index:-1,name:``,fork:!1,worm:!1,p:[0,0,0],r:0,tilt:0});r.index=t,r.name=e._bodyName(n),r.fork=n.kind===`fork`,r.worm=n.kind===`wormhole`,r.p[0]=n.position.x,r.p[1]=n.position.y,r.p[2]=n.position.z,r.r=R2(n.params.orbitRadius),r.tilt=R2(n.params.orbitTilt),d++}if(l.length=d,u.length=f,this.stats.planets=d,e.selected!==this._appSel&&(this._appSel=e.selected,U2(i.bodies[e.selected])&&(this.sel=e.selected,this.setCenter(!0,`system`))),this.sel>=0&&!l.some(e=>e.index===this.sel)&&(this.sel=-1),this._centreFrame(t),this._apply(),(this.layer===`galaxy`||this.anom)&&this._needGalaxy(e.galaxy),this.layer===`galaxy`&&this._galaxyIndex(e.galaxy),this._btnState(e,s),this.hover=-1,this.hoverBtn=null,this.hoverBill=null,this.pointer&&n&&!a){let[e,t,i,a]=this.pointer;if(this.layer!==`galaxy`||r-this._gPickAt>50){this.layer===`galaxy`&&(this._gPickAt=r);let o=this.pick(n,e,t,i,a);o&&o.kind===`planet`&&(this.hover=o.index),o&&o.kind===`button`&&(this.hoverBtn=o),o&&o.kind===`bill`&&(this.hoverBill=o),this.layer===`galaxy`&&(this.gHover=o&&o.kind===`system`?o.i:-1)}else{let r=this.pick(n,e,t,i,a,!0);r&&r.kind===`button`&&(this.hoverBtn=r),r&&r.kind===`bill`&&(this.hoverBill=r)}}else this.gHover=-1;let p=this.layer===`system`,m=!p;for(let e of[`static`,`path`,`live`])this.bufs[e].show(p);for(let e of[`gcloud`,`gover`,`glive`])this.bufs[e].show(m&&!!this.g);let h=[];if(p){let t=s&&s.rIsco?s.rIsco:6,n=o?`charting`:`${i.login}|${d}|${f}|${l.map(e=>e.r.toFixed(2)+e.tilt.toFixed(3)).join(`,`)}|${t.toFixed(2)}`;if(n!==this.staticKey){let e=this.staticKey===null||this.staticKey===`charting`||!this.staticKey.startsWith(i.login+`|`);this.staticKey=n,this._buildStatic(o,t),!o&&e&&(this.setCenter(!1,`system`),this.sc=[0,0,0],this._cFrom=[0,0,0],this._cGoal=[0,0,0],this.fit(null,i),this.k=this.kT,this.views.system.z=this.views.system.zT)}let r=s&&s.target?s.target:null,a=o?`charting`:[s?s.pathId:0,s&&s.path?s.path.length:0,s?s.plan:null,s?s.planAuto:!1,r?r.orbit:null,this.sel,n];J2(a,this.pathKey)||(this.pathKey=a,this._buildPath(o?null:s,this.sel,i)),this._buildLive(e,s,o,h)}else if(this.g){let t=`${this.gKey}|${i.login}|${this.anom}|${f}`;t!==this.gOverKey&&(this.gOverKey=t,this._buildGalaxyOver(e)),this._buildGalaxyLive(e,h)}this._buildUi(e,n,h),this.ms+=(performance.now()-r-this.ms)*.05}_buildStatic(e,t){let n=this.bufs.static;if(n.reset(),this.stats.orbits=0,!e){let e=new Float32Array(387),r=(t,n)=>{for(let r=0;r<=128;r++){let i=r/128*Math.PI*2,a=-t*Math.sin(i);e[r*3]=t*Math.cos(i),e[r*3+1]=-Math.sin(n)*a,e[r*3+2]=Math.cos(n)*a}return e};for(let e of this.planets)n.line(r(e.r,e.tilt),129,1,.0016,e.worm?$(w2,.3):$(e.fork?C2:S2,e.fork?.32:.42)),this.stats.orbits++;for(let[e,i]of[[1,.5],[1.8,.22],[3,.1]])n.line(r(t*e,0),129,1,.0022,$(w2,i));for(let e=1;e<=5;e++)n.line(r(10**e,0),129,2,.0011,$(C2,.12),{dash:!0})}n.commit()}_held(e,t){let n=e.view,r=e.flight?e.flight.epoch:0,i=this._hold;if(n.active&&n.path)return i&&i.pathId===n.pathId&&i.planSrc===n.plan&&i.node===n.node||(this._hold={pathId:n.pathId,path:n.path.slice(),plan:n.plan?n.plan.slice():null,planSrc:n.plan,planAuto:n.planAuto,orbit:n.orbit,closest:n.closest?{...n.closest}:null,node:n.node,login:t.login,epoch:r}),n;if(!i||i.login!==t.login||i.epoch!==r||n.active)return this._hold=null,n;let a=this._heldView||={};return Object.assign(a,n),a.path=i.path,a.pathId=i.pathId,a.plan=i.plan,a.planAuto=i.planAuto,a.orbit=i.orbit,a.closest=i.closest,a.node=n.node||i.node,a}_buildPath(e,t,n){let r=this.bufs.path;r.reset();let i=0;if(e){let a=t>=0?n.bodies[t]:null;if(U2(a)){let e=new Float32Array(387),t=R2(a.params.orbitRadius),n=R2(a.params.orbitTilt);for(let r=0;r<=128;r++){let i=r/128*Math.PI*2,a=-t*Math.sin(i);e[r*3]=t*Math.cos(i),e[r*3+1]=-Math.sin(n)*a,e[r*3+2]=Math.cos(n)*a}r.line(e,129,1,.0024,$(T2,.75))}if(e.target&&e.target.orbit){let t=e.target.orbit;r.line(t,t.length/3,1,.0022,$(w2,.7),{closed:!0,dash:!0})}let o=(e,t,n)=>{if(!e||e.length<6)return;let a=e.length/3,o=Math.max(1,Math.ceil(a/700));r.line(e,a,o,.0026,t,{dash:n}),i+=Math.ceil(a/o)};o(e.path,$(x2,1.1),!1),e.plan&&o(e.plan,e.planAuto?$(w2,1):$(S2,1.3),!0)}this.stats.path=i,r.commit()}_buildLive(e,t,n,r){let i=this.bufs.live,a=this.stats.labels;i.reset(),a.length=0,this._liveLabels=null;let o=performance.now()/1e3;if(n){r.push([`CHARTING`,`wide`]);for(let e=0;e<3;e++){let t=(o*.35+e/3)%1,n=py+t*(my-py)*.8,r=Math.sin(t*Math.PI),a=dy*(.55+.4*r),s=fy*(.55+.4*r),c=[-a,n,-s,a,n,-s,a,n,s,-a,n,s];i.line(c,4,1,.002,$(S2,.55*r),{closed:!0,local:!0})}let e=Math.sin(o*1.1)*fy;i.seg([-dy,Jy+.03,e],[dy,Jy+.03,e],.003,$(S2,.8),!0),this._liveLabels=e=>{let t=e.get(`CHARTING|wide`),n=.55+.45*Math.abs(Math.sin(o*2.2));i.label([0,.06,0],t,.05,-.05*t.aspect/2,0,$(S2,1.4*n),!0),a.push(`CHARTING`),i.commit()};return}let s=t&&t.rHorizon?t.rHorizon:2,c=e.world.center,l=Math.max(.008,this.tableR(s*1.5));if(c&&c.kind===`star`){let e=c.color||[1,.85,.6];i.sprite([0,0,0],Math.max(.03,l*3),2,$([.55+.45*e[0],.55+.45*e[1],.55+.45*e[2]],2.2))}else i.sprite([0,0,0],l*2/.55,3,$(w2,1.2));for(let e of this.worms)this.planets.some(t=>t.worm&&t.name===e.login)||i.sprite(e.p,.02,4,$(D2,this.anom?1.8:.9));let u=this.sel,d=t&&t.target?t.target:null,f=null,p=null,h=null;for(let e of this.planets){let t=e.index===u,n=e.index===this.hover,r=d&&d.name===e.name;t&&(f=e),n&&(p=e),r&&(h=e),i.sprite(e.p,t||n?.034:.022,2,$(e.worm?w2:e.fork?C2:x2,t||n?2.2:e.fork?.9:1.4)),e.worm&&i.sprite(e.p,.03,4,$(this.anom?D2:w2,this.anom?1.6:.8)),t&&i.sprite(e.p,.05,4,$(S2,1.6)),n&&!t&&i.sprite(e.p,.045,4,$(T2,.9))}d&&i.sprite(d.pos,.06,4,$(w2,1.5));let g=(e,t)=>{let n=this.mapPoint(e,I2),r=this.footPoint(e,L2);i.seg([n.x,n.y,n.z],[r.x,r.y,r.z],.0012,t,!0),i.sprite([r.x,r.y,r.z],.012,8,t)};f&&g(f.p,$(S2,.5));let _=e.ship.position,v=[_.x,_.y,_.z],y=this.mapPoint(v,new m);if(this.placeDir(P2.set(0,0,-1).applyQuaternion(e.ship.quaternion),this.P.system,P2),i.sprite(v,.034,7,$(S2,2.4)),i.seg([y.x,y.y,y.z],[y.x+P2.x*.06,y.y+P2.y*.06,y.z+P2.z*.06],.002,$(S2,1.4),!0),g(v,$(S2,.45)),t&&t.orbit&&t.orbit.apsides)for(let e of t.orbit.apsides)e.pos&&i.sprite(e.pos,.014,2,$(x2,.8));let b=t?t.closest:null;if(b&&b.shipPos&&b.targetPos){let e=b.encounter?T2:w2;i.sprite(b.shipPos,.03,5,$(e,1.6)),i.sprite(b.targetPos,.03,5,$(w2,1.6));let t=this.mapPoint(b.shipPos,new m),n=this.mapPoint(b.targetPos,new m);for(let r=0;r<8;r+=2){let a=r/8,o=(r+1)/8;i.seg(q2(t,n,a),q2(t,n,o),.0014,$(e,1),!0)}}let x=t?t.node:null;if(x&&x.pos&&(i.sprite(x.pos,.034,7,$(x.auto?w2:T2,1.8)),x.dir)){let e=this.mapPoint(x.pos,new m),t=this.placeDir(x.dir,this.P.system,new m);i.seg([e.x,e.y,e.z],[e.x+t.x*.06,e.y+t.y*.06,e.z+t.z*.06],.0022,$(x.auto?w2:T2,1.4),!0)}let S=[];p&&S.push([p,T2,2]),f&&f!==p&&S.push([f,S2,1.8]),h&&h!==p&&h!==f&&S.push([h,w2,1.6]);for(let[e]of S)r.push([e.name,`name`]);let C=f?`ORBIT ${Y2(f.r)} M`:null;C&&r.push([C,`mono`]);let w=b?b.encounter?`ENCOUNTER ${X2(b.inS)}`:`CA ${Y2(b.dist)} M  ${X2(b.inS)}`:null;w&&r.push([w,`mono`]);let T=this.anom?this.worms.slice(0,8):[];for(let e of T)r.push([e.login,`mono`]);this._liveLabels=e=>{for(let[t,n,r]of S)i.label(t.p,e.get(t.name+`|name`),.075,.026,.022,$(n,r)),a.push(t.name);C&&(i.label(f.p,e.get(C+`|mono`),.03,.024,-.022,$(C2,1.1)),a.push(C)),w&&(i.label(b.shipPos,e.get(w+`|mono`),.03,.024,-.02,$(b.encounter?T2:w2,1.4)),a.push(w));for(let t of T)i.label(t.p,e.get(t.login+`|mono`),.028,.018,0,$(D2,1.3)),a.push(t.login);i.commit()}}_galaxyIndex(e){if(!e||!e.accounts)return;let t=`${e.accounts.size}|${!!e.full}|${this.gVer}`;if(t===this.gKey)return;this.gKey=t;let n=[...e.accounts.values()].filter(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)),r=n.length,i=new Float32Array(r*3),a=Array(r),o=new Map,s=[],c=this.bufs.gcloud;c.reset(),n.forEach((e,t)=>{i[t*3]=e.x,i[t*3+1]=R2(e.z)*Qy,i[t*3+2]=e.y,a[t]=e.login,o.set(e.login,t);let n=Math.log10((e.fw||0)+1),r=Tp(e.login,e,null),l=[i[t*3],i[t*3+1],i[t*3+2]];if(r.kind===`hole`){s.push(t),c.sprite(l,.013+n*.0025,3,$(w2,Math.min(1.2,.45+.35*r.lum)));return}let u=Math.round(6*Math.log(r.temp/yp[0])/Math.log(yp[1]/yp[0]))/6,d=Oi(yp[0]*(yp[1]/yp[0])**+u).map(e=>.55+.45*e),f=Math.min(.95,(.12+n*.11)*(.55+.45*r.lum))*1.5;c.sprite(l,.0065+n*.0018,2,$(d,f))}),c.commit(),this.g={n:r,P:i,logins:a,at:o,holes:s},this.stats.galaxy=r,this.stats.holes=s.length,this.gOverKey=null}_buildGalaxyOver(e){let t=this.bufs.gover,n=this.g;t.reset();let r=e=>[n.P[e*3],n.P[e*3+1],n.P[e*3+2]],i=n.at.has(e.world.login)?n.at.get(e.world.login):-1,a=0;if(i>=0)for(let e of this.worms){let o=n.at.has(e.login)?n.at.get(e.login):-1;o<0||(t.seg(r(i),r(o),.0012,$(this.anom?D2:C2,this.anom?.8:.45)),t.sprite(r(o),.018,4,$(this.anom?D2:C2,this.anom?1.4:.7)),a++)}if(this.anom)for(let e of n.holes)t.sprite(r(e),.03,4,$(w2,.9));this.stats.wormLinks=a,t.commit()}_buildGalaxyLive(e,t){let n=this.bufs.glive,r=this.g,i=this.stats.labels;n.reset(),i.length=0;let a=performance.now()/1e3,o=e=>[r.P[e*3],r.P[e*3+1],r.P[e*3+2]],s=e=>e&&r.at.has(e)?r.at.get(e):-1,c=s(e.world.login),l=s(e.galaxy.root),u=s(this.gSel),d=this.gHover,f=s(this._jumpTo||e._travel&&e._travel.login),p=[];c>=0&&(n.sprite(o(c),.034+.006*Math.sin(a*3),4,$(S2,2)),p.push([c,`${r.logins[c]}  HERE`,S2,1.8])),l>=0&&l!==c&&(n.sprite(o(l),.03,4,$(T2,1.4)),p.push([l,`${r.logins[l]}  HOME`,T2,1.4])),u>=0&&u!==c&&(n.sprite(o(u),.044,4,$(w2,2)),p.push([u,r.logins[u],w2,2])),f>=0&&f!==u&&n.sprite(o(f),.05,4,$(w2,1.5+Math.sin(a*8))),d>=0&&d!==u&&d!==c&&d!==l&&(n.sprite(o(d),.036,4,$(T2,1.2)),p.push([d,r.logins[d],T2,2]));for(let[,e]of p)t.push([e,`name`]);let m=null;if(u>=0){let n=e.galaxy.accounts.get(r.logins[u])||{},i=Tp(n.login,n,null),a=u===c?`YOU ARE HERE`:this.worms.some(e=>e.login===n.login)?`WORMHOLE FROM HERE`:n.login===e.galaxy.root?`HOME`:`UNCHARTED`;m=`${Q2(n.fw)} FOLLOWERS  ${i.kind===`hole`?`BLACK HOLE`:`STAR`}  ${a}`,t.push([m,`mono`])}this._liveLabels=e=>{for(let[t,r,a,s]of p)n.label(o(t),e.get(r+`|name`),.075,.03,.022,$(a,s)),i.push(r);m&&(n.label(o(u),e.get(m+`|mono`),.034,.03,-.026,$(C2,1.2)),i.push(m)),n.commit()}}_slotId(e){if(e[0]!==`a`||e===`anom`)return e;let t=Number(e[1]);return(this.layer===`system`?[`target`,`plot`,`engage`,`warp`,`cancel`]:[`jump`,`back`,null,null,null])[t]}_btnState(e,t){let n=this.btn,r=this.layer===`system`,i=!!(e._prologue||e.world.isPrologue),a=!!(i||e._travel),o=this.planets.find(e=>e.index===this.sel)||null,s=e.orbit,c=s&&s.autopilot,l=e.flight&&e.flight.state===`flying`,u=e.timeWarp,d=e.anomalies&&typeof e.anomalies.list==`function`?e.anomalies:null,f=!i&&(!r||!this.charting),p=(e,t,r,i=!1,a=`view`)=>{let o=n.get(e)||{};o.label=t,o.on=!!r,o.lit=!!i,o.tone=a,n.set(e,o)};p(`layer`,r?`GALAXY`:`SYSTEM`,!i,!r,`layer`),p(`zoomOut`,`ZOOM -`,f),p(`zoomIn`,`ZOOM +`,f),p(`fit`,`FIT`,f),p(`rotL`,`ROT L`,f),p(`rotR`,`ROT R`,f),p(`reset`,`RESET`,f),p(`grab`,this.holding()?`MOVING`:`GRAB`,f,this.holding(),`view`);let m=r?!!o:!!this.gSel;p(`center`,this.lock[this.layer]?`CENTERED`:`CENTER`,f&&(m||this.lock[this.layer]),this.lock[this.layer],`view`),p(`target`,`TARGET`,o&&!a,o&&e.selected===o.index,`act`),p(`plot`,`PLOT`,o&&!a,o&&e.course===o.name,`act`),p(`engage`,`ENGAGE`,o&&l&&!a&&s,c&&c.active&&c.kind===`transfer`,`act`),p(`warp`,`WARP ${u?$2(u.level):1}X`,u&&!a,u&&u.level>1,`act`),p(`cancel`,`CANCEL`,!a&&(c&&c.active||e.course||o),!1,`danger`);let h=e.world.login;p(`jump`,`JUMP`,this.gSel&&this.gSel!==h&&!a,!!this._jumpTo,`act`),p(`back`,`BACK`,!i,!1,`view`),p(`anom`,`ANOMALIES`,d&&!i,this.anom&&d,`anom`),this._anomApi=d,this._selName=o?o.name:null}_buildUi(e,t,n){let r=this.bufs.ui,i=performance.now()/1e3,a=this.layer===`system`;r.reset();let o=!!(e._prologue||e.world.isPrologue),s=Jy+.003,c=dy,l=fy,u=a?S2:D2,d=$(u,.006),f=$(u,.03),p=[[-c,-l],[c,-l],[c,l],[-c,l]],m=p.map(([e,t])=>[e*.8,t*.88]);for(let e=0;e<4;e++){let t=(e+1)%4,n=p[e],i=p[t],a=m[t],o=m[e];r.tri([n[0],s,n[1]],[i[0],s,i[1]],[a[0],s,a[1]],f,f,d),r.tri([n[0],s,n[1]],[a[0],s,a[1]],[o[0],s,o[1]],f,d,d)}let h=my,g=$(u,.14),_=$(u,.26);for(let e=0;e<4;e++){let t=p[e],n=p[(e+1)%4];r.seg([t[0],s,t[1]],[t[0],h,t[1]],.0016,_,!0),r.seg([t[0],h,t[1]],[n[0],h,n[1]],.0012,g,!0);for(let e=Jy+.5;e<h;e+=.5)r.seg([t[0],e,t[1]],[t[0]*.97,e,t[1]-Math.sign(t[1])*.03],.0012,_,!0)}r.quad([m[0][0],s,m[0][1]],[m[1][0],s,m[1][1]],[m[2][0],s,m[2][1]],[m[3][0],s,m[3][1]],d);let v=[],y=0,b=t?I2.copy(t.eye).sub(Gy).applyQuaternion(qy).x:1;this._sides=Math.abs(b)>Z.w/2?[Math.sign(b)]:b2;for(let e of G2){let t=this._slotId(e.id),r=t?this.btn.get(t):null;r&&this._sides.includes(e.side)&&(n.push([r.label,`btn`]),v.push([e,t,r]),y++)}this.stats.buttons=y;let x=[];if(a&&!this.charting){let e=Jy+.004,t=fy-.04;r.seg([0,e,.02],[0,e,t],.0018,$(C2,.55),!0);for(let i=0;i<=6;i++){let a=10**i,o=this.tableR(a);if(o<.03||o>t)continue;r.seg([-.022,e,o],[.022,e,o],.0018,$(C2,.8),!0);let s=i>=3?`${10**(i-3)}K M`:`${a} M`;x.push([o,s]),n.push([s,`mono`])}n.push([`LOG SCALE`,`wide`])}let S=(e.world.login||``).toUpperCase(),C=a?o?null:S:this.g&&e.galaxy.full&&!e.galaxy.charting?`GALAXY  ${Q2(this.stats.galaxy)} SYSTEMS`:this.gFailed?`GALAXY CHART DID NOT LOAD`:`CHARTING ${Q2(Fy(e.galaxy))} SYSTEMS`;C&&n.push([C,`wide`]);let w=[];if(this.bills.length=0,this.anom&&this._anomApi){let e=[];try{e=this._anomApi.list()||[]}catch{e=[]}e=e.slice().sort((e,t)=>R2(e.distanceM,1/0)-R2(t.distanceM,1/0)).slice(0,6),n.push([`ANOMALIES`,`wide`],[`JUMP`,`btn`],[`TARGET`,`btn`]),e.length||n.push([`NONE IN RANGE`,`mono`]);for(let t of e){let e=`${t.kind===`hole`?`HOLE`:`WORM`}  ${Z2(t.name||t.login,16)}${Number.isFinite(t.distanceM)?`  `+Y2(t.distanceM)+` M`:``}`;w.push([t,e]),n.push([e,`mono`])}}let T=this.atlas.need(n);this._liveLabels&&=(this._liveLabels(T),null);for(let[e,t,n]of v){let a=this.hoverBtn&&this.hoverBtn.id===t&&this.hoverBtn.side===e.side,o=this.pressed&&this.pressed.id===t&&this.pressed.side===e.side?Math.max(0,1-(i-this.pressed.t)/.35):0,s=n.on?n.tone===`danger`?E2:n.tone===`act`?w2:n.tone===`anom`?D2:S2:O2,c=n.on?(n.lit?.3:.12)+(a?.08:0)+o*.45:.05,l=n.on?(a?3:n.lit?1.6:.9)+o:.25,u=e.c.clone().addScaledVector(e.n,-o*.004),d=v2.w/2,f=v2.d/2,p=(t,n)=>[u.x+e.u.x*t+e.v.x*n,u.y+e.u.y*t+e.v.y*n,u.z+e.u.z*t+e.v.z*n],m=p(-d,-f),h=p(d,-f),g=p(d,f),_=p(-d,f);r.quad(m,h,g,_,$(s,c));let v=$(a&&n.on?T2:s,l),y=a&&n.on?.004:.0022;r.seg(m,h,y,v,!0),r.seg(h,g,y,v,!0),r.seg(g,_,y,v,!0),r.seg(_,m,y,v,!0);let b=T.get(n.label+`|btn`);if(b){let t=Math.min(.044,(v2.w-.016)/b.aspect),i=u.clone().addScaledVector(e.n,.001);r.flatLabel(i,e.u,e.v,t,b,$(n.on?a||n.lit?T2:s:O2,n.on?a?2.4:1.7:.6))}}for(let[e,t]of x)r.label([.03,Jy+.01,e],T.get(t+`|mono`),.03,0,.016,$(C2,1.1),!0);if(x.length){let e=T.get(`LOG SCALE|wide`);r.label([.03,Jy+.01,fy-.02],e,.026,0,.05,$(C2,.9),!0)}if(C){let t=T.get(C+`|wide`),n=!a&&!e.galaxy.full?.55+.45*Math.abs(Math.sin(i*2.2)):1,o=a||e.galaxy.full?Z.holoUp-.04:.08;r.label([0,o,a||e.galaxy.full?-fy+.12:0],t,.045,-.045*t.aspect/2,0,$(u,1.3*n),!0)}if(this.anom&&this._anomApi){let e=[0,Z.holoUp-.02,fy-.3],t=.034,n=T.get(`ANOMALIES|wide`);if(r.label(e,n,.042,-.042*n.aspect/2,.01,$(D2,1.6),!0),!w.length){let n=T.get(`NONE IN RANGE|mono`);r.label(e,n,t,-.034*n.aspect/2,-.045,$(O2,1.2),!0)}w.forEach(([n,i],a)=>{let o=-.06-a*.055,s=T.get(i+`|mono`);r.label(e,s,t,-.34,o,$(n.kind===`hole`?w2:D2,1.3),!0);for(let[t,i]of[[`JUMP`,.08],[`TARGET`,.2]]){let s=t===`JUMP`?!!n.login&&typeof this._anomApi.jump==`function`:!!(n.name||n.login)&&typeof this._anomApi.target==`function`,c=T.get(t+`|btn`),l=.03,u=l*c.aspect,d=this.hoverBill&&this.hoverBill.i===a&&this.hoverBill.op===t;r.label(e,c,l,i,o,$(s?d?T2:w2:O2,s?d?2.6:1.5:.5),!0),this.bills.push({i:a,op:t,a:n,on:s,A:e,x0:i-.008,x1:i+u+.008,y0:o-l/2-.006,y1:o+l/2+.006})}})}r.commit()}_ray(e,t,n,r,i){let a=e.th,o=r/i;F2.set((t/r*2-1)*a*o,(1-n/i*2)*a,-1).normalize().applyQuaternion(e.headQuat).applyQuaternion(qy),Q.copy(e.eye).sub(Gy).applyQuaternion(qy)}_rayNearCentre(e,t,n,r,i){this._ray(e,t,n,r,i);let a=this.view.off,o=Math.max(.05,(a[0]-Q.x)*F2.x+(a[1]-Q.y)*F2.y+(a[2]-Q.z)*F2.z);return new m().copy(Q).addScaledVector(F2,o)}_grabFrame(e,t){let n=this.view.off;Q.copy(e.eye).sub(Gy).applyQuaternion(qy);let r=Math.max(.4,Math.hypot(n[0]-Q.x,n[1]-Q.y,n[2]-Q.z)),i=I2.set(1,0,0).applyQuaternion(e.headQuat).applyQuaternion(qy),a=L2.set(0,0,-1).applyQuaternion(e.headQuat).applyQuaternion(qy);return i.y=0,a.y=0,i.lengthSq()<1e-6&&i.set(-a.z,0,a.x),a.lengthSq()<1e-6&&a.set(i.z,0,-i.x),i.normalize(),a.normalize(),{mpp:r*2*e.th/t,rh:[i.x,i.y,i.z],fh:[a.x,a.y,a.z]}}grab(e,t,n,r,i){let a=r.alt?`spin`:r.shift||r.right?`lift`:`pan`,o=this._grabFrame(e,i);this.grabMove(t,n,a,o.mpp,o.rh,o.fh)}_volume(){let e=[-Z.w/2-Z.rail,Jy-.03,-Z.l/2-Z.rail],t=[Z.w/2+Z.rail,my,Z.l/2+Z.rail],n=[Q.x,Q.y,Q.z],r=[F2.x,F2.y,F2.z],i=-1/0,a=1/0;for(let o=0;o<3;o++){if(Math.abs(r[o])<1e-12){if(n[o]<e[o]||n[o]>t[o])return-1;continue}let s=(e[o]-n[o])/r[o],c=(t[o]-n[o])/r[o];s>c&&([s,c]=[c,s]),i=Math.max(i,s),a=Math.min(a,c)}if(a<Math.max(i,0))return-1;let o=Math.max(i,0);return o<m2?o:-1}pick(e,t,n,r,i,a=!1){if(!e||this._openingNow)return null;this._ray(e,t,n,r,i);let o=this._volume();if(this.bills.length){let t=I2.set(1,0,0).applyQuaternion(e.headQuat).applyQuaternion(qy),n=L2.set(0,1,0).applyQuaternion(e.headQuat).applyQuaternion(qy),r=new m().crossVectors(n,t);for(let e of this.bills){let i=F2.dot(r);if(Math.abs(i)<1e-6)continue;let a=((e.A[0]-Q.x)*r.x+(e.A[1]-Q.y)*r.y+(e.A[2]-Q.z)*r.z)/i;if(a<=0||a>m2)continue;let o=Q.x+F2.x*a-e.A[0],s=Q.y+F2.y*a-e.A[1],c=Q.z+F2.z*a-e.A[2],l=o*t.x+s*t.y+c*t.z,u=o*n.x+s*n.y+c*n.z;if(l>e.x0&&l<e.x1&&u>e.y0&&u<e.y1)return{kind:`bill`,i:e.i,op:e.op,a:e.a,on:e.on}}}if(o<0)return null;for(let e of G2){let t=this._slotId(e.id);if(!t||!this.btn.has(t)||this._sides&&!this._sides.includes(e.side))continue;let n=F2.dot(e.n);if(Math.abs(n)<1e-6)continue;let r=I2.copy(e.c).sub(Q).dot(e.n)/n;if(!(r<=0)&&(L2.copy(Q).addScaledVector(F2,r).sub(e.c),Math.abs(L2.dot(e.u))<v2.w/2+.004&&Math.abs(L2.dot(e.v))<v2.d/2+.004))return{kind:`button`,id:t,side:e.side}}if(a||this.charting&&this.layer===`system`)return this.charting?{kind:`table`}:null;if(this.layer===`system`){let e=null,t=f2;for(let n of this.planets){let r=this.mapPoint(n.p,I2);if(!this.inside(r))continue;r.sub(Q);let i=r.dot(F2);if(i<=0)continue;let a=Math.sqrt(Math.max(0,r.lengthSq()-i*i))/i;a<t&&(t=a,e={kind:`planet`,index:n.index,name:n.name})}return e||{kind:`table`}}let s=this.g;if(!s)return{kind:`table`};let c=-1,l=p2,u=s.P,d=this.P.galaxy;for(let e=0;e<s.n;e++){let t=this.place(u[e*3],u[e*3+1],u[e*3+2],d,I2);if(!this.inside(t))continue;let n=t.x-Q.x,r=t.y-Q.y,i=t.z-Q.z,a=n*F2.x+r*F2.y+i*F2.z;if(a<=0)continue;let o=Math.sqrt(Math.max(0,n*n+r*r+i*i-a*a))/a;o<l&&(l=o,c=e)}return c>=0?{kind:`system`,i:c,login:s.logins[c]}:{kind:`table`}}pointerMove(e,t,n,r,i,a={}){let o=this.pointer;this.pointer=[t,n,r,i];let s=this.down;return s?(s.moved=Math.max(s.moved,Math.hypot(t-s.x,n-s.y)),this.holding()&&s.moved>=3&&this.grab(e,t-s.px,n-s.py,{...a,right:s.button===2},i),s.px=t,s.py=n,!0):this.keyGrab&&o?(this.grab(e,t-o[0],n-o[1],a,i),!0):!!this.pick(e,t,n,r,i,!0)||this._volumeAt(e,t,n,r,i)}lookGrab(e,t,n,r,i){if(!this.holding()||!t&&!n)return!1;let a=this.down;return a&&(a.moved+=Math.hypot(t,n)),(!a||a.moved>=3)&&this.grab(e,t,n,{...r,right:!!(a&&a.button===2)},i),!0}_volumeAt(e,t,n,r,i){return this._ray(e,t,n,r,i),this._volume()>=0&&!this._openingNow}pointerDown(e,t,n,r,i,a,o=0){let s=this.pick(e,t,n,r,i);return!s||o===2&&(s.kind===`button`||s.kind===`bill`)?!1:(this.down={x:t,y:n,px:t,py:n,moved:0,free:a,hit:s,button:o},this._grabT=performance.now()/1e3,this.idle=0,!0)}pointerUp(e,t,n,r,i,a,o,s){let c=this.down;if(this.down=null,!c)return{consumed:!1,action:null};if(c.hit.kind===`button`&&c.hit.id===`grab`)return this.fired.push(`grab`),{consumed:!0,action:null};if((c.moved>=5||c.button===2)&&c.hit.kind!==`button`&&c.hit.kind!==`bill`)return{consumed:!0,action:null};let l=this.pick(e,t,n,r,i);return l?l.kind===`button`?{consumed:!0,action:this.press(l.id,s,l.side)}:l.kind===`bill`?l.on?(this.fired.push(`anom`+l.op),{consumed:!0,action:{type:l.op===`JUMP`?`anomJump`:`anomTarget`,login:l.a.login,name:l.a.name||l.a.login}}):{consumed:!0,action:null}:l.kind===`planet`?(this.sel=l.index,this.setCenter(!0,`system`),{consumed:!0,action:null}):(l.kind===`system`&&(l.login===this.gSel&&o&&l.login===o.login?this.setLayer(`system`,s):(this.gSel=l.login,this.setCenter(!0,`galaxy`))),{consumed:!0,action:null}):{consumed:!0,action:null}}press(e,t,n=1){let r=this.btn.get(e);if(!r||!r.on)return null;this.pressed={id:e,side:n,t:performance.now()/1e3},this.fired.push(e),this.fired.length>40&&this.fired.shift(),this.idle=0;let i=t?t.world:null,a=t&&t.orbit?t.orbit.view:null;switch(e){case`layer`:return this.setLayer(this.layer===`system`?`galaxy`:`system`,t),null;case`back`:return this.setLayer(`system`,t),null;case`zoomIn`:return this.zoomBy(g2),null;case`zoomOut`:return this.zoomBy(1/g2),null;case`grab`:return null;case`fit`:return this.fit(a,i),null;case`center`:return this.setCenter(!this.lock[this.layer]),null;case`rotL`:return this.view.yawT-=_2,null;case`rotR`:return this.view.yawT+=_2,null;case`reset`:return this.resetView(a,i),null;case`anom`:return this.anom=!this.anom,null;case`jump`:return this._jumpTo=this.gSel,this._jumpSeen=!1,{type:`jump`,login:this.gSel};case`target`:case`plot`:case`engage`:case`warp`:case`cancel`:return{type:e,name:this._selName};default:return null}}wheel(e,t,n,r,i,a){return!this.pick(e,t,n,i,a,!0)&&!this._volumeAt(e,t,n,i,a)?!1:(this.zoom(r,this._rayNearCentre(e,t,n,i,a)),!0)}distance(e){let t=I2.copy(e.eye).sub(Gy).applyQuaternion(qy);return Math.hypot(Math.max(0,Math.abs(t.x)-Z.w/2),Math.max(0,Math.abs(t.z)-Z.l/2))}};function q2(e,t,n){return[e.x+(t.x-e.x)*n,e.y+(t.y-e.y)*n,e.z+(t.z-e.z)*n]}function J2(e,t){return!Array.isArray(e)||!Array.isArray(t)?e===t:e.length===t.length&&e.every((e,n)=>e===t[n])}var Y2=e=>Number.isFinite(e)?e<10?e.toFixed(1):e<1e4?e.toFixed(0):(e/1e3).toFixed(0)+`k`:`inf`,X2=e=>Number.isFinite(e)?e<60?`${Math.max(0,Math.round(e))}s`:`${Math.floor(e/60)}m${String(Math.round(e%60)).padStart(2,`0`)}s`:``,Z2=(e,t)=>e.length>t?e.slice(0,t-1)+`…`:e,Q2=e=>(e||0).toLocaleString(`en-US`),$2=e=>e>=1e3?`${e/1e3}K`:String(e),e4={spectrum:`SPECTRUM`,eoir:`EO / IR`,radio:`RADIO`,target:`TARGET`},t4=class extends E_{constructor(e){let[t,n]=bs.canvas[e];super(t,n),this.name=e,this.hoverAt=null,this.t=0,this.clicks=0}update(e){let t=Math.floor(this.t*2);this.t+=e,Math.floor(this.t*2)!==t&&(this.dirty=!0)}paint(e){let t=this.width,n=this.height,r=this.name===`target`;e.fillStyle=G.bg,e.fillRect(0,0,t,n),e.strokeStyle=G.rule,e.lineWidth=1,e.strokeRect(6.5,6.5,t-13,n-13),q(e,e4[this.name],18,r?30:36,{size:r?16:20,color:G.bright,ls:2,weight:600}),q(e,`INSTRUMENTS OFFLINE`+(Math.floor(this.t*2)%2==0?`_`:` `),18,r?62:n/2+6,{size:r?13:16,color:G.amber,ls:1}),q(e,r?`Science deck not installed in this build`:`Awaiting the science deck`,18,r?88:n/2+32,{size:12,color:G.dim}),this.hoverAt&&(e.strokeStyle=G.ring,e.strokeRect(this.hoverAt[0]*t-8.5,this.hoverAt[1]*n-8.5,17,17))}hover(e,t){let n=e>=0&&t>=0?[e,t]:null;(n===null!=(this.hoverAt===null)||n)&&(this.dirty=!0),this.hoverAt=n}hit(){return this.clicks++,null}wheel(){}},n4=class{constructor(){this.screens={};for(let e of xs)this.screens[e]=new t4(e);this.active=!1,this.standby=!0}setActive(e){this.active=!!e}update(e){for(let t in this.screens)this.screens[t].update(e)}},r4=40,i4=34,a4=18,o4=36e5,s4=864e5,c4=[`humor holding at 75%`,`slingshot math: plenty`];function l4(e){let t=String(e).replace(/\s+/g,` `).trim();return t.length<=i4?t:t.slice(0,33).trimEnd()+`…`}function u4(e){let t=String(e)===`ramnet-lab.github.io`?`portfolio`:String(e);return t.length<=a4?t:t.slice(0,17).trimEnd()+`…`}function d4(e,t){return u4(e)+t}function f4(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function p4(e,t,n){let r=[],i=e&&e.repos||[];for(let e of i){if(!e||!e.name)continue;let t=f4(e.created),i=f4(e.pushed),a=e.full||e.name;if(t!==null&&t<=n&&n-t<7*s4)r.push(e.fork?{text:d4(e.name,` aboard`),tone:`new`,at:t,url:e.url,_repo:a,_rank:3}:{text:d4(e.name,`: new world`),tone:`new`,at:t,url:e.url,_repo:a,_rank:3});else if(i!==null&&i<=n&&!e.fork&&n-i<7*s4)r.push({text:d4(e.name,` pushed`),tone:`info`,at:i,url:e.url,_repo:a,_rank:2});else if(i!==null&&i<=n&&!e.fork){let t=Math.floor((n-i)/s4);t>=7&&t<=60&&r.push({text:d4(e.name,` quiet `+t+`d`),tone:`warn`,at:i,url:e.url,_repo:a,_rank:1})}}let a=e&&e.account&&e.account.following,o=f4(e&&e.built);Number.isFinite(a)&&a>0&&r.push({text:a+` systems followed`,tone:`info`,at:o!==null&&o<=n?o:n});let s=t&&t.accounts,c=s&&s.get&&s.get(t.root);if(c&&t.repos)for(let e of c.follows||[]){let i=s.get(e),a=null;for(let e of i&&i.own||[]){let r=t.repos.get(e),i=r&&f4(r.pushed);i!=null&&i<=n&&(!a||i>a.at)&&(a={at:i,repo:r})}a&&n-a.at<14*s4&&r.push({text:l4(e+` shipped `+a.repo.n),tone:`new`,at:a.at,url:a.repo.url,_repo:a.repo.full,_rank:3})}return r}function m4(e,t){let n=new Map;for(let r of e){if(!r||typeof r.text!=`string`||!Number.isFinite(r.at)||r.at>t)continue;let e=r._repo?`r:`+String(r._repo).toLowerCase():`t:`+r.text,i=n.get(e),a=r._rank||0;(!i||a>(i._rank||0)||a===(i._rank||0)&&r.at>i.at)&&n.set(e,r)}let r=[...n.values()].sort((e,t)=>t.at-e.at).slice(0,r4-c4.length).map(e=>({text:e.text,tone:e.tone,at:e.at,...e.url?{url:e.url}:{}}));for(let e of c4)r.push({text:e,tone:`info`,at:0});return r}function h4(e){let t=[];if(!Array.isArray(e))return t;for(let n of e)try{let e=f4(n.created_at),r=n.repo&&n.repo.name;if(e===null||!r)continue;let i=String(r).split(`/`).pop(),a=`https://github.com/`+r,o=n.payload||{};if(n.type===`PushEvent`)t.push({text:d4(i,` pushed`),tone:`info`,at:e,url:a,_repo:r,_rank:2});else if(n.type===`CreateEvent`&&o.ref_type===`repository`)t.push({text:d4(i,`: new world`),tone:`new`,at:e,url:a,_repo:r,_rank:3});else if(n.type===`CreateEvent`&&o.ref_type===`branch`)t.push({text:d4(i,`: new moon`),tone:`new`,at:e,url:a,_repo:r,_rank:3});else if(n.type===`ForkEvent`){let n=o.forkee&&o.forkee.name||i;t.push({text:d4(n,` aboard`),tone:`new`,at:e,url:o.forkee&&o.forkee.html_url||a,_repo:o.forkee&&o.forkee.full_name,_rank:3})}else if(n.type===`WatchEvent`)t.push({text:d4(i,` tracked`),tone:`info`,at:e,url:a,_repo:r,_rank:1});else if(n.type===`ReleaseEvent`){let n=o.release&&o.release.tag_name;t.push({text:d4(i,n?` `+String(n).slice(0,8):` released`),tone:`new`,at:e,url:a,_repo:r,_rank:3})}}catch{}return t}function g4({home:e,galaxy:t,onUpdate:n,onPoll:r,intervalMs:i=3e5,login:a=`Ramnet-Lab`}={}){let o=o4,s=[],c=i,l=null,u=null,d=!1,f=Date.now();function p(){let r=Date.now(),i=p4(e,t,r);try{typeof n==`function`&&n(m4(i.concat(s),r))}catch{}}async function m(){if(l=null,!d){try{let e=await globalThis.fetch(`https://api.github.com/users/`+encodeURIComponent(a)+`/events/public?per_page=30`,{headers:{Accept:`application/vnd.github+json`}});if(!e.ok)throw Error(`HTTP `+e.status);let t=await e.json();if(!Array.isArray(t))throw Error(`bad payload`);s=h4(t),c=i,f=Date.now(),d||p()}catch{c=Math.min(o,c*2)}d||(l=setTimeout(m,c))}}return p(),l=setTimeout(m,i),u=setInterval(()=>{try{typeof r==`function`&&r(Math.floor((Date.now()-f)/1e3))}catch{}},1e3),{stop(){d=!0,l&&clearTimeout(l),u&&clearInterval(u),l=u=null}}}var _4=e=>(e||0).toLocaleString(`en-US`),v4=class{constructor({el:e,galaxy:t,callbacks:i={}}){this.el=e,this.galaxy=t,this.cb=i,this.root=t.accounts.get(t.root)||null,this.active=!1,this.selected=null,this.results=[],this.resIndex=0,this.yaw=.5,this.elev=Math.asin(.42),this.zoom=1,this.pan=[0,0],this.dpr=1,this.w=0,this.h=0,this.screen=null,this._fontsReady=!1,this.tab=`accounts`,this.anom=null,this.anomSort=`size`,this.anomList=[],this._index(),e.innerHTML=`
<canvas data-c aria-label="Galaxy chart"></canvas>
<div class="mark"><h1>Galaxy chart</h1><p>Every account in ${r(t.root)}'s network. Pick one to travel there.</p></div>
<div class="topright">
 <div class="reads"><div class="r"><span class="lbl">Systems</span><span class="val" data-systems>${_4(t.total||t.accounts.size)}</span></div><div class="r"><span class="lbl">Wormholes from home</span><span class="val" data-worms>${_4(this.wormholes.size)}</span></div></div>
 <div class="tools"><button type="button" class="hidebtn" data-close><span class="txt">Close chart</span><kbd>G</kbd></button></div>
</div>
<div class="panel find"><div class="tabs" role="tablist"><button type="button" role="tab" data-tab="accounts" aria-selected="true" class="on">Accounts</button><button type="button" role="tab" data-tab="anomalies" aria-selected="false">Gravitational anomalies</button></div><label class="search">${n(`search`)}<input type="text" data-q placeholder="Find an account" aria-label="Find an account" autocomplete="off" spellcheck="false"></label><div class="res" data-res></div><div class="anom" data-anom hidden><div class="anom-head"><span data-anom-n></span><button type="button" data-sort aria-label="Sort">Size ▾</button></div><div class="anom-list" data-anom-list></div></div></div>
<aside class="panel card" hidden data-card></aside>
<div class="loading" role="status" aria-live="polite" hidden data-loading></div>
<div class="legend"><span><i style="width:7px;height:7px;background:#f2f1ee;border-radius:50%"></i>Home</span><span><i style="width:22px;height:1px;background:rgba(242,241,238,.5)"></i>Wormhole</span><span><i style="width:4px;height:4px;background:rgba(242,241,238,.5);border-radius:50%"></i>Uncharted system</span><span><i style="width:5px;height:5px;background:rgba(255,205,150,.85);border-radius:50%"></i>Star</span><span><i style="width:5px;height:5px;background:#050505;border:1px solid rgba(255,190,120,.8);border-radius:50%"></i>Black hole</span></div>`,this.canvas=e.querySelector(`[data-c]`),this.ctx=this.canvas.getContext(`2d`),this.$q=e.querySelector(`[data-q]`),this.$res=e.querySelector(`[data-res]`),this.$card=e.querySelector(`[data-card]`),this.$loading=e.querySelector(`[data-loading]`),this.$systems=e.querySelector(`[data-systems]`),this.$worms=e.querySelector(`[data-worms]`),this.$anom=e.querySelector(`[data-anom]`),this.$anomList=e.querySelector(`[data-anom-list]`),this.$anomN=e.querySelector(`[data-anom-n]`),this.$sort=e.querySelector(`[data-sort]`),e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>this.setTab(e.dataset.tab))),this.$sort.addEventListener(`click`,()=>{this.anomSort=this.anomSort===`size`?`name`:`size`,this._renderAnomalies()}),this.$anomList.addEventListener(`click`,e=>{let t=e.target.closest(`[data-l]`);if(!t)return;let n=t.dataset.l;e.target.closest(`[data-jump]`)?this.jump(n):e.target.closest(`[data-target]`)?this.target(n):this.select(n)}),e.querySelector(`[data-close]`).addEventListener(`click`,()=>this.cb.onClose&&this.cb.onClose()),this.$q.addEventListener(`input`,()=>this._search()),this.$q.addEventListener(`keydown`,e=>{e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),this.results.length&&(this.resIndex=(this.resIndex+(e.key===`ArrowDown`?1:this.results.length-1))%this.results.length,this._renderResults())):e.key===`Enter`?this.tab===`anomalies`?this.anomList[0]&&this.select(this.anomList[0].login):this.results[this.resIndex]&&this.select(this.results[this.resIndex].login):e.key===`Escape`&&(e.stopPropagation(),this.$q.blur())}),this.$res.addEventListener(`click`,e=>{let t=e.target.closest(`[data-l]`);t&&this.select(t.dataset.l)}),this.$card.addEventListener(`click`,e=>{e.target.closest(`[data-travel]`)&&this.selected&&this.cb.onTravel&&this.cb.onTravel(this.selected)});let a=null;this.canvas.addEventListener(`pointerdown`,e=>{a={x:e.clientX,y:e.clientY,moved:0},this.canvas.setPointerCapture(e.pointerId),this.canvas.classList.add(`drag`)}),this.canvas.addEventListener(`pointermove`,e=>{if(!a)return;let t=e.clientX-a.x,n=e.clientY-a.y;a.x=e.clientX,a.y=e.clientY,a.moved+=Math.abs(t)+Math.abs(n),this.yaw+=t*.006,this.elev=Math.min(1.45,Math.max(.1,this.elev-n*.005)),this.redraw()}),this.canvas.addEventListener(`pointerup`,e=>{if(!a)return;let t=a.moved;a=null,this.canvas.classList.remove(`drag`),t<4&&this._pick(e)}),this.canvas.addEventListener(`pointercancel`,()=>{a=null,this.canvas.classList.remove(`drag`)}),this.canvas.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom=Math.min(8,Math.max(.5,this.zoom*Math.exp(-e.deltaY*.0012))),this.redraw()},{passive:!1}),t.onChange&&t.onChange(()=>this.refresh()),this._ro=new ResizeObserver(()=>{this.active&&(this._size(),this.redraw())}),this._ro.observe(e),document.fonts&&document.fonts.load?Promise.all([document.fonts.load(`600 13px Barlow`),document.fonts.ready]).then(()=>{this._fontsReady=!0,this.redraw()}).catch(()=>{this._fontsReady=!0}):this._fontsReady=!0}_index(){let e=this.galaxy;this.root=e.accounts.get(e.root)||null;let t=this.root?(this.root.follows||[]).filter(t=>e.accounts.has(t)):[];this.wormholes=new Set(t),this.pts=[...e.accounts.values()].filter(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)),this.m=this.pts.map(e=>Math.log10((e.fw||0)+1)),this.at=new Map(this.pts.map((e,t)=>[e.login,t]));let n=new Map;this.holes=[],this.pts.forEach((e,t)=>{let r=Tp(e.login,e,null);if(r.kind===`hole`){this.holes.push({i:t,a:Math.min(.95,.35+.3*r.lum)});return}let i=Math.round(6*Math.log(r.temp/yp[0])/Math.log(yp[1]/yp[0])),a=Math.round(Math.min(.95,(.12+this.m[t]*.11)*(.55+.45*r.lum))*25),o=i*100+a;n.has(o)||n.set(o,[]),n.get(o).push(t)}),this.groups=[...n].map(([e,t])=>({style:`rgba(${Oi(yp[0]*(yp[1]/yp[0])**(Math.floor(e/100)/6)).map(e=>Math.round(255*(.55+.45*e))).join(`,`)},${(e%100/25).toFixed(2)})`,idx:Int32Array.from(t)})),this.screen=null}refresh(){this._index(),this.$systems&&(this.$systems.textContent=_4(this.galaxy.total||this.galaxy.accounts.size)),this.$worms&&(this.$worms.textContent=_4(this.wormholes.size)),this.$loading.hidden=!0,this.$q.disabled=!1,(this.$q.value.trim()||this.tab===`anomalies`)&&this._search(),this.selected&&this.select(this.selected),this.redraw()}_needFull(){let e=this.galaxy;e.full||this._loadingFull||(this._loadingFull=!0,this.$loading.hidden=!1,this.$loading.innerHTML=`<span>Charting ${_4(Fy(e))} systems</span>`,e.ensureFull().then(()=>{this._loadingFull=!1,e.onChange||this.refresh()}).catch(()=>{this._loadingFull=!1,this.$loading.hidden=!1,this.$loading.innerHTML=`<span>The full chart could not load.</span><button type="button" data-retry>Try again</button>`,this.$loading.querySelector(`[data-retry]`).addEventListener(`click`,()=>this._needFull())}))}destroy(){this._ro.disconnect()}setActive(e){this.active=e,e&&(this._size(),this.redraw(),this._needFull(),this.tab===`anomalies`&&this._renderAnomalies())}_size(){let e=window.devicePixelRatio||1,t=this.el.clientWidth,n=this.el.clientHeight;t&&n&&(this.dpr=e,this.w=t,this.h=n,this.canvas.width=Math.round(t*e),this.canvas.height=Math.round(n*e))}setTab(e){if(e!==`accounts`&&e!==`anomalies`)return;this.tab=e,this.el.querySelectorAll(`[data-tab]`).forEach(t=>{let n=t.dataset.tab===e;t.classList.toggle(`on`,n),t.setAttribute(`aria-selected`,n?`true`:`false`)});let t=e===`anomalies`;this.$q.placeholder=t?`Filter wormholes and black holes`:`Find an account`,this.$q.setAttribute(`aria-label`,this.$q.placeholder),this.$res.hidden=t,this.$anom.hidden=!t,t?(this._needFull(),this._renderAnomalies()):this._search(),this.redraw()}setAnomalies(e){this.anom=e||null,this.tab===`anomalies`&&this._renderAnomalies()}_renderAnomalies(){if(!this.$anomList)return;let e=this.anom?this.anom.list():[],t=this.$q.value.trim().toLowerCase(),n=e=>!t||e.login.toLowerCase().includes(t)||(e.centre||``).toLowerCase().includes(t),i=this.anomSort===`name`?(e,t)=>e.login.localeCompare(t.login):(e,t)=>t.size-e.size||e.login.localeCompare(t.login),a=e.filter(e=>e.kind===`wormhole`&&n(e));this.anomSort===`name`&&a.sort(i);let o=e.filter(e=>e.kind===`hole`&&n(e)).sort(i);this.anomList=a.concat(o),this.$sort.textContent=this.anomSort===`size`?`Size ▾`:`Name ▴`,this.$anomN.textContent=`${a.length} wormhole${a.length===1?``:`s`} · ${_4(o.length)} black hole${o.length===1?``:`s`}`;let s=e=>Number.isFinite(e)?e<1e3?`${e.toFixed(0)} M`:e<1e6?`${(e/1e3).toFixed(+(e<1e4))}k M`:`${(e/1e6).toFixed(1)}M M`:``,c=e=>{let t=this.anom&&this.anom.canJump?this.anom.canJump(e.login):!0,n=e.here?`You are in this system`:t?`Jump to ${e.login} now`:`Not during the opening or a jump`,i=e.kind===`wormhole`?`<span class="an-m">${s(e.distanceM)}</span>`:`<span class="an-bar" title="Size ${Math.round(e.size*100)} %"><i style="width:${Math.max(4,Math.round(e.size*100))}%"></i></span>`;return`<div class="an-row${e.login===this.selected?` sel`:``}${e.home?` home`:``}" data-l="${r(e.login)}" data-k="${e.kind}"><i class="an-ic ${e.kind}"></i><span class="an-n" title="${r(e.centre||``)}">${r(e.login)}${e.home?`<small>home</small>`:``}</span>${i}${e.kind===`wormhole`?`<button type="button" data-target title="Select it and lay in a course">Target</button>`:``}<button type="button" class="jump" data-jump${t&&!e.here?``:` disabled`} title="${r(n)}">${e.here?`Here`:`Jump`}</button></div>`};this.$anomList.innerHTML=`<div class="an-g">Wormholes from this system</div>${a.length?a.map(c).join(``):`<div class="none">None here.</div>`}<div class="an-g">Black holes</div>${o.length?o.map(c).join(``):`<div class="none">No black hole matches.</div>`}`}jump(e){let t=this.anom;return!t||t.canJump&&!t.canJump(e)?!1:(this.cb.onClose&&this.cb.onClose(),t.jump(e))}target(e){let t=this.anom;return t?(this.cb.onClose&&this.cb.onClose(),t.target(e)):!1}_search(){if(this.tab===`anomalies`){this._renderAnomalies();return}let e=this.$q.value;if(e.trim()&&this._needFull(),!e.trim())this.results=[];else{let t=e.trim().toLowerCase(),n=this.galaxy.search(e).filter(e=>e.type===`account`).map(e=>({login:e.login,fw:(this.galaxy.accounts.get(e.login)||{}).fw||0,byLogin:e.login.toLowerCase().includes(t)})),r=(e,t)=>t.fw-e.fw;this.results=[...n.filter(e=>e.byLogin).sort(r),...n.filter(e=>!e.byLogin).sort(r)].slice(0,8)}this.resIndex=0,this._renderResults()}_renderResults(){this.$q.value.trim()?this.$res.innerHTML=this.results.length?this.results.map((e,t)=>`<button type="button" data-l="${r(e.login)}"${t===this.resIndex?` class="sel"`:``}>${r(e.login)}<span>${_4(e.fw)}</span></button>`).join(``):`<div class="none">No account matches.</div>`:this.$res.innerHTML=``}select(e){let t=e?this.galaxy.accounts.get(e):null;if(this.selected=t?e:null,!t){this.$card.hidden=!0,this.redraw();return}let i=e===this.galaxy.root?`Home system`:this.wormholes.has(e)?`Wormhole from home, 1 jump`:`Uncharted system`,a=(t.top||[]).length+(t.own||[]).length,o=Tp(t.login,t,null),s=o.kind===`hole`?`Black hole`:`${o.temp<4e3?`Red`:o.temp<5500?`Orange`:o.temp<7500?`Yellow-white`:`Blue-white`} star`;this.$card.innerHTML=`
<h2>${r(t.login)}</h2><div class="lang">${i}</div>
<div class="grid">
 <div><div class="lbl">Followers</div><div class="val">${_4(t.fw)}</div></div>
 <div><div class="lbl">Planets</div><div class="val">${_4(a)}</div></div>
 <div><div class="lbl">Follows</div><div class="val">${_4(t.fg??(t.follows||[]).length)}</div></div>
 <div><div class="lbl">Public repos</div><div class="val">${_4(t.rp)}</div></div>
 <div><div class="lbl">Centre</div><div class="val">${s}</div></div>
 <div><div class="lbl">Deployed</div><div class="val">${o.dp==null?`unknown`:_4(o.dp)}</div></div>
</div>
<div class="acts"><button type="button" class="btn pri" data-travel>${n(`nav`)}Travel through the wormhole</button></div>`,this.$card.hidden=!1,this.tab===`anomalies`&&this.$anomList.querySelectorAll(`.an-row`).forEach(t=>t.classList.toggle(`sel`,t.dataset.l===e)),this.redraw()}_project(e){let t=Math.cos(this.yaw),n=Math.sin(this.yaw),r=e.x*t-e.y*n,i=e.x*n+e.y*t,a=560*Math.min(this.w/1440,this.h/900)*this.zoom,o=Math.sin(this.elev),s=1.7*Math.cos(this.elev);return[this.w/2+r*a+this.pan[0],this.h*.5222+i*a*o-e.z*a*s+this.pan[1]]}redraw(){if(!this.active||!this.w)return;let e=this.ctx;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.w,this.h);let t=this.pts.length,n=this.screen&&this.screen.length===t*2?this.screen:this.screen=new Float32Array(t*2),r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=560*Math.min(this.w/1440,this.h/900)*this.zoom,o=Math.sin(this.elev),s=1.7*Math.cos(this.elev),c=this.w/2+this.pan[0],l=this.h*.5222+this.pan[1];for(let e=0;e<t;e++){let t=this.pts[e];n[e*2]=c+(t.x*r-t.y*i)*a,n[e*2+1]=l+(t.x*i+t.y*r)*a*o-t.z*a*s}let u=this.w,d=this.h;for(let t of this.groups){e.fillStyle=t.style,e.beginPath();for(let r of t.idx){let t=n[r*2],i=n[r*2+1],a=.6+this.m[r]*.32;t<-a||i<-a||t>u+a||i>d+a||(e.moveTo(t+a,i),e.arc(t,i,a,0,7))}e.fill()}e.strokeStyle=`rgba(255,190,120,0.75)`,e.lineWidth=.9,e.fillStyle=`#050505`;for(let t of this.holes){let r=t.i,i=n[r*2],a=n[r*2+1],o=1.4+this.m[r]*.45;i<-o||a<-o||i>u+o||a>d+o||(e.globalAlpha=t.a,e.beginPath(),e.arc(i,a,o,0,7),e.fill(),e.stroke(),this.tab===`anomalies`&&(e.globalAlpha=.5,e.beginPath(),e.arc(i,a,o+4,0,7),e.stroke()))}e.globalAlpha=1;let f=e=>this.at.has(e)?this.at.get(e):-1;if(this.root){let t=f(this.root.login);if(t>=0){let r=n[t*2],i=n[t*2+1];e.strokeStyle=`rgba(242,241,238,.32)`,e.lineWidth=.8;for(let t of this.wormholes){let a=f(t);a<0||(e.beginPath(),e.moveTo(r,i),e.lineTo(n[a*2],n[a*2+1]),e.stroke())}e.fillStyle=`#f2f1ee`,e.beginPath(),e.arc(r,i,3.5,0,7),e.fill(),this._fontsReady&&(e.font=`600 13px 'Barlow', sans-serif`,e.fillText(this.root.login,r+10,i+4))}}if(this.selected&&this.selected!==(this.root&&this.root.login)){let t=f(this.selected);if(t>=0){let r=n[t*2],i=n[t*2+1];e.strokeStyle=`#f2f1ee`,e.lineWidth=1,e.beginPath(),e.arc(r,i,10,0,7),e.stroke(),e.fillStyle=`#f2f1ee`,this._fontsReady&&(e.font=`600 13px 'Barlow', sans-serif`,e.fillText(this.selected,r+16,i+4))}}}_pick(e){let t=this.canvas.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=this.screen;if(!i)return;let a=-1,o=144;for(let e=0;e<this.pts.length;e++){let t=(i[e*2]-n)**2+(i[e*2+1]-r)**2;t<o&&(o=t,a=e)}a>=0&&this.select(this.pts[a].login)}},y4=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function b4(e){let t=new Date(e);return isNaN(t)?``:`${t.getUTCDate()} ${y4[t.getUTCMonth()]} ${t.getUTCFullYear()}`}function x4(e){let t=Math.max(0,e||0),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}:${i.toFixed(2).padStart(5,`0`)}`}var S4=`ru-theme`;function C4(e){return Object.entries(sg).filter(([,t])=>t.kind===e).map(([e,t])=>`<button type="button" data-track="${r(e)}" aria-pressed="${e===`sc_main`?`true`:`false`}">${r(t.label)}</button>`).join(``)}var w4=class{constructor({root:e,home:t,galaxy:r,callbacks:i={},input:a=null}){this.root=e,this.input=a,this._held=new Map,this._keyRefs=new Map,this._touch=!!(a&&a.touch),this.home=t,this.galaxy=r,this.cb=i,this.repos=t.repos||[],this.byName=new Map(this.repos.map(e=>[e.name,e])),this.mode=`explore`,this._hidden=!1,this.selected=null,this.segment=`orig`,this.query=``,this.spin=.94,this._last={},this.musicOn=!0,this.track=`sc_main`,this.view=`explore`,this.login=`Ramnet-Lab`,this._lostTimer=0;let o=this.el=document.createElement(`div`);o.className=`ru-ui`,o.dataset.mode=`explore`;let s=this.repos.filter(e=>!e.fork).length,c=this.repos.length-s;o.innerHTML=`
<div class="layer">
 <div class="main">
  <div class="mark"><h1>Ramnets Universe</h1><p data-mark>The public work of Ramnet-Lab, in orbit around a spinning black hole.</p></div>
  <div class="views" data-views>
   <div class="vrow" role="group" aria-label="View">
    <button type="button" class="ctlbtn" data-view="cockpit" aria-pressed="false">Cockpit<kbd>1</kbd></button>
    <button type="button" class="ctlbtn" data-view="chase" aria-pressed="false">Chase<kbd>2</kbd></button>
    <button type="button" class="ctlbtn" data-view="explore" aria-pressed="true">Explore<kbd>3</kbd></button>
    <button type="button" class="ctlbtn" data-a="home" hidden>Home<kbd>0</kbd></button>
   </div>
   <p class="verr" data-verr role="alert" hidden></p>
  </div>
  <div class="topright">
   <div class="reads">
    <div class="r"><span class="lbl">Distance</span><span class="val"><span data-r="dist">0.0</span><small>M</small></span></div>
    <div class="r"><span class="lbl">Clock rate</span><span class="val" data-r="clock">1.000</span></div>
    <div class="r"><span class="lbl">Bodies</span><span class="val" data-bodies>${this.repos.length}</span></div>
   </div>
   <div class="tools">
    <button type="button" class="hidebtn icon" data-a="theme"></button>
    <button type="button" class="hidebtn" data-a="hide" aria-label="Hide interface">${n(`eyeoff`)}<span class="txt">Hide interface</span><kbd>H</kbd></button>
   </div>
  </div>
  <div class="sheet">
   <div class="grab"></div>
   <aside class="panel card" hidden data-card></aside>
   <aside class="panel list">
    <header><span class="lbl" data-listlbl>Bodies in orbit</span><span class="hr"><span data-count>${this.repos.length}</span><button type="button" class="fold" data-a="fold" aria-expanded="true" aria-label="Collapse the project list">${n(`chev`)}</button></span></header>
    <label class="search">${n(`search`)}<input type="text" data-search placeholder="Find a project" aria-label="Find a project" autocomplete="off" spellcheck="false"></label>
    <div class="seg"><button type="button" class="on" data-seg="orig">Original <span data-n="orig">${s}</span></button><button type="button" data-seg="fork">Forks <span data-n="fork">${c}</span></button></div>
    <div class="rows" data-rows></div>
   </aside>
  </div>
  <div class="spin"><div class="top"><span class="lbl">Black hole spin</span><span class="val" data-spinval>a 0.94</span></div>
   <div class="track"><input type="range" min="0" max="0.998" step="0.001" value="0.94" data-spin aria-label="Black hole spin"></div>
   <div class="tk"><span>0</span><span>0.5</span><span>0.998</span></div></div>
 </div>
 <div class="lostscreen"><div class="lostc">
  <h3 data-losttitle>Past the event horizon</h3><p>Your ship clock stopped at</p><div class="clock" data-lostclock>00:00:00.00</div>
  <div class="sub" data-lostsub>Outside, that moment never arrives.</div>
  <button type="button" class="btn pri" data-a="return">Return to the start orbit<kbd>Space</kbd></button>
  <div class="sub" style="margin-top:12px" data-lostcount>Returning in 5 s</div></div></div>
 <div class="chart" data-chart></div>
</div>
 <div class="reticle" aria-hidden="true"></div>
 <div class="scinote" role="status"><b>Science station</b><span>Flight controls are off here: the autopilot keeps flying</span><span class="k"><kbd>F</kbd> Stand up</span></div>
 <!-- outside the fade layer: R works with the interface hidden -->
 <div class="panel confirm" data-confirm role="dialog" aria-modal="true" aria-labelledby="ru-cf-t" hidden>
  <h3 id="ru-cf-t">Reset to the start?</h3><p>The ship goes back to its starting orbit and the view to its opening pose.</p>
  <div class="acts"><button type="button" class="btn pri" data-a="resetok">Reset<kbd>Enter</kbd></button><button type="button" class="btn" data-a="resetno">Cancel<kbd>Esc</kbd></button></div></div>
 <aside class="panel snd" data-snd id="ru-snd" aria-label="Sound">
  <div class="srow"><span class="lbl">Sound</span><button type="button" class="tog" data-a="soundmute" aria-pressed="true">On</button></div>
  <div class="srow"><span class="lbl">Music</span><button type="button" class="tog" data-a="music" aria-pressed="true">On</button></div>
  <div class="tracks" role="group" aria-label="Track">${C4(`file`)}</div>
  <div class="subhead">SoundCloud</div>
  <div class="tracks" role="group" aria-label="SoundCloud tracks">${C4(`soundcloud`)}</div>
  <div class="srow vol"><span class="lbl">Volume</span><div class="track"><input type="range" min="0" max="1" step="0.01" value="0.6" data-vol aria-label="Volume"></div></div>
  <p class="note" data-msnote hidden>Music could not load. Ambience still plays.</p>
 </aside>
 <div class="hotkeys" data-hotkeys aria-label="Keys"></div>
<div class="thrust" data-thrust role="group" aria-label="Flight controls">
 <button type="button" class="ctlbtn tbtn" data-hold="boost" aria-pressed="false" aria-label="Boost">Boost</button>
 <button type="button" class="ctlbtn tbtn" data-hold="thrust" aria-pressed="false" aria-label="Thrust">Thrust</button>
 <button type="button" class="ctlbtn tbtn" data-hold="reverse" aria-pressed="false" aria-label="Reverse">Reverse</button>
</div>
<button type="button" class="ctlbtn skip" data-a="skip" hidden aria-label="Skip the opening">Skip<kbd>Esc</kbd></button>
<div class="dock">
 <button type="button" class="ctlbtn" data-a="controls" aria-pressed="true" aria-label="Controls">Controls<kbd>H</kbd></button>
 <button type="button" class="ctlbtn" data-a="sound" aria-pressed="true" aria-expanded="false" aria-controls="ru-snd">Sound</button>
 <button type="button" class="ctlbtn holobtn" data-a="holo" aria-pressed="true" aria-label="Holographic HUD">HUD<kbd>O</kbd></button>
 <div class="sndhost" data-sndhost aria-hidden="true"></div>
</div>`,e.appendChild(o);let l=e=>o.querySelector(e);this.$={snd:l(`[data-snd]`),soundmute:l(`[data-a=soundmute]`),hotkeys:l(`[data-hotkeys]`),dist:l(`[data-r=dist]`),clock:l(`[data-r=clock]`),card:l(`[data-card]`),rows:l(`[data-rows]`),search:l(`[data-search]`),count:l(`[data-count]`),spin:l(`[data-spin]`),spinval:l(`[data-spinval]`),theme:l(`[data-a=theme]`),lostclock:l(`[data-lostclock]`),lostcount:l(`[data-lostcount]`),controls:l(`[data-a=controls]`),sound:l(`[data-a=sound]`),sndhost:l(`[data-sndhost]`),music:l(`[data-a=music]`),vol:l(`[data-vol]`),msnote:l(`[data-msnote]`),nOrig:l(`[data-n=orig]`),nFork:l(`[data-n=fork]`),home:l(`[data-a=home]`),holo:l(`[data-a=holo]`),skip:l(`[data-a=skip]`),verr:l(`[data-verr]`),mark:l(`[data-mark]`),bodies:l(`[data-bodies]`),lbl:l(`[data-listlbl]`),fold:l(`[data-a=fold]`)},this.chart=new v4({el:l(`[data-chart]`),galaxy:r,home:t,callbacks:{onTravel:e=>{this._toggleGalaxy(!1),this.cb.onTravel&&this.cb.onTravel(e)},onClose:()=>this._toggleGalaxy(!1)}});let u=null;try{u=localStorage.getItem(S4)}catch{}u!==`light`&&u!==`dark`&&(u=`dark`),this._applyTheme(u),o.addEventListener(`click`,e=>this._click(e)),this.$.search.addEventListener(`input`,()=>{this.query=this.$.search.value,this._renderList()}),this.$.search.addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.$.search.blur(),e.stopPropagation())}),this.$.spin.addEventListener(`input`,()=>this._setSpin(parseFloat(this.$.spin.value),!0)),this._setSpin(this.spin,!1),this.$.vol.addEventListener(`input`,()=>this._setVol(parseFloat(this.$.vol.value),!0)),this._setVol(parseFloat(this.$.vol.value),!1),this._key=e=>this._onKey(e),window.addEventListener(`keydown`,this._key),this._bindHold(),this.setTouch(this._touch),this.setLabels(!0);let d=!0;try{d=localStorage.getItem(`ru.keys`)!==`0`}catch{}this.setKeys(d);let f=!0;try{f=localStorage.getItem(`ru.list`)!==`0`}catch{}this.setListOpen(f),this._keysRO=new ResizeObserver(()=>this.el.style.setProperty(`--keys-h`,this.$.hotkeys.offsetHeight+`px`)),this._keysRO.observe(this.$.hotkeys),this._out=e=>{this.$.snd.classList.contains(`open`)&&!this.$.snd.contains(e.target)&&!this.$.sound.contains(e.target)&&this.setSoundPanel(!1,!1)},window.addEventListener(`pointerdown`,this._out,!0),this._renderList(),document.fonts&&document.fonts.ready.then(()=>this.chart.redraw())}setTouch(e){this._touch=!!e,this.el.dataset.touch=e?`on`:`off`,e||this._releaseAll(),this._renderKeys()}_bindHold(){let e={thrust:[`KeyW`],boost:[`KeyW`,`ShiftLeft`],reverse:[`KeyS`]},t=this.el.querySelector(`[data-thrust]`);this.$.thrust=t;let n=(t,n)=>{let r=t.dataset.hold;if(!this._held.has(r)&&this.input){this._held.set(r,n),t.setAttribute(`aria-pressed`,`true`);for(let t of e[r]){let e=this._keyRefs.get(t)||0;this._keyRefs.set(t,e+1),e||this.input.keys.add(t)}}},r=t=>{let n=t.dataset.hold;if(this._held.has(n)){this._held.delete(n),t.setAttribute(`aria-pressed`,`false`);for(let t of e[n]){let e=(this._keyRefs.get(t)||1)-1;e>0?this._keyRefs.set(t,e):(this._keyRefs.delete(t),this.input&&this.input.keys.delete(t))}}};this._releaseAll=()=>{for(let e of t.querySelectorAll(`[data-hold]`))r(e)};for(let e of t.querySelectorAll(`[data-hold]`)){e.addEventListener(`pointerdown`,t=>{t.preventDefault();try{e.setPointerCapture(t.pointerId)}catch{}n(e,t.pointerId)});let t=t=>{this._held.get(e.dataset.hold)===t.pointerId&&r(e)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`lostpointercapture`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}window.addEventListener(`blur`,()=>this._releaseAll())}_renderKeys(){let e=this.view,t=this._hidden?`Show interface`:`Hide interface`;if(this._touch){let t=e===`explore`?[`Drag: look around`,`Pinch: fly forward or back`,`Two fingers: slide`,`Tap a planet: open it`]:[e===`chase`?`Drag: steer`:`Drag: look around`,`Hold Thrust, Boost or Reverse to fly`,`Tap a planet: open it`];this.$.hotkeys.replaceChildren();for(let e of t.filter(Boolean)){let t=document.createElement(`span`);t.className=`l g`,t.textContent=e,this.$.hotkeys.appendChild(t)}return}let n=(this._science&&e===`cockpit`?[[[`Drag`],`Look around the station`],[[`Click`],`Use a science screen ( click again: zoom in )`],[[`Wheel`],`Zoom the spectrum, image or sky`],[[`Esc`],`Back out of a zoomed screen`],[[`F`],`Stand up`],[[`,`,`.`],`Time warp ( / auto )`],[[`M`],`Talk to Mars (hold: speak)`],[[`L`],`Labels`,`labels`],[[`G`],`Galaxy chart`],[[`H`],t],[[`K`],`Hide keys`]]:this._walking&&e===`cockpit`?[[[`WASD`],`Walk`],[[`Shift`],`Run`],[[`Mouse`],`Look`],[[`Click`],`Use the screen at the dot`],[[`F`],`Sit down ( at the science station when beside it )`],[[`Click`],`Chart table: press its rail buttons`],[[`Q`,`E`],`Turn the chart table`],[[`Wheel`],`Zoom the chart table`],[[`Z`],`Hold: grab the chart ( drag moves, Shift lifts, Alt turns )`],[[`M`],`Talk to Mars (hold: speak)`],[[`Esc`],`Free the mouse`],[[`G`],`Galaxy chart`],[[`R`],`Reset`],[[`H`],t],[[`K`],`Hide keys`]]:e===`explore`?[[[`WASD`],`Move`],[[`Q`,`E`],`Down and up`],[[`Drag`],`Look`],[[`F`],`Fly to selected`],[[`L`],`Labels`,`labels`],[[`O`],`Holo HUD`,`holo`],[[`C`],`Board the ship`],[[`G`],`Galaxy chart`],[[`R`],`Reset`],[[`H`],t],[[`K`],`Hide keys`]]:[[[`W`,`S`],`Thrust, reverse`],[[`[`,`]`],`Throttle ( Caps Lock: fine )`],[[`Shift`],`Afterburner, full`],e===`chase`?[[`Arrows`,`Mouse`],`Steer`]:[[`Arrows`],`Steer`],e===`cockpit`?[[`Drag`],`Look around`]:null,e===`cockpit`?[[`F`],`Stand up and walk`]:null,[[`A`,`D`],`Roll`],[[`,`,`.`],`Time warp ( / auto )`],e===`cockpit`?[[`T`,`N`,`B`],`Orbit: transfer, node, burn ( = - set the node )`]:null,[[`L`],`Labels`,`labels`],[[`O`],`Holo HUD`,`holo`],e===`cockpit`?null:[[`1`,`2`,`3`],`Views`],[[`G`],`Galaxy chart`],[[`R`],`Reset`],[[`H`],t],[[`K`],`Hide keys`]]).filter(Boolean),r=this.$.hotkeys;r.replaceChildren();for(let[e,t,i]of n){let n=document.createElement(`span`);n.className=`k`;for(let t of e){let e=document.createElement(`kbd`);e.textContent=t,n.appendChild(e)}let a=document.createElement(`span`);a.className=`l`,a.textContent=t,i&&(a.dataset.k=i),r.append(n,a)}}setKeys(e,t=!0){if(this.el.dataset.keys=e?`on`:`off`,t)try{localStorage.setItem(`ru.keys`,e?`1`:`0`)}catch{}}setZoom(e){let t=e?`on`:`off`;this.el.dataset.zoom!==t&&(this.el.dataset.zoom=t)}setListOpen(e){this.el.dataset.list=e?`open`:`closed`,this.$.fold.setAttribute(`aria-expanded`,e?`true`:`false`),this.$.fold.setAttribute(`aria-label`,e?`Collapse the project list`:`Expand the project list`);try{localStorage.setItem(`ru.list`,e?`1`:`0`)}catch{}}setSoundPanel(e,t=!0){e=!!e,e!==this.$.snd.classList.contains(`open`)&&(this.$.snd.classList.toggle(`open`,e),this.$.sound.setAttribute(`aria-expanded`,e?`true`:`false`),e?this.$.soundmute.focus():t&&this.$.snd.contains(document.activeElement)&&this.$.sound.focus())}setHolo(e){this.el.dataset.holo=e?`on`:`off`,this.$.holo.setAttribute(`aria-pressed`,e?`true`:`false`)}setLabels(e){this.el.dataset.labels=e?`on`:`off`}get hidden(){return this._hidden}get theme(){return this.el.dataset.theme}destroy(){window.removeEventListener(`keydown`,this._key),window.removeEventListener(`pointerdown`,this._out,!0),clearInterval(this._lostTimer),this.chart.destroy(),this.el.remove()}setReadouts({distance:e,clockRate:t}){let n=e.toFixed(1),r=t.toFixed(3);n!==this._last.d&&(this._last.d=n,this.$.dist.textContent=n),r!==this._last.c&&(this._last.c=r,this.$.clock.textContent=r)}select(e,t){let i=e?this.byName.get(e):null;if(this.selected=i?i.name:null,this.el.classList.toggle(`has-sel`,!!i),!i){this.$.card.hidden=!0,this._markRows(),this._selReHide&&(this._selReHide=!1,this.setHidden(!0));return}!!i.fork!=(this.segment===`fork`)&&(this.segment=i.fork?`fork`:`orig`,this._renderList());let a=t||{},o=(e,t)=>Number.isFinite(e)?e.toFixed(t):`-`,s=b4(i.pushed||i.pushed_at),c=[i.fork?`Fork`:i.language,s?`pushed ${s}`:``].filter(Boolean).join(`, `),l=i.url||i.html_url,u=i.branches||[],d=Number.isFinite(i.branchCount)&&i.branchCount>u.length?` (${u.length} of ${i.branchCount})`:``;this.$.card.innerHTML=`
<h2>${r(i.name)}</h2>
<div class="lang">${r(c)}</div>
<p class="d">${r(i.description||`No description on GitHub.`)}</p>
<div class="grid">
 <div class="g1"><div class="lbl">Orbit radius</div><div class="val">${o(a.orbitRadius,1)}<small>M</small></div></div>
 <div class="g2"><div class="lbl">Clock rate there</div><div class="val">${o(a.clockRate,3)}</div></div>
 <div class="g3"><div class="lbl">Orbital speed</div><div class="val">${o(a.orbitalSpeed,3)}<small>c</small></div></div>
 <div class="g4"><div class="lbl">Stars</div><div class="val">${i.stars||0}</div></div>
</div>
${u.length?`<div class="moons"><span class="lbl">Branches, shown as moons${d}</span><ul>${u.map(e=>`<li>${r(e)}</li>`).join(``)}</ul></div>`:``}
<div class="acts">
 <button type="button" class="btn pri" data-a="fly">${n(`nav`)}<span class="long">Fly to ${r(i.name)}</span><span class="short">Fly to</span><kbd>F</kbd></button>
 <a class="btn" href="${r(l)}" target="_blank" rel="noopener">${n(`ext`)}<span class="long">Open on GitHub</span><span class="short">GitHub</span></a>
 ${i.homepage?`<a class="btn live" href="${r(i.homepage)}" target="_blank" rel="noopener">${n(`ext`)}Open live site</a>`:``}
</div>`,this.$.card.hidden=!1,this._markRows(!0)}setMode(e){e!==this.mode&&(this.mode===`galaxy`&&this.chart.setActive(!1),this.mode===`lost`&&clearInterval(this._lostTimer),this.mode=e,this.el.dataset.mode=e,e!==`ship`&&this._releaseAll&&this._releaseAll(),this._touch&&this.$&&this.$.hotkeys&&this._renderKeys(),e===`galaxy`&&this.chart.setActive(!0))}showLost({shipClock:e,cause:t=null}){this._hidden&&(this._lostReHide=!0,this.setHidden(!1)),this.$.lostclock.textContent=x4(e);let n=t===`star`,r=this.$.lostclock.closest(`.lostc`);r&&(r.querySelector(`[data-losttitle]`).textContent=n?`Burned up in the star`:`Past the event horizon`,r.querySelector(`[data-lostsub]`).textContent=n?`The hull reached the photosphere.`:`Outside, that moment never arrives.`),this.setMode(`lost`),clearInterval(this._lostTimer);let i=5;this.$.lostcount.textContent=`Returning in ${i} s`,this._lostTimer=setInterval(()=>{i--,i<=0?(clearInterval(this._lostTimer),this._return()):this.$.lostcount.textContent=`Returning in ${i} s`},1e3)}openReset(){let e=this.el.querySelector(`[data-confirm]`);e.hidden&&(this._resetFocus=document.activeElement,document.pointerLockElement&&document.exitPointerLock(),e.hidden=!1,e.querySelector(`[data-a=resetok]`).focus({preventScroll:!0}))}get resetOpen(){return!this.el.querySelector(`[data-confirm]`).hidden}closeReset(e){let t=this.el.querySelector(`[data-confirm]`);if(t.hidden)return;t.hidden=!0;let n=this._resetFocus;this._resetFocus=null,n&&n.focus&&n!==document.body?n.focus({preventScroll:!0}):document.activeElement?.blur?.(),e&&this.cb.onReset&&this.cb.onReset()}_return(){clearInterval(this._lostTimer),this.cb.onReturn&&this.cb.onReturn(),this._lostReHide&&(this._lostReHide=!1,this.setHidden(!0))}setHidden(e){e=!!e,e!==this._hidden&&(this._hidden=e,this.el.classList.toggle(`is-hidden`,e),this.$.hotkeys&&this._renderKeys(),this.$.controls.setAttribute(`aria-pressed`,e?`false`:`true`),e&&document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur(),this.cb.onHiddenChange&&this.cb.onHiddenChange(e))}_setVol(e,t){this.$.vol.parentElement.style.setProperty(`--p`,(e*100).toFixed(1)+`%`),t&&this.cb.onVolume&&this.cb.onVolume(e)}setMusic(e){this.musicOn=!!e,this.$.music.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.music.textContent=e?`On`:`Off`}setTrack(e){this.track=e;for(let t of this.el.querySelectorAll(`[data-track]`))t.setAttribute(`aria-pressed`,t.dataset.track===e?`true`:`false`)}setMusicError(e){this.$.msnote.hidden=!e}setSound(e){this.$.sound.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.soundmute.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.soundmute.textContent=e?`On`:`Off`}setView(e){this.view=e,this.el.dataset.camera=e,e===`explore`&&this._releaseAll(),this._renderKeys();for(let t of this.el.querySelectorAll(`[data-view]`))t.setAttribute(`aria-pressed`,t.dataset.view===e?`true`:`false`)}setWalking(e){e=!!e,e!==!!this._walking&&(this._walking=e,this.el.dataset.walk=e?`on`:`off`,this._renderKeys())}setScience(e){e=!!e,e!==!!this._science&&(this._science=e,this.el.dataset.sci=e?`on`:`off`,this._renderKeys())}setSkip(e){this.$.skip.hidden=!e,!e&&document.activeElement===this.$.skip&&this.$.skip.blur()}setHomeVisible(e){this.$.home.hidden=!e}setTravelError(e){this.$.verr.textContent=e||``,this.$.verr.hidden=!e}setSystem(e,t){this.login=e,this.repos=t||[],this.byName=new Map(this.repos.map(e=>[e.name,e])),this.selected=null,this.query=``,this.$.search.value=``,this.segment=`orig`,this.$.card.hidden=!0,this.el.classList.remove(`has-sel`),this.$.bodies.textContent=this.repos.length,this.$.mark.textContent=`The public work of ${e}, in orbit around a spinning black hole.`,this._renderList()}revealForSelection(){this._hidden&&this.selected&&(this._selReHide=!0,this.setHidden(!1))}openChart(){this.mode!==`galaxy`&&this.mode!==`lost`&&(this._hidden&&(this._reHide=!0,this.setHidden(!1)),this._toggleGalaxy(!0))}_toggleGalaxy(e){e&&(this._chartFrom=this.mode===`ship`?`ship`:`explore`),this.setMode(e?`galaxy`:this._chartFrom||`explore`),this.cb.onGalaxyOpen&&this.cb.onGalaxyOpen(e),!e&&this._reHide&&(this._reHide=!1,this.setHidden(!0))}_applyTheme(e){this.el.dataset.theme=e,this.$.theme.innerHTML=n(e===`light`?`moon`:`sun`),this.$.theme.setAttribute(`aria-label`,e===`light`?`Switch to dark theme`:`Switch to light theme`)}setTheme(e){this._applyTheme(e);try{localStorage.setItem(S4,e)}catch{}this.cb.onThemeChange&&this.cb.onThemeChange(e)}_setSpin(e,t){this.spin=e,this.$.spin.value=e,this.$.spin.parentElement.style.setProperty(`--p`,(e/.998*100).toFixed(2)+`%`),this.$.spinval.textContent=`a `+e.toFixed(2),t&&this.cb.onSpin&&this.cb.onSpin(e)}setSpinValue(e){this._setSpin(e,!1)}_matches(e){let t=this.query.trim().toLowerCase();return!t||[e.name,e.description,e.language,...e.topics||[]].some(e=>e&&String(e).toLowerCase().includes(t))}_visible(){return this.repos.filter(e=>!!e.fork==(this.segment===`fork`)&&this._matches(e))}_renderList(){let e=this.repos.filter(e=>this._matches(e)),t=e.filter(e=>e.fork).length;this.$.nOrig.textContent=e.length-t,this.$.nFork.textContent=t,this.$.count.textContent=e.length;for(let e of this.el.querySelectorAll(`[data-seg]`))e.classList.toggle(`on`,e.dataset.seg===this.segment);let n=this._visible();this.$.rows.innerHTML=n.length?n.map(e=>`<button type="button" class="row${e.fork?` fork`:``}" data-name="${r(e.name)}"><b>${r(e.name)}</b><span>${r(e.language||``)}</span></button>`).join(``):`<div class="empty">No project matches.</div>`,this._markRows()}_markRows(e){for(let t of this.$.rows.querySelectorAll(`.row`)){let n=t.dataset.name===this.selected;t.classList.toggle(`sel`,n),n?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`),n&&e&&t.scrollIntoView({block:`nearest`})}}_step(e){let t=this._visible();if(!t.length)return;let n=t.findIndex(e=>e.name===this.selected);n=n<0?e>0?0:t.length-1:Math.min(t.length-1,Math.max(0,n+e)),this.cb.onSelect&&this.cb.onSelect(t[n].name)}_click(e){let t=e.target.closest(`[data-a],[data-seg],[data-track],[data-view],.row`);if(t){if(t.dataset.view)this.cb.onView&&this.cb.onView(t.dataset.view);else if(t.classList.contains(`row`))this.cb.onSelect&&this.cb.onSelect(t.dataset.name);else if(t.dataset.track)this.setTrack(t.dataset.track),this.cb.onTrack&&this.cb.onTrack(t.dataset.track);else if(t.dataset.seg)this.segment=t.dataset.seg,this._renderList();else switch(t.dataset.a){case`hide`:this.setHidden(!0);break;case`show`:this.setHidden(!1);break;case`music`:{let e=this.$.music.getAttribute(`aria-pressed`)!==`true`;this.setMusic(e),this.cb.onMusic&&this.cb.onMusic(e);break}case`controls`:this._selReHide=!1,this.setHidden(!this._hidden);break;case`sound`:this.setSoundPanel(!this.$.snd.classList.contains(`open`));break;case`soundmute`:{let e=this.$.soundmute.getAttribute(`aria-pressed`)!==`true`;this.setSound(e),this.cb.onSound&&this.cb.onSound(e);break}case`fold`:this.setListOpen(this.el.dataset.list===`closed`);break;case`theme`:this.setTheme(this.theme===`light`?`dark`:`light`);break;case`fly`:this.selected&&this.cb.onFly&&this.cb.onFly(this.selected);break;case`return`:this._return();break;case`resetok`:this.closeReset(!0);break;case`resetno`:this.closeReset(!1);break;case`home`:this.cb.onHome&&this.cb.onHome();break;case`skip`:this.cb.onSkip&&this.cb.onSkip();break;case`holo`:this.cb.onHolo&&this.cb.onHolo(this.el.dataset.holo!==`on`)}}}_onKey(e){if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target,n=t&&t.tagName;if(n===`INPUT`&&t.type!==`range`||n===`TEXTAREA`||t&&t.isContentEditable)return;let r=e.key,i=n===`INPUT`&&t.type===`range`,a=n===`BUTTON`||n===`A`;if(r===`Escape`&&this.$.snd.classList.contains(`open`))this.setSoundPanel(!1);else if(this.resetOpen){if(r===`Enter`)e.preventDefault(),this.closeReset(!(a&&t.dataset.a===`resetno`));else if(r===`Escape`)e.preventDefault(),this.closeReset(!1);else if(r===`Tab`){e.preventDefault();let t=[...this.el.querySelectorAll(`[data-confirm] .btn`)];t[(t.indexOf(document.activeElement)+1)%t.length].focus()}e.stopImmediatePropagation()}else this.mode===`lost`?r===` `&&!a&&(e.preventDefault(),this._return()):(r===`r`||r===`R`)&&!e.repeat&&(this.mode===`explore`||this.mode===`ship`)?this.openReset():(r===`k`||r===`K`)&&!e.repeat?this.setKeys(this.el.dataset.keys!==`on`):r===`h`||r===`H`?e.repeat||(this._selReHide=!1,this.setHidden(!this._hidden)):(r===`g`||r===`G`)&&(this.mode===`explore`||this.mode===`ship`||this.mode===`galaxy`)?e.repeat||(this.mode===`galaxy`?this._toggleGalaxy(!1):this.openChart()):this.mode===`explore`?r===`Escape`?this.selected&&(this.select(null),this.cb.onSelect&&this.cb.onSelect(null)):(r===`f`||r===`F`)&&this.selected&&!e.repeat||r===`Enter`&&!a&&this.selected?this.cb.onFly&&this.cb.onFly(this.selected):r!==`ArrowDown`&&r!==`ArrowUp`||i||this._hidden||(e.preventDefault(),this._step(r===`ArrowDown`?1:-1)):this.mode===`galaxy`&&r===`Escape`&&this._toggleGalaxy(!1)}},T4=[246,243,236],E4=[242,241,238],D4=16,O4=5,k4=2,A4=1024,j4=12,M4=31,N4=e=>`${e?400:600} 13px 'Barlow', sans-serif`,P4=`400 11px 'Martian Mono', monospace`,F4=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,I4=`
struct TagOut { ink: vec3f, sh: f32 };

fn tagSeg( p: vec2f, a: vec2f, b: vec2f ) -> f32 {
	let pa = p - a;
	let ba = b - a;
	let h = clamp( dot( pa, ba ) / max( dot( ba, ba ), 1e-6 ), 0.0, 1.0 );
	return length( pa - ba * h );
}

// the tags at a CSS-pixel position: ink ( added, before the HUD gain ) and the dark underlay alpha
fn tagEval( p: vec2f ) -> TagOut {
	var o: TagOut;
	o.ink = vec3f( 0.0 );
	o.sh = 0.0;
	let n = u32( tagData[ 0 ].x );
	let dpr = tagData[ 0 ].w;
	let asz = tagData[ 1 ].xy;
	// the holo HUD tints the rings and leaders cyan ( tagData[ 1 ].z: 0 white, 1 holo )
	let inkRgb = mix( vec3f( ${(T4[0]/255).toFixed(4)}, ${(T4[1]/255).toFixed(4)}, ${(T4[2]/255).toFixed(4)} ), vec3f( 0.47, 0.91, 1.0 ), tagData[ 1 ].z );
	for ( var i = 0u; i < n; i ++ ) {
		let o0 = ${k4}u + i * ${O4}u;
		let bb = tagData[ o0 + 4u ];
		if ( p.x < bb.x || p.y < bb.y || p.x > bb.z || p.y > bb.w ) { continue; }
		let v0 = tagData[ o0 ];
		let v1 = tagData[ o0 + 1u ];
		let v2 = tagData[ o0 + 2u ];
		let v3 = tagData[ o0 + 3u ];
		let flags = u32( v0.w );
		let sel = ( flags & 1u ) != 0u;
		let dim = ( flags & 2u ) != 0u;
		let left = ( flags & 4u ) != 0u;
		let rr = v0.z;
		var ringA = 0.6;
		var leadA = 0.4;
		if ( sel ) { ringA = 0.95; leadA = 0.7; } else if ( dim ) { ringA = 0.45; leadA = 0.3; }
		// strokes: ring, leader ( two pieces ), the four ticks of a selected tag
		var inkA = 0.0;
		var shA = 0.0;
		let dr = abs( length( p - v0.xy ) - rr );
		inkA = max( inkA, clamp( 1.0 - dr, 0.0, 1.0 ) * ringA );
		shA = max( shA, min( 1.0, ringA * 2.2 ) * exp( - dr * dr / 50.0 ) );
		let dl = min( tagSeg( p, v1.xy, v1.zw ), tagSeg( p, v1.zw, v2.xy ) );
		inkA = max( inkA, clamp( 1.0 - dl, 0.0, 1.0 ) * leadA );
		shA = max( shA, min( 1.0, leadA * 2.2 ) * exp( - dl * dl / 50.0 ) );
		if ( sel ) {
			let c = v0.xy;
			let t0 = rr + 4.0;
			let t1 = rr + 12.0;
			let dt = min( min( tagSeg( p, c + vec2f( 0.0, -t0 ), c + vec2f( 0.0, -t1 ) ), tagSeg( p, c + vec2f( 0.0, t0 ), c + vec2f( 0.0, t1 ) ) ),
				min( tagSeg( p, c + vec2f( -t0, 0.0 ), c + vec2f( -t1, 0.0 ) ), tagSeg( p, c + vec2f( t0, 0.0 ), c + vec2f( t1, 0.0 ) ) ) );
			inkA = max( inkA, clamp( 1.0 - dt, 0.0, 1.0 ) * 0.95 );
			shA = max( shA, min( 1.0, 0.95 * 2.2 ) * exp( - dt * dt / 50.0 ) );
		}
		var ink = inkRgb * inkA;
		var sh = shA * 0.6;
		// the label: the atlas block, snapped to whole device pixels so the text stays crisp
		let wc = v3.z / dpr;
		let hc = v3.w / dpr;
		var org = vec2f( select( v2.z - ${j4}.0, v2.z + ${j4}.0 - wc, left ), v2.w - ${j4}.0 );
		org = round( org * dpr ) / dpr;
		let q = p - org;
		if ( q.x >= 0.0 && q.y >= 0.0 && q.x < wc && q.y < hc ) {
			let uv = ( v3.xy + q * dpr ) / asz;
			let ti = textureSampleLevel( tagInk, smpNearestClamp, uv, 0.0 );
			let ts = textureSampleLevel( tagShade, smpLinearClamp, uv, 0.0 );
			ink = ink * ( 1.0 - ti.a ) + ti.rgb * ti.a;
			sh = max( sh, ts.a );
		}
		o.ink = min( vec3f( 1.0 ), o.ink + ink );
		o.sh = 1.0 - ( 1.0 - o.sh ) * ( 1.0 - sh );
	}
	return o;
}
`,L4=(e,t)=>{let n=typeof OffscreenCanvas<`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`);return n.width=e,n.height=t,n},R4=class{constructor({width:e=1280,height:t=720,dpr:n=1}={}){this.width=e,this.height=t,this.dpr=n,this.count=0,this.holo=!1,this.items=[],this.atlasInk=new N({label:`tag atlas ink`,width:A4,height:A4,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`]}),this.atlasShade=new N({label:`tag atlas shade`,width:A4,height:A4,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`]}),this.atlasInk.getGPU(),this.atlasShade.getGPU(),this.buffer=new Cr({label:`tag layer`,count:82,type:`vec4f`}),this.data=new Float32Array(328),this.entries=new Map,this.rows=[],this.tick=0,this.m=L4(1,1).getContext(`2d`),this.sInk=L4(8,8),this.sRaw=L4(8,8),this.sShade=L4(8,8),this.stats={raster:0,evicted:0},typeof document<`u`&&document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener(`loadingdone`,()=>this.invalidate())}resize(e,t,n=this.dpr){n!==this.dpr&&this.invalidate(),this.width=e,this.height=t,this.dpr=n}invalidate(){this.entries.clear(),this.rows=[]}_measure(e){let t=this.m;t.font=N4(e.dim);let n=t.measureText(e.name||``).width,r=0;return e.sub&&(t.font=P4,r=t.measureText(e.sub).width),Math.max(n,r)}_place(e,t){let n=Math.ceil(55*this.dpr)+1,r=Math.floor(A4/n);if(e>A4||t>n)return null;for(let t=0;t<64;t++){for(let t=0;t<r;t++){let r=this.rows[t]||(this.rows[t]=[]),i=0;for(let t of r){if(t.x-i>=e)break;i=t.x+t.w}if(i+e<=A4)return{x:i,y:t*n,r:t}}let t=null;for(let e of this.entries.values())e.used<this.tick&&(!t||e.used<t.used)&&(t=e);if(!t)return null;this._evict(t)}return null}_evict(e){this.entries.delete(e.key);let t=this.rows[e.row];t.splice(t.indexOf(e),1),this.stats.evicted++}_entry(e,t,n){let r=`${e.name}|${e.sub||``}|${+!!e.dim}|${+!!n}|${this.dpr}`,i=this.entries.get(r);if(i)return i.used=this.tick,i;let a=this.dpr,s=Math.ceil(t)+24,c=Math.ceil(s*a),l=Math.ceil(55*a),u=this._place(c,l);if(!u)return null;for(let e of[this.sInk,this.sRaw,this.sShade])(e.width<c||e.height<l)&&(e.width=Math.max(e.width,c),e.height=Math.max(e.height,l));let d=this.sInk.getContext(`2d`),f=this.sRaw.getContext(`2d`),p=this.sShade.getContext(`2d`);for(let e of[d,f,p])e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.sInk.width,this.sInk.height),e.setTransform(a,0,0,a,0,0),e.textBaseline=`middle`,e.textAlign=n?`right`:`left`,e.lineJoin=`round`;let m=n?j4+t:j4,h=[[e.name||``,N4(e.dim),e.dim?F4(E4,.62):F4(T4,1),e.dim?.62:1,20]];e.sub&&h.push([e.sub,P4,e.dim?F4(E4,.38):F4(E4,.75),e.dim?.38:.75,35.5]);for(let[e,t,n,r,i]of h)d.font=t,d.fillStyle=n,d.fillText(e,m,i),f.font=t,f.strokeStyle=f.fillStyle=`rgba(0,0,0,${Math.min(1,r*2.2).toFixed(3)})`,f.lineWidth=6,f.strokeText(e,m,i),f.fillText(e,m,i);p.save(),p.setTransform(1,0,0,1,0,0),`filter`in p&&(p.filter=`blur(${5*a}px)`),p.drawImage(this.sRaw,0,0),p.restore();let g=o.queue;g.copyExternalImageToTexture({source:this.sInk},{texture:this.atlasInk.getGPU(),origin:{x:u.x,y:u.y}},[c,l]),g.copyExternalImageToTexture({source:this.sShade},{texture:this.atlasShade.getGPU(),origin:{x:u.x,y:u.y}},[c,l]),i={key:r,x:u.x,y:u.y,w:c,h:l,row:u.r,used:this.tick},this.entries.set(r,i);let _=this.rows[u.r];return _.push(i),_.sort((e,t)=>e.x-t.x),this.stats.raster++,i}update(e){this.tick++;let t=this.data,n=this.items;n.length=0;let r=0,i=Math.SQRT1_2,a=this.width<640?14:32;for(let o of e){if(r>=D4)break;let e=Math.min(40,Math.max(5,o.r||9)),s=!!o.selected,c=!!o.dim,l=s?26:20,u=s?32:26,d=this._measure(o),f=t=>t>0?Math.max(0,o.x+e*i+l+u+6+d-(this.width-a)):Math.max(0,a-(o.x-e*i-l-u-6-d)),p=o.dir||(f(1)>0&&f(-1)<f(1)?-1:1),m=o.x+p*e*i,h=o.y-e*i,g=m+p*l,_=h-l+(o.dy||0),v=g+p*u,y=_,b=y-16,x=v+p*6,S=this._entry(o,d,p<0),C=(k4+r*O4)*4;t[C]=o.x,t[C+1]=o.y,t[C+2]=e,t[C+3]=!!s|(c?2:0)|(p<0?4:0),t[C+4]=m,t[C+5]=h,t[C+6]=g,t[C+7]=_,t[C+8]=v,t[C+9]=y,t[C+10]=x,t[C+11]=b,S?(t[C+12]=S.x,t[C+13]=S.y,t[C+14]=S.w,t[C+15]=S.h):(t[C+12]=0,t[C+13]=0,t[C+14]=0,t[C+15]=0);let w=d+24,T=p>0?x-j4:x+j4-w;t[C+16]=Math.min(o.x-e-12,m,g,v,T)-24,t[C+17]=Math.min(o.y-e-12,h,_,b-j4)-24,t[C+18]=Math.max(o.x+e+12,m,g,v,T+w)+24,t[C+19]=Math.max(o.y+e+12,h,_,b+M4+j4)+24,n.push({index:o.index,name:o.name,x:o.x,y:o.y}),r++}this.count=r,t[0]=r,t[1]=this.width,t[2]=this.height,t[3]=this.dpr,t[4]=A4,t[5]=A4,t[6]=+!!this.holo,(r||this._wasOn)&&this.buffer.write(t),this._wasOn=r>0}},z4=[246,243,236],B4=[255,74,61],V4=[224,160,64],H4=(e,t)=>({css:`rgba(${e[0]},${e[1]},${e[2]},${t})`,a:t}),U4=e=>`400 ${10.5*e}px 'Michroma', sans-serif`,W4=e=>`300 ${15*e}px 'Martian Mono', monospace`,G4=e=>`300 ${30*e}px 'Martian Mono', monospace`,K4=e=>`400 ${16*e}px 'Barlow', sans-serif`,q4=125,J4=800,Y4=[],X4=24,Z4=class{constructor(e){this.ops=[],this.m=e}line(e,t,n=1,r=null){this.ops.push({k:`line`,pts:e,col:t,lw:n,dash:r})}poly(e,t){this.ops.push({k:`poly`,pts:e,col:t})}circle(e,t,n,r,i=1,a=null){this.ops.push({k:`circle`,x:e,y:t,r:n,col:r,lw:i,fill:a})}width(e){let t=0;for(let n of e)this.m.font=n.font,this.m.letterSpacing=(n.ls||0)+`px`,t+=this.m.measureText(n.s).width;return t}text(e,t,n,r=`left`){let i=0;for(let t of e)this.m.font=t.font,this.m.letterSpacing=(t.ls||0)+`px`,t.w=this.m.measureText(t.s).width,i+=t.w;let a=r===`right`?t-i:r===`center`?t-i/2:t;for(let t of e)t.x=a,a+=t.w;this.ops.push({k:`text`,runs:e,y:n})}},Q4=I4+`
fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	let hdr = textureSampleLevel( hudIn, smpLinearClamp, uv, 0.0 );
	let sh = textureSampleLevel( hudShade, smpLinearClamp, uv, 0.0 ).a;
	let px = vec2f( 0.6, 0.0 ) / vec2f( textureDimensions( hudLight ) );
	let lc = textureSampleLevel( hudLight, smpLinearClamp, uv, 0.0 );
	let lr = textureSampleLevel( hudLight, smpLinearClamp, uv - px, 0.0 );
	let lb = textureSampleLevel( hudLight, smpLinearClamp, uv + px, 0.0 );
	let gain = clamp( 1.0 / max( hudExp[ 0 ], 1e-4 ), 1.0, 12.0 );
	var boost = 1.0;
	if ( lc.r > 0.9 && lc.g < 0.4 ) { boost = hud.redBoost; }
	var add = vec3f( lr.r * lr.a, lc.g * lc.a, lb.b * lb.a ) * hud.k * boost * gain;
	var shade = sh;
	if ( tagData[ 0 ].x > 0.5 ) {
		let tg = tagEval( uv * tagData[ 0 ].yz );
		add += tg.ink * hud.k * gain;
		shade = 1.0 - ( 1.0 - shade ) * ( 1.0 - tg.sh );
	}
	return vec4f( hdr.rgb * ( 1.0 - shade * hud.shadeAmt ) + add, hdr.a );
}
`,$4=class{constructor({width:e=1280,height:t=720,dpr:n=1,exposure:r=null}={}){this.width=e,this.height=t,this.dpr=n,this.hidden=!1,this._sig=null,this._lastDraw=0,this._lastShade=0,this._lastShipKey=null,this._shadeKeyLast=null,this._shadePending=!1,this._ops=null,this._lt=[],this._ltN=0,this._lc=null,this._drawn=!1,this.reduced=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;let i=()=>typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):document.createElement(`canvas`);this.light=i(),this.shadeRaw=i(),this.shade=i(),this.lctx=this.light.getContext(`2d`),this.rctx=this.shadeRaw.getContext(`2d`),this.sctx=this.shade.getContext(`2d`),this.sctx.filter=`blur(1px)`,this.hasFilter=this.sctx.filter===`blur(1px)`,this.sctx.filter=`none`,this.rec=new Z4(this.lctx),this.tagLayer=new R4({width:e,height:t,dpr:n}),this.exposure=r||new Cr({label:`hud exposure`,count:1,type:`f32`,data:new Float32Array([1])});let a=Math.max(1,Math.round(e*n)),o=Math.max(1,Math.round(t*n)),s=[`sample`,`copyDst`,`render`];this.lightTex=new N({label:`hud light`,width:a,height:o,format:`rgba8unorm`,usage:s}),this.shadeTex=new N({label:`hud shade`,width:a,height:o,format:`rgba8unorm`,usage:s}),this.target=new xr(a,o,{colors:[`rgba16float`],label:`hud composite`}),this.lightTex.getGPU(),this.shadeTex.getGPU(),this.target.texture.getGPU(),this.uniforms=new ot(`HudParams`,{k:[`f32`,1.6],shadeAmt:[`f32`,.85],redBoost:[`f32`,1.5],pad:[`f32`,0]},{label:`hud`}),this.params=this.uniforms.fields,this._in={isTexture:!0,label:`hud input`,defaultViewDimension:`2d`,sampleType:`float`,sampleCount:1,isDepth:!1,format:`rgba16float`,version:0,_v:null,getGPU(){return this._v},view(){return this._v},wgslType(){return`texture_2d<f32>`}},this.pass=new Gi({label:`hud composite`,colorFormats:[`rgba16float`],bindings:{hud:{uniform:this.uniforms},hudIn:{texture:this._in},hudLight:{texture:()=>this.lightTex},hudShade:{texture:()=>this.shadeTex},hudExp:{storage:this.exposure,access:`read`},tagData:{storage:this.tagLayer.buffer,access:`read`},tagInk:{texture:()=>this.tagLayer.atlasInk},tagShade:{texture:()=>this.tagLayer.atlasShade}},code:Q4}),this._setCanvasSize(a,o),this.fontsReady=document.fonts&&document.fonts.load?Promise.all([`600 13px 'Barlow'`,`400 13px 'Barlow'`,`300 15px 'Martian Mono'`,`400 11px 'Martian Mono'`,`400 10px 'Michroma'`].map(e=>document.fonts.load(e))).then(()=>{this._sig=null}).catch(()=>{}):Promise.resolve()}_setCanvasSize(e,t){for(let n of[this.light,this.shadeRaw,this.shade])n.width=e,n.height=t}resize(e,t,n=this.dpr){this.width=e,this.height=t,this.dpr=n;let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this._setCanvasSize(r,i),this.tagLayer.resize(e,t,n),this.lightTex.resize(r,i),this.shadeTex.resize(r,i),this.target.setSize(r,i),this._sig=null}draw(e){let t=!!(e.hidden||this.hidden),n=e.mode===`ship`&&e.ship;this.tagLayer.update(t||n||e.mode===`explore`?e.tags||[]:Y4),e={...e,tags:Y4};let r=typeof performance<`u`?performance.now():0,i=!!(n&&e.ship.cockpit),a=t?`hidden`:i?`cockpit`:n?`ship`:e.mode;this.params.shadeAmt.value=i?0:.85;let o=null,s=!!e.exact;if(this._sig===a){let i=!1;if(t){let t=this._tagDelta(e.tags||[],null);i=s||t>=X4||t!==0&&r-this._lastDraw>=q4}else if(s)i=!0,n&&(o=this._shipKey(e.ship,r/1e3));else if(n){let t=this._tagDelta(e.tags||[],null),n=t>=X4||t!==0&&r-this._lastDraw>=q4;r-this._lastDraw>=q4?(o=this._shipKey(e.ship,r/1e3),i=n||o!==this._lastShipKey):i=n}else if(e.mode===`explore`){let t=this._tagDelta(e.tags||[],e.chevron);i=t>=X4||t!==0&&r-this._lastDraw>=q4}if(!i){this._flushShade(r);return}}else this._shadeKeyLast=null,n&&(o=this._shipKey(e.ship,r/1e3));this._sig=a,this._lastDraw=r,n&&o===null&&(o=this._shipKey(e.ship,r/1e3)),this._lastShipKey=o;let c=r/1e3,l=this.rec;if(l.ops=[],t?(this._tags(l,e.tags||[]),this._tagSnapshot(e.tags||[],null)):e.mode===`explore`?(this._tags(l,e.tags||[]),e.chevron&&this._chevron(l,e.chevron),this._tagSnapshot(e.tags||[],e.chevron)):n&&(this._tags(l,e.tags||[]),this._tagSnapshot(e.tags||[],null),this._ship(l,e.ship,c)),!l.ops.length&&!this._drawn)return;this._ops=l.ops,this._renderLight(l.ops),this._drawn=l.ops.length>0,this._drawnHidden=t,this.empty=!this._drawn;let u=this._shadeDue(r,s);u&&this._renderShade(l.ops),this._upload(!0,u)}_shadeDue(e,t){let n=this._shadeKeyOf(this._ops||[]);return n===this._shadeKeyLast?(this._shadePending=!1,!1):!t&&this._shadeKeyLast!==null&&e-this._lastShade<J4?(this._shadePending=!0,!1):(this._shadeKeyLast=n,this._shadePending=!1,this._lastShade=e,!0)}_flushShade(e){!this._shadePending||e-this._lastShade<J4||!this._ops||this._shadeDue(e,!1)&&(this._renderShade(this._ops),this._upload(!1,!0))}_shadeKeyOf(e){let t=``;for(let n of e){if(n.k===`text`){t+=`t`+Math.round(n.y/4);for(let e of n.runs)t+=`,`+Math.round(e.x/8)+`:`+Math.round(e.w/8)}else if(n.k===`circle`)t+=`c`+Math.round(n.x/4)+`,`+Math.round(n.y/4)+`,`+Math.round(n.r);else{t+=n.k[0];for(let e of n.pts)t+=Math.round(e[0]/4)+`,`+Math.round(e[1]/4)+` `}t+=`;`}return t}_shipKey(e,t){let n=e.fpm,r=e.warn===`photon`&&!this.reduced?Math.round(t*8):0;return e.cockpit?`c|`+(e.forecast||``)+`|`+(e.course?e.course.name+Math.round((e.course.bearingDeg||0)*4):``):[(e.speedC||0).toFixed(3),(e.radiusM||0).toFixed(2),e.rIsco.toFixed(2),e.rPhoton.toFixed(2),e.rHorizon.toFixed(2),Math.round((e.thrust||0)*100),x4(e.shipClock),x4(e.outsideClock),e.nearest?e.nearest.name+e.nearest.dist.toFixed(1):``,Math.round((e.bearingDeg||0)*4),e.tide?e.tide.tau.toFixed(1)+e.tide.stretchNose.toFixed(1)+Math.round(e.tide.noseAheadM)+e.tide.toSingularityS.toFixed(1):``,e.course?e.course.name+Math.round((e.course.bearingDeg||0)*4):``,n?Math.round(n.x)+`,`+Math.round(n.y):``,e.warn,r,e.forecast||``].join(`|`)}_tagDelta(e,t){let n=this._lt;if(e.length!==this._ltN||!!t!=!!this._lc)return-1;let r=0;for(let t=0;t<e.length;t++){let i=e[t],a=n[t];if(i.name!==a.name||i.sub!==a.sub||!!i.selected!==a.selected||!!i.dim!==a.dim||(i.dir||0)!==a.dir||(i.dy||0)!==a.dy)return-1;let o=Math.abs(Math.round(i.x)-a.x),s=Math.abs(Math.round(i.y)-a.y);o>r&&(r=o),s>r&&(r=s),Math.round(Math.min(40,Math.max(5,i.r||9)))!==a.r&&(r=Math.max(r,1))}if(t){let e=this._lc;if(t.name!==e.name||t.side!==e.side)return-1;let n=Math.abs(Math.round(t.x)-e.x),i=Math.abs(Math.round(t.y)-e.y);r=Math.max(r,n,i,+(Math.abs(Math.round(t.ax*20)-e.ax)+Math.abs(Math.round(t.ay*20)-e.ay)>0))}return r}_tagSnapshot(e,t){let n=this._lt;this._ltN=e.length;for(let t=0;t<e.length;t++){let r=e[t],i=n[t]||(n[t]={});i.name=r.name,i.sub=r.sub,i.selected=!!r.selected,i.dim=!!r.dim,i.dir=r.dir||0,i.dy=r.dy||0,i.r=Math.round(Math.min(40,Math.max(5,r.r||9))),i.x=Math.round(r.x),i.y=Math.round(r.y)}if(t){let e=this._lc||={};e.name=t.name,e.side=t.side,e.x=Math.round(t.x),e.y=Math.round(t.y),e.ax=Math.round(t.ax*20),e.ay=Math.round(t.ay*20)}else this._lc=null}_renderLight(e){let{dpr:t}=this,n=this.lctx,r=this.light.width,i=this.light.height;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,r,i),n.setTransform(t,0,0,t,0,0),n.lineJoin=`round`,n.lineCap=`butt`;for(let t of e)this._op(n,t,!1)}_renderShade(e){let{dpr:t}=this,n=this.rctx,r=this.sctx,i=this.light.width,a=this.light.height;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i,a),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,a),n.setTransform(t,0,0,t,0,0),n.lineJoin=`round`,n.lineCap=`butt`;for(let t of e)this._op(n,t,!0);r.save(),this.hasFilter&&(r.filter=`blur(${5*t}px)`),r.drawImage(this.shadeRaw,0,0),r.restore()}_op(e,t,n){let r=e=>n?`rgba(0,0,0,${Math.min(1,e.a*2.2).toFixed(3)})`:e.css,i=n?5:0;if(t.k===`line`||t.k===`poly`){if(e.beginPath(),t.pts.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),t.k===`poly`){e.closePath(),e.fillStyle=r(t.col),e.fill(),n&&(e.strokeStyle=r(t.col),e.lineWidth=4,e.stroke());return}e.setLineDash(t.dash||[]),e.strokeStyle=r(t.col),e.lineWidth=t.lw+i,e.stroke(),e.setLineDash([])}else if(t.k===`circle`)e.beginPath(),e.arc(t.x,t.y,t.r,0,Math.PI*2),t.fill&&(e.fillStyle=n?r(t.col):t.fill.css,e.fill()),e.strokeStyle=r(t.col),e.lineWidth=t.lw+i,e.stroke();else{e.textBaseline=`middle`,e.textAlign=`left`;for(let i of t.runs)e.font=i.font,e.letterSpacing=(i.ls||0)+`px`,n?(e.strokeStyle=r(i.col),e.lineWidth=6,e.lineJoin=`round`,e.strokeText(i.s,i.x,t.y),e.fillStyle=r(i.col)):e.fillStyle=i.col.css,e.fillText(i.s,i.x,t.y);e.letterSpacing=`0px`}}_upload(e,t){let n=this.light.width,r=this.light.height;e&&o.queue.copyExternalImageToTexture({source:this.light},{texture:this.lightTex.getGPU()},[n,r]),t&&o.queue.copyExternalImageToTexture({source:this.shade},{texture:this.shadeTex.getGPU()},[n,r])}_tags(e,t){for(let n of t){let t=Math.min(40,Math.max(5,n.r||9)),r=!!n.selected,i=!!n.dim,a=r?.95:i?.45:.6,o=r?.7:i?.3:.4;if(e.circle(n.x,n.y,t,H4(z4,a),1),r){let r=H4(z4,.95);e.line([[n.x,n.y-t-4],[n.x,n.y-t-12]],r),e.line([[n.x,n.y+t+4],[n.x,n.y+t+12]],r),e.line([[n.x-t-4,n.y],[n.x-t-12,n.y]],r),e.line([[n.x+t+4,n.y],[n.x+t+12,n.y]],r)}let s=r?26:20,c=r?32:26,l=Math.SQRT1_2,u=[{s:n.name,font:`${i?400:600} 13px 'Barlow', sans-serif`,col:i?H4([242,241,238],.62):H4(z4,1)}],d=n.sub?[{s:n.sub,font:`400 11px 'Martian Mono', monospace`,col:i?H4([242,241,238],.38):H4([242,241,238],.75)}]:null,f=Math.max(e.width(u),d?e.width(d):0),p=this.width<640?14:32,m=e=>e>0?Math.max(0,n.x+t*l+s+c+6+f-(this.width-p)):Math.max(0,p-(n.x-t*l-s-c-6-f)),h=n.dir||(m(1)>0&&m(-1)<m(1)?-1:1),g=[n.x+h*t*l,n.y-t*l],_=[g[0]+h*s,g[1]-s+(n.dy||0)],v=[_[0]+h*c,_[1]];e.line([g,_,v],H4(z4,o),1);let y=v[1]-16,b=v[0]+h*6,x=h>0?`left`:`right`;e.text(u,b,y+8,x),d&&e.text(d,b,y+23.5,x)}}_chevron(e,t){let n=H4(z4,.95),r=-t.ay,i=t.ax,a=[t.x+t.ax*7,t.y+t.ay*7],o=[t.x-t.ax*6+r*8,t.y-t.ay*6+i*8],s=[t.x-t.ax*6-r*8,t.y-t.ay*6-i*8];e.line([o,a,s],n,1.5);let c=[{s:t.name,font:`600 13px 'Barlow', sans-serif`,col:H4(z4,1)}];t.side===`left`?e.text(c,t.x+18,t.y,`left`):t.side===`right`?e.text(c,t.x-18,t.y,`right`):e.text(c,t.x,t.y+(t.side===`top`?22:-22),`center`)}_ship(e,t,n){let r=this.width,i=this.height,a=Math.min(1.25,Math.max(.62,Math.min(r/1440,i/900))),o=r/2,s=i/2,c=Math.min(420*a,o-90),l=o-c,u=o+c,d=e=>H4(z4,e),f=t.warn===`photon`||t.warn===`horizon`||t.warn===`star`,p=H4(B4,1),m=(t,n,r,i=`left`)=>e.text([{s:t,font:U4(a),col:d(.55),ls:.63*a}],n,r,i),h=(t,n,r,i=`left`,o=d(.92))=>e.text([{s:t,font:W4(a),col:o}],n,r,i),g=(t,n,r,i,o,s)=>e.text([{s:t,font:G4(a),col:s},{s:n,font:K4(a),col:f&&s===p?p:d(.6)}],r,i,o);if(t.cockpit){let n=d(.7);if(e.line([[o-5*a,s],[o-12*a,s]],n),e.line([[o+5*a,s],[o+12*a,s]],n),e.line([[o,s-5*a],[o,s-12*a]],n),e.line([[o,s+5*a],[o,s+12*a]],n),t.forecast&&this._forecast(e,t.forecast,o,s-90*a,a),t.course){let n=((t.course.bearingDeg||0)%360+540)%360-180,r=Math.abs(n)>63,i=s-150*a,c=o+Math.max(-63,Math.min(63,n))*3.17*a,l=5*a;e.line([[o-200*a,i+l+6*a],[o+200*a,i+l+6*a]],d(.25)),e.poly([[o,i+l+12*a],[o-4*a,i+l+19*a],[o+4*a,i+l+19*a]],d(.8)),e.line([[c,i-l],[c+l,i],[c,i+l],[c-l,i],[c,i-l]],d(.95),1.5);let u=`course ${t.course.name}${r?n<0?`  <`:`  >`:``}`;c>o+140*a?h(u,c-12*a,i,`right`):h(u,c+12*a,i)}return}e.line([[o-8*a,s],[o-18*a,s]],d(.6)),e.line([[o+8*a,s],[o+18*a,s]],d(.6)),e.line([[o,s-8*a],[o,s-18*a]],d(.6));let _=t.fpm||{x:o,y:s};e.circle(_.x,_.y,7*a,d(.9),1),e.line([[_.x-7*a,_.y],[_.x-23*a,_.y]],d(.9)),e.line([[_.x+7*a,_.y],[_.x+23*a,_.y]],d(.9)),e.line([[_.x,_.y-7*a],[_.x,_.y-15*a]],d(.9));for(let[t,n]of[[-70,null],[70,[6,5]]])e.line([[o-120*a,s+t*a],[o-50*a,s+t*a]],d(.45),1,n),e.line([[o+50*a,s+t*a],[o+120*a,s+t*a]],d(.45),1,n);let v=s-358*a;e.line([[o-200*a,v],[o+200*a,v]],d(.35));for(let t=0;t<10;t++){let n=o+(-180+t*40)*a;e.line([[n,v],[n,v+(t%2?5:8)*a]],d(.7))}e.poly([[o,v+12*a],[o-5*a,v+20*a],[o+5*a,v+20*a]],d(.9)),m(`Heading`,o,v+33*a,`center`);let y=((t.bearingDeg||0)%360+540)%360-180,b=o+Math.max(-63,Math.min(63,y))*3.17*a;e.circle(b,v-12*a,5*a,d(.9),1,H4([0,0,0],1));let x=String(Math.round(((t.bearingDeg||0)%360+360)%360)%360).padStart(3,`0`);if(b>o+140*a?h(`hole ${x}°`,b-12*a,v-12*a,`right`):h(`hole ${x}°`,b+12*a,v-12*a),t.course){let n=((t.course.bearingDeg||0)%360+540)%360-180,r=Math.abs(n)>63,i=o+Math.max(-63,Math.min(63,n))*3.17*a,s=v-34*a,c=5*a;e.line([[i,s-c],[i+c,s],[i,s+c],[i-c,s],[i,s-c]],d(.95),1.5);let l=`course ${t.course.name}${r?n<0?`  <`:`  >`:``}`;i>o+140*a?h(l,i-12*a,s,`right`):h(l,i+12*a,s)}if(t.tide){let e=t.tide,n=v+66*a,r=24*a;[[`Tau`,`${e.tau.toFixed(2)} s`],[`Stretch`,`x ${e.stretchNose<100?e.stretchNose.toFixed(2):e.stretchNose.toFixed(0)}`],[`Nose ahead`,(e=>e>=1e3?(e/1e3).toFixed(2)+` km`:e.toFixed(+(e<100))+` m`)(e.noseAheadM)],[`Tide`,`${(e=>Number.isFinite(e)?Math.abs(e)>=100?e.toFixed(0):Math.abs(e)>=1?e.toFixed(2):Math.abs(e)>=.001||e===0?e.toFixed(3):e.toExponential(1):`--`)(e.tideGPerM)} g/m`],[`Singularity`,`${e.toSingularityS.toFixed(1)} s`]].forEach(([e,t],i)=>{m(e,o-12*a,n+i*r,`right`),h(t,o+12*a,n+i*r,`left`,i===4?p:d(.92))})}let S=t.speedC||0,C=2e3*a;e.line([[l,s-220*a],[l,s+220*a]],d(.35)),m(`Velocity`,l,s-245*a);let w=Math.ceil(Math.max(0,S-210*a/C)/.025-1e-9);for(let t=w;t*.025<=S+210*a/C;t++){let n=t*.025,r=s-(n-S)*C;if(Math.abs(r-s)<6*a||Math.abs(r-s)>210*a)continue;let i=t%2==0;e.line([[l,r],[l+(i?10:6)*a,r]],d(.7)),i&&Math.abs(r-s)>28*a&&h(n.toFixed(2),l+20*a,r,`left`,d(.5))}e.poly([[l+14*a,s],[l+24*a,s-8*a],[l+24*a,s+8*a]],d(.9)),g(S.toFixed(3),` c`,l+36*a,s,`left`,d(.92));let T=Math.max(.001,t.radiusM||1),ee=110*a,te=f?p:d(.9);e.line([[u,s-220*a],[u,s+220*a]],d(.35)),m(`Radius`,u,s-245*a,`right`);for(let t=-4;t<30;t++){let n=s+ee*Math.log(T/1.5**t);Math.abs(n-s)<8*a||Math.abs(n-s)>210*a||e.line([[u,n],[u-(t%2?6:10)*a,n]],d(.7))}e.poly([[u-14*a,s],[u-24*a,s-8*a],[u-24*a,s+8*a]],te),g(T.toFixed(2),` M`,u-30*a,s,`right`,f?p:d(.92));let E=t.rSurface||0,ne=E>0?[[`two star radii`,2*E,d(.6),d(.9),1],[`corona`,1.35*E,H4(B4,.8),H4(B4,.75),1.5],[`stellar surface`,E,p,p,2]]:[[`innermost stable orbit`,t.rIsco,d(.6),d(.9),1],[`photon orbit`,t.rPhoton,H4(B4,.8),H4(B4,.75),1.5],[`event horizon`,t.rHorizon,p,p,2]],D=ne.map(e=>s+ee*Math.log(T/e[1])),re=32*a;D[0]=Math.max(D[0],s+100*a),D[1]=Math.max(D[1],D[0]+re),D[2]=Math.max(D[2],D[1]+re);let ie=s+210*a;D[2]>ie&&(D[2]=ie,D[1]=Math.min(D[1],ie-re),D[0]=Math.min(D[0],D[1]-re)),ne.forEach((t,n)=>{h(`${t[0]} ${t[1].toFixed(2)}`,u-20*a,D[n],`right`,t[2]);let r=(n===2?12:8)*a;e.line([[u-r,D[n]],[u+r,D[n]]],t[3],t[4])});let ae=s+292*a,O=Math.max(0,Math.min(1,t.thrust||0)),oe=r<640?ae-64*a:ae;m(`Thrust`,l,oe-16*a+7);let se=oe-16*a+24;e.line([[l,se],[l+180*a,se]],d(.3)),O>0&&e.line([[l,se],[l+180*a*O,se]],d(.92),3),h(`${Math.round(O*100)}%`,l,se+19*a),m(`Ship clock`,o-160*a,ae+7),h(x4(t.shipClock),o-160*a,ae+30*a);let ce=t.nearest?`${t.nearest.name} ${t.nearest.dist.toFixed(1)} M`:`none`,le=x4(t.outsideClock),ue=x4(t.shipClock),de=t=>e.width([{s:t,font:U4(a),ls:.63*a}]),fe=t=>e.width([{s:t,font:W4(a)}]),pe=Math.max(de(`Outside`),fe(le)),me=Math.max(de(`Nearest`),fe(ce)),he=r<640?14:32,ge=o+160*a,_e=u,ve=o-160*a+Math.max(de(`Ship clock`),fe(ue));if(ge-pe<ve+32&&(ge=ve+32+pe),_e=Math.max(_e,ge+32+me),_e>r-he){let e=_e-(r-he);_e-=e,ge=Math.max(ve+32+pe,ge-e)}m(`Outside`,ge,ae+7,`right`),h(le,ge,ae+30*a,`right`);let ye=ae;if(_e-me<ge+12&&(_e=r<640?Math.min(l+me,r-he-100-12):r-he,ye=ae+62*a),m(`Nearest`,_e,ye+7,`right`),h(ce,_e,ye+30*a,`right`),f){let r=s+230*a,i=t.warn===`photon`&&!this.reduced?.7+.3*Math.sin(2*Math.PI*2*n):1;e.text([{s:t.warn===`star`?`In the star's corona`:t.warn===`photon`?`Below the photon orbit`:`Past the event horizon`,font:`400 ${15*a}px 'Michroma', sans-serif`,col:H4(B4,i.toFixed(3)),ls:1.8*a}],o,r+10*a,`center`),t.warn===`star`&&e.text([{s:`Burn outward now. The surface is at ${(t.rSurface||0).toFixed(2)} M.`,font:`400 ${16*a}px 'Barlow', sans-serif`,col:H4(z4,.86)}],o,r+39*a,`center`),t.warn===`photon`&&e.text([{s:`Burn outward at full thrust now. Under ${t.rHorizon.toFixed(2)} M no thrust gets you out.`,font:`400 ${16*a}px 'Barlow', sans-serif`,col:H4(z4,(.86*i).toFixed(3))}],o,r+39*a,`center`)}t.forecast&&this._forecast(e,t.forecast,o,s+(f?230*a+74*a:230*a),a)}static shipAvoid(e,t){let n=Math.min(1.25,Math.max(.62,Math.min(e/1440,t/900))),r=e/2,i=t/2,a=Math.min(420*n,r-90),o=r-a,s=r+a;return[[o-8,i-255*n,o+190*n,i+225*n],[s-270*n,i-255*n,s+12,i+225*n],[r-210*n,i-380*n,r+210*n,i-300*n],[o-8,i+270*n,e-20,i+340*n]]}_forecast(e,t,n,r,i){let a=t===`free`?`Main engine can escape`:t===`afterburner`?`Escape needs afterburner (Shift)`:`Past the point of no return`,o=t===`none`?B4:t===`afterburner`?V4:z4;e.text([{s:a,font:`400 ${15*i}px 'Michroma', sans-serif`,col:H4(o,t===`free`?.8:1),ls:1.8*i}],n,r+10*i,`center`)}composite(e,t){return!(this.tagLayer.count>0)&&(!this._drawn||this.hidden&&!this._drawnHidden)?t:(this._in._v!==t&&(this._in._v=t,this._in.version++),this.pass.render({colorViews:[this.target.texture],encoder:e}),this.target.texture.view())}},e3=128,t3=new Float64Array(e3),n3=new Float64Array(e3);for(let e=0;e<e3;e++)t3[e]=Math.cos(e/e3*Math.PI*2),n3[e]=Math.sin(e/e3*Math.PI*2);var r3=24,i3=5.4,a3=15,o3=.25,s3=1.1,c3=3,l3=-.02,u3=6,d3=16,f3=.8,p3=.35,m3=1.5,h3=3,g3=[1,.6,.3],_3=.15,v3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},y3=8,b3=60,x3=e=>`rgba(120,232,255,${e})`,S3=e=>`rgba(0,12,18,${e})`,C3=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),w3=e=>typeof e==`string`&&(/^https?:\/\//i.test(e)||/^#[\w-]*$/.test(e))?e:null,T3=e=>typeof e==`string`&&/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/i.test(e.trim())?e.trim():null,E3=1,D3=.1,O3=2.4,k3=new m,A3=new m,j3=new d,M3=new E(0,0,0,`YXZ`),N3=``,P3=null;function F3(e,t,n,r,i,a=[]){t||(i=Xo(n/r).fov);let o=r/2/Math.tan(i*L/2);t?j3.copy(t.headQuat).invert():j3.setFromEuler(M3.set(Xo(n/r).pitch,0,0)).invert();let s=t?t.eye:pc;a.length=0;for(let t of e){if(k3.copy(t).sub(s).applyQuaternion(j3),k3.z>-.05)return null;a.push(n/2+k3.x/-k3.z*o,r/2-k3.y/-k3.z*o)}return a}function I3(e,t,n,r=E3){let i=r+`:`+e.toFixed(3)+`:`+t+`x`+n;if(N3===i)return P3;let a=Gc().find(e=>e.index===r);if(!a)return null;let[o,s,,c]=a.pts,l=s.clone().sub(o).normalize(),u=a.normal.clone().normalize(),d=new m().crossVectors(u,l);d.dot(c.clone().sub(o))<0&&d.negate();let f=new m;for(let e of a.pts)f.add(e);f.multiplyScalar(.25);let p=F3(a.pts,null,t,n,0),h=Xo(t/n);if(p){let e=Math.tan(h.fov*L/2),r=(p[0]+p[2]+p[4]+p[6])/4,i=(p[1]+p[3]+p[5]+p[7])/4;A3.set((r/t*2-1)*e*t/n,(1-i/n*2)*e,-1).applyQuaternion(j3.setFromEuler(M3.set(h.pitch,0,0)));let a=k3.copy(f).sub(pc).dot(u)/A3.dot(u);a>0&&f.copy(A3).multiplyScalar(a).add(pc)}let g=a.pts.map(e=>[e.clone().sub(f).dot(l),e.clone().sub(f).dot(d)]),_=0;for(let e=0;e<4;e++){let t=g[e],n=g[(e+1)%4];_+=t[0]*n[1]-n[0]*t[1]}let v=(e,t)=>g.every((n,r)=>{let i=g[(r+1)%4],a=i[0]-n[0],o=i[1]-n[1];return Math.sign(_)*(a*(t-n[1])-o*(e-n[0]))/Math.hypot(a,o)>=D3}),y=0,b=O3/2;for(let t=0;t<24;t++){let t=(y+b)/2,n=t*e;v(-t,-n)&&v(t,-n)&&v(t,n)&&v(-t,n)?y=t:b=t}let x=(e,t)=>f.clone().addScaledVector(l,e).addScaledVector(d,t);return N3=i,P3=[x(-y,y*e),x(y,y*e),x(y,-y*e),x(-y,-y*e)],P3}function L3(e,t,n){let[r,i,a,o,s,c,l,u]=n,d=a-s,f=l-s,p=r-a+s-l,m=o-c,h=u-c,g=i-o+c-u,_=d*h-f*m||1e-9,v=(p*h-f*g)/_,y=(d*g-p*m)/_,b=a-r+v*a,x=l-r+y*l,S=o-i+v*o,C=u-i+y*u;return`matrix3d(`+[b/e,S/e,0,v/e,x/t,C/t,0,y/t,0,0,1,0,r,i,0,1].map(e=>+e.toFixed(7)).join(`,`)+`)`}var R3=class{constructor({root:e,onSelect:t=()=>{},onClose:n=()=>{},onNav:r=()=>{},onFly:i=null,onAuto:a=null,onJump:o=null}={}){this.cb={onSelect:t,onClose:n,onNav:r,onFly:i,onAuto:a,onJump:o},this._navKey=``,this.on=!0,this.visible=!1,this.info=null,this.reduced=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;let s=this.el=document.createElement(`div`);s.className=`holo`,s.hidden=!0,s.innerHTML=`<canvas class="holo-cv" aria-hidden="true"></canvas><div class="holo-pop" hidden></div><aside class="holo-card" hidden aria-live="polite"></aside>`,e.insertBefore(s,e.firstChild),this.cv=s.querySelector(`canvas`),this.ctx=this.cv.getContext(`2d`),this.pop=s.querySelector(`.holo-pop`),this.card=s.querySelector(`.holo-card`),this._popKey=``,this._popXY=[NaN,NaN],this._popIndex=-1,this._cw=0,this._ch=0,this._dpr=0,this._pts=[],this._scr=new Float64Array(384),this._bin=new Uint8Array(e3),this._nTr=[0,0,0],this._wt=new Float32Array(e3).fill(1),this._occ=new Uint8Array(e3),this._occl=[],this._occR=0,this._cardRect=null,this._glass=!1,this._quad=[],this._clipKey=``,this.ms=0,this._t=0,this.card.addEventListener(`click`,e=>this._cardClick(e)),this.pop.addEventListener(`click`,()=>{this._popIndex>=0&&this.cb.onSelect(this._popIndex,`popup`)}),window.addEventListener(`resize`,()=>{this._cardRect=null})}setOn(e){this.on=!!e,this.on||this._hide()}_hide(){this.visible&&(this.visible=!1,this.el.hidden=!0,this.hoverPopup(null))}open(e){this.info=e,this.card.innerHTML=this._cardHtml(e),this.card.hidden=!1,this.card.classList.remove(`in`),this.card.offsetWidth,this.card.classList.add(`in`),this.card.classList.toggle(`classified`,!!e.classified),this._cardRect=null,this._navKey=``,this._aim=null}close(){this.info=null,this.card.hidden=!0,this.card.innerHTML=``}_cardClick(e){let t=e.target.closest(`a, button`);if(!t)return;if(t.dataset.act===`close`){e.preventDefault(),this.cb.onClose();return}if(t.dataset.act===`auto`||t.dataset.act===`warp`){e.preventDefault(),this.cb.onAuto&&this.info&&this.cb.onAuto(this.info.name,t.dataset.act===`warp`);return}if(t.dataset.act===`jump`){e.preventDefault(),this.cb.onJump&&this.info&&this.cb.onJump(this.info.name);return}if(t.dataset.act===`fly`){e.preventDefault(),this.cb.onFly&&this.info&&this.cb.onFly(this.info.name);return}let n=t.getAttribute(`href`);n&&n[0]===`#`&&(e.preventDefault(),this.cb.onNav(n))}_cardHtml(e){let t=T3(e.color),n=(e,t)=>`<div class="hc-bars" aria-label="Redacted">${Array.from({length:e},(e,n)=>`<i style="width:${t[n%t.length]}%"></i>`).join(``)}</div>`,r=e.science?`<dl class="hc-sci">
<div><dt>Orbit</dt><dd>${e.science.r.toFixed(1)}<small>M</small></dd></div>
<div><dt>Speed</dt><dd>${e.science.v.toFixed(2)}<small>c</small></dd></div>
<div><dt>Clock</dt><dd>${e.science.clock.toFixed(3)}</dd></div></dl>`:``,i=e.dest&&e.dest.length?`<dl class="hc-sci hc-dest">${e.dest.map(e=>`<div><dt>${C3(e.label)}</dt><dd>${C3(e.value)}${e.unit?`<small>${C3(e.unit)}</small>`:``}</dd></div>`).join(``)}</dl>`:``,a;if(e.classified)a=`<div class="hc-stamp">Classified</div>${n(3,[96,88,62])}<div class="hc-chips">${n(1,[48])}</div>`;else{let t=(e.stack||[]).slice(0,8).map(e=>`<span>${C3(e)}</span>`).join(``),n=(e.branches||[]).slice(0,6),r=Math.max((e.branches||[]).length,Number.isFinite(e.branchCount)?e.branchCount:0)-n.length;a=`${e.desc?`<p class="hc-d">${C3(e.desc)}</p>`:`<p class="hc-d hc-none">No description.</p>`}
${t?`<div class="hc-chips">${t}</div>`:``}
${n.length?`<div class="hc-br"><span class="hc-lbl">Branches</span>${n.map(e=>`<span>${C3(e)}</span>`).join(``)}${r>0?`<span class="hc-more">+${r}</span>`:``}</div>`:``}`}let o=(e.links||[]).map(e=>{let t=w3(e&&e.href);return t?t[0]===`#`?`<a href="${C3(t)}" data-nav>${C3(e.label||`More`)}</a>`:`<a href="${C3(t)}" target="_blank" rel="noopener">${C3(e.label||`Open`)}${/[→↗›»]\s*$/.test(e.label||``)?``:`<span aria-hidden="true"> ↗</span>`}</a>`:``}).join(``),s=(e.fly?`<button type="button" data-act="fly">Fly to</button>`:``)+(e.jump?`<button type="button" data-act="jump">Jump now</button>`:``),c=e.nav?`<div class="hc-acts"><button type="button" class="hc-auto" data-act="auto"><span>Add to nav computer &amp; autopilot</span></button>${e.nav.warp?`<button type="button" class="hc-warp" data-act="warp"><span>Warp</span></button>`:``}<div class="hc-nst" hidden></div></div>`:``;return`<span class="hc-c tl"></span><span class="hc-c tr"></span><span class="hc-c bl"></span><span class="hc-c br"></span><div class="hc-scan"></div>
<header><span class="hc-k">${C3(e.kicker||`Planet`)}${e.status?` <b class="hc-st">${C3(e.status)}</b>`:``}</span><button type="button" class="hc-x" data-act="close" aria-label="Close">×</button></header>
<h3${t?` style="--acc:${t}"`:``}>${t?`<i class="hc-sw"></i>`:``}${C3(e.title||e.name)}</h3>
${e.sub?`<div class="hc-sub">${C3(e.sub)}</div>`:``}
${a}
${r}${i}
${c}
${o||s?`<div class="hc-links">${o}${s}</div>`:``}`}setNav(e){let t=e?`${e.on}|${e.text||``}|${e.hint||``}`:``;if(t===this._navKey||this.card.hidden)return;this._navKey=t;let n=this.card.querySelector(`.hc-auto`),r=this.card.querySelector(`.hc-warp`),i=this.card.querySelector(`.hc-nst`);if(!n)return;let a=e&&e.on;n.classList.toggle(`on`,a===`auto`),n.firstChild.textContent=a===`auto`?`Autopilot engaged · cancel`:`Add to nav computer & autopilot`,r&&(r.classList.toggle(`on`,a===`warp`),r.firstChild.textContent=a===`warp`?`Warp engaged · cancel`:`Warp`);let o=e&&(a?e.text:e.hint)||``;i.hidden=!o,i.textContent=o}clickAt(e,t){let n=this._hitAt(e,t);return n?(n.click(),!0):!1}aimAt(e,t){let n=e==null?null:this._hitAt(e,t);n!==this._aim&&(this._aim&&this._aim.classList.remove(`aim`),this._aim=n,n&&n.classList.add(`aim`))}_hitAt(e,t){if(this.card.hidden||!this.visible||typeof document.elementFromPoint!=`function`)return null;let n=document.elementFromPoint(e,t);return n&&this.card.contains(n)?n.closest(`a, button`):null}hoverPopup(e,t){if(!e){this.pop.hidden||(this.pop.hidden=!0,this._popKey=``,this._popIndex=-1);return}let n=e.name+`|`+e.sub+`|`+ +!!t;n!==this._popKey&&(this._popKey=n,this.pop.innerHTML=`<b>${C3(e.name)}</b><span>${C3(e.sub)}</span><em>${t?`Tap to open`:`Click to open`}</em>`,this.pop.classList.toggle(`touch`,!!t)),this._popIndex=e.index,this._popFree=!!e.free,this.pop.hidden=!1;let r=window.innerWidth,i=e.x+e.r+14,a=e.y-e.r-12,o=this.pop.offsetWidth||160,s=this.pop.offsetHeight||54;i+o>r-10&&(i=e.x-e.r-14-o),i=Math.max(8,i),a=Math.max(8,Math.min(window.innerHeight-s-8,a-s/2)),Math.abs(i-this._popXY[0])<.5&&Math.abs(a-this._popXY[1])<.5||(this._popXY[0]=i,this._popXY[1]=a,this.pop.style.transform=`translate(${i.toFixed(1)}px,${a.toFixed(1)}px)`)}ringAt(e,t){let n=-1,r=1/0;for(let i of this._rings||[]){let a=Math.max(14,Math.min(b3,i.r)+6),o=Math.hypot(e-i.x,t-i.y);o<=a&&o<r&&(r=o,n=i.index)}return n}frame(e){let t=performance.now();if(this._rings=e.show&&this.on?e.rings:null,!e.show||!this.on){this._hide(),this.ms=performance.now()-t;return}this.visible||(this.visible=!0,this.el.hidden=!1),this._glassFrame(e),this._t+=this.reduced?0:Math.min(e.dt||0,.1);let n=e.width,r=e.height,i=Math.min(window.devicePixelRatio||1,2),a=Math.round(n*i),o=Math.round(r*i);(a!==this._cw||o!==this._ch)&&(this.cv.width=this._cw=a,this.cv.height=this._ch=o,this._cardRect=null);let s=this.ctx;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,o),s.setTransform(i,0,0,i,0,0),s.lineCap=`round`,s.lineJoin=`round`;let c=e.avoid||[],l=e.clip;if(s.save(),l){s.beginPath();for(let e of l){s.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)s.lineTo(e[t],e[t+1]);s.closePath()}s.clip()}let u=this._glass&&!this.card.hidden&&this.card.style.visibility!==`hidden`?this._quad:null;if(c.length||u){s.beginPath(),s.rect(0,0,n,r);for(let e of c)s.rect(e[0],e[1],e[2]-e[0],e[3]-e[1]);if(u){s.moveTo(u[0],u[1]);for(let e=2;e<8;e+=2)s.lineTo(u[e],u[e+1]);s.closePath()}s.clip(`evenodd`)}this._orbits(s,e),this._ringsDraw(s,e),this._leader(s,e),s.restore(),this.ms=performance.now()-t}_glassFrame(e){let t=!!(e.glass&&e.clip);if(t!==this._glass&&(this._glass=t,this.el.classList.toggle(`glass`,t),t||(this.el.style.clipPath=``,this._clipKey=``,this.card.style.transform=``,this.card.style.visibility=``,this.card.style.width=``),this._cardRect=null),!t)return;let n=null;if(!this.card.hidden){let t=e.width,r=e.height,i=t<768,a=e.camera.fov,o=i?Math.min(300,t-24):this.pane===!1?Math.min(344,t/2-60):390;this.card.style.width!==o+`px`&&(this.card.style.width=o+`px`);let s=this.card.offsetHeight||300,c=I3(s/o,t,r),l=c&&F3(c,null,t,r,a,this._seat||=[]),u=l&&Math.min(l[0],l[6])>4&&Math.max(l[2],l[4])<t-4&&Math.min(l[1],l[3])>4&&Math.max(l[5],l[7])<r-4;if(this.pane=!!u,u)n=F3(c,e.glass,t,r,a,this._quad);else{let c=e.glass.glassBand?e.glass.glassBand(t,r,a):[0,0,t,r*.46],l=c[3]-c[1],u=c[3]-.04*l,d=Math.max(i?136:56,c[1]+.03*l),f=Math.min(1,Math.max(.6,(u-d)/s)),p=o*f,m=s*f,h=i?t-p-12:Math.min(t-p-24,t/2+Math.max(24,t*.03));n=e.glass.glassQuad(h,Math.max(d,u-m),p,m,t,r,a,this._quad)}n?(this.card.style.visibility=``,this.card.style.transform=L3(o,s,n),this._cardRect=[Math.min(n[0],n[6]),Math.min(n[1],n[3]),Math.max(n[2],n[4]),Math.max(n[5],n[7])]):(this.card.style.visibility=`hidden`,this._cardRect=[0,0,0,0])}let r=`path('`,i=e=>{r+=`M`+e[0].toFixed(0)+` `+e[1].toFixed(0);for(let t=2;t<e.length;t+=2)r+=`L`+e[t].toFixed(0)+` `+e[t+1].toFixed(0);r+=`Z`};for(let t of e.clip)i(t);if(n&&i(n),this._popFree&&!this.pop.hidden){let[e,t]=this._popXY,n=this.pop.offsetWidth,r=this.pop.offsetHeight;Number.isFinite(e)&&i([e,t,e+n,t,e+n,t+r,e,t+r])}r+=`')`,r!==this._clipKey&&(this._clipKey=r,this.el.style.clipPath=r)}_proj(e){let t=e.camera;t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert();let n=e.lens||[0,0];return{m:t.matrixWorldInverse.elements,fy:e.height/2/Math.tan(t.fov*Math.PI/360),cx:e.width/2*(1+n[0]),cy:e.height/2*(1-n[1]),cam:t.position,center:e.center||null}}_orbitPts(e,t,n){let r=this._pts[t]||(this._pts[t]=new Float64Array(384)),i=e.params.orbitRadius;if(n){let e=n.position;for(let t=0;t<e3;t++)r[t*3]=e.x+i*t3[t],r[t*3+1]=e.y+.25*i*n3[t],r[t*3+2]=e.z-i*n3[t]}else{let t=Math.sin(e.params.orbitTilt||0),n=Math.cos(e.params.orbitTilt||0);for(let e=0;e<e3;e++){let a=-i*n3[e];r[e*3]=i*t3[e],r[e*3+1]=-t*a,r[e*3+2]=n*a}}return r}_occluders(e,t){let n=this._occl,r=e.m,i=e.cam,a=this._occList||=[];a.length=0,this._occR=0;for(let n of t){if(!n||!n.position||!(n.radius>0)||n.kind!==`planet`&&n.kind!==`fork`&&n.kind!==`moon`)continue;let{x:t,y:o,z:s}=n.position,c=r[2]*t+r[6]*o+r[10]*s+r[14],l=n.radius*s3,u=Math.hypot(t-i.x,o-i.y,s-i.z);if(c>-l||l/-c*e.fy<c3)continue;let d=l/Math.sqrt(c*c-l*l);a.push([(r[0]*t+r[4]*o+r[8]*s+r[12])/-c,(r[1]*t+r[5]*o+r[9]*s+r[13])/-c,d,u]),d>this._occR&&(this._occR=d)}a.sort((e,t)=>e[0]-t[0]),n.length=0;for(let e of a)n.push(e[0],e[1],e[2],e[3])}_behindBody(e,t,n,r){let i=this._occl,a=i.length>>2;if(!a||n>=0)return!1;let o=e/-n,s=t/-n,c=this._occR,l=0,u=a;for(;l<u;){let e=l+u>>1;i[e*4]<o-c?l=e+1:u=e}for(let e=l*4;e<i.length&&i[e]<=o+c;e+=4){let t=o-i[e],n=s-i[e+1];if(r>i[e+3]&&t*t+n*n<i[e+2]*i[e+2])return!0}return!1}_project(e,t,n=null,r=0){let i=e.m,a=this._scr,o=e.cam,s=this._occ,c=this._wt,l=Math.hypot(o.x,o.y,o.z),u=e.center&&e.center.kind===`star`,d=u?e.center.radius*1.02:i3,f=u?0:a3;for(let e=0;e<e3;e++){let p=t[e*3],m=t[e*3+1],h=t[e*3+2],g=i[0]*p+i[4]*m+i[8]*h+i[12],_=i[1]*p+i[5]*m+i[9]*h+i[13],v=i[2]*p+i[6]*m+i[10]*h+i[14],y=p-o.x,b=m-o.y,x=h-o.z,S=Math.sqrt(y*y+b*b+x*x),C=2,w=-(y*o.x+b*o.y+x*o.z)/(S*l);if(w>0&&S*w>l){let e=l*Math.sqrt(Math.max(0,1-w*w))/w;C=e<d?0:e<f?1:2}if(C===2&&!u&&o.y>0!=m>0){let e=o.y/(o.y-m),t=o.x+y*e,n=o.z+x*e,r=t*t+n*n;r>4&&r<225&&(C=1)}C&&this._behindBody(g,_,v,S)&&(C=0),a[e*3]=g,a[e*3+1]=_,a[e*3+2]=C?v:1,s[e]=C,this._bin[e]=S<u3?0:S<d3?1:2,c[e]=n===null?1:n*(1-v3(m3*r,h3*r,S))}}_trace(e,t,n,r,i=e,a=e,o=null){let s=this._scr,c=this._bin,l=this._occ,u=this._nTr,d=this._wt;u[0]=u[1]=u[2]=0;let f=null,p=-1;for(let m=n;m<r;m++){let n=(m%e3+e3)%e3,r=(n+1)%e3,h=Math.min(c[n],c[r]),g=h===0?-1:Math.min(l[n],l[r])===1?2:h-1,_=null;if(o&&g>=0){let e=Math.min(d[n],d[r]);if(e>=_3){let t=0;for(;t<g3.length-1&&e<(g3[t]+g3[t+1])/2;)t++;_=o[t]}}let v=o?_?g===0?_.mid:g===1?_.far:_.dim:null:g===0?e:g===1?i:g===2?a:null;if(!v){f=null;continue}let y=s[n*3],b=s[n*3+1],x=s[n*3+2],S=s[r*3],C=s[r*3+1],w=s[r*3+2];if(x>.5||w>.5||x>=l3&&w>=l3){f=null;continue}let T=!1,ee=f===v&&p===n;if(x>=l3){let e=(l3-w)/(x-w);y=S+(y-S)*e,b=C+(b-C)*e,x=l3,ee=!1}else if(w>=l3){let e=(l3-x)/(w-x);S=y+(S-y)*e,C=b+(C-b)*e,w=l3,T=!0}ee||v.moveTo(t.cx+y/-x*t.fy,t.cy-b/-x*t.fy),v.lineTo(t.cx+S/-w*t.fy,t.cy-C/-w*t.fy),f=T?null:v,p=r,u[g]++,_&&_.n[g]++}return u}_orbits(e,t){let n=this._proj(t),r=t.bodies;this._occluders(n,r);let i=e=>e&&(e.kind===`planet`||e.kind===`fork`||e.kind===`wormhole`&&!e.fixed)&&e.params&&e.params.orbitRadius>0,a=t.selected,o=t.hover,s=this.reduced?1:.93+.07*Math.sin(this._t*9.1)*Math.sin(this._t*2.3),c=e=>{let t=Math.sin(e.params.orbitTilt||0),n=Math.cos(e.params.orbitTilt||0),r=e.position,i=-r.y*t+r.z*n,a=Math.atan2(-i,r.x);return Math.round((a<0?a+Math.PI*2:a)/(Math.PI*2)*e3)},l=g3.map(()=>({mid:new Path2D,far:new Path2D,dim:new Path2D,n:[0,0,0]})),u=g3.map(()=>({steps:[0,1,2,3].map(()=>({mid:new Path2D,dim:new Path2D,n:[0,0,0]}))})),d=[0,1,2,3].map(e=>u.map(t=>{let n=t.steps[e];return{mid:n.mid,far:n.mid,dim:n.dim,n:n.n}})),f=r3/4,p=n.cam,m=t.target??-1;for(let e=0;e<r.length;e++){let t=r[e];if(!i(t))continue;let s=Math.hypot(p.x,p.y,p.z),u=t.params.orbitRadius,h=t.kind===`wormhole`,g=e===m?null:(u>s?v3(p3,f3,s/u):1)*(h?.5:1);if(g!==null&&g<_3||(this._project(n,this._orbitPts(t,e),g,Math.max(s,d3)),e!==a&&e!==o&&this._trace(null,n,0,e3,null,null,l),e===a||h))continue;let _=c(t);for(let e=0;e<4;e++)this._trace(null,n,_-(e+1)*f,_-e*f,null,null,d[e])}for(let t=0;t<g3.length;t++){let n=g3[t],r=l[t];for(let[t,i,a]of[[r.far,1,r.n[1]],[r.mid,.45,r.n[0]]])a&&(e.strokeStyle=S3(.12*i*n),e.lineWidth=2.5,e.stroke(t),e.strokeStyle=x3(.075*i*n*s),e.lineWidth=.8,e.stroke(t));r.n[2]&&(e.strokeStyle=x3(.075*o3*n*s),e.lineWidth=.8,e.stroke(r.dim)),e.lineWidth=.9;for(let r=0;r<4;r++){let i=u[t].steps[r];i.n[0]+i.n[1]&&(e.strokeStyle=x3((.28-r*.055)*n*s),e.stroke(i.mid)),i.n[2]&&(e.strokeStyle=x3(.28*o3*n*s),e.stroke(i.dim))}}for(let[t,c]of[[o,.3],[a,.55]]){let a=r[t];if(t<0||!i(a))continue;this._project(n,this._orbitPts(a,t));let o=new Path2D,l=new Path2D,u=this._trace(o,n,0,e3,o,l)[2];e.strokeStyle=S3(.3),e.lineWidth=3.5,e.stroke(o),e.strokeStyle=x3(c*.16*s),e.lineWidth=3.5,e.stroke(o),e.strokeStyle=x3(c*s),e.lineWidth=1.1,e.stroke(o),u&&(e.strokeStyle=x3(c*o3*s),e.stroke(l))}if(a>=0&&i(r[a])){e.beginPath();for(let t=0;t<r.length;t++){let i=r[t];i.kind===`moon`&&i.parent===a&&i.params&&i.params.orbitRadius>0&&(this._project(n,this._orbitPts(i,t,r[a])),this._trace(e,n,0,e3))}e.setLineDash([3,4]),e.strokeStyle=x3(.3*s),e.lineWidth=.9,e.stroke(),e.setLineDash([])}}_ringsDraw(e,t){let n=t.rings||[],r=t.tagged,i=this._t;e.beginPath();for(let a of n){if(a.index===t.selected||a.index===t.hover||r&&r.has(a.index))continue;let n=Math.min(b3,Math.max(y3,a.r)),o=i*.35+a.index*1.7;for(let t=0;t<3;t++){let r=o+t*Math.PI*2/3;e.moveTo(a.x+n*Math.cos(r),a.y+n*Math.sin(r)),e.arc(a.x,a.y,n,r,r+Math.PI*2/3-.45)}}e.strokeStyle=S3(.35),e.lineWidth=3,e.stroke(),e.strokeStyle=x3(.55),e.lineWidth=1,e.stroke();for(let r of n){let n=r.index===t.selected,a=r.index===t.hover;if(!n&&!a)continue;let o=Math.min(b3,Math.max(y3,r.r))+(n?4:2);e.beginPath(),e.arc(r.x,r.y,o,0,Math.PI*2);let s=o+9,c=Math.max(7,o*.35),l=n?i*.25:0,u=Math.cos(l),d=Math.sin(l),f=(e,t)=>[r.x+e*u-t*d,r.y+e*d+t*u];for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=f(t*s,n*(s-c)),i=f(t*s,n*s),a=f(t*(s-c),n*s);e.moveTo(r[0],r[1]),e.lineTo(i[0],i[1]),e.lineTo(a[0],a[1])}if(e.strokeStyle=S3(.45),e.lineWidth=3.5,e.stroke(),e.strokeStyle=x3(n?.95:.8),e.lineWidth=n?1.4:1.1,e.stroke(),n){let t=this.reduced?.5:i*.6%1;e.beginPath(),e.arc(r.x,r.y,o+6+t*22,0,Math.PI*2),e.strokeStyle=x3(.35*(1-t)),e.lineWidth=1,e.stroke()}}}_leader(e,t){if(!this.info||this.card.hidden)return;let n=(t.rings||[]).find(e=>e.index===t.selected);if(!n)return;if(!this._cardRect){if(this._glass)return;let e=this.card.getBoundingClientRect();this._cardRect=[e.left,e.top,e.right,e.bottom]}let[r,i,a,o]=this._cardRect;if(a<=r)return;let s=Math.min(b3,Math.max(y3,n.r))+8,c,l,u,d=this._glass?this._quad:null;if(d&&d.length===8){let e=(d[0]+d[6])/2,t=(d[2]+d[4])/2;if(n.x<e||n.x>t){let t=n.x<e,r=Math.min(1/3,40/Math.max(1,Math.hypot(d[6]-d[0],d[7]-d[1]))),i=t?0:2,a=t?6:4;c=d[i]+(d[a]-d[i])*r,l=d[i+1]+(d[a+1]-d[i+1])*r,u=`x`}else{let e=n.y>(d[5]+d[7])/2,t=e?6:0,r=e?4:2,i=Math.min(.9,Math.max(.1,(n.x-d[t])/(d[r]-d[t]||1)));c=d[t]+(d[r]-d[t])*i,l=d[t+1]+(d[r+1]-d[t+1])*i,u=e?`yb`:`y`}}else if(n.x<r)c=r,l=i+Math.min(40,(o-i)/3),u=`x`;else if(n.x>a)c=a,l=i+Math.min(40,(o-i)/3),u=`x`;else if(n.y<i)c=Math.min(a-20,Math.max(r+20,n.x)),l=i,u=`y`;else return;let f=c-n.x,p=l-n.y,m=Math.hypot(f,p);if(m<s+10)return;let h=n.x+f/m*s,g=n.y+p/m*s;if(e.beginPath(),e.moveTo(h,g),u===`x`){let t=c-Math.sign(f)*22;e.lineTo(t,l)}else e.lineTo(c,u===`yb`?l+22:l-22);e.lineTo(c,l),e.strokeStyle=S3(.4),e.lineWidth=3,e.stroke(),e.strokeStyle=x3(.75),e.lineWidth=1,e.stroke(),e.beginPath(),e.arc(h,g,2,0,Math.PI*2),e.fillStyle=x3(.9),e.fill()}},z3=16,B3=1024,V3=1280,H3=0xffffffff,U3=40,W3=8,G3=60,K3=.12,q3=.25,J3=1.5,Y3=3,X3=4,Z3=[0,38,-38,76,-76],Q3=.25,$3=16,e6=new m,t6=class{constructor(){this.source=null,this.traceDepth=null,this.sceneDepth=null,this.dummy=new N({label:`tag hit (none)`,width:1,height:1,format:`r32uint`,usage:[`sample`,`copyDst`],data:new Uint32Array([H3])}),this.dummyDepth=new N({label:`tag depth (none)`,width:1,height:1,format:`r32float`,usage:[`sample`,`copyDst`],data:new Float32Array([0])}),this.buffer=new Cr({label:`tag stats`,count:V3,type:`atomic<u32>`}),this.params=new Cr({label:`tag params`,count:65,type:`vec4f`}),this._params=new Float32Array(260),this.readback=new Ui({byteLength:V3*4,label:`tag stats`}),this.latest=null,this.latestSize=[1,1],this.latestFrame=-1,this._hist=[],this._pc=[],this._sizeAtRecord=[1,1],this._pending=new Map,this.readback.onData=(e,t)=>{this.latest=new Uint32Array(e),this.latestSize=this._pending.get(t)||this._sizeAtRecord,this.latestFrame=t,this._pending.delete(t)};let e={tagHit:{texture:()=>this.source||this.dummy},tagTraceDepth:{texture:()=>this.traceDepth||this.dummyDepth,sampleType:`unfilterable-float`},tagSceneDepth:{texture:()=>this.sceneDepth||this.dummyDepth,sampleType:`unfilterable-float`},tagOut:{storage:this.buffer,access:`read_write`},tagParams:{storage:this.params,access:`read`}},t=`
const MAXB: u32 = 64u;
const STRIDE: u32 = ${z3}u;
const SNAP0: u32 = ${B3}u;

// the body id of a pixel, or 0xffffffff where nothing or the craft is ( the craft wrote a nearer depth )
fn visibleId( p: vec2i ) -> u32 {
	let id = textureLoad( tagHit, p, 0 ).r;
	if ( id == 0xffffffffu ) { return id; }
	if ( tagParams[ MAXB ].y > 0.5 && textureLoad( tagSceneDepth, p, 0 ).r > textureLoad( tagTraceDepth, p, 0 ).r ) { return 0xffffffffu; }
	return id;
}
`;this.initKernel=new gi({label:`tag init`,bindings:e,workgroupSize:[64,1,1],code:t+`
@compute @workgroup_size( WG_X, WG_Y, WG_Z )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let i = gid.x;
	if ( i >= MAXB ) { return; }
	for ( var h = 0u; h < 2u; h ++ ) {
		let o = i * STRIDE + h * 8u;
		atomicStore( &tagOut[ o ], 0u );
		atomicStore( &tagOut[ o + 1u ], 0u );
		atomicStore( &tagOut[ o + 2u ], 0u );
		atomicStore( &tagOut[ o + 3u ], 0xffffffffu );
		atomicStore( &tagOut[ o + 4u ], 0xffffffffu );
		atomicStore( &tagOut[ o + 5u ], 0u );
		atomicStore( &tagOut[ o + 6u ], 0u );
		atomicStore( &tagOut[ o + 7u ], 0u );
	}
	let s = SNAP0 + i * 4u;
	atomicStore( &tagOut[ s ], 0u );
	atomicStore( &tagOut[ s + 1u ], 0u );
	atomicStore( &tagOut[ s + 2u ], 0u );
	atomicStore( &tagOut[ s + 3u ], 0xffffffffu );
}
`}),this.statsKernel=new gi({label:`tag stats`,bindings:e,workgroupSize:[8,8,1],code:t+`
@compute @workgroup_size( WG_X, WG_Y, WG_Z )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let dims = textureDimensions( tagHit );
	if ( gid.x >= dims.x || gid.y >= dims.y ) { return; }
	let id = visibleId( vec2i( gid.xy ) );
	let n = u32( tagParams[ MAXB ].x );
	if ( id >= n ) { return; }
	let p = tagParams[ id ]; // x: split position, y: split axis ( 0 none, 1 x, 2 y )
	var h = 0u;
	if ( p.y > 0.5 ) {
		let v = select( f32( gid.x ), f32( gid.y ), p.y > 1.5 );
		if ( v >= p.x ) { h = 1u; }
	}
	let o = id * STRIDE + h * 8u;
	atomicAdd( &tagOut[ o ], 1u );
	atomicAdd( &tagOut[ o + 1u ], gid.x );
	atomicAdd( &tagOut[ o + 2u ], gid.y );
	atomicMin( &tagOut[ o + 3u ], gid.x );
	atomicMin( &tagOut[ o + 4u ], gid.y );
	atomicMax( &tagOut[ o + 5u ], gid.x );
	atomicMax( &tagOut[ o + 6u ], gid.y );
}
`}),this.snapKernel=new gi({label:`tag snap`,bindings:e,workgroupSize:[64,1,1],code:t+`
@compute @workgroup_size( WG_X, WG_Y, WG_Z )
fn main( @builtin( global_invocation_id ) gid: vec3u ) {
	let i = gid.x;
	let n = u32( tagParams[ MAXB ].x );
	if ( i >= n ) { return; }
	let t = tagParams[ i ].zw; // target, internal pixels; negative: none
	if ( t.x < 0.0 ) { return; }
	let dims = vec2i( textureDimensions( tagHit ) );
	let c = vec2i( floor( t ) );
	var best = 0xffffffffu;
	var bp = vec2i( 0 );
	for ( var dy = -${U3}; dy <= ${U3}; dy ++ ) {
		for ( var dx = -${U3}; dx <= ${U3}; dx ++ ) {
			let d2 = u32( dx * dx + dy * dy );
			if ( d2 > 1600u || d2 >= best ) { continue; }
			let p = c + vec2i( dx, dy );
			if ( p.x < 0 || p.y < 0 || p.x >= dims.x || p.y >= dims.y ) { continue; }
			if ( visibleId( p ) == i ) { best = d2; bp = p; }
		}
	}
	if ( best != 0xffffffffu ) {
		let s = SNAP0 + i * 4u;
		atomicStore( &tagOut[ s ], u32( bp.x ) );
		atomicStore( &tagOut[ s + 1u ], u32( bp.y ) );
		atomicStore( &tagOut[ s + 2u ], 1u );
		atomicStore( &tagOut[ s + 3u ], best );
	}
}
`}),this._split=new Map,this._targets=new Map,this._springs=new Map,this._holdSplit=new Map,this._ext=new Map,this._clock=0,this._kept=new Set,this.tags=[],this.mode=`projection`,this._n=0}setSource(e){this.source=e||null,this.mode=this.source?`hits`:`projection`}setDepth(e,t){this.traceDepth=e||null,this.sceneDepth=t||null}record(e,t,n){if(!this.source)return;this._n=Math.min(n,64),this._sizeAtRecord=[e,t];let r=this._params;r.fill(0);for(let e=0;e<64;e++){let t=this._split.get(e),n=this._targets.get(e);r[e*4]=t?t.mid:0,r[e*4+1]=t?t.axis:0,r[e*4+2]=n?n[0]:-1,r[e*4+3]=n?n[1]:-1}r[256]=this._n,r[257]=this.traceDepth&&this.sceneDepth?1:0,this.params.write(r),this.initKernel.dispatch(1),this.statsKernel.dispatch(this.statsKernel.groups(this.source.width,this.source.height)),this.snapKernel.dispatch(1),this.readback.request(this.buffer)&&this._pending.set(o.frame,[this.source.width,this.source.height])}_body(e){let t=this.latest;if(!t)return null;let n=[];for(let r=0;r<2;r++){let i=e*z3+r*8,a=t[i];a>0&&n.push({n:a,cx:t[i+1]/a,cy:t[i+2]/a,x0:t[i+3],y0:t[i+4],x1:t[i+5],y1:t[i+6]})}let r=B3+e*4;return{halves:n,snap:t[r+2]?{x:t[r],y:t[r+1]}:null}}update(e){let{dt:t,bodies:n,camera:r,width:i}=e,a=r;a.updateMatrixWorld(),a.matrixWorldInverse&&a.matrixWorldInverse.copy(a.matrixWorld).invert();let s=this.mode===`hits`,[c,l]=s?this.latestSize:e.internal,u=i/(s?c:e.internal[0]),d=l/2/Math.tan(a.fov*Math.PI/360),f=[],p=a.position;for(let t=0;t<n.length&&t<64;t++){let r=n[t],i=e6.copy(r.position).sub(p).length(),o=e6.copy(r.position).applyMatrix4(a.matrixWorldInverse),s=o.z<-1e-4,m=null;if(s){let t=o.x/-o.z,n=o.y/-o.z,r=e.lens||[0,0];m=[c/2*(1+r[0])+t*d,l/2*(1-r[1])-n*d]}f.push({i:t,b:r,dist:i,front:s,proj:m,pc:m?[m[0]*u,m[1]*u]:null,rExp:Math.max(2,r.radius*d/Math.max(i,.001))})}let m=this._pc=f.map(e=>e.pc),h=this._hist[this._hist.length-1];h&&h.frame===o.frame?(h.p=m,h.width=i):(this._hist.push({frame:o.frame,width:i,p:m}),this._hist.length>$3&&this._hist.shift());let g=s?this._hist.find(e=>e.frame===this.latestFrame&&e.width===i):null,_=e=>{if(!s)return e.front&&e.proj[0]>-20&&e.proj[0]<c+20&&e.proj[1]>-20&&e.proj[1]<l+20&&e.dist>e.b.radius;let t=this._body(e.i);return t&&t.halves.reduce((e,t)=>e+t.n,0)>=Y3},v=f.filter(t=>_(t)&&(t.b.kind!==`moon`||t.i===e.selected||t.i===e.hover));this._clock+=Math.min(Math.max(t,0),.1),this._split.clear(),this._targets.clear();let y=[];for(let t of v){let n=t.i,r,i,a,o=0,c=0,l=!1;if(s){let e=this._body(n);if(!e||!e.halves.length||e.halves.reduce((e,t)=>e+t.n,0)<Y3)continue;let s={x0:Math.min(...e.halves.map(e=>e.x0)),y0:Math.min(...e.halves.map(e=>e.y0)),x1:Math.max(...e.halves.map(e=>e.x1)),y1:Math.max(...e.halves.map(e=>e.y1))},d=s.x1-s.x0+1,f=s.y1-s.y0+1;if(Math.hypot(d,f)/2>3*t.rExp){let e=d>=f;this._holdSplit.set(n,{axis:e?1:2,mid:e?(s.x0+s.x1+1)/2:(s.y0+s.y1+1)/2,born:this._clock,until:this._clock+J3})}let p=e.halves.reduce((e,t)=>t.n>e.n?t:e);if(p.n<Y3)continue;let m=p.x1-p.x0+1,h=p.y1-p.y0+1,_=Math.hypot(m,h)/2,v=this._ext.get(n),y=!!v&&_>1.8*v.hd+4&&p.n<1.3*v.n+8;y?_=v.hd:this._ext.set(n,{hd:_,n:p.n});let b=!y&&_>3*t.rExp;r=Math.min(p.x1,Math.max(p.x0,p.cx))+.5,i=Math.min(p.y1,Math.max(p.y0,p.cy))+.5,b&&(t.proj&&this._targets.set(n,t.proj),e.snap&&(r=e.snap.x+.5,i=e.snap.y+.5)),a=_*u,r*=u,i*=u;let x=g?g.p[n]:null;x&&(o=r-x[0],c=i-x[1],l=!0)}else{if(!_(t))continue;r=t.pc[0],i=t.pc[1],l=!0,a=t.rExp*u}a=Math.min(G3,Math.max(W3,a)),y.push({index:n,x:r,y:i,ox:o,oy:c,hasOff:l,r:a,dist:t.dist,name:e.name(t.b),sub:e.sub(t.b),selected:n===e.selected,dim:t.b.kind===`fork`})}for(let e of this._ext.keys())v.some(t=>t.i===e)||this._ext.delete(e);for(let[e,t]of this._holdSplit){if(t.until<this._clock||!v.some(t=>t.i===e)){this._holdSplit.delete(e);continue}let n=s?this._body(e):null,r=n&&n.halves.length?n.halves.reduce((e,t)=>t.n>e.n?t:e):null;if(r&&this._clock-t.born>.15){let i=t.axis===1?r.x0:r.y0,a=t.axis===1?r.x1+1:r.y1+1;if(n.halves.length===1&&t.mid>i-3&&t.mid<a+3){this._holdSplit.delete(e);continue}}this._split.set(e,t)}return this.tags=this._declutter(this._finish(y,e,t),e)}_rects(e,t=1,n=0){let r=Math.min(40,Math.max(5,e.r)),i=Math.SQRT1_2,a=e.selected?26:20,o=e.selected?32:26,s=e.selected?12:0,c=e.x+t*(r*i+a+o),l=e.y-r*i-a+n-16,u=Math.max((e.name||``).length*7.8,(e.sub||``).length*7.8),d=c+t*6,f=d+t*u;return[[e.x-r-s,e.y-r-s,e.x+r+s,e.y+r+s],[Math.min(d,f)-3,l-3,Math.max(d,f)+3,l+31]]}_side(e,t){if(!t)return 1;let n=t<640?14:32,r=r=>{let i=this._rects(e,r)[1];return Math.max(0,r>0?i[2]-3-(t-n):n-(i[0]+3))};return r(1)>0&&r(-1)<r(1)?-1:1}_declutter(e,t){let n=e=>e.selected?0:e.index===t.hover?1:2,r=[...e].sort((e,t)=>n(e)-n(t)||e.dist-t.dist),i=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1],a=(e,t)=>[e[0]-t,e[1]-t,e[2]+t,e[3]+t],o=[],s=[],c=new Set,l=0;for(let e of r){if(n(e)===2&&l>=X3)break;let r=this._kept.has(e.index)?0:3,u=this._side(e,t.width),d=t.avoid||[],f=null,p=u,m=0;for(let n of Z3){for(let s of[u,-u]){let c=this._rects(e,s,n).map(e=>a(e,r));if(!(t.width&&(c[1][0]<0||c[1][2]>t.width))&&!d.some(e=>c.some(t=>i(t,e)))&&!o.some(e=>e.some(e=>c.some(t=>i(t,e))))){f=c,p=s,m=n;break}}if(f)break}if(!f&&e.selected){let t=this._rects(e,u).map(e=>a(e,r));d.some(e=>i(t[0],e))||(f=t,p=u)}f&&(e.dir=p,e.dy=m,o.push(f),s.push(e),c.add(e.index),n(e)===2&&l++)}return this._kept=c,s}_finish(e,t,n){n=Math.min(Math.max(n,1e-4),.1);let r=new Set(e.map(e=>e.index));for(let t of e){let e=this._springs.get(t.index),n=e?Math.max(6,q3*e.r):0;e?(Math.hypot(t.x-e.ax,t.y-e.ay)>n&&(e.ax=t.x,e.ay=t.y),t.hasOff&&(!e.off||Math.hypot(t.ox-e.ox,t.oy-e.oy)>n)&&(e.ox=t.ox,e.oy=t.oy),e.off=t.hasOff,Math.abs(t.r-e.r)>q3*e.r&&(e.r=t.r)):(e={ax:t.x,ay:t.y,ox:t.ox,oy:t.oy,off:t.hasOff,r:t.r,miss:0},this._springs.set(t.index,e)),e.miss=0,e.tx=t.x,e.ty=t.y,e.tox=t.ox,e.toy=t.oy,e.tr=t.r,e.dist=t.dist}let i=1-Math.exp(-n/K3);for(let[e,a]of this._springs)!r.has(e)&&(a.miss+=n,a.miss>Q3||!t.bodies[e])?this._springs.delete(e):(a.ax+=(a.tx-a.ax)*i,a.ay+=(a.ty-a.ay)*i,a.ox+=(a.tox-a.ox)*i,a.oy+=(a.toy-a.oy)*i,a.r+=(a.tr-a.r)*i);let a=[];for(let[e,n]of this._springs){let r=t.bodies[e],i=this._pc[e],o=n.off&&i;a.push({index:e,x:o?i[0]+n.ox:n.ax,y:o?i[1]+n.oy:n.ay,r:n.r,dist:n.dist,name:t.name(r),sub:t.sub(r),selected:e===t.selected,dim:r.kind===`fork`})}return a}};function n6(e){if(!Number.isFinite(e))return 1/0;let t=1;for(let n of $p)n*3<=e&&(t=n);return t}function r6(e){let t=e.flight;if(e.blocked||t&&t.state!==`flying`)return 1;let n=e.autopilot,r=!!(n&&n.active),i=e.auto&&(r||Number.isFinite(e.nodeInS))?$p[$p.length-1]:e.level||1;if(r&&t){let r=n.nextEventTau(t);r!=null&&(i=Math.min(i,n6((r-t.s.tau)/e.timeRate)))}i=Math.min(i,n6(e.nodeInS),n6(e.encounterInS));let a=1;for(let e of $p)e<=i&&(a=e);return e.thrusting?Math.min(a,4):a}var i6=(e,t)=>{let n=Math.max(0,$p.indexOf(e));return $p[Math.max(0,Math.min($p.length-1,n+t))]},a6=16.5,o6=1.3,s6=.85,c6=2e3,l6=1e3,u6=3,d6=.5,f6=.5,p6=1,m6=2e3,h6=3,g6=2500,_6=3e3,v6=.6,y6=.5,b6=.7,x6=4,S6=8,C6=[[600,300],[520,260],[450,220],[380,190],[320,160],[260,130],[200,100]];function w6(e){return C6.map(([t,n])=>({dpr:e,scale:1,rest:t,moving:n}))}var T6=e=>(11*e.rest/C6[0][0]+5.8)/16.8,E6=1/240,D6=.05,O6=2/9,k6=10,A6=new URLSearchParams(location.search).get(`embed`)===`1`&&window.parent!==window,j6=2.5,M6=6,N6=5,P6=4,F6=3,I6=6e3,L6=`Ramnet-Lab`,R6=/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/,z6=[.01,.02,.05,.1,.25,.5,1],B6=.1,V6=.1,H6=`ru.throttle`,U6=.15,W6=[[`Digit1`,`cockpit`],[`Numpad1`,`cockpit`],[`Digit2`,`chase`],[`Numpad2`,`chase`],[`Digit3`,`explore`],[`Numpad3`,`explore`]],G6=1.6,K6=.3,q6=1.6,J6=.6,Y6=.45,X6=.35,Z6=.012,Q6=2,$6=.08,eb=24,tb=1.5,nb=.6,rb=1.5,ib=16,ab=18*Math.PI/180,ob=6*Math.PI/180,sb=150,cb=2,lb=`ru.labels`,ub=1,db=Object.assign({"./science/ScienceDeck.js":()=>e(()=>import(`./ScienceDeck-DYnA5Wu1.js`),[],import.meta.url)}),fb=.8,pb={down:()=>!1,hit:()=>!1},mb=`ru.holo`,hb=()=>{try{return localStorage.getItem(mb)!==`0`}catch{return!0}},gb=1.6,_b=14*Math.PI/180,vb=3,yb=new d,bb=new d,xb=()=>{try{return localStorage.getItem(lb)===`1`}catch{return!1}},Sb=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`Space`],Cb=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,wb=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;async function Tb(){try{return await t()}catch{let e=await(await fetch(`./data/home.json`)).json();for(let t of e.repos)t.kind=t.fork?`fork`:`planet`;return{account:e.account,repos:e.repos,built:e.built,live:!1}}}async function Eb(){try{return await zy({site:A6})}catch{return My(await(await fetch(`./data/graph.json`)).json())}}var Db=new m,Ob=new m,kb=new m,Ab=new m,jb=new d().setFromAxisAngle(new m(1,0,0),-ab),Mb=class{constructor(e){this.container=e,this.adaptive=!0,this.renderScale=1,this.gpuMs=void 0,this.fps=0,this._lastScaleChange=0,this._judgeAt=1/0,this._ladder=[{dpr:1,scale:1,cut:!1}],this._rung=0,this._plungeFrom=null,this._prevCam=new m,this._havePrevCam=!1,this._gpuStart=0,this._gpuPending=!1,this._gpuWin=new Float32Array(S6),this._gpuN=0,this._sorted=new Float32Array(S6),this._winStart=0,this._winMeds=[],this._overRun=0,this._underSince=0,this._lastMoveT=0,this._prevSpeedC=0,this._moving=!1,this._sdt=0,this._readD=NaN,this._readC=NaN,this._fwdA=[0,0,0],this._upA=[0,0,0],this._flightCtl={forward:this._fwdA,up:this._upA,throttle:0,afterburner:!1},this.throttleLevel=Nb(),this.thrustCmd={throttle:0,afterburner:!1,level:this.throttleLevel,fine:!1},this.warpLevel=1,this.autoWarp=!1,this.warp=1,this.timeWarp=this._timeWarpApi(),this._pulseW=0,this._pulseS=0,this._shipS={speedC:0,radiusM:0,rHorizon:0,rPhoton:0,rIsco:0,thrust:0,shipClock:0,outsideClock:0,warn:`none`,nearest:null,bearingDeg:0,course:null,tide:null,fpm:null,cockpit:!1},this._nearest={name:``,dist:0},this._fpm={x:0,y:0},this._onGpuDone=()=>{this._gpuPending=!1,this._onGpuSample(performance.now()-this._gpuStart)},this._v=new k,this.clockPaused=!1,this.selected=-1,this.hoverId=-1,this._hoverXY=null,this._hoverBusy=!1,this._clickBusy=!1,this._down=null,this._fly=null,this._thrust=0,this._prevShipPos=new m,this._shipVel=new m,this._hasPrevShip=!1,this._lostShown=!1,this.tags=[],this.labels=xb(),this.holoOn=hb(),this.holoShown=!1,this.projects=new Map,this._rings=[],this._centre=null,this._cardName=null,this._touchPop=-1,this._ckScreen=!1,this.cockpit=null,this.marsVoice=null,this.course=null,this._courseIdx=-1,this._courseS={name:``,bearingDeg:0},this.revealed=!1,this._travel=null,this.travelPhases=[],this._fovBase=null,this._wormBlock=``,this._jumps=[],this.anomalies={list:()=>this.anomaliesList(),jump:e=>this.anomalyJump(e),target:e=>this.anomalyTarget(e),canJump:e=>this.canJump(e)}}async init(){let e=new URLSearchParams(location.search),t=Promise.all([Tb(),Eb()]),n=this.engine=new yr(this.container);await n.init(),this._bootEl=this._bootCover(n.canvas),n.setRenderScale(e.has(`dpr`)?Number(e.get(`dpr`))||1:Math.min(window.devicePixelRatio||1,2));let r=this.camera=n.camera;r.fov=60,r.near=.05,r.far=5e3,r.updateProjectionMatrix(),this.input=new Tr(n.canvas),this.input.onTouch=()=>this.ui&&this.ui.setTouch(!0),this.fly=new hi(r,n.canvas,this.input),this.fly.setPose(new m(0,6,38),0,Math.atan2(-6,38)),this.color=new N({label:`scene color`,format:`rgba16float`,usage:[`sample`,`storage`,`render`,`copySrc`]}),this.velocity=new N({label:`scene velocity`,format:`rgba16float`,usage:[`sample`,`storage`,`render`]}),this.depth=new N({label:`scene depth`,format:`depth32float`,usage:[`sample`,`render`,`copySrc`]}),this.starfield=new Hi({seed:e.has(`seed`)?Number(e.get(`seed`)):0,size:2048}),this.starfield.bake(),this.blackbody=new ki,this.trace=new eo({starfield:this.starfield,blackbody:this.blackbody,color:this.color,velocity:this.velocity,depth:this.depth});let[i,a]=await t;this.home=i,this.timeM=0,this.world=new Hp({trace:this.trace,starfield:this.starfield,home:i,galaxy:a}),this.post=new Ms({camera:r,color:this.color,depth:this.depth,velocity:this.velocity}),this.tagPass=new t6,this._installHud(),this._buildUi(i,a),this._watchPanels(),this._installHolo(),this.ship=new qd({blackbody:this.blackbody,starfield:this.starfield}),this.ship.position.set(0,4,40),this.ship.lookAt(new m(0,0,0)),this.shipRenderer=new df({engine:n,ship:this.ship,color:this.color,velocity:this.velocity,depth:this.depth}),this._installEnvProbe(e),this.shipControl=new Lf(this.ship,this.input),this.flight=new bm({startWorld:[0,4,40],timeRate:k6}),this.orbit=new qh({flight:this.flight,timeRate:k6}),this._autoSteer=new ag,this.shipCamera=new Cf(r,this.ship),this.galaxy=a,this.mode=`explore`,this.setMode(e.get(`mode`)||`explore`);let s=!!(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);if(e.get(`prologue`)!==`0`&&!s&&this._enterPrologue(),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&this._prologue&&this.skipPrologue()}),this._bindPointer(n.canvas),this._initAudio(),this.ui.setLabels(this.labels),e.has(`ui`)||this.ui.setHidden(!0),A6&&(this.input.passWheel=!0,this.ui.setKeys(!1,!1),this.ui.el.dataset.embed=``),this._initQuality(e),e.has(`scale`)&&(this.adaptive=!1,this.setRenderScale(Number(e.get(`scale`))||1)),e.get(`debug`)===`1`){let e=this.fpsEl=document.createElement(`div`);e.style.cssText=`position:fixed;left:8px;top:6px;z-index:50;font:12px/1 ui-monospace,Menlo,monospace;color:#8a8a8a;pointer-events:none`,document.body.appendChild(e)}await o.pipelinesReady(),window.__app=this,window.__flight=this.flight,window.__orbit=this.orbit,window.__resetFlight=()=>this.onReturn(),n.start(e=>this._frame(e)),A6&&this._bindHost(),this._revealWhenReady()}_bindHost(){window.addEventListener(`message`,e=>{if(e.source!==window.parent||e.origin!==location.origin)return;let t=e.data||{};if(t.type===`ramnet:pause`)this.setPaused(!0);else if(t.type===`ramnet:resume`)this.setPaused(!1),this.revealed&&!this._hostResumed&&(this._hostResumed=!0,this._autoAudio(),this._startPrologue());else if(t.type===`ramnet:skip`)this.skipPrologue();else if(t.type===`ramnet:select`&&typeof t.repo==`string`&&this.world.login===L6&&!this._prologue&&!this._travel)this.selectByName(t.repo,!0);else if(t.type===`ramnet:info`&&Array.isArray(t.projects))this.setProjects(t.projects);else if(t.type===`ramnet:travel`&&typeof t.login==`string`&&R6.test(t.login))this._hostTravel(t.login);else if(t.type===`ramnet:home`)this._hostTravel(L6);else if(t.type===`ramnet:galaxy`&&Number.isFinite(t.systems)&&t.systems>0){let e=this.galaxy;e.setSiteCount?e.setSiteCount(t.systems):t.systems>(e.total||0)&&(e.total=t.systems),this._galaxyScreen()}else t.type===`ramnet:graph`&&this.galaxy.refresh(typeof t.built==`string`?t.built:null,{canApply:()=>!this._travel&&!this._prologue}).catch(()=>{})})}_hostTravel(e){this._prologue&&!this._travel&&(this.skipPrologue(),e===L6)||(this._travel?this._travelNext=e:(this._travelNext=null,e.toLowerCase()===String(this.world.login).toLowerCase()?this._postArrived():this.travel(e)||this._postArrived()))}_postArrived(e){if(!A6)return;let t={type:`ramnet:arrived`,login:this.world.login===L6?null:this.world.login};e&&(t.aborted=!0,t.error=this.travelError||null),window.parent.postMessage(t,location.origin)}_travelEnded(e){this._prologue&&this._endPrologue(),this._postArrived(e);let t=this._travelNext;this._travelNext=null,t&&this._hostTravel(t)}setPaused(e){if(e===!!this.paused)return;this.paused=e;let t=this.audio,n=t&&t.ctx;e?(this.marsChat&&this.marsChat.interrupt(),this.engine.stop(),this._musicWas=!!(t&&(t.musicPlaying||t.musicWanted)),this._musicWas&&t.pauseMusic(),n&&n.state===`running`&&n.suspend().catch(()=>{})):(n&&t.started&&n.state===`suspended`&&n.resume().catch(()=>{}),this._musicWas&&t.playMusic(),this._audioPending&&this._autoAudio(),this.engine.start(e=>this._frame(e)))}_autoAudio(){this.paused?this._audioPending=!0:(this._audioPending=!1,this._startAudio())}_startAudio(){let e=this.audio;e.start().catch(()=>{}),e.setTrack(sg[this.ui.track]||sg.main),this.ui.musicOn&&e.playMusic()}_initAudio(){let e=this.audio=new Sg;this.marsVoice&&(this.marsVoice.audio=e),this._audioS={proximity:0,thrust:0,stress:0,inside:!1},e.mountMusic(this.ui.$.sndhost),e.onMusicError(()=>this.ui.setMusicError(!0)),this.ui.musicOn&&!A6&&e.playMusic(),(window.requestIdleCallback||(e=>setTimeout(e,1500)))(()=>{try{e.prepare()}catch{}});let t=()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,t,!0),this.paused?this._audioPending=!0:(this._audioPending=!1,this._startAudio())};window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,t,!0)}_audioFrame(e,t){let n=this.audio;if(!n||!n.started)return;let r=this.flight,i=this._audioS,a=r.tide,o=t?r.radiusM:this.camera.position.length();i.proximity=Math.min(1,Math.max(0,1-(o-Math.max(r.rHorizon,r.rSurface))/30)),i.thrust=!t||this.cockpit&&this.cockpit.walking||this.atScience?0:this.input.down(`ShiftLeft`)||this.input.down(`ShiftRight`)?1:Math.min(1,Math.max(0,this.ship.throttle,this.thrustCmd.throttle<0?.15-.4*this.thrustCmd.throttle:0)),i.stress=t&&a?Math.min(1,Math.max(0,a.tideGPerM/1e-4)):0,i.inside=t&&!!a&&a.phase!==`outside`,n.update(i)}_onSound(e){this.audio.setMuted(!e)}_onMusic(e){e?this.audio.playMusic():this.audio.pauseMusic()}_onTrack(e){this.audio.setTrack(sg[e]||sg.main)}_onVolume(e){this.audio.setVolume(e),this.audio.setMusicVolume(e)}_plungeCheck(){let e=this.camera.position;if(this.mode!==`explore`||this._travel||this._fly||this.flight.state!==`flying`){this._havePrevCam=!1;return}let t=this._prevCam,n=this._havePrevCam,r=e.length()<u6?e:null;if(!r&&n){let n=e.x-t.x,i=e.y-t.y,a=e.z-t.z,o=n*n+i*i+a*a,s=2*(t.x*n+t.y*i+t.z*a),c=t.lengthSq()-9,l=s*s-4*o*c;if(o>1e-12&&l>=0){let e=(-s-Math.sqrt(l))/(2*o);e>=0&&e<=1&&(r=Db.set(t.x+n*e,t.y+i*e,t.z+a*e))}}if(t.copy(e),this._havePrevCam=!0,!r)return;let i=this.fly.velocity,a=i.length(),o=a>.001?[i.x/a,i.y/a,i.z/a]:[-r.x,-r.y,-r.z];this.flight.setPose({world:[r.x,r.y,r.z],beta:Math.min(d6,a/k6),dir:o,observer:`zamo`}),this.ship.quaternion.copy(this.camera.quaternion),this.ship.position.copy(r),this._plungeFrom=`explore`,this._havePrevCam=!1,this._lostShown=!1,this._stretchSeen=!1,this.setMode(`chase`),this._plungeFrom=`explore`}_tideFrame(){let e=this.flight.tide;if(!e)return;let t=e.phase!==`outside`;(t||this._tideLive)&&xd(e),this._tideLive=t,e.phase===`stretching`&&!this._stretchSeen&&(this._stretchSeen=!0,this._modeBeforeStretch=this._plungeFrom||this.mode,this.mode!==`chase`&&this.setMode(`chase`),this.ship.throttle=0,this.cockpit&&this.cockpit.screens.mars.say(`Horizon crossed. It is gentle here. It will not stay gentle.`,`warn`))}_bootCover(e){e.style.opacity=`0`;let t=document.createElement(`div`);return t.setAttribute(`role`,`status`),t.style.cssText=`position:fixed;inset:0;z-index:5;background:#050607;color:#8f8d86;font:400 13px/1 'Barlow',sans-serif;display:flex;align-items:center;justify-content:center;transition:opacity .4s ease;pointer-events:none`,t.textContent=`Starting the engines`,this.container.appendChild(t),t}async _revealWhenReady(){let e=performance.now(),t=this.engine.canvas;try{await o.pipelinesReady();let t=this.engine.frame;for(;this.engine.frame<t+F6&&performance.now()-e<I6;)await new Promise(e=>setTimeout(e,16));await o.pipelinesReady(),await o.queue.onSubmittedWorkDone()}catch{}t.style.transition=`opacity .4s ease`,t.style.opacity=`1`;let n=this._bootEl;n&&(n.style.opacity=`0`,setTimeout(()=>n.remove(),450)),this.revealed=!0,A6&&(window.parent.postMessage({type:`ramnet:ready`},location.origin),this._prologue||this._postPrologue(`done`,!0)),this._startPrologue(),this._judgeAt=performance.now()+l6}_ensureCockpit(){if(this.cockpit)return this.cockpit;this.cockpit=new Gv({ship:this.ship,camera:this.camera}),this.shipCamera.cockpit=this.cockpit,this.post.addCockpitScreens(this.cockpit);let e=!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches),t=new URLSearchParams(location.search).get(`lights`);return this.cabinLights=new dd({max:t===null?e?8:16:Number(t)||0,phone:e}),this.cockpit.setActive(this.mode===`cockpit`),this._holoTableInit(),this.marsVoice=new zg(this.audio),this.marsVoice.attach(this.cockpit.screens.mars),this.cockpit.screens.mars.onSay=e=>{this.mode!==`cockpit`||A6&&this.marsVoice.state===`idle`||this.marsVoice.say(e)},this.cockpit.onMarsClick=()=>{this.mode===`cockpit`&&this.marsVoice.click()},this._installMarsChat(),this.cockpit.screens.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen(),this.galaxy.onChange(()=>this._galaxyScreen()),this.cockpit}_installMarsChat(){let e=new y_(this.ui.el||document.body,{onSend:e=>this.marsChat.send(e),onPtt:e=>this.marsChat.ptt(e),onOpen:()=>{this.input.keys.clear(),document.pointerLockElement&&document.exitPointerLock()},onClose:()=>{this.cockpit&&this.cockpit.screens.mars.setTalking(!1)}}),t=this.marsChat=new __(this,e,{home:L6,screen:this.cockpit.screens.mars,voice:this.marsVoice,canTalk:()=>this.mode===`cockpit`&&!this._prologue&&!this.paused,isMuted:()=>!this.audio||this.audio.muted,onAction:e=>this._marsAction(e),variant:new URLSearchParams(location.search).get(`marsllm`)||void 0}),n=e=>{let t=e.target;return t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`||t.isContentEditable)};window.addEventListener(`keydown`,e=>{e.code!==`KeyM`||n(e)||e.ctrlKey||e.metaKey||e.altKey||t.key(!0,e.repeat)}),window.addEventListener(`keyup`,e=>{e.code===`KeyM`&&t.key(!1)})}_marsAction(e){let t=this.orbit,n=t&&t.autopilot;switch(e.type){case`select`:return this.selectByName(e.name),this.selected>=0||this._cardName===e.name;case`course`:return this.selectByName(e.name),this.setCourse(e.name,!0),this.course===e.name;case`deselect`:return this.selectByName(null),!0;case`transfer`:return!t||!t.active||!t.target?!1:(n.active&&n.kind===`transfer`||t.action({op:`transfer`}),!0);case`stop`:return!n||!n.active?!1:(n.cancel(`cancelled`),!0);case`hud`:return this.setHolo(e.on===null?!this.holoOn:e.on),!0;default:return!1}}_startFeed(){if(this._feed||!this.cockpit)return;let e=this.cockpit.screens;this._feed=g4({home:this.home,galaxy:this.galaxy,onUpdate:t=>{e.mars.setFeed(t);for(let t of this._jumps)e.mars.push(t)},onPoll:t=>e.mars.setLastPoll(t)})}_galaxyScreen(){if(!this.cockpit)return;let e=this.galaxy,t=e.accounts&&e.accounts.get(e.root),n=t?(t.follows||[]).filter(t=>e.accounts.has(t)).length:0;this.cockpit.screens.galaxy.setGalaxy({systems:e.total||(e.accounts?e.accounts.size:0),followed:n,loading:e.full===!1||!!e.charting})}_repoList(){return this.world.login===L6||this.world.isPrologue?this.home.repos||[]:this.world.bodies.filter(e=>e.kind===`planet`||e.kind===`fork`).map(e=>{let t=e.repo;return{name:t.name,fork:!!t.fork,language:t.language||t.lang||``,description:t.description||t.d||``,pushed:null,url:t.url||(t.full?`https://github.com/`+t.full:``),stars:t.stars||t.sg||0,branches:t.branches||t.moons||[],branchCount:t.branchCount??null,homepage:t.homepage||``}})}_cockpitWorlds(){return this._repoList().map(e=>{let t=this._bodyIndex(e.name),n=t>=0?this.world.bodies[t]:null;return{name:e.name,fork:!!e.fork,language:e.language||``,description:e.description||``,pushed:e.pushed||e.pushed_at||null,orbitM:n?n.params.orbitRadius:0,url:e.url||e.html_url||``}})}_cockpitAction(e){if(e)switch(e.type){case`select`:this.selectByName(e.name);break;case`fly`:this.setCourse(e.name);break;case`open`:/^https?:\/\//i.test(e.url||``)&&window.open(e.url,`_blank`,`noopener`);break;case`chart`:this.ui.openChart();break;case`orbit`:this.orbit.action(e);break;case`throttle`:this.setThrottle(e.level);break;case`marsTalk`:this.marsChat&&this.marsChat.open();break;case`jump`:this.anomalyJump(e.login);break;case`target`:this.anomalyTarget(e.name)}}setCourse(e,t){let n=e?this._bodyIndex(e):-1;this.course=n>=0?e:null,this._courseIdx=n,this.cockpit&&(this.cockpit.screens.nav.setCourse(this.course),this.course&&!t&&this.cockpit.screens.mars.say(`Course laid in for ${e}.`))}_zoomPost(){let e=this.cockpit,t=this.mode===`cockpit`&&e.active&&e.zoomName!==null&&e.zoomDir>0;t!==!!this._zoomOn&&(this._zoomOn=t,A6&&window.parent.postMessage({type:`ramnet:zoom`,on:t},location.origin))}_holoTableInit(){this.holoTable||(this.holoTable=new K2(this.ship),this.post.addHoloTable(this.holoTable,this.shipRenderer))}_holoTableFrame(e){let t=this.holoTable,n=this.cockpit;if(!t)return;n.walking&&this.input.locked&&(t.pointer=[window.innerWidth/2,window.innerHeight/2,window.innerWidth,window.innerHeight]);let r=n.walking&&t.distance(n)<2;r&&t.turn(+!!this.input.down(`KeyE`)-!!this.input.down(`KeyQ`),e),t.keyGrab=r&&this.input.down(`KeyZ`);let i=this._holoEngage;if(i){i.t+=e;let t=this.orbit,n=t&&t.autopilot;t&&t.active&&t.target&&t.target.name===i.name?(n.active&&n.kind===`transfer`||t.action({op:`transfer`}),this._holoEngage=null):i.t>5&&(this._holoEngage=null)}t.update(this,e,n)}_holoTableLook(e){let t=this.holoTable,n=this.cockpit,r=this.input;if(!t||!n||!r.locked)return e;let i={shift:r.down(`ShiftLeft`)||r.down(`ShiftRight`),alt:r.down(`AltLeft`)||r.down(`AltRight`)};return t.lookGrab(n,e.x,e.y,i,window.innerHeight)?{x:0,y:0}:e}_holoTableAct(e){if(!e)return;let t=this.orbit,n=t&&t.autopilot,r=this.timeWarp,i=this.anomalies;switch(e.type){case`target`:e.name&&this.selectByName(e.name);break;case`plot`:e.name&&(this.selectByName(e.name),this.setCourse(e.name));break;case`engage`:if(!e.name)break;this.selectByName(e.name),this.setCourse(e.name,!0),this.cockpit&&this.cockpit.walking&&this.setWalking(!1,`helm`),this._holoEngage={name:e.name,t:0};break;case`warp`:if(r){let e=r.levels,t=e.indexOf(r.level);r.set(e[(t+1)%e.length])}break;case`cancel`:this._holoEngage=null,n&&n.active?(n.cancel(`cancelled`),t.say&&t.say(`Autopilot off`,`warn`,4)):this.course?this.setCourse(null):(this.holoTable.sel=-1,this.selectByName(null));break;case`jump`:e.login&&this.travel(e.login);break;case`anomJump`:i&&typeof i.jump==`function`&&e.login&&i.jump(e.login);break;case`anomTarget`:i&&typeof i.target==`function`&&e.name&&i.target(e.name)}}_holoTableBind(e){let t=e=>this.mode===`cockpit`&&this.cockpit&&this.holoTable&&this.cockpit.active&&(e.pointerType!==`touch`||e.isPrimary)?this.cockpit:null,n=()=>window.innerWidth,r=()=>window.innerHeight,i=e=>{e.stopImmediatePropagation()};e.addEventListener(`pointerdown`,a=>{let o=t(a);if(!o||a.button!==0&&a.button!==2||o.zoomName||o.walking&&!this.input.locked&&a.pointerType===`mouse`&&a.button===0)return;let[s,c]=this._pointerAt(o,a);if(this.holoTable.pointerDown(o,s,c,n(),r(),!this.input.locked,a.button)){try{e.setPointerCapture(a.pointerId)}catch{}i(a)}}),e.addEventListener(`pointermove`,a=>{let o=t(a);if(!o||o.down||o.zoomName)return;let[s,c]=this._pointerAt(o,a),l=this.holoTable;if(!l.pointerMove(o,s,c,n(),r(),{shift:a.shiftKey,alt:a.altKey}))return;o.pointerLeave(),this._hoverXY=null,this._ckScreen=!0;let u=l.down||l.keyGrab?null:l.pick(o,s,c,n(),r());e.style.cursor=l.holding()?`grabbing`:l.down?`default`:u&&u.kind!==`table`?`pointer`:`grab`,i(a)}),e.addEventListener(`pointerup`,e=>{let a=t(e),o=this.holoTable;if(!a||!o.down)return;let[s,c]=this._pointerAt(a,e),l=o.pointerUp(a,s,c,n(),r(),this.orbit?this.orbit.view:null,this.world,this);l.action&&this._holoTableAct(l.action),i(e)}),e.addEventListener(`wheel`,e=>{let a=t(e);if(!a||a.zoomName)return;let[o,s]=this._pointerAt(a,e);this.holoTable.wheel(a,o,s,e.deltaY*(e.deltaMode===1?33:1),n(),r())&&(e.preventDefault(),i(e))},{passive:!1}),e.addEventListener(`dblclick`,e=>{let i=t(e);if(!i)return;let[a,o]=this._pointerAt(i,e),s=this.holoTable.pick(i,a,o,n(),r());s&&s.kind===`table`&&this.holoTable.fit(this.orbit?this.orbit.view:null,this.world)})}_cockpitFeed(e){(this._ckFeed||=new ny(this)).update(e),this._anomalyFeed(e)}_buildUi(e,t){let n=document.getElementById(`ui-root`);n||(n=document.createElement(`div`),n.id=`ui-root`,n.style.cssText=`position:fixed;inset:0;z-index:10;pointer-events:none`,document.body.appendChild(n));let r=this.ui=new w4({root:n,home:e,galaxy:t,input:this.input,callbacks:{onSelect:e=>this.selectByName(e),onFly:e=>this.flyTo(e),onSpin:e=>this.setSpin(e),onHiddenChange:e=>{this.hud.hidden=e},onGalaxyOpen:e=>{this.clockPaused=e},onTravel:e=>this.travel(e),onView:e=>this.setMode(e),onHome:()=>this.goHome(),onSkip:()=>this.skipPrologue(),onHolo:e=>this.setHolo(e),onReturn:()=>this.onReturn(),onReset:()=>this.onReturn(),onSound:e=>this._onSound(e),onMusic:e=>this._onMusic(e),onTrack:e=>this._onTrack(e),onVolume:e=>this._onVolume(e),onThemeChange:()=>{}}});r.chart&&r.chart.setAnomalies&&r.chart.setAnomalies(this.anomalies)}_installHud(){let e=this.engine;this.hud=new $4({width:window.innerWidth,height:window.innerHeight,dpr:e.renderScale,exposure:this.post.exposure}),e.onResize.push((t,n)=>this.hud.resize(t,n,e.renderScale));for(let e of[`400 13px 'Barlow'`,`600 13px 'Barlow'`,`400 11px 'Michroma'`,`300 15px 'Martian Mono'`])document.fonts?.load(e).catch(()=>{});document.fonts?.ready.then(()=>{this.hud._sig=null});let t=this.post.taau,n=Object.getPrototypeOf(t),r=Object.getOwnPropertyDescriptor(n,`texture`).get,i=Object.getOwnPropertyDescriptor(n,`output`).get,a=null,s=t.render.bind(t);t.render=()=>{s(),a=null;let e=r.call(t).view();this.hud.composite(o.getEncoder(),e)!==e&&(a=this.hud.target.texture)},Object.defineProperty(t,"texture",{get:()=>a||r.call(t),configurable:!0}),Object.defineProperty(t,"output",{get:()=>t.debugView>0?i.call(t):a||r.call(t),configurable:!0})}_watchPanels(){this._rects=[],this._rectsDirty=!0;let e=()=>{this._rectsDirty=!0},t=new ResizeObserver(e);for(let e of this.ui.el.querySelectorAll(`.panel, .spin, .topright, .mark, .hotkeys, .sheet, .views`))t.observe(e);new MutationObserver(e).observe(this.ui.el,{attributes:!0,subtree:!0,attributeFilter:[`hidden`,`data-mode`,`class`]}),window.addEventListener(`resize`,e),document.fonts?.ready.then(e)}_panelRects(){if(this.ui.hidden)return[];if(this._rectsDirty){this._rectsDirty=!1,this._rects=[];let e=window.innerWidth,t=window.innerHeight,n=e<640,r=0,i=e,a=t;for(let o of this.ui.el.querySelectorAll(`.panel, .spin, .topright, .mark, .hotkeys, .sheet, .views`)){let s=o.getBoundingClientRect();s.width<=0||s.height<=0||(this._rects.push([s.left-4,s.top-4,s.right+4,s.bottom+4]),n?o.matches(`.sheet`)&&(a=Math.min(a,s.top)):o.matches(`.panel`)&&s.height>.25*t&&(s.left+s.width/2<e/2?r=Math.max(r,s.right):i=Math.min(i,s.left)))}let o=n?14:32;this._free=n?{l:o,t:56,r:e-o,b:Math.max(120,a-o)}:{l:r+o,t:72,r:i-o,b:t-72},this._free.r-this._free.l<80&&(this._free.l=o,this._free.r=e-o);let s=(this._free.l+this._free.r)/2,c=n?(0+this._free.b)/2:t/2;this._lensTarget=[2*(n?e/2:s)/e-1,1-2*c/t]}return this._rects}_bodyIndex(e){let t=this.world.bodies,n=t.findIndex(t=>(t.kind===`planet`||t.kind===`fork`)&&t.repo.name===e);return n>=0||!e?n:t.findIndex(t=>t.kind===`wormhole`&&!t.prologue&&t.login===e)}_bodyName(e){return e.kind===`moon`?e.branch:e.kind===`wormhole`?e.login:e.kind===`prologue`?e.name:e.repo.name}_bodySub(e){let t=e.params.orbitRadius;return e.kind===`moon`?e.prologue?`moon`:`branch`:e.kind===`wormhole`?`wormhole`:e.kind===`prologue`?`gas giant`:(e.kind===`fork`?`fork, `:``)+`r `+t.toFixed(1)+` M`}selectByName(e,t,n={}){let r=e?this._bodyIndex(e):-1,i=this.selected>=0||!!this._cardName;this.selected=r,this.world.focus(r);let a=r>=0&&this.world.bodies[r].kind===`wormhole`;if(A6&&!t&&r>=0&&!a&&!this.world.isPrologue){let t=this.world.login,n=this.world.bodies[r].repo||{},i=t===L6&&this.ui.byName.get(e)||n,a={description:i.description||i.d||``,language:i.language||i.lang||``,fork:!!i.fork,branches:(i.branches||i.moons||[]).map(String),branchCount:Number.isFinite(i.branchCount)?i.branchCount:null},o=n.full||`${t}/${e}`;window.parent.postMessage({type:`ramnet:selected`,repo:e,full:o,owner:o.split(`/`)[0],login:t===L6?null:t,card:a},location.origin)}if(r<0){if(this.ui.select(null),this._centre=null,e&&this.holoOn&&this.world.login===L6&&this.projects.has(e)){this._openCard(e,-1,null);return}this._closeCard(i);return}let o=this.world.bodies[r].params.orbitRadius,s=Ca.get(`spin`),c=a?null:{orbitRadius:o,clockRate:Up(o,s),orbitalSpeed:Wp(o,s)};this.ui.select(e,c),this.holoOn&&this._openCard(e,r,c),n.centre!==!1&&this._centreOn(r)}_installHolo(){this.holo=new R3({root:this.ui.root||document.getElementById(`ui-root`),onSelect:e=>{this._touchPop=-1;let t=this.world.bodies[e];t&&this.selectByName(this._bodyName(t))},onClose:()=>this.selectByName(null),onNav:e=>{A6?window.parent.postMessage({type:`ramnet:nav`,href:e},location.origin):location.hash=e},onFly:e=>this.flyTo(e),onAuto:(e,t)=>this._navAuto(e,t),onJump:e=>this.anomalyJump(e)}),this.holo.setOn(this.holoOn),this.ui.setHolo(this.holoOn);let e=this.tagPass,t=e._declutter.bind(e);e._declutter=(e,n)=>{let r=this._rings;r.length=0;for(let t of e){let e=n.bodies[t.index];e&&(e.kind===`planet`||e.kind===`fork`||e.kind===`wormhole`&&!e.prologue)&&r.push(t)}return t(e,n)}}setHolo(e){this.holoOn=!!e;try{localStorage.setItem(mb,this.holoOn?`1`:`0`)}catch{}this.holo.setOn(this.holoOn),this.ui.setHolo(this.holoOn),this.holoOn?this.selected>=0&&this.selectByName(this._bodyName(this.world.bodies[this.selected]),!0,{centre:!1}):(this._closeCard(!1),this._touchPop=-1)}setProjects(e){this.projects.clear();for(let t of e)t&&typeof t.repo==`string`&&this.projects.set(t.repo,t);this._cardName&&this.world.login===L6&&this._openCard(this._cardName,this.selected,this._cardPhys)}_openCard(e,t,n){let r=this.world.login,i=r===L6&&!this.world.isPrologue,a=t>=0?this.world.bodies[t]:null,o=a&&a.repo||{},s=i?this.projects.get(e):null,c=i&&this.ui.byName.get(e)||o,l=n?{r:n.orbitRadius,v:n.orbitalSpeed,clock:n.clockRate}:null,u=o.full||`${r}/${e}`,d=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`||typeof e==`number`).map(String):[],f;if(a&&a.kind===`wormhole`)f=this._wormholeCard(a);else if(s){let t=!!s.classified;f={name:typeof s.name==`string`&&s.name?s.name:e,kicker:t?`Project / restricted`:`Project`,status:typeof s.status==`string`?s.status:``,sub:t?`${L6} / ${`█`.repeat(8)}`:`${u}${c.language?` · `+c.language:``}`,color:s.color,classified:t,desc:typeof s.desc==`string`?s.desc:``,stack:d(s.stack),branches:d(s.branches).length?d(s.branches):d(c.branches),links:Array.isArray(s.links)?s.links:[],science:l}}else{let t=c.language||c.lang||``,n=c.url||c.html_url||`https://github.com/`+u;f={name:e,kicker:c.fork||a&&a.kind===`fork`?`Fork`:`Repository`,status:c.stars||c.sg?`${c.stars||c.sg} stars`:``,sub:[u,t].filter(Boolean).join(` · `),desc:c.description||c.d||``,stack:[],branches:d(c.branches||c.moons),branchCount:Number.isFinite(c.branchCount)?c.branchCount:null,links:[{label:`Code on GitHub`,href:n},c.homepage?{label:`Live site`,href:c.homepage}:null].filter(Boolean),science:l}}f.fly=this.mode===`explore`&&t>=0,f.nav=a&&(a.kind===`planet`||a.kind===`fork`||a.kind===`wormhole`)&&!this.world.isPrologue?{warp:!!this._warpApi()}:null,this._cardName=e,this._cardPhys=n,this.holo.open(f)}_closeCard(e=!0){let t=!!this._cardName;this._cardName=null,this._cardPhys=null,this.holo&&this.holo.close(),A6&&e&&(t||e===!0)&&this.revealed&&window.parent.postMessage({type:`ramnet:deselected`},location.origin)}_centreOn(e){this._centre={index:e,aligned:!1},this._fly=null}_centreStep(e,t){let n=this._centre,r=n&&this.world.bodies[n.index];if(!r||this._travel||this._prologue){this._centre=null;return}let i=1-Math.exp(-Math.min(e,.1)*gb),a=t&&this.mode===`chase`,o=a?this.ship.position:this.camera.position,s=Db.copy(r.position).sub(o),c=s.length();if(c<1e-6)return;s.multiplyScalar(1/c);let l=!a&&this._rings.find(e=>e.index===n.index);l&&(kb.set(l.x/window.innerWidth*2-1,1-l.y/window.innerHeight*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),kb.dot(s)>.5&&s.copy(kb));let u=Ob.set(0,0,-1).applyQuaternion(a?this.ship.quaternion:this.camera.quaternion);n.aligned=u.dot(s)>Math.cos(1.5*Math.PI/180);let d=Math.acos(Oe.clamp(u.dot(s),-1,1));if(d*i>_b*Math.min(e,.1)&&(i=_b*Math.min(e,.1)/d),t)yb.setFromUnitVectors(u,s),bb.set(0,0,0,1).slerp(yb,i),this.ship.quaternion.premultiply(bb).normalize();else{let e=Math.atan2(-s.x,-s.z),t=Math.asin(Oe.clamp(s.y,-1,1));this.fly.yaw=wb(this.fly.yaw,e,i),this.fly.pitch+=(Oe.clamp(t,-1.55,1.55)-this.fly.pitch)*i}}flyTo(e){let t=this._bodyIndex(e);if(t<0)return;this.mode!==`explore`&&this.setMode(`explore`);let n=new E().setFromQuaternion(this.camera.quaternion,`YXZ`);this._fly={index:t,t:0,t0:performance.now(),from:{pos:this.camera.position.clone(),yaw:this.fly.yaw,pitch:n.x}},this.fly.velocity.set(0,0,0)}_flyStep(){let e=this._fly,t=this.world.bodies[e.index];if(!t){this._fly=null;return}e.t=(performance.now()-e.t0)/1e3;let n=Cb(Math.min(1,e.t/j6)),r=Db.copy(t.position).negate().normalize(),i=Ob.copy(t.position).addScaledVector(r,M6*t.radius),a=this.camera.position.copy(e.from.pos).lerp(i,n),o=kb.copy(t.position).sub(a),s=o.length()||1,c=Math.atan2(-o.x,-o.z),l=Math.asin(Oe.clamp(o.y/s,-1,1));this.fly.velocity.set(0,0,0),this.fly.setPose(a,wb(e.from.yaw,c,n),e.from.pitch+(l-e.from.pitch)*n)}setSpin(e){this.world.setSpin(e),this.ui.setSpinValue(e)}goHome(){return this.travel(L6)}travel(e,t={}){if(this._prologue&&!t.prologue&&!this._travel&&this.skipPrologue(),this._travel||!e||e===this.world.login)return!1;let n=this._travel={login:e,phase:`dive`,t:0,s:0,mul:1,dim:1,ready:!1,failed:null,body:null,from:null,q0:null,look:null,loading:!1,prologue:!!t.prologue,k0:t.k0||0};this.travelPhases=[`dive`],this.ui.setTravelError(null),this._fly=null,this._lostShown=!1;let r=this.mode===`explore`?this.camera.position:this.ship.position,i=1/0;for(let t of this.world.bodies){if(t.kind!==`wormhole`)continue;let a=t.login===e?-1:t.position.distanceTo(r);a<i&&(i=a,n.body=t)}if(this.mode===`explore`){let e=new E().setFromQuaternion(this.camera.quaternion,`YXZ`);n.from={pos:this.camera.position.clone(),yaw:this.fly.yaw,pitch:e.x}}else n.from={pos:this.ship.position.clone()},n.q0=this.ship.quaternion.clone(),n.look=this.ship.quaternion.clone();return n.body||(n.ahead=new m(0,0,-1).applyQuaternion(this.mode===`explore`?this.camera.quaternion:this.ship.quaternion).multiplyScalar(40).add(n.from.pos)),this.world.hasSystem(e)?n.ready=!0:(n.loading=!0,(this.galaxy.full?Promise.resolve():this.galaxy.ensureFull().catch(()=>{})).then(()=>this.world.hasSystem(e)?(n.ready=!0,null):Hy(e).then(e=>{Uy(this.world.galaxy,e),n.ready=!0})).catch(e=>{n.failed=e})),!0}_travelPose(e){let t=this._travel,n=t.body,r=Ob;n?r.copy(n.position).sub(t.from.pos).normalize().multiplyScalar(-1.1*n.radius).add(n.position):r.copy(t.ahead);let i=n?n.position:t.ahead;if(this.mode===`explore`){let n=this.camera.position.copy(t.from.pos).lerp(r,e),a=kb.copy(i).sub(n),o=a.length()||1,s=Math.atan2(-a.x,-a.z),c=Math.asin(Oe.clamp(a.y/o,-1,1));this.fly.velocity.set(0,0,0),this.fly.setPose(n,wb(t.from.yaw,s,e),t.from.pitch+(c-t.from.pitch)*e)}else{let n=this.ship;n.position.copy(t.from.pos).lerp(r,e),n.lookAt(i),t.prologue&&n.quaternion.multiply(jb),t.look.copy(n.quaternion),n.quaternion.copy(t.q0).slerp(t.look,e),this.flight.positionOut[0]=n.position.x,this.flight.positionOut[1]=n.position.y,this.flight.positionOut[2]=n.position.z}}_startPose(e){this.mode===`explore`?(this.fly.velocity.set(0,0,0),this.fly.setPose(Db.set(0,6,38).multiplyScalar(e),0,Math.atan2(-6,38))):(this.ship.velocity.set(0,0,0),this.ship.position.set(0,4,40).multiplyScalar(e),this.ship.lookAt(Db.set(0,0,0)))}_swapSystem(e,t){if(this.world.setSystem(e),(this.selected>=0||this._cardName)&&this._closeCard(),this.selected=-1,this._centre=null,this._touchPop=-1,this.hoverId=-1,this.tags=[],this._fly=null,this.ui.setSystem(e,this._repoList()),this.ui.setSpinValue(Ca.get(`spin`)),this.ui.setHomeVisible(e!==L6),this.setCourse(null,!0),this.flight.respawn(),this._hasPrevShip=!1,this._tideLive=!1,xd(),this.fly.setPose(new m(0,6,38),0,Math.atan2(-6,38)),this._startPose(.5),t){this.cockpit&&(this.cockpit.screens.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen());return}let n=`jumped to ${e}`;if(this._jumps.push(n),this._jumps.length>20&&this._jumps.shift(),this.cockpit){let t=this.cockpit.screens;t.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen(),t.mars.say(`Arrived at ${e}.`),t.mars.push(n)}}_travelFailed(e){let t=e.failed,n=t&&t.code===`rate_limited`?Wy(t):t&&t.code===`not_found`?`${e.login} is not on GitHub.`:`Could not reach ${e.login}. Try again in a moment.`;this.ui.setTravelError(n),this.cockpit&&this.cockpit.screens.mars.say(n,`warn`),this._wormBlock=e.login,e.phase=`abort`,e.t=0,e.s0=e.s,e.d0=e.dim,this.travelError=n}_travelStep(e){let t=this._travel;if(!t)return;let n=e=>{t.phase=e,t.t=0,this.travelPhases.push(e)};if(t.failed&&t.phase!==`abort`&&t.phase!==`emerge`&&this._travelFailed(t),t.t+=e,t.phase===`dive`){let e=Math.min(1,t.t/G6);t.s=t.k0?(3-2*e)*e*e+t.k0*e*(1-e)*(1-e):Cb(e),t.mul=1-.55*t.s;let r=Math.max(0,(t.t/G6-.65)/.35);t.dim=1-.65*Math.min(1,r),this._travelPose(t.s),t.t>=G6&&t.ready&&(n(`throat`),t.mul=Y6,t.dim=X6,this._swapSystem(t.login,t.prologue))}else if(t.phase===`throat`)this._startPose(.5),t.t>=K6&&n(`emerge`);else if(t.phase===`emerge`){let e=Math.min(1,t.t/q6),n=Cb(e);t.mul=Y6+.55*n,t.dim=X6+.65*Math.min(1,e/.4),this._startPose(.5+.5*n),e>=1&&(t.mul=1,t.dim=1,this.travelPhases.push(`done`),this._travel=null,this._startPose(1),this._travelEnded(!1))}else if(t.phase===`abort`){let e=Math.min(1,t.t/J6);t.s=t.s0*(1-Cb(e)),t.mul=1-.55*t.s,t.dim=1-(1-t.d0)*(1-e),this._travelPose(t.s),e>=1&&(this.travelPhases.push(`aborted`),this._travel=null,this._travelEnded(!0))}}_wormholeCheck(){if(this._travel||this._prologue||this.flight.state===`lost`){this._wormPrev=null;return}let e=this.ship.position,t=this._wormPrev&&this._wormPrev.login===this.world.login&&this._wormPrev.p.distanceTo(e)<1e4?this._wormPrev:null,n=this.world.bodies;for(let r=0;r<n.length;r++){let i=n[r];if(i.kind!==`wormhole`)continue;let a=t&&t.b[r]&&t.b[r].login===i.login?t.b[r].p:i.position,o=kb.copy(t?t.p:e).sub(a),s=Ab.copy(e).sub(i.position),c=Ob.copy(s).sub(o),l=Math.max(c.lengthSq(),1e-12),u=Math.min(1,Math.max(0,-o.dot(c)/l)),d=Db.copy(o).addScaledVector(c,u).length();if(i.login===this._wormBlock)d>2.5*i.radius&&(this._wormBlock=``);else if(d<rb*i.radius){this._wormPrev=null,this.travel(i.login);return}}let r=this._wormPrev||={login:``,p:new m,b:[]};r.login=this.world.login,r.p.copy(e),r.b.length=n.length;for(let e=0;e<n.length;e++){let t=n[e];if(t.kind!==`wormhole`){r.b[e]=null;continue}let i=r.b[e]||(r.b[e]={login:``,p:new m});i.login=t.login,i.p.copy(t.position)}}_enterPrologue(){this.world.setPrologue();let e=this.world.prologue,t=new m(...e.camera),n=new m(...e.wormhole.position),r=Db.copy(n).sub(t),i=r.length();r.normalize();let a=n.clone().addScaledVector(r,-6*e.wormhole.radius),o=a.distanceTo(t),s=Math.max(i-o-1.1*e.wormhole.radius,1),c=Math.min(2,2*o/ib*G6/s),l=new m(...e.look);this.mode===`explore`&&window.innerWidth<.8*window.innerHeight&&l.sub(t).applyAxisAngle(new m(0,1,0),-ob).add(t),this._prologue={phase:`wait`,t:0,c0:t,end:a,look0:l,worm:n,k0:c,skipped:!1,pos:new m,look:new m},this.flight.setPose({world:e.camera,observer:`static`}),this._prologuePose(t,this._prologue.look0),this.ui.setSkip(!0)}_startPrologue(){let e=this._prologue;e&&e.phase===`wait`&&this.revealed&&(!A6||this._hostResumed)&&(e.phase=`drift`,this._postPrologue(`start`))}_prologueStep(e){let t=this._prologue;if(!t||t.phase===`dive`)return;t.phase===`drift`&&(t.t+=e);let n=Math.min(1,t.t/ib);t.pos.copy(t.c0).lerp(t.end,n*n),t.look.copy(t.look0).lerp(t.worm,Cb(n)),this._prologuePose(t.pos,t.look),n>=1&&(t.phase=`dive`,this.travel(L6,{prologue:!0,k0:t.k0}),this._postPrologue(`dive`))}_prologuePose(e,t){if(this.mode===`explore`){let n=kb.copy(t).sub(e),r=n.length()||1;this.fly.velocity.set(0,0,0),this.fly.setPose(e,Math.atan2(-n.x,-n.z),Math.asin(Oe.clamp(n.y/r,-1,1)))}else{let n=this.ship;n.velocity.set(0,0,0),n.position.copy(e),n.lookAt(t),n.quaternion.multiply(jb);let r=this.flight.positionOut;r[0]=e.x,r[1]=e.y,r[2]=e.z}}get prologuePhase(){return this._prologue?this._prologue.phase:null}skipPrologue(){let e=this._prologue;return e?(e.skipped=!0,this._travel&&(this._travel=null,this.travelPhases.push(`skipped`)),this.world.isPrologue&&this._swapSystem(L6,!0),this._startPose(1),this._travelEnded(!1),!0):!1}_endPrologue(){let e=this._prologue;this._prologue=null,this.ui.setSkip(!1),this._postPrologue(`done`,e.skipped)}_postPrologue(e,t){if(!A6)return;let n={type:`ramnet:prologue`,phase:e};t&&(n.skipped=!0),window.parent.postMessage(n,location.origin)}onReturn(){if(this._travel&&!this._prologue)return;this._prologue&&this.skipPrologue(),this.cockpit&&this.cockpit.walking&&(this.cockpit.setWalking(!1,`helm`),this.ui.setWalking(!1),this.ui.setScience(!1)),this._centre=null,this._fly=null,this.flight.respawn(),this.orbit.reset(),this.ship.velocity.set(0,0,0),this.ship.position.set(0,4,40),this.ship.lookAt(new m(0,0,0)),this._lostShown=!1,this._hasPrevShip=!1;let e=this._modeBeforeStretch||this._plungeFrom||this.mode;this._modeBeforeStretch=null,this._plungeFrom=null,this._stretchSeen=!1,this._tideLive=!1,xd(),this.setMode(e),e===`explore`&&(this.fly.velocity.set(0,0,0),this.fly.setPose(new m(0,6,38),0,Math.atan2(-6,38)),this._havePrevCam=!1),this.ui.setMode(e===`explore`?`explore`:`ship`)}async pickAt(e,t){let n=this.post.traceSize(new k);return this.trace.setCursor(e*n.x/window.innerWidth,t*n.y/window.innerHeight),await this.trace.pick()??-1}_pointerAt(e,t){return e.walking&&this.input.locked?[window.innerWidth/2,window.innerHeight/2]:[t.clientX,t.clientY]}_bindPointer(e){this._holoTableBind(e),e.addEventListener(`click`,e=>{this.mode===`chase`&&e.pointerType!==`touch`&&((this.holoShown?this.holo.ringAt(e.clientX,e.clientY):-1)>=0?this._sceneTap(e.clientX,e.clientY,!1):this.input.requestLock())});let t=()=>this.mode===`cockpit`&&this.cockpit;e.addEventListener(`pointerdown`,n=>{let r=t();if(!r||n.pointerType===`touch`&&!n.isPrimary)return;if(r.walking&&!this.input.locked&&n.pointerType===`mouse`){this.input.requestLock();return}if(this._navDotClick(r,n))return;try{e.setPointerCapture(n.pointerId)}catch{}r.touch=n.pointerType===`touch`;let[i,a]=this._pointerAt(r,n);r.pointerDown(i,a,window.innerWidth,window.innerHeight,n.button)}),e.addEventListener(`pointermove`,n=>{let r=t();if(!r||n.pointerType===`touch`&&!n.isPrimary)return;let[i,a]=this._pointerAt(r,n),o=r.pointerMove(i,a,window.innerWidth,window.innerHeight).cursor||``;this._ckScreen=o===`pointer`||!!r.down,this._ckCursor=o,e.style.cursor=o===`grab`&&this.hoverId>=0?`pointer`:o}),e.addEventListener(`pointerup`,e=>{let n=t();if(!n||e.pointerType===`touch`&&!e.isPrimary)return;if(this._navDot){this._navDot=!1;return}let[r,i]=this._pointerAt(n,e),a=n.pointerUp(r,i,window.innerWidth,window.innerHeight,e.button);a.action?this._cockpitAction(a.action):a.empty&&this._sceneTap(r,i,e.pointerType===`touch`)}),e.addEventListener(`wheel`,e=>{let n=t(),r=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1);n&&n.wheel(e.clientX,e.clientY,e.deltaY,window.innerWidth,window.innerHeight,{px:r,pinch:e.ctrlKey})&&e.preventDefault()},{passive:!1}),window.addEventListener(`keydown`,e=>{e.code!==`Escape`||this._prologue||t()&&t().escape()||this._cardName&&!(this.ui.mode===`explore`&&this.ui.selected)&&this.selectByName(null)}),e.addEventListener(`pointerdown`,e=>{e.button===0&&(this._down={x:e.clientX,y:e.clientY})}),e.addEventListener(`pointerup`,e=>{let t=this._down;if(this._down=null,e.button!==0||!t||this.mode===`cockpit`||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=N6)return;let n=e.pointerType===`touch`;this.mode===`explore`&&this.ui.mode===`explore`?this._sceneTap(e.clientX,e.clientY,n):this.mode===`chase`&&n&&this.ui.mode===`ship`&&this._sceneTap(e.clientX,e.clientY,!0)}),e.addEventListener(`pointermove`,e=>{this._hoverXY=e.buttons||e.pointerType===`touch`?null:[e.clientX,e.clientY]}),e.addEventListener(`pointerleave`,()=>{this.cockpit&&this.cockpit.pointerLeave(),this._hoverXY=null,this.hoverId=-1,this._pickHover=-1,e.style.cursor=``})}async _planetAt(e,t){let n=this.holoShown?this.holo.ringAt(e,t):-1;if(n<0&&this.mode===`explore`){this._clickBusy=!0;try{n=await this.pickAt(e,t)}finally{this._clickBusy=!1}let r=this.world.bodies[n];r&&r.kind===`moon`&&(n=r.parent)}let r=this.world.bodies[n];return r&&(r.kind===`planet`||r.kind===`fork`||r.kind===`wormhole`)&&!r.prologue?n:-1}async _sceneTap(e,t,n){if(!this.holoShown&&this.mode!==`explore`)return;let r=await this._planetAt(e,t);if(n&&this.holoShown){if(r>=0&&r!==this._touchPop&&r!==this.selected){this._touchPop=r;return}if(this._touchPop=-1,r<0)return}r<0?(this.selected>=0||this._cardName)&&this.selectByName(null):(this.selectByName(this._bodyName(this.world.bodies[r])),!A6&&!this.holoOn&&this.mode===`explore`&&this.ui.revealForSelection())}_hoverStep(){let e=this._hoverXY,t=e&&this.holoShown&&!this.input.locked&&!(this.mode===`cockpit`&&this._ckScreen)?this.holo.ringAt(e[0],e[1]):-1,n=performance.now(),r=this._ringHold;t>=0?this._ringHold={i:t,t:n,x:e[0],y:e[1]}:e&&r&&n-r.t<300&&Math.hypot(e[0]-r.x,e[1]-r.y)<4&&(t=r.i);let i=this.mode===`explore`&&this.ui.mode===`explore`;this.hoverId=t>=0?t:i?this._pickHover??-1:-1,e&&!i&&this.mode===`cockpit`&&!this._ckScreen&&(this.engine.canvas.style.cursor=this.hoverId>=0?`pointer`:this._ckCursor||``),e&&this.mode===`chase`&&!this.input.locked&&(this.engine.canvas.style.cursor=this.hoverId>=0?`pointer`:``),!e||this._hoverBusy||this._clickBusy||!i?i?t>=0&&(this.engine.canvas.style.cursor=`pointer`):this._pickHover=-1:this.engine.frame%P6?t>=0&&(this.engine.canvas.style.cursor=`pointer`):(this._hoverBusy=!0,this.pickAt(e[0],e[1]).then(e=>{this._hoverBusy=!1;let t=e>=0?this.world.bodies[e]:null;this._pickHover=this._hoverXY?t&&t.kind===`moon`?t.parent:e:-1;let n=this.world.bodies[this._pickHover];this.engine.canvas.style.cursor=this.hoverId>=0||n&&!n.prologue?`pointer`:``}))}setRenderScale(e){this.renderScale=Oe.clamp(Math.round(e*20)/20,f6,p6),this.post.setScale(this.renderScale)}_installEnvProbe(e){let t=e.get(`probe`);if(t===`0`||t===`off`)return;let n=!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches),r=Number(t),i=r>=32&&r<=512&&!(r&r-1)?r:n?64:128;this.envProbe=new fo({trace:this.trace,size:i,facesPerStep:n?1:2,interval:n?2:.5}),this._probeBase=this.envProbe.interval,this._probeAt=null,this._probeKey=``,this.envProbe.install()}_envProbeFrame(e,t,n){let r=this.envProbe;if(!r)return;if(!t){this._probeAt=null;return}let i=Jn.fields.cameraPos.value,a=Jn.fields.origin.value,o=i.x+a.x,s=i.y+a.y,c=i.z+a.z,l=this.trace.params.fields,u=l.starMode.value+`|`+l.bodyCount.value+`|`+ +!!this.world.isPrologue,d=!this._probeAt||u!==this._probeKey;if(this._probeAt){let e=this._probeAt,t=Math.max(Math.hypot(e[0],e[1],e[2]),2);Math.hypot(o-e[0],s-e[1],c-e[2])>.2*t&&(d=!0)}this._probeAt=[o,s,c],this._probeKey=u,r.interval=n>4?this._probeBase*.25:this._probeBase,r.update(e,d)}get quality(){return{rung:this._rung,dpr:this.engine.renderScale,scale:this.renderScale,steps:this.trace.maxStepsRest}}_initQuality(e){let t=e.has(`dpr`)?Number(e.get(`dpr`))||1:Math.min(window.devicePixelRatio||1,2);this._ladder=w6(t),this._applyRung(0)}_applyRung(e){let t=this._ladder[e];this._rung=e,t.dpr!==this.engine.renderScale&&this.engine.setRenderScale(t.dpr),t.scale!==this.renderScale&&this.setRenderScale(t.scale),this.trace.maxStepsRest=t.rest,this.trace.maxStepsMoving=t.moving}setMode(e){let t=this.mode;this.mode=e,this._fly=null;let n=this.camera;if(e===`explore`){if(n.fov=60,n.near=.01,n.far=5e3,n.updateProjectionMatrix(),this.ship.setView(`external`),t!==`explore`){let e=new E().setFromQuaternion(n.quaternion,`YXZ`);this.fly.velocity.set(0,0,0),this.fly.setPose(n.position,e.y,e.x)}}else this.shipCamera.setMode(e);this.fly.enabled=e===`explore`,this.shipRenderer.enabled=e!==`explore`,e===`explore`&&(this._plungeFrom=null),this._havePrevCam=!1,this.shipControl.mouseSteer=e!==`cockpit`,e!==`chase`&&document.pointerLockElement&&document.exitPointerLock(),e===`cockpit`&&(this._ensureCockpit(),this._startFeed(),A6||this.marsVoice.enter()),this.cockpit&&this.cockpit.setActive(e===`cockpit`),this.marsChat&&e!==`cockpit`&&this.marsChat.close(),this.input.consumeLook(),this.ui&&this.ui.setView(e),this.ui&&this.ui.setWalking(!!this.cockpit&&this.cockpit.walking),this.ui&&(this.ui.mode===`explore`||this.ui.mode===`ship`)&&this.ui.setMode(e===`explore`?`explore`:`ship`)}setWalking(e,t=`auto`){let n=this.cockpit;n&&this.mode===`cockpit`&&(n.setWalking(e,t),n.walking?this.input.requestLock():document.pointerLockElement&&document.exitPointerLock(),this.input.consumeLook(),this.ui&&(this.ui.setWalking(n.walking),this.ui.setScience(this.atScience)),this.atScience&&this._ensureScience())}get atScience(){let e=this.cockpit;return this.mode===`cockpit`&&!!e&&e.active&&!e.walking&&e.station===`science`}_ensureScience(){let e=this.cockpit;if(!e||this._sciLoading||e.science)return;this._sciLoading=!0;let t=db[`./science/ScienceDeck.js`];(t?t().then(e=>new e.ScienceDeck(this)):Promise.resolve(new n4)).catch(e=>(console.error(`science deck:`,e),new n4)).then(t=>{this.science=t;for(let n of e.mountScience(t))this.post.screens.add({mesh:e.meshes[n],quad:e.quads[n],texture:e.tex[n]});t.setActive(e.scienceNear)})}_scienceFrame(){let e=this.cockpit,t=e.scienceNear;t&&!e.science&&this._ensureScience(),this.science&&t!==this._sciActive&&this.science.setActive(t),this._sciActive=t,this.ui&&this.ui.setScience(this.atScience)}setLabels(e){this.labels=!!e;try{localStorage.setItem(lb,this.labels?`1`:`0`)}catch{}this.ui&&this.ui.setLabels(this.labels),this.labels||(this.tags=[])}cycleMode(){this.setMode({explore:`chase`,chase:`cockpit`,cockpit:`explore`}[this.mode])}_frame(e){this._sdt=this._sdt?this._sdt+(e-this._sdt)*O6:e,this._sdt=Oe.clamp(this._sdt,E6,D6);let t=this._sdt;this._fovBase!==null&&(this.camera.fov=this._fovBase,this._fovBase=null),this._manual=this.engine.frame===this._seenFrame,this._seenFrame=this.engine.frame,o.beginFrame(),Jn.fields.frameIndex.value=o.frame,Zn.dt.value=t,Zn.time.value+=t;let n=document.activeElement,r=!!n&&(n.tagName===`INPUT`&&n.type!==`range`||n.tagName===`TEXTAREA`||n.isContentEditable),i=this.ui.mode;this.input.enabled=!r&&i!==`galaxy`&&i!==`lost`&&!this._travel&&!this._prologue,this.input.hit(`KeyC`)&&this.cycleMode(),this.input.hit(`KeyL`)&&this.setLabels(!this.labels),this.input.hit(`KeyO`)&&this.setHolo(!this.holoOn);for(let[e,t]of W6)this.input.hit(e)&&this.mode!==t&&this.setMode(t);(this.input.hit(`Digit0`)||this.input.hit(`Numpad0`))&&this.world.login!==L6&&this.goHome();let a=!1;for(let e=0;e<Sb.length;e++)if(this.input.down(Sb[e])){a=!0;break}if(this._fly&&(a||Math.abs(this.input.look.x)+Math.abs(this.input.look.y)>0)&&(this._fly=null),this._centre){let e=Math.abs(this.input.look.x)+Math.abs(this.input.look.y)>vb,t=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`].some(e=>this.input.down(e)),n=this.mode===`cockpit`&&this.cockpit&&this.cockpit.down&&this.cockpit.down.moved>=N6;(e||n||(this.mode===`explore`?a:t)||this.input.dolly||this.input.pan.x||this.input.pan.y)&&(this._centre=null)}let s=this.flight.speedC;this._moving=a||!!this._fly||this.fly.velocity.lengthSq()>.01||Math.abs(s-this._prevSpeedC)>1e-5,this._prevSpeedC=s,this._moving&&(this._lastMoveT=performance.now()),this._centre&&this.mode===`explore`&&this._centreStep(t,!1),this.fly.update(t),this._fly&&this._flyStep(),this._plungeCheck(),this.mode!==`explore`&&(this.input.consumeDolly(),this.input.consumePan());let c=this.mode!==`explore`;c&&this.ship.velocity.set(0,0,0);let l=this.mode===`cockpit`&&!!this.cockpit&&this.cockpit.walking,u=this.atScience;if(this._orbitFrame(t,c,l,u),this._navFrame(t,l),this._throttleFrame(t,c,l||u),this._warpFrame(c,l),this.shipControl.cmd=this.thrustCmd,this.shipControl.update(t,c&&!l&&!u),this._orbitSteer(t),this._centre&&c&&this._centreStep(t,!0),c&&!this._travel&&!this._prologue&&this._flightStep(t),this._prologueStep(t),this._travelStep(t),c&&this._wormholeCheck(),this._tideFrame(),this._audioFrame(t,c),this.ui.setZoom(this.mode===`cockpit`&&this.cockpit.zoomName!==null),this._zoomPost(),c){if(this.mode===`cockpit`){if(this.input.hit(`KeyF`)&&this.setWalking(!this.cockpit.walking),this.cockpit.walking){let e=this.input,n=this._holoTableLook(e.consumeLook());this.cockpit.walkStep(t,+!!e.down(`KeyW`)-!!e.down(`KeyS`),+!!e.down(`KeyD`)-!!e.down(`KeyA`),e.down(`ShiftLeft`)||e.down(`ShiftRight`),e.locked?n.x:0,e.locked?n.y:0)}this._cockpitFeed(t),this._scienceFrame(),this.cockpit.update(t),this._navSitFrame(t),this._holoTableFrame(t)}this.shipCamera.update(t)}this._cameraFrame(c,t),uf(this.world.isPrologue?Db.copy(this.ship.position).setLength(sb):this.ship.position),this.post.cabinView=c&&this.ship.view===`cockpit`,this.post.beginFrame(),this.cabinLights&&this.cabinLights.update(t,{ship:this.ship,camera:this.camera,on:this.ship.view===`cockpit`,doors:this.ship.doors,ledsOn:this.cockpit.screens.ghz.near});let d=this.post.internalSize(this._v),f=c&&!this._travel&&!this._prologue?this.flight.warpNow:this.warp;this.clockPaused||(this.timeM+=t*k6*f*(c?this.flight.dtdtau:1)),this.world.update(t,this.timeM),this.post.renderTrace(this.trace),this._envProbeFrame(t,c,f),this.shipRenderer.render(this.camera,d.x,d.y),this.tagPass.setSource(this.trace.hitTexture||null),this.tagPass.setDepth(this.trace.depthStore,this.post.tagSceneDepth()),this.tagPass.record(d.x,d.y,this.world.bodies.length),this._hoverStep(),this._hudFrame(t,c,d),this.post.render(),this.post.endFrame(),o.submit(),this.input.endFrame(),this._trackGpu(e)}_hudFrame(e,t,n){let r=this.ui,i=this.camera,a=this.flight,o=r.mode,s={mode:`none`,hidden:r.hidden};if(t)a.state===`lost`&&o!==`lost`&&!this._lostShown&&(this._lostShown=!0,r.showLost({shipClock:a.shipClock,cause:a.lostCause})),o===`ship`?(this.tags=this.labels||this._holoWanted()?this._tagFrame(e,n):[],this.labels||(this.tags=[]),s={mode:`ship`,hidden:r.hidden,ship:this._shipState(e),tags:this.tags}):this.tags=[];else{let t=i.position,a=aa(Ji([t.x,t.y,t.z])),c=a<1?Math.sqrt(1-a):1/Math.sqrt(1+a),l=t.length(),u=Math.round(l*10),d=Math.round(c*1e3);(u!==this._readD||d!==this._readC)&&(this._readD=u,this._readC=d,this.readouts={distance:l,clockRate:c},r.setReadouts(this.readouts)),o===`explore`?(this.tags=this.labels||this._holoWanted()?this._tagFrame(e,n):[],this.labels||(this.tags=[]),s={mode:`explore`,hidden:r.hidden,tags:this.tags,chevron:this.labels?this._chevron():null}):this.tags=[]}t||(this._lostShown=!1),s.exact=this._manual,this.hud.tagLayer.holo=this.holoShown,this.hud.draw(s),this._holoFrame(e)}_holoWanted(){let e=this.ui.mode;return this.mode===`cockpit`&&this.cockpit&&this.cockpit.zoomName!==null?!1:this.holoOn&&this.revealed&&!this._prologue&&!this._travel&&!this.world.isPrologue&&(e===`explore`||e===`ship`)&&(this.mode===`explore`||this.flight.state!==`lost`)}_holoFrame(e){let t=this._holoWanted();if(t!==this.holoShown&&(this.holoShown=t,t||(this._touchPop=-1)),!t&&!this.holo.visible)return;let n=this._holoF||={tagged:new Set,lens:[0,0]};n.show=t,n.dt=e,n.camera=this.camera,n.width=window.innerWidth,n.height=window.innerHeight,n.lens=this.lens||n.lens,n.bodies=this.world.bodies,n.center=this.world.center,n.rings=this._rings,n.selected=this.selected,n.target=this._courseIdx;let r=this.mode===`cockpit`&&this.cockpit?this.cockpit.navHover():null;n.hover=r?r.index:this.hoverId,n.tagged.clear();for(let e of this.tags)n.tagged.add(e.index);if(n.avoid=this.mode===`cockpit`?this._panelRects().concat(this._cockpitRects()):this._panelRects(),n.glass=this.mode===`cockpit`?this.cockpit:null,n.clip=this.mode===`cockpit`&&this.cockpit?this.cockpit.windowPolygon(n.width,n.height,this.camera.fov,this._winPoly||=[]):null,this.holo.el.toggleAttribute(`data-ship-touch`,this.mode!==`explore`&&this.ui._touch),this.holo.frame(n),!t)return;let i=r;if(i&&i.index!==this.selected&&this.world.bodies[i.index]){this.holo.hoverPopup({index:i.index,name:i.name,sub:i.sub,x:i.x,y:i.y,r:6,free:!0},!1);return}let a=this._touchPop>=0?this._touchPop:this.hoverId,o=this.world.bodies[a],s=o&&a!==this.selected&&(o.kind===`planet`||o.kind===`fork`||o.kind===`wormhole`)?this._rings.find(e=>e.index===a):null;s?this.holo.hoverPopup({index:a,name:this._bodyName(o),sub:this._popSub(o),x:s.x,y:s.y,r:Math.min(60,Math.max(8,s.r))},this._touchPop>=0):this.holo.hoverPopup(null)}_popSub(e){if(e.kind===`wormhole`){let t=this._destOf(e.login);return[`wormhole`,t.centre,t.planets?t.planets+` planets`:``].filter(Boolean).join(` · `)}let t=e.repo||{},n=this.world.login===L6?(this.ui.byName.get(t.name)||{}).language||t.lang:t.lang||t.language;return[e.kind===`fork`?`fork`:`planet`,n,`r `+e.params.orbitRadius.toFixed(1)+` M`].filter(Boolean).join(` · `)}_tagFrame(e,t){let n=this.camera,r=this._tagArgs||={internal:[0,0],lens:[0,0],name:e=>this._bodyName(e),sub:e=>this._bodySub(e)};r.dt=e,r.bodies=this.world.bodies,r.camera=n,r.selected=this.selected,r.hover=this.hoverId,r.width=window.innerWidth,r.height=window.innerHeight,r.internal[0]=t.x,r.internal[1]=t.y,r.lens=this.lens||r.lens;let i=this._panelRects();return r.avoid=this.mode===`cockpit`?i.concat(this._cockpitRects()):this.mode===`chase`?i.concat($4.shipAvoid(r.width,r.height)):i,this.tagPass.update(r)}_cockpitRects(){let e=this.cockpit,t=this.camera,n=this._ckRects||=[];if(n.length=0,!e||!e.quads)return n;t.updateMatrixWorld(),t.matrixWorldInverse&&t.matrixWorldInverse.copy(t.matrixWorld).invert();let r=window.innerWidth,i=window.innerHeight;for(let a of Object.keys(e.quads)){let o=e.quads[a],s=e.meshes[a];if(!o||!s)continue;s.updateWorldMatrix(!0,!1);let c=1/0,l=1/0,u=-1/0,d=-1/0,f=!1;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){if(Db.copy(o.center).addScaledVector(o.right,e*o.w/2).addScaledVector(o.up,n*o.h/2),s.localToWorld(Db),Ob.copy(Db).applyMatrix4(t.matrixWorldInverse).z>=-t.near*.5){f=!0;break}Db.project(t),c=Math.min(c,(Db.x*.5+.5)*r),u=Math.max(u,(Db.x*.5+.5)*r),l=Math.min(l,(.5-Db.y*.5)*i),d=Math.max(d,(.5-Db.y*.5)*i)}!f&&u>0&&c<r&&d>0&&l<i&&n.push([c-6,l-6,u+6,d+6])}return n}_chevron(){let e=this.selected,t=this.world.bodies[e];if(e<0||!t||this.ui.hidden||this.tags.some(t=>t.index===e)||!this._free)return null;let n=window.innerWidth,r=window.innerHeight,i=this._free,a=this.camera,o=Db.copy(t.position).applyMatrix4(a.matrixWorldInverse),s=o.z<0,c=a.projectionMatrix.elements,l=(c[0]*o.x+c[8]*o.z)/-o.z,u=(c[5]*o.y+c[9]*o.z)/-o.z;s||(l=-l,u=-u);let d=(l*.5+.5)*n,f=(.5-u*.5)*r,p=(i.l+i.r)/2,m=(i.t+i.b)/2,h=d-p,g=f-m;Math.hypot(h,g)<.001&&(h=1,g=0);let _=(i.r-i.l)/2,v=(i.b-i.t)/2,y=Math.min(_/Math.max(Math.abs(h),1e-6),v/Math.max(Math.abs(g),1e-6)),b=Math.hypot(h,g),x=Math.abs(h)*v>=Math.abs(g)*_?h<0?`left`:`right`:g<0?`top`:`bottom`;return{x:p+h*y,y:m+g*y,ax:h/b,ay:g/b,side:x,name:this._bodyName(t)}}_shipState(e){let t=this.flight,n=this.ship,r=this.camera,i=n.position;this._hasPrevShip&&e>0&&this._shipVel.copy(i).sub(this._prevShipPos).multiplyScalar(1/e),this._prevShipPos.copy(i),this._hasPrevShip=!0;let a=this.shipControl.forced?Math.max(0,this.shipControl.forced.throttle):Math.abs(this.thrustCmd.throttle);this._thrust+=(a-this._thrust)*(1-Math.exp(-e*5));let o=Db.set(0,0,-1).applyQuaternion(n.quaternion),s=Ob.set(1,0,0).applyQuaternion(n.quaternion),c=kb.copy(i).negate().normalize(),l=Math.atan2(c.dot(s),c.dot(o))*180/Math.PI,u=null,d=this._courseIdx>=0?this.world.bodies[this._courseIdx]:null;d&&(c.copy(d.position).sub(i).normalize(),u=this._courseS,u.name=this.course,u.bearingDeg=Math.atan2(c.dot(s),c.dot(o))*180/Math.PI);let f=null,p=1/0,m=null;for(let e of this.world.bodies){let t=Math.max(0,e.position.distanceTo(i)-e.radius);t<p&&(p=t,m=e)}m&&(f=this._nearest,f.name=this._bodyName(m),f.dist=p);let h=null;if(this._shipVel.length()>1e-4){let e=Db.copy(this._shipVel).normalize().multiplyScalar(100).add(r.position);if(Ob.copy(e).applyMatrix4(r.matrixWorldInverse).z<0){let t=e.project(r);h=this._fpm,h.x=(t.x*.5+.5)*window.innerWidth,h.y=(.5-t.y*.5)*window.innerHeight}}let g=this._shipS;return g.speedC=t.speedC,g.radiusM=t.radiusM,g.rHorizon=t.rHorizon,g.rSurface=t.rSurface,g.rPhoton=t.rPhoton,g.rIsco=t.rIsco,g.thrust=this._thrust,g.shipClock=t.shipClock,g.outsideClock=t.outsideClock,g.warn=t.warn,g.nearest=f,g.bearingDeg=l,g.course=u,g.tide=t.state===`stretching`?t.tide:null,g.fpm=h,g.cockpit=this.mode===`cockpit`,g.forecast=t.radiusM<15&&t.state===`flying`?t.escapeForecast(ub):null,g}_warpApi(){let e=this.timeWarp,t=this.orbit;return e&&typeof e.setAuto==`function`?t=>e.setAuto(t):t&&typeof t.setAutoWarp==`function`?e=>t.setAutoWarp(e):null}_navAuto(e,t){let n=this._bodyIndex(e),r=this.orbit.autopilot,i=this.orbit.target;if(n<0||this._prologue||this._travel)return;let a=r.active&&r.kind===`transfer`&&i&&i.index===n;if(a&&!!this._navWarp==!!t){this._navCancel();return}if(a){this._navSetWarp(t);return}this.selected!==n&&this.selectByName(e,!0,{centre:!1}),this._navPending={index:n,warp:!!t,t:0},this._navHint=null,this.mode===`explore`&&this.setMode(`cockpit`);let o=this.mode===`cockpit`?this.cockpit:null;o&&o.walking&&(this._navSit={eye:o.eye.clone(),q:o.headQuat.clone(),t:0},this.setWalking(!1,`helm`))}_navCancel(){this._navPending=null,this.orbit.active?this.orbit.action({op:`transfer`}):this.orbit.autopilot.cancel(`cancelled`),this._navEndWarp()}_navSetWarp(e){let t=this._warpApi();t?(this._navWarpPrev===void 0&&(this._navWarpPrev=!!(this.timeWarp&&this.timeWarp.auto)),t(!!e),this._navWarp=!!e):this._navWarp=!1}_navEndWarp(){let e=this._warpApi();e&&this._navWarpPrev!==void 0&&e(this._navWarpPrev),this._navWarpPrev=void 0,this._navWarp=!1}_navFrame(e,t){let n=this.orbit,r=n.autopilot,i=this._navPending;i&&(i.t+=e,n.active&&n.target&&n.target.index===i.index?(this._navPending=null,this._navSetWarp(i.warp),r.active&&r.kind===`transfer`||n.action({op:`transfer`}),r.active&&r.kind===`transfer`||this._navEndWarp()):i.t>3&&(this._navPending=null,this._navHint={index:i.index,text:this.flight.state===`flying`?`Take the helm ( F ) to engage the autopilot`:`The craft is not flying: respawn ( R ) first`}));let a=r.active&&r.kind===`transfer`;if(!a&&this._navWarpPrev!==void 0&&!this._navPending&&this._navEndWarp(),!this._cardName)return;let o=this._bodyIndex(this._cardName),s=a&&n.target&&n.target.index===o,c=s||this._navPending&&this._navPending.index===o?(s?this._navWarp:this._navPending.warp)?`warp`:`auto`:null,l=s?r.text||`Autopilot: transfer`:c?`Autopilot: taking the helm…`:``;this.holo.setNav({on:c,text:l,hint:this._navHint&&this._navHint.index===o?this._navHint.text:``}),t&&this.input.locked&&this.holoShown?this.holo.aimAt(window.innerWidth/2,window.innerHeight/2):this.holo.aimAt(null)}_navSitFrame(e){let t=this._navSit,n=this.cockpit;if(!t)return;if(t.t+=e/fb,t.t>=1||n.walking||!n.active){this._navSit=null;return}let r=t.t*t.t*(3-2*t.t);n.eye.lerpVectors(t.eye,n.eye,r);let i=n.headQuat.clone();n.headQuat.copy(t.q).slerp(i,r)}_navDotClick(e,t){return!e.walking||!this.input.locked||t.button!==0||!this.holoShown||!this.holo.clickAt(window.innerWidth/2,window.innerHeight/2)?!1:(this._navDot=!0,!0)}_destOf(e){let t=this.galaxy&&this.galaxy.accounts?this.galaxy.accounts.get(e):null,n=Tp(e,t,null),r=n.kind===`hole`?`Black hole`:`${n.temp<4e3?`Red`:n.temp<5500?`Orange`:n.temp<7500?`Yellow-white`:`Blue-white`} star`,i=t?(t.top||[]).length+(t.own||[]).length:0;return{kind:n.kind,centre:r,size:n.size,fw:n.fw,dp:n.dp,planets:i,extentM:n.kind===`hole`?n.diskOut:n.radius,known:!!t}}anomaliesList(){let e=this.mode===`explore`?this.camera.position:this.ship.position,t=[];if(!this.world.isPrologue)for(let n of this.world.bodies){if(n.kind!==`wormhole`||n.prologue)continue;let r=this._destOf(n.login),i=n.params,a=1/(i.orbitRadius**1.5+Ca.get(`spin`));t.push({kind:`wormhole`,login:n.login,name:n.login,size:r.size,fw:r.fw,centre:r.centre,planets:r.planets,here:!1,home:n.login===L6,distanceM:n.position.distanceTo(e),index:this.world.bodies.indexOf(n),position:[n.position.x,n.position.y,n.position.z],orbit:{radius:i.orbitRadius,tilt:i.orbitTilt,phase:i.orbitPhase,omega:a}})}t.sort((e,t)=>e.distanceM-t.distanceM);let n=this.galaxy,r=(n&&n.accounts?n.accounts.size:0)+`:`+(n&&n.full?1:0);if(!this._holes||this._holes.key!==r){let e=[],t=n&&n.accounts?[...n.accounts.keys()]:[];t.includes(L6)||t.push(L6);for(let n of t)if(Sp(n)){let t=this._destOf(n);e.push({kind:`hole`,login:n,name:n,size:t.size,fw:t.fw,centre:t.centre,planets:t.planets,home:n===L6})}e.sort((e,t)=>t.size-e.size||e.login.localeCompare(t.login)),this._holes={key:r,list:e}}let i=this.world.login;return t.concat(this._holes.list.map(e=>e.login===i?{...e,here:!0}:e))}canJump(e){return!!e&&this.revealed&&!this._prologue&&!this.world.isPrologue&&!this._travel&&e!==this.world.login}anomalyJump(e){return this.canJump(e)?(this._navPending=null,this.travel(e)):!1}anomalyTarget(e){return(e&&!this.world.isPrologue&&!this._travel?this._bodyIndex(e):-1)<0?!1:(this.selectByName(e),this.setCourse(e),!0)}_wormholeCard(e){let t=this._destOf(e.login),n=e=>(e||0).toLocaleString(`en-US`),r=t.extentM>0?t.extentM.toFixed(+(t.extentM<10)):``;return{name:e.login,title:`Wormhole to ${e.login}`,kicker:`Wormhole`,status:t.kind===`hole`?`black hole beyond`:``,sub:`${this.world.login} to ${e.login}`,desc:`A throat through to ${e.login}'s system${t.known?``:`, still uncharted`}. Fly into it, let the autopilot take you, or jump now.`,stack:[],branches:[],science:null,dest:[{label:`Centre`,value:t.centre},{label:`Planets`,value:t.known?n(t.planets):`?`},{label:`Followers`,value:n(t.fw)},r?{label:t.kind===`hole`?`Disk`:`Radius`,value:r,unit:`M`}:null,{label:`Deployed`,value:t.dp==null?`?`:n(t.dp)}].filter(Boolean),links:[{label:`Account on GitHub`,href:`https://github.com/`+encodeURIComponent(e.login)}],jump:!0}}_anomalyFeed(e){let t=this.cockpit&&this.cockpit.screens.worlds;if(!t||!t.setAnomalies)return;let n=this.galaxy,r=this.world.login+`|`+(n&&n.accounts?n.accounts.size:0)+`|`+(this._prologue||this.world.isPrologue?`P`:this._travel?`T`:this.revealed?``:`R`);if(this._anomT=(this._anomT||0)+e,r===this._anomKey&&(t.tab!==`anomalies`||this._anomT<.5))return;this._anomKey=r,this._anomT=0,t.setAnomalies(this.anomaliesList(),{locked:!!this._prologue||this.world.isPrologue||!!this._travel||!this.revealed});let i=this.selected>=0?this.world.bodies[this.selected]:null;i&&i.kind===`wormhole`&&t.selectAnomaly(i.login)}_orbitFrame(e,t,n,r=!1){let i=this.orbit,a=this._prologue||this.world.isPrologue?`the opening`:this._travel?`a jump`:n?`out of the pilot seat`:t?null:`the explore view`;Db.set(0,0,-1).applyQuaternion(this.ship.quaternion).toArray(this._noseA||=[0,0,-1]);let o=this._orbitCtx||={input:this.input,nameOf:e=>this._bodyName(this.world.bodies[e])};o.input=r?pb:this.input,o.active=!a,o.reason=a,o.timeM=this.timeM,o.spin=F.spin,o.nose=this._noseA,o.world=this.world,o.selected=this._prologue||this._travel?-1:this.selected,o.warp=this.flight.warpNow,i.update(e,o)}_timeWarpApi(){let e=this;return{levels:$p,get level(){return e.warpLevel},get now(){return e.warp},get auto(){return e.autoWarp},set(t){let n=1;for(let e of $p)e<=t&&(n=e);return e.warpLevel=n,n},setAuto(t){return e.autoWarp=!!t,e.autoWarp}}}_warpFrame(e,t){let n=this.input,r=!!(this._prologue||this._travel||this.world.isPrologue||this._fly||this.flight.state!==`flying`);r||(n.hit(`Period`)&&(this.warpLevel=i6(this.warpLevel,1)),n.hit(`Comma`)&&(this.warpLevel=i6(this.warpLevel,-1)),n.hit(`Slash`)&&(this.autoWarp=!this.autoWarp));let i=this.orbit,a=i.view||{},o=this.shipControl.forced,s=e&&!t&&((o?o.throttle:this.thrustCmd.throttle)!==0||!!(i.command&&i.command.throttle>0));this.warp=r6({level:this.warpLevel,auto:this.autoWarp&&e,autopilot:e?i.autopilot:null,flight:e?this.flight:null,timeRate:k6,nodeInS:e&&a.node?a.node.inS:NaN,encounterInS:e&&a.closest&&a.closest.encounter?a.closest.inS??NaN:NaN,thrusting:s,blocked:r}),this.flight.warp=e?this.warp:1}_throttleFrame(e,t,n){let r=this.input,i=this.thrustCmd,a=t&&!n&&!this._travel&&!this._prologue;a&&r.hit(`BracketRight`)&&this.setThrottle(Pb(this.throttleLevel,1)),a&&r.hit(`BracketLeft`)&&this.setThrottle(Pb(this.throttleLevel,-1)),this._pulseW=r.hit(`KeyW`)?U6:Math.max(0,this._pulseW-e),this._pulseS=r.hit(`KeyS`)?U6:Math.max(0,this._pulseS-e);let o=r.down(`KeyW`)||this._pulseW>0,s=r.down(`KeyS`)||this._pulseS>0,c=r.down(`ShiftLeft`)||r.down(`ShiftRight`);i.fine=!!r.caps&&!c,i.level=c?1:this.throttleLevel*(i.fine?V6:1),i.throttle=a?(!!o-+!!s)*i.level:0,i.afterburner=a&&c}setThrottle(e){if(Number.isFinite(e)){this.throttleLevel=Math.min(1,Math.max(.01,Math.round(e*100)/100));try{sessionStorage.setItem(H6,String(this.throttleLevel))}catch{}}}_orbitSteer(e){let t=this.orbit.command;t?(t.aim&&(this._centre=null,this._autoSteer.update(this.ship.quaternion,t.aim,e)),t.throttle>0&&this.ship.update(0,{throttle:Math.max(this.ship.throttle,t.throttle)})):this._autoSteer.reset()}_flightStep(e){let t=this.flight,n=this.ship;Db.set(0,0,-1).applyQuaternion(n.quaternion).toArray(this._fwdA),Db.set(0,1,0).applyQuaternion(n.quaternion).toArray(this._upA);let r=this.shipControl.forced,i=this._flightCtl,a=this.mode===`cockpit`&&this.cockpit&&this.cockpit.walking;i.throttle=r?r.throttle:a?0:this.thrustCmd.throttle,i.afterburner=!a&&this.thrustCmd.afterburner;let o=this.orbit.command;o&&!r&&(i.throttle=o.throttle,i.afterburner=o.afterburner&&o.throttle>0),t.update(e,i),n.position.set(t.positionOut[0],t.positionOut[1],t.positionOut[2])}_lensShift(e,t){let n=this.camera,r=!e&&this.ui.mode===`explore`&&!this.ui.hidden;r&&this._panelRects();let i=r&&this._lensTarget?this._lensTarget:[0,0],a=this.lens||=[0,0],o=1-Math.exp(-Math.min(.1,t)*11.5);a[0]+=(i[0]-a[0])*o,a[1]+=(i[1]-a[1])*o,Math.abs(i[0]-a[0])<1e-4&&(a[0]=i[0]),Math.abs(i[1]-a[1])<1e-4&&(a[1]=i[1]),n.updateProjectionMatrix();let s=n.projectionMatrix.elements;s[8]=-a[0],s[9]=-a[1],n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}_cameraFrame(e,t){let n=this.camera.position;this.trace.setCameraTetrad(e?this.flight.tetradAt([n.x,n.y,n.z]):null);let r=this._travel,i=1;e&&this.world.isPrologue&&(i=r&&r.prologue?1+(1-r.s):cb),this.post.params.exposure.value=(e?this.flight.fade**4:1)*(r?r.dim:1)*i;let a=this.mode===`cockpit`;this.post.autoExposure.ref.value=a?$6:Z6,this.post.autoExposure.max.value=a?eb:Q6,this.post.autoExposure.peak.value=a&&this.world.center&&this.world.center.kind===`star`?nb:tb,this._travel&&(this._fovBase=this.camera.fov,this.camera.fov=this._fovBase*this._travel.mul),this._lensShift(e,t)}_trackGpu(e){!this._gpuPending&&this.engine.frame%x6===0&&(this._gpuPending=!0,this._gpuStart=performance.now(),o.queue.onSubmittedWorkDone().then(this._onGpuDone)),this.fps=this.fps?this.fps+(1/Math.max(e,1e-4)-this.fps)*.05:60,this.fpsEl&&this.engine.frame%15==0&&(this.fpsEl.textContent=`${this.fps.toFixed(0)} fps  gpu ${(this.gpuMs??0).toFixed(1)} ms  rung ${this._rung}/${this._ladder.length-1}  dpr ${this.engine.renderScale.toFixed(2)}  scale ${this.renderScale.toFixed(2)}  steps ${this.trace.maxStepsRest}/${this.trace.maxStepsMoving}`)}_onGpuSample(e){this._gpuWin[this._gpuN++]=e,this._gpuN<S6||(this._gpuN=0,this._sorted.set(this._gpuWin),this._sorted.sort(),this._onGpuTime((this._sorted[S6/2-1]+this._sorted[S6/2])/2))}_onGpuTime(e){this.gpuMs=e;let t=performance.now();if(!this.adaptive||!(t>=this._judgeAt))return;this._winStart||=t,this._winMeds.push(e),e<a6*v6?this._underSince||=t:this._underSince=0;let n=0;if(t-this._winStart>=m6){let e=this._winMeds.slice().sort((e,t)=>e-t);n=e[e.length>>1],this._winMeds.length=0,this._winStart=t,this._overRun=n>a6?this._overRun+1:0}let r=this._ladder,i=this._rung,a=r.length-1,o=i;if(n>a6*o6){if(t-this._lastScaleChange<c6){this._overRun=Math.max(this._overRun,h6);return}let e=T6(r[i])*s6*a6/n;o=r.findIndex((t,n)=>n>i&&T6(t)<=e),o<0&&(o=a)}else{if(t-this._lastScaleChange<_6)return;if(this._overRun>=h6)o=Math.min(a,i+1);else if(n>0&&n<a6*y6&&i>0){let e=T6(r[i])*b6*a6/n,t=r.findIndex((t,n)=>n<i&&T6(t)<=e);o=t>=0?t:i-1}else this._underSince&&t-this._underSince>=g6&&(o=Math.max(0,i-1))}o!==i&&(this._applyRung(o),this._lastScaleChange=t,this._overRun=0,this._underSince=0,this._winMeds.length=0,this._winStart=t)}};function Nb(){try{let e=Number(sessionStorage.getItem(H6));return e>0&&e<=1?e:B6}catch{return B6}}function Pb(e,t){let n=z6;if(t>0)return n.find(t=>t>e+1e-6)??n[n.length-1];for(let t=n.length-1;t>=0;t--)if(n[t]<e-1e-6)return n[t];return n[0]}export{Mb as App,q as a,K as i,E_ as n,zf as o,w_ as r,G as t};