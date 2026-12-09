import{loadHome as e}from"./home-CwhKWbfz.js";import{n as t,t as n}from"./icons-BCrmOIn6.js";var r={device:null,queue:null,adapter:null,context:null,canvas:null,format:`bgra8unorm`,features:new Set,limits:null,hasTimestamp:!1,hasFloat32Filterable:!1,encoder:null,frame:0,samplers:null,_submitHooks:[],async init({canvas:e=null,requiredLimits:t={},headless:n=!1}={}){if(!navigator.gpu)throw Error(`WebGPU is not available in this browser.`);let r=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!r)throw Error(`No WebGPU adapter found.`);this.adapter=r;let i=r.limits,a={maxSampledTexturesPerShaderStage:32,maxSamplersPerShaderStage:16,maxStorageBuffersPerShaderStage:10,maxStorageTexturesPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxColorAttachmentBytesPerSample:64,maxStorageBuffersInVertexStage:4,maxStorageBuffersInFragmentStage:8,maxStorageTexturesInFragmentStage:4,maxBindingsPerBindGroup:1e3,maxBufferSize:0x40000000,maxStorageBufferBindingSize:536870912,...t},o={};for(let e in a)i[e]!==void 0&&(o[e]=Math.min(a[e],i[e]));let s=[`float32-filterable`,`timestamp-query`,`rg11b10ufloat-renderable`,`float32-blendable`,`shader-f16`,`clip-distances`].filter(e=>r.features.has(e));this.features=new Set(s),this.hasTimestamp=this.features.has(`timestamp-query`),this.hasFloat32Filterable=this.features.has(`float32-filterable`);let c=await r.requestDevice({requiredFeatures:s,requiredLimits:o});return this.device=c,this.queue=c.queue,this.limits=c.limits,c.lost.then(e=>console.error(`WebGPU device lost:`,e.message)),c.addEventListener&&c.addEventListener(`uncapturederror`,e=>console.error(`WebGPU:`,e.error.message.split(`
`).slice(0,6).join(`
`))),e&&!n&&(this.canvas=e,this.context=e.getContext(`webgpu`),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:c,format:this.format,alphaMode:`opaque`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this._createSamplers(),this},_createSamplers(){let e=this.device,t=t=>e.createSampler(t),n={magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`};this.samplers={linearRepeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),linearClamp:t({...n,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),linearMirror:t({...n,addressModeU:`mirror-repeat`,addressModeV:`mirror-repeat`,addressModeW:`mirror-repeat`}),anisoRepeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,maxAnisotropy:8}),aniso4Repeat:t({...n,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,maxAnisotropy:4}),anisoClamp:t({...n,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),nearestClamp:t({magFilter:`nearest`,minFilter:`nearest`,mipmapFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),nearestRepeat:t({magFilter:`nearest`,minFilter:`nearest`,mipmapFilter:`nearest`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),shadow:t({magFilter:`linear`,minFilter:`linear`,compare:`less`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})}},beginFrame(){return this.frame++,this.getEncoder()},getEncoder(){return this.encoder||=this.device.createCommandEncoder(),this.encoder},submit(){if(!this.encoder)return;let e=this._submitHooks;this._submitHooks=[];for(let t of e)t.before&&t.before(this.encoder);this.queue.submit([this.encoder.finish()]),this.encoder=null;for(let t of e)t.after&&t.after()},onSubmit(e,t){this._submitHooks.push({before:e,after:t})},_pending:new Set,syncCompiles:[],renderPipeline(e){return this._async(e,`render`)},computePipeline(e){return this._async(e,`compute`)},_async(e,t){let n={pipeline:null,label:e.label,desc:e,kind:t,failed:!1},r=Promise.resolve().then(()=>{if(!n.pipeline)return(t===`render`?this.device.createRenderPipelineAsync:this.device.createComputePipelineAsync).call(this.device,e).then(e=>{n.pipeline||=e,n.desc=null},t=>{n.failed=!0,console.error(`WebGPU: pipeline "${e.label}" failed: ${t.message.split(`
`).slice(0,6).join(`
`)}`)})}).finally(()=>this._pending.delete(r));return this._pending.add(r),n},ready(e){return e.pipeline||e.failed||(this.syncCompiles.push(e.label),e.pipeline=e.kind===`render`?this.device.createRenderPipeline(e.desc):this.device.createComputePipeline(e.desc)),e.pipeline},async pipelinesReady(){for(;this._pending.size;)await Promise.all([...this._pending])},computePass(e,t,n){let r=this.getEncoder().beginComputePass({label:e,timestampWrites:n});t(r),r.end()}},i={r8unorm:{bytes:1,sample:`float`},rg8unorm:{bytes:2,sample:`float`},rgba8unorm:{bytes:4,sample:`float`},"rgba8unorm-srgb":{bytes:4,sample:`float`},bgra8unorm:{bytes:4,sample:`float`},r16float:{bytes:2,sample:`float`},rg16float:{bytes:4,sample:`float`},rgba16float:{bytes:8,sample:`float`},rg11b10ufloat:{bytes:4,sample:`float`},r32float:{bytes:4,sample:`unfilterable-float`},rg32float:{bytes:8,sample:`unfilterable-float`},rgba32float:{bytes:16,sample:`unfilterable-float`},r32uint:{bytes:4,sample:`uint`},rg32uint:{bytes:8,sample:`uint`},rgba32uint:{bytes:16,sample:`uint`},r32sint:{bytes:4,sample:`sint`},r8uint:{bytes:1,sample:`uint`},rgba8uint:{bytes:4,sample:`uint`},depth32float:{bytes:4,sample:`depth`},depth24plus:{bytes:4,sample:`depth`},"depth24plus-stencil8":{bytes:4,sample:`depth`}};function a(e){let t=i[e];if(!t)throw Error(`Unknown texture format `+e);return t}function o(e){let t=a(e).sample;return t===`unfilterable-float`&&r.hasFloat32Filterable?`float`:t}var s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].includes(t)}removeEventListener(e,t){let n=this._listeners&&this._listeners[e];if(n===void 0)return;let r=n.indexOf(t);r!==-1&&n.splice(r,1)}dispatchEvent(e){let t=this._listeners&&this._listeners[e.type];if(t!==void 0){e.target=this;for(let n of t.slice())n.call(this,e);e.target=null}}},c=class e{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback=l}static slerpFlat(t,n,r,i,a,o,s){let c=new e().fromArray(r,i),l=new e().fromArray(a,o);c.slerp(l,s).toArray(t,n)}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new e(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}identity(){return this.set(0,0,0,1)}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos(n/2),s=Math.cos(r/2),c=Math.cos(i/2),l=Math.sin(n/2),u=Math.sin(r/2),d=Math.sin(i/2);switch(a){case`XYZ`:this._x=l*s*c+o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c-l*u*d;break;case`YXZ`:this._x=l*s*c+o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c+l*u*d;break;case`ZXY`:this._x=l*s*c-o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c-l*u*d;break;case`ZYX`:this._x=l*s*c-o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c+l*u*d;break;case`YZX`:this._x=l*s*c+o*u*d,this._y=o*u*c+l*s*d,this._z=o*s*d-l*u*c,this._w=o*s*c-l*u*d;break;case`XZY`:this._x=l*s*c-o*u*d,this._y=o*u*c-l*s*d,this._z=o*s*d+l*u*c,this._w=o*s*c+l*u*d;break;default:throw Error(`Quaternion.setFromEuler: unknown order `+a)}return t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.x*t.x+e.y*t.y+e.z*t.z+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Math.max(-1,Math.min(1,this.dot(e)))))}rotateTowards(e,t){let n=this.angleTo(e);return n===0?this:this.slerp(e,Math.min(1,t/n))}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSq())}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z,s=e._x,c=e._y,l=e._z,u=e._w;if(o<0&&(s=-s,c=-c,l=-l,u=-u,o=-o),o>=1)return this;let d=1-o*o;if(d<=2**-52){let e=1-t;return this._w=e*a+t*u,this._x=e*n+t*s,this._y=e*r+t*c,this._z=e*i+t*l,this.normalize()}let f=Math.sqrt(d),p=Math.atan2(f,o),m=Math.sin((1-t)*p)/f,h=Math.sin(t*p)/f;return this._w=a*m+u*h,this._x=n*m+s*h,this._y=r*m+c*h,this._z=i*m+l*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this.set(e.getX(t),e.getY(t),e.getZ(t),e.getW(t))}_onChange(e){return this._onChangeCallback=e,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};function l(){}c.prototype.isQuaternion=!0;var u=new c,d=class e{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){return e===0?this.x=t:e===1?this.y=t:this.z=t,this}getComponent(e){return e===0?this.x:e===1?this.y:this.z}clone(){return new e(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}applyEuler(e){return this.applyQuaternion(u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){let t=this.dot(e)/(e.lengthSq()||1);return this.addScaledVector(e,-t)}reflect(e){return this.addScaledVector(e,-2*this.dot(e))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return t===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(e)/t)))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.set(t,n,r)}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};d.prototype.isVector3=!0;var f=2001,p=new d,m=new d,h=new d,g=new d,_=new c,v=new d(1,1,1),y=new d,b=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)t[e]=n[e];return this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1)}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1)}extractRotation(e){let t=this.elements,n=e.elements,r=1/p.setFromMatrixColumn(e,0).length(),i=1/p.setFromMatrixColumn(e,1).length(),a=1/p.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){return this.compose(y,_.setFromEuler(e,!1),v)}makeRotationFromQuaternion(e){return this.compose(y,e,v)}lookAt(e,t,n){let r=this.elements;return g.subVectors(e,t),g.lengthSq()===0&&(g.z=1),g.normalize(),m.crossVectors(n,g),m.lengthSq()===0&&(Math.abs(n.z)===1?g.x+=1e-4:g.z+=1e-4,g.normalize(),m.crossVectors(n,g)),m.normalize(),h.crossVectors(g,m),r[0]=m.x,r[4]=h.x,r[8]=g.x,r[1]=m.y,r[5]=h.y,r[9]=g.y,r[2]=m.z,r[6]=h.z,r[10]=g.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],j=r[14],te=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*te,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*j+c*ie,i[1]=l*x+u*T+d*O+f*te,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*j+f*ie,i[2]=p*x+m*T+h*O+g*te,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*j+g*ie,i[3]=_*x+v*T+y*O+b*te,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*j+b*ie,this}multiplyScalar(e){let t=this.elements;for(let n=0;n<16;n++)t[n]*=e;return this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=d*g-f*h,v=u*g-f*m,y=u*h-d*m,b=l*g-f*p,x=l*h-d*p,S=l*m-u*p;return t*(o*_-s*v+c*y)-n*(a*_-s*b+c*x)+r*(a*v-o*b+c*S)-i*(a*y-o*x+s*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements;return t[0]*=e.x,t[4]*=e.y,t[8]*=e.z,t[1]*=e.x,t[5]*=e.y,t[9]*=e.z,t[2]*=e.x,t[6]*=e.y,t[10]*=e.z,t[3]*=e.x,t[7]*=e.y,t[11]*=e.z,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1)}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1)}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1)}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1)}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1)}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1)}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Math.hypot(r[0],r[1],r[2]),a=Math.hypot(r[4],r[5],r[6]),o=Math.hypot(r[8],r[9],r[10]);this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14];let s=x.copy(this),c=s.elements,l=1/i,u=1/a,d=1/o;return c[0]*=l,c[1]*=l,c[2]*=l,c[4]*=u,c[5]*=u,c[6]*=u,c[8]*=d,c[9]*=d,c[10]*=d,t.setFromRotationMatrix(s),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=f,s=!0){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),m,h,g=a===1/0;if(s){if(o!==2001)throw Error(`Matrix4.makePerspective: reversed depth requires WebGPU clip space`);m=g?0:i/(a-i),h=g?i:a*i/(a-i)}else o===2001?(m=g?-1:-a/(a-i),h=g?-i:-a*i/(a-i)):(m=g?-1:-(a+i)/(a-i),h=g?-2*i:-2*a*i/(a-i));return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=f,s=!0){let c=this.elements,l=1/(t-e),u=1/(n-r),d=1/(a-i),p=(t+e)*l,m=(n+r)*u,h,g;return s?(h=a*d,g=d):o===2001?(h=-i*d,g=-d):(h=-(a+i)*d,g=-2*d),c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){for(let t=0;t<16;t++)if(this.elements[t]!==e.elements[t])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;for(let r=0;r<16;r++)e[t+r]=n[r];return e}};b.prototype.isMatrix4=!0;var x=new b,S=new b,C=new c,w=e=>Math.max(-1,Math.min(1,e)),T=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this._x=t,this._y=n,this._z=r,this._order=i,this._onChangeCallback=E}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new e(this._x,this._y,this._z,this._order)}copy(e){return this.set(e._x,e._y,e._z,e._order)}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10],p=.9999999;switch(t){case`XYZ`:this._y=Math.asin(w(o)),Math.abs(o)<p?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-w(l)),Math.abs(l)<p?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(w(d)),Math.abs(d)<p?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-w(u)),Math.abs(u)<p?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(w(s)),Math.abs(s)<p?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-w(a)),Math.abs(a)<p?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:throw Error(`Euler.setFromRotationMatrix: unknown order `+t)}return this._order=t,n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return S.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return C.setFromEuler(this),this.setFromQuaternion(C,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};function E(){}T.DEFAULT_ORDER=`XYZ`,T.prototype.isEuler=!0;var D=class e{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1)}copy(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)t[e]=n[e];return this}clone(){return new e().fromArray(this.elements)}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10])}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;for(let n=0;n<9;n++)t[n]*=e;return this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}makeTranslation(e,t){return e.isVector2&&(t=e.y,e=e.x),this.set(1,0,e,0,1,t,0,0,1)}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1)}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1)}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1)}scale(e,t){return this.premultiply(ee.makeScale(e,t))}rotate(e){return this.premultiply(ee.makeRotation(-e))}translate(e,t){return this.premultiply(ee.makeTranslation(e,t))}equals(e){for(let t=0;t<9;t++)if(this.elements[t]!==e.elements[t])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){for(let n=0;n<9;n++)e[t+n]=this.elements[n];return e}};D.prototype.isMatrix3=!0;var ee=new D,O=Math.PI/180,k=180/Math.PI,A=[];for(let e=0;e<256;e++)A[e]=(e<16?`0`:``)+e.toString(16);function j(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(A[e&255]+A[e>>8&255]+A[e>>16&255]+A[e>>24&255]+`-`+A[t&255]+A[t>>8&255]+`-`+A[t>>16&15|64]+A[t>>24&255]+`-`+A[n&63|128]+A[n>>8&255]+`-`+A[n>>16&255]+A[n>>24&255]+A[r&255]+A[r>>8&255]+A[r>>16&255]+A[r>>24&255]).toLowerCase()}var te=(e,t,n)=>Math.max(t,Math.min(n,e)),ne=(e,t)=>(e%t+t)%t,re=(e,t,n,r,i)=>r+(e-t)*(i-r)/(n-t),ie=(e,t,n)=>e===t?0:(n-e)/(t-e),ae=(e,t,n)=>(1-n)*e+n*t,oe=(e,t,n,r)=>ae(e,t,1-Math.exp(-n*r)),se=(e,t=1)=>t-Math.abs(ne(e,t*2)-t);function ce(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function le(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}var ue=(e,t)=>e+Math.floor(Math.random()*(t-e+1)),de=(e,t)=>e+Math.random()*(t-e),fe=e=>e*(.5-Math.random()),pe=1234567;function me(e){e!==void 0&&(pe=e);let t=pe+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var he=e=>e*O,ge=e=>e*k,_e=e=>!(e&e-1)&&e!==0,ve=e=>2**Math.ceil(Math.log(e)/Math.LN2),ye=e=>2**Math.floor(Math.log(e)/Math.LN2);function be(e,t){switch(t.constructor){case Float32Array:case Float64Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:return e}}function xe(e,t){switch(t.constructor){case Float32Array:case Float64Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:return e}}var M={normalize:xe,denormalize:be,DEG2RAD:O,RAD2DEG:k,generateUUID:j,clamp:te,euclideanModulo:ne,mapLinear:re,inverseLerp:ie,lerp:ae,damp:oe,pingpong:se,smoothstep:ce,smootherstep:le,randInt:ue,randFloat:de,randFloatSpread:fe,seededRandom:me,degToRad:he,radToDeg:ge,isPowerOfTwo:_e,ceilPowerOfTwo:ve,floorPowerOfTwo:ye},Se=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ce=0,we=new d,Te=new c,Ee=new b,De=new d,Oe=new d,ke=new d,Ae=new c,je=new d(1,0,0),Me=new d(0,1,0),Ne=new d(0,0,1),Pe={type:`added`},Fe={type:`removed`},Ie={type:`childadded`,child:null},Le={type:`childremoved`,child:null},Re=class e extends s{constructor(){super(),Object.defineProperty(this,"id",{value:Ce++}),this.uuid=j(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new d,n=new T,r=new c,i=new d(1,1,1);n._onChange(()=>r.setFromEuler(n,!1)),r._onChange(()=>n.setFromQuaternion(r,void 0,!1)),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new b},normalMatrix:{value:new D}}),this.matrix=new b,this.matrixWorld=new b,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Se,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.userData={}}onBeforeRender(){}onAfterRender(){}onBeforeShadow(){}onAfterShadow(){}dispose(){this.dispatchEvent({type:`dispose`})}applyMatrix4(e){return this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Te.setFromAxisAngle(e,t),this.quaternion.multiply(Te),this}rotateOnWorldAxis(e,t){return Te.setFromAxisAngle(e,t),this.quaternion.premultiply(Te),this}rotateX(e){return this.rotateOnAxis(je,e)}rotateY(e){return this.rotateOnAxis(Me,e)}rotateZ(e){return this.rotateOnAxis(Ne,e)}translateOnAxis(e,t){return we.copy(e).applyQuaternion(this.quaternion),this.position.add(we.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(je,e)}translateY(e){return this.translateOnAxis(Me,e)}translateZ(e){return this.translateOnAxis(Ne,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ee.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?De.copy(e):De.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Oe.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ee.lookAt(Oe,De,this.up):Ee.lookAt(De,Oe,this.up),this.quaternion.setFromRotationMatrix(Ee),r&&(Ee.extractRotation(r.matrixWorld),Te.setFromRotationMatrix(Ee),this.quaternion.premultiply(Te.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this||e&&e.isObject3D&&(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pe),Ie.child=e,this.dispatchEvent(Ie),Ie.child=null),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fe),Le.child=e,this.dispatchEvent(Le),Le.child=null),this}removeFromParent(){return this.parent!==null&&this.parent.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ee.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ee.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ee),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pe),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n of this.children){let r=n.getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);for(let r of this.children)r.getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oe,e,ke),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oe,Ae,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(n===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(n.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].matrixWorldAutoUpdate===!0&&e[t].updateWorldMatrix(!1,!0)}}clone(e){return new this.constructor().copy(this,e)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,t.onBeforeRender!==e.prototype.onBeforeRender&&(this.onBeforeRender=t.onBeforeRender),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let e of t.children)this.add(e.clone());return this}};Re.DEFAULT_UP=new d(0,1,0),Re.DEFAULT_MATRIX_AUTO_UPDATE=!0,Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,Re.prototype.isObject3D=!0;var N=class e{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){return e===0?this.x=t:this.y=t,this}getComponent(e){return e===0?this.x:this.y}clone(){return new e(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return t===0?Math.PI/2:Math.acos(Math.max(-1,Math.min(1,this.dot(e)/t)))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};N.prototype.isVector2=!0;var ze=new d,Be=new N,Ve=new N,He=class extends Re{constructor(){super(),this.type=`Camera`,this.matrixWorldInverse=new b,this.projectionMatrix=new b,this.projectionMatrixInverse=new b,this.coordinateSystem=f,this.reversedDepth=!0}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this.reversedDepth=e.reversedDepth,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};He.prototype.isCamera=!0;function Ue(e,t,n,r,i,a,o){e.view===null&&(e.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1});let s=e.view;s.enabled=!0,s.fullWidth=t,s.fullHeight=n,s.offsetX=r,s.offsetY=i,s.width=a,s.height=o,e.updateProjectionMatrix()}var We=class extends He{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.infiniteFar=!1,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.infiniteFar=e.infiniteFar,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=k*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){return .5*this.getFilmHeight()/Math.tan(O*.5*this.fov)}getEffectiveFOV(){return k*2*Math.atan(Math.tan(O*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ze.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ze.x,ze.y).multiplyScalar(-e/ze.z),ze.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ze.x,ze.y).multiplyScalar(-e/ze.z)}getViewSize(e,t){return this.getViewBounds(e,Be,Ve),t.subVectors(Ve,Be)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,Ue(this,e,t,n,r,i,a)}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(O*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(a!==null&&a.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth());let s=this.infiniteFar?1/0:this.far;this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,s,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};We.prototype.isPerspectiveCamera=!0;var Ge=class extends He{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){Ue(this,e,t,n,r,i,a)}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t,c=this.view;if(c!==null&&c.enabled){let e=(this.right-this.left)/c.fullWidth/this.zoom,t=(this.top-this.bottom)/c.fullHeight/this.zoom;i+=e*c.offsetX,a=i+e*c.width,o-=t*c.offsetY,s=o-t*c.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}};Ge.prototype.isOrthographicCamera=!0;var Ke=class extends Re{constructor(){super(),this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new T,this.environmentIntensity=1,this.environmentRotation=new T,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),this.background=e.background,this.environment=e.environment,this.fog=e.fog,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),this.environmentIntensity=e.environmentIntensity,this.overrideMaterial=e.overrideMaterial,this.matrixAutoUpdate=e.matrixAutoUpdate,this}};Ke.prototype.isScene=!0;var qe=()=>typeof performance<`u`?performance.now():Date.now(),Je=class{constructor(){this._startTime=qe(),this._previousTime=0,this._currentTime=0,this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=()=>{e.hidden===!1&&this.reset()},e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=qe()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?qe():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},Ye={f32:{size:4,align:4,n:1},i32:{size:4,align:4,n:1,int:!0},u32:{size:4,align:4,n:1,uint:!0},vec2f:{size:8,align:8,n:2},vec3f:{size:12,align:16,n:3},vec4f:{size:16,align:16,n:4},vec2i:{size:8,align:8,n:2,int:!0},vec4i:{size:16,align:16,n:4,int:!0},vec2u:{size:8,align:8,n:2,uint:!0},vec4u:{size:16,align:16,n:4,uint:!0},mat3x3f:{size:48,align:16,n:12,mat3:!0},mat4x4f:{size:64,align:16,n:16}};function Xe(e){let t=/^(\w+)(?:\[(\d+)\])?$/.exec(e);if(!t||!Ye[t[1]])throw Error(`Unsupported uniform type `+e);let n=Ye[t[1]],r=t[2]?Number(t[2]):0;if(r&&n.align<16)throw Error(`uniform array ${e}: element must be 16-byte aligned (use vec4f)`);return{name:t[1],base:n,count:r}}function Ze(e,t,n,r,i,a){let{base:o}=i,s=o.int?n:o.uint?t:e;if(typeof a==`number`||typeof a==`boolean`)s[r]=Number(a);else if(a!=null){if(a.isMatrix4||a.isMatrix3){let t=a.elements;if(o.mat3){if(t.length===9)for(let n=0;n<3;n++)for(let i=0;i<3;i++)e[r+n*4+i]=t[n*3+i];else for(let n=0;n<3;n++)for(let i=0;i<3;i++)e[r+n*4+i]=t[n*4+i]}else for(let n=0;n<16;n++)e[r+n]=t[n]}else if(a.isColor)s[r]=a.r,s[r+1]=a.g,s[r+2]=a.b,o.n===4&&(s[r+3]=1);else if(a.isVector2)s[r]=a.x,s[r+1]=a.y;else if(a.isVector3)s[r]=a.x,s[r+1]=a.y,s[r+2]=a.z;else if(a.isVector4||a.isQuaternion)s[r]=a.x,s[r+1]=a.y,s[r+2]=a.z,s[r+3]=a.w;else if(ArrayBuffer.isView(a)||Array.isArray(a))for(let e=0;e<Math.min(a.length,o.n);e++)s[r+e]=a[e];else throw Error(`Cannot write uniform value `+a)}}var Qe=0,$e=class{constructor(e,t,{label:n}={}){this.structName=e,this.label=n||e,this.id=Qe++,this.layout={},this.fields={},this.order=[];let r=0,i=16;for(let e in t){let n=t[e],a=Array.isArray(n)?n[0]:n,o=Array.isArray(n)?n[1]:void 0,s=Xe(a),c=s.base.align;i=Math.max(i,c),r=Math.ceil(r/c)*c;let l=s.count?Math.ceil(s.base.size/16)*16:s.base.size,u=s.count?l*s.count:s.base.size;this.layout[e]={offset:r,type:s,typeStr:a,stride:l,size:u},this.order.push(e),this.fields[e]={value:o===void 0?et(s):o},r+=u}this.byteLength=Math.max(16,Math.ceil(r/i)*i),this.data=new ArrayBuffer(this.byteLength),this.f32=new Float32Array(this.data),this.u32=new Uint32Array(this.data),this.i32=new Int32Array(this.data),this.buffer=null,this.version=0;let a=this;this.values=new Proxy({},{get:(e,t)=>a.fields[t]&&a.fields[t].value,set:(e,t,n)=>(a.set(t,n),!0)})}get wgsl(){let e=`struct ${this.structName} {\n`;for(let t of this.order){let{type:n}=this.layout[t];e+=n.count?`\t${t}: array<${n.name}, ${n.count}>,\n`:`\t${t}: ${n.name},\n`}return e+`};
`}set(e,t){let n=this.fields[e];if(!n)throw Error(`${this.structName}: no uniform ${e}`);n.value&&typeof n.value==`object`&&!Array.isArray(n.value)&&n.value.copy&&t&&t.constructor===n.value.constructor?n.value.copy(t):n.value=t}get(e){return this.fields[e].value}_pack(){this.onBeforePack&&this.onBeforePack(this);let{f32:e,u32:t,i32:n,fields:r}=this,i=this._plan||this._makePlan();for(let a=0;a<i.length;a++){let{name:o,o:s,type:c,stride:l,count:u,n:d}=i[a],f=r[o].value;if(typeof f==`number`)(c.base.int?n:c.base.uint?t:e)[s]=f;else if(u){if(!f)continue;if(typeof f[0]==`number`){let r=c.base.int?n:c.base.uint?t:e,i=Math.min(u,f.length/d);for(let e=0;e<i;e++){let t=s+e*l,n=e*d,i=Math.min(d,f.length-n);for(let e=0;e<i;e++)r[t+e]=f[n+e]}}else{let r=Math.min(u,f.length);for(let i=0;i<r;i++)Ze(e,t,n,s+i*l,c,f[i])}}else Ze(e,t,n,s,c,f)}}_makePlan(){return this._plan=this.order.map(e=>{let{offset:t,type:n,stride:r}=this.layout[e];return{name:e,o:t/4,type:n,stride:r/4,count:n.count,n:n.base.n}}),this._plan}getBuffer(){return this.buffer||(this.buffer=r.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._last=new Uint32Array(this.byteLength/4),this._last.fill(0xffffffff)),this.buffer}upload(e){if(e!==void 0&&e===this._token&&this.buffer)return this.buffer;this._token=e;let t=this.getBuffer();this._pack();let n=this.u32,i=this._last,a=!1;for(let e=0;e<n.length;e++)if(n[e]!==i[e]){a=!0;break}return a&&(i.set(n),r.queue.writeBuffer(t,0,this.data)),t}};function et(e){return e.count?null:e.base.n===1?0:Array(e.base.n).fill(0)}var tt=[[`smpLinearRepeat`,`linearRepeat`,`filtering`],[`smpLinearClamp`,`linearClamp`,`filtering`],[`smpLinearMirror`,`linearMirror`,`filtering`],[`smpAnisoRepeat`,`anisoRepeat`,`filtering`],[`smpAnisoClamp`,`anisoClamp`,`filtering`],[`smpAniso4Repeat`,`aniso4Repeat`,`filtering`],[`smpNearestClamp`,`nearestClamp`,`non-filtering`],[`smpNearestRepeat`,`nearestRepeat`,`non-filtering`],[`smpShadow`,`shadow`,`comparison`]],nt=0,P=class{constructor({name:e,deps:t=[],code:n=``,bindings:r={},uniforms:i=null,uniformName:a=null}){this.id=nt++,this.name=e||`module`+this.id,this.deps=t.filter(Boolean),this.code=n,this.bindings={...r},i&&(this.bindings[a||rt(i.structName)]={uniform:i}),this.isShaderModule=!0}};function rt(e){return e[0].toLowerCase()+e.slice(1)}function it(e){let t=[],n=new Set,r=e=>{if(e&&!n.has(e)){n.add(e);for(let t of e.deps)r(t);t.push(e)}};for(let t of e)r(t);return t}function at(e,t={}){let n=e.split(`
`),r=[],i=[],a=()=>i.length===0||i[i.length-1].active,o=e=>{e=e.trim();let n;if(n=/^!\s*(\w+)$/.exec(e))return!ot(t[n[1]]);if(n=/^(\w+)\s*(==|!=|>=|<=|>|<)\s*([\w.'"-]+)$/.exec(e)){let e=t[n[1]],r=n[3].replace(/^['"]|['"]$/g,``);switch(!isNaN(Number(r))&&typeof e==`number`&&(r=Number(r)),n[2]){case`==`:return e==r;case`!=`:return e!=r;case`>=`:return e>=r;case`<=`:return e<=r;case`>`:return e>r;case`<`:return e<r}}return/\|\|/.test(e)?e.split(`||`).some(e=>o(e)):/&&/.test(e)?e.split(`&&`).every(e=>o(e)):ot(t[e])};for(let e of n){let n=e.trim(),s;if(s=/^#(if|ifdef|ifndef)\s+(.*)$/.exec(n)){let e=a(),n;n=s[1]===`ifdef`?t[s[2].trim()]!==void 0:s[1]===`ifndef`?t[s[2].trim()]===void 0:o(s[2]),i.push({active:e&&n,taken:n,parent:e})}else if(s=/^#elif\s+(.*)$/.exec(n)){let e=i[i.length-1],t=!e.taken&&o(s[1]);e.active=e.parent&&t,e.taken=e.taken||t}else if(n===`#else`){let e=i[i.length-1];e.active=e.parent&&!e.taken,e.taken=!0}else n===`#endif`?i.pop():a()&&r.push(e)}if(i.length)throw Error(`preprocess: unterminated #if`);return r.join(`
`)}function ot(e){return e!=null&&e!==!1&&e!==0&&e!==`0`}function st(e){return typeof e==`function`?e():e}function ct(e,t,n){let r=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,i=n===`compute`?GPUShaderStage.COMPUTE:r;if(t.uniform){let n=t.uniform;return{layout:{visibility:i,buffer:{type:`uniform`}},decl:`var<uniform> ${e}: ${n.structName};`,struct:n}}if(t.uniformBuffer)return{layout:{visibility:i,buffer:{type:`uniform`}},decl:`var<uniform> ${e}: ${t.wgslType};`};if(t.storage){let a=st(t.storage),o=t.access||`read`,s=t.wgslType||`array<${t.type||a.type}>`;return{layout:{visibility:n===`compute`?i:o===`read`?r:GPUShaderStage.FRAGMENT,buffer:{type:o===`read`?`read-only-storage`:`storage`}},decl:`var<storage, ${o===`read`?`read`:`read_write`}> ${e}: ${s};`}}if(t.storageTexture){let r=st(t.storageTexture),a=t.access||`write`,o=t.viewDimension||t.view?.dimension||r.defaultViewDimension;return{layout:{visibility:n===`compute`?i:GPUShaderStage.FRAGMENT,storageTexture:{access:a===`write`?`write-only`:a===`read`?`read-only`:`read-write`,format:r.format,viewDimension:o}},decl:`var ${e}: texture_storage_${o.replace(`-`,`_`)}<${r.format}, ${a}>;`}}if(t.texture){let n=st(t.texture),r=t.viewDimension||t.view?.dimension||n.defaultViewDimension,a=t.sampleType||n.sampleType,o=t.wgslType||n.wgslType(r);return t.sampleType===`unfilterable-float`&&n.isDepth&&(o=`texture_${r.replace(`-`,`_`)}<f32>`),{layout:{visibility:i,texture:{sampleType:a,viewDimension:r,multisampled:n.sampleCount>1}},decl:`var ${e}: ${o};`}}if(t.sampler)return{layout:{visibility:i,sampler:{type:t.samplerType||`filtering`}},decl:`var ${e}: ${t.samplerType===`comparison`?`sampler_comparison`:`sampler`};`};throw Error(`binding ${e}: unknown spec`)}function lt(e){if(e.uniform)return{buffer:e.uniform.getBuffer()};if(e.uniformBuffer)return{buffer:st(e.uniformBuffer)};if(e.storage){let t=st(e.storage),n=t.getGPU?t.getGPU():t;return e.offset===void 0?{buffer:n}:{buffer:n,offset:e.offset,size:e.size}}if(e.storageTexture)return st(e.storageTexture).view(e.view||{dimension:e.viewDimension||st(e.storageTexture).defaultViewDimension,mipLevelCount:1,baseMipLevel:e.mip||0});if(e.texture){let t=st(e.texture);return e.view||e.viewDimension?t.view({...e.view||{},dimension:e.viewDimension||e.view.dimension}):t.view()}if(e.sampler)return typeof e.sampler==`string`?r.samplers[e.sampler]:e.sampler;throw Error(`unknown binding`)}var ut=0,dt=1,ft=2,pt=3,mt=4;function ht(e){return e.uniform?ut:e.uniformBuffer?dt:e.storage?ft:e.storageTexture||e.texture?pt:mt}var gt=4,_t=new Map;function vt(e,t){let n=JSON.stringify(e),i=_t.get(n);return i||(i=r.device.createBindGroupLayout({label:t,entries:e}),_t.set(n,i)),i}var yt=class{constructor(e,t,n=`bindings`,r=null,i=null){if(this.label=n,this.stage=t,this.names=Object.keys(e),this.specs=e,this.described=this.names.map(n=>ct(n,e[n],t)),r)for(let e=0;e<this.names.length;e++){let t=this.described[e].layout,n=r[this.names[e]];n===`fragment`&&t.visibility&GPUShaderStage.FRAGMENT&&(t.visibility=GPUShaderStage.FRAGMENT),n===`vertex`&&t.visibility&GPUShaderStage.VERTEX&&(t.visibility=GPUShaderStage.VERTEX)}if(i)for(let e=0;e<this.names.length;e++){let t=this.described[e];i.has(this.names[e])&&(t.layout.buffer={type:`read-only-storage`},t.decl=t.decl.replace(/^var<uniform>/,`var<storage, read>`))}this.layout=vt(this.described.map((e,t)=>({binding:t,...e.layout})),n),this.group=null;let a=this.names.length;this._specs=this.names.map(t=>e[t]),this._kinds=this._specs.map(ht),this._blocks=this._specs.filter(e=>e.uniform).map(e=>e.uniform),this._objs=Array(a).fill(null),this._vers=Array(a).fill(0),this._entry=null,this._cache=[],this._token=null}declarations(e){return this.described.map((t,n)=>`@group(${e}) @binding(${n}) ${t.decl}`).join(`
`)}structs(){let e=[];for(let t of this.described)t.struct&&!e.includes(t.struct)&&e.push(t.struct);return e}getBindGroup(e){if(e!==void 0&&e===this._token&&this.group)return this.group;this._token=e;let t=this._specs,n=this._kinds,i=this._objs,a=this._vers,o=t.length;for(let e=0;e<o;e++){let r=t[e],o=null,s=0;switch(n[e]){case ut:o=r.uniform;break;case dt:o=st(r.uniformBuffer);break;case ft:o=st(r.storage),o.getGPU&&(o.getGPU(),s=o.version);break;case pt:o=st(r.storageTexture||r.texture),o&&o.getGPU&&(o.getGPU(),s=o.version);break;default:o=r.sampler}i[e]=o,a[e]=s}let s=this._blocks;for(let t=0;t<s.length;t++)s[t].upload(e);if(this._entry&&this._matches(this._entry))return this.group;let c=this._cache;for(let e=0;e<c.length;e++){let t=c[e];if(t!==this._entry&&this._matches(t))return this._entry=t,this.group=t.group,this.group}let l=Array(o);for(let e=0;e<o;e++)l[e]={binding:e,resource:lt(t[e])};return this.group=r.device.createBindGroup({label:this.label,layout:this.layout,entries:l}),this._entry={objs:i.slice(),vers:a.slice(),group:this.group},c.unshift(this._entry),c.length>gt&&c.pop(),this.group}_matches(e){let t=this._objs,n=this._vers,r=e.objs,i=e.vers;for(let e=0;e<t.length;e++)if(t[e]!==r[e]||n[e]!==i[e])return!1;return!0}},bt=null,xt=null;function St(e){bt=e,xt=null}function Ct(e){if(xt||={},!xt[e]){let t={frame:{uniform:bt}};for(let[e,n,r]of tt)t[e]={sampler:n,samplerType:r};xt[e]=new yt(t,e,`group0-`+e)}return xt[e]}var wt=new WeakMap;function Tt(e,t=`render`){if(e===bt)return Ct(t);let n=wt.get(e);if(n||wt.set(e,n={}),!n[t]){let r={frame:{uniform:e}};for(let[e,t,n]of tt)r[e]={sampler:t,samplerType:n};n[t]=new yt(r,t,`group0-`+e.label)}return n[t]}function Et({modules:e=[],bindings:t={},code:n=``,defines:i={},stage:a=`render`,label:o=`shader`,header:s=``}){let c=it(e),l={};for(let e of c)for(let t in e.bindings){if(l[t]&&l[t]!==e.bindings[t]&&!Ot(l[t],e.bindings[t]))throw Error(`${o}: binding ${t} declared twice (${e.name})`);l[t]=e.bindings[t]}for(let e in t)l[e]=t[e];let u=null,d=null;if(a===`render`&&/@vertex\s+fn\s+vs\b/.test(n)){let e=``;for(let t of c)e+=t.code+`
`;let t=at(e+n,i),a=Dt(t,`vs`),o=/@fragment\s+fn\s+fs\b/.test(t)?Dt(t,`fs`):null;u={};for(let e in l)!a.has(e)&&(!o||o.has(e))?u[e]=`fragment`:o&&!o.has(e)&&a.has(e)&&(u[e]=`vertex`);d=new Set;let s=r.limits||{},f=(s.maxUniformBuffersPerShaderStage||12)-2,p={vertex:s.maxStorageBuffersInVertexStage??4,fragment:s.maxStorageBuffersInFragmentStage??s.maxStorageBuffersPerShaderStage??8},m=(e,t)=>!u[e]||u[e]===t;for(let e of[`fragment`,`vertex`]){let t=Object.keys(l).filter(t=>l[t].uniform&&m(t,e)&&!d.has(t)),n=Object.keys(l).filter(t=>(l[t].storage||d.has(t))&&m(t,e)).length;t.sort((t,n)=>(u[t]===e?0:1)-(u[n]===e?0:1));let r=t.length;for(let i of t){if(r<=f||n>=p[e])break;d.add(i),n++,r--}}}let f=new yt(l,a,o+`.g1`,u,d),p=Ct(a),m=[...new Set([...p.structs(),...f.structs()])],h=``;r.features.has(`shader-f16`)&&i.F16&&(h+=`enable f16;
`),i.CLIP_DISTANCES&&(h+=`enable clip_distances;
`),/diagnostic\s*\(\s*off\s*,\s*derivative_uniformity/.test(s)||(h+=`diagnostic( off, derivative_uniformity );
`),h+=s,h+=m.map(e=>e.wgsl).join(`
`)+`
`,h+=p.declarations(0)+`
`,h+=f.declarations(1)+`
`;for(let e of c)h+=`// ---- ${e.name}\n${e.code}\n`;return h+=n,{code:at(h,i),bindings:f,group0:p,modules:c}}function Dt(e,t){let n=new Map,r=/\bfn\s+([A-Za-z_]\w*)\s*\(/g,i;for(;i=r.exec(e);){let a=e.indexOf(`{`,i.index);if(a<0)break;let o=0,s=a;for(;s<e.length;s++){let t=e[s];if(t===`{`)o++;else if(t===`}`&&--o===0)break}/@(vertex|fragment|compute)[^;{}]*$/.test(e.slice(Math.max(0,i.index-80),i.index))&&i[1]!==t||n.set(i[1],e.slice(i.index,s+1)),r.lastIndex=s+1}let a=new Set,o=[t],s=new Set;for(;o.length;){let e=o.pop();if(!s.has(e)&&n.has(e)){s.add(e);for(let t of n.get(e).match(/[A-Za-z_]\w*/g)||[])a.add(t),n.has(t)&&!s.has(t)&&o.push(t)}}return a}function Ot(e,t){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&n.every(n=>e[n]===t[n])}var kt=new Map;function At(e,t){let n=kt.get(e);return n||(n=r.device.createShaderModule({label:t,code:e}),kt.set(e,n),n.getCompilationInfo&&n.getCompilationInfo().then(n=>{let r=n.messages.filter(e=>e.type===`error`);if(!r.length)return;let i=e.split(`
`);for(let e of r){let n=Math.max(0,e.lineNum-4),r=Math.min(i.length,e.lineNum+2),a=i.slice(n,r).map((t,r)=>`${n+r+1}${n+r+1===e.lineNum?`>`:` `} ${t}`).join(`
`);console.error(`WGSL error in ${t} (${e.lineNum}:${e.linePos}): ${e.message}\n${a}`)}}),n)}var F=new P({name:`common`,code:`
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
// world direction of the camera ray through uv. Built from the camera's own frame ( invProj, then the rotation of
// invView ) rather than invViewProj minus cameraPos: that difference of two nearly equal positions lost the direction
// to f32 rounding far from the world origin ( pixels of error at r ~ 1000 ). jitter is the NDC offset baked into viewProj.
fn viewRay( uv: vec2f ) -> vec3f {
	let n = ndcFromUv( uv, 0.5 );
	let v = frame.invProj * vec4f( n.xy - frame.jitter, 0.5, 1.0 );
	return normalize( mat3x3f( frame.invView[ 0 ].xyz, frame.invView[ 1 ].xyz, frame.invView[ 2 ].xyz ) * ( v.xyz / v.w ) );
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
`}),jt=class e{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){return this[`xyzw`[e]]=t,this}getComponent(e){return this[`xyzw`[e]]}clone(){return new e(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.dot(this)}length(){return Math.sqrt(this.dot(this))}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jt.prototype.isVector4=!0;var Mt=`srgb`,Nt=`srgb-linear`,Pt=e=>e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4,Ft=e=>e<.0031308?e*12.92:1.055*e**.41666-.055,It=e=>Math.max(0,Math.min(1,e)),Lt=(e,t)=>(e%t+t)%t;function Rt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var zt={h:0,s:0,l:0},Bt=class e{constructor(e,t,n){this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){if(e===void 0)return this;e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.setRGB((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t)}setRGB(e,t,n,r=Nt){return r===`srgb`&&(e=Pt(e),t=Pt(t),n=Pt(n)),this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n,r=Nt){if(e=Lt(e,1),t=It(t),n=It(n),t===0)return this.setRGB(n,n,n,r);let i=n<=.5?n*(1+t):n+t-n*t,a=2*n-i;return this.setRGB(Rt(a,i,e+1/3),Rt(a,i,e),Rt(a,i,e-1/3),r)}setStyle(e,t=Mt){let n;if(n=/^#([A-Fa-f\d]+)$/.exec(e)){let e=n[1];if(e.length===3)return this.setRGB(parseInt(e[0],16)/15,parseInt(e[1],16)/15,parseInt(e[2],16)/15,t);if(e.length===6)return this.setHex(parseInt(e,16),t)}else if(n=/^rgba?\(\s*([\d.]+)(%?)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*(?:,\s*[\d.]+\s*)?\)$/.exec(e)){let e=n[2]===`%`?100:255;return this.setRGB(Math.min(1,n[1]/e),Math.min(1,n[3]/e),Math.min(1,n[4]/e),t)}else if(n=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/.exec(e))return this.setHSL(n[1]/360,n[2]/100,n[3]/100,t);else if(Vt[e.toLowerCase()]!==void 0)return this.setHex(Vt[e.toLowerCase()],t);return console.warn(`Color: unknown color `+e),this}clone(){return new e(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}copyLinearToSRGB(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this)}convertLinearToSRGB(){return this.copyLinearToSRGB(this)}getHex(e=Mt){let t=this.r,n=this.g,r=this.b;return e===`srgb`&&(t=Ft(t),n=Ft(n),r=Ft(r)),Math.round(It(t)*255)*65536+Math.round(It(n)*255)*256+Math.round(It(r)*255)}getHexString(e=Mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt){let n=this.r,r=this.g,i=this.b;t===`srgb`&&(n=Ft(n),r=Ft(r),i=Ft(i));let a=Math.max(n,r,i),o=Math.min(n,r,i),s=0,c=0,l=(o+a)/2;if(o!==a){let e=a-o;c=l<=.5?e/(a+o):e/(2-a-o),s=a===n?(r-i)/e+(r<i?6:0):a===r?(i-n)/e+2:(n-r)/e+4,s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Nt){return e.r=this.r,e.g=this.g,e.b=this.b,t===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b)),e}getStyle(e=Mt){let t=this.getRGB({},e);return`rgb(${Math.round(t.r*255)},${Math.round(t.g*255)},${Math.round(t.b*255)})`}offsetHSL(e,t,n){return this.getHSL(zt),this.setHSL(zt.h+e,zt.s+t,zt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};Bt.prototype.isColor=!0;var Vt={black:0,white:0xffffff,red:0xff0000,green:32768,lime:65280,blue:255,yellow:0xffff00,cyan:65535,magenta:0xff00ff,gray:8421504,grey:8421504,orange:0xffa500};Bt.NAMES=Vt;var Ht=new d,Ut=Array.from({length:8},()=>new d),Wt=class e{constructor(e=new d(1/0,1/0,1/0),t=new d(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0;t<e.length;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0;t<e.count;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t of e)this.expandByPoint(t);return this}setFromCenterAndSize(e,t){return Ht.copy(t).multiplyScalar(.5),this.min.copy(e).sub(Ht),this.max.copy(e).add(Ht),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new e().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t&&r!==void 0)for(let t=0;t<r.count;t++)this.expandByPoint(Ht.fromBufferAttribute(r,t).applyMatrix4(e.matrixWorld));else n.boundingBox===null&&n.computeBoundingBox(),Gt.copy(n.boundingBox).applyMatrix4(e.matrixWorld),this.union(Gt)}for(let n of e.children)this.expandByObject(n,t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n,r=e.normal;return r.x>0?(t=r.x*this.min.x,n=r.x*this.max.x):(t=r.x*this.max.x,n=r.x*this.min.x),r.y>0?(t+=r.y*this.min.y,n+=r.y*this.max.y):(t+=r.y*this.max.y,n+=r.y*this.min.y),r.z>0?(t+=r.z*this.min.z,n+=r.z*this.max.z):(t+=r.z*this.max.z,n+=r.z*this.min.z),t<=-e.constant&&n>=-e.constant}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?(e.makeEmpty(),e):(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5,e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;let t=this.min,n=this.max;return Ut[0].set(t.x,t.y,t.z).applyMatrix4(e),Ut[1].set(t.x,t.y,n.z).applyMatrix4(e),Ut[2].set(t.x,n.y,t.z).applyMatrix4(e),Ut[3].set(t.x,n.y,n.z).applyMatrix4(e),Ut[4].set(n.x,t.y,t.z).applyMatrix4(e),Ut[5].set(n.x,t.y,n.z).applyMatrix4(e),Ut[6].set(n.x,n.y,t.z).applyMatrix4(e),Ut[7].set(n.x,n.y,n.z).applyMatrix4(e),this.setFromPoints(Ut)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Wt.prototype.isBox3=!0;var Gt=new Wt,Kt=new Wt,qt=new d,Jt=class e{constructor(e=new d,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){t===void 0?Kt.setFromPoints(e).getCenter(this.center):this.center.copy(t);let n=0;for(let t of e)n=Math.max(n,this.center.distanceToSquared(t));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}clone(){return new e().copy(this)}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&t.sub(this.center).normalize().multiplyScalar(this.radius).add(this.center),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius))}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qt.subVectors(e,this.center);let t=qt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(qt,n/e),this.radius+=n}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e);let t=this.center.distanceTo(e.center);if(t+e.radius<=this.radius)return this;if(t+this.radius<=e.radius)return this.copy(e);let n=(t+this.radius+e.radius)*.5;return this.center.lerp(e.center,(n-this.radius)/t),this.radius=n,this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}};Jt.prototype.isSphere=!0;var Yt=new d,Xt=new d,Zt=new D,Qt=class e{constructor(e=new d(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(e),this}setFromCoplanarPoints(e,t,n){let r=Yt.subVectors(n,t).cross(Xt.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e)}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}clone(){return new e().copy(this)}normalize(){let e=this.normal.length();if(e===0)return this;let t=1/e;return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}applyMatrix4(e,t){let n=t||Zt.getNormalMatrix(e),r=this.coplanarPoint(Yt).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}};Qt.prototype.isPlane=!0;var $t=new Jt,en=new d,tn=class e{constructor(e=new Qt,t=new Qt,n=new Qt,r=new Qt,i=new Qt,a=new Qt){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){for(let t=0;t<6;t++)this.planes[t].copy(e.planes[t]);return this}clone(){return new e().copy(this)}setFromProjectionMatrix(e,t=f,n=!0){let r=this.planes,i=e.elements,a=i[0],o=i[4],s=i[8],c=i[12],l=i[1],u=i[5],d=i[9],p=i[13],m=i[2],h=i[6],g=i[10],_=i[14],v=i[3],y=i[7],b=i[11],x=i[15];return r[0].setComponents(v+a,y+o,b+s,x+c).normalize(),r[1].setComponents(v-a,y-o,b-s,x-c).normalize(),r[2].setComponents(v+l,y+u,b+d,x+p).normalize(),r[3].setComponents(v-l,y-u,b-d,x-p).normalize(),n?(r[4].setComponents(v-m,y-h,b-g,x-_).normalize(),r[5].setComponents(m,h,g,_).normalize()):t===2e3?(r[4].setComponents(v+m,y+h,b+g,x+_).normalize(),r[5].setComponents(v-m,y-h,b-g,x-_).normalize()):(r[4].setComponents(m,h,g,_).normalize(),r[5].setComponents(v-m,y-h,b-g,x-_).normalize()),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),$t.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere($t)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n].normal;if(en.x=r.x>0?e.max.x:e.min.x,en.y=r.y>0?e.max.y:e.min.y,en.z=r.z>0?e.max.z:e.min.z,t[n].distanceToPoint(en)<0)return!1}return!0}containsPoint(e){for(let t=0;t<6;t++)if(this.planes[t].distanceToPoint(e)<0)return!1;return!0}},nn=class{constructor(){this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}getPoint(){throw Error(`Curve.getPoint() not implemented`)}getPointAt(e,t){return this.getPoint(this.getUtoTmapping(e),t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[0],n=this.getPoint(0),r=0;for(let i=1;i<=e;i++){let a=this.getPoint(i/e);r+=a.distanceTo(n),t.push(r),n=a}return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=n.length,i=t===null?e*n[r-1]:t,a=0,o=r-1;for(;a<=o;){let e=Math.floor(a+(o-a)/2),t=n[e]-i;if(t<0)a=e+1;else if(t>0)o=e-1;else{o=e;break}}let s=o;if(n[s]===i)return s/(r-1);let c=n[s],l=n[s+1];return(s+(i-c)/(l-c))/(r-1)}getTangent(e,t=new d){let n=1e-4,r=Math.max(0,e-n),i=Math.min(1,e+n),a=this.getPoint(r),o=this.getPoint(i);return t.copy(o).sub(a).normalize()}getTangentAt(e,t){return this.getTangent(this.getUtoTmapping(e),t)}computeFrenetFrames(e,t){let n=new d,r=[],i=[],a=[],o=new d,s=new b;for(let t=0;t<=e;t++)r[t]=this.getTangentAt(t/e,new d);i[0]=new d,a[0]=new d;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Math.max(-1,Math.min(1,r[t-1].dot(r[t]))));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Math.max(-1,Math.min(1,i[0].dot(i[e]))))/e;r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}};function rn(e,t,n,r,i){e[0]=t,e[1]=r,e[2]=-3*t+3*n-2*r-i,e[3]=2*t-2*n+r+i}function an(e,t,n,r,i,a){rn(e,n,r,a*(r-t),a*(i-n))}function on(e,t,n,r,i,a,o,s){let c=(n-t)/a-(r-t)/(a+o)+(r-n)/o,l=(r-n)/o-(i-n)/(o+s)+(i-r)/s;c*=o,l*=o,rn(e,n,r,c,l)}var sn=(e,t)=>e[0]+t*(e[1]+t*(e[2]+t*e[3])),cn=[0,0,0,0],ln=[0,0,0,0],un=[0,0,0,0],dn=new d,fn=new d,pn=class e extends nn{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new d){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1);let s,c;s=this.closed||a>0?n[(a-1)%r]:dn.subVectors(n[0],n[1]).add(n[0]);let l=n[a%r],u=n[(a+1)%r];if(c=this.closed||a+2<r?n[(a+2)%r]:fn.subVectors(n[r-1],n[r-2]).add(n[r-1]),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),on(cn,s.x,l.x,u.x,c.x,t,n,r),on(ln,s.y,l.y,u.y,c.y,t,n,r),on(un,s.z,l.z,u.z,c.z,t,n,r)}else an(cn,s.x,l.x,u.x,c.x,this.tension),an(ln,s.y,l.y,u.y,c.y,this.tension),an(un,s.z,l.z,u.z,c.z,this.tension);return t.set(sn(cn,o),sn(ln,o),sn(un,o))}copy(e){return super.copy(e),this.points=e.points.map(e=>e.clone()),this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}clone(){return new e().copy(this)}};pn.prototype.isCatmullRomCurve3=!0;var mn=new Float32Array(1),hn=new Uint32Array(mn.buffer);function gn(e){Math.abs(e)>65504&&console.warn(`DataUtils.toHalfFloat(): value out of range.`),e=Math.max(-65504,Math.min(65504,e)),mn[0]=e;let t=hn[0],n=t>>>16&32768,r=t>>>23&255,i=t&8388607;if(r===255)return n|31744|i>>>13;let a=r-127+15;return a>=31?n|31744:a<=0?a<-10?n:n|(i|8388608)>>>14-a:n|a<<10|i>>>13}var _n={hooks:{},version:0,set(e,t){this.hooks[e]=t,this.version++},modules(){return Object.values(this.hooks).filter(Boolean)}},vn={directModulation:`fn hookDirectModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 1.0 ); }`,ambientModulation:`fn hookAmbientModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 1.0 ); }`,shadowPosition:`fn hookShadowPosition( P: vec3f, N: vec3f, pixel: vec2f ) -> vec3f { return P; }`,bounce:`fn hookBounce( P: vec3f, N: vec3f ) -> vec3f { return vec3f( 0.0 ); }`,localLights:`fn hookLocalLights( s: Surface, P: vec3f, N: vec3f, V: vec3f, acc: ptr<function, LightAccum> ) {}`,envSpecular:`fn hookEnvSpecular( R: vec3f, roughness: f32 ) -> vec3f { let t = sat( R.y * 0.5 + 0.5 ); return mix( frame.horizonColor * 0.6, frame.skyIrradiance * PI, t ) * frame.envIntensity; }`,envDiffuse:`fn hookEnvDiffuse( N: vec3f ) -> vec3f { return mix( frame.horizonColor * 0.25, frame.skyIrradiance, N.y * 0.5 + 0.5 ) * frame.envIntensity; }`};function yn(){let e=[];for(let t in vn){let n=_n.hooks[t];n?e.push(n):e.push(xn(t))}return e}var bn={};function xn(e){return bn[e]||(bn[e]=new P({name:`hook-`+e+`-default`,deps:[En],code:vn[e]}))}var Sn=new $e(`SunShadow`,{matrices:[`mat4x4f[4]`,[new b,new b,new b,new b]],cascades:[`vec4f[4]`,[new jt,new jt,new jt,new jt]],count:[`u32`,0],mapSize:[`f32`,2048],bias:[`f32`,2e-5],fade:[`f32`,1],pcssCascades:[`u32`,1],sunAngularDiameter:[`f32`,.00925],enabled:[`f32`,0],pad:[`f32`,0],blend:[`vec4f[4]`,[new jt,new jt,new jt,new jt]]}),Cn=null;function wn(e){Cn=e}var Tn=new P({name:`sunShadow`,deps:[F],uniforms:Sn,uniformName:`shadowParams`,bindings:{sunShadowMap:{texture:()=>Cn,viewDimension:`2d-array`}},code:`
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
`}),En=new P({name:`surface`,deps:[F],code:`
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
`}),Dn=new P({name:`lighting`,deps:[F,En,Tn],code:`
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
`}),On={position:`vec3f`,normal:`vec3f`,uv:`vec2f`,color:`vec4f`},kn={normal:`vec3f( 0.0, 1.0, 0.0 )`,uv:`vec2f( 0.0 )`,color:`vec4f( 1.0 )`},An=/^(u32|i32|vec[234][ui])$/;function jn(e){return e===`f32`?`0.0`:e===`u32`?`0u`:e===`i32`?`0i`:`${e}()`}function Mn(e,t,n){let i=n.kind,a=new Set(t.map(e=>e.name)),o=e.allDefines();o.PASS_MAIN=+(i===`main`),o.PASS_DEPTH=+(i===`depth`),o.PASS_COLOR=+(i===`color`),o.PASS_LATE=+!!n.late,o.LIT=+!!e.lit,o.INSTANCED=+!!a.has(`instanceMatrix0`),o.INSTANCE_COLOR=+!!a.has(`instanceColor`),Object.assign(o,n.defines||{}),o.CLIP_DISTANCES=o.REFRACTION_CLIP&&r.features.has(`clip-distances`)?1:0;let s=`struct VertexIn {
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
`;let l=i===`main`,u=0,d=`struct VSOut {
	@builtin( position ) clip: vec4f,
`;d+=`\t@location( ${u++} ) worldPos: vec3f,\n`,d+=`\t@location( ${u++} ) normal: vec3f,\n`,d+=`\t@location( ${u++} ) uv: vec2f,\n`,d+=`\t@location( ${u++} ) color: vec4f,\n`,l&&(d+=`\t@location( ${u++} ) curClip: vec4f,\n`,d+=`\t@location( ${u++} ) prevClip: vec4f,\n`);for(let t in e.varyings){let n=e.varyings[t];d+=`\t@location( ${u++} )${An.test(n)?` @interpolate( flat )`:``} ${t}: ${n},\n`}if(d+=`};
`,o.CLIP_DISTANCES){let e=[...d.matchAll(/\s(\w+): [^,]+,\n/g)].map(e=>e[1]);d+=d.replace(`struct VSOut {`,`struct VSOutClip {`).replace(/};\n$/,`	@builtin( clip_distances ) clipDistances: array<f32, 1>,
};
`),d+=`fn vsClip( o: VSOut, d: f32 ) -> VSOutClip {\n\tvar c: VSOutClip;\n${e.map(e=>`\tc.${e} = o.${e};\n`).join(``)}\tc.clipDistances[ 0 ] = d;\n\treturn c;\n}\n`}let f=``;for(let e in On)if(a.has(e)){let n=t.find(t=>t.name===e);e===`color`&&n.wgsl===`vec3f`?f+=`	v.color = vec4f( i.color, 1.0 );
`:f+=`\tv.${e} = i.${e};\n`}else e!==`position`&&(f+=`\tv.${e} = ${kn[e]};\n`);for(let t in e.attributes)f+=a.has(t)?`\tv.${t} = i.${t};\n`:`\tv.${t} = ${jn(e.attributes[t])};\n`;let p=`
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
`,m=e.shadow?`fn materialShadow( in: FragInput ) -> bool {\n${e.shadow}\n}\n`:``;o.HAS_SHADOW_HOOK=+!!e.shadow,o.NEEDS_DEPTH_FRAGMENT=i===`depth`&&(e.alphaTest>0||e.shadow)?1:0,o.HAS_POSITION=+!!a.has(`position`);let h=p.replace(`fn fragInput(`,m+`fn fragInput(`).replace(/\bTRANSPARENT_F\b/g,e.transparent?`true`:`false`).replace(/\bVELOCITY_WEIGHT\b/g,Nn(e.velocityWeight)).replace(/\bREFRACTION_CLIP_MARGIN\b/g,Nn((n.defines&&n.defines.REFRACTION_CLIP_MARGIN)??0)),g=[F,En,...e.modules];return(i!==`depth`||it(e.modules).includes(Dn))&&(g=[F,En,...yn(),Dn,...e.modules]),e.lightingHooks===!1&&!it(e.modules).includes(Dn)&&(g=[F,En,Tn,...e.modules]),{code:h,modules:g,defines:o,bindings:{mat:{uniform:e.uniformBlock},...e.bindings},hasFragment:i!==`depth`||o.NEEDS_DEPTH_FRAGMENT===1}}function Nn(e){let t=String(e);return t.includes(`.`)||t.includes(`e`)?t:t+`.0`}var Pn=0,Fn={color:[`vec3f`,null],opacity:[`f32`,1],emissive:[`vec3f`,null],roughness:[`f32`,1],metalness:[`f32`,0],alphaTest:[`f32`,0]},In=class{constructor(e={}){this.id=Pn++,this.isMaterial=!0,this.name=e.name||`material`+this.id,this.version=0,this.modules=e.modules||[],this.varyings=e.varyings||{},this.attributes=e.attributes||{},this.vertex=e.vertex||``,this.surface=e.surface||``,this.output=e.output||``,this.shadow=e.shadow||``,this.defines={...e.defines||{}},this.lit=e.lit!==!1,this.side=e.side||`front`,this.transparent=!!e.transparent,this.blending=e.blending||(this.transparent?`normal`:`none`),this.depthWrite=e.depthWrite??!this.transparent,this.depthTest=e.depthTest??!0,this.depthCompare=e.depthCompare||null,this.depthBias=e.depthBias||0,this.depthBiasSlopeScale=e.depthBiasSlopeScale||0,this.colorWrite=e.colorWrite??!0,this.topology=e.topology||`triangle-list`,this.visible=e.visible??!0,this.vertexColors=!!e.vertexColors,this.velocityWeight=e.velocityWeight??1,this.underwaterLighting=e.underwaterLighting||`full`,this.appliesHillShadow=!!e.appliesHillShadow,this.localLightsCheap=!!e.localLightsCheap,this.receiveShadows=e.receiveShadows??!0,this.userData=e.userData||{};let t={...Fn};for(let n in e.uniforms||{})t[n]=e.uniforms[n];this.uniformBlock=new $e(`MaterialParams`+this.id,t,{label:this.name}),this.uniforms=this.uniformBlock.fields;let n=this.uniforms;n.color.value=Rn(e.color,new Bt(1,1,1)),n.emissive.value=Rn(e.emissive,new Bt(0,0,0)),e.roughness!==void 0&&(n.roughness.value=e.roughness),e.metalness!==void 0&&(n.metalness.value=e.metalness),e.opacity!==void 0&&(n.opacity.value=e.opacity),e.alphaTest!==void 0&&(n.alphaTest.value=e.alphaTest),this.bindings={};for(let t in e.textures||{}){let n=e.textures[t];this.bindings[t]=n&&n.isTexture||typeof n==`function`?{texture:n}:n}for(let t in e.storage||{}){let n=e.storage[t];this.bindings[t]=n&&n.isStorageBuffer?{storage:n,access:`read`}:n}Object.assign(this.bindings,e.bindings||{}),this._listeners=[]}get color(){return this.uniforms.color.value}set color(e){this.uniforms.color.value=Rn(e,this.uniforms.color.value)}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=Rn(e,this.uniforms.emissive.value)}get roughness(){return this.uniforms.roughness.value}set roughness(e){this.uniforms.roughness.value=e}get metalness(){return this.uniforms.metalness.value}set metalness(e){this.uniforms.metalness.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms.opacity.value=e}get alphaTest(){return this.uniforms.alphaTest.value}set alphaTest(e){e>0!=this.uniforms.alphaTest.value>0&&(this.needsUpdate=!0),this.uniforms.alphaTest.value=e}set(e,t){this.uniformBlock.set(e,t)}set needsUpdate(e){e&&this.version++}setDefine(e,t){this.defines[e]!==t&&(this.defines[e]=t,this.version++)}pipelineKey(){return`${this.id}.${this.version}.${this.side}.${this.transparent}.${typeof this.blending==`string`?this.blending:JSON.stringify(this.blending)}.${this.depthWrite}.${this.depthTest}.${this.depthCompare}.${this.colorWrite}.${this.topology}.${this.alphaTest>0}.${this.underwaterLighting}.${this.appliesHillShadow}.${this.localLightsCheap}.${this.receiveShadows}.${this.depthBias}.${this.depthBiasSlopeScale}.${this.vertexColors}`}allDefines(){return{...this.defines,UNDERWATER_LIGHTING:{none:0,lite:1,full:2}[this.underwaterLighting]??2,HILL_SHADOW_SELF:+!!this.appliesHillShadow,LOCAL_LIGHTS_CHEAP:+!!this.localLightsCheap,ALPHA_TEST:+(this.alphaTest>0),DOUBLE_SIDED:+(this.side===`double`),BACK_SIDE:+(this.side===`back`),TRANSPARENT:+!!this.transparent,RECEIVE_SHADOWS:+!!this.receiveShadows}}addEventListener(e,t){e===`dispose`&&this._listeners.push(t)}dispose(){for(let e of this._listeners)e({target:this})}clone(){let e=Object.create(Object.getPrototypeOf(this));return Object.assign(e,this),e.id=Pn++,e.version=0,e.defines={...this.defines},e.bindings={...this.bindings},e.uniformBlock=new $e(`MaterialParams`+e.id,Object.fromEntries(this.uniformBlock.order.map(e=>[e,[this.uniformBlock.layout[e].typeStr,Ln(this.uniforms[e].value)]])),{label:e.name}),e.uniforms=e.uniformBlock.fields,e._listeners=[],e}};function Ln(e){return e&&typeof e==`object`&&e.clone?e.clone():Array.isArray(e)?e.map(Ln):e}function Rn(e,t){return e==null?t:e.isColor?t.copy?t.copy(e):e.clone():typeof e==`number`||typeof e==`string`?t.set(e):Array.isArray(e)?t.setRGB(e[0],e[1],e[2]):e.isVector3?t.setRGB(e.x,e.y,e.z):t}function zn(e){if(!e||e===`none`)return;if(typeof e==`object`)return e;let t=(e,t,n=`add`)=>({srcFactor:e,dstFactor:t,operation:n});switch(e){case`normal`:return{color:t(`src-alpha`,`one-minus-src-alpha`),alpha:t(`one`,`one-minus-src-alpha`)};case`premultiplied`:return{color:t(`one`,`one-minus-src-alpha`),alpha:t(`one`,`one-minus-src-alpha`)};case`additive`:return{color:t(`src-alpha`,`one`),alpha:t(`zero`,`one`)};case`add`:return{color:t(`one`,`one`),alpha:t(`one`,`one`)};case`multiply`:return{color:t(`dst`,`zero`),alpha:t(`zero`,`one`)};case`min`:return{color:t(`one`,`one`,`min`),alpha:t(`one`,`one`,`min`)};case`max`:return{color:t(`one`,`one`,`max`),alpha:t(`one`,`one`,`max`)}}throw Error(`unknown blending `+e)}var Bn={view:`mat4x4f`,proj:`mat4x4f`,viewProj:`mat4x4f`,invView:`mat4x4f`,invProj:`mat4x4f`,invViewProj:`mat4x4f`,viewProjNoJitter:`mat4x4f`,prevViewProjNoJitter:`mat4x4f`,cameraPos:[`vec3f`,new d],near:[`f32`,.1],prevCameraPos:[`vec3f`,new d],far:[`f32`,6e4],resolution:[`vec2f`,new N(1,1)],invResolution:[`vec2f`,new N(1,1)],outputResolution:[`vec2f`,new N(1,1)],jitter:[`vec2f`,new N],prevJitter:[`vec2f`,new N],frameIndex:[`u32`,0],time:[`f32`,0],dt:[`f32`,1/60],seaLevel:[`f32`,0],sunDir:[`vec3f`,new d(.3,.6,-.7).normalize()],night:[`f32`,0],sunColor:[`vec3f`,new Bt(1,1,1)],exposure:[`f32`,1],skyIrradiance:[`vec3f`,new Bt(.3,.4,.6)],cameraUnderwater:[`f32`,0],horizonColor:[`vec3f`,new Bt(.6,.7,.8)],cameraWaterHeight:[`f32`,0],waterAbsorption:[`vec3f`,new d(.42,.075,.035)],windSpeed:[`f32`,7],waterScattering:[`vec3f`,new d(.012,.018,.024)],envIntensity:[`f32`,1],windDir:[`vec2f`,new N(.35,.94).normalize()],reversedDepth:[`f32`,1],pad0:[`f32`,0],origin:[`vec3f`,new d],pad1:[`f32`,0],debug:[`vec4f`,new jt]},Vn=[`view`,`proj`,`viewProj`,`invView`,`invProj`,`invViewProj`,`viewProjNoJitter`,`prevViewProjNoJitter`,`cameraPos`,`near`,`prevCameraPos`,`far`,`resolution`,`invResolution`,`jitter`,`prevJitter`,`reversedDepth`],I=new $e(`Frame`,Bn,{label:`frame`});St(I);function Hn(e){let t=new $e(`Frame`,Bn,{label:e});return t.onBeforePack=()=>{for(let e of I.order)Vn.includes(e)||(t.fields[e].value=I.fields[e].value)},t}var L=I.fields,Un={time:L.time,dt:L.dt,seaLevel:L.seaLevel,sunDir:L.sunDir,sunColor:L.sunColor,skyIrradiance:L.skyIrradiance,horizonColor:L.horizonColor,waterAbsorption:L.waterAbsorption,waterScattering:L.waterScattering,cameraUnderwater:L.cameraUnderwater,cameraWaterHeight:L.cameraWaterHeight,exposure:L.exposure,windDir:L.windDir,windSpeed:L.windSpeed,night:L.night,envIntensity:L.envIntensity},Wn=new b,Gn=new d;function Kn(e){Gn.copy(e),I.fields.origin.value.copy(e)}function qn(){return Gn}function Jn(e,t,n,{jitterX:r=0,jitterY:i=0,prevViewProj:a=null,prevCameraPos:o=null,prevOrigin:s=null,block:c=I}={}){let l=c.fields;e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert();let u=Gn,f=e.matrixWorld.clone(),p=f.elements;p[12]-=u.x*p[15],p[13]-=u.y*p[15],p[14]-=u.z*p[15];let m=f.clone().invert(),h=e.projectionMatrix;l.view.value=m,l.proj.value=h.clone();let g=new b().multiplyMatrices(h,m);l.viewProjNoJitter.value=g.clone();let _=2*r/t,v=2*i/n;Wn.makeTranslation(_,v,0);let y=new b().multiplyMatrices(Wn,g);l.viewProj.value=y,l.invView.value=f,l.invProj.value=h.clone().invert(),l.invViewProj.value=y.clone().invert();let x=s?u.x-s.x:0,S=s?u.y-s.y:0,C=s?u.z-s.z:0;l.prevViewProjNoJitter.value=a?a.clone().multiply(Wn.makeTranslation(x,S,C)):g.clone(),l.cameraPos.value=new d().setFromMatrixPosition(f),l.prevCameraPos.value=o?o.clone().sub(new d(x,S,C)):l.cameraPos.value.clone(),l.near.value=e.near,l.far.value=e.far,l.resolution.value=new N(t,n),l.invResolution.value=new N(1/t,1/n),l.prevJitter.value=l.jitter.value?l.jitter.value.clone():new N,l.jitter.value=new N(_,v),l.reversedDepth.value=e.reversedDepth===!1?0:1}var Yn=new Jt,Xn=new tn,Zn=new b,Qn=new d,$n=new d,er=new WeakMap;function tr(e,t,n){e.set(n,t);let r=qn();if(r.x!==0||r.y!==0||r.z!==0)for(let i=0;i<4;i++){let a=n[i*4+3];a!==0&&(e[t+i*4]=n[i*4]-r.x*a,e[t+i*4+1]=n[i*4+1]-r.y*a,e[t+i*4+2]=n[i*4+2]-r.z*a)}}var nr=0,rr=256,ir=class{constructor(){this.pipelines=new Map,this.geometries=new WeakMap,this.capacity=8192,this.drawBuffer=null,this.drawData=null,this.drawCount=0,this.frame=-1,this.stats={draws:0,triangles:0,pipelines:0},this.drawLayout=null,this.drawBindGroup=null,this.syncPipelines=!0}_ensureDrawBuffer(){this.drawBuffer&&this.drawData.byteLength>=this.capacity*rr||(this.drawBuffer&&this.drawBuffer.destroy(),this.drawBuffer=r.device.createBuffer({label:`draws`,size:this.capacity*rr,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.drawData=new Float32Array(this.capacity*rr/4),this.drawLayout=vt([{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:160}}],`draw`),this.drawBindGroup=r.device.createBindGroup({label:`draws`,layout:this.drawLayout,entries:[{binding:0,resource:{buffer:this.drawBuffer,size:160}}]}))}_beginFrame(){this.frame!==r.frame&&(this.frame=r.frame,this._ensureDrawBuffer(),this.drawCount>this.capacity*.75&&(this.capacity*=2,this._ensureDrawBuffer()),this.drawCount=0,r.onSubmit(()=>{this.drawCount&&r.queue.writeBuffer(this.drawBuffer,0,this.drawData.buffer,0,this.drawCount*rr)}),this.stats.draws=0,this.stats.triangles=0)}_slot(e){let t=e.__draw;if(t||=e.__draw={frame:-1,slot:0,cur:new Float64Array(16),prev:new Float64Array(16),has:!1},t.frame===r.frame)return t.slot;if(this.drawCount>=this.capacity)throw Error(`MeshRenderer: draw buffer full`);t.frame=r.frame,t.slot=this.drawCount++;let n=e.matrixWorld.elements;t.has&&!e.resetVelocity?t.prev.set(t.cur):t.prev.set(n),t.cur.set(n),t.has=!0,e.resetVelocity=!1;let i=t.slot*rr/4,a=this.drawData;tr(a,i,t.cur),tr(a,i+16,e.staticVelocity?t.cur:t.prev);let o=e.drawParams;if(a[i+32]=e.id??0,a[i+33]=o?o[0]:0,a[i+34]=o?o[1]:0,a[i+35]=o?o[2]:0,o&&o.length>3)for(let e=0;e<4;e++)a[i+36+e]=o[3+e]??0;return t.slot}_geometryGPU(e){let t=this.geometries.get(e);return t||(t={buffers:new Map,index:null,indexVersion:-1},this.geometries.set(e,t),e.addEventListener&&e.addEventListener(`dispose`,()=>{for(let e of t.buffers.values())e.buffer.destroy();t.index&&t.index.buffer.destroy(),this.geometries.delete(e)})),t}_attributeBuffer(e,t){let n=this._geometryGPU(e),i=t.isInterleavedBufferAttribute?t.data:t;if(i.gpuBuffer)return i.gpuBuffer.getGPU?i.gpuBuffer.getGPU():i.gpuBuffer;let a=n.buffers.get(i),o=i.version??0;if(a&&a.version===o&&a.array===i.array)return a.buffer;let s=cr(t);if((!a||a.size<s.byteLength)&&(a&&a.buffer.destroy(),a={buffer:r.device.createBuffer({label:t.name||`attribute`,size:Math.max(16,ar(s.byteLength)),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),size:s.byteLength,version:-1},n.buffers.set(i,a)),a.version!==o){let e=i.updateRanges&&i.updateRanges.length&&a.version>=0?i.updateRanges:null;if(e&&s.array===i.array){let t=i.array.BYTES_PER_ELEMENT;for(let n of e)r.queue.writeBuffer(a.buffer,n.start*t,i.array.buffer,i.array.byteOffset+n.start*t,ar(n.count*t));i.clearUpdateRanges?i.clearUpdateRanges():i.updateRanges.length=0}else or(a.buffer,s);a.version=o}return a.array=i.array,a.buffer}_indexBuffer(e){let t=e.index;if(!t)return null;let n=this._geometryGPU(e);if(n.indexRef&&n.indexSrc===t.array&&n.indexVersion===(t.version??0))return n.indexRef;let i=t.array instanceof Uint16Array||t.array instanceof Uint32Array?t.array:new Uint32Array(t.array);return(!n.index||n.index.size<i.byteLength)&&(n.index&&n.index.buffer.destroy(),n.index={buffer:r.device.createBuffer({label:`index`,size:Math.max(16,ar(i.byteLength)),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),size:i.byteLength},n.indexVersion=-1),n.indexVersion!==(t.version??0)&&(or(n.index.buffer,i),n.indexVersion=t.version??0),n.indexSrc=t.array,n.indexRef={buffer:n.index.buffer,format:i instanceof Uint16Array?`uint16`:`uint32`},n.indexRef}_cachedLayout(e,t,n){let r=er.get(t);r||er.set(t,r=new Map);let i=e.isInstancedMesh?e.instanceColor?2:1:0,a=i?n.id+`:`+i:n.id,o=r.get(a);if(o&&o.version===n.version&&o.attrsVersion===t.attributesVersion&&(!i||o.instanceMatrix===e.instanceMatrix)){let e=o.refs,n=o.names,r=t.attributes,i=!0;for(let t=0;t<n.length;t++)if(r[n[t]]!==e[t]){i=!1;break}if(i)return o.vl}let s=this._layout(e,t,n),c=s.layout.filter(e=>!e.name.startsWith(`instance`)).map(e=>e.name);return o={version:n.version,attrsVersion:t.attributesVersion,instanceMatrix:e.instanceMatrix,names:c,refs:c.map(e=>t.attributes[e]),vl:s},s.pipelines=new Map,r.set(a,o),s}_layout(e,t,n){let r=[],i=[`position`,`normal`,`uv`,`color`,...Object.keys(n.attributes)];for(let e of i){let i=t.attributes[e];i&&(e!==`color`||n.vertexColors||n.attributes.color)&&r.push({name:e,attr:i})}if(e.isInstancedMesh){for(let t=0;t<4;t++)r.push({name:`instanceMatrix`+t,attr:e.instanceMatrix,column:t});e.instanceColor&&r.push({name:`instanceColor`,attr:e.instanceColor})}let a=[],o=[],s=new Map,c=0;for(let e of r){let t=e.attr,r=t.isInterleavedBufferAttribute?t.data:t,i=!!(t.isInstancedBufferAttribute||r.isInstancedInterleavedBuffer||t.meshPerAttribute||r.meshPerAttribute)||e.name.startsWith(`instance`),l=ur(t),u=s.get(r);if(u===void 0){u=a.length,s.set(r,u);let e=t.isInterleavedBufferAttribute?t.data.stride*l.bytesPerComponent:t.itemSize*l.bytesPerComponent;a.push({src:r,attr:t,layout:{arrayStride:l.converted?l.itemSize*4:e,stepMode:i?`instance`:`vertex`,attributes:[]}})}let d=t.isInterleavedBufferAttribute?t.offset*l.bytesPerComponent:0,f=l.format,p=l.wgsl;e.column!==void 0&&(d=e.column*16,f=`float32x4`,p=`vec4f`),a[u].layout.attributes.push({shaderLocation:c,offset:d,format:f}),(e.name===`position`||e.name===`normal`)&&(p=`vec3f`),e.name===`uv`&&(p=`vec2f`),e.name===`color`&&(p=t.itemSize===4?`vec4f`:`vec3f`),e.name===`instanceColor`&&(p=`vec3f`),n.attributes[e.name]&&(p=n.attributes[e.name]),o.push({name:e.name,wgsl:p,location:c,instanced:i}),c++}return{key:o.map(e=>`${e.name}:${e.wgsl}`).join(`,`)+`|`+a.map(e=>`${e.layout.arrayStride}/${e.layout.stepMode}/${e.layout.attributes.map(e=>e.format+`@`+e.offset).join(`;`)}`).join(`,`),layout:o,buffers:a}}_pipeline(e,t,n){e.__pkFrame!==r.frame&&(e.__pk=e.pipelineKey()+`|`+_n.version,e.__pkFrame=r.frame);let i=n.passKey,a=t.pipelines&&t.pipelines.get(i);if(a&&a.materialKey===e.__pk)return a.p;let o=`${e.__pk}|${t.key}|${i}`,s=this.pipelines.get(o);return s||=this._createPipeline(e,t,n,o),t.pipelines&&t.pipelines.set(i,{materialKey:e.__pk,p:s}),s}_createPipeline(e,t,n,i){let a=Mn(e,t.layout,n),o=Et({modules:a.modules,bindings:a.bindings,code:a.code,defines:a.defines,stage:`render`,label:e.name}),s=At(o.code,e.name);this._ensureDrawBuffer();let c=r.device.createPipelineLayout({bindGroupLayouts:[o.group0.layout,o.bindings.layout,this.drawLayout]}),l=zn(e.blending),u=[];n.kind===`main`?u=[{format:n.colorFormats[0],blend:e.transparent||n.late?l:void 0,writeMask:e.colorWrite?GPUColorWrite.ALL:0},{format:n.colorFormats[1],blend:n.late?zn(`premultiplied`):void 0,writeMask:e.colorWrite?GPUColorWrite.ALL:0},{format:n.colorFormats[2],blend:zn(`normal`),writeMask:e.colorWrite?GPUColorWrite.ALL:0}]:n.kind===`color`&&(u=n.colorFormats.map(t=>({format:t,blend:l,writeMask:e.colorWrite?GPUColorWrite.ALL:0})));let d=e.side,f=n.cullOverride||(d===`double`?`none`:d===`back`?`front`:`back`),p=e.depthTest?e.depthCompare||n.depthCompare:`always`,m={label:e.name+` `+n.kind,layout:c,vertex:{module:s,entryPoint:`vs`,buffers:t.buffers.map(e=>e.layout)},primitive:{topology:e.topology,cullMode:f,frontFace:`ccw`}};a.hasFragment&&(m.fragment={module:s,entryPoint:`fs`,targets:u}),n.depthFormat&&(m.depthStencil={format:n.depthFormat,depthWriteEnabled:e.depthWrite,depthCompare:p,depthBias:n.kind===`depth`?n.depthBias||0:e.depthBias,depthBiasSlopeScale:n.kind===`depth`?n.depthBiasSlopeScale||0:e.depthBiasSlopeScale});let h={handle:r.renderPipeline(m),bindings:o.bindings,label:m.label};return this.pipelines.set(i,h),this.stats.pipelines=this.pipelines.size,h}collect(e,{camera:t,layerMask:n=0xffffffff,filter:r=null,kind:i=`main`,cull:a=!0}){let o=[],s=[];t&&(t.updateMatrixWorld(),Zn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse.copy(t.matrixWorld).invert()),Xn.setFromProjectionMatrix(Zn,t.reversedDepth!==!1),$n.setFromMatrixPosition(t.matrixWorld));let c=this.precompiling,l=e=>{if(e.visible||c){e.isMesh&&e.material&&e.geometry&&(e.layers.mask&n)!==0&&(!r||r(e))&&(i!==`depth`||e.castShadow)&&(c||!a||!t||e.frustumCulled===!1||this._inFrustum(e))&&(e.onBeforeRender&&e.onBeforeRender(null,null,t,e.geometry,e.material,null),(e.visible||c)&&this._addItems(e,o,s));for(let t of e.children)l(t)}};return e.updateMatrixWorld(),l(e),o.sort((e,t)=>e.renderOrder-t.renderOrder||e.pipeKey-t.pipeKey||e.z-t.z),s.sort((e,t)=>e.renderOrder-t.renderOrder||t.z-e.z),{opaque:o,transparent:s}}_inFrustum(e){let t=null;return e.isInstancedMesh?(!e.boundingSphere&&e.computeBoundingSphere&&e.computeBoundingSphere(),t=e.boundingSphere):(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),t=e.geometry.boundingSphere),!t||t.radius<0||!Number.isFinite(t.radius)||(Yn.copy(t).applyMatrix4(e.matrixWorld),Xn.intersectsSphere(Yn))}_addItems(e,t,n){let r=e.geometry,i=Array.isArray(e.material)?e.material:null,a=Qn.setFromMatrixPosition(e.matrixWorld).distanceToSquared($n),o=(i,o,s)=>{if(!i||!i.visible&&!this.precompiling)return;let c={object:e,geometry:r,material:i,start:o,count:s,z:a,renderOrder:e.renderOrder||0,pipeKey:i.id};(i.transparent?n:t).push(c)},s=r.drawRange||{start:0,count:1/0};if(i&&r.groups&&r.groups.length)for(let e of r.groups){let t=Math.max(e.start,s.start),n=Math.min(e.start+e.count,s.start+s.count);n>t&&o(i[e.materialIndex],t,n-t)}else o(i?i[0]:e.material,s.start,s.count)}render(e,t){this._beginFrame(),t={kind:`main`,late:!1,colorFormats:[],depthFormat:null,depthCompare:`greater-equal`,frameBlock:I,layerMask:0xffffffff,...t},t.passKey=`${t.kind}.${+!!t.late}.${t.colorFormats.join(`,`)}.${t.depthFormat}.${t.depthCompare}.${t.cullOverride||``}.${t.defines?JSON.stringify(t.defines):``}`;let n=t.items||this.collect(e,t),i=r.getEncoder(),a=(t.colorViews||[]).map((e,n)=>{let r=t.clearColors?t.clearColors[n]:null;return{view:e,loadOp:r?`clear`:`load`,storeOp:`store`,clearValue:r||[0,0,0,0]}}),o={label:t.label||t.kind,colorAttachments:a};t.depthView&&(o.depthStencilAttachment={view:t.depthView,depthLoadOp:t.clearDepth===null||t.clearDepth===void 0?`load`:`clear`,depthStoreOp:`store`,depthClearValue:t.clearDepth??0}),t.timestampWrites&&(o.timestampWrites=t.timestampWrites);let s=i.beginRenderPass(o);t.viewport&&s.setViewport(...t.viewport),s.setBindGroup(0,Tt(t.frameBlock,`render`).getBindGroup()),this.drawItems(s,n.opaque,t),t.betweenLists&&t.betweenLists(s),this.drawItems(s,n.transparent,t),t.after&&t.after(s),s.end()}drawItems(e,t,n){let i=null,a=null,o=++nr;for(let s of t){let{object:t,geometry:c,material:l}=s;if(!c.attributes.position&&!c.vertexCount&&!c.indirect)continue;let u,d;if(this.precompiling){try{u=this._cachedLayout(t,c,l),d=this._pipeline(l,u,n)}catch{continue}continue}u=this._cachedLayout(t,c,l),d=this._pipeline(l,u,n);let f=d.handle.pipeline||(this.syncPipelines?r.ready(d.handle):null);if(!f)continue;d!==i&&(e.setPipeline(f),i=d);let p=d.bindings.getBindGroup(o);p!==a&&(e.setBindGroup(1,p),a=p),e.setBindGroup(2,this.drawBindGroup,[this._slot(t)*rr]);for(let t=0;t<u.buffers.length;t++)e.setVertexBuffer(t,this._attributeBuffer(c,u.buffers[t].attr));let m=t.isInstancedMesh?t.count:c.instanceCount??1;if(m===0)continue;let h=this._indexBuffer(c);if(c.indirect){let t=c.indirect.buffer.getGPU?c.indirect.buffer.getGPU():c.indirect.buffer,n=c.indirect.offsets||[c.indirect.offset||0];h&&e.setIndexBuffer(h.buffer,h.format);for(let r of n)h?e.drawIndexedIndirect(t,r):e.drawIndirect(t,r),this.stats.draws++}else{if(h){let t=Math.min(s.count,c.index.count-s.start);if(t<=0)continue;e.setIndexBuffer(h.buffer,h.format),e.drawIndexed(t,m===1/0?1:m,s.start,0,0),this.stats.triangles+=t/3*m}else{let t=c.attributes.position?c.attributes.position.count:c.vertexCount,n=Math.min(s.count,t-s.start);if(n<=0)continue;e.draw(n,m,s.start,0),this.stats.triangles+=n/3*m}this.stats.draws++}}}};function ar(e){return Math.ceil(e/4)*4}function or(e,t){if(t.byteLength%4==0){r.queue.writeBuffer(e,0,t.buffer,t.byteOffset,t.byteLength);return}let n=new Uint8Array(ar(t.byteLength));n.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.queue.writeBuffer(e,0,n)}var sr=new WeakMap;function cr(e){let t=e.isInterleavedBufferAttribute?e.data:e;if(!ur(e).converted)return t.array;let n=sr.get(t);if(n&&n.version===t.version)return n.array;let r=e.count,i=e.itemSize,a=new Float32Array(r*i),o=e.normalized?lr(t.array):1;for(let e=0;e<r*i;e++)a[e]=t.array[e]/o;return sr.set(t,{version:t.version,array:a}),a}function lr(e){return e instanceof Uint8Array?255:e instanceof Int8Array?127:e instanceof Uint16Array?65535:e instanceof Int16Array?32767:1}function ur(e){let t=(e.isInterleavedBufferAttribute?e.data:e).array,n=e.itemSize,r=e.normalized,i=e=>n===1?e:`vec${n}${e===`f32`?`f`:e===`u32`?`u`:`i`}`;if(t instanceof Float32Array)return{format:n===1?`float32`:`float32x${n}`,wgsl:i(`f32`),bytesPerComponent:4,itemSize:n};if(t instanceof Uint32Array)return{format:n===1?`uint32`:`uint32x${n}`,wgsl:i(`u32`),bytesPerComponent:4,itemSize:n};if(t instanceof Int32Array)return{format:n===1?`sint32`:`sint32x${n}`,wgsl:i(`i32`),bytesPerComponent:4,itemSize:n};let a={Uint8Array:[`uint8`,`unorm8`,1],Int8Array:[`sint8`,`snorm8`,1],Uint16Array:[`uint16`,`unorm16`,2],Int16Array:[`sint16`,`snorm16`,2]}[t.constructor.name];return a&&(n===2||n===4)&&!e.isInterleavedBufferAttribute?{format:(r?a[1]:a[0])+`x`+n,wgsl:i(r?`f32`:t instanceof Uint8Array||t instanceof Uint16Array?`u32`:`i32`),bytesPerComponent:a[2],itemSize:n}:{format:n===1?`float32`:`float32x${n}`,wgsl:i(`f32`),bytesPerComponent:4,itemSize:n,converted:!0}}var dr=class{constructor(e){this.container=e,this.renderScale=1,this.clock=new Je,this.frame=0,this.onResize=[]}async init(){let e=document.createElement(`canvas`);e.tabIndex=0,this.container.appendChild(e),this.canvas=e,this.domElement=e,await r.init({canvas:e}),this.meshRenderer=new ir,this.meshRenderer.syncPipelines=!1,this.camera=new We(62,window.innerWidth/window.innerHeight,.06,6e4),this.scene=new Ke,window.addEventListener(`resize`,()=>this.resize()),this.resize()}setRenderScale(e){this.renderScale=e,this.resize()}get width(){return this.canvas.width}get height(){return this.canvas.height}resize(){let e=window.innerWidth,t=window.innerHeight,n=this.renderScale;this.canvas.width=Math.max(1,Math.floor(e*n)),this.canvas.height=Math.max(1,Math.floor(t*n)),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),I.fields.outputResolution.value.set(this.canvas.width,this.canvas.height);for(let n of this.onResize)n(e,t)}currentTexture(){return r.context.getCurrentTexture()}start(e){let t=n=>{this.clock.update(n);let r=this.clock.getDelta();r>.1&&(r=.1),this.frame++,e(r,this.clock.getElapsed()),this._raf=requestAnimationFrame(t)};this._raf=requestAnimationFrame(t)}stop(){cancelAnimationFrame(this._raf)}},fr=0,R=class{constructor(e={}){this.id=fr++,this.label=e.label||e.name||`texture`+this.id,this.width=Math.max(1,e.width||1),this.height=Math.max(1,e.height||1),this.depth=Math.max(1,e.depth||(e.dimension===`cube`?6:1)),this.dimension=e.dimension||`2d`,this.format=e.format||`rgba8unorm`,this.mipsOption=e.mips??!1,this.sampleCount=e.sampleCount||1;let t=e.usage||[`sample`,`copyDst`];this.usageList=t,this.sampler=e.sampler||`linearClamp`,this.gpu=null,this.version=0,this._views=new Map,this.isTexture=!0,e.data&&(this.pendingData=e.data)}get mipLevelCount(){return this.mipsOption===!0?Math.floor(Math.log2(Math.max(this.width,this.height,this.dimension===`3d`?this.depth:1)))+1:typeof this.mipsOption==`number`?this.mipsOption:1}get usage(){let e=0;for(let t of this.usageList)e|={sample:GPUTextureUsage.TEXTURE_BINDING,render:GPUTextureUsage.RENDER_ATTACHMENT,storage:GPUTextureUsage.STORAGE_BINDING,copySrc:GPUTextureUsage.COPY_SRC,copyDst:GPUTextureUsage.COPY_DST}[t];return this.mipLevelCount>1&&(e|=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING),e}get isDepth(){return this.format.startsWith(`depth`)}get sampleType(){return o(this.format)}wgslType(e=this.defaultViewDimension){let t=this.sampleType;if(t===`depth`)return{"2d":`texture_depth_2d`,"2d-array":`texture_depth_2d_array`,cube:`texture_depth_cube`}[e];let n=t===`uint`?`u32`:t===`sint`?`i32`:`f32`;return`texture_${e.replace(`-`,`_`)}<${n}>`}get defaultViewDimension(){return this.dimension}getGPU(){return this.gpu||this._create(),this.gpu}_create(){let e=this.dimension===`3d`?`3d`:`2d`;if(this.gpu=r.device.createTexture({label:this.label,size:{width:this.width,height:this.height,depthOrArrayLayers:this.depth},dimension:e,format:this.format,mipLevelCount:this.mipLevelCount,sampleCount:this.sampleCount,usage:this.usage}),this._views.clear(),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.upload(e)}}view(e=null){let t=this.getGPU(),n=e?JSON.stringify(e):``,r=this._views.get(n);return r||(r=t.createView({label:this.label+n,dimension:e?.dimension||this.defaultViewDimension,...e||{}}),this._views.set(n,r)),r}resize(e,t,n=this.depth){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),e===this.width&&t===this.height&&n===this.depth&&this.gpu)return!1;if(this.width=e,this.height=t,this.depth=n,this.gpu){let e=this.gpu;r.onSubmit(null,()=>e.destroy()),this.gpu=null}return this._create(),!0}upload(e,{mip:t=0,layer:n=0,layers:i=null,width:o=null,height:s=null,x:c=0,y:l=0}={}){if(!this.gpu){if(t===0&&n===0&&!o){this.pendingData=e,this.getGPU();return}this.getGPU()}let u=a(this.format).bytes,d=o||Math.max(1,this.width>>t),f=s||Math.max(1,this.height>>t),p=i||(this.dimension===`3d`?Math.max(1,this.depth>>t):this.depth-n),m=e instanceof ArrayBuffer?e:e.buffer,h=e instanceof ArrayBuffer?0:e.byteOffset;r.queue.writeTexture({texture:this.gpu,mipLevel:t,origin:{x:c,y:l,z:n}},m,{offset:h,bytesPerRow:d*u,rowsPerImage:f},{width:d,height:f,depthOrArrayLayers:p})}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null,this.version++}},pr=class{constructor(e,t,{colors:n=[`rgba16float`],depth:r=null,label:i=`rt`,mips:a=!1,usage:o=[`sample`,`render`,`copySrc`,`copyDst`],depthUsage:s=[`sample`,`render`,`copySrc`,`copyDst`],scale:c=1}={}){this.label=i,this.width=Math.max(1,e|0),this.height=Math.max(1,t|0),this.scale=c,this.textures=n.map((e,t)=>{let n=typeof e==`string`?{format:e}:e;return new R({label:`${i}.${n.name||t}`,width:this.width,height:this.height,format:n.format,mips:n.mips??a,usage:n.usage||o})}),this.depthTexture=r?new R({label:i+`.depth`,width:this.width,height:this.height,format:r,usage:s}):null}get texture(){return this.textures[0]}get formats(){return this.textures.map(e=>e.format)}setSize(e,t){if(e=Math.max(1,e|0),t=Math.max(1,t|0),e===this.width&&t===this.height)return!1;this.width=e,this.height=t;for(let n of this.textures)n.resize(e,t);return this.depthTexture&&this.depthTexture.resize(e,t),!0}},mr=0,hr=class{constructor({label:e,count:t,type:n=`vec4f`,stride:r=null,data:i=null,usage:a=[]}){if(this.id=mr++,this.label=e||`buffer`+this.id,this.count=t,this.type=n,this.stride=r||{f32:4,u32:4,i32:4,"atomic<u32>":4,"atomic<i32>":4,vec2f:8,vec2u:8,vec3f:16,vec4f:16,vec4u:16,vec4i:16,mat4x4f:64}[n],!this.stride)throw Error(`StorageBuffer ${this.label}: pass a stride for ${n}`);this.byteLength=Math.max(16,t*this.stride),this.extraUsage=a,this.gpu=null,this.version=0,this.pendingData=i,this.isStorageBuffer=!0}getGPU(){if(!this.gpu){let e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;for(let t of this.extraUsage)e|={vertex:GPUBufferUsage.VERTEX,index:GPUBufferUsage.INDEX,indirect:GPUBufferUsage.INDIRECT,uniform:GPUBufferUsage.UNIFORM}[t];if(this.gpu=r.device.createBuffer({label:this.label,size:Math.ceil(this.byteLength/4)*4,usage:e}),this.version++,this.pendingData){let e=this.pendingData;this.pendingData=null,this.write(e)}}return this.gpu}write(e,t=0){if(!this.gpu){if(t===0){this.pendingData=e,this.getGPU();return}this.getGPU()}r.queue.writeBuffer(this.gpu,t,e.buffer||e,e.byteOffset||0,e.byteLength??void 0)}destroy(){this.gpu&&this.gpu.destroy(),this.gpu=null}},gr=1.2,_r=class{constructor(e){this.dom=e,this.keys=new Set,this.pressed=new Set,this.look={x:0,y:0},this.wheel=0,this.passWheel=!1,this.mouseDown=!1,this.rightDown=!1,this.locked=!1,this.enabled=!0,this.dolly=0,this.pan={x:0,y:0},this.touch=!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches),this.onTouch=null,this._touchSeen=!1,this._pointers=new Map,e.style.touchAction=`none`,window.addEventListener(`keydown`,e=>{(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`SELECT`&&e.target.tagName!==`TEXTAREA`)&&(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),[`Space`,`ArrowUp`,`ArrowDown`,`Tab`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`mousedown`,e=>{e.button===0&&(this.mouseDown=!0),e.button===2&&(this.rightDown=!0)}),window.addEventListener(`mouseup`,e=>{e.button===0&&(this.mouseDown=!1),e.button===2&&(this.rightDown=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{(this.locked||this.mouseDown||this.rightDown)&&(this.look.x+=e.movementX,this.look.y+=e.movementY)}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType!==`mouse`){this._noteTouch(),this._pointers.set(t.pointerId,{x:t.clientX,y:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}}}),window.addEventListener(`pointermove`,e=>{let t=this._pointers.get(e.pointerId);if(!t)return;let n=this._pointers.size;if(n===1)this.look.x+=(e.clientX-t.x)*gr,this.look.y+=(e.clientY-t.y)*gr;else if(n===2){let n=null;for(let[t,r]of this._pointers)t!==e.pointerId&&(n=r);let r=Math.hypot(t.x-n.x,t.y-n.y),i=Math.hypot(e.clientX-n.x,e.clientY-n.y);this.dolly+=i-r,this.pan.x+=(e.clientX-t.x)/2,this.pan.y+=(e.clientY-t.y)/2}t.x=e.clientX,t.y=e.clientY});let t=e=>{this._pointers.delete(e.pointerId)};window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY),(!this.passWheel||this.locked)&&e.preventDefault()},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e})}_noteTouch(){this.touch=!0,this._touchSeen||(this._touchSeen=!0,this.onTouch&&this.onTouch())}requestLock(){this.locked||this.dom.requestPointerLock?.()?.catch?.(()=>{})}down(e){return this.enabled&&this.keys.has(e)}hit(e){return this.enabled&&this.pressed.has(e)}consumeLook(){let e={x:this.look.x,y:this.look.y};return this.look.x=0,this.look.y=0,e}consumeDolly(){let e=this.dolly;return this.dolly=0,e}consumePan(){let e={x:this.pan.x,y:this.pan.y};return this.pan.x=0,this.pan.y=0,e}consumeWheel(){let e=this.wheel;return this.wheel=0,e}endFrame(){this.pressed.clear()}},vr=class extends Re{constructor(){super(),this.type=`Group`}};vr.prototype.isGroup=!0;var yr=35044,z=new d,br=new N,xr={getComponent(e,t){let n=this.array[this._idx(e,t)];return this.normalized?be(n,this.array):n},setComponent(e,t,n){return this.array[this._idx(e,t)]=this.normalized?xe(n,this.array):n,this},getX(e){return this.getComponent(e,0)},getY(e){return this.getComponent(e,1)},getZ(e){return this.getComponent(e,2)},getW(e){return this.getComponent(e,3)},setX(e,t){return this.setComponent(e,0,t)},setY(e,t){return this.setComponent(e,1,t)},setZ(e,t){return this.setComponent(e,2,t)},setW(e,t){return this.setComponent(e,3,t)},setXY(e,t,n){return this.setComponent(e,0,t),this.setComponent(e,1,n)},setXYZ(e,t,n,r){return this.setComponent(e,0,t),this.setComponent(e,1,n),this.setComponent(e,2,r)},setXYZW(e,t,n,r,i){return this.setComponent(e,0,t),this.setComponent(e,1,n),this.setComponent(e,2,r),this.setComponent(e,3,i)},applyMatrix3(e){if(this.itemSize===2)for(let t=0;t<this.count;t++)br.fromBufferAttribute(this,t).applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0;t<this.count;t++)z.fromBufferAttribute(this,t).applyMatrix3(e),this.setXYZ(t,z.x,z.y,z.z);return this},applyMatrix4(e){for(let t=0;t<this.count;t++)z.fromBufferAttribute(this,t).applyMatrix4(e),this.setXYZ(t,z.x,z.y,z.z);return this},applyNormalMatrix(e){for(let t=0;t<this.count;t++)z.fromBufferAttribute(this,t).applyNormalMatrix(e),this.setXYZ(t,z.x,z.y,z.z);return this},transformDirection(e){for(let t=0;t<this.count;t++)z.fromBufferAttribute(this,t).transformDirection(e),this.setXYZ(t,z.x,z.y,z.z);return this}},Sr=class extends s{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`BufferAttribute: array should be a Typed Array.`);this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yr,this.updateRanges=[],this.gpuType=1015,this.version=0,this.onUploadCallback=Cr}set needsUpdate(e){e===!0&&this.version++}_idx(e,t){return e*this.itemSize+t}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}onUpload(e){return this.onUploadCallback=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){let r=this.itemSize;e*=r,n*=t.itemSize;for(let i=0;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}set(e,t=0){return this.array.set(e,t),this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}dispose(){this.dispatchEvent({type:`dispose`})}};Object.assign(Sr.prototype,xr),Sr.prototype.isBufferAttribute=!0;function Cr(){}var wr=class extends Sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tr=class extends Sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends Sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Er=class e extends Sr{constructor(e,t,n,r=1){super(e,t,n),this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(){return new e(this.array,this.itemSize).copy(this)}};Er.prototype.isInstancedBufferAttribute=!0;var Dr=class extends s{constructor(e,t){super(),this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yr,this.updateRanges=[],this.version=0,this.uuid=j(),this.onUploadCallback=Cr}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}set(e,t=0){return this.array.set(e,t),this}onUpload(e){return this.onUploadCallback=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0;r<this.stride;r++)this.array[e+r]=t.array[n+r];return this}clone(){return new this.constructor(new this.array.constructor(this.array),this.stride).copy(this)}dispose(){this.dispatchEvent({type:`dispose`})}};Dr.prototype.isInterleavedBuffer=!0;var Or=class e extends Dr{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(){return new e(new this.array.constructor(this.array),this.stride,this.meshPerAttribute)}};Or.prototype.isInstancedInterleavedBuffer=!0;var kr=class{constructor(e,t,n,r=!1){this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}_idx(e,t){return e*this.data.stride+this.offset+t}clone(){let e=new this.array.constructor(this.count*this.itemSize);for(let t=0;t<this.count;t++)for(let n=0;n<this.itemSize;n++)e[t*this.itemSize+n]=this.array[this._idx(t,n)];return new Sr(e,this.itemSize,this.normalized)}};Object.assign(kr.prototype,xr),kr.prototype.isInterleavedBufferAttribute=!0;var Ar=0,jr=new b,Mr=new D,Nr=new c,Pr=new Wt,Fr=new d,Ir=new d;function Lr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Rr=class e extends s{constructor(){super(),Object.defineProperty(this,"id",{value:Ar++}),this.uuid=j(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Lr(e)?Tr:wr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this.attributesVersion=(this.attributesVersion||0)+1,this}deleteAttribute(e){return delete this.attributes[e],this.attributesVersion=(this.attributesVersion||0)+1,this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;n!==void 0&&(n.applyNormalMatrix(Mr.getNormalMatrix(e)),n.needsUpdate=!0);let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return this.applyMatrix4(jr.makeRotationFromQuaternion(e))}rotateX(e){return this.applyMatrix4(jr.makeRotationX(e))}rotateY(e){return this.applyMatrix4(jr.makeRotationY(e))}rotateZ(e){return this.applyMatrix4(jr.makeRotationZ(e))}translate(e,t,n){return this.applyMatrix4(jr.makeTranslation(e,t,n))}scale(e,t,n){return this.applyMatrix4(jr.makeScale(e,t,n))}lookAt(e){return jr.lookAt(e,Fr.set(0,0,0),new d(0,1,0)),Nr.setFromRotationMatrix(jr),this.applyQuaternion(Nr)}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z)}setFromPoints(e){let t=[];for(let n of e)t.push(n.x,n.y,n.z||0);return this.setAttribute(`position`,new B(t,3))}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position;e===void 0?this.boundingBox.makeEmpty():this.boundingBox.setFromBufferAttribute(e)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position;if(e===void 0){this.boundingSphere.makeEmpty();return}let t=this.boundingSphere.center;Pr.setFromBufferAttribute(e).getCenter(t);let n=0;for(let r=0;r<e.count;r++)n=Math.max(n,t.distanceToSquared(Fr.fromBufferAttribute(e,r)));this.boundingSphere.radius=Math.sqrt(n)}computeTangents(){let e=this.index,t=this.attributes.position,n=this.attributes.normal,r=this.attributes.uv;if(e===null||t===void 0||n===void 0||r===void 0){console.error(`BufferGeometry.computeTangents(): missing required attributes (index, position, normal or uv)`);return}let i=t.count;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Sr(new Float32Array(4*i),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<i;e++)o[e]=new d,s[e]=new d;let c=new d,l=new d,u=new d,f=new N,p=new N,m=new N,h=new d,g=new d,_=(e,n,i)=>{c.fromBufferAttribute(t,e),l.fromBufferAttribute(t,n),u.fromBufferAttribute(t,i),f.fromBufferAttribute(r,e),p.fromBufferAttribute(r,n),m.fromBufferAttribute(r,i),l.sub(c),u.sub(c),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(l).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(a),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-m.x).multiplyScalar(a),o[e].add(h),o[n].add(h),o[i].add(h),s[e].add(g),s[n].add(g),s[i].add(g))},v=this.groups.length?this.groups:[{start:0,count:e.count}];for(let t of v)for(let n=t.start;n<t.start+t.count;n+=3)_(e.getX(n),e.getX(n+1),e.getX(n+2));let y=new d,b=new d,x=new d,S=new d,C=e=>{b.fromBufferAttribute(n,e),x.copy(b);let t=o[e];y.copy(t).sub(b.multiplyScalar(b.dot(t))).normalize(),S.crossVectors(x,t);let r=S.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,r)};for(let t of v)for(let n=t.start;n<t.start+t.count;n++)C(e.getX(n))}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t===void 0)return;let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0;e<n.count;e++)n.setXYZ(e,0,0,0);let r=new d,i=new d,a=new d,o=new d,s=new d,c=new d,l=new d,u=new d;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),o.subVectors(a,i),s.subVectors(r,i),o.cross(s),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,p),u.fromBufferAttribute(n,m),c.add(o),l.add(o),u.add(o),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let e=0,c=t.count;e<c;e+=3)r.fromBufferAttribute(t,e),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),o.subVectors(a,i),s.subVectors(r,i),o.cross(s),n.setXYZ(e,o.x,o.y,o.z),n.setXYZ(e+1,o.x,o.y,o.z),n.setXYZ(e+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fr.fromBufferAttribute(e,t).normalize(),e.setXYZ(t,Fr.x,Fr.y,Fr.z)}toNonIndexed(){if(this.index===null)return console.warn(`BufferGeometry.toNonIndexed(): geometry is already non-indexed.`),this;let t=new e,n=this.index,r=e=>{let t=e.itemSize,r=new e.array.constructor(n.count*t);for(let i=0;i<n.count;i++){let a=n.getX(i);for(let n=0;n<t;n++)r[i*t+n]=e.array[e._idx(a,n)]}return new Sr(r,t,e.normalized)};for(let e in this.attributes)t.setAttribute(e,r(this.attributes[e]));for(let e in this.morphAttributes)t.morphAttributes[e]=this.morphAttributes[e].map(r);t.morphTargetsRelative=this.morphTargetsRelative;for(let e of this.groups)t.addGroup(e.start,e.count,e.materialIndex);return t}clone(){return new e().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.name=e.name,e.index!==null&&this.setIndex(e.index.clone());for(let t in e.attributes)this.setAttribute(t,e.attributes[t].clone());for(let t in e.morphAttributes)this.morphAttributes[t]=e.morphAttributes[t].map(e=>e.clone());this.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)this.addGroup(t.start,t.count,t.materialIndex);return e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};Rr.prototype.isBufferGeometry=!0;var zr=class e extends Rr{constructor(){super(),this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new e().copy(this)}};zr.prototype.isInstancedBufferGeometry=!0;var Br=class extends Re{constructor(e=new Rr,t=null){super(),this.type=`Mesh`,this.geometry=e,this.material=t,this.count=1}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}};Br.prototype.isMesh=!0;var Vr=new b,Hr=new Wt,Ur=new Jt,Wr=class e extends Br{constructor(e,t,n){super(e,t),this.type=`InstancedMesh`,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Vr.identity())}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}getColorAt(e,t){return t.fromArray(this.instanceColor.array,e*3)}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<this.count;t++)this.getMatrixAt(t,Vr),Hr.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Hr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<this.count;t++)this.getMatrixAt(t,Vr),Ur.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}clone(t){return new e(this.geometry,this.material,this.count).copy(this,t)}dispose(){this.dispatchEvent({type:`dispose`})}};Wr.prototype.isInstancedMesh=!0;function Gr(e,t,n,r,i){t&&e.setIndex(t),e.setAttribute(`position`,new B(n,3)),e.setAttribute(`normal`,new B(r,3)),e.setAttribute(`uv`,new B(i,2))}var Kr=class extends Rr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a},r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let o=[],s=[],c=[],l=[],u=0,f=0,p=new d,m=(e,t,n,r,i,a,d,m,h,g,_)=>{let v=a/h,y=d/g,b=a/2,x=d/2,S=m/2,C=h+1,w=g+1,T=0,E=0;for(let a=0;a<w;a++){let o=a*y-x;for(let u=0;u<C;u++){let d=u*v-b;p[e]=d*r,p[t]=o*i,p[n]=S,s.push(p.x,p.y,p.z),p[e]=0,p[t]=0,p[n]=m>0?1:-1,c.push(p.x,p.y,p.z),l.push(u/h,1-a/g),T++}}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=u,r=n+t+C*e,i=n+t+C*(e+1),a=n+(t+1)+C*(e+1),s=n+(t+1)+C*e;o.push(r,i,s,i,a,s),E+=6}this.addGroup(f,E,_),f+=E,u+=T};m(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),m(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),m(`x`,`z`,`y`,1,1,e,n,t,r,a,2),m(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),m(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),m(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),Gr(this,o,s,c,l)}},qr=class extends Rr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=[],f=[],p=[],m=[],h=new d;for(let u=0;u<=n;u++){let d=[],g=u/n,_=0;u===0&&a===0?_=.5/t:u===n&&s===Math.PI&&(_=-.5/t);for(let n=0;n<=t;n++){let s=n/t,l=Math.sin(a+g*o);h.set(-e*Math.cos(r+s*i)*l,e*Math.cos(a+g*o),e*Math.sin(r+s*i)*l),f.push(h.x,h.y,h.z),h.normalize(),p.push(h.x,h.y,h.z),m.push(s+_,1-g),d.push(c++)}l.push(d)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&u.push(t,i,c),(e!==n-1||s<Math.PI)&&u.push(i,o,c)}Gr(this,u,f,p,m)}},Jr=class extends Rr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s},r=Math.floor(r),i=Math.floor(i);let c=[],l=[],u=[],f=[],p=[],m=n/2,h=0,g=0,_=new d;{let a=0,d=(t-e)/n;for(let a=0;a<=i;a++){let c=[],g=a/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,a=Math.sin(i),p=Math.cos(i);l.push(v*a,-g*n+m,v*p),_.set(a,d,p).normalize(),u.push(_.x,_.y,_.z),f.push(t,1-g),c.push(h++)}p.push(c)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let o=p[r][n],s=p[r+1][n],l=p[r+1][n+1],u=p[r][n+1];(e>0||r!==0)&&(c.push(o,s,u),a+=3),(t>0||r!==i-1)&&(c.push(s,l,u),a+=3)}this.addGroup(g,a,0),g+=a}let v=n=>{let i=h,a=n===!0?e:t,d=n===!0?1:-1,p=0;for(let e=1;e<=r;e++)l.push(0,m*d,0),u.push(0,d,0),f.push(.5,.5),h++;let _=h;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);l.push(a*i,m*d,a*n),u.push(0,d,0),f.push(n*.5+.5,i*.5*d+.5),h++}for(let e=0;e<r;e++){let t=i+e,r=_+e;n===!0?c.push(r,r+1,t):c.push(r+1,r,t),p+=3}this.addGroup(g,p,n===!0?1:2),g+=p};a===!1&&(e>0&&v(!0),t>0&&v(!1)),Gr(this,c,l,u,f)}},Yr=class extends Jr{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}},Xr=class extends Rr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],f=new d,p=new d;for(let s=0;s<=n;s++){let d=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.set((e+t*Math.cos(d))*Math.cos(o),(e+t*Math.cos(d))*Math.sin(o),t*Math.sin(d)),c.push(f.x,f.y,f.z),p.set(e*Math.cos(o),e*Math.sin(o),0),f.sub(p).normalize(),l.push(f.x,f.y,f.z),u.push(a/r,s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=r+1,i=n*e+t-1,a=n*(e-1)+t-1,o=n*(e-1)+t,c=n*e+t;s.push(i,a,c,a,o,c)}Gr(this,s,c,l,u)}},Zr=class extends Rr{constructor(e=[new N(0,-.5),new N(.5,0),new N(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Math.max(0,Math.min(Math.PI*2,r));let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new d,f=new d,p=new d,m=e.length;for(let t=0;t<=m-1;t++)if(t===0){let t=e[1].x-e[0].x,n=e[1].y-e[0].y;u.set(n,-t,0),p.copy(u),u.normalize(),s.push(u.x,u.y,u.z)}else if(t===m-1)s.push(p.x,p.y,p.z);else{let n=e[t+1].x-e[t].x,r=e[t+1].y-e[t].y;u.set(r,-n,0),f.copy(u),u.add(p).normalize(),s.push(u.x,u.y,u.z),p.copy(f)}for(let i=0;i<=t;i++){let u=n+i*l*r,d=Math.sin(u),f=Math.cos(u);for(let n=0;n<=m-1;n++)a.push(e[n].x*d,e[n].y,e[n].x*f),o.push(i/t,n/(m-1)),c.push(s[3*n]*d,s[3*n+1],s[3*n]*f)}for(let e=0;e<t;e++)for(let t=0;t<m-1;t++){let n=t+e*m,r=n,a=n+m,o=n+m+1,s=n+1;i.push(r,a,s,o,s,a)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}},Qr=(1+Math.sqrt(5))/2;-Qr,-Qr,-Qr,-Qr,-Qr,-Qr;var $r=new d;function ei(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;$r.copy(t),$r[r]=0,$r.normalize();let l=.5*o/(o+s),u=1-$r.angleTo(e)/c;return Math.sign($r[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ti=class extends Kr{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new d,s=new d,c=new d,l=new d(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/3/6,h=.5/r;for(let r=0,a=0;r<u.length/3;r++,a+=3){o.fromArray(u,a),s.copy(o),s.x-=Math.sign(s.x)*h,s.y-=Math.sign(s.y)*h,s.z-=Math.sign(s.z)*h,s.normalize(),u[a]=l.x*Math.sign(o.x)+s.x*i,u[a+1]=l.y*Math.sign(o.y)+s.y*i,u[a+2]=l.z*Math.sign(o.z)+s.z*i,f[a]=s.x,f[a+1]=s.y,f[a+2]=s.z;let d=r*2;switch(Math.floor(r/m)){case 0:c.set(1,0,0),p[d]=ei(c,s,`z`,`y`,i,n),p[d+1]=1-ei(c,s,`y`,`z`,i,t);break;case 1:c.set(-1,0,0),p[d]=1-ei(c,s,`z`,`y`,i,n),p[d+1]=1-ei(c,s,`y`,`z`,i,t);break;case 2:c.set(0,1,0),p[d]=1-ei(c,s,`x`,`z`,i,e),p[d+1]=ei(c,s,`z`,`x`,i,n);break;case 3:c.set(0,-1,0),p[d]=1-ei(c,s,`x`,`z`,i,e),p[d+1]=1-ei(c,s,`z`,`x`,i,n);break;case 4:c.set(0,0,1),p[d]=1-ei(c,s,`x`,`y`,i,e),p[d+1]=1-ei(c,s,`y`,`x`,i,t);break;case 5:c.set(0,0,-1),p[d]=ei(c,s,`x`,`y`,i,e),p[d+1]=1-ei(c,s,`y`,`x`,i,t)}}}};function ni(e){let t=e[0],n=t.array.constructor,r=t.itemSize,i=t.normalized,a=0;for(let t of e){if(t.array.constructor!==n||t.itemSize!==r||t.normalized!==i)return console.error(`mergeAttributes(): attributes differ in array type, itemSize or normalized.`),null;a+=t.count*r}let o=new n(a),s=0;for(let t of e){if(t.isInterleavedBufferAttribute)for(let e=0;e<t.count;e++)for(let n=0;n<r;n++)o[s+e*r+n]=t.array[t._idx(e,n)];else o.set(t.array.subarray(0,t.count*r),s);s+=t.count*r}let c=new Sr(o,r,i);return c.gpuType=t.gpuType===void 0?c.gpuType:t.gpuType,c}function ri(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i={},a=new Rr,o=0;for(let s=0;s<e.length;s++){let c=e[s];if(n!==(c.index!==null))return console.error(`mergeGeometries(): geometry ${s} index mismatch; all or none must be indexed.`),null;let l=0;for(let e in c.attributes){if(!r.has(e))return console.error(`mergeGeometries(): geometry ${s} has attribute "${e}" missing from geometry 0.`),null;(i[e]||=[]).push(c.attributes[e]),l++}if(l!==r.size)return console.error(`mergeGeometries(): geometry ${s} is missing attributes.`),null;if(t){let e=n?c.index.count:c.attributes.position.count;a.addGroup(o,e,s),o+=e}}if(n){let t=0,n=[];for(let r of e){let e=r.index;for(let r=0;r<e.count;r++)n.push(e.getX(r)+t);t+=r.attributes.position.count}a.setIndex(n)}for(let e in i){let t=ni(i[e]);if(!t)return console.error(`mergeGeometries(): failed merging attribute "${e}".`),null;a.setAttribute(e,t)}let s=e.map(e=>e.userData).filter(e=>e&&Object.keys(e).length);return s.length&&(a.userData.mergedUserData=s),a}var ii=4.5,ai=1.5,oi=class{constructor(e,t,n){this.camera=e,this.dom=t,this.input=n,this.yaw=0,this.pitch=0,this.speed=6,this.enabled=!0,this.velocity=new d,this._fwd=new d,this._right=new d,this._move=new d,this._up=new d,this._g=new d,this._held=0}setPose(e,t,n){this.camera.position.copy(e),this.yaw=t,this.pitch=n,this.apply()}apply(){this.camera.rotation.set(this.pitch,this.yaw,0,`YXZ`)}update(e){if(!this.enabled)return;let t=this.input,n=t.consumeLook();this.yaw-=n.x*.0022,this.pitch-=n.y*.0022,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch)),this.apply();let r=t.down(`ShiftLeft`)||t.down(`ShiftRight`),i=this.speed*(r?6:1);this.camera.getWorldDirection(this._fwd),this._right.crossVectors(this._fwd,this.camera.up).normalize();let a=this._move.set(0,0,0);if(t.down(`KeyW`)&&a.add(this._fwd),t.down(`KeyS`)&&a.sub(this._fwd),t.down(`KeyD`)&&a.add(this._right),t.down(`KeyA`)&&a.sub(this._right),(t.down(`KeyE`)||t.down(`Space`))&&(a.y+=1),t.down(`KeyQ`)&&--a.y,a.lengthSq()>0){this._held+=e;let t=Math.min(1,this._held/.25);a.normalize().multiplyScalar(i*t*t*(3-2*t))}else this._held=0;let o=t.consumeDolly(),s=t.consumePan();if(o!==0||s.x!==0||s.y!==0){let e=this.speed*ai/Math.max(window.innerWidth,window.innerHeight,1);this._up.crossVectors(this._right,this._fwd).normalize(),this._g.set(0,0,0).addScaledVector(this._fwd,o*e).addScaledVector(this._right,-s.x*e).addScaledVector(this._up,s.y*e),this.velocity.addScaledVector(this._g,ii)}this.velocity.lerp(a,1-Math.exp(-e*ii)),this.camera.position.addScaledVector(this.velocity,e)}},si=class{constructor({label:e=`kernel`,modules:t=[],bindings:n={},code:i,workgroupSize:a=[64,1,1],defines:o={},entryPoint:s=`main`}){this.label=e,this.workgroupSize=a;let[c,l=1,u=1]=a,d=Et({modules:t,bindings:n,code:i.replace(/\bWG_X\b/g,c).replace(/\bWG_Y\b/g,l).replace(/\bWG_Z\b/g,u),defines:o,stage:`compute`,label:e});this.source=d.code,this.bindings=d.bindings,this.group0=d.group0;let f=At(d.code,e);this.handle=r.computePipeline({label:e,layout:r.device.createPipelineLayout({bindGroupLayouts:[d.group0.layout,d.bindings.layout]}),compute:{module:f,entryPoint:s}}),this.timestampWrites=null}get pipeline(){return r.ready(this.handle)}dispatch(e,{pass:t=null,indirect:n=null}={}){let[i,a=1,o=1]=Array.isArray(e)?e:[e];if(!n&&(i===0||a===0||o===0))return;let s=e=>{e.setPipeline(r.ready(this.handle)),e.setBindGroup(0,this.group0.getBindGroup()),e.setBindGroup(1,this.bindings.getBindGroup()),n?e.dispatchWorkgroupsIndirect(n.buffer.getGPU?n.buffer.getGPU():n.buffer,n.offset||0):e.dispatchWorkgroups(i,a,o)};t?s(t):r.computePass(this.label,s,this.timestampWrites||void 0)}groups(e,t=1,n=1){let[r,i=1,a=1]=this.workgroupSize;return[Math.ceil(e/r),Math.ceil(t/i),Math.ceil(n/a)]}},ci=new Map,li=null;function ui(e){let t=ci.get(e);return t||(li||=r.device.createShaderModule({label:`mipmap`,code:`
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
	`}),t=r.device.createRenderPipeline({label:`mipmap `+e,layout:`auto`,vertex:{module:li,entryPoint:`vs`},fragment:{module:li,entryPoint:`fs`,targets:[{format:e}]},primitive:{topology:`triangle-list`}}),ci.set(e,t),t)}var di=new WeakMap;function fi(e,t,n){let i=di.get(e);if(i&&i.gpu===t)return i;let a=e.mipLevelCount,o=e.dimension===`3d`?1:e.depth,s=[],c=n.getBindGroupLayout(0);for(let n=0;n<o;n++)for(let i=1;i<a;i++){let a=t.createView({dimension:`2d`,baseMipLevel:i-1,mipLevelCount:1,baseArrayLayer:n,arrayLayerCount:1}),o=t.createView({dimension:`2d`,baseMipLevel:i,mipLevelCount:1,baseArrayLayer:n,arrayLayerCount:1}),l=r.device.createBindGroup({label:`mipmap `+e.label,layout:c,entries:[{binding:0,resource:a},{binding:1,resource:r.samplers.linearClamp}]});s.push({bg:l,desc:{label:`mipmap`,colorAttachments:[{view:o,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}]}})}return i={gpu:t,pipeline:n,steps:s},di.set(e,i),i}function pi(e,t=r.getEncoder()){if(e.mipLevelCount<2)return;let n=e.getGPU(),i=ui(e.format),{steps:a}=fi(e,n,i);for(let e=0;e<a.length;e++){let n=t.beginRenderPass(a[e].desc);n.setPipeline(i),n.setBindGroup(0,a[e].bg),n.draw(3),n.end()}}var mi=1e3,hi=4e4,gi=256;function _i(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function vi(e){return[1.056*_i(e,599.8,37.9,31)+.362*_i(e,442,16,26.7)-.065*_i(e,501.1,20.4,26.2),.821*_i(e,568.8,46.9,40.5)+.286*_i(e,530.9,16.3,31.1),1.217*_i(e,437,11.8,36)+.681*_i(e,459,26,13.8)]}function yi(e){let t=0,n=0,r=0;for(let i=360;i<=830;i+=1){let a=1/(i**5*(Math.exp(14388e3/(i*e))-1)),[o,s,c]=vi(i);t+=a*o,n+=a*s,r+=a*c}let i=3.2404542*t-1.5371385*n-.4985314*r,a=-.969266*t+1.8760108*n+.041556*r,o=.0556434*t-.2040259*n+1.0572252*r;i=Math.max(i,0),a=Math.max(a,0),o=Math.max(o,0);let s=Math.max(i,a,o)||1;return[i/s,a/s,o/s]}var bi=class{constructor(){let e=new Uint16Array(gi*4);for(let t=0;t<gi;t++){let[n,r,i]=yi(mi*(hi/mi)**(t/255));e[t*4]=gn(n),e[t*4+1]=gn(r),e[t*4+2]=gn(i),e[t*4+3]=gn(1)}this.texture=new R({label:`blackbody LUT`,width:gi,height:1,format:`rgba16float`,data:e,usage:[`sample`,`copyDst`],sampler:`linearClamp`});let t=Math.log(hi/mi);this.module=new P({name:`blackbody`,bindings:{blackbodyLut:{texture:()=>this.texture}},code:`
// linear sRGB chromaticity (max channel 1) of a blackbody, 1000 K .. 40000 K (clamped)
fn blackbodyColor( tempK: f32 ) -> vec3f {
	let t = clamp( log( max( tempK, 1.0 ) / ${mi.toFixed(1)} ) / ${t.toFixed(6)}, 0.0, 1.0 );
	// texel centres: index 0 at 0.5 / 256, index 255 at 255.5 / 256
	let u = ( t * ${255 .toFixed(1)} + 0.5 ) / ${gi.toFixed(1)};
	return textureSampleLevel( blackbodyLut, smpLinearClamp, vec2f( u, 0.5 ), 0.0 ).rgb;
}
`})}},xi=6,Si=32,Ci=50,wi=.12,Ti=.45,Ei=[[6.5,9.5],[9.5,11]],Di=.6,Oi=12,ki=(()=>{let e=192.859508*Math.PI/180,t=27.128336*Math.PI/180;return[Math.cos(t)*Math.cos(e),Math.sin(t),-Math.cos(t)*Math.sin(e)]})();function Ai(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ji(e){if(!e)return[[1,0,0],[0,1,0],[0,0,1]];let t=Ai(Math.imul(e|0,0x9e3779b1)+12345),n=null;for(let e=0;e<64;e++){let e=t(),r=t()*2*Math.PI,i=t()*2*Math.PI,a=Math.sqrt(1-e)*Math.sin(r),o=Math.sqrt(1-e)*Math.cos(r),s=Math.sqrt(e)*Math.sin(i),c=Math.sqrt(e)*Math.cos(i);n=[[1-2*(o*o+s*s),2*(a*o-s*c),2*(a*s+o*c)],[2*(a*o+s*c),1-2*(a*a+s*s),2*(o*s-a*c)],[2*(a*s-o*c),2*(o*s+a*c),1-2*(a*a+o*o)]];let l=n[0][1]*ki[0]+n[1][1]*ki[1]+n[2][1]*ki[2];if(Math.abs(l)<=Math.SQRT1_2)break}return n}var Mi=`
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
`,Ni=class{constructor({seed:e=0,size:t=2048,base:n=`./sky/`}={}){this.size=t,this.seed=e,this.base=n,this.bakeMs=0,this.texture=new R({label:`stars cube`,dimension:`cube`,width:t,height:t,format:`rgba16float`,mips:!0,usage:[`sample`,`storage`,`copySrc`],sampler:`linearClamp`}),this.view=new $e(`StarsView`,{row0:[`vec4f`,[1,0,0,0]],row1:[`vec4f`,[0,1,0,0]],row2:[`vec4f`,[0,0,1,0]]},{label:`stars view`}),this.blackbody=new bi,this.atlas=null,this._data=null,this._baked=null,this.setSeed(e),this.module=new P({name:`stars`,deps:[F],uniforms:this.view,bindings:{starsCube:{texture:()=>this.texture}},code:`
fn starsSample( dir: vec3f, lod: f32 ) -> vec3f {
	let d = vec3f( dot( starsView.row0.xyz, dir ), dot( starsView.row1.xyz, dir ), dot( starsView.row2.xyz, dir ) );
	return textureSampleLevel( starsCube, smpLinearClamp, d, lod ).rgb;
}
`}),this.loaded=this._load().then(e=>{this._data=e})}setSeed(e){this.seed=e;let t=ji(e),n=this.view.fields;n.row0.value=[...t[0],0],n.row1.value=[...t[1],0],n.row2.value=[...t[2],0]}async _load(){let e=async e=>{let t=await fetch(this.base+e);if(!t.ok)throw Error(`Starfield: ${this.base+e} ${t.status}`);return t},[t,n,r]=await Promise.all([e(`milkyway.json`).then(e=>e.json()),e(`milkyway.png`).then(e=>e.blob()),e(`stars.bin`).then(e=>e.arrayBuffer())]),i=await createImageBitmap(n,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),a=new OffscreenCanvas(i.width,i.height),o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(i,0,0);let s=new Uint8Array(o.getImageData(0,0,i.width,i.height).data.buffer);return i.close(),a.width=a.height=0,{meta:t,pixels:s,stars:new Float32Array(r)}}_statistics({meta:e,pixels:t,stars:n}){let r=0;for(let e=0;e<n.length;e+=8)n[e+3]<=6.5&&r++;let[i]=e.atlas,a=0,o=0;for(let n=0;n<xi;n++){let r=n%3*e.cell+e.gutter,s=Math.floor(n/3)*e.cell+e.gutter;for(let n=0;n<e.face;n+=2)for(let c=0;c<e.face;c+=2){let l=((s+n)*i+r+c)*4,u=(t[l]*.2126+t[l+1]*.7152+t[l+2]*.0722)/255,d=2**(e.lo+u*(e.hi-e.lo)),f=(c+1)/e.face*2-1,p=(n+1)/e.face*2-1,m=(1+f*f+p*p)**-1.5;a+=m*d**+Di,o+=m}}return{n65:r,densityMean:a/o}}_bin(e){let t=this.size,n=t/Si,r=20/t,i=Array.from({length:xi*n*n},()=>[]);for(let a=0,o=0;a<e.length;a+=8,o++){let s=e[a],c=e[a+1],l=e[a+2],u=[[0,s>0,-l/s,-c/s],[1,s<0,l/-s,-c/-s],[2,c>0,s/c,l/c],[3,c<0,s/-c,-l/-c],[4,l>0,s/l,-c/l],[5,l<0,-s/-l,-c/-l]];for(let[e,a,s,c]of u){if(!a||Math.abs(s)>1+r||Math.abs(c)>1+r)continue;let l=Math.max(0,Math.floor(((s-r)*.5+.5)*t/Si)),u=Math.min(n-1,Math.floor(((s+r)*.5+.5)*t/Si)),d=Math.max(0,Math.floor(((c-r)*.5+.5)*t/Si)),f=Math.min(n-1,Math.floor(((c+r)*.5+.5)*t/Si));for(let t=d;t<=f;t++)for(let r=l;r<=u;r++)i[(e*n+t)*n+r].push(o)}}let a=new Uint32Array(i.length+1),o=0;for(let e=0;e<i.length;e++)a[e]=o,o+=i[e].length;a[i.length]=o;let s=new Uint32Array(Math.max(o,1)),c=0;for(let e of i)for(let t of e)s[c++]=t;return{start:a,list:s}}_build(){let{meta:e,pixels:t,stars:n}=this._data,r=this.size,i=r/Si,{n65:a,densityMean:o}=this._statistics(this._data),{start:s,list:c}=this._bin(n);this.atlas=new R({label:`milky way atlas`,width:e.atlas[0],height:e.atlas[1],format:`rgba8unorm`,usage:[`sample`,`copyDst`],data:t,sampler:`linearClamp`});let l=new hr({label:`catalog stars`,count:n.length/4,type:`vec4f`,data:n}),u=new hr({label:`catalog tile starts`,count:s.length,type:`u32`,data:s}),d=new hr({label:`catalog tile lists`,count:c.length,type:`u32`,data:c});this._owned=[this.atlas,l,u,d];let f=e=>e.toFixed(8),p=([e,t])=>a*(10**(Ti*(t-6.5))-10**(Ti*(e-6.5)))/(4*Math.PI),m=r/4,h=1.2/r,g=`
const ATLAS_CELL = ${f(e.cell)};
const ATLAS_GUTTER = ${f(e.gutter)};
const ATLAS_FACE = ${f(e.face)};
const ATLAS_SIZE = vec2f( ${f(e.atlas[0])}, ${f(e.atlas[1])} );
const ATLAS_LO = ${f(e.lo)};
const ATLAS_HI = ${f(e.hi)};
const MW_SCALE = ${f(wi)};
const STAR_PEAK = ${f(Ci*(r/2048)**2)};
const STAR_SIGMA2 = ${(h*h).toExponential(8)};
const FAINT_SLOPE = ${f(Ti)};
const DENSITY_GAMMA = ${f(Di)};
const DENSITY_MEAN = ${f(o)};
const DENSITY_MAX = ${f(Oi)};
const TILE = ${Si}u;
const TILES = ${i}u;
const SIZE = ${r}.0;
`;this._kernels=[];for(let e=0;e<xi;e++)this._kernels.push(new si({label:`stars bake face `+e,modules:[F,this.blackbody.module],bindings:{skyAtlas:{texture:()=>this.atlas},starData:{storage:l,access:`read`},tileStart:{storage:u,access:`read`},tileList:{storage:d,access:`read`},starsOut:{storageTexture:this.texture,view:{dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1,baseMipLevel:0,mipLevelCount:1}}},workgroupSize:[8,8,1],code:`
const FACE = ${e}u;
${g}
${Mi}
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
${Ei.map((e,t)=>`	c += starsFaint( d, ${f(m)}, ${f(p(e))}, ${f(e[0])}, ${f(e[1])}, ${81+t}u );`).join(`
`)}
	textureStore( starsOut, vec2i( gid.xy ), vec4f( clamp( c, vec3f( 0.0 ), vec3f( 60000.0 ) ), 1.0 ) );
}
`}))}_run(){let e=performance.now();this._build(),this.texture.getGPU();for(let e of this._kernels)e.dispatch(e.groups(this.size,this.size)),r.submit();return pi(this.texture),r.submit(),r.device.queue.onSubmittedWorkDone().then(()=>{this.bakeMs=performance.now()-e;for(let e of this._owned||[])e.pendingData=null;return this._owned=null,this._data=null,this})}bake(){return this._baked||=this.loaded.then(()=>this._run()),this._baked}},Pi=class{constructor({byteLength:e,ring:t=3,label:n=`readback`}){this.byteLength=Math.ceil(e/4)*4,this.label=n,this.ring=[];for(let e=0;e<t;e++)this.ring.push({buffer:null,busy:!1,frame:0});this.latest=null,this.frame=-1,this.onData=null}_slot(){for(let e of this.ring)if(!e.busy)return e.buffer||=r.device.createBuffer({label:this.label,size:this.byteLength,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),e;return null}request(e,t=0){let n=this._slot();if(!n)return!1;n.busy=!0,n.frame=r.frame;let i=e.getGPU?e.getGPU():e;return r.getEncoder().copyBufferToBuffer(i,t,n.buffer,0,this.byteLength),r.onSubmit(null,()=>{n.buffer.mapAsync(GPUMapMode.READ).then(()=>{let e=n.buffer.getMappedRange().slice(0);n.buffer.unmap(),n.busy=!1,n.frame>=this.frame&&(this.latest=e,this.frame=n.frame,this.onData&&this.onData(e,n.frame))}).catch(()=>{n.busy=!1})}),!0}},Fi=`
struct FSIn { @builtin( position ) pos: vec4f, @location( 0 ) uv: vec2f };
@vertex fn vs( @builtin( vertex_index ) i: u32 ) -> FSIn {
	let p = vec2f( f32( ( i << 1u ) & 2u ), f32( i & 2u ) );
	var o: FSIn;
	o.pos = vec4f( p * 2.0 - 1.0, FS_DEPTH, 1.0 );
	o.uv = vec2f( p.x, 1.0 - p.y );
	return o;
}
`,Ii=class{constructor({label:e=`fullscreen`,modules:t=[],bindings:n={},code:i,colorFormats:a=[`rgba16float`],blend:o=`none`,defines:s={},depthFormat:c=null,depthCompare:l=`always`,depthWrite:u=!1,depth:d=0,writeMasks:f=null,blends:p=null}){this.label=e,this.colorFormats=a;let m=i.includes(`@fragment`)?i:`${i}\n@fragment fn fs( in: FSIn ) -> @location( 0 ) vec4f { return fragment( in ); }\n`,h=Et({modules:[F,...t],bindings:n,code:Fi.replace(`FS_DEPTH`,d.toFixed(6))+m,defines:s,stage:`render`,label:e});this.source=h.code,this.bindings=h.bindings;let g=At(h.code,e),_={label:e,layout:r.device.createPipelineLayout({bindGroupLayouts:[h.group0.layout,h.bindings.layout]}),vertex:{module:g,entryPoint:`vs`},fragment:{module:g,entryPoint:`fs`,targets:a.map((e,t)=>({format:e,blend:zn(p?p[t]:t===0?o:`none`),writeMask:f?f[t]:GPUColorWrite.ALL}))},primitive:{topology:`triangle-list`}};c&&(_.depthStencil={format:c,depthCompare:l,depthWriteEnabled:u}),this.handle=r.renderPipeline(_),this.timestampWrites=null}get pipeline(){return r.ready(this.handle)}draw(e,t=I){e.setPipeline(r.ready(this.handle)),e.setBindGroup(0,Tt(t,`render`).getBindGroup()),e.setBindGroup(1,this.bindings.getBindGroup()),e.draw(3)}render({colorViews:e,clear:t=null,viewport:n=null,frameBlock:i=I,depthView:a=null,encoder:o=r.getEncoder()}={}){let s=e.map(e=>e.isTexture?e.view({dimension:`2d`,mipLevelCount:1}):e),c={label:this.label,colorAttachments:s.map(e=>({view:e,loadOp:t?`clear`:`load`,storeOp:`store`,clearValue:t||[0,0,0,0]}))};a&&(c.depthStencilAttachment={view:a,depthLoadOp:`load`,depthStoreOp:`store`}),this.timestampWrites&&(c.timestampWrites=this.timestampWrites);let l=o.beginRenderPass(c);n&&l.setViewport(...n),this.draw(l,i),l.end()}},Li=Math.PI,V={spin:.9,rHorizon:1,rIsco:1,rDiskOut:22,fluxNorm:1,diskTempMax:9e3,timeM:0,x1:0,x2:0,x3:0,chart:`out`},Ri={...V,chart:`in`};function zi(e){return[e[0],-e[2],e[1]]}function Bi(e){return[e[0],e[2],-e[1]]}var Vi=e=>[e,0,0,0],Hi=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2],e[3]+t[3]],Ui=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2],e[3]-t[3]],Wi=(e,t)=>[e[0]*t[0],e[1]*t[0]+t[1]*e[0],e[2]*t[0]+t[2]*e[0],e[3]*t[0]+t[3]*e[0]],Gi=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t];function Ki(e,t){let n=1/t[0],r=e[0]*n;return[r,(e[1]-t[1]*r)*n,(e[2]-t[2]*r)*n,(e[3]-t[3]*r)*n]}function qi(e){let t=Math.sqrt(Math.max(e[0],1e-300)),n=.5/t;return[t,e[1]*n,e[2]*n,e[3]*n]}function Ji(e,t=V){let n=t.spin,r=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]-n*n;return Math.sqrt(Math.max(.5*(r+Math.sqrt(r*r+4*n*n*e[2]*e[2])),1e-300))}function Yi(e,t){let n=t.spin,r=[e[0],1,0,0],i=[e[1],0,1,0],a=[e[2],0,0,1],o=Wi(a,a),s=Ui(Hi(Hi(Wi(r,r),Wi(i,i)),o),Vi(n*n)),c=Gi(Hi(s,qi(Hi(Wi(s,s),Gi(o,4*n*n)))),.5),l=qi(c),u=Ki(Gi(Wi(c,l),2),Hi(Wi(c,c),Gi(o,n*n))),d=Ki(Vi(1),Hi(c,Vi(n*n))),f=t.chart===`in`?1:-1,p=f*n;return{r:l,f:u,lx:Gi(Wi(Hi(Wi(l,r),Gi(i,p)),d),f),ly:Gi(Wi(Ui(Wi(l,i),Gi(r,p)),d),f),lz:Gi(Ki(a,l),f)}}function Xi(e,t=V){return Yi(e,t).f[0]}function Zi(e,t=V){let n=Yi(e,t);return[n.lx[0],n.ly[0],n.lz[0]]}function Qi(e,t=V){let n=Xi(e,t),r=[1,...Zi(e,t)],i=[-1,1,1,1];return r.map((e,t)=>r.map((r,a)=>(t===a?i[t]:0)+n*e*r))}function $i(e,t=V){let n=Xi(e,t),r=[-1,...Zi(e,t)],i=[-1,1,1,1];return r.map((e,t)=>r.map((r,a)=>(t===a?i[t]:0)-n*e*r))}function ea(e,t,n,r=V){let i=Yi(e,r),a=[i.lx[0],i.ly[0],i.lz[0]],o=-n+t[0]*a[0]+t[1]*a[1]+t[2]*a[2],s=i.f[0];return{dP:[0,1,2].map(e=>t[e]-s*o*a[e]),dp:[1,2,3].map(e=>{let n=t[0]*i.lx[e]+t[1]*i.ly[e]+t[2]*i.lz[e];return .5*(o*o*i.f[e]+2*s*o*n)})}}var ta=(e,t,n)=>[e[0]+t*n[0],e[1]+t*n[1],e[2]+t*n[2]];function na(e,t,n,r,i=V,a=null){let o=(e,t)=>{let r=ea(e,t,n,i);return a&&(r.dp=r.dp.map((e,t)=>e+a[t])),r},s=o(e,t),c=o(ta(e,.5*r,s.dP),ta(t,.5*r,s.dp)),l=o(ta(e,.5*r,c.dP),ta(t,.5*r,c.dp)),u=o(ta(e,r,l.dP),ta(t,r,l.dp)),d=(e,t,n,i)=>[0,1,2].map(a=>(e[a]+2*t[a]+2*n[a]+i[a])*r/6),f=d(s.dP,c.dP,l.dP,u.dP),p=d(s.dp,c.dp,l.dp,u.dp);return{P:[e[0]+f[0],e[1]+f[1],e[2]+f[2]],p:[t[0]+p[0],t[1]+p[1],t[2]+p[2]]}}function ra(e,t=1,n=V){let r=Ji(e,n);return t*Math.min(Math.max(.12*(r-n.rHorizon)+.04*r,.015),Math.max(.25*r,.015))/(1+Xi(e,n))}function ia(e){return 1+Math.sqrt(1-e*e)}function aa(e){let t=1+Math.cbrt(1-e*e)*(Math.cbrt(1+e)+Math.cbrt(1-e)),n=Math.sqrt(3*e*e+t*t);return 3+n-Math.sqrt((3-t)*(3+t+2*n))}function oa(e){let t=Math.acos(e);return[2*Math.cos((t-Li)/3),2*Math.cos((t+Li)/3),-2*Math.cos(t/3)]}function sa(e,t=V){if(e<t.rIsco)return 0;let n=t.spin,r=Math.sqrt(e),i=Math.sqrt(t.rIsco),a=(e,t,a)=>Math.abs(e)<1e-6?0:3*(e-n)*(e-n)/(e*(e-t)*(e-a))*Math.log((r-e)/(i-e)),{x1:o,x2:s,x3:c}=t,l=r-i-1.5*n*Math.log(r/i)-a(o,s,c)-a(s,o,c)-a(c,o,s);return 1.5*Math.max(l,0)/(r*r*r*r*(r*r*r-3*r+2*n))*t.fluxNorm}function ca(e,t=V){return t.diskTempMax*sa(e,t)**.25}function la(e,t=22,n=9e3,r=`out`){let[i,a,o]=oa(e),s={spin:e,rHorizon:ia(e),rIsco:aa(e),rDiskOut:t,fluxNorm:1,diskTempMax:n,timeM:0,x1:i,x2:a,x3:o,chart:r},c=0;for(let e=0;e<2e3;e++)c=Math.max(c,sa(s.rIsco+(t-s.rIsco)*e/1999,s));return s.fluxNorm=c>0?1/c:1,s}function ua(e,t=22){let n=la(e,t,V.diskTempMax);return n.timeM=V.timeM,Object.assign(V,n),Object.assign(Ri,n,{chart:`in`}),V}function da(e,t,n,r=Ri){let i=Xi(e,r),a=Zi(e,r),o=-n+t[0]*a[0]+t[1]*a[1]+t[2]*a[2];return-n+i*o}function fa(e,t,n=Ri){let r=Xi(e,n),i=Zi(e,n),a=t[0]*i[0]+t[1]*i[1]+t[2]*i[2],o=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=r*r*a*a+(1+r)*(o-r*a*a+1);return(r*a-Math.sqrt(Math.max(s,0)))/(1+r)}function pa(e,t,n,r=Ri){let i=da(e.P,e.p,e.pt,r),a=na(e.P,e.p,e.pt,n,r,zi(t||[0,0,0]));e.P=a.P,e.p=a.p,e.pt=fa(e.P,e.p,r);let o=da(e.P,e.p,e.pt,r);return e.t+=.5*n*(i+o),e.tau+=n,e}function ma(e,t=Ri){let n=Xi(e,t),r=Zi(e,t),i=1/Math.sqrt(1-n);return{P:[...e],p:[n*r[0]*i,n*r[1]*i,n*r[2]*i],pt:(n-1)*i,tau:0,t:0}}ua(V.spin,V.rDiskOut);var ha=new $e(`KerrParams`,{spin:[`f32`,.9],rHorizon:[`f32`,1.436],rIsco:[`f32`,2.32],rDiskOut:[`f32`,22],fluxNorm:[`f32`,1],diskTempMax:[`f32`,9e3],timeM:[`f32`,0],x1:[`f32`,0],x2:[`f32`,0],x3:[`f32`,0],pad0:[`f32`,0],pad1:[`f32`,0]}),ga=[`spin`,`rHorizon`,`rIsco`,`rDiskOut`,`fluxNorm`,`x1`,`x2`,`x3`];function _a(e,t=22){let n=ua(e,t);for(let e of ga)ha.set(e,n[e]);return n}_a(.9);var va=new P({name:`kerr`,uniforms:ha,code:`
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
`});function ya(e){let t=Math.sqrt(Math.max(1-e*e,0));return[1+t,1-t]}function ba(e,t){let[n,r]=ya(t),i=Math.max(e,1.02*n),a=Math.max(n-r,1e-9),o=t/a*Math.log((i-n)/(i-r)),s=2/a*(n*Math.log(i-n)-r*Math.log(i-r));return{rot:-2*Math.atan2(t,i)-2*o,dt:-2*s}}function xa(e,t,n=Ri){let{rot:r,dt:i}=ba(Ji(t,n),n.spin),a=Math.cos(r),o=Math.sin(r);return{t:e+i,P:[a*t[0]-o*t[1],o*t[0]+a*t[1],t[2]]}}function Sa(e,t,n=Ri){let{rot:r,dt:i}=ba(Ji(t,n),n.spin),a=Math.cos(-r),o=Math.sin(-r);return{t:e-i,P:[a*t[0]-o*t[1],o*t[0]+a*t[1],t[2]]}}function Ca(e,t=Ri){let n=Ji(e,t),r=1e-6*Math.max(1,n),i=[[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let n=0;n<3;n++){let a=[...e],o=[...e];a[n]+=r,o[n]-=r;let s=xa(0,a,t),c=xa(0,o,t);i[0][n+1]=(s.t-c.t)/(2*r);for(let e=0;e<3;e++)i[e+1][n+1]=(s.P[e]-c.P[e])/(2*r)}return i}function wa(e,t){return e.map(e=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3])}function Ta(e){let t=e.map((e,t)=>[...e,...[0,1,2,3].map(e=>+(t===e))]);for(let e=0;e<4;e++){let n=e;for(let r=e+1;r<4;r++)Math.abs(t[r][e])>Math.abs(t[n][e])&&(n=r);[t[e],t[n]]=[t[n],t[e]];let r=t[e][e];for(let n=0;n<8;n++)t[e][n]/=r;for(let n=0;n<4;n++){if(n===e)continue;let r=t[n][e];for(let i=0;i<8;i++)t[n][i]-=r*t[e][i]}}return t.map(e=>e.slice(4))}function Ea(e,t,n){let r=0;for(let i=0;i<4;i++)for(let a=0;a<4;a++)r+=e[i][a]*t[i]*n[a];return r}function Da(e,t,n,r=Ri){let i=$i(e,r),a=[n,t[0],t[1],t[2]];return i.map(e=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2]+e[3]*a[3])}function Oa(e,t,n=Ri){let r=Qi(e,n),i=Math.sqrt(-Ea(r,t,t)),a=t.map(e=>e/i),o=r.map(e=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2]+e[3]*a[3]);return{P:[...e],p:[o[1],o[2],o[3]],pt:o[0],tau:0,t:0}}function ka(e,t=Ri){let n=t.spin,r=Ji(e,t),i=e[2]*e[2]/(r*r),a=1-i,o=r*r-2*r+n*n,s=r*r+n*n*i,c=(r*r+n*n)**2-o*n*n*a,l=2*n*r/c,u=Math.sqrt(Math.max(o*s/c,1e-300));return[1/u,-l*e[1]/u,l*e[0]/u,0]}function Aa(e,t,n,r=Ri){let i=r.spin,a=Ji(e,r),o=e[2]*e[2]/(a*a),s=1-o,c=a*a-2*a+i*i,l=a*a+i*i*o,u=(a*a+i*i)**2-c*i*i*s,d=2*i*a/u,f=Math.sqrt(Math.max(c*l/u,1e-300));return(-n-d*(e[0]*t[1]-e[1]*t[0]))/f}function ja(e){let t=e.map(e=>[...e]),n=[[1,0,0],[0,1,0],[0,0,1]];for(let e=0;e<30;e++){let e=0;for(let[r,i]of[[0,1],[0,2],[1,2]]){if(e+=t[r][i]*t[r][i],Math.abs(t[r][i])<1e-300)continue;let a=.5*Math.atan2(2*t[r][i],t[i][i]-t[r][r]),o=Math.cos(a),s=Math.sin(a);for(let e=0;e<3;e++){let n=t[e][r],a=t[e][i];t[e][r]=o*n-s*a,t[e][i]=s*n+o*a}for(let e=0;e<3;e++){let a=t[r][e],c=t[i][e];t[r][e]=o*a-s*c,t[i][e]=s*a+o*c;let l=n[e][r],u=n[e][i];n[e][r]=o*l-s*u,n[e][i]=s*l+o*u}}if(e<1e-30)break}let r=[0,1,2].map(e=>1/Math.sqrt(Math.max(t[e][e],1e-300)));return[0,1,2].map(e=>[0,1,2].map(t=>r[0]*n[e][0]*n[t][0]+r[1]*n[e][1]*n[t][1]+r[2]*n[e][2]*n[t][2]))}var Ma=(e,t)=>{let n=Math.sqrt(Math.max(-Ea(e,t,t),1e-300));return t.map(e=>e/n)};function Na(e,t,n,r=V){let i=Qi(e,r),a=Ma(i,t),o=n.map(e=>{let t=zi(e),n=[0,t[0],t[1],t[2]],r=Ea(i,n,a);return n.map((e,t)=>e+r*a[t])}),s=ja(o.map(e=>o.map(t=>Ea(i,e,t)))),c=[0,1,2].map(e=>[0,1,2,3].map(t=>s[e][0]*o[0][t]+s[e][1]*o[1][t]+s[e][2]*o[2][t]));return{e0:a,e1:c[0],e2:c[1],e3:c[2],basis:n.map(e=>[...e])}}var Pa=[[1,0,0],[0,1,0],[0,0,1]];function Fa(e,t=V){return Na(e,Xi(e,t)<.9?[1,0,0,0]:ka(e,t),Pa,t)}function Ia(e,t){let n=Math.hypot(t[0],t[1],t[2]);if(n<1e-9)return e;let r=1/Math.sqrt(1-n*n),i=e.basis.map(e=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2]).map(e=>e/n),a=[e.e1,e.e2,e.e3],o=[0,1,2,3].map(e=>i[0]*a[0][e]+i[1]*a[1][e]+i[2]*a[2][e]),s=[0,1,2,3].map(t=>r*(e.e0[t]+n*o[t])),c=a.map((t,a)=>t.map((t,s)=>t+i[a]*((r-1)*o[s]+r*n*e.e0[s])));return{e0:s,e1:c[0],e2:c[1],e3:c[2],basis:e.basis}}function La(e,t,n,r=V){let i=Na(e,ka(e,r),n,r),a=Qi(e,r),o=Ma(a,t),s=-Ea(a,o,i.e0),c=[i.e1,i.e2,i.e3].map(e=>Ea(a,o,e)/s),l=Math.hypot(...c),u=Math.min(1,Math.max(0,(l-.3)/.3)),d=u*u*(3-2*u);return d<=0?i:Ia(i,[0,1,2].map(e=>d*(c[0]*n[0][e]+c[1]*n[1][e]+c[2]*n[2][e])))}var Ra=new P({name:`disk`,deps:[F,va],code:`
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
`}),H={ROCKY:0,GAS:1,ICE:2,OCEAN:3,LAVA:4,MOON:5,WORMHOLE:6,WATER:7,DESERT:8,HAZE:9,ICEGIANT:10,CITY:11,CRYSTAL:12,EYEBALL:13},za=8192;function Ba({params:e,buffer:t,aux:n,blackbody:r}){return new P({name:`bodies`,deps:[F,va,r.module],uniforms:e,bindings:{bodies:{storage:t,access:`read`},bodiesAux:{storage:n,access:`read`}},code:`
const NO_BODY: u32 = 0xffffffffu;
const BODY_GAS: u32 = ${H.GAS}u;
const BODY_ICE: u32 = ${H.ICE}u;
const BODY_OCEAN: u32 = ${H.OCEAN}u;
const BODY_LAVA: u32 = ${H.LAVA}u;
const BODY_MOON: u32 = ${H.MOON}u;
const BODY_WORMHOLE: u32 = ${H.WORMHOLE}u;
const BODY_WATER: u32 = ${H.WATER}u;
const BODY_DESERT: u32 = ${H.DESERT}u;
const BODY_HAZE: u32 = ${H.HAZE}u;
const BODY_ICEGIANT: u32 = ${H.ICEGIANT}u;
const BODY_CITY: u32 = ${H.CITY}u;
const BODY_CRYSTAL: u32 = ${H.CRYSTAL}u;
const BODY_EYEBALL: u32 = ${H.EYEBALL}u;
const LIGHT_COUNT: u32 = 16u;
const AMBIENT: f32 = 0.002;
const BODY_FLAG_HOME_PORTAL: u32 = ${za}u;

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
`})}var Va=3,Ha=new b,Ua=new b,Wa=0xffffffff,Ga=class{constructor({starfield:e,blackbody:t,color:n,velocity:r,depth:i}){this.starfield=e,this.cameraTetrad=null,this.color=n,this.velocity=r,this.depth=i,this.depthStore=new R({label:`trace depth`,format:`r32float`,usage:[`sample`,`storage`]}),this.hitTexture=new R({label:`trace hits`,format:`r32uint`,usage:[`sample`,`storage`]}),this.params=new $e(`TraceParams`,{obsBeta:[`vec3f`,[0,0,0]],camE0:[`vec4f`,[1,0,0,0]],camE1:[`vec4f`,[0,1,0,0]],camE2:[`vec4f`,[0,0,1,0]],camE3:[`vec4f`,[0,0,0,1]],camRight:[`vec4f`,[1,0,0,0]],camUp:[`vec4f`,[0,1,0,0]],camBack:[`vec4f`,[0,0,1,0]],fade:[`f32`,1],maxSteps:[`u32`,600],quality:[`f32`,1],diskBrightness:[`f32`,9],bodyCount:[`u32`,0],bodyRMin:[`f32`,0],bodyRMax:[`f32`,0],cursor:[`vec2i`,[-1,-1]],rEscape:[`f32`,400],farStep:[`f32`,1.2],binMask:[`vec4u[16]`],lightPos:[`vec4f[16]`],lightCol:[`vec4f[16]`]}),this.bodyBuffer=new hr({label:`trace bodies`,count:128,type:`vec4f`}),this.bodyAux=new hr({label:`trace bodies aux`,count:256,type:`vec4f`}),this._auxData=new Float32Array(1024),this._centres=new Float32Array(256),this._wormSeeds=[],this._rotKey=``,this._hasCentres=!1,this.maxStepsRest=600,this.maxStepsMoving=300,this._lastView=null,this._stepsOwned=600;let a=this.bodyBuffer.write.bind(this.bodyBuffer);this.bodyBuffer.write=(e,t=0)=>{t===0&&this._onBodies(e),a(e,t)},this.pickBuffer=new hr({label:`trace pick`,count:1,type:`u32`,data:new Uint32Array([Wa])}),this.pickReadback=new Pi({byteLength:4,label:`trace pick`}),this._pickWaiting=[],this._pickInflight=[],this.pickReadback.onData=e=>{let t=new Uint32Array(e)[0];for(let e of this._pickInflight)e(t===Wa?null:t);this._pickInflight=[]};let o=Ba({params:this.params,buffer:this.bodyBuffer,aux:this.bodyAux,blackbody:t});this.kernel=new si({label:`trace`,modules:[F,va,e.module,t.module,Ra,o],bindings:{trColor:{storageTexture:()=>this.color},trDepth:{storageTexture:()=>this.depthStore},trHit:{storageTexture:()=>this.hitTexture},trVelocity:{storageTexture:()=>this.velocity},trPick:{storage:this.pickBuffer,access:`read_write`}},workgroupSize:[8,8,1],code:`
const TAU0: f32 = ${Va.toFixed(1)};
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
	let invBin = f32( BODY_BINS ) / max( traceParams.bodyRMax - traceParams.bodyRMin, 1e-3 );
	let b0 = u32( clamp( floor( ( rLo - traceParams.bodyRMin ) * invBin ), 0.0, f32( BODY_BINS - 1u ) ) );
	let b1 = u32( clamp( floor( ( rHi - traceParams.bodyRMin ) * invBin ), 0.0, f32( BODY_BINS - 1u ) ) );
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

	for ( var i = 0u; i < select( traceParams.maxSteps, 0u, dark ); i ++ ) {
		// far from the hole the field is weak and the step may grow: the shadow and the photon ring ( r < 12 ) keep the
		// original step, the far sky gets up to 2.2x
		let h = kerrStepSize( st.P, traceParams.quality ) * ( 1.0 + traceParams.farStep * smoothstep( 12.0, 30.0, rPrev ) );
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
`}),this.depthCopy=new Ii({label:`trace depth copy`,colorFormats:[],depthFormat:`depth32float`,depthCompare:`always`,depthWrite:!0,bindings:{trDepthSrc:{texture:()=>this.depthStore}},code:`
struct DepthOut { @builtin( frag_depth ) depth: f32 };
@fragment fn fs( in: FSIn ) -> DepthOut {
	var o: DepthOut;
	o.depth = textureLoad( trDepthSrc, vec2i( in.pos.xy ), 0 ).r;
	return o;
}
`})}setCursor(e,t){this.params.set(`cursor`,[Math.floor(e),Math.floor(t)])}pick(){return new Promise(e=>this._pickWaiting.push(e))}setCameraTetrad(e){this.cameraTetrad=e}_uploadTetrad(){let e=this.cameraTetrad;if(!e){let t=I.fields.cameraPos.value,n=I.fields.origin.value;e=Fa(zi([t.x+n.x,t.y+n.y,t.z+n.z]));let r=this.params.fields.obsBeta.value,i=Array.isArray(r)||ArrayBuffer.isView(r)?[r[0],r[1],r[2]]:[r.x,r.y,r.z];e=Ia(e,i)}let t=this.params;t.set(`camE0`,e.e0),t.set(`camE1`,e.e1),t.set(`camE2`,e.e2),t.set(`camE3`,e.e3),t.set(`camRight`,[...e.basis[0],0]),t.set(`camUp`,[...e.basis[1],0]),t.set(`camBack`,[...e.basis[2],0])}_onBodies(e){let t=this._auxData,n=this._centres;this._wormSeeds.length=0;for(let r=0;r<64;r++){let i=r*8,a=e[i]||0,o=e[i+1]||0,s=e[i+2]||0;t[r*16]=this._hasCentres?n[r*4]:a,t[r*16+1]=this._hasCentres?n[r*4+1]:o,t[r*16+2]=this._hasCentres?n[r*4+2]:s,n[r*4]=a,n[r*4+1]=o,n[r*4+2]=s,Math.round(e[i+4])===H.WORMHOLE&&e[i+3]>0&&this._wormSeeds.push([r,Math.round(e[i+5])])}this._hasCentres=!0,this._rotKey=``,this.bodyAux.write(t)}_uploadWormholeRotations(){let e=this.starfield.view&&this.starfield.view.fields,t=e?[e.row0.value,e.row1.value,e.row2.value].map(e=>[e.x??e[0],e.y??e[1],e.z??e[2]]):[[1,0,0],[0,1,0],[0,0,1]],n=t.flat().join(`,`)+`|`+this._wormSeeds.join(`,`);if(n===this._rotKey&&this._rotWritten)return;this._rotKey=n,this._rotWritten=!0;let r=this._auxData;for(let[e,n]of this._wormSeeds){let i=ji(n);for(let n=0;n<3;n++)for(let a=0;a<3;a++){let o=0;for(let e=0;e<3;e++)o+=t[e][n]*i[e][a];r[e*16+4*(n+1)+a]=o}}this.bodyAux.write(r)}render(e,t){this.depthStore.resize(e,t),this.hitTexture.resize(e,t),this._uploadTetrad(),this._uploadWormholeRotations();let n=this.params,r=n.fields,i=Math.max(ha.fields.rDiskOut.value+4,r.bodyCount.value>0?r.bodyRMax.value+2:0,30);n.set(`rEscape`,i);let a=I.fields.origin.value,o=Ha.copy(I.fields.viewProjNoJitter.value).multiply(Ua.makeTranslation(-a.x,-a.y,-a.z)).elements,s=!this._lastView;if(!this._lastView)this._lastView=new Float32Array(16);else for(let e=0;e<16;e++)Math.abs(o[e]-this._lastView[e])>1e-4*(1+Math.abs(o[e]))&&(s=!0);this._lastView.set(o),this._stillFrames=s?0:(this._stillFrames||0)+1,r.maxSteps.value===this._stepsOwned&&(this._stepsOwned=this._stillFrames>8?this.maxStepsRest:this.maxStepsMoving,n.set(`maxSteps`,this._stepsOwned)),this.kernel.dispatch(this.kernel.groups(e,t)),this.depthCopy.render({colorViews:[],depthView:this.depth.view({dimension:`2d`,mipLevelCount:1})}),this._pickWaiting.length&&!this._pickInflight.length&&this.pickReadback.request(this.pickBuffer)&&(this._pickInflight=this._pickWaiting,this._pickWaiting=[])}},Ka=new b,qa=[0,0,0,0];function Ja(e,t){let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r}var Ya=class{static DEBUG_VIEWS=[`Off`,`Locks (green: holding, blue: new)`,`Luma instability (red)`,`Clamped (red) / kept (green)`,`New frame weight`,`Motion (px / frame)`,`Resampling blur (blue)`,`Still pixels kept (yellow)`];constructor(e,t,n,r,i=null,a=null){this.beauty=e,this.depthTexture=t,this.velocityTexture=n,this.waterMaskTexture=i,this.camera=r,this.exposure=a||new hr({label:`taauExposure`,count:1,type:`f32`,data:new Float32Array([1])}),this.uniforms=new $e(`TAAUParams`,{prevInvViewProj:[`mat4x4f`,new b],jitterOffset:[`vec2f`,new N],cameraNearFar:[`vec2f`,new N(.1,1e3)],depthThreshold:[`f32`,5e-4],edgeDepthDiff:[`f32`,.001],hasWaterMask:[`f32`,+!!i],jitterPhases:[`f32`,8],reset:[`f32`,1],skipDepth:[`f32`,0],debugView:[`f32`,0],boxStill:[`f32`,3],boxMotion:[`f32`,1],maxAccumulation:[`f32`,2],motionAccumulation:[`f32`,10],blurComp:[`f32`,.5],locks:[`f32`,1],instability:[`f32`,1],lockThreshold:[`f32`,1.05],staticKeep:[`f32`,1]},{label:`taau`}),this.settings=this.uniforms.fields,this.jitterPhaseOverride=4,this.jitterScale=.5,this.jitterMoving=.35,this._camMotion=0,this._camPrev=null,this.debugView=0;let o=this.uniforms.fields;this._jitterOffset=o.jitterOffset,this._jitterIndex=0,this._outW=1;let s=()=>({colors:[{format:`rgba16float`,name:`color`},{format:`rgba16float`,name:`lock`},{format:`rgba8unorm`,name:`lumaHistory`}],label:`taauHistory`});this.history=[new pr(1,1,s()),new pr(1,1,s())],this._cur=0,this._prevDepth=new R({label:`taauPrevDepth`,width:1,height:1,format:`depth32float`,usage:[`sample`,`copyDst`]}),this._hasPrevInvVP=!1,this._needsRestart=!0,this._build()}get texture(){return this.history[this._cur].textures[0]}get output(){return this.debugView>0&&this._debugTarget?this._debugTarget.texture:this.texture}getTextureNode(){return this.texture}setSize(e,t){let n=this.history[0].setSize(e,t);this.history[1].setSize(e,t),this._outW=e,n&&(this._needsRestart=!0)}_beautyTexture(){return typeof this.beauty==`function`?this.beauty():this.beauty}jitter(){let e=this._beautyTexture(),t=e&&e.width?this._outW/e.width:1,n=this.jitterPhaseOverride||Math.max(1,Math.ceil(8*t*t));this.uniforms.fields.jitterPhases.value=n;let r=this._jitterIndex%n,i=this.jitterScale*(1+(this.jitterMoving-1)*this._cameraMotion());this.jitterNow=i;let a=(Ja(r+1,2)-.5)*i,o=(Ja(r+1,3)-.5)*i;return this._jitterOffset.value.set(a,o),[a,o]}_cameraMotion(){let e=this.camera&&this.camera.matrixWorld;if(!e)return 0;let t=e.elements,n=[t[12],t[13],t[14],t[8],t[9],t[10]],r=0;if(this._camPrev){let e=this._camPrev,t=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),i=Math.hypot(n[3]-e[3],n[4]-e[4],n[5]-e[5]);r=Math.min(1,Math.max((t-.002)/.008,(i-5e-4)/.0015)),r=Math.max(0,r)}return this._camPrev=n,this._camMotion=r>this._camMotion?r:this._camMotion+(r-this._camMotion)*.15,this._camMotion}clearViewOffset(){this._jitterIndex=(this._jitterIndex+1)%1024}_build(){let e=()=>this._beautyTexture(),t=t=>({taau:{uniform:this.uniforms},taauBeauty:{texture:e},taauDepth:{texture:()=>this.depthTexture},taauPrevDepth:{texture:()=>this._prevDepth},taauVelocity:{texture:()=>this.velocityTexture},taauMask:{texture:()=>this.waterMaskTexture||this.velocityTexture},taauHistory:{texture:()=>this.history[t].textures[0]},taauLock:{texture:()=>this.history[t].textures[1]},taauLumaHistory:{texture:()=>this.history[t].textures[2]},taauExposure:{storage:this.exposure,access:`read`}}),n=`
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
`,``);this._resolve=[0,1].map(e=>new Ii({label:`TAAU`,bindings:t(e),colorFormats:r,code:i})),this._buildDebug=()=>{let e=n.replace(`DEBUG_FIELD`,`@location( 3 ) debug: vec4f`).replace(`DEBUG_OUTPUT`,`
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
	out.debug = vec4f( v / max( exposure, 1e-4 ), 1.0 );`),i=[...r,`rgba16float`];this._resolveDebug=[0,1].map(n=>new Ii({label:`TAAU debug`,bindings:t(n),colorFormats:i,code:e})),this._debugTarget=new pr(1,1,{colors:[`rgba16float`],label:`taauDebug`})}}render(){let e=I.fields,t=this.uniforms.fields;t.cameraNearFar.value.set(e.near.value,e.far.value),this._hasPrevInvVP||t.prevInvViewProj.value.copy(e.invViewProj.value),this._hasPrevInvVP=!0;let n=this.depthTexture;(this._prevDepth.width!==n.width||this._prevDepth.height!==n.height)&&(this._prevDepth.resize(n.width,n.height),this._skipDepth=!0),t.reset.value=+!!this._needsRestart,this._needsRestart=!1,t.skipDepth.value=+!!this._skipDepth,this._skipDepth=!1;let i=1-this._cur;if(this.debugView>0){this._resolveDebug||this._buildDebug();let e=this.history[i];this._debugTarget.setSize(e.textures[0].width,e.textures[0].height),t.debugView.value=this.debugView,this._resolveDebug[this._cur].render({colorViews:[...e.textures,this._debugTarget.texture],clear:qa})}else this._resolve[this._cur].render({colorViews:this.history[i].textures,clear:qa});this._cur=i;let a=this.depthTexture;r.getEncoder().copyTextureToTexture({texture:a.getGPU()},{texture:this._prevDepth.getGPU()},{width:a.width,height:a.height})}endFrame(){this._nextPrev=this._nextPrev||new b,this._nextPrev.copy(I.fields.invViewProj.value),(this._nextOrigin=this._nextOrigin||new d).copy(qn())}advance(){if(!this._nextPrev)return;let e=qn(),t=this._nextOrigin;this.uniforms.fields.prevInvViewProj.value.copy(this._nextPrev).premultiply(Ka.makeTranslation(t.x-e.x,t.y-e.y,t.z-e.z))}},Xa=16,Za=8,Qa=500,$a=282,eo=`
const MB_TILE: f32 = ${Xa}.0;
const MB_MAX_TILES_X: i32 = ${Qa};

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
`,to=class{constructor({velocityTexture:e,depthTexture:t,color:n}){this.uniforms=new $e(`MotionBlurParams`,{skyReproj:[`mat4x4f`,new b],outSize:[`vec2f`,new N(1,1)],tileCount:[`vec2f`,new N(1,1)],shutter:[`f32`,.5],frameIndex:[`f32`,0]},{label:`motionBlur`});let r=this.uniforms.fields;this.shutter=r.shutter,this.outSize=r.outSize,this.tileCount=r.tileCount,this.frameIndex=r.frameIndex,this.skyReproj=r.skyReproj,this._vp=new b,this._prevVP=new b,this._hasPrev=!1,this.color=n,this.velocityTexture=e,this.depthTexture=t,this.tileMax=new hr({label:`mbTileMax`,count:Qa*$a,type:`vec4f`}),this.neighborMax=new hr({label:`mbNeighborMax`,count:Qa*$a,type:`vec4f`}),this._frame=0,this._buildKernels();let i=()=>typeof this.color==`function`?this.color():this.color;this.module=new P({name:`motionBlur`,deps:[F],uniforms:this.uniforms,uniformName:`mbParams`,bindings:{mbVelocity:{texture:()=>this.velocityTexture},mbDepth:{texture:()=>this.depthTexture},mbColor:{texture:i},mbNeighbor:{storage:this.neighborMax,access:`read`}},code:eo+`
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
	workgroupBarrier();`;let t={mbParams:{uniform:this.uniforms}};this.tileKernel=new si({label:`Motion Blur Tiles`,modules:[F],bindings:{...t,mbVelocity:{texture:()=>this.velocityTexture},mbDepth:{texture:()=>this.depthTexture},mbTileMaxRW:{storage:this.tileMax,access:`read_write`}},workgroupSize:[Za,Za,1],code:eo+`
var<workgroup> mbShared: array<vec4f, 64>;
@compute @workgroup_size( WG_X, WG_Y, 1 )
fn main( @builtin( local_invocation_id ) lid: vec3u, @builtin( workgroup_id ) wid: vec3u ) {
	let t = lid.y * ${Za}u + lid.x;
	let inSize = vec2i( textureDimensions( mbVelocity ) );
	var best = vec2f( 0.0 ); var bestL = 0.0; var minL = 1e8;
	for ( var k = 0; k < 4; k++ ) {
		let o = vec2u( u32( k & 1 ), u32( k >> 1u ) );
		let p = vec2f( wid.xy * ${Xa}u + lid.xy * 2u + o ) + 0.5;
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
		}`}this.neighborKernel=new si({label:`Motion Blur Neighbourhood`,modules:[F],bindings:{...t,mbTileMaxR:{storage:this.tileMax,access:`read`},mbNeighborRW:{storage:this.neighborMax,access:`read_write`}},workgroupSize:[8,8,1],code:`
const MB_MAX_TILES_X: i32 = ${Qa};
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
`})}updateCamera(e){e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert(),this._vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._hasPrev||this._prevVP.copy(this._vp),this._hasPrev=!0,this.skyReproj.value.copy(this._vp).invert().premultiply(this._prevVP),this._prevVP.copy(this._vp)}compute(e,t){if(this.shutter.value<=0)return;let n=Math.min(Qa,Math.ceil(e/Xa)),r=Math.min($a,Math.ceil(t/Xa));this.outSize.value.set(e,t),this.tileCount.value.set(n,r),this._frame=(this._frame+1)%64,this.frameIndex.value=this._frame,this.tileKernel.dispatch([n,r,1]),this.neighborKernel.dispatch([Math.ceil(n/8),Math.ceil(r/8),1])}},no=1/48,ro=new d,io=[0,0,0,0],ao=`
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
`,oo=class{constructor({camera:e,color:t,depth:n,velocity:i}){this.camera=e,this.color=t,this.depth=n,this.velocity=i,this.scale=1,this.outputTexture=null,this.outputSize=null,this.outputFormat=r.context?r.format:`rgba8unorm`,this.uniforms=new $e(`PostParams`,{exposure:[`f32`,1],bloom:[`f32`,.08],vignette:[`f32`,.22],saturation:[`f32`,1.04],contrast:[`f32`,1.04],warmth:[`f32`,0],grain:[`f32`,.012],sharpen:[`f32`,.3],veil:[`f32`,0],streak:[`f32`,0]},{label:`post`}),this.params=this.uniforms.fields,this.aeUniforms=new $e(`AutoExposureParams`,{enabled:[`f32`,1],refLum:[`f32`,.012],min:[`f32`,4e-4],max:[`f32`,2],peak:[`f32`,1.5],up:[`f32`,1.6],down:[`f32`,1.8]},{label:`autoExposure`}),this.autoExposure={...this.aeUniforms.fields,ref:this.aeUniforms.fields.refLum},this.exposure=new hr({label:`autoExposure`,count:1,type:`f32`,data:new Float32Array([1])}),this.waterMask=new R({label:`waterMask (zero)`,width:1,height:1,format:`r8unorm`,data:new Uint8Array([0]),usage:[`sample`,`copyDst`]}),this.taau=new Ya(()=>this.color,this.depth,this.velocity,e,this.waterMask,this.exposure),this.taau.settings.staticKeep.value=0;let a=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.taau),`texture`).get;this._plain=()=>this.taau.debugView>0?this.taau.output:a.call(this.taau),this.motionBlur=new to({velocityTexture:this.velocity,depthTexture:this.depth,color:this._plain}),this._outW=0,this._outH=0,this._inW=0,this._inH=0,this._prevVP=new b,this._prevCamPos=new d,this._hasPrev=!1,this._size=new N,this._buildBloom(),this._buildMeter(),this._buildFinal()}_buildBloom(){let e=e=>new pr(1,1,{colors:[`rgba16float`],label:e});this.bloomScales=[.5,.25,.125,.0625,.03125],this.bloomDown=this.bloomScales.map((t,n)=>e(`bloomDown`+(n+1))),this.bloomUp=this.bloomScales.slice(0,4).map((t,n)=>e(`bloomUp`+(n+1)));let t=`
fn bTap( uv: vec2f, texel: vec2f, x: f32, y: f32 ) -> vec3f { return textureSampleLevel( bSrc, smpLinearClamp, uv + texel * vec2f( x, y ), 0.0 ).rgb; }
fn karis( c: vec3f ) -> vec3f { return c / ( luminance( c ) + 1.0 ); }
`,n=(e,n)=>new Ii({label:`bloom down`,colorFormats:[`rgba16float`],bindings:n?{bSrc:{texture:e},bExp:{storage:this.exposure,access:`read`}}:{bSrc:{texture:e}},code:t+(n?`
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
`}),r=(e,n)=>new Ii({label:`bloom up`,colorFormats:[`rgba16float`],bindings:{bSrc:{texture:e},bBase:{texture:n}},code:t+`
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
	workgroupBarrier();`;this.meterKernel=new si({label:`Auto Exposure`,modules:[F],bindings:{ae:{uniform:this.aeUniforms},aeTex:{texture:()=>this.meterRT.texture},aeExposure:{storage:this.exposure,access:`read_write`}},workgroupSize:[256,1,1],code:`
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
`})}_buildFinal(){this._finalPass=new Ii({label:`final (grade + tonemap)`,colorFormats:[this.outputFormat],modules:[F,this.motionBlur.module],bindings:{post:{uniform:this.uniforms},postResolved:{texture:()=>this.taau.output},postPlain:{texture:this._plain},postStreakSrc:{texture:()=>this.bloomDown[1].texture},postVeilA:{texture:()=>this.bloomDown[3].texture},postVeilB:{texture:()=>this.bloomDown[4].texture},postBloom:{texture:()=>this.bloomTex.texture},postExposure:{storage:this.exposure,access:`read`}},code:ao+`
fn tm( c: vec3f ) -> vec3f { return c / ( max( c.r, max( c.g, c.b ) ) + 1.0 ); }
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

fn fragment( in: FSIn ) -> vec4f {
	let uv = in.uv;
	// motion blur on the resolved image without the HUD, the HUD's own contribution added back crisp
	let ipx = clamp( vec2i( uv * vec2f( textureDimensions( postResolved ) ) ), vec2i( 0 ), vec2i( textureDimensions( postResolved ) ) - 1 );
	let hudDelta = textureLoad( postResolved, ipx, 0 ).rgb - textureLoad( postPlain, ipx, 0 ).rgb;
	var c = ( mbApply( rcas( uv ), uv ) + hudDelta + bloomAt( uv ) + glareAt( uv ) ) * postExposure[ 0 ];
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
	let px = vec2u( in.pos.xy );
	let fi = frame.frameIndex;
	let n = ( postHash( px, fi ) + postHash( px + vec2u( 7919u, 104729u ), fi ) - 1.0 ) * 0.5;
	c = c + c * ( n * post.grain );
	// ACES filmic tone mapping with the exposure, sRGB transfer
	let t = filmicTone( c, frame.exposure );
	// +-1 LSB triangular dither before the 8-bit output: no banding in the sky gradients
	let dq = ( postHash( px + vec2u( 31337u, 271u ), fi ) + postHash( px + vec2u( 1013u, 65537u ), fi ) - 1.0 ) / 255.0;
	return vec4f( linearToSrgb( t ) + vec3f( dq ), 1.0 );
}
`})}_outputSize(){return this.outputSize?this.outputSize:r.canvas?{width:r.canvas.width,height:r.canvas.height}:{width:1,height:1}}_resize(){let{width:e,height:t}=this._outputSize(),n=Math.max(1,Math.round(e*this.scale)),r=Math.max(1,Math.round(t*this.scale));(e!==this._outW||t!==this._outH||n!==this._inW||r!==this._inH)&&(this._outW=e,this._outH=t,this._inW=n,this._inH=r,this.color.resize(n,r),this.velocity.resize(n,r),this.depth.resize(n,r),this.taau.setSize(e,t),this.bloomScales.forEach((n,r)=>this.bloomDown[r].setSize(Math.round(e*n),Math.round(t*n))),this.bloomScales.slice(0,4).forEach((n,r)=>this.bloomUp[r].setSize(Math.round(e*n),Math.round(t*n))),this.meterA.setSize(Math.round(e*.25),Math.round(t*.25)),this.meterRT.setSize(Math.round(e*.0625),Math.round(t*.0625)))}setScale(e){this.scale=e}setBloom(e){this.params.bloom.value=e}internalSize(e=new N){return e.set(this._inW,this._inH)}beginFrame(){this._resize();let e=this.camera;e.updateMatrixWorld(),e.matrixWorldInverse&&e.matrixWorldInverse.copy(e.matrixWorld).invert(),Kn(ro.setFromMatrixPosition(e.matrixWorld)),this.motionBlur.updateCamera(e),this.taau.advance();let[t,n]=this.taau.jitter();Jn(e,this._inW,this._inH,{jitterX:-t,jitterY:n,prevViewProj:this._hasPrev?this._prevVP:null,prevCameraPos:this._hasPrev?this._prevCamPos:null,prevOrigin:this._hasPrev?this._prevOrigin:null});let r=I.fields;r.outputResolution.value.set(this._outW,this._outH),r.exposure.value=this.params.exposure.value,this._prevVP.copy(r.viewProjNoJitter.value),this._prevCamPos.copy(r.cameraPos.value),(this._prevOrigin=this._prevOrigin||ro.clone()).copy(ro),this._hasPrev=!0}render(){this._inW||this.beginFrame(),this.taau.render(),this.motionBlur.shutter.value=M.clamp(no/Math.max(I.fields.dt.value,1e-4),.08,.6),this.motionBlur.compute(this._outW,this._outH);for(let[e,t]of this._bloomPasses)e.render({colorViews:[t.texture],clear:io});let e=this.outputTexture?this.outputTexture.view({dimension:`2d`,mipLevelCount:1}):r.context.getCurrentTexture().createView();this._finalPass.render({colorViews:[e],clear:io}),this.meterKernel.dispatch([1,1,1])}endFrame(){this.taau.clearViewOffset(),this.taau.endFrame()}passes(){let e=[[`TAAU`,this.taau._resolve[0]],[`TAAU `,this.taau._resolve[1]]];return this._bloomPasses.forEach(([t],n)=>e.push([`bloom `+n,t])),e.push([`motion blur tiles`,this.motionBlur.tileKernel],[`motion blur neighbours`,this.motionBlur.neighborKernel]),e.push([`final`,this._finalPass],[`auto exposure`,this.meterKernel]),e}};new d,new Jt,new tn,new b,new b;var so={OPAQUE:0,WATER:1,TRANSPARENT:2,REFLECT_ONLY:3},co=Math.PI/180,lo=3.2,uo=[{p:[-48,-12],r:5},{p:[0,-17],r:30},{p:[48,-12],r:5},{p:[56,33],r:14},{p:[0,41],r:30},{p:[-56,33],r:14}],fo=2.5*Math.PI/180;function po(e){let t=Math.min(1,e||1),n=Math.min(105,2*Math.atan(Math.tan(40*Math.PI/180)/t)*180/Math.PI),r=Math.min(1,Math.max(0,(.9-t)/.35));return r=r*r*(3-2*r),{fov:n+(76-n)*r,pitch:fo*r}}function mo(e,t,n=new d){let r=e*co,i=t*co;return n.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}var ho=-.27,go=-.3,_o=.3,vo=e=>-1+e/1.3*.16*(e/1.3),yo=(e,t)=>vo(e)+.04+(go-t)*_o,bo=(e,t,n=new d)=>n.set(-.32*e/1.69,_o,1).normalize(),xo=1.49,So=Math.tan(40*co);function Co(e,t,n=new d){let r=(e-800)/800*xo,i=(405-t)/405*So,a=1;for(let e=0;e<12;e++)a=-yo(r*a,i*a);return n.set(r*a,i*a,-a)}function wo(e,t,n,r,i=.004){let a=Co(e,t),o=Co(e-n/2,t),s=Co(e+n/2,t),c=o.distanceTo(s),l=bo(a.x,a.y),u=new d().subVectors(s,o);u.addScaledVector(l,-u.dot(l)).normalize();let f=new d().crossVectors(l,u).normalize();return a.addScaledVector(l,i),{center:a,right:u,up:f,normal:l,w:c,h:c/r}}var To={worlds:[1032,480],nav:[1016,296],flight:[616,352],galaxy:[600,344],clocks:[1192,248],mars:[752,552]},Eo={clocks:[795.5,449,232],nav:[795.5,510.5,200],worlds:[786,612,204],flight:[550,586,122],galaxy:[1033,590,116]},U={h:1.56,d:.14,slab:.192,gap:.004,base:new d(1.68,-1.66,-2.05),normal:new d,right:new d,screenTop:.17,screenBottom:.35};U.normal.set(-U.base.x,0,-U.base.z).normalize(),U.right.set(U.normal.z,0,-U.normal.x),U.pitch=U.slab+U.gap;function Do(){let e={};for(let t in Eo){let[n,r,i]=Eo[t];e[t]=wo(n,r,i,To[t][0]/To[t][1])}let t=(U.screenBottom-U.screenTop)*U.h,n=t*To.mars[0]/To.mars[1],r=U.base.y+U.h*(1-(U.screenTop+U.screenBottom)/2),i=U.base.clone().addScaledVector(U.normal,U.d/2+.003);return i.y=r,e.mars={center:i,right:U.right.clone(),up:new d(0,1,0),normal:U.normal.clone(),w:n,h:t},e}var Oo=[{x:558,y:632,cols:3,rows:3,seed:1},{x:930,y:633,cols:4,rows:3,seed:2},{x:704,y:548,cols:7,rows:1,seed:3,pitchPx:30.5},{x:366,y:534,cols:6,rows:1,seed:4,pitchPx:30},{x:1006,y:541,cols:4,rows:1,seed:5,pitchPx:30}],W=e=>e.toFixed(5),ko=e=>`vec3f( ${W(e.x)}, ${W(e.y)}, ${W(e.z)} )`,Ao=Do();function jo(){let e=uo.length,t=``;for(let n=0;n<e;n++){let r=uo[n].p,i=uo[(n+1)%e].p,a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o),c=o/s,l=-a/s,u=c*r[0]+l*r[1];t+=`\td = max( d, ${W(c)} * a.x + ${W(l)} * a.y - ${W(u)} );\n`}return t}function Mo(){let e={worlds:[.22,.55,1,1],nav:[.2,.6,1,.8],flight:[.2,.55,1,.7],galaxy:[.2,.55,1,.7],clocks:[.3,.6,1,.7],mars:[.2,.6,1,.9]},t=``;for(let n in e){let r=Ao[n],i=e[n],a=r.w*r.h*i[3];t+=`\t{ let d = p - ${ko(r.center)}; let r2 = dot( d, d ) + 0.03; let dn = d * inverseSqrt( r2 );\n`,t+=`\tlet fc = max( dot( dn, ${ko(r.normal)} ), 0.0 ); let lam = max( dot( n, - dn ) * 0.6 + 0.4, 0.0 );\n`,t+=`\tg += vec3f( ${W(i[0])}, ${W(i[1])}, ${W(i[2])} ) * ${W(a)} * fc * lam / r2; }\n`}return t}var No=new P({name:`cockpitCabin`,deps:[F],code:`
var<private> cpSun: f32 = 1.0;
fn materialSunModulation( P: vec3f, N: vec3f ) -> vec3f { return vec3f( cpSun ); }
fn cpRot( m: mat4x4f ) -> mat3x3f {
	return mat3x3f( normalize( m[ 0 ].xyz ), normalize( m[ 1 ].xyz ), normalize( m[ 2 ].xyz ) );
}
// signed distance ( degrees, > 0 outside ) of ( yaw, elevation ) from the windshield opening
fn cpWindowSd( a: vec2f ) -> f32 {
	var d = -1e6;
${jo()}	return d;
}
fn cpAngles( h: vec3f ) -> vec2f {
	return vec2f( degrees( atan2( h.x, -h.z ) ), degrees( asin( clamp( h.y / max( length( h ), 1e-4 ), -1.0, 1.0 ) ) ) );
}
// how much of the key light at ship-space point q arrives through the glass ( the sphere of the windshield around the eye )
fn cpSunVis( q: vec3f, L: vec3f ) -> f32 {
	let b = dot( q, L );
	let c = dot( q, q ) - ${W(lo*lo)};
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
fn cpScreenGlow( p: vec3f, n: vec3f ) -> vec3f {
	var g = vec3f( 0.0 );
${Mo()}	return g;
}
// distance ( degrees ) of ( yaw, elevation ) from the nearest corner of the windshield polygon
fn cpCornerD( a: vec2f ) -> f32 {
	var d = 1e6;
${uo.map(e=>`	d = min( d, length( a - vec2f( ${W(e.p[0])}, ${W(e.p[1])} ) ) );
`).join(``)}	return d;
}
fn cpHash( p: vec3f ) -> f32 { return fract( sin( dot( p, vec3f( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
`}),Po=`o.vL = v.position; o.vLN = v.normal;`,Fo={vL:`vec3f`,vLN:`vec3f`},Io=`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let rot = cpRot( draw.model );
	let Ls = normalize( transpose( rot ) * frame.sunDir );
	cpSun = cpSunVis( p, Ls );
	let winEye = cpSunVis( vec3f( 0.0 ), Ls );
`,Lo=(e,t,n,r=`0.0`,i=1,a=.1)=>`
	let dif = 1.0 - ( ${r} );
	let wr = pow( sat( dot( ln, Ls ) * 0.5 + 0.5 ), 2.0 );
	s.emissive += dif * alb * ( cpScreenGlow( p, ln ) * ${W(e)} + frame.sunColor * ( ${W(t)} * winEye * ( 0.55 + 0.45 * ln.z ) + ${W(a)} * wr * cpSun ) + vec3f( 0.92, 1.0, 1.14 ) * ${W(n)} * ( 0.55 + 0.45 * ln.y ) );
	{
		let ndv = sat( dot( s.normal, in.V ) );
		let fr = 0.04 + 0.96 * pow( 1.0 - ndv, 5.0 );
		let Rm = normalize( transpose( rot ) * reflect( -in.V, s.normal ) );
		s.emissive += cpWindowEnv( Rm, Ls ) * fr * ( 1.0 - 0.6 * s.roughness ) * ( ${typeof i==`number`?W(i):i} );
	}
`;function Ro(e,t){return new In({name:e,modules:[No],varyings:Fo,vertex:Po,vertexColors:!0,receiveShadows:!1,defines:{MATERIAL_SUN_MODULATION:1},...t})}function zo(){return Ro(`cockpit dash`,{roughness:.75,metalness:0,surface:Io+`
	let variant = in.color.r;
	let grain = mx_noise_float3( p * 520.0 );
	let weave = 0.5 + 0.5 * sin( p.x * 2400.0 ) * sin( ( p.y + p.z ) * 2400.0 );
	var alb = vec3f( 0.0072, 0.0076, 0.0090 ) * ( 0.94 + 0.07 * grain + 0.05 * weave );
	var rough = 0.8 + 0.06 * grain;
	var metal = 0.0;
	let isTrim = step( 0.5, variant ) * step( variant, 1.5 );
	let isKnob = step( 1.5, variant ) * step( variant, 2.5 );
	let isFloor = step( 2.5, variant ) * step( variant, 3.5 );
	let isSeat = step( 3.5, variant ) * step( variant, 4.5 );
	let isPanel = step( 4.5, variant ) * step( variant, 5.5 );
	let isMetal = step( 5.5, variant );
	alb = mix( alb, vec3f( 0.016, 0.0165, 0.019 ) * ( 0.96 + 0.06 * grain ), isTrim );
	rough = mix( rough, 0.42 + 0.05 * grain, isTrim );
	alb = mix( alb, vec3f( 0.004, 0.0045, 0.0055 ), isKnob );
	rough = mix( rough, 0.32 + 0.1 * grain, isKnob );
	// floor: ribbed deck plate
	let rib = smoothstep( 0.2, 0.5, abs( fract( p.x * 14.0 ) - 0.5 ) ) * 0.6 + smoothstep( 0.2, 0.5, abs( fract( p.z * 14.0 ) - 0.5 ) ) * 0.4;
	alb = mix( alb, vec3f( 0.006, 0.0062, 0.007 ) * ( 0.6 + 0.8 * rib ), isFloor );
	rough = mix( rough, 0.55 + 0.25 * rib, isFloor );
	// seat: matte dark upholstery ( about #1d1f22 .. #2a2c30 ), a fine weave, almost no sheen; the panel and seams a step darker
	let nap = 0.5 + 0.5 * sin( p.x * 900.0 ) * sin( p.z * 900.0 );
	let seatAlb = vec3f( 0.0200, 0.0182, 0.0170 ) * ( 0.9 + 0.12 * grain + 0.06 * nap );
	alb = mix( alb, seatAlb, isSeat );
	alb = mix( alb, vec3f( 0.0055, 0.0058, 0.0066 ) * ( 0.9 + 0.1 * grain ), isPanel );
	rough = mix( rough, 0.94, max( isSeat, isPanel ) );
	// worn metal: brushed grey with bright rubbed patches
	let rub = sat( ( mx_noise_float3( p * 90.0 + 3.0 ) * 0.5 + 0.5 ) * 1.3 - 0.3 );
	alb = mix( alb, vec3f( 0.105, 0.1, 0.095 ) * ( 0.7 + 0.5 * rub ), isMetal );
	rough = mix( rough, 0.46 - 0.2 * rub, isMetal );
	metal = isKnob * 0.9 + isMetal * 0.6;
	let nl = normalize( ln + vec3f( grain, mx_noise_float3( p * 520.0 + 9.0 ), mx_noise_float3( p * 520.0 + 4.0 ) ) * 0.03 * ( 1.0 - isKnob ) );
	s.normal = rot * nl;
	s.albedo = alb;
	s.roughness = clamp( rough, 0.2, 1.0 );
	s.metalness = metal;
	s.emissive = vec3f( 0.0 );
`+Lo(40,.5,6,`isMetal * 0.6`,`1.0 - 0.9 * isSeat - 0.6 * isPanel - 0.75 * isMetal`,.1)+`
	// the lip and the seat edge catch the disk light: a warm grazing rim where the window sees them
	let rimT = ( isTrim + 0.15 * isSeat ) * cpSun * pow( sat( dot( ln, Ls ) ), 1.5 );
	let grazing = pow( 1.0 - sat( dot( s.normal, in.V ) ), 2.0 );
	s.emissive += frame.sunColor * rimT * ( 0.12 + 0.5 * grazing );
`,defines:{MATERIAL_SUN_MODULATION:1}})}function Bo(){return Ro(`cockpit frame`,{roughness:.5,metalness:0,surface:Io+`
	let variant = in.color.r;
	let across = in.uv.y;
	let fine = mx_noise_float3( p * 900.0 );
	let fine2 = mx_noise_float3( p * 300.0 + 7.0 );
	let isLip = step( 0.5, variant ) * step( variant, 1.5 );
	let isBolt = step( 1.5, variant );
	let edge = 1.0 - smoothstep( 0.0, 0.12, min( across, 1.0 - across ) );
	let corner = 1.0 - smoothstep( 5.0, 14.0, cpCornerD( cpAngles( p ) ) );
	let wear = sat( ( fine2 * 0.5 + 0.5 ) * 1.4 - 0.55 ) * edge * corner * ( 1.0 - isBolt );
	var alb = vec3f( 0.0595, 0.0561, 0.0452 ) * ( 0.96 + 0.06 * fine );
	alb = mix( alb, vec3f( 0.0176, 0.0168, 0.0137 ), isLip );
	alb = mix( alb, vec3f( 0.2, 0.195, 0.19 ), wear * 0.55 );
	alb = mix( alb, vec3f( 0.2, 0.195, 0.19 ) * ( 0.8 + 0.3 * fine ), isBolt );
	var rough = 0.66 + 0.05 * fine;
	rough = mix( rough, 0.38 + 0.1 * fine, max( wear, isBolt ) );
	let metal = max( wear * 0.6, isBolt * 0.85 );
	let nl = normalize( ln + vec3f( fine, mx_noise_float3( p * 900.0 + 5.0 ), mx_noise_float3( p * 900.0 + 2.0 ) ) * 0.02 );
	s.normal = rot * nl;
	s.albedo = alb;
	s.roughness = clamp( rough, 0.2, 1.0 );
	s.metalness = metal;
	s.envIntensity = 0.1;
	s.emissive = vec3f( 0.0 );
`+Lo(30,.2,5,`metal`,.1,.03),defines:{MATERIAL_SUN_MODULATION:1}})}function Vo(){return Ro(`cockpit quilt`,{roughness:.9,metalness:0,surface:Io+`
	let Rd = max( length( p ), 0.5 );
	let d = p / Rd;
	let th = atan2( d.x, -d.z );
	let ph = asin( clamp( d.y, -1.0, 1.0 ) );
	let mu = th * Rd * 0.55;
	let mv = ph * Rd;
	let cell = 0.36;
	let amp = 0.085;
	let h0 = cpQuilt( mu, mv, cell );
	let e = 0.008;
	let hx = ( cpQuilt( mu + e, mv, cell ) - h0 ) / e;
	let hy = ( cpQuilt( mu, mv + e, cell ) - h0 ) / e;
	let te = vec3f( cos( th ), 0.0, sin( th ) );
	let tn = vec3f( - sin( ph ) * sin( th ), cos( ph ), sin( ph ) * cos( th ) );
	let weave = sin( p.x * 1800.0 + p.z * 900.0 ) * sin( p.y * 1800.0 - p.z * 900.0 );
	let fine = mx_noise_float3( p * 700.0 );
	let nl = normalize( ln - amp * ( hx * te * 0.55 + hy * tn ) + vec3f( weave, fine, weave * fine ) * 0.012 );
	let top = smoothstep( 0.0, 0.55, h0 );
	let st = cpStitch( mu, mv, cell );
	var alb = vec3f( 0.40, 0.355, 0.265 ) * ( 0.88 + 0.12 * top ) * ( 0.96 + 0.04 * weave );
	alb = mix( alb, vec3f( 0.5, 0.45, 0.34 ), st * 0.8 );
	alb *= 1.0 - 0.4 * ( 1.0 - top ) * ( 1.0 - st );
	s.normal = rot * nl;
	s.albedo = alb;
	s.roughness = 0.9;
	s.metalness = 0.0;
	s.ao = mix( 0.2, 1.0, top );
	s.emissive = vec3f( 0.0 );
`+Lo(6,.5,5,`0.0`,0,.9)+`
	// velvet: fabric brightens at grazing angles
	let vel = pow( 1.0 - sat( dot( s.normal, in.V ) ), 3.0 );
	s.emissive += alb * ( vec3f( 0.92, 1.0, 1.14 ) * 0.35 + frame.sunColor * 0.6 * cpSun ) * vel * 0.5;
`,modules:[No,Ho],defines:{MATERIAL_SUN_MODULATION:1}})}var Ho=new P({name:`cockpitQuilt`,deps:[F],code:`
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
`});function Uo(){return Ro(`mars aluminium`,{roughness:.35,metalness:1,modules:[No,Wo],surface:Io+`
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

	var alb = vec3f( 0.88, 0.9, 0.92 ) * ( 0.95 + 0.022 * streak + 0.012 * fine ) * ( 0.92 + 0.12 * blotch ) * ( 1.0 - 0.18 * sat( grime + 0.2 ) );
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
	s.emissive = alb * metal * cpWindowEnv( Rs, Ls ) * 0.9 * ( 1.0 - slot ) + alb * ( 0.6 + 0.04 * streak ) * ( 1.2 - 0.5 * vt ) * ( 1.0 - slot );
`+Lo(0,0,0,`metal`,0,.6),defines:{MATERIAL_SUN_MODULATION:1}})}var Wo=new P({name:`cockpitMars`,deps:[F],code:`
const MARS_O: vec3f = ${ko(U.base)};
const MARS_R: vec3f = ${ko(U.right)};
const MARS_N: vec3f = ${ko(U.normal)};
const MARS_H: f32 = ${W(U.h)};
const MARS_SLAB: f32 = ${W(U.slab)};
const MARS_P: f32 = ${W(U.pitch)};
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
`});function Go(){return new In({name:`cockpit lamps`,modules:[No],varyings:Fo,vertex:Po,vertexColors:!0,lit:!1,receiveShadows:!1,surface:`
	let on = in.color.r;
	let blink = in.color.b;
	let pulse = mix( 1.0, 0.25 + 0.75 * smoothstep( -0.2, 0.3, sin( frame.time * 2.2 + in.color.g ) ), blink );
	s.albedo = vec3f( 0.0 );
	s.emissive = vec3f( 1.0, 0.44, 0.055 ) * ( 0.12 + 2.6 * on * on ) * pulse;
`})}function Ko(e,t,{seam:n=0,width:r=1}={}){return new In({name:`cockpit screen `+e,modules:[No],varyings:Fo,vertex:Po,lit:!1,receiveShadows:!1,textures:{cpScreenTex:t},uniforms:{gain:[`f32`,1.35]},output:`r.velocity.z = 1.0;`,surface:`
	let t = textureSample( cpScreenTex, smpAnisoClamp, in.uv );
	var e = t.rgb * t.a * mat.gain;
	let ndv = sat( dot( in.N, in.V ) );
	let fres = pow( 1.0 - ndv, 4.0 );
	// glass: a soft diagonal sheen and a fresnel rim, plus a little of the cabin's dark reflected on top
	let sweep = smoothstep( 0.0, 0.35, in.uv.x * 0.8 - in.uv.y * 0.55 + 0.25 ) * ( 1.0 - smoothstep( 0.35, 0.8, in.uv.x * 0.8 - in.uv.y * 0.55 + 0.25 ) );
	e = e * ( 1.0 - 0.04 ) + vec3f( 0.55, 0.62, 0.75 ) * ( 0.006 + 0.012 * sweep + 0.12 * fres );
	${n>0?`let sd = abs( in.uv.x - 0.5 ) * ${W(r)}; e = mix( e, vec3f( 0.0 ), 1.0 - smoothstep( ${W(n/2)}, ${W(n/2+8e-4)}, sd ) );`:``}
	s.albedo = vec3f( 0.0 );
	s.emissive = e;
`})}function qo(e){return new In({name:`mars lettering`,modules:[No,Wo],varyings:Fo,vertex:Po,vertexColors:!0,receiveShadows:!1,defines:{MATERIAL_SUN_MODULATION:1},textures:{cpLetterTex:e},roughness:.55,metalness:0,alphaTest:.5,depthBias:2,depthBiasSlopeScale:1,surface:Io+`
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
`+Lo(0,.5,6)})}function Jo(){return new In({name:`cockpit glass`,modules:[No],varyings:Fo,vertex:Po,receiveShadows:!1,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,surface:`
	let p = in.vs.vL;
	let ndv = sat( dot( in.N, in.V ) );
	let fres = pow( 1.0 - ndv, 3.0 );
	let low = 1.0 - smoothstep( -30.0, 20.0, degrees( asin( clamp( p.y / ${W(lo)}, -1.0, 1.0 ) ) ) );
	let dust = mx_fractal_noise_float3( p * 5.0, 3, 2.0, 0.5 );
	s.albedo = vec3f( 0.0 );
	let Ls = normalize( transpose( cpRot( draw.model ) ) * frame.sunDir );
	let warm = exp( ( dot( normalize( p ), Ls ) - 1.0 ) / 0.45 );
	s.emissive = vec3f( 0.4, 0.5, 0.65 ) * ( 0.0016 + 0.01 * low * ( 0.6 + 0.4 * dust ) + 0.06 * fres ) + frame.sunColor * ( 0.012 * warm + 0.004 );
`})}var Yo=new d,Xo=new d,Zo=new d,Qo=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[]}get count(){return this.p.length/3}vert(e,t,n,r,i){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,r),this.c.push(i[0],i[1],i[2])}tri(e,t,n,r,i,a,o,s,c,l,u=null){Yo.subVectors(t,e),Xo.subVectors(n,e),Zo.crossVectors(Yo,Xo);let d=u||r;Zo.dot(d)<0?(this.vert(e,r,o[0],o[1],l),this.vert(n,a,c[0],c[1],l),this.vert(t,i,s[0],s[1],l)):(this.vert(e,r,o[0],o[1],l),this.vert(t,i,s[0],s[1],l),this.vert(n,a,c[0],c[1],l))}quad(e,t,n,r,i,a,o=[[0,0],[1,0],[1,1],[0,1]]){this.tri(e,t,n,i,i,i,o[0],o[1],o[2],a),this.tri(e,n,r,i,i,i,o[0],o[2],o[3],a)}box(e,t,n,r,i,a,o,s,c=0){let l=[[t,n,r,i,a,o],[n,r,t,a,o,i],[r,t,n,o,i,a]],u=0;for(let[t,n,r,i,a,o]of l)for(let l of[1,-1]){if(!(c&1<<u)){let c=t.clone().multiplyScalar(l),d=e.clone().addScaledVector(c,i),f=d.clone().addScaledVector(n,-a).addScaledVector(r,-o),p=d.clone().addScaledVector(n,a).addScaledVector(r,-o),m=d.clone().addScaledVector(n,a).addScaledVector(r,o),h=d.clone().addScaledVector(n,-a).addScaledVector(r,o);this.quad(f,p,m,h,c,typeof s==`function`?s(u):s)}u++}}addGeometry(e,t,n=null){let r=n?e.clone().applyMatrix4(n):e,i=r.attributes.position,a=r.attributes.normal,o=r.attributes.uv,s=r.index,c=s?s.count:i.count,l=new d,u=new d,f=new d,p=new d,m=new d,h=new d;for(let e=0;e<c;e+=3){let n=s?s.getX(e):e,r=s?s.getX(e+1):e+1,c=s?s.getX(e+2):e+2;l.fromBufferAttribute(i,n),u.fromBufferAttribute(i,r),f.fromBufferAttribute(i,c),p.fromBufferAttribute(a,n),m.fromBufferAttribute(a,r),h.fromBufferAttribute(a,c);let d=o?[o.getX(n),o.getY(n)]:[0,0],g=o?[o.getX(r),o.getY(r)]:[0,0],_=o?[o.getX(c),o.getY(c)]:[0,0];this.tri(l,u,f,p,m,h,d,g,_,t)}}append(e){for(let t of[`p`,`n`,`uv`,`c`])for(let n of e[t])this[t].push(n)}toGeometry(){let e=new Rr;return e.setAttribute(`position`,new B(new Float32Array(this.p),3)),e.setAttribute(`normal`,new B(new Float32Array(this.n),3)),e.setAttribute(`uv`,new B(new Float32Array(this.uv),2)),e.setAttribute(`color`,new B(new Float32Array(this.c),3)),e.userData.keepUV=!0,e}};function $o(e,t,n,r){return new b().makeBasis(e,t,n).setPosition(r)}var G=(e,t,n)=>new d(e,t,n),es=G(0,1,0);function ts(e,t=10){let n=e.length,r=[];for(let i=0;i<n;i++){let a=e[i].p,o=e[(i+n-1)%n].p,s=e[(i+1)%n].p,c=Math.hypot(o[0]-a[0],o[1]-a[1]),l=Math.hypot(s[0]-a[0],s[1]-a[1]),u=Math.min(e[i].r,.5*c,.5*l),d=[a[0]+(o[0]-a[0])/c*u,a[1]+(o[1]-a[1])/c*u],f=[a[0]+(s[0]-a[0])/l*u,a[1]+(s[1]-a[1])/l*u];for(let e=0;e<=t;e++){let n=e/t,i=(1-n)*(1-n),o=2*(1-n)*n,s=n*n;r.push([i*d[0]+o*a[0]+s*f[0],i*d[1]+o*a[1]+s*f[1]])}}return r}function ns(e,t){let n=e.length,r=[0];for(let t=1;t<=n;t++){let i=e[t-1],a=e[t%n];r.push(r[t-1]+Math.hypot(a[0]-i[0],a[1]-i[1]))}let i=r[n],a=[],o=0;for(let s=0;s<t;s++){let c=s/t*i;for(;r[o+1]<c;)o++;let l=e[o],u=e[(o+1)%n],d=(c-r[o])/(r[o+1]-r[o]||1);a.push([l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d])}return a}var rs=168;function is(e,t,n){return e.map((e,r)=>[e[0]+t[r][0]*n,e[1]+t[r][1]*n])}function as(e){let t=e.length,n=[];for(let r=0;r<t;r++){let i=e[(r+t-1)%t],a=e[(r+1)%t],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s)||1;n.push([s/c,-o/c])}return n}function os(e,t,n,r,i=G(0,0,0)){let a=t.length,o=t[0].length,s=[],c=new d,l=new d,u=new d;for(let e=0;e<a-1;e++){let n=[];for(let r=0;r<o;r++)c.subVectors(t[e][(r+1)%o],t[e][(r+o-1)%o]),l.subVectors(t[e+1][r],t[e][r]),u.crossVectors(c,l).normalize(),u.dot(new d().subVectors(i,t[e][r]))<0&&u.negate(),n.push(u.clone());s.push(n)}let f=(e,t,n)=>{if(r[e]){let n=s[Math.max(0,e-1)][t],r=s[Math.min(a-2,e)][t];return n.clone().add(r).normalize()}return s[n][t]};for(let r=0;r<a-1;r++){let i=typeof n==`function`?n(r):n;for(let n=0;n<o;n++){let c=(n+1)%o,l=t[r][n],u=t[r][c],d=t[r+1][c],p=t[r+1][n],m=f(r,n,r),h=f(r,c,r),g=f(r+1,c,r),_=f(r+1,n,r),v=s[r][n],y=n/o,b=(n+1)/o,x=r/(a-1),S=(r+1)/(a-1);e.tri(l,u,d,m,h,g,[y,x],[b,x],[b,S],i,v),e.tri(l,d,p,m,g,_,[y,x],[b,S],[y,S],i,v)}}}function ss(){let e=ns(ts(uo),rs),t=as(e),n=lo,r=[{w:0,r:n+0,v:1,s:!1},{w:.5,r:n-.26,v:1,s:!1},{w:.6,r:n-.285,v:0,s:!1},{w:1.3,r:n-.3,v:0,s:!0},{w:2.4,r:n-.3,v:0,s:!0},{w:2.9,r:n-.285,v:0,s:!0},{w:3.3,r:n-.23,v:0,s:!0},{w:3.6,r:n-.16,v:0,s:!0},{w:3.85,r:n-.08,v:0,s:!1}],i=new Qo,a=r.map(n=>is(e,t,n.w).map(e=>mo(e[0],e[1]).multiplyScalar(n.r)));os(i,a,e=>[+!!r[e+1].v,0,0],r.map(e=>e.s));let o=new qr(.032,8,5).scale(1,1,.45),s=is(e,t,1.85);for(let e=3;e<rs;e+=8){let t=mo(s[e][0],s[e][1]),r=t.clone().multiplyScalar(n-.3),a=t.clone(),c=new d().crossVectors(es,a).normalize(),l=new d().crossVectors(a,c).normalize();i.addGeometry(o,[2,0,0],$o(c,l,a,r))}let c=a[a.length-1],l=G(0,0,1),u=[0,.03,.07,.12,.19,.28,.4,.55,.72,.88,1],f=n-.08,p=u.map(e=>c.map(t=>{let n=t.clone().normalize().lerp(l,e).normalize(),r=e*e*(3-2*e);return n.multiplyScalar(f+(3.55-f)*Math.min(1,r*1.6))})),m=new Qo;os(m,p,[0,0,0],u.map(()=>!0));let h=new Qo,g=[0,14],_=[1,.8,.6,.4,.2,0].map(t=>e.map(e=>mo(g[0]+(e[0]-g[0])*t,g[1]+(e[1]-g[1])*t).multiplyScalar(n+0)));return os(h,_,[0,0,0],_.map(()=>!0)),{frame:i,wall:m,glass:h}}var cs=-1.1,ls=[[-1.6,-.78],[0,ho],[.022,go+.013],[.04,go],[.04+(go-cs)*_o,cs],[.04+(go+1.66)*_o,-1.66]];function us(e,t,n,r){let i=Math.max(4,Math.round((n-t)/.06)),a=ls.map(e=>{let r=[];for(let a=0;a<=i;a++){let o=t+(n-t)*a/i;r.push(G(o,e[1],vo(o)+e[0]))}return r}),o=new d,s=new d;for(let t=0;t<ls.length-1;t++)for(let n=0;n<i;n++){let i=a[t][n],c=a[t][n+1],l=a[t+1][n+1],u=a[t+1][n];o.subVectors(c,i),s.subVectors(u,i);let f=new d().crossVectors(o,s).normalize();f.dot(i)>0&&f.negate(),e.quad(i,c,l,u,f,r)}for(let t of[0,i]){let n=ls.map((e,n)=>a[n][t]),i=G(n[0].x,-1.66,n[0].z),o=[...n,i],s=G(t===0?-1:1,0,0);for(let t=2;t<o.length;t++)e.tri(o[1],o[t],o[(t+1)%o.length],s,s,s,[0,0],[0,0],[0,0],r,s)}}function ds(e,t,n,r,i,a=0){let o=t.w/2+a,s=t.h/2+a,c=r/2,l=(n,r,a,o)=>{let s=t.center.clone().addScaledVector(t.right,n).addScaledVector(t.up,r).addScaledVector(t.normal,c-.004),l=new ti(a*2,o*2,c*2,2,Math.min(.0035,a,o,c));e.addGeometry(l,i,$o(t.right,t.up,t.normal,s))};l(0,s+n/2,o+n,n/2),l(0,-s-n/2,o+n,n/2),l(-o-n/2,0,n/2,s),l(o+n/2,0,n/2,s)}function fs(e){let t=new Qo,n=[1,0,0],r=[0,0,0],i=[2,0,0];{let e=[4,0,0],n=[5,0,0],r=[6,0,0],i=(e,t,n)=>new b().makeTranslation(e,t,n),a=(n,r,a,o,s,c,l,u=e)=>t.addGeometry(new ti(o*2,s*2,c*2,4,l),u,i(n,r,a)),o=(e,n,r,i,a,o,s)=>t.box(G(e,n,r),G(1,0,0),es,G(0,0,1),i,a,o,s),s=-.4,c=-.36;a(s,-.405,c,.062,.03,.27,.024),a(s,-.462,c,.046,.034,.25,.01,n),o(-.35350000000000004,-.466,c,.0015,.02,.17,r);for(let e of[-.13,0,.13])t.addGeometry(new qr(.0052,8,5).scale(.5,1,1),r,i(-.35100000000000003,-.466,c+e));for(let e of[-.036,.036])o(s+e,-.3748,c,.0022,.0012,.255,n);o(s,-.3748,-.18999999999999997,.04,.0012,.0022,n);let l=-.42,u=-.3,d=G(0,Math.cos(u),Math.sin(u));o(s,-.3732,l,.034,.0022,.055,r),t.addGeometry(new Jr(.016,.019,.016,16,1),r,i(s,-.3645,l));let f=G(s,-.3565,l),p=e=>f.clone().addScaledVector(d,e),m=e=>new b().makeRotationX(u).setPosition(e);t.addGeometry(new Jr(.0085,.0095,.07,12,1),r,m(p(.035))),t.addGeometry(new Jr(.0185,.0155,.04,20,1),r,m(p(.09))),t.addGeometry(new qr(.0185,16,8).scale(1,.45,1),r,m(p(.11))),a(-.47,-.45,-.2,.05,.2,.24,.04);for(let e of[-.32,-.2,-.08])o(-.4204,-.45,e,.0012,.19,.0022,n);a(-.3,-.64,-.1,.24,.05,.45,.04)}let a=G(0,-1.66,0);for(let e=0;e<48;e++){let n=e/48*Math.PI*2,r=(e+1)/48*Math.PI*2,i=G(Math.cos(n)*3.6,-1.66,Math.sin(n)*3.6),o=G(Math.cos(r)*3.6,-1.66,Math.sin(r)*3.6);t.tri(a,o,i,es,es,es,[.5,.5],[.5,.5],[.5,.5],[3,0,0],es)}let o=Co(669,420),s=Co(923,420),c=o.x,l=s.x;us(t,-2.25,+c,r),us(t,l+0,.52,r);let u=Co(669,740),f=[o,s,Co(923,740),u],p=f.map(e=>G(e.x,e.y,e.z-.55)),m=o.y,h=-1.66;for(let e=0;e<10;e++){let n=c+(l-c)*e/10,i=c+(l-c)*(e+1)/10,a=G(n,m,yo(n,m)),o=G(i,m,yo(i,m)),s=G(i,h,yo(i,h)),u=G(n,h,yo(n,h)),d=bo((n+i)/2,(m+h)/2);t.quad(a,o,s,u,d,r)}t.quad(f[0],f[1],p[1],p[0],es,r),t.quad(f[0],p[0],p[3],f[3],G(-1,0,0),r),t.quad(f[1],p[1],p[2],f[2],G(1,0,0),r);for(let r of[`clocks`,`nav`,`worlds`,`flight`,`galaxy`])ds(t,e[r],r===`worlds`?.016:.012,.014,n,.004);for(let n of[`clocks`,`nav`,`worlds`,`flight`,`galaxy`]){let r=e[n],a=r.center.clone().addScaledVector(r.normal,-.0055);t.box(a,r.right,r.up,r.normal,r.w/2+.004,r.h/2+.004,.003,i)}let g=new Jr(.011,.012,.016,14,1).rotateX(Math.PI/2);for(let[e,n]of[[505,640],[521,640],[505,657],[521,657],[505,675],[521,675],[688,674],[708,674],[727,674],[855,674],[875,674],[893,674]]){let r=Co(e,n),a=bo(r.x,r.y),o=new d().crossVectors(es,a).normalize(),s=new d().crossVectors(a,o);t.addGeometry(g,i,$o(o,s,a,r.addScaledVector(a,.007)))}{let e=Co(750,668),n=Co(815,695),r=bo(e.x,e.y),a=new d().crossVectors(es,r).normalize(),o=new d().crossVectors(r,a),s=e.clone().add(n).multiplyScalar(.5).addScaledVector(r,.002);t.box(s,a,o,r,e.distanceTo(n)*.42,.017,.004,i)}return t}function ps(){let e=new Qo,t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t of Oo)for(let r=0;r<t.rows;r++)for(let i=0;i<t.cols;i++){let a=Co(t.x+i*(t.pitchPx||14.5),t.y+r*15),o=bo(a.x,a.y),s=new d().crossVectors(es,o).normalize(),c=new d().crossVectors(o,s),l=n(),u=l<.18?.06:l<.5?.45:1,f=+(n()<.15);e.box(a.addScaledVector(o,.003),s,c,o,.0072,.0036,.0025,[u,n()*6.28,f])}return e}function ms(){let e=new Qo,t=new ti(U.slab,U.h,U.d,3,.0035);for(let n=0;n<4;n++){let r=U.base.clone().addScaledVector(U.right,(n-1.5)*U.pitch);r.y+=U.h/2,e.addGeometry(t,[n,0,0],$o(U.right,es,U.normal,r))}return e}function hs(e){let t=new Qo,n=U.base.clone().addScaledVector(U.right,(e-1.5)*U.pitch);return n.y+=U.h/2,t.addGeometry(new ti(U.slab,U.h,U.d,3,.0035),[e,0,0],$o(U.right,es,U.normal,n)),t.toGeometry()}function gs(e){let t=new Qo,n=U.base.clone().addScaledVector(U.right,.5*U.pitch).addScaledVector(U.normal,U.d/2+.0012);return n.y=U.base.y+U.h*(1-.07),t.box(n,U.right,es,U.normal,.009,.009,.0012,[e,0,0]),t.toGeometry()}function _s(){let e=Do(),t=ss(),n=fs(e),r=ps(),i=ms();return{quads:e,frame:t.frame.toGeometry(),wall:t.wall.toGeometry(),glass:t.glass.toGeometry(),dash:n.toGeometry(),lamps:r.toGeometry(),mars:i.toGeometry()}}function vs(e=72){return ns(ts(uo),e)}var ys=Math.PI/180,bs=new d(0,1,0),xs=Math.tan(15*ys),Ss=[{z:-9,w:.14,hT:.14,hB:.1,n:2.2},{z:-8,w:.38,hT:.4,hB:.26,n:2.3},{z:-6.5,w:.72,hT:.8,hB:.42,n:2.4},{z:-5,w:.95,hT:1.08,hB:.52,n:2.5},{z:-3,w:1.12,hT:1.12,hB:.6,n:2.6},{z:-1,w:1.2,hT:1.3,hB:.64,n:2.8},{z:1.5,w:1.32,hT:1.22,hB:.66,n:3},{z:4,w:1.55,hT:1,hB:.66,n:3.2},{z:6,w:1.7,hT:.88,hB:.66,n:3.4},{z:7.2,w:1.88,hT:.84,hB:.74,n:3.8},{z:8.6,w:1.96,hT:.8,hB:.74,n:3.8}],Cs=8.6,ws=7.8,Ts=8.5,Es=8.35,Ds=9.4,Os=1.0500000000000007,ks=.95,As=[{name:`centre`,x:0,y:-.05,r:.55},{name:`port`,x:-1.25,y:-.05,r:.4},{name:`starboard`,x:1.25,y:-.05,r:.4}].map(e=>({...e,throatR:.36*e.r})),js=8.644,Ms=e=>e.r/ks,Ns=.22,Ps=e=>e<=-3?.2+(e+9)*(1.4/6):e<=6.5?1.6+(e+3)*(2/9.5):3.6,Fs=e=>Math.min(1,Math.max(0,(e+8.5)/1.2)),Is=new d(0,0,0);function Ls(e,t){let n=Ss,r=n.length;if(t<=n[0].z)return n[0][e];if(t>=n[r-1].z)return n[r-1][e];let i=1;for(;t>n[i].z;)i++;let a=n[i-1],o=n[i],s=n[Math.max(i-2,0)],c=n[Math.min(i+1,r-1)],l=o.z-a.z,u=(t-a.z)/l,d=(o[e]-s[e])/(o.z-s.z)*l,f=(c[e]-a[e])/(c.z-a.z)*l,p=u*u,m=p*u;return(2*m-3*p+1)*a[e]+(m-2*p+u)*d+(-2*m+3*p)*o[e]+(m-p)*f}function Rs(e){let t=Ls(`w`,e),n=Ls(`hT`,e),r=Ls(`hB`,e),i=Ls(`n`,e),a=Math.max(.06,.28*(n+r));return{W:t,T:n,B:r,n:i,hw:a,xw:t-a*xs,yw:-r+a}}function zs(e,t){let n=Rs(e),r=(1-Math.abs(t))*Math.PI/2,i=2/n.n;return new d(Math.sign(t)*n.xw*Math.cos(r)**+i,n.yw+(n.T-n.yw)*Math.sin(r)**+i,e)}function Bs(e,t,n=0){let r=zs(e,t);if(!n)return r;let i=.02,a=zs(e+i,t).sub(zs(e-i,t)),o=zs(e,Math.min(t+i,1)).sub(zs(e,Math.max(t-i,-1))),s=new d().crossVectors(o,a).normalize();return s.x*r.x+s.y*.2<0&&s.negate(),r.addScaledVector(s,n)}function Vs(e,t){let n=0,r=1;for(let i=0;i<30;i++){let i=(n+r)/2;zs(e,i).x<t?n=i:r=i}return zs(e,(n+r)/2)}var Hs=16;function Us(e){let t=Rs(e),n=[new d(-t.W,-t.B,e)];for(let t=0;t<=Hs;t++)n.push(zs(e,-1+2*t/Hs));return n.push(new d(t.W,-t.B,e),new d(-t.W,-t.B,e)),n}var Ws=new d,Gs=new d,Ks=new d;function qs(e,t,n,r){let i=[],a=[];for(let r=0;r<e;r++){i.push([]),a.push([]);for(let e=0;e<t;e++)i[r].push(n(r,e)),a[r].push(new d)}let o=(e,t)=>{let n=i[e][t],r=i[e+1][t],a=i[e][t+1],o=i[e+1][t+1];return new d().crossVectors(Ws.subVectors(r,n),Gs.subVectors(a,n)).add(Ks.crossVectors(Ws.subVectors(o,r),Gs.subVectors(a,r)))};for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let t=o(n,e);a[n][e].add(t),a[n+1][e].add(t),a[n][e+1].add(t),a[n+1][e+1].add(t)}let s=0,c=new d;for(let n=0;n<e;n++)for(let e=0;e<t;e++)a[n][e].lengthSq()<1e-20?a[n][e].set(0,1,0):a[n][e].normalize(),s+=a[n][e].dot(typeof r==`function`?r(i[n][e],c):r);let l=s<0,u=[],f=[],p=[],m=(n,r)=>{let o=i[n][r],s=a[n][r],c=l?-1:1;u.push(o.x,o.y,o.z),f.push(s.x*c,s.y*c,s.z*c),p.push(r/(t-1),n/(e-1))},h=(e,t,n)=>{new d().crossVectors(Ws.subVectors(i[t[0]][t[1]],i[e[0]][e[1]]),Gs.subVectors(i[n[0]][n[1]],i[e[0]][e[1]])).lengthSq()<1e-14||(l?(m(...e),m(...n),m(...t)):(m(...e),m(...t),m(...n)))};for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++)h([n,e],[n+1,e],[n,e+1]),h([n+1,e],[n+1,e+1],[n,e+1]);let g=new Rr;return g.setAttribute(`position`,new B(u,3)),g.setAttribute(`normal`,new B(f,3)),g.setAttribute(`uv`,new B(p,2)),g}var Js=(e,t,n,r,i)=>qs(2,2,(i,a)=>(i?a?r:n:a?t:e).clone(),i),Ys=(e,t,n)=>qs(2,e.length,(n,r)=>n?t.clone():e[r].clone(),n);function Xs(e,t=.5,n=1){let r=e.index?e.toNonIndexed():e,i=new Rr,a=r.attributes.position;i.setAttribute(`position`,new B(a.array.slice(),3)),r.attributes.normal||r.computeVertexNormals(),i.setAttribute(`normal`,new B(r.attributes.normal.array.slice(),3));let o=new Float32Array(a.count*2);for(let e=0;e<a.count;e++)o[e*2]=t,o[e*2+1]=n;return i.setAttribute(`uv`,new B(o,2)),i}function Zs(e,t,n,r=8){let i=new d().subVectors(t,e),a=new Jr(n,n,i.length(),r,1,!1);a.applyQuaternion(new c().setFromUnitVectors(bs,i.normalize()));let o=new d().addVectors(e,t).multiplyScalar(.5);return a.translate(o.x,o.y,o.z)}function Qs(e,t,n,r,i,a,o){return qs(i+1,a+1,(s,c)=>{let l=e+(t-e)*s/i,u=n(l);return Bs(l,u+(r(l)-u)*c/a,o)},(e,t)=>t.set(e.x,.2,0))}function $s(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=e[n-1],i=e[n];return r[1]+(i[1]-r[1])*(t-r[0])/(i[0]-r[0])}return e[e.length-1][1]}var ec=-6.8,tc=-3.8,nc=[[-6.8,.22],[-6.2,.5],[-5.4,.74],[-4.5,.8],[-3.8,.7]],rc=e=>$s(nc,e);function ic(){let e=.02,t=.04,n=[];for(let r of[-1,1]){let i=e=>r<0?-rc(e)+t:.03,a=e=>r<0?-.03:rc(e)-t;n.push(Qs(-6.75,-5.29,i,a,6,4,e)),n.push(Qs(-5.21,-3.8499999999999996,i,a,6,4,e))}return ri(n)}function ac(){let e=.03,t=.04,n=[],r=e=>()=>e;n.push(Qs(ec,tc,r(-.03),r(.03),8,1,e)),n.push(Qs(-5.29,-5.21,e=>-rc(e),e=>rc(e),1,14,e)),n.push(Qs(-3.86,tc,e=>-rc(e),e=>rc(e),1,14,e));for(let r of[-1,1])n.push(Qs(ec,tc,e=>r<0?-rc(e):rc(e)-t,e=>r<0?-rc(e)+t:rc(e),12,1,e));return n}var oc=[];for(let e=0;e<=33;e++)oc.push(-9+.5*e);oc.push(ws,8.2,Cs);var sc=oc.filter(e=>e>=-8.5&&e<=ws);function cc(){return qs(oc.length,19,(e,t)=>{let n=oc[e],r=Rs(n);return t===0?new d(-r.W,-r.B,n):t===18?new d(r.W,-r.B,n):zs(n,-1+2*(t-1)/Hs)},(e,t)=>t.set(e.x,.2,0))}function lc(){return qs(oc.length,3,(e,t)=>{let n=oc[e],r=Rs(n);return new d((t-1)*r.W,-r.B,n)},bs.clone().negate())}function uc(e){let t=sc.map(e=>{let t=Rs(e),n=Ps(e),r=t.W-.1;return{z:e,yb:-t.B,xr:r,xo:n,d:Math.min(.1,.4*(n-r)),ramp:Fs(e),W:t.W}}),n=(e,t)=>e.xo-e.xr<1e-6?0:(Ns+-.16*(t-e.xr)/(e.xo-e.xr))*e.ramp,r=(t,r)=>new d(e*r,t.yb+n(t,r),t.z),i=(t,n)=>new d(e*n,t.yb,t.z),a=[],o=[],s=[],c=(e,t)=>e.xr+(e.xo-e.d-e.xr)*t/5,l=(e,t)=>e.W+(e.xo-e.d-e.W)*t/5,u=bs,f=bs.clone().negate();a.push(qs(t.length,6,(e,n)=>r(t[e],c(t[e],n)),u)),s.push(qs(t.length,2,(e,n)=>r(t[e],n?t[e].xo:t[e].xo-t[e].d),u)),o.push(qs(t.length,6,(e,n)=>i(t[e],l(t[e],n)),f)),s.push(qs(t.length,2,(e,n)=>i(t[e],n?t[e].xo:t[e].xo-t[e].d),f)),s.push(qs(t.length,2,(e,n)=>n?r(t[e],t[e].xo):i(t[e],t[e].xo),(t,n)=>n.set(e,0,0)));let p=t[t.length-1];return s.push(qs(7,2,(e,t)=>{let n=e<=5?c(p,e):p.xo;return t?r(p,n):i(p,n)},bs.clone().set(0,0,1))),{white:a,tile:o,carbon:s}}function dc(e){let t=Math.cos(20*ys),n=Math.sin(20*ys),r=new d(e*n,t,0),i=new d(t,-e*n,0),a=t=>Vs(t,1.25).setX(e*1.25).add(new d(0,-.1,0)),o=1.6,s=.04,c=.022,l=(e,t,n)=>a(e).addScaledVector(r,t).addScaledVector(i,n),u=(e,t)=>[l(e,t,-(t>0?c:s)),l(e,t,t>0?c:s)],[f,p]=u(5.5,0),[m,h]=u(8,0),[g,_]=u(8,o),[v,y]=u(6.9,o),b=i.clone().multiplyScalar(-1),x=i.clone();return{white:[Js(f,m,v,g,b),Js(p,h,y,_,x),Js(v,g,y,_,r),Js(m,h,g,_,new d(0,0,1))],carbon:[Js(f,p,v,y,new d(0,0,-1).addScaledVector(r,-.3))],tip:new d().addVectors(g,_).multiplyScalar(.5)}}function fc(){let e=[uc(-1),uc(1)],t=[dc(-1),dc(1)],n=[cc(),Ys(Us(-9).slice(0,20),new d(0,(Rs(-9).T-Rs(-9).B)/2,-9),new d(0,0,-1))];for(let t of e)n.push(...t.white);for(let e of t)n.push(...e.white);return ri(n)}function pc(){let e=[lc()];for(let t of[-1,1])e.push(...uc(t).tile);for(let t of As){let n=e=>n=>new d(t.x+e*Math.cos(n/28*Math.PI*2),t.y+e*Math.sin(n/28*Math.PI*2),8.504);e.push(qs(2,29,(e,r)=>n((e?.6:.42)*t.r)(r),new d(0,0,1)))}return ri(e)}function mc(){let e=[];for(let t of[-1,1]){let n=uc(t),r=dc(t);e.push(...n.carbon,...r.carbon)}e.push(...ac());for(let t of Dc)e.push(Xs(new ti(.34,.36,.42,2,.05).translate(t.x,t.y,t.z)));return ri(e)}function hc(){let e=[];for(let t of[-1,1])e.push(Qs(1,6,()=>t<0?-.42:.1,()=>t<0?-.1:.42,10,4,.014));return ri(e)}function gc(){let e=[],t=Us(Ts).slice(0,20);e.push(Ys(t,new d(0,(Rs(Ts).T-Rs(Ts).B)/2,Ts),new d(0,0,1)));for(let t of As)e.push(Xs(new Xr(.6*t.r,.03,5,28).translate(t.x,t.y,8.51)));for(let t of Oc){let n=new d(t.pos.x,t.pos.y,t.pos.z).addScaledVector(t.dir,-.18),r=new Yr(.085,.2,10,1,!0);r.applyQuaternion(new c().setFromUnitVectors(bs,t.dir.clone().negate()));let i=new d().addVectors(n,t.pos).multiplyScalar(.5);e.push(Xs(r.translate(i.x,i.y,i.z)))}let n=-1.5,r=zs(n,0).y;e.push(Xs(new Jr(.44,.5,.1,24,1).translate(0,r+.03,n))),e.push(Xs(new Xr(.42,.035,5,24).rotateX(Math.PI/2).translate(0,r+.1,n)));for(let[t,n]of[[-.3,.5],[3.3,.38]]){let r=zs(t,0).y;e.push(Xs(Zs(new d(0,r-.02,t),new d(0,r+n,t),.022,6))),e.push(Xs(new qr(.04,6,4).translate(0,r+n,t)))}return ri(e)}var _c={outer:[[.4,0],[.33,.08],[.37,.19],[.5,.39],[.66,.61],[.84,.83],[1,1]],inner:[[.95,1],[.8,.83],[.61,.61],[.44,.39],[.31,.19],[.25,.08],[0,.08]]};function vc(){let e=[];for(let t of As){let n=[..._c.outer,[1.02,1.008],..._c.inner].map(e=>new N(e[0]*t.r,e[1]*Os));e.push(Xs(new Zr(n,28).rotateX(Math.PI/2).translate(t.x,t.y,Es)))}return ri(e)}function yc(){let e=(e,t,n,r)=>Xs(new qr(r,8,6).translate(e,t,n)),t=-Rs(7).B+.04,n=dc(1).tip;return{port:e(-3.56,t,7,.05),starboard:e(3.56,t,7,.05),strobe:e(n.x,n.y+.06,n.z-.1,.07)}}function bc(){return _s()}function xc(){return Xs(new Yr(1,1,28,10,!0).translate(0,.5,0).rotateX(Math.PI/2))}function Sc(){let e=[];for(let t=0;t<=14;t++){let n=t/14;e.push(new N(1+.5*n,n))}return Xs(new Zr(e,24).rotateX(Math.PI/2))}function Cc(){return Xs(new Zr([new N(0,0),new N(1,0)],20).rotateX(Math.PI/2))}function wc(e,t){return Rs(e).W-(t+Rs(e).B)*xs+.03}var Tc=-Rs(-6.6).B+.3,Ec=-Rs(7.15).B+Ns+.18,Dc=[{name:`nose port`,x:-wc(-6.6,Tc),y:Tc,z:-6.6},{name:`nose starboard`,x:wc(-6.6,Tc),y:Tc,z:-6.6},{name:`tail port`,x:-wc(7.15,Ec),y:Ec,z:7.15},{name:`tail starboard`,x:wc(7.15,Ec),y:Ec,z:7.15}],Oc=[];for(let e of Dc){let t=Math.sign(e.x);for(let n of[[0,1,0],[0,-1,0],[0,0,-1],[0,0,1]]){let r=new d(...n),i=new d(e.x+t*.1,e.y,e.z).addScaledVector(r,.3),a=r.clone().negate(),o=new d(i.x,i.y,i.z).cross(a);Oc.push({quad:e.name,dir:r,pos:i,torque:o})}}function kc(){return{hull:fc(),tiles:pc(),carbon:mc(),glass:ic(),radiators:hc(),metal:gc(),nozzle:vc(),lights:yc(),plume:xc(),exhaust:Sc(),throat:Cc(),cockpitEye:Is.clone(),cockpit:bc()}}var Ac=18.4,jc=9.4,Mc=5.5,Nc=7.9,Pc=.8,Fc=132712440018e9,Ic=299792458,Lc=9.80665,Rc=1e8;function zc(e,t=Rc){let n=Fc*t/(Ic*Ic);return 2*Ic*Ic/(n*n*e*e*e)/Lc}var Bc=e=>e>0?Math.min(7,.12*(Math.exp(e/1.3)-1)):0,Vc=e=>e>0?1+.02*(Math.exp(e/1.1)-1):1,Hc=e=>e>5.5?40/560*Ac*(Math.exp((e-Mc)/.6)-1):0;function Uc(e,t,n){return Ac*n*(t<1e-4?e:(Math.exp(t*e)-1)/t)}function Wc(e){let t=Math.min(1,Math.max(0,(e-7.2)/Pc));return(1-t)*(1-t)}function Gc(e,t,n,r){let i=e!==`outside`,a=i?t:0,o=i?Bc(a):0,s=i?Vc(a):1,c=i?Hc(a):0,l=zc(r);return{phase:e,tau:a,k:o,l0:s,slide:c,tailZ:jc,noseZ:-9,stretchNose:s*Math.exp(o),noseAheadM:Uc(1,o,s),tideGPerM:i?l*Math.exp(2.1*o)*s:zc(n),toSingularityS:Math.max(0,Nc-a)}}var Kc=new P({name:`shipHelpers`,deps:[F],code:`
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
// box mask: 1 inside a box of half extent h at c (ship metres), soft by 0.02
fn shBox( p: vec3f, c: vec3f, h: vec3f ) -> f32 {
	let d = abs( p - c ) - h;
	return 1.0 - smoothstep( -0.01, 0.02, max( d.x, max( d.y, d.z ) ) );
}
`}),qc=`o.vL = v.position; o.vLN = v.normal;`,Jc={vL:`vec3f`,vLN:`vec3f`},Yc=`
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
`,Xc=`r.color = vec4f( tideShade( r.color.rgb, in.vs.vTide ), r.color.a );`,Zc=new Set,Qc={k:0,l0:1,slide:0,tailZ:jc,noseZ:-9};function $c(e){let t=new In({...e,modules:[...new Set([Kc,...e.modules||[]])],varyings:{...e.varyings,vTide:`f32`},vertex:(e.vertex||``)+Yc,output:Xc,uniforms:{...e.uniforms,tideA:[`vec4f`,[0,1,0,jc]],tideB:[`vec4f`,[-9,0,1,0]]}});return Zc.add(t),t}function el(e){let t=new In({...e,output:`r.color = r.color * ( 1.0 - smoothstep( 0.0, 0.6, mat.tideA.x + 0.5 * ( mat.tideA.y - 1.0 ) ) );`,uniforms:{...e.uniforms,tideA:[`vec4f`,[0,1,0,jc]],tideB:[`vec4f`,[-9,0,1,0]]}});return Zc.add(t),t}function tl(e){let t=e===void 0;e??={};let n={k:e.k??0,l0:e.l0??1,slide:e.slide??0,tailZ:e.tailZ??9.4,noseZ:e.noseZ??-9},r=t?n:Qc;for(let e of Zc)e.set(`tideA`,[n.k,n.l0,n.slide,n.tailZ]),e.set(`tideB`,[n.noseZ,r.k,r.l0,r.slide]);Qc=n}var nl=(e,t,n)=>new Bt().setRGB(e,t,n);function rl(){return $c({name:`ship hull`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.45,metalness:0,surface:`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let cell = vec2f( 1.9, 1.35 );
	let q = shPlane( p, ln );
	let panels = shGrid( q, cell, 0.007 );
	let hv2 = hash21( panels.yz * 1.7 + vec2f( 5.0, 2.0 ) + dot( abs( ln ), vec3f( 3.0, 1.0, 2.0 ) ) * 7.0 );
	let grime = mx_fractal_noise_float3( p * vec3f( 0.8, 1.6, 0.22 ), 3, 2.0, 0.5 );
	let fine = mx_noise_float3( p * 55.0 );
	let mott = mx_fractal_noise_float3( p * 6.0, 3, 2.0, 0.5 );

	// white thermal panels, a few a touch warmer or cooler
	let strip = hash21( vec2f( floor( p.x / 0.9 ), floor( p.y / 0.75 ) ) + vec2f( 3.0, 8.0 ) );
	let tint = select( 0.0, select( -0.04, 0.04, strip > 0.93 ), strip > 0.85 );
	var alb = vec3f( 0.62 + tint, 0.62, 0.62 - tint );
	alb *= 1.0 - 0.07 * sat( grime * 1.4 + 0.25 ) - 0.03 * sat( mott * 2.0 );
	alb = mix( alb, alb * vec3f( 0.22, 0.22, 0.24 ), panels.x * 0.6 );
	// safety orange band round the fuselage (not the wings)
	let band = smoothstep( -2.46, -2.44, p.z ) * ( 1.0 - smoothstep( -2.36, -2.34, p.z ) ) * ( 1.0 - smoothstep( 1.14, 1.16, abs( p.x ) ) );
	alb = mix( alb, vec3f( 0.55, 0.11, 0.02 ), band * 0.95 * ( 1.0 - panels.x ) );
	let rough = clamp( 0.45 + 0.07 * grime + 0.04 * fine + 0.04 * hv2, 0.35, 0.55 );

	// shallow groove along the seams (finite difference of the seam height, in the face plane)
	let e = 0.006;
	let h0 = shSeamH( p, ln, cell );
	let gh = vec3f( shSeamH( p + vec3f( e, 0.0, 0.0 ), ln, cell ) - h0, shSeamH( p + vec3f( 0.0, e, 0.0 ), ln, cell ) - h0, shSeamH( p + vec3f( 0.0, 0.0, e ), ln, cell ) - h0 ) / e;
	let gt = gh - ln * dot( gh, ln );
	let nc = normalize( ln - gt * 0.012 );
	s.normal = shRot( draw.model ) * nc;

	s.albedo = alb;
	s.roughness = clamp( rough, 0.28, 0.9 );
	s.metalness = 0.0;
	s.ao = 1.0 - 0.35 * panels.x;
	// flat upward faces ( the wing tops ) meet the disk light at a grazing angle: a small scattered-glow fill, scaled by the
	// key light so the white craft reads white from behind and stays dark in the dark
	let key = sat( dot( frame.sunColor, vec3f( 0.3, 0.59, 0.11 ) ) / 3.0 );
	s.emissive = alb * 0.7 * sat( ln.y ) * key * ( 1.0 - panels.x );
`})}function il(){return $c({name:`ship tiles`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.75,metalness:0,surface:`
	let p = in.vs.vL;
	let ln = normalize( in.vs.vLN );
	let q = shPlane( p, ln );
	let row = floor( q.y / 0.3 );
	let qq = vec2f( q.x + 0.15 * ( row - 2.0 * floor( row * 0.5 ) ), q.y );
	let t = shGrid( qq, vec2f( 0.3, 0.3 ), 0.004 );
	let tv = hash21( t.yz + vec2f( 3.0, 9.0 ) );
	let stain = mx_fractal_noise_float3( p * 0.9, 2, 2.0, 0.5 );
	var alb = vec3f( 0.035, 0.0345, 0.0355 ) * ( 1.0 + 0.16 * ( tv - 0.5 ) ) * ( 1.0 + 0.1 * stain );
	alb = mix( alb, alb * 0.4, t.x );
	s.albedo = alb;
	s.roughness = clamp( 0.75 + 0.1 * ( tv - 0.5 ) - 0.1 * t.x, 0.6, 0.9 );
	s.metalness = 0.0;
	s.specularIntensity = 0.6;
`})}function al(){return $c({name:`ship carbon`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.5,metalness:0,surface:`
	let p = in.vs.vL;
	let n = mx_fractal_noise_float3( p * 9.0, 2, 2.0, 0.5 );
	s.albedo = vec3f( 0.118, 0.12, 0.126 ) * ( 0.92 + 0.16 * sat( n + 0.5 ) );
	s.roughness = 0.5 + 0.1 * n;
	s.metalness = 0.0;
`})}function ol(){return $c({name:`ship radiator`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.55,metalness:0,surface:`
	let p = in.vs.vL;
	var alb = vec3f( 0.3, 0.305, 0.315 );
	let fins = 1.0 - smoothstep( 0.0, 0.004, shDist( p.x, 0.055 ) );
	alb *= 1.0 - 0.3 * fins;
	let tie = 1.0 - smoothstep( 0.008, 0.012, shDist( p.z + 0.4, 1.4 ) );
	alb = mix( alb, vec3f( 0.42 ), tie * 0.6 );
	let rim = min( min( in.uv.x, 1.0 - in.uv.x ) * 0.5, min( in.uv.y, 1.0 - in.uv.y ) * 5.0 );
	alb = mix( alb, vec3f( 0.5, 0.51, 0.53 ), 1.0 - smoothstep( 0.015, 0.025, rim ) );
	s.albedo = alb;
	s.roughness = mix( 0.55, 0.4, tie );
	s.metalness = 0.0;
`})}function sl(){return $c({name:`ship glass`,roughness:.04,metalness:.5,surface:`
	s.albedo = vec3f( 0.05, 0.085, 0.115 );
	s.metalness = 0.5;
	s.roughness = 0.04;
	s.clearcoat = 1.0;
	s.clearcoatRoughness = 0.03;
	let fr = pow( 1.0 - sat( dot( in.N, in.V ) ), 3.0 );
	s.emissive = vec3f( 0.0035, 0.007, 0.011 ) * ( 1.0 - fr );
`})}function cl(){return $c({name:`ship metal`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.4,metalness:1,surface:`
	let p = in.vs.vL;
	let brush = mx_noise_float3( p * vec3f( 30.0, 30.0, 4.0 ) );
	s.albedo = vec3f( 0.26, 0.27, 0.29 ) * ( 0.9 + 0.1 * brush );
	s.metalness = 0.95;
	s.roughness = 0.38 + 0.08 * brush;
`})}function ll(){return $c({name:`ship nozzle`,modules:[Kc],varyings:Jc,vertex:qc,roughness:.35,metalness:1,uniforms:{heat:[`f32`,0]},surface:`
	let p = in.vs.vL;
	let t = sat( ( p.z - 8.35 ) / 1.05 );
	let n = mx_fractal_noise_float3( p * 5.0, 2, 2.0, 0.5 );
	let temper = mix( vec3f( 0.11, 0.115, 0.125 ), vec3f( 0.1, 0.12, 0.18 ), smoothstep( 0.6, 1.0, t ) );
	s.albedo = temper * ( 0.92 + 0.12 * n );
	s.metalness = 0.92;
	s.roughness = 0.38 + 0.08 * n + 0.1 * t;
	// thin hot rim right at the throat
	let rim = exp( - ( p.z - 8.58 ) * ( p.z - 8.58 ) / 0.012 );
	s.emissive = vec3f( 1.0, 0.45, 0.16 ) * ( 0.25 + 0.75 * mat.heat ) * 0.5 * rim * ( 0.7 + 0.5 * n );
`})}function ul(e,t){return $c({name:e,color:nl(.02,.02,.02),roughness:.2,emissive:t})}function dl(e,t,{falloff:n=1.6,sharp:r=1.4,floor:i=.3,diamonds:a=0,power:o=4,temp:s=9e3}={}){return el({name:e,modules:[t.module],varyings:Jc,vertex:qc,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{temp:[`f32`,s],power:[`f32`,o],len:[`f32`,8],seed:[`f32`,0],flick:[`f32`,1]},surface:`
	let p = in.vs.vL;
	let t = clamp( p.z, 0.0, 1.0 );
	let facing = sat( dot( normalize( in.N ), normalize( in.V ) ) );
	let axial = pow( 1.0 - t, ${n.toFixed(3)} ) * smoothstep( 0.0, 0.03, t + 0.03 );
	let edge = ${i.toFixed(3)} + ( 1.0 - ${i.toFixed(3)} ) * pow( facing, ${r.toFixed(3)} );
	let dia = 1.0 + ${a.toFixed(3)} * 0.45 * pow( 0.5 + 0.5 * cos( p.z * mat.len * 6.0 ), 3.0 ) * ( 1.0 - t );
	let fl = 1.0 + 0.22 * mx_noise_float3( vec3f( p.xy * 2.6, p.z * mat.len * 0.9 - frame.time * 32.0 + mat.seed ) );
	s.albedo = vec3f( 0.0 );
	s.emissive = blackbodyColor( mat.temp ) * mat.power * mat.flick * axial * edge * dia * fl;
`})}function fl(e,{ef:t=7,sharp:n=1.2,power:r=.1,diamonds:i=0}={}){return el({name:e,varyings:Jc,vertex:qc,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{power:[`f32`,r],len:[`f32`,30],seed:[`f32`,0],flick:[`f32`,1]},surface:`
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
`})}function pl(){return el({name:`throat glow`,varyings:Jc,vertex:qc,lit:!1,transparent:!0,blending:`additive`,side:`double`,depthWrite:!1,velocityWeight:0,uniforms:{power:[`f32`,1]},surface:`
	let p = in.vs.vL;
	let r = length( p.xy );
	let core = exp( - r * r * 5.0 );
	let fl = 0.9 + 0.2 * mx_noise_float3( vec3f( p.xy * 3.0, frame.time * 45.0 ) );
	s.albedo = vec3f( 0.0 );
	s.emissive = mix( vec3f( 0.5, 0.62, 1.0 ), vec3f( 0.9, 0.95, 1.0 ), core ) * mat.power * ( 0.3 + 0.7 * core ) * fl * ( 1.0 - smoothstep( 0.8, 1.0, r ) );
`})}function ml(){let e=new P({name:`space environment`,deps:[En],code:`
const SPACE_FILL: vec3f = vec3f( 0.5, 0.62, 1.0 );
fn hookEnvSpecular( R: vec3f, roughness: f32 ) -> vec3f {
	let L = frame.sunDir;
	let w = 0.04 + roughness * roughness * 1.5;
	let lobe = exp( ( dot( R, L ) - 1.0 ) / w );
	let az = 0.5 + 0.5 * dot( normalize( R.xz + vec2f( 1e-4 ) ), normalize( L.xz + vec2f( 1e-4 ) ) );
	let dy = R.y - L.y;
	let band = exp( - dy * dy / ( 0.004 + roughness * roughness * 0.5 ) ) * az * az * az;
	let star = frame.skyIrradiance * ( 0.7 + 0.3 * R.y );
	let fill = SPACE_FILL * 0.007 * ( 0.6 + 0.4 * dot( R, -L ) );
	return ( frame.sunColor * ( 0.5 * lobe + 0.1 * band ) + star + fill ) * frame.envIntensity;
}
fn hookEnvDiffuse( N: vec3f ) -> vec3f {
	let L = frame.sunDir;
	let wrap = pow( sat( dot( N, L ) * 0.5 + 0.5 ), 2.0 );
	return ( frame.skyIrradiance * ( 0.7 + 0.3 * N.y ) + frame.sunColor * ( 0.02 * INV_PI ) * wrap + SPACE_FILL * ( 0.022 * INV_PI ) * ( 0.6 + 0.4 * dot( N, -L ) ) ) * frame.envIntensity;
}
`});_n.set(`envSpecular`,e),_n.set(`envDiffuse`,e)}var hl=1/300,gl=new d(0,0,1),_l=new c,vl=new d,yl=class{constructor({blackbody:e}){ml(),this.group=new vr,this.group.name=`ship`,this.group.scale.setScalar(hl),this.position=this.group.position,this.quaternion=this.group.quaternion,this.velocity=new d,this.throttle=0,this.time=0;let t=this.geometry=kc();this.cockpitEye=t.cockpitEye;let n=this.materials={hull:rl(),tiles:il(),carbon:al(),radiators:ol(),glass:sl(),metal:cl(),nozzle:ll(),port:ul(`port light`,new Bt().setRGB(0,0,0)),starboard:ul(`starboard light`,new Bt().setRGB(0,0,0)),strobe:ul(`strobe`,new Bt().setRGB(0,0,0))};this.parts={};let r=(e,t,n)=>{let r=new Br(t,n);return r.castShadow=e!==`lights`,r.name=`ship `+e,this.group.add(r),this.parts[e]=r,r};r(`hull`,t.hull,n.hull),r(`glass`,t.glass,n.glass),r(`tiles`,t.tiles,n.tiles),r(`carbon`,t.carbon,n.carbon),r(`radiators`,t.radiators,n.radiators),r(`metal`,t.metal,n.metal),r(`nozzle`,t.nozzle,n.nozzle);let i=t.cockpit;this.cockpitQuads=i.quads;let a=this.cockpitMaterials={frame:Bo(),wall:Vo(),dash:zo(),mars:Uo(),lamps:Go(),glass:Jo()};for(let e of[`wall`,`frame`,`dash`,`mars`,`lamps`,`glass`]){let t=this.addInterior(`cockpit_`+e,new Br(i[e],a[e]));e===`glass`&&t.layers.set(so.TRANSPARENT)}r(`lights`,t.lights.port,n.port),r(`lights2`,t.lights.starboard,n.starboard).castShadow=!1,r(`lights3`,t.lights.strobe,n.strobe).castShadow=!1,this.plumeLayers=[{mat:fl(`exhaust outer`,{ef:4.5,sharp:1.6}),width:1.1,lenF:.55,seed:0,power:.022},{mat:fl(`exhaust mid`,{ef:6,sharp:1.3}),width:.7,lenF:.8,seed:3.1,power:.05},{mat:fl(`exhaust core`,{ef:7.4,sharp:1,diamonds:1.2}),width:.36,lenF:1,seed:7.7,power:.14}],this.throatMat=pl(),this.plumes=[],this.throats=[];for(let e of As){let n=new Br(t.throat,this.throatMat);n.position.set(e.x,e.y,js),n.scale.setScalar(e.throatR),n.layers.set(so.TRANSPARENT),n.frustumCulled=!1,this.group.add(n),this.throats.push(n);for(let n of this.plumeLayers){let r=new Br(t.exhaust,n.mat);r.position.set(e.x,e.y,Ds-.1),r.layers.set(so.TRANSPARENT),r.frustumCulled=!1,r.visible=!1,r.userData.layer=n,r.userData.k=Ms(e),this.group.add(r),this.plumes.push(r)}}this.puffMat=dl(`rcs puff`,e,{falloff:1.2,sharp:1,power:7,temp:1e4}),this.puffs=Oc.map(e=>{let n=new Br(t.plume,this.puffMat);return n.position.copy(e.pos),n.quaternion.setFromUnitVectors(gl,e.dir),n.layers.set(so.TRANSPARENT),n.frustumCulled=!1,n.visible=!1,this.group.add(n),{mesh:n,level:0,thruster:e}}),this.view=`external`,this.group.quaternion.set(0,0,0,1)}addInterior(e,t){return t.name=`ship `+e,t.userData.interior=!0,t.castShadow=!1,t.frustumCulled=!1,t.visible=this.view===`cockpit`,this.group.add(t),this.parts[e]=t,t}setView(e){this.view=e;let t=e===`cockpit`;for(let e in this.parts)this.parts[e].visible=t===!!this.parts[e].userData.interior;for(let e of this.plumes)e.userData.hidden=t;for(let e of this.throats)e.userData.hidden=t;for(let e of this.puffs)e.mesh.userData.hidden=t}lookAt(e){_l.setFromRotationMatrix(new b().lookAt(this.position,e,vl.set(0,1,0))),this.quaternion.copy(_l)}update(e,{throttle:t=this.throttle,rcs:n=null}={}){this.time+=e,this.throttle=Math.min(1,Math.max(0,t));let r=this.throttle,i=this.time,a=1+.08*Math.sin(i*61)+.06*Math.sin(i*97+1.3)+.05*Math.sin(i*143+.4),o=(2.2+33.8*r**1.1)*(.97+.03*Math.sin(i*37)),s=.12+.88*r**.8;for(let e=0;e<this.plumes.length;e++){let t=this.plumes[e],n=t.userData.layer;t.visible=!t.userData.hidden;let i=n.width*t.userData.k*(.8+.2*r);t.scale.set(i,i,o*n.lenF);let c=n.mat.uniforms;c.power.value=n.power*s,c.len.value=t.scale.z,c.seed.value=n.seed+(e&1)*1.7,c.flick.value=a}this.throatMat.uniforms.power.value=.9+.7*r;for(let e of this.throats)e.visible=!e.userData.hidden;this.materials.nozzle.uniforms.heat.value+=(r-this.materials.nozzle.uniforms.heat.value)*Math.min(1,e*1.5);for(let t of this.puffs){let r=0;if(n){let e=t.thruster.torque,i=(e.x*n.x+e.y*n.y+e.z*n.z)/(e.length()+1e-6);r=i>.35?Math.min(1,i):0}t.level=Math.max(r,t.level-e*7);let i=t.level;t.mesh.visible=i>.04&&!t.mesh.userData.hidden,t.mesh.scale.set(.07+.06*i,.07+.06*i,.25+.9*i),this.puffMat.uniforms.len.value=.5,this.puffMat.uniforms.flick.value=.7+.5*i}let c=i%1.4<.22?1:.05,l=(i+.7)%1.4<.22?1:.05,u=i%2,d=+(u<.07||u>.27&&u<.34);this.materials.port.emissive.setRGB(14*c,.2*c,.07*c),this.materials.starboard.emissive.setRGB(.1*l,11*l,1.4*l),this.materials.strobe.emissive.setRGB(60*d+.05,60*d+.05,60*d+.06)}},bl=new b,xl=[];for(let e=0;e<8;e++)xl.push(new d);var Sl=new d,Cl=new d(0,1,0),wl=new b,Tl=new d,El=new jt,Dl=class{constructor({size:e=2048,splits:t=[10,60,400],lightMargin:n=200,normalBias:r=[.015,.06,.3],bias:i=2e-5,pcssCascades:a=1}={}){this.size=e,this.splits=t,this.count=t.length,this.lightMargin=n,this.normalBias=r,this.periods=t.map((e,t)=>t===0?1:t===1?2:4),this.texture=new R({label:`sunShadowMap`,width:e,height:e,depth:this.count,dimension:`2d-array`,format:`depth32float`,usage:[`sample`,`render`]}),wn(this.texture),this.cascades=t.map((e,t)=>({camera:{matrixWorld:new b,matrixWorldInverse:new b,projectionMatrix:new b,near:0,far:1,reversedDepth:!1,updateMatrixWorld(){},isCamera:!0,isShadowCamera:!0},block:Hn(`shadowView`+t),viewProj:new b,radius:0,dirty:!0})),this.enabled=!0,this.layerMask=0xffffffff,this.frame=0,this.lastSun=new d(0,-2,0);let o=Sn.fields;o.count.value=this.count,o.mapSize.value=e,o.bias.value=i,o.pcssCascades.value=a,o.enabled.value=1}_margin(e){let t=this.splits[this.count-1],n=e/t;return Math.max(.25*n*n,.25*n)*t}_fit(e,t,n){let r=this.cascades[e],i=e===0?0:this.splits[e-1],a=this.splits[e],o=this._margin(i),s=this._margin(a),c=Math.max(t.near,i-o*.5),l=e===this.count-1?a:a+s*.5;Sn.fields.blend.value[e]=new jt(i,a,o,s);let u=Math.tan(t.fov*Math.PI/360),f=u*t.aspect,p=0;for(let e of[c,l])for(let n of[-1,1])for(let r of[-1,1])xl[p++].set(n*f*e,r*u*e,-e).applyMatrix4(t.matrixWorld);let m=Math.min(l,(c+l)/2*(1+f*f+u*u));Sl.set(0,0,-m).applyMatrix4(t.matrixWorld);let h=0;for(let e of xl)h=Math.max(h,e.distanceTo(Sl));h=Math.ceil(h*16)/16,r.radius=h;let g=r.camera,_=n,v=Math.abs(_.y)>.99?Tl.set(1,0,0):Cl;g.matrixWorld.lookAt(_,new d(0,0,0),v),wl.copy(g.matrixWorld).invert();let y=2*h/this.size,b=El.set(Sl.x,Sl.y,Sl.z,1).applyMatrix4(wl);b.x=Math.round(b.x/y)*y,b.y=Math.round(b.y/y)*y;let x=h+this.lightMargin,S=new d(b.x,b.y,b.z+x).applyMatrix4(g.matrixWorld);g.matrixWorld.setPosition(S),g.matrixWorldInverse.copy(g.matrixWorld).invert();let C=.1,w=x+h;g.near=C,g.far=w,Ol(g.projectionMatrix,-h,h,h,-h,C,w),r.viewProj.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);let T=Sn.fields;r.fitted=!0,T.cascades.value[e]=new jt(l,y,this.normalBias[e]??.05,w-C)}update(e,t){if(this.frame++,Sn.fields.enabled.value=this.enabled&&t.y>-.05?1:0,!this.enabled)return[];e.updateMatrixWorld();let n=this.lastSun.angleTo(t)>1e-4;this.lastSun.copy(t);let r=[];for(let i=0;i<this.count;i++)(n||this.cascades[i].dirty||(this.frame+i)%this.periods[i]===0)&&(this._fit(i,e,t),this.cascades[i].dirty=!1,r.push(i));let i=qn();for(let e=0;e<this.count;e++){let t=this.cascades[e];t.fitted&&(Sn.fields.matrices.value[e]=t.viewProj.clone().multiply(bl.makeTranslation(i.x,i.y,i.z)))}return r}render(e,t,n){for(let r of n){let n=this.cascades[r];Jn(n.camera,this.size,this.size,{block:n.block}),t.render(e,{label:`shadow cascade `+r,kind:`depth`,camera:n.camera,frameBlock:n.block,depthView:this.texture.view({dimension:`2d`,baseArrayLayer:r,arrayLayerCount:1}),depthFormat:`depth32float`,clearDepth:1,depthCompare:`less-equal`,layerMask:this.layerMask,depthBias:2,depthBiasSlopeScale:1.5})}}};function Ol(e,t,n,r,i,a,o){let s=1/(n-t),c=1/(r-i),l=1/(o-a);return e.set(2*s,0,0,-(n+t)*s,0,2*c,0,-(r+i)*c,0,0,-l,-a*l,0,0,0,1),e}var kl=[`rgba16float`,`rgba16float`,`rgba8unorm`],Al=4400,jl=5500,Ml=60;function Nl(e,t={}){let n=e.lengthSq(),r=Math.min(Al/Math.max(n,4),Ml),i=new d().copy(e).negate().normalize();i.y*=.75,i.normalize();let a=yi(jl);return Un.sunDir.value.copy(i),Un.sunColor.value.setRGB(a[0]*r,a[1]*r,a[2]*r),Un.skyIrradiance.value.setRGB(.0017,.002,.0026),Un.horizonColor.value.setRGB(7e-4,8e-4,.001),Un.night.value=0,Un.envIntensity.value=1,t.intensity=r,t.distance=Math.sqrt(n),t}var Pl=class{constructor({engine:e,ship:t,color:n,velocity:r,depth:i}){this.mr=e.meshRenderer,this.ship=t,this.color=n,this.velocity=r,this.depth=i,this.scene=new Ke,this.scene.add(t.group),this.mask=new R({label:`ship mask`,format:`rgba8unorm`,usage:[`sample`,`render`]}),this.shadows=new Dl({size:2048,splits:[.3,1.2,6],lightMargin:.15,normalBias:[22e-5,.001,.005],bias:2e-5}),this.shadows.layerMask=1<<so.OPAQUE,this.enabled=!0}render(e,t,n){if(!this.enabled)return;let{mr:r,scene:i}=this;this.mask.resize(t,n),this.scene.updateMatrixWorld();let a=this.shadows.update(e,Un.sunDir.value);Sn.fields.enabled.value=1,this.shadows.render(i,r,a);let o={camera:e,kind:`main`,colorViews:[this.color.view(),this.velocity.view(),this.mask.view()],colorFormats:kl,depthView:this.depth.view({dimension:`2d`,mipLevelCount:1}),depthFormat:`depth32float`,clearColors:[null,null,null],clearDepth:null};r.render(i,{...o,label:`ship opaque`,layerMask:1<<so.OPAQUE}),r.render(i,{...o,label:`ship plumes`,late:!0,layerMask:1<<so.TRANSPARENT})}},Fl=new b,Il=new d,Ll=new d,Rl=new d,zl=new d,Bl=new d,Vl=.12,Hl=new d(0,.03,.085),Ul=.075,Wl=.021,Gl=class{constructor(e,t){this.camera=e,this.ship=t,this.mode=`chase`,this.rel=new d,this.relVel=new d,this.quat=new c,this.snapNext=!0,this.cockpit=null}setMode(e){this.mode=e,this.snapNext=!0;let t=this.camera;e===`cockpit`?(t.fov=80,t.near=Vl*hl):(t.fov=62,t.near=.002),t.far=5e3,t.updateProjectionMatrix(),this.ship.setView(e===`cockpit`?`cockpit`:`external`),this.cockpit&&this.cockpit.setActive(e===`cockpit`)}update(e){let t=this.ship,n=this.camera;if(this.mode===`cockpit`){let e=po(n.aspect).fov,r=(this.cockpit?this.cockpit.nearM:Vl)*hl;(Math.abs(n.fov-e)>.001||n.near!==r)&&(n.fov=e,n.near=r,n.updateProjectionMatrix());let i=this.cockpit;Bl.copy(i?i.eye:t.cockpitEye),n.quaternion.copy(t.quaternion),i&&n.quaternion.multiply(i.headQuat),n.position.copy(Bl).multiplyScalar(hl).applyQuaternion(t.quaternion).add(t.position);return}this.snapNext&&this.quat.copy(t.quaternion),this.quat.slerp(t.quaternion,1-Math.exp(-e*4));let r=n.aspect<1?Math.min(1.9,(1/n.aspect)**.75):1;zl.copy(Hl).multiplyScalar(r).applyQuaternion(this.quat),this.snapNext&&=(this.rel.copy(zl),this.relVel.set(0,0,0),!1);let i=2*Math.sqrt(70),a=Math.max(1,Math.ceil(e/.004)),o=e/a;for(let e=0;e<a;e++)this.relVel.addScaledVector(Rl.copy(zl).sub(this.rel).multiplyScalar(70).addScaledVector(this.relVel,-i),o),this.rel.addScaledVector(this.relVel,o);n.position.copy(t.position).add(this.rel),Rl.set(0,0,-1).applyQuaternion(this.quat),Il.set(0,1,0).applyQuaternion(this.quat),Ll.copy(t.position).addScaledVector(Rl,Ul).addScaledVector(Il,Wl),Fl.lookAt(n.position,Ll,Il),n.quaternion.setFromRotationMatrix(Fl)}},Kl=new d(1,0,0),ql=new d(0,1,0),Jl=new d(0,0,1),Yl=new c,Xl=new c,Zl=new c,Ql=new d,$l=.5,eu=1.4,tu=.0022,nu=1.1,ru=.6*eu,iu=25,au=class{constructor(e,t){this.ship=e,this.input=t,this.omega=new d,this.rcs=new d,this.forced=null,this.mouseSteer=!0,this._tgt=new d,this._lookX=0,this._lookY=0}update(e,t){let n=this.ship,r=this.input,i=0,a=0,o=1,s=this._tgt.set(0,0,0);if(t){let t=r.consumeLook();this.mouseSteer||(t.x=0,t.y=0,this._lookX=this._lookY=0),i=+!!r.down(`KeyW`)-!!r.down(`KeyS`),a=+!!r.down(`KeyD`)-!!r.down(`KeyA`),o=r.down(`ShiftLeft`)||r.down(`ShiftRight`)?2:1;let n=1-Math.exp(-e*iu);this._lookX+=t.x*tu,this._lookY+=t.y*tu;let c=this._lookX*n,l=this._lookY*n;this._lookX-=c,this._lookY-=l,s.set(-l/e,-c/e,-a*nu),s.x=M.clamp(s.x,-1.4,eu),s.y=M.clamp(s.y,-1.4,eu),s.x=M.clamp(s.x+(+!!r.down(`ArrowUp`)-!!r.down(`ArrowDown`))*ru,-1.4,eu),s.y=M.clamp(s.y+(+!!r.down(`ArrowLeft`)-!!r.down(`ArrowRight`))*ru,-1.4,eu)}this.forced&&(i=this.forced.throttle);let c=1-Math.exp(-e*8);this.rcs.copy(s).sub(this.omega).multiplyScalar(1/eu),this.rcs.x=M.clamp(this.rcs.x,-1,1),this.rcs.y=M.clamp(this.rcs.y,-1,1),this.rcs.z=M.clamp(this.rcs.z,-1,1),this.forced&&this.forced.rcs&&this.rcs.set(...this.forced.rcs),this.omega.lerp(s,c),Yl.setFromAxisAngle(Kl,this.omega.x*e),Xl.setFromAxisAngle(ql,this.omega.y*e),Zl.setFromAxisAngle(Jl,this.omega.z*e),n.quaternion.multiply(Xl).multiply(Yl).multiply(Zl).normalize(),Ql.set(0,0,-1).applyQuaternion(n.quaternion),n.velocity.addScaledVector(Ql,(this.forced?0:i)*$l*o*e),n.position.addScaledVector(n.velocity,e);let l=this.forced?this.forced.throttle:Math.max(i,0)*(o>1?1:.55);n.update(e,{throttle:n.throttle+(l-n.throttle)*(1-Math.exp(-e*5)),rcs:this.rcs})}},ou=Math.PI*2;function su(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function cu(e,t){let n=(e^Math.imul(t+1,0x9e3779b1))>>>0;return n=Math.imul(n^n>>>16,0x85ebca6b)>>>0,n=Math.imul(n^n>>>13,0xc2b2ae35)>>>0,n=(n^n>>>16)>>>0,n/4294967296}function lu(e,t,n){return Math.min(n,Math.max(t,e))}var uu=[`terran`,`water`,`desert`,`haze`,`iceGiant`,`city`,`crystal`,`eyeball`,`barren`,`lava`,`ice`,`gas`],du={lava:[`forge`,`hell`,`fire`,`burn`,`exploit`,`pentest`,`penetration`,`attack`,`offensive`,`red team`,`malware`,`rust`],city:[`hud`,`ui`,`dashboard`,`web`,`browser`,`network`,`server`,`infra`,`docker`,`unraid`,`store`,`status`,`frontend`],haze:[`private`,`privacy`,`secret`,`ghost`,`stealth`,`encrypt`,`vpn`,`anonymous`],desert:[`gold`,`mineral`,`prospect`,`mining`,`terrain`,`map`,`geo`,`horizon`,`claim`],gas:[`exchange`,`market`,`trade`,`commodit`,`finance`,`stock`,`llm`,`model`,`orchestrat`,`vllm`],crystal:[`data`,`science`,`elastic`,`search`,`index`,`knowledge`,`semantic`,`vector`,`embed`,`router`],iceGiant:[`stream`,`pipeline`,`audio`,`voice`,`tts`,`sound`,`speech`,`flow`],ice:[`cert`,`archive`,`docs`,`documentation`,`backup`,`cold`],eyeball:[`prometheus`,`archon`,`os`,`kernel`,`agent`],barren:[`robot`,`actuator`,`hardware`,`3d`,`print`,`drive`,`motor`,`cad`,`qdd`],water:[`bot`,`book`,`chat`,`gpt`,`assistant`,`voice-bot`],terran:[`portfolio`,`homepage`,`github.io`,`home`,`site`]},fu={Rust:[`lava`],C:[`lava`],"C++":[`lava`],Go:[`lava`],Python:[`water`,`crystal`],JavaScript:[`city`,`gas`],TypeScript:[`city`,`gas`],HTML:[`terran`,`city`],CSS:[`city`],PHP:[`city`],Shell:[`barren`],"Jupyter Notebook":[`crystal`]},pu=.6,mu={name:3,topics:2,description:1};function hu(e){return String(e||``).replace(/([a-z0-9])([A-Z])/g,`$1 $2`).replace(/([A-Z]+)([A-Z][a-z])/g,`$1 $2`).toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean)}function gu(e,t,n,r){return/[ .-]/.test(e)?n.includes(e):e.length<=3?r.includes(e):t===`name`?n.includes(e):r.some(t=>t.startsWith(e))}function _u(e){let t={name:String(e.name||``),topics:(e.topics||[]).join(` `),description:String(e.description||``)},n={};for(let e of uu)n[e]=0;for(let e of Object.keys(t)){let r=t[e].toLowerCase(),i=[...new Set([...hu(t[e]),...r.split(/[^a-z0-9+]+/).filter(Boolean)])];for(let t of uu)for(let a of du[t])gu(a,e,r,i)&&(n[t]+=mu[e])}for(let t of fu[e.language||e.lang]||[])n[t]+=pu;return e.archived&&(n.ice+=mu.topics),n}function vu(e){return su(e.full||e.name||``)}function yu(e,t){let n=Math.abs(e-t)%1;return Math.min(n,1-n)}function bu(...e){let t=0,n={};return e.map((e,r)=>{let i=e.length,a=Math.max(1,Math.ceil(i/uu.length)),o={};for(let e of uu)o[e]=0;let s=e.map(_u),c=e.map(e=>cu(vu(e),11)),l=e=>o[e]<a&&!(e===`terran`&&t>=1),u=Array.from({length:i},()=>null),d=[];e.forEach((e,t)=>{for(let e of uu)s[t][e]>0&&d.push({i:t,a:e,v:s[t][e]+.001*c[t]})}),d.sort((e,t)=>t.v-e.v);for(let e of d)u[e.i]===null&&l(e.a)&&(u[e.i]=e.a,o[e.a]++,e.a===`terran`&&t++);e.forEach((e,n)=>{if(u[n]!==null)return;let r=null,i=1/0;uu.forEach((t,a)=>{if(!l(t))return;let c=o[t]*10-s[n][t]+cu(vu(e),20+a);c<i&&(i=c,r=t)}),u[n]=r||uu[0],o[u[n]]++,u[n]===`terran`&&t++});let f=u.map((e,t)=>(.12+.37*r+t*.6180339887)%1),p={};return u.forEach((e,t)=>{let n=p[e]||(p[e]=[]),r=f[t];if(n.length){let e=r,t=Math.min(...n.map(e=>yu(r,e)));for(let i of[.5,.25,.75]){let a=(r+i)%1,o=Math.min(...n.map(e=>yu(a,e)));t<.3&&o>t&&(t=o,e=a)}r=e}n.push(r),f[t]=r}),u.map((e,t)=>({surface:e,hue:f[t],variant:n[e]=(n[e]??-1)+1}))})}function xu(e){let t=_u(e),n=`barren`,r=0;for(let e of uu)t[e]>r&&(r=t[e],n=e);return n}var Su={gas:!0,iceGiant:!0};function Cu(e,t,n){if(!Su[t])return null;let r=e.stars||e.sg||0,i=e.forks||0;if(!(r>=1||i>=1||cu(n,8)<1/3))return null;let a=Math.floor(cu(n,9)*16),o=Math.floor(cu(n,10)*16);return{inner:1.4+.4*a/15,outer:2+.6*o/15,flags:1|a<<1|o<<5}}function wu(e,t,n,r,i){let a=vu(e),o=n===`fork`,s=r||15,c=s>1?lu(t/(s-1),0,1):0,l=e.stars||0,u=e.size||0,d=.45+.25*Math.log10(1+l)+.15*Math.min(1,Math.log10(1+u)/5),f;f=o?.25+.2*lu((d-.45)/1.15,0,1):lu(d,.45,1.6);let p=(cu(a,1)*2-1)*1.2,m=o?54+26*c+p:14+32*c+p,h;if(o)h=(cu(a,2)*2-1)*.6;else if(h=(cu(a,2)*2-1)*.35,m<26){let e=Math.max(.18,m<22?Math.asin(Math.min(1,3.2/m)):0);Math.abs(h)<e&&(h=(h<0?-1:1)*e)}let g=i?i.surface:xu(e),_=Cu(e,g,a);return{seed:a,surface:g,archetype:g,radius:f,ring:!!_,ringInner:_?_.inner:0,ringOuter:_?_.outer:0,flags:(_?_.flags:0)|(i?i.variant:0)<<9,reach:f*(_?_.outer:1),orbitRadius:m,orbitPhase:cu(a,3)*ou,orbitTilt:h,hue:i?i.hue:cu(a,4),variant:i?i.variant:0}}function Tu(e,t,n){let r=su(String(e));return{seed:r,radius:n*(.12+.1*cu(r,5)),orbitRadius:n*(2.2+.7*t),phase:cu(r,6)*ou}}var Eu=`~opening`,Du=Math.PI/180;function Ou(e,t){let n=e*Du,r=t*Du;return[Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)]}function ku(e,t){let n=Math.round((e-1.4)/.4*15),r=Math.round((t-2)/.6*15);return{inner:1.4+.4*n/15,outer:2+.6*r/15,flags:1|n<<1|r<<5}}var Au={hole:[40,14],giant:[-22,-8,130],wormhole:[13,-2,300],look:[-2,0]};function ju(){let e=Au,t=(e,t,n)=>[e,t,-n],n=t(...Ou(...e.hole).map(e=>-1500*e)),r=(e,r,i)=>{let a=t(...Ou(e,r).map(e=>i*e));return[n[0]+a[0],n[1]+a[1],n[2]+a[2]]},i=n,a=ku(1.5,2.35),o={name:`Ringed giant`,seed:su(`opening/giant`),surface:`gas`,radius:50,position:r(...e.giant),flags:a.flags|512,ring:!0,ringInner:a.inner,ringOuter:a.outer,reach:50*a.outer,hue:.11};return{login:Eu,giant:o,moons:[{name:`Inner moon`,seed:su(`opening/moon-1`),radius:6,orbitRadius:160,phase:2.5},{name:`Outer moon`,seed:su(`opening/moon-2`),radius:4,orbitRadius:200,phase:.3}],wormhole:{name:`Wormhole`,seed:su(`opening/wormhole`),radius:28,position:r(...e.wormhole),hue:.08,flags:8192},camera:i,look:r(...e.look,200),lightRef:Math.hypot(...o.position)}}var Mu={barren:H.ROCKY,gas:H.GAS,ice:H.ICE,terran:H.OCEAN,lava:H.LAVA,water:H.WATER,desert:H.DESERT,haze:H.HAZE,iceGiant:H.ICEGIANT,city:H.CITY,crystal:H.CRYSTAL,eyeball:H.EYEBALL},Nu=`Ramnet-Lab`,Pu=.94,Fu=7,Iu=8,Lu=24,Ru=3,zu=[90,110],Bu=.5,Vu=.3,Hu=2200,Uu=2.399963229728653,Wu=16,Gu=Math.PI*2,Ku=e=>e-Math.floor(e),qu=class{constructor({trace:e,starfield:t,home:n,galaxy:r}){this.trace=e,this.starfield=t,this.home=n,this.galaxy=r,this.bodies=[],this.focused=-1,this.login=Nu,this.timeM=0,this._bodyData=new Float32Array(512),this._bins=new Uint32Array(64),this._lightPos=new Float32Array(64),this._lightCol=new Float32Array(64),this._lights=[],this._homeSeed=t.seed,this.prologue=null,this._lightBoost=1,this._build(Nu)}setSystem(e){return this._build(e)?(this.starfield.setSeed(this.skySeed(e)),!0):!1}skySeed(e){return e===Nu?this._homeSeed:su(e)%9973+2}hasSystem(e){return e===Nu||!!this.galaxy.system(e)}_build(e){let t=e===Nu,n=this.galaxy.system(e);if(!t&&!n)return!1;this.login=e,this.focused=-1,this.bodies=[],this.prologue=null,this._lightBoost=1;let r,i;if(t)r=this.home.repos.filter(e=>e.kind===`planet`),i=this.home.repos.filter(e=>e.kind===`fork`);else{let e=new Set,t=n.planets.slice(0,Lu).map(t=>{let n=e.has(t.name)&&t.full||t.name;return e.add(n),n===t.name?t:{...t,name:n}});r=t.filter(e=>!e.fork),i=t.filter(e=>e.fork)}this.repoTotal=t?r.length+i.length:n.planets.length;let[a,o]=bu(r,i);r.forEach((e,t)=>this._addBody(`planet`,e,wu(e,t,`planet`,r.length,a[t]))),i.forEach((e,t)=>this._addBody(`fork`,e,wu(e,t,`fork`,i.length,o[t])));let s=n?[...new Set(n.wormholes)].filter(t=>t!==e).slice(0,Iu):[];return s.forEach((e,t)=>this._addWormhole(e,t,s.length,n.communities)),this._moonStart=this.bodies.length,_a(t?Pu:.3+.65*((su(e)>>>8)/16777216)),this._rebuildLights(),this._placeAll(),!0}setPrologue(){let e=ju();this.login=e.login,this.focused=-1,this.bodies=[],this.prologue=e;let t=e.giant;this.bodies.push({index:0,kind:`prologue`,name:t.name,prologue:!0,fixed:new d(...t.position),params:{seed:t.seed,hue:t.hue,flags:t.flags,orbitRadius:Math.hypot(...t.position)},radius:t.radius,reach:t.reach,surface:H.GAS,position:new d,parent:null});let n=e.wormhole;this.bodies.push({index:1,kind:`wormhole`,login:Nu,name:n.name,prologue:!0,fixed:new d(...n.position),params:{seed:n.seed,hue:n.hue,flags:n.flags,radius:n.radius,orbitRadius:Math.hypot(...n.position)},radius:n.radius,surface:H.WORMHOLE,position:new d,parent:null});for(let t of e.moons)this.bodies.push({index:this.bodies.length,kind:`moon`,branch:t.name,prologue:!0,params:{seed:t.seed,radius:t.radius,orbitRadius:t.orbitRadius,phase:t.phase},radius:t.radius,surface:H.MOON,position:new d,parent:0});return this._moonStart=this.bodies.length,_a(Pu),this.starfield.setSeed(this._homeSeed),this._rebuildLights(),this._lightBoost=(Math.hypot(...t.position)/Wu)**2,this._placeAll(),!0}get isPrologue(){return!!this.prologue}_addBody(e,t,n){this.bodies.push({index:this.bodies.length,kind:e,repo:t,params:n,radius:n.radius,surface:Mu[n.surface]??H.ROCKY,reach:n.reach,position:new d,parent:null})}_addWormhole(e,t,n,r){let i=this.galaxy.accounts.get(e),a=su(e),o=zu[0]+(zu[1]-zu[0])*(t%2?1:.2),s=Gu*t/n+.4,c=(t%2?-.3:.3)*(.6+.4*Ku(a/977)),l=(i&&i.c!=null?i.c:r&&r[e]!=null?r[e]:null)??a;this.bodies.push({index:this.bodies.length,kind:`wormhole`,login:e,account:i,params:{seed:a,radius:Ru,orbitRadius:o,orbitPhase:s,orbitTilt:c,hue:Ku(l*.61803398875)},radius:Ru,surface:H.WORMHOLE,position:new d,parent:null})}focus(e){this.bodies.length=this._moonStart,this.focused=-1;let t=this.bodies[e];t&&!this.prologue&&(t.kind===`planet`||t.kind===`fork`)&&(this.focused=e,(t.repo.branches||t.repo.moons||[]).filter(e=>e!=null).slice(0,Fu).forEach((n,r)=>{let i=Tu(n,r,t.radius);this.bodies.push({index:this.bodies.length,kind:`moon`,branch:n,params:i,radius:i.radius,surface:H.MOON,position:new d,parent:e})})),this._placeAll()}_placeAll(){this._place(this.timeM)}_place(e){let t=ha.get(`spin`);for(let n of this.bodies){let r=n.params;if(n.kind===`moon`)continue;if(n.fixed){n.position.copy(n.fixed);continue}let i=n.kind===`wormhole`?0:1/(r.orbitRadius**1.5+t),a=r.orbitPhase+i*e,o=r.orbitRadius*Math.cos(a),s=-r.orbitRadius*Math.sin(a);n.position.set(o,-Math.sin(r.orbitTilt)*s,Math.cos(r.orbitTilt)*s)}for(let t of this.bodies){if(t.kind!==`moon`)continue;let n=t.params,r=n.phase+Bu*e/n.orbitRadius**1.5;t.position.set(n.orbitRadius*Math.cos(r),.25*n.orbitRadius*Math.sin(r),-n.orbitRadius*Math.sin(r)).add(this.bodies[t.parent].position)}}_rebuildLights(){let e=V,t=1.15*e.rIsco,n=[],r=0;for(let i=0;i<16;i++){let a=t*(10/t)**((i+.5)/16),o=sa(a)*a*a;n.push({r:a,w:o,rgb:yi(ca(a)),omega:1/(a**1.5+e.spin),phi:Uu*i}),r+=o}for(let e of n)e.scale=Hu*e.w/r;this._lights=n}_updateLights(e){let t=this._lightBoost;this._lights.forEach((n,r)=>{let i=n.phi+n.omega*e,a=n.scale*t;this._lightPos.set([n.r*Math.cos(i),0,-n.r*Math.sin(i),1],r*4),this._lightCol.set([n.rgb[0]*a,n.rgb[1]*a,n.rgb[2]*a,1],r*4)}),this.trace.params.set(`lightPos`,this._lightPos),this.trace.params.set(`lightCol`,this._lightCol)}update(e,t){this.timeM=t,ha.set(`timeM`,t),this._place(t);let n=this._bodyData,r=1/0,i=0;this.bodies.forEach((e,t)=>{let a=t*8,o=e.position;n[a]=o.x,n[a+1]=o.y,n[a+2]=o.z,n[a+3]=e.radius,n[a+4]=e.surface,n[a+5]=e.params.seed&0xffffff,n[a+6]=e.params.hue??Ku(e.params.seed*1e-4),n[a+7]=e.params.flags|0;let s=o.length(),c=e.reach??e.radius;r=Math.min(r,s-c),i=Math.max(i,s+c)}),this.trace.bodyBuffer.write(n);let a=this.trace.params,o=this.bodies.length?Math.max(r-Vu,0):0,s=i+Vu;a.set(`bodyCount`,this.bodies.length),a.set(`bodyRMin`,o),a.set(`bodyRMax`,s);let c=this._bins.fill(0),l=32/Math.max(s-o,.001);this.bodies.forEach((e,t)=>{let n=e.position.length(),r=e.reach??e.radius,i=Math.max(Math.floor((n-r-Vu-o)*l),0),a=Math.min(Math.floor((n+r+Vu-o)*l),31);for(let e=i;e<=a;e++)c[e*2+(t>>5)]|=1<<(t&31)}),a.set(`binMask`,c),this._updateLights(t)}},K=Ri,Ju=V,Yu=.05,Xu=[0,4,40],Zu=1.02,Qu=1.15,$u=1.2,ed=50,td=.3,nd=4e3,rd=.2,id=1/Math.sqrt(1-rd*rd),ad=.4,od=1/Math.sqrt(1-ad*ad),sd=15,cd=250,ld=300,ud=e=>{let t=e.x??e[0],n=e.y??e[1],r=e.z??e[2],i=Math.hypot(t,n,r)||1;return[t/i,n/i,r/i]},dd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function fd(e,t=[0,1,0]){let n=ud(e).map(e=>-e),r=dd(ud(t),n);return Math.hypot(...r)<1e-6&&(r=dd([0,0,1],n)),r=ud(r),[r,ud(dd(n,r)),n]}var pd=e=>Number.isFinite(e.pt)&&Number.isFinite(e.t)&&e.P.every(Number.isFinite)&&e.p.every(Number.isFinite),md=(e,t)=>{for(let n=0;n<3;n++)e.P[n]=t.P[n],e.p[n]=t.p[n];e.pt=t.pt,e.t=t.t,e.tau=t.tau},hd=class{constructor({startWorld:e=Xu,timeRate:t=10}={}){this.timeRate=t,this.thrust=Yu,this.afterburner=20,this.startWorld=e,this.reset()}reset(e=this.startWorld){let t=Sa(0,zi(e),K);this.s=ma(t.P,K),this.s.t=t.t,this._begin()}_begin(){let e=xa(this.s.t,this.s.P,K);this.t0=e.t,this.s.tau=0,this.state=`flying`,this.crossT=0,this.lostT=0,this.stretchT=0,this.fade=1,this.dtdtau=1,this._basis=fd([0,0,-1]),this._frozen=null,this._fc=null,this._fcJob=null,this.forward=[0,0,-1],this.up=[0,1,0],this._outputs()}respawn(){this.reset()}setPose({world:e,beta:t=0,dir:n=[0,0,-1],observer:r=`zamo`}){let i=zi(e),a=Na(i,r===`static`?[1,0,0,0]:ka(i,Ju),[[1,0,0],[0,1,0],[0,0,1]],Ju),o=ud(n),s=1/Math.sqrt(1-t*t),c=[a.e1,a.e2,a.e3],l=[0,1,2,3].map(e=>s*(a.e0[e]+t*(o[0]*c[0][e]+o[1]*c[1][e]+o[2]*c[2][e]))),u=Sa(0,i,K),d=wa(Ta(Ca(u.P,K)),l);this.s=Oa(u.P,d,K),this.s.t=u.t,this._begin(),this.forward=o,this._outputs()}advanceProper(e,t=null,{force:n=!1}={}){let r=this.s,i=0,a=null,o=20;if(t&&(this.state===`flying`||n)&&t.throttle){let e=Math.max(-1,Math.min(1,t.throttle));i=this.thrust*Math.abs(e)*(t.afterburner?this._afterburnerGain(r.P):1),a=ud(t.forward).map(t=>t*Math.sign(e)),o=t.afterburner?od:id}let s=this._good||={P:[0,0,0],p:[0,0,0],pt:0,t:0,tau:0};md(s,r);let c=e,l=0;for(;c>1e-12&&l++<nd;){let e=Ji(r.P,K);if(e<td||!Number.isFinite(e))break;let t=Math.min(c,Math.min(.1,Math.max(.004,.1*ra(r.P,1,K))));if(this._substep(r,t,i,a,o),!pd(r)){md(r,s);break}md(s,r),c-=t}return this}_afterburnerGain(e){let t=Ji(e,K),n=t>6?Math.min(1,(t-6)/6):0;return this.afterburner+(2-this.afterburner)*n*n*(3-2*n)}_substep(e,t,n,r,i=20){pa(e,null,t,K),n>0&&this._kick(e,n*t,r,i)}_kick(e,t,n,r=20){let i=Ca(e.P,K),a=xa(0,e.P,K),o=Da(e.P,e.p,e.pt,K),s=wa(i,o),c=Qi(a.P,Ju),l=zi(n),u=[0,l[0],l[1],l[2]],d=Ea(c,s,u),f=u.map((e,t)=>e+d*s[t]),p=Math.sqrt(Ea(c,f,f));if(!(p>1e-9))return;let m=wa(Ta(i),f.map(e=>e/p)),h=Oa(e.P,o.map((e,n)=>e+t*m[n]),K),g=Aa(e.P,h.p,h.pt,K);Number.isFinite(g)&&(g>r&&g>Aa(e.P,e.p,e.pt,K)||(e.p=h.p,e.pt=h.pt))}escapeForecast(e=1/0){let t=Ji(this.s.P,K);if(this.state!==`flying`)return`none`;if(t>=sd)return this._fcJob=null,`free`;let n=()=>typeof performance<`u`?performance.now():Date.now(),r=n();if(!this._fcJob&&(!this._fc||r-this._fcAt>=cd)){let e={P:[...this.s.P],p:[...this.s.p],pt:this.s.pt,t:this.s.t,tau:0};this._fcJob={start:e,c:null,ab:!1,tau:0,r:t,r0:t,rGoal:Math.max(1.5*t,t+10),rFail:Zu*this.rHorizon,out:this.positionOut?ud(this.positionOut):[0,0,1]}}let i=this._fcJob;if(!i)return this._fc;let a=0;for(;;){i.c||(i.c={...i.start,P:[...i.start.P],p:[...i.start.p]},i.tau=0,i.r=i.r0);let t=null;if(i.tau>=ld)t=i.r>i.r0;else{let e=Math.min(.25,Math.max(.01,.12*ra(i.c.P,1,K)));this._substep(i.c,e,this.thrust*(i.ab?this._afterburnerGain(i.c.P):1),i.out,i.ab?od:id),i.tau+=e;let n=pd(i.c)?Ji(i.c.P,K):NaN;n>=i.rFail?n>i.rGoal&&n>i.r&&(t=!0):t=!1,i.r=n}if(t!==null){if(t||i.ab)return this._fc=t?i.ab?`afterburner`:`free`:`none`,this._fcAt=n(),this._fcJob=null,this._fc;i.ab=!0,i.c=null}if(!(++a&31)&&n()-r>=e)return this._fc}}update(e,t={}){e=Math.min(Math.max(e,0),.1),t.forward&&(this.forward=ud(t.forward),t.up&&(this.up=ud(t.up))),this.advanceProper(e*this.timeRate,t.forward?{forward:this.forward,throttle:t.throttle||0,afterburner:!!t.afterburner}:null);let n=Ji(this.s.P,K);return this.state===`flying`&&n<=Zu*this.rHorizon?(this.state=`crossing`,this.crossT=0):this.state===`crossing`?(this.crossT+=e,n<this.rHorizon?(this.state=`stretching`,this.stretchT=0):this.crossT>=$u&&(this.state=`lost`)):this.state===`stretching`?(this.crossT+=e,this.stretchT+=e,this.stretchT>=8&&(this.state=`lost`)):this.state===`lost`&&(this.lostT+=e),this._outputs(),this}get rHorizon(){return Ju.rHorizon}tetradAt(e){let t=this._frozen;if(!t)return this.cameraTetrad;let n=e?zi(e):t.Pout;return this.state===`flying`?La(n,t.uout,this._basis,Ju):this._collapse(Na(n,t.uout,this._basis,Ju))}_collapse(e){let t=Math.min(1,this.crossT/$u),n=.995*t*t;return Ia(e,this._basis[2].map(e=>e*n))}_outputs(){let e=this.s,t=K.spin,n=Ji(e.P,K),r=Ju.rHorizon;this.radiusM=n,this.rPhoton=2*(1+Math.cos(2/3*Math.acos(-t))),this.rIsco=Ju.rIsco,this.tau=e.tau,this.shipClock=e.tau/this.timeRate,this.warn=n<Qu*r?`horizon`:n<this.rPhoton?`photon`:`none`;let i=Aa(e.P,e.p,e.pt,K);this.speedC=Number.isFinite(i)&&i>1?Math.sqrt(1-1/(i*i)):0;let a=da(e.P,e.p,e.pt,K);if(n>Zu*r&&this.state===`flying`){let r=xa(e.t,e.P,K),i=Da(e.P,e.p,e.pt,K),o=wa(Ca(e.P,K),i);this._basis=fd(this.forward,this.up),this._frozen={Pout:r.P,uout:o},this.tOut=r.t-this.t0,this.positionOut=Bi(r.P),this.cameraTetrad=Na(r.P,o,this._basis,Ju);let s=1e-5,c=i,l=(Ji([e.P[0]+s*c[1],e.P[1]+s*c[2],e.P[2]+s*c[3]],K)-Ji([e.P[0]-s*c[1],e.P[1]-s*c[2],e.P[2]-s*c[3]],K))/(2*s),u=n*n-2*n+t*t,d=a-4*n/u*l;this.dtdtau=Number.isFinite(d)?Math.min(ed,Math.max(0,d)):ed,this.fade=1}else this.dtdtau=ed,this.state===`flying`&&(this.dtdtau=Math.min(ed,Math.max(0,a))),this.fade=this.state===`lost`?0:this.state===`stretching`?Wc(this.stretchT):1,this._frozen&&(this.cameraTetrad=this.state===`flying`?this.cameraTetrad:this._collapse(Na(this._frozen.Pout,this._frozen.uout,this._basis,Ju)));this.outsideClock=(this.tOut??0)/this.timeRate;let o=this.state===`stretching`?`stretching`:this.state===`lost`?`gone`:`outside`;this.tide=Gc(o,o===`gone`?8:this.stretchT,n,r)}};function gd(e){return typeof document<`u`?new URL(`music/`+e,document.baseURI).href:`./music/`+e}var _d={immersed:{label:`Immersed`,url:gd(`immersed.mp3`),kind:`file`},mirage:{label:`Mirage`,url:gd(`mirage.mp3`),kind:`file`},eternal_hope:{label:`Eternal Hope`,url:gd(`eternal_hope.mp3`),kind:`file`},sc_main:{label:`Lo-fi main theme`,url:`https://soundcloud.com/chillastronaut/interstellar-main-theme-lofi-version`,kind:`soundcloud`},sc_alt1:{label:`Lo-fi Interstellar`,url:`https://soundcloud.com/keirmcglashen/lofi-interstellar`,kind:`soundcloud`},sc_alt2:{label:`Stay`,url:`https://soundcloud.com/joonglemusic/interstellarstay`,kind:`soundcloud`}};for(let[e,t]of[[`main`,`immersed`],[`alt1`,`sc_alt1`],[`alt2`,`sc_alt2`]])Object.defineProperty(_d,e,{value:_d[t],enumerable:!1});var vd=Object.values(_d).filter(e=>e.kind===`file`);function yd(e){if(e&&typeof e==`object`&&e.url)return e;let t=String(e);return Object.values(_d).find(e=>e.url===t)||{label:t,url:t,kind:/^https?:\/\/(w\.)?soundcloud\.com\//.test(t)?`soundcloud`:`file`}}var bd=`https://w.soundcloud.com/player/api.js`,xd=.01,Sd=.9,Cd=.45,wd=.4,Td=.3,Ed=.35;function Dd(e,t,n,r){let i=Math.floor(e.sampleRate*t),a=e.createBuffer(1,i,e.sampleRate),o=a.getChannelData(0),s=0,c=0,l=0,u=0;for(let e=0;e<i;e++){let t=Math.random()*2-1;r?(c=.99765*c+t*.099046,l=.963*l+t*.2965164,u=.57*u+t*1.0526913,o[e]=(c+l+u+t*.1848)*.25):n?(s=(s+.02*t)/1.02,o[e]=s*3.5):o[e]=t}return a}function Od(e,t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0),a=0;for(;a<n;){a+=Math.floor(e.sampleRate*(.02+Math.random()*.14));let t=Math.floor(e.sampleRate*(.002+Math.random()*.007)),r=.3+Math.random()*.7;for(let e=0;e<t&&a+e<n;e++)i[a+e]=(Math.random()*2-1)*r*Math.exp(-5*e/t);a+=t}return r}function kd(e){return`https://w.soundcloud.com/player/?url=`+encodeURIComponent(e)+`&auto_play=false&buying=false&sharing=false&download=false&show_artwork=false&show_comments=false&show_playcount=false&show_user=false&visual=false`}var Ad=null;function jd(){return typeof window<`u`&&window.SC&&window.SC.Widget?Promise.resolve():Ad||(Ad=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=bd,n.async=!0,n.onload=()=>window.SC&&window.SC.Widget?e():t(Error(`widget api missing`)),n.onerror=()=>t(Error(`widget api blocked`)),document.head.appendChild(n)}),Ad.catch(()=>{Ad=null}),Ad)}var Md=class{constructor(){this.ctx=null,this.master=null,this.analyser=null,this._started=!1,this._muted=!1,this._volume=.8,this._state={proximity:0,thrust:0,stress:0,inside:!1},this._applied={},this._thrPrev=0,this._timers=[],this._nodes=[],this._creakTimer=null,this._driftTimer=null,this._iframe=null,this._widget=null,this._widgetReady=!1,this._musicPlaying=!1,this._musicWanted=!1,this._musicVolume=.5,this._track=_d.main,this._trackUrl=_d.main.url,this._iframeUrl=null,this._el=null,this._parent=null,this._errorCbs=[],this._errorFired=!1,this._failed=new Set,this._disposed=!1}get started(){return this._started}get muted(){return this._muted}get musicPlaying(){return this._musicPlaying}prepare(){if(this._disposed||this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this._build())}async start(){if(!this._disposed){if(!this._started){if(this.prepare(),!this.ctx)return;this._started=!0}if(this.ctx.state===`suspended`)try{await this.ctx.resume()}catch{}}}_build(){let e=this.ctx,t=e.currentTime,n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=4,n.attack.value=.02,n.release.value=.3,this.master=e.createGain(),this.master.gain.value=this._muted?0:this._volume,this.analyser=e.createAnalyser(),this.analyser.fftSize=1024,n.connect(this.master),this.master.connect(this.analyser),this.master.connect(e.destination),this._comp=n;let r=e.createBufferSource();r.buffer=Dd(e,6,!0),r.loop=!0,this._rumbleLp=e.createBiquadFilter(),this._rumbleLp.type=`lowpass`,this._rumbleLp.frequency.value=80,this._rumbleLp.Q.value=.7,this._rumbleGain=e.createGain(),this._rumbleGain.gain.value=.5,r.connect(this._rumbleLp).connect(this._rumbleGain).connect(n),this._sub=e.createOscillator(),this._sub.type=`sine`,this._sub.frequency.value=36,this._subGain=e.createGain(),this._subGain.gain.value=.22,this._sub.connect(this._subGain).connect(n),this._bedGain=e.createGain(),this._bedGain.gain.value=.05,this._bedLp=e.createBiquadFilter(),this._bedLp.type=`lowpass`,this._bedLp.frequency.value=300,this._bedLp.Q.value=2,this._bedA=e.createOscillator(),this._bedB=e.createOscillator(),this._bedA.type=this._bedB.type=`triangle`,this._bedA.frequency.value=55,this._bedB.frequency.value=55.7,this._bedA.connect(this._bedLp),this._bedB.connect(this._bedLp),this._bedLp.connect(this._bedGain).connect(n);let i=e.createOscillator();i.frequency.value=.045;let a=e.createGain();a.gain.value=140,i.connect(a).connect(this._bedLp.frequency),this._white=Dd(e,2,!1);let o=e.createGain();o.connect(n),this._thrustBus=o;let s=e.createWaveShaper(),c=new Float32Array(1024);for(let e=0;e<c.length;e++){let t=e/(c.length-1)*2-1;c[e]=Math.tanh(2.2*t)/2.2}s.curve=c,s.oversample=`2x`,s.connect(o),this._bodyLp=e.createBiquadFilter(),this._bodyLp.type=`lowpass`,this._bodyLp.frequency.value=60,this._bodyLp.Q.value=.8,this._bodyGain=e.createGain(),this._bodyGain.gain.value=0,r.connect(this._bodyLp).connect(this._bodyGain).connect(s);let l=e.createOscillator(),u=e.createOscillator();l.frequency.value=38,u.frequency.value=41;let d=e.createBiquadFilter();d.type=`lowpass`,d.frequency.value=120,this._subThrustGain=e.createGain(),this._subThrustGain.gain.value=0,l.connect(d),u.connect(d),d.connect(this._subThrustGain).connect(s);let f=e.createBufferSource();f.buffer=Dd(e,4,!1,!0),f.loop=!0;let p=e.createBufferSource();p.buffer=this._white,p.loop=!0;let m=e.createBiquadFilter();m.type=`bandpass`,m.frequency.value=10,m.Q.value=1;let h=e.createGain();h.gain.value=22;let g=e.createGain();g.gain.value=.7,p.connect(m).connect(h).connect(g.gain),this._roarBp=e.createBiquadFilter(),this._roarBp.type=`bandpass`,this._roarBp.frequency.value=240,this._roarBp.Q.value=.6,this._roarGain=e.createGain(),this._roarGain.gain.value=0,f.connect(this._roarBp).connect(g).connect(this._roarGain).connect(o);let _=e.createBiquadFilter();_.type=`bandpass`,_.frequency.value=1500,_.Q.value=.5;let v=e.createBiquadFilter();v.type=`lowpass`,v.frequency.value=2500,this._abGain=e.createGain(),this._abGain.gain.value=0,f.connect(_).connect(v).connect(this._abGain).connect(o);let y=e.createBufferSource();y.buffer=Od(e,3),y.loop=!0,y.playbackRate.value=.7;let b=e.createBiquadFilter();b.type=`bandpass`,b.frequency.value=2200,b.Q.value=.6,this._crackGain=e.createGain(),this._crackGain.gain.value=0,y.connect(b).connect(this._crackGain).connect(o),this._crackle=y,this._nodes=[r,this._sub,this._bedA,this._bedB,i,l,u,f,p,y];for(let e of this._nodes)e.start(t,e===p?.37:0);this._scheduleDrift(),this._scheduleCreak(),this._apply(!0)}_scheduleDrift(){let e=()=>{if(!this.ctx||this._disposed)return;let t=(this._state.inside?28:36)+(Math.random()*4-1);this._sub.frequency.setTargetAtTime(t,this.ctx.currentTime,2.5),this._driftTimer=setTimeout(e,3e3+Math.random()*4e3)};this._driftTimer=setTimeout(e,2e3)}_scheduleCreak(){let e=()=>{if(this._disposed)return;let t=this._state.stress,n=(9+Math.random()*16)*(1-.6*t)*1e3;this._creakTimer=setTimeout(()=>{this._creak(),e()},n)};e()}_creak(){if(!this.ctx||this.ctx.state!==`running`)return;let e=this.ctx,t=e.currentTime,n=this._state.stress,r=e.createBufferSource();r.buffer=this._white,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.Q.value=14+Math.random()*10;let a=120+Math.random()*260;i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*(.55+Math.random()*.4),t+.5);let o=e.createGain(),s=.25+Math.random()*.45,c=.12+.25*n;o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(c,t+.04),o.gain.exponentialRampToValueAtTime(5e-4,t+s),r.connect(i).connect(o).connect(this._comp),r.start(t,Math.random()),r.stop(t+s+.05),r.onended=()=>{r.disconnect(),i.disconnect(),o.disconnect()}}_set(e,t,n,r){let i=this._applied[e];i!==void 0&&Math.abs(i-n)<=xd||(this._applied[e]=n,t.setTargetAtTime(n,this.ctx.currentTime,r))}_apply(e){if(!this.ctx)return;e&&(this._applied={});let{proximity:t,thrust:n,stress:r,inside:i}=this._state,a=this._musicPlaying?.7:1,o=+!!i;this._set(`rg`,this._rumbleGain.gain,(.35+.65*t)*a*(1-.3*o),.4),this._set(`rf`,this._rumbleLp.frequency,(80-38*t)*(1-.25*o),.5),this._set(`sg`,this._subGain.gain,(.18+.2*t+.15*r)*(1+.4*o),.5),this._set(`bg`,this._bedGain.gain,.05*(1-o)*a,i?4:1.5),this._set(`bd`,this._bedA.detune,-700*o,6),this._set(`bd2`,this._bedB.detune,-700*o,6);let s=n>=this._thrPrev;this._thrPrev=n;let c=s?.12:.27,l=s?.12:.3,u=Math.min(1,Math.max(0,(n-.8)/.2)),d=u*u*(3-2*u);this._set(`tbg`,this._bodyGain.gain,Sd*n**1.2,c),this._set(`tbf`,this._bodyLp.frequency,n<.005?60:90+310*n,l),this._set(`tsg`,this._subThrustGain.gain,Cd*n**.8,c),this._set(`rg2`,this._roarGain.gain,wd*n**1.4,c),this._set(`rf2`,this._roarBp.frequency,240+260*n,l),this._set(`ag`,this._abGain.gain,Td*d,c),this._set(`cg`,this._crackGain.gain,Ed*d,c),this._set(`cr`,this._crackle.playbackRate,.7+.9*d,l)}update({proximity:e=0,thrust:t=0,stress:n=0,inside:r=!1}={}){let i=e=>Math.min(1,Math.max(0,Number(e)||0)),a=this._state;a.proximity=i(e),a.thrust=i(t),a.stress=i(n),a.inside=!!r,this._apply(!1)}setMuted(e){this._muted=!!e,this.master&&this.master.gain.setTargetAtTime(this._muted?0:this._volume,this.ctx.currentTime,.05),this._syncMusicVolume()}setVolume(e){this._volume=Math.min(1,Math.max(0,Number(e)||0)),this.master&&!this._muted&&this.master.gain.setTargetAtTime(this._volume,this.ctx.currentTime,.05)}mountMusic(e){if(this._iframe)return this._iframe;let t=document.createElement(`iframe`);return t.title=`Music player`,t.allow=`autoplay; encrypted-media`,t.setAttribute(`scrolling`,`no`),t.setAttribute(`frameborder`,`no`),e&&e.appendChild(t),this._iframe=t,this._track.kind===`soundcloud`&&this._scLoad(),t}_scLoad(){if(!this._iframe)return;let e=this._track.url;this._widget?(this._widgetReady=!1,this._widget.load(e,{auto_play:this._musicWanted,buying:!1,sharing:!1,download:!1,show_artwork:!1,show_comments:!1,show_playcount:!1,show_user:!1,visual:!1,callback:()=>{this._widgetReady=!0,this._syncMusicVolume()}})):this._iframeUrl!==e&&(this._iframeUrl=e,this._iframe.src=kd(e))}_bindWidget(){return this._widget||!this._iframe?Promise.resolve():jd().then(()=>{if(this._disposed||this._widget)return;let e=window.SC.Widget(this._iframe);this._widget=e;let t=window.SC.Widget.Events,n=()=>this._track.kind===`soundcloud`;e.bind(t.READY,()=>{n()&&(this._widgetReady=!0,this._syncMusicVolume(),this._musicWanted&&e.play())}),e.bind(t.PLAY,()=>{n()&&(this._musicPlaying=!0,this._apply(!1))}),e.bind(t.PAUSE,()=>{n()&&(this._musicPlaying=!1,this._apply(!1))}),e.bind(t.FINISH,()=>{n()&&(this._musicPlaying=!1,this._apply(!1),this._advance())}),e.bind(t.ERROR,()=>{n()&&this._trackFailed()})}).catch(()=>{for(let e of Object.values(_d))e.kind===`soundcloud`&&this._failed.add(e.url);this._track.kind===`soundcloud`&&this._trackFailed()})}_trackFailed(){if(this._disposed)return;this._failed.add(this._track.url);let e=Object.values(_d).find(e=>!this._failed.has(e.url));e?this._switch(e):this._fireError(`no track plays`)}_advance(){if(!this._musicWanted)return;let e=vd.filter(e=>!this._failed.has(e.url));if(!e.length)return;let t=e.indexOf(this._track);this._switch(e[(t+1)%e.length])}_releaseEl(){let e=this._el;if(e){e.onended=e.onerror=e.onplaying=null;try{e.pause(),e.removeAttribute(`src`),e.load()}catch{}this._el=null}}_playFile(){let e=this._track.url,t=this._el;t||(t=this._el=new Audio,t.preload=`none`,t.onplaying=()=>{this._el===t&&(this._musicPlaying=!0,this._apply(!1))},t.onended=()=>{this._el===t&&(this._musicPlaying=!1,this._apply(!1),this._advance())},t.onerror=()=>{this._el===t&&this._track.kind===`file`&&this._trackFailed()}),t.getAttribute(`src`)||(t.src=e),this._syncMusicVolume();let n=t.play();n&&n.catch&&n.catch(e=>{this._el===t&&(e&&e.name===`NotAllowedError`?(this._musicPlaying=!1,this._apply(!1)):e&&e.name!==`AbortError`&&this._trackFailed())})}_switch(e){if(this._track=e,this._trackUrl=e.url,this._musicWanted&&(this._musicPlaying=!0,this._apply(!1)),e.kind===`file`){if(this._widget&&this._widgetReady)try{this._widget.pause()}catch{}this._releaseEl(),this._musicWanted&&this._playFile()}else this._releaseEl(),this._iframe&&(this._scLoad(),this._musicWanted&&!this._widget&&this._bindWidget())}_fireError(e){if(!this._errorFired){this._errorFired=!0,this._musicPlaying=!1;for(let t of this._errorCbs)try{t(e)}catch{}}}onMusicError(e){typeof e==`function`&&(this._errorCbs.push(e),this._errorFired&&e(`music unavailable`))}_syncMusicVolume(){let e=this._muted?0:this._musicVolume;this._el&&(this._el.volume=e),this._widget&&this._widgetReady&&this._widget.setVolume(Math.round(e*100))}playMusic(){if(this._musicWanted=!0,this._track.kind===`file`)this._playFile();else{if(!this._iframe)return;this._scLoad(),this._widget&&this._widgetReady?this._widget.play():this._bindWidget()}this._musicPlaying=!0,this._apply(!1)}pauseMusic(){this._musicWanted=!1,this._el&&this._el.pause(),this._widget&&this._widgetReady&&this._widget.pause(),this._musicPlaying=!1,this._apply(!1)}setMusicVolume(e){this._musicVolume=Math.min(1,Math.max(0,Number(e)||0)),this._syncMusicVolume()}setTrack(e){let t=yd(e);(t.url!==this._track.url||t.kind!==`file`&&this._widget)&&(this._failed.delete(t.url),this._switch(t))}dispose(){this._disposed=!0,clearTimeout(this._creakTimer),clearTimeout(this._driftTimer);for(let e of this._nodes)try{e.stop()}catch{}if(this._nodes=[],this._widget)try{this._widget.pause(),this._widget.unbind(window.SC.Widget.Events.PLAY)}catch{}this._releaseEl(),this._iframe&&this._iframe.parentNode&&this._iframe.parentNode.removeChild(this._iframe),this._iframe=this._widget=null,this._musicPlaying=!1,this.ctx&&typeof this.ctx.close==`function`&&this.ctx.close().catch(()=>{}),this.ctx=null,this._started=!1}},q={bg:`#03111a`,text:`#a9e4ff`,dim:`#5d93ad`,amber:`#f0a432`,bright:`#e8f8ff`,selBg:`#0c3147`,selText:`#ffffff`,rule:`#12384c`,ring:`#1d4a60`,track:`#0a2a3b`,btnBg:`#061d2b`,btnBorder:`#1d4a60`,btnHover:`#0a2a3b`,primaryBorder:`#5a3d12`,housing:`#000000`,marsBezel:`#0b0b0c`,marsPane:`#0f1317`,marsFeed:`#7fb3ff`,marsFeedHead:`#cfe3ff`,marsNew:`#f0c070`,marsGreen:`#4fc46a`,marsGreenHead:`#9ee8b0`,marsGreenDim:`#2f8a45`,marsTrack:`#123a1c`,marsSeam:`#5f6163`},Nd=`"Martian Mono"`,Pd=(e,t=400)=>`${t} ${e}px ${Nd}, monospace`,Fd=`./fonts/MartianMono-var.woff2`;async function Id(e=Fd){if(Fd=e,typeof FontFace>`u`||typeof document>`u`)return!1;try{let t=new FontFace(`Martian Mono`,`url(${e})`,{weight:`100 800`});return await t.load(),document.fonts.add(t),!0}catch{return!1}}var Ld=Id();function Rd(e,t,n){if(e.measureText(t).width<=n)return t;let r=0,i=t.length;for(;r<i;){let a=r+i+1>>1;e.measureText(t.slice(0,a)+`…`).width<=n?r=a:i=a-1}return t.slice(0,r)+`…`}function J(e,t,n,r,{size:i=10,color:a=q.text,align:o=`left`,ls:s=0,weight:c=400}={}){e.font=Pd(i,c),e.fillStyle=a,e.textAlign=o,e.textBaseline=`alphabetic`,e.letterSpacing=s?`${s}px`:`0px`,e.fillText(t,n,r),e.letterSpacing=`0px`}var zd=class{constructor(e,t){this.width=e,this.height=t,this.canvas=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(e,t),this.canvas.width=e,this.canvas.height=t,this.ctx=this.canvas.getContext(`2d`),this.dirty=!0,Ld.then(()=>{this.dirty=!0})}draw(){if(!this.dirty)return!1;this.dirty=!1;let e=this.ctx;return e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.width,this.height),this.paint(e),e.restore(),!0}paint(){}hit(){return null}hover(){}wheel(){}update(){}},Bd=1032,Vd=480,Hd=16,Ud=448,Wd=16,Gd=524,Kd=492,qd=28,Jd=52,Yd=452,Xd=24,Zd=472,Qd=436,$d=22,ef=26,tf=468,nf=536,rf=32,af=[224,264],of=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function sf(e,t=Date.now()){let n=new Date(e);if(!e||isNaN(n))return`unknown`;let r=new Date(t);if(n.toDateString()===r.toDateString())return`today`;let i=`${of[n.getMonth()]} ${n.getDate()}`;return t-n.getTime()>2592e7?`${i} ${n.getFullYear()}`:i}var cf=class extends zd{constructor(){super(Bd,Vd),this.worlds=[],this.rows=[],this.contentH=0,this.scroll=0,this.sel=null,this.hoverRow=-1,this.hoverBtn=null,this.hoverArrow=null,this.course=null}setCourse(e){let t=e||null;t!==this.course&&(this.course=t,this.dirty=!0)}setWorlds(e,t=`Ramnet`){this.worlds=e||[];let n=this.worlds.filter(e=>!e.fork),r=this.worlds.filter(e=>e.fork);this.rows=[];let i=0,a=(e,t)=>{if(t.length){this.rows.push({group:e,y:i,h:ef}),i+=ef;for(let e of t)this.rows.push({w:e,y:i,h:$d}),i+=$d}};a(`BUILT BY `+String(t).replace(/-Lab$/i,``).toUpperCase(),n),a(`BROUGHT ABOARD`,r),this.contentH=i,this.sel&&this.worlds.some(e=>e.name===this.sel)||(this.sel=this.worlds.length?(n[0]||r[0]).name:null),this.clamp(),this.dirty=!0}select(e){if(!this.worlds.some(t=>t.name===e))return;this.sel=e;let t=this.rows.find(t=>t.w&&t.w.name===e);t&&(t.y<this.scroll?this.scroll=t.y:t.y+t.h>this.scroll+400&&(this.scroll=t.y+t.h-400),this.clamp()),this.dirty=!0}get selected(){return this.worlds.find(e=>e.name===this.sel)||null}clamp(){this.scroll=Math.max(0,Math.min(this.scroll,Math.max(0,this.contentH-400)))}wheel(e){let t=this.scroll;this.scroll+=e,this.clamp(),this.scroll!==t&&(this.dirty=!0)}rowCenter(e){let t=this.rows.find(t=>t.w&&t.w.name===e);return t?{u:246/Bd,v:(Jd+t.y-this.scroll+t.h/2)/Vd}:null}buttonCenter(e){return{u:770/Bd,v:(af[e===`fly`?0:1]+rf/2)/Vd}}probe(e,t){let n=e*Bd,r=t*Vd,i={row:-1,btn:null,arrow:null};if(n>=Zd&&n<=496)r>=Jd&&r<=76?i.arrow=`up`:r>=428&&r<=Yd&&(i.arrow=`down`);else if(n>=qd&&n<=464&&r>=Jd&&r<=Yd){let e=r-Jd+this.scroll;i.row=this.rows.findIndex(t=>e>=t.y&&e<t.y+t.h)}else n>=nf&&n<=1004&&(r>=af[0]&&r<=af[0]+rf?i.btn=`fly`:r>=af[1]&&r<=af[1]+rf&&(i.btn=`open`));return i}hover(e,t){let n=this.probe(e,t),r=n.row>=0&&this.rows[n.row].w?n.row:-1;(r!==this.hoverRow||n.btn!==this.hoverBtn||n.arrow!==this.hoverArrow)&&(this.hoverRow=r,this.hoverBtn=n.btn,this.hoverArrow=n.arrow,this.dirty=!0)}hit(e,t){let n=this.probe(e,t);if(n.arrow)return this.wheel(n.arrow===`up`?-66:66),null;if(n.row>=0&&this.rows[n.row].w)return this.sel=this.rows[n.row].w.name,this.dirty=!0,{type:`select`,name:this.sel};let r=this.selected;return n.btn===`fly`&&r?{type:`fly`,name:r.name}:n.btn===`open`&&r?{type:`open`,url:r.url}:null}paint(e){e.fillStyle=q.housing,e.fillRect(0,0,Bd,Vd),e.fillStyle=q.bg,e.fillRect(Wd,Hd,Kd,Ud),e.fillRect(Gd,Hd,Kd,Ud),this.paintList(e),this.paintCard(e)}paintList(e){J(e,`WORLDS`,28,40,{size:12.5,color:q.dim,ls:1.8}),J(e,String(this.worlds.length),496,40,{size:12.5,color:q.dim,align:`right`,ls:1.8}),e.save(),e.beginPath(),e.rect(qd,Jd,444,400),e.clip(),this.rows.forEach((t,n)=>{let r=Jd+t.y-this.scroll;if(r+t.h<Jd||r>Yd)return;if(t.group){J(e,t.group,32,r+18,{size:12,color:q.dim,ls:1.5});return}let i=t.w.name===this.sel||n===this.hoverRow;i&&(e.fillStyle=q.selBg,e.fillRect(qd,r,Qd,t.h)),t.w.name===this.sel&&(e.fillStyle=q.text,e.fillRect(qd,r,2.5,t.h));let a=t.w.fork?`fork`:t.w.language||`mixed`;J(e,a,460,r+16,{size:13.8,color:q.dim,align:`right`}),e.font=Pd(13.8);let o=424-e.measureText(a).width-12;J(e,Rd(e,t.w.name,o),34,r+16,{size:13.8,color:t.w.name===this.course?q.amber:i?q.selText:q.text})}),e.restore();let t=this.contentH>400;for(let n of[`up`,`down`]){let r=n===`up`?Jd:428,i=t&&(n===`up`?this.scroll>0:this.scroll<this.contentH-400);i&&this.hoverArrow===n&&(e.fillStyle=q.selBg,e.fillRect(Zd,r,Xd,24)),e.fillStyle=i?q.text:q.rule,e.beginPath();let a=r+12,o=n===`up`?-1:1;e.moveTo(478,a-3*o),e.lineTo(490,a-3*o),e.lineTo(484,a+4*o),e.closePath(),e.save(),e.fill(),e.restore()}if(t){let t=400/this.contentH,n=this.contentH-400;e.fillStyle=q.rule,e.fillRect(483,82,2,340),e.fillStyle=q.ring,e.fillRect(482,82+(340-340*t)*(this.scroll/n),4,340*t)}}paintCard(e){J(e,`SELECTED`,nf,40,{size:12.5,color:q.dim,ls:1.8});let t=this.selected;t&&(e.font=Pd(21,500),J(e,Rd(e,t.name,tf),nf,72,{size:21,color:q.bright,weight:500}),J(e,`${(t.language||`mixed`).toUpperCase()}  ${t.fork?`FORK`:`ORIGINAL`}`,nf,94,{size:12.5,color:q.dim,ls:1.2}),e.font=Pd(13.8),this.wrap(e,t.description||`No description yet.`,tf,3).forEach((t,n)=>J(e,t,nf,124+n*20,{size:13.8,color:q.text})),e.fillStyle=q.rule,e.fillRect(nf,188,tf,1.2),J(e,`pushed `+sf(t.pushed),nf,212,{size:13,color:q.dim}),J(e,`orbit ${Number(t.orbitM).toFixed(1)} M`,1004,212,{size:13,color:q.dim,align:`right`})),this.button(e,`Fly there`,0,!0,this.hoverBtn===`fly`),this.button(e,`Open on GitHub`,1,!1,this.hoverBtn===`open`)}button(e,t,n,r,i){let a=af[n];e.fillStyle=i?q.btnHover:q.btnBg,e.fillRect(nf,a,tf,rf),e.strokeStyle=r?q.primaryBorder:q.btnBorder,e.lineWidth=1.2,e.strokeRect(536.6,a+.6,466.8,30.8),J(e,t,546,a+21,{size:13,color:r?q.amber:q.text})}wrap(e,t,n,r){let i=t.split(/\s+/).filter(Boolean),a=[],o=``,s=0;for(;s<i.length;){let t=o?o+` `+i[s]:i[s];if(!o||e.measureText(t).width<=n)o=t,s++;else if(a.push(o),o=``,a.length===r)break}return o&&a.push(o),s<i.length&&(a[r-1]=Rd(e,a[r-1]+` `+i.slice(s).join(` `),n)),a.slice(0,r).map(t=>Rd(e,t,n))}},lf=4,uf=127,df=42,ff=22/96,pf=e=>Math.max(12,Math.min(100,12+84*Math.log(Math.max(e,.01)/2)/Math.log(20))),mf=e=>{let t=pf(e.r);return[uf+t*Math.cos(e.angle),df+t*ff*Math.sin(e.angle)]},hf=class extends zd{constructor(){super(1016,296),this.course=null,this.bodies=[],this.ship={angle:3.4,r:12,heading:NaN},this.selected=null,this.readout=``,this.system=``}setSelected(e){let t=e||null;t!==this.selected&&(this.selected=t,this.dirty=!0)}setReadout(e,t=this.system){(e!==this.readout||t!==this.system)&&(this.readout=e,this.system=t,this.dirty=!0)}setCourse(e){let t=e||null;t!==this.course&&(this.course=t,this.dirty=!0)}setBodies(e){this.bodies=e||[],this.dirty=!0}setShip(e){this.ship=e,this.dirty=!0}paint(e){e.fillStyle=q.bg,e.fillRect(0,0,this.width,this.height),e.scale(lf,lf),J(e,`NAV`,8,12,{size:6,color:q.dim,ls:1}),this.system&&(e.font=Pd(5.5),J(e,Rd(e,this.system.toUpperCase()+` SYSTEM`,90),246,12,{size:5.5,color:q.dim,align:`right`,ls:.6})),e.save(),e.translate(uf,df),e.lineWidth=1,e.strokeStyle=q.rule,e.beginPath(),e.ellipse(0,0,96,22,0,0,Math.PI*2),e.stroke(),e.strokeStyle=q.ring,e.beginPath(),e.ellipse(0,0,66,15,0,0,Math.PI*2),e.stroke(),e.globalAlpha=.7,e.strokeStyle=q.amber,e.beginPath(),e.ellipse(0,0,24,4,0,0,Math.PI*2),e.stroke(),e.globalAlpha=1,e.restore(),e.fillStyle=`#000`,e.globalAlpha=1,e.beginPath(),e.arc(uf,df,7,0,Math.PI*2),e.fill(),e.globalAlpha=.7,e.strokeStyle=q.text,e.lineWidth=1,e.stroke(),e.globalAlpha=1;let t=null,n=null;for(let r of this.bodies){let[i,a]=mf(r);this.course&&r.name&&r.name===this.course&&(t=[i,a]),this.selected&&r.name&&r.name===this.selected&&(n=[i,a]),e.fillStyle=r.fork?q.ring:q.dim,e.beginPath(),e.arc(i,a,2,0,Math.PI*2),e.fill()}if(n){e.fillStyle=q.bright,e.beginPath(),e.arc(n[0],n[1],2.2,0,Math.PI*2),e.fill(),e.strokeStyle=q.text,e.lineWidth=.8;let[t,r]=n,i=4.5,a=1.6;e.beginPath(),e.moveTo(t-i+a,r-i),e.lineTo(t-i,r-i),e.lineTo(t-i,r+i),e.lineTo(t-i+a,r+i),e.moveTo(t+i-a,r-i),e.lineTo(t+i,r-i),e.lineTo(t+i,r+i),e.lineTo(t+i-a,r+i),e.stroke()}let r=this.ship?mf(this.ship):null;if(r){let t=this.ship.heading;if(Number.isFinite(t)){let n=Math.cos(t),i=ff*Math.sin(t),a=7/Math.max(1e-6,Math.hypot(n,i));e.strokeStyle=q.text,e.lineWidth=1,e.beginPath(),e.moveTo(r[0],r[1]),e.lineTo(r[0]+n*a,r[1]+i*a),e.stroke()}e.fillStyle=q.text,e.beginPath(),e.arc(r[0],r[1],2.5,0,Math.PI*2),e.fill()}this.course&&t&&(e.strokeStyle=q.amber,e.lineWidth=1,e.beginPath(),e.arc(t[0],t[1],6,0,Math.PI*2),e.stroke(),r&&(e.setLineDash([3,3]),e.beginPath(),e.moveTo(r[0],r[1]),e.quadraticCurveTo((r[0]+t[0])/2,(r[1]+t[1])/2-24,t[0],t[1]),e.stroke(),e.setLineDash([]))),e.font=Pd(6);let i=this.readout?e.measureText(this.readout).width+8:0;this.readout&&J(e,this.readout,246,68,{size:6,color:q.text,align:`right`}),e.font=Pd(6),this.course?J(e,Rd(e,`COURSE `+this.course.toUpperCase(),238-i),8,68,{size:6,color:q.amber}):this.selected?J(e,Rd(e,`SELECTED `+this.selected.toUpperCase(),238-i),8,68,{size:6,color:q.text}):J(e,`NO COURSE SET`,8,68,{size:6,color:q.dim})}},gf=4,_f=299792.458;function vf(e){if(!Number.isFinite(e))return`--`;let t=Math.abs(e);return t>9999?e.toExponential(1).replace(`e+`,`e`):t>=100?e.toFixed(0):t>=1?e.toFixed(2):t>=.001||t===0?e.toFixed(3):e.toExponential(1)}var yf=e=>Number.isFinite(e)?`${e.toFixed(3)} c`:`-.--- c`,bf=e=>Number.isFinite(e)?`${Math.round(e*_f).toLocaleString(`en-US`)} km/s`:`-- km/s`,xf=e=>Number.isFinite(e)?`r ${e<100?e.toFixed(1):e.toFixed(0)} M`:`r -- M`,Sf=e=>Number.isFinite(e)?e<10?e.toFixed(2)+` M`:e<1e3?e.toFixed(1)+` M`:e.toExponential(1).replace(`e+`,`e`)+` M`:`--`,Cf=e=>Number.isFinite(e)?Math.abs(e)<.5?`0°`:`${Math.abs(e).toFixed(0)}°${e>0?`R`:`L`}`:``,wf=e=>Number.isFinite(e)?`${e>=0?`+`:`-`}${Math.abs(e).toFixed(3)} c`:``,Tf=class extends zd{constructor(){super(616,352),this.f={speedC:NaN,radiusM:NaN,rHorizon:NaN,tideGPerM:0,hull:`OK`,spin:0,proximity:0,warn:!1,status:`STANDBY`,target:null,targetDist:NaN,bearing:NaN,closing:NaN},this.key=``}setFlight(e){Object.assign(this.f,e);let t=this.f,n=[yf(t.speedC),xf(t.radiusM),xf(t.rHorizon),vf(t.tideGPerM),t.hull,Number(t.spin).toFixed(2),Math.round(t.proximity*138),t.warn,t.status,t.target,Sf(t.targetDist),Cf(t.bearing),wf(t.closing)].join(`|`);n!==this.key&&(this.key=n,this.dirty=!0)}paint(e){let t=this.f;e.fillStyle=q.bg,e.fillRect(0,0,this.width,this.height),e.scale(gf,gf);let n=t.warn?q.amber:q.text;J(e,`FLIGHT`,8,14,{size:6,color:q.dim,ls:1}),J(e,t.status,146,14,{size:6,color:t.warn||t.status!==`FLYING`?q.amber:q.dim,align:`right`,ls:.6}),J(e,yf(t.speedC),8,33,{size:14,color:n}),J(e,xf(t.radiusM),146,33,{size:8,color:n,align:`right`}),J(e,bf(t.speedC),8,44,{size:6.2,color:q.dim}),J(e,`SPIN ${Number(t.spin).toFixed(2)}  rH ${xf(t.rHorizon).slice(2)}`,146,44,{size:6.2,color:q.dim,align:`right`});let r=t.hull&&t.hull!==`OK`;J(e,`TIDE ${vf(t.tideGPerM)} g/m`,8,56,{size:6.2,color:n}),J(e,`HULL ${t.hull}`,146,56,{size:6.2,color:r||t.warn?q.amber:q.dim,align:`right`}),e.fillStyle=q.track,e.fillRect(8,61,138,3),e.fillStyle=n,e.fillRect(8,61,138*Math.max(0,Math.min(1,t.proximity||0)),3),e.fillStyle=q.rule,e.fillRect(8,68,138,.5);let i=[Cf(t.bearing),wf(t.closing)].filter(Boolean).join(`  `);J(e,i,146,80,{size:6.2,color:q.text,align:`right`}),e.font=Pd(6.2);let a=138-e.measureText(i).width-6;J(e,Rd(e,t.target?`${t.target.toUpperCase()} ${Sf(t.targetDist)}`:`NO TARGET`,a),8,80,{size:6.2,color:t.target?q.amber:q.dim})}},Ef=70/86,Df=class extends zd{constructor(){super(600,344),this.hot=!1,this.g={systems:1577,followed:17,system:``,wormholes:NaN,loading:!1}}setGalaxy(e){let t=this.g,n={...t,...e};(n.systems!==t.systems||n.followed!==t.followed||n.system!==t.system||n.wormholes!==t.wormholes||n.loading!==t.loading)&&(this.g=n,this.dirty=!0)}hit(e,t){return t>=Ef&&e<=.75?{type:`chart`}:null}hover(e,t){let n=e>=0&&t>=Ef&&e<=.75;n!==this.hot&&(this.hot=n,this.dirty=!0)}paint(e){let t=this.g;e.fillStyle=q.bg,e.fillRect(0,0,this.width,this.height),e.scale(4,4),J(e,`GALAXY`,8,14,{size:6,color:q.dim,ls:1}),t.loading&&J(e,`CHARTING`,142,14,{size:5.5,color:q.amber,align:`right`,ls:.6}),J(e,Number(t.systems||0).toLocaleString(`en-US`),8,34,{size:14,color:q.text}),J(e,`systems past the throat`,8,44,{size:6,color:q.dim}),e.font=Pd(6.5),t.system&&J(e,Rd(e,`IN `+t.system.toUpperCase(),134),8,57,{size:6.5,color:q.bright});let n=Number.isFinite(t.wormholes)?`${t.wormholes} wormhole${t.wormholes===1?``:`s`} open`:`wormhole open`;J(e,Rd(e,`${t.followed} followed, ${n}`,134),8,67,{size:6.5,color:q.text}),e.fillStyle=this.hot?q.btnHover:q.btnBg,e.fillRect(6,71.5,100,11),e.strokeStyle=q.primaryBorder,e.lineWidth=.4,e.strokeRect(6.2,71.7,99.6,10.6),J(e,`[G] open chart`,9,79.4,{size:6.5,color:q.amber})}},Of=e=>String(e).padStart(2,`0`);function kf(e,t=!1,n=!1){let r=Number.isFinite(e)?Math.max(0,e):0,i=Math.floor(r),a=Math.floor(i/86400),o=`${Of(Math.floor(i/3600)%24)}:${Of(Math.floor(i/60)%60)}:${Of(i%60)}`;return n&&a===0&&(o+=`.`+Math.min(9,Math.floor((r-i)*10))),(t?`+`:``)+(a>0?`${a}d ${o}`:o)}function Af(e){return!Number.isFinite(e)||e<=0?`x -.---`:e<10?`x`+e.toFixed(3):e<1e3?`x`+e.toFixed(1):`x`+e.toExponential(1).replace(`e+`,`e`)}var jf=26,Mf=112,Nf=166,Pf=112,Ff=class extends zd{constructor(){super(1192,248),this.tenths=!1,this.ship=kf(872),this.outside=kf(11528,!0),this.dilation=``}setClocks(e,t,n){let r=kf(e,!1,this.tenths),i=kf(t,!0,this.tenths),a=n===void 0?``:Af(n);(r!==this.ship||i!==this.outside||a!==this.dilation)&&(this.ship=r,this.outside=i,this.dilation=a,this.dirty=!0)}paint(e){e.fillStyle=q.bg,e.fillRect(0,0,this.width,this.height),e.scale(4,4),J(e,`SHIP`,jf,17,{size:6,color:q.dim,ls:1}),J(e,`OUTSIDE`,Nf,17,{size:6,color:q.dim,ls:1}),this.dilation&&J(e,`dt/dτ `+this.dilation,278,17,{size:6,color:q.amber,align:`right`}),this.numerals(e,this.ship,jf,Mf,q.text),this.numerals(e,this.outside,Nf,Pf,q.amber)}numerals(e,t,n,r,i){let a=19;e.font=Pd(a);let o=e.measureText(t).width;o>r&&(a=Math.floor(a*r/o*10)/10),J(e,t,n,47,{size:a,color:i})}},If=4,Lf=[6,8,84,122],Rf=[98,8,84,122],zf=[91,0,6,138],Bf=6.6,Vf=10,Hf=78,Uf=102,Wf={info:q.marsFeed,new:q.marsNew,warn:q.amber},Gf=2,Kf=3.2,qf=[[`HONESTY`,.9,`90%`,160],[`HUMOR`,.75,`75%`,174],[`DISCRETION`,1,`100%`,188]],Jf=class extends zd{constructor(){super(752,552),this.lines=[],this.queue=[],this.drip=0,this.t=0,this.blink=!0,this.talk=0,this.poll=0,this.pollT=0,this.pollShown=0,this.truncate=!0}push(e,t=`info`){e&&(this.talk=Kf),this.lines.push({text:e||``,tone:t}),this.lines.length>200&&this.lines.shift(),this.dirty=!0}setFeed(e){this.lines=[],this.queue=(e||[]).slice(),this.drip=0;for(let e=0;e<5&&this.queue.length;e++){let e=this.queue.shift();this.push(e.text,e.tone)}this.dirty=!0}say(e,t=`info`){this.push(e,t)}setLastPoll(e){this.poll=e,this.pollT=0,this.pollShown=Math.floor(e),this.dirty=!0}update(e){this.t+=e,this.talk>0&&(this.talk=Math.max(0,this.talk-e));let t=this.talk>0?this.t%.5<.25:!0;if(t!==this.blink&&(this.blink=t,this.dirty=!0),this.queue.length&&(this.drip+=e,this.drip>=Gf)){this.drip-=Gf;let e=this.queue.shift();this.push(e.text,e.tone)}this.pollT+=e;let n=Math.floor(this.poll+this.pollT);n!==this.pollShown&&(this.pollShown=n,this.dirty=!0)}paint(e){e.fillStyle=q.marsBezel,e.fillRect(0,0,this.width,this.height),e.scale(If,If),e.fillStyle=q.marsPane,e.fillRect(...Lf),e.fillRect(...Rf),e.fillStyle=q.marsSeam,e.fillRect(...zf),e.save(),e.beginPath(),e.rect(...Lf),e.clip(),J(e,`MARS FEED`,Vf,16,{size:3.6,color:q.marsFeedHead,ls:.4});let t=this.lines.slice(-16);e.font=Pd(3.6),t.forEach((t,n)=>{if(!t.text)return;let r=`> `+t.text;J(e,this.truncate?Rd(e,r,Hf):r,Vf,16+Bf*(n+1),{size:3.6,color:Wf[t.tone]||q.marsFeed})}),e.restore(),e.save(),e.beginPath(),e.rect(...Rf),e.clip(),J(e,`SETTINGS`,Uf,16,{size:3.6,color:q.marsGreenHead,ls:.4});for(let[t,n,r,i]of qf){let a=i-132;J(e,t,Uf,a,{size:3.6,color:q.marsGreen}),J(e,r,172,a,{size:3.6,color:q.marsGreen,align:`right`}),e.fillStyle=q.marsTrack,e.fillRect(Uf,a+3,68,2.4),e.fillStyle=q.marsGreen,e.fillRect(Uf,a+3,68*n,2.4)}J(e,`CUE LIGHT`,Uf,78,{size:3.6,color:q.marsGreenDim}),e.fillStyle=q.marsGreen,e.globalAlpha=this.blink?1:.2,e.beginPath(),e.arc(174,76.6,2,0,Math.PI*2),e.fill(),e.globalAlpha=1,J(e,`FEED  AUTO`,Uf,90,{size:3.6,color:q.marsGreenDim}),J(e,`SOURCE GITHUB`,Uf,102,{size:3.6,color:q.marsGreenDim}),J(e,`LAST POLL ${this.pollShown}s`,Uf,114,{size:3.6,color:q.marsGreenDim}),e.restore(),e.fillStyle=`rgba(255,255,255,0.035)`,e.beginPath(),e.moveTo(6,130),e.lineTo(90,8),e.lineTo(90,22),e.lineTo(18,130),e.closePath(),e.moveTo(98,130),e.lineTo(182,8),e.lineTo(182,18),e.lineTo(108,130),e.closePath(),e.fill()}};function Yf(){return{worlds:new cf,nav:new hf,flight:new Tf,galaxy:new Df,clocks:new Ff,mars:new Jf}}var Xf=[`worlds`,`nav`,`flight`,`galaxy`,`clocks`,`mars`],Zf=100*co,Qf=-60*co,$f=50*co,ep=.0034,tp=5,np=1/15,rp=1/30,ip=1.2,ap=.85,op=.62,sp=.12,cp=.015,Y=new d,lp=new T(0,0,0,`YXZ`),up=new b,dp=new c,fp=new c,pp=new d,mp=new d,hp=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function gp(e,t){let n=e.w/2,r=e.h/2,i=[],a=(t,i)=>Y.copy(e.center).addScaledVector(e.right,t*n).addScaledVector(e.up,i*r).toArray(),o=a(-1,1),s=a(1,1),c=a(1,-1),l=a(-1,-1);i.push(...o,...l,...c,...o,...c,...s);let u=new Rr;u.setAttribute(`position`,new B(new Float32Array(i),3));let d=[];for(let t=0;t<6;t++)d.push(e.normal.x,e.normal.y,e.normal.z);return u.setAttribute(`normal`,new B(new Float32Array(d),3)),u.setAttribute(`uv`,new B(new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]),2)),t&&u.setAttribute(`color`,new B(new Float32Array(18),3)),u.userData.keepUV=!0,u}var _p=class{constructor({ship:e,camera:t}){this.ship=e,this.camera=t,this.screens=Yf(),this.quads=e.cockpitQuads,this.active=!1,this.yawT=0,this.pitchT=0,this.yaw=0,this.pitch=0,this.eye=Is.clone(),this.headQuat=new c,this.seatQuat=new c,this.zoomName=null,this.zoomDir=0,this.zoomK=0,this.zoomPos=new d,this.zoomQuat=new c,this.aspect=16/9,this.viewH=900,this.zoomD=0,this.zoomPan=0,this.zoomPanMax=0,this.nearM=sp,this.down=null,this.hoverName=null,this.cursor=`grab`,this.time=0,this.ms=0,this.tex={},this.meshes={},this.last={};for(let t of Xf){let n=this.screens[t],r=this.tex[t]=new R({label:`cockpit `+t,width:n.canvas.width,height:n.canvas.height,format:`rgba8unorm-srgb`,usage:[`sample`,`copyDst`,`render`],mips:!0,sampler:`anisoClamp`});r.getGPU(),this.last[t]=-1;let i=this.quads[t],a=t===`mars`?Ko(t,r,{seam:U.gap,width:i.w}):Ko(t,r);this.meshes[t]=e.addInterior(`cockpit_screen_`+t,new Br(gp(i,!1),a))}this._buildLettering(),this._buildMarsSlabs(),this._updateHead(0)}_buildMarsSlabs(){let e=this.ship,t=e.parts.cockpit_mars;if(!t){this.slabs=[];return}e.group.remove(t),delete e.parts.cockpit_mars,this.slabs=[0,1,2,3].map(n=>e.addInterior(`cockpit_mars_`+n,new Br(hs(n),t.material)));let n=e.cockpitMaterials.lamps;this.cueRest=e.addInterior(`cockpit_mars_cue_rest`,new Br(gs(.2),n)),this.cueLit=e.addInterior(`cockpit_mars_cue_lit`,new Br(gs(1),n)),this.idle={next:6+Math.random()*4,t:-1,sign:1,a:0,b:3}}_marsIdle(e){let t=this.idle;if(!t||!this.slabs.length)return;if(t.t<0){if(t.next-=e,t.next>0)return;t.t=0,t.sign=-t.sign}t.t+=e/2.4;let n=Math.min(1,t.t),r=Math.sin(n*Math.PI),i=r*r*(3-2*r);this.slabs[t.a].position.y=t.sign*.004*i,this.slabs[t.b].position.y=-t.sign*.0025*i,n>=1&&(t.t=-1,t.next=8+Math.random()*4,this.slabs[t.a].position.y=0,this.slabs[t.b].position.y=0)}_buildLettering(){let e=document.createElement(`canvas`);e.width=64,e.height=512;let t=()=>{let t=e.getContext(`2d`);t.clearRect(0,0,64,512),t.save(),t.translate(32,256),t.rotate(-Math.PI/2),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`400 38px 'Michroma', 'Barlow', sans-serif`,t.letterSpacing=`18px`,t.fillText(`MARS`,9,2),t.restore()};t();let n=this.letterTex=new R({label:`mars lettering`,width:64,height:512,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`],mips:!0,sampler:`anisoClamp`}),i=()=>{r.queue.copyExternalImageToTexture({source:e},{texture:n.getGPU()},[64,512]),pi(n)};n.getGPU(),this._letterUpload=()=>{t(),i()},this._letterPending=!0,document.fonts?.load(`400 38px 'Michroma'`).then(()=>{this._letterPending=!0}).catch(()=>{});let a=-.5*U.pitch,o=U.base.clone().addScaledVector(U.right,a).addScaledVector(U.normal,U.d/2+8e-4);o.y=U.base.y+U.h*(1-.78);let s={center:o,right:U.right,up:new d(0,1,0),normal:U.normal,w:.056,h:.448};this.ship.addInterior(`cockpit_lettering`,new Br(gp(s,!0),qo(n)))}setActive(e){if(this.active=!!e,!e)this.zoomName=null,this.zoomDir=0,this.zoomK=0,this.down=null,this._hover(null,0,0);else{for(let e of Xf)this.screens[e].dirty=!0,this.last[e]=-1;this._letterPending=!0}}get zoomed(){return this.zoomName!==null&&this.zoomDir>0}zoomTo(e){if(!e||!this.quads[e]){this.zoomName!==null&&(this.zoomDir=-1);return}let t=this.quads[e],n=Math.tan(this.camera.fov*co/2),r=Math.max(t.h/ap/(2*n),t.w/.92/(2*n*this.aspect)),i=this.screens[e].canvas.width,a=this.viewH/2/n,o=t.w*a/(i*op),s=t.h/.96/(2*n);o<r&&(r=Math.max(o,s)),this.zoomD=r,this.zoomPanMax=Math.max(0,t.w/2-.96*r*n*this.aspect),this.zoomPan=-this.zoomPanMax,this.zoomPos.copy(t.center).addScaledVector(t.normal,r).addScaledVector(t.right,this.zoomPan),up.makeBasis(t.right,t.up,t.normal),this.zoomQuat.setFromRotationMatrix(up),this.zoomName=e,this.zoomDir=1}escape(){return this.zoomName===null||this.zoomDir<0?!1:(this.zoomTo(null),!0)}_updateHead(e){let t=e>0?1-Math.exp(-e*12):1;this.yaw+=(this.yawT-this.yaw)*t,this.pitch+=(this.pitchT-this.pitch)*t,this.seatQuat.setFromEuler(lp.set(this.pitch+po(this.aspect).pitch,this.yaw,0));let n=hp(this.zoomK);this.headQuat.copy(this.seatQuat),this.eye.copy(Is),n>0&&(this.headQuat.slerp(this.zoomQuat,n),this.eye.lerp(this.zoomPos,n));let r=this.zoomName!==null&&this.zoomK>0?this.quads[this.zoomName]:null;this.nearM=r?Math.max(cp,Math.min(sp,.5*Y.copy(this.eye).sub(r.center).dot(r.normal))):sp}update(e){if(!this.active)return;if(this.time+=e,this.camera.aspect&&(this.aspect=this.camera.aspect),this.zoomDir!==0&&(this.zoomK=Math.min(1,Math.max(0,this.zoomK+this.zoomDir*e/ip)),this.zoomDir<0&&this.zoomK<=0&&(this.zoomName=null,this.zoomDir=0)),this._updateHead(e),this._marsIdle(e),this.cueLit){let e=this.screens.mars,t=e.talk>0&&e.blink;this.cueLit.visible=t,this.cueRest.visible=!t}let t=performance.now();for(let t of Xf){let n=this.screens[t];n.update(e);let i=t===this.zoomName?rp:np;this.time-this.last[t]<i&&this.last[t]>=0||n.draw()&&(this.last[t]=this.time,r.queue.copyExternalImageToTexture({source:n.canvas},{texture:this.tex[t].getGPU()},[n.canvas.width,n.canvas.height]),pi(this.tex[t]))}this._letterPending&&(this._letterPending=!1,this._letterUpload()),this.ms+=(performance.now()-t-this.ms)*.05}windowPolygon(e,t,n,r=[]){let i=this._win||=vs(72).map(e=>mo(e[0],e[1]).multiplyScalar(3.2)),a=t/2/Math.tan(n*co/2);dp.copy(this.headQuat).invert(),r.length=0;for(let n of i){Y.copy(n).sub(this.eye).applyQuaternion(dp);let i=Math.min(Y.z,-.02);r.push(e/2+Y.x/-i*a,t/2-Y.y/-i*a)}return r}glassQuad(e,t,n,r,i,a,o,s=[]){let c=Math.tan(o*co/2),l=a/2/c,u=i/a;dp.setFromEuler(lp.set(po(u).pitch,0,0));let d=e+n/2,f=t+r/2;pp.set((d/i*2-1)*c*u,(1-f/a*2)*c,-1).normalize().multiplyScalar(lo);let p=-pp.z/l;fp.copy(this.headQuat).invert(),s.length=0;for(let e=0;e<4;e++){let t=e===1||e===2?1:-1,o=e>=2?-1:1;if(Y.set(pp.x+t*n/2*p,pp.y+o*r/2*p,pp.z).applyQuaternion(dp).add(Is).sub(this.eye).applyQuaternion(fp),Y.z>-.05)return null;s.push(i/2+Y.x/-Y.z*l,a/2-Y.y/-Y.z*l)}return s}screenCenter(e,t,n){let r=this.quads[e];if(!r)return null;let i=n/2/Math.tan(this.camera.fov*co/2);if(dp.copy(this.headQuat).invert(),Y.copy(r.center).sub(this.eye).applyQuaternion(dp),Y.z>-.001)return null;let a=t/2+Y.x/-Y.z*i,o=n/2-Y.y/-Y.z*i;return a>=0&&a<=t&&o>=0&&o<=n?[a,o]:null}_ray(e,t,n,r){this.aspect=n/r,this.viewH=r;let i=Math.tan(this.camera.fov*co/2);pp.set((e/n*2-1)*i*this.aspect,(1-t/r*2)*i,-1).normalize().applyQuaternion(this.headQuat),mp.copy(this.eye)}_pick(e,t,n,r){this._ray(e,t,n,r);let i=null,a=1e9;for(let e of Xf){let t=this.quads[e],n=pp.dot(t.normal);if(n>=-1e-4)continue;let r=Y.copy(t.center).sub(mp).dot(t.normal)/n;if(r<=0||r>=a)continue;Y.copy(mp).addScaledVector(pp,r).sub(t.center);let o=Y.dot(t.right),s=Y.dot(t.up);Math.abs(o)>t.w/2||Math.abs(s)>t.h/2||(a=r,i={name:e,u:o/t.w+.5,v:.5-s/t.h,t:r,body:!1})}{let e=pp.dot(U.normal);if(e<-1e-4){Y.copy(U.base).addScaledVector(U.normal,U.d/2);let t=Y.sub(mp).dot(U.normal)/e;if(t>0&&t<a){Y.copy(mp).addScaledVector(pp,t).sub(U.base);let e=Y.dot(U.right),n=Y.y;Math.abs(e)<=U.pitch*2&&n>=0&&n<=U.h&&(i={name:`mars`,u:-1,v:-1,t,body:!0})}}}return i}_hover(e,t,n){this.hoverName&&this.hoverName!==e&&this.screens[this.hoverName].hover(-1,-1),this.hoverName=e,e&&this.screens[e].hover(t,n)}pointerDown(e,t,n,r,i=0){return!this.active||i!==0?{action:null,consumed:!1}:(this.down={x:e,y:t,px:e,py:t,moved:0},{action:null,consumed:!0})}pointerMove(e,t,n,r){if(!this.active)return{action:null,consumed:!1,cursor:``};let i=this.down;if(i){if(i.moved=Math.max(i.moved,Math.hypot(e-i.x,t-i.y)),this.zoomName&&this.zoomDir>0&&this.zoomPanMax>0&&i.moved>=3){let t=this.quads[this.zoomName],n=this.zoomD*2*Math.tan(this.camera.fov*co/2)/r;this.zoomPan=Math.min(this.zoomPanMax,Math.max(-this.zoomPanMax,this.zoomPan-(e-i.px)*n)),this.zoomPos.copy(t.center).addScaledVector(t.normal,this.zoomD).addScaledVector(t.right,this.zoomPan)}return!this.zoomName&&i.moved>=3&&(this.yawT=Math.min(Zf,Math.max(-Zf,this.yawT-(e-i.px)*ep)),this.pitchT=Math.min($f,Math.max(Qf,this.pitchT+(t-i.py)*ep))),i.px=e,i.py=t,this.cursor=this.zoomName?`default`:`grabbing`,{action:null,consumed:!0,cursor:this.cursor}}let a=this._pick(e,t,n,r);return a&&!a.body?this._hover(a.name,a.u,a.v):this._hover(null,0,0),this.cursor=a?`pointer`:this.zoomName?`default`:`grab`,{action:null,consumed:!0,cursor:this.cursor}}pointerUp(e,t,n,r,i=0){let a=this.down;if(this.down=null,!this.active||!a||i!==0)return{action:null,consumed:!!a};if(a.moved>=tp)return{action:null,consumed:!0};let o=this._pick(e,t,n,r);if(!o)return this.zoomName?(this.zoomTo(null),{action:null,consumed:!0}):{action:null,consumed:!0,empty:!0};if(!o.body){let e=this.screens[o.name].hit(o.u,o.v);if(e)return{action:e,consumed:!0}}return(this.zoomName!==o.name||this.zoomDir<0)&&this.zoomTo(o.name),{action:null,consumed:!0}}wheel(e,t,n,r,i){if(!this.active)return!1;let a=this._pick(e,t,r,i);return!a||a.name!==`worlds`?!1:(this.screens.worlds.wheel(n),!0)}},vp=1/15,yp=.25,bp=.5,xp=4,Sp=22/96,Cp={flying:`FLYING`,crossing:`CROSSING`,stretching:`STRETCHING`,lost:`LOST`},wp=new d,Tp=new d,Ep=new d,Dp=(e,t=NaN)=>Number.isFinite(e)?e:t,Op=class{constructor(e){this.app=e,this.fastT=vp,this.slowT=yp,this.shipT=0,this.outT=0,this.prevShip=NaN,this.prevOut=NaN,this.dist=NaN,this.closing=NaN,this.targetKey=``,this.login=null,this.worldsN=-1,this.galaxyKey=``,this.followed=0,this.flightQ={speedC:NaN,radiusM:NaN,rHorizon:NaN,tideGPerM:0,hull:`OK`,spin:0,proximity:0,warn:!1,status:`STANDBY`,target:null,targetDist:NaN,bearing:NaN,closing:NaN},this.navShip={angle:0,r:12,heading:NaN},this.navShipPx=[NaN,NaN,NaN],this.navList=[],this.navPos=[],this.ms=0}update(e){let t=performance.now(),n=this.app,r=n.cockpit.screens;r.clocks.tenths=!0;let i=Math.max(0,Math.min(Dp(e,0),.25));this._clocks(i),this._target(i),n.world.login!==this.login&&(this.login=n.world.login,this.navList.length=0,this.navPos.length=0,this.worldsN=-1,this.slowT=yp,this.targetKey=``),this.fastT+=i,this.fastT>=vp&&(this.fastT=0,this._flight(r.flight),r.clocks.setClocks(this.shipT,this.outT,this.transit?1:n.flight.dtdtau),this._nav(r.nav)),this.slowT+=i,this.slowT>=yp&&(this.slowT=0,this._worlds(r.worlds,r.nav),this._galaxy(r.galaxy)),this.ms+=(performance.now()-t-this.ms)*.05}get transit(){return!!(this.app._travel||this.app._prologue)}_clocks(e){let t=this.app.flight,n=t.shipClock-this.prevShip,r=t.outsideClock-this.prevOut,i=!this.transit&&n>=0&&n<3600&&r>=0&&r<1e9;this.shipT+=i?n:e,this.outT+=i?r:e,this.prevShip=t.shipClock,this.prevOut=t.outsideClock}_target(e){let t=this.app,n=t.ship.position,r=t._courseIdx??-1,i=r>=0?t.world.bodies[r]:t.selected>=0?t.world.bodies[t.selected]:null,a=i?t.world.login+`:`+i.index:`hole`,o=i?Math.max(0,i.position.distanceTo(n)-(i.radius||0)):n.length();if(a!==this.targetKey||this.transit||!Number.isFinite(o))this.targetKey=a,this.closing=NaN;else if(e>0&&Number.isFinite(this.dist)){let t=(this.dist-o)/e/10;this.closing=Number.isFinite(this.closing)?this.closing+(t-this.closing)*(1-Math.exp(-e*4)):t}this.dist=o,this.target=i,wp.set(0,0,-1).applyQuaternion(t.ship.quaternion),Tp.set(1,0,0).applyQuaternion(t.ship.quaternion),Ep.copy(i?i.position:Ep.set(0,0,0)).sub(n).normalize(),this.bearing=Math.atan2(Ep.dot(Tp),Ep.dot(wp))*180/Math.PI}_flight(e){let t=this.app,n=t.flight,r=this.flightQ,i=this.transit,a=Dp(n.rHorizon),o=i?t.ship.position.length():Dp(n.radiusM),s=!i&&n.warn!==`none`&&n.warn!==void 0;r.status=t._prologue?`OPENING`:t._travel?`WORMHOLE`:Cp[n.state]||`FLYING`,r.hull=n.state===`lost`?`LOST`:n.state===`stretching`?`FAILING`:s?`STRAIN`:`OK`,r.speedC=i?NaN:Dp(n.speedC),r.radiusM=o,r.rHorizon=a,r.proximity=o>0&&a>0?o<=a?1:Math.max(0,Math.min(1,1-Math.log(o/a)/Math.log(40/a))):0,r.tideGPerM=n.tide&&Number(vf(n.tide.tideGPerM))||0,r.spin=Dp(ha.get(`spin`),0),r.warn=s;let c=this.target;r.target=c?t._bodyName(c):`the hole`,r.targetDist=this.dist,r.bearing=i?NaN:this.bearing,r.closing=this.closing,e.setFlight(r)}_nav(e){let t=this.app,n=t.ship.position,r=this.navShip;r.angle=Math.atan2(n.z,n.x),r.r=Math.hypot(n.x,n.z),r.heading=Math.atan2(wp.z,wp.x);let i=pf(r.r)*xp,a=508+i*Math.cos(r.angle),o=168+i*Sp*Math.sin(r.angle),s=this.navShipPx;Math.hypot(a-s[0],o-s[1])<=bp&&Math.abs(r.heading-s[2])<.05||(s[0]=a,s[1]=o,s[2]=r.heading,e.setShip(r));let c=this.navList,l=this.navPos,u=t.world.bodies,d=0,f=!1;for(let e=0;e<u.length;e++){let n=u[e];if(n.kind!==`planet`&&n.kind!==`fork`)continue;let r=c[d]||(c[d]={name:``,angle:0,r:0,fork:!1}),i=t._bodyName(n);r.name!==i&&(r.name=i,r.fork=n.kind===`fork`,f=!0),r.angle=Math.atan2(n.position.z,n.position.x),r.r=Math.hypot(n.position.x,n.position.z);let a=pf(r.r)*xp,o=508+a*Math.cos(r.angle),s=168+a*Sp*Math.sin(r.angle);Math.hypot(o-(l[d*2]??NaN),s-(l[d*2+1]??NaN))<=bp||(l[d*2]=o,l[d*2+1]=s,f=!0),d++}c.length!==d&&(c.length=d,l.length=d*2,f=!0),f&&e.setBodies(c),e.setCourse(t.course);let p=this.target;e.setReadout(p||t.course?[Sf(this.dist),this.transit?``:Cf(this.bearing)].filter(Boolean).join(` `):``,t.world.login||``)}_worlds(e,t){let n=this.app,r=n.world.bodies,i=0;for(let e=0;e<r.length;e++)(r[e].kind===`planet`||r[e].kind===`fork`)&&i++;i!==this.worldsN&&(this.worldsN=i,i!==e.worlds.length&&e.setWorlds(n._cockpitWorlds(),n.world.login));let a=n.selected>=0?r[n.selected]:null,o=a&&(a.kind===`planet`||a.kind===`fork`)&&a.repo?a.repo.name:null;o&&o!==e.sel&&e.select(o),t.setSelected(a?n._bodyName(a):null),e.setCourse(n.course)}_galaxy(e){let t=this.app,n=t.galaxy;if(!n)return;let r=n.accounts,i=(r?r.size:0)+`:`+n.root+`:`+n.full;if(i!==this.galaxyKey){this.galaxyKey=i;let e=r&&r.get(n.root),t=0;if(e)for(let n of e.follows||[])r.has(n)&&t++;this.followed=t}let a=0,o=t.world.bodies;for(let e=0;e<o.length;e++)o[e].kind===`wormhole`&&!o[e].prologue&&a++;e.setGalaxy({systems:n.total||(r?r.size:0),followed:this.followed,system:t.world.login||``,wormholes:a,loading:n.full===!1})}},kp=40,Ap=34,jp=18,Mp=36e5,Np=864e5,Pp=[`humor holding at 75%`,`slingshot math: plenty`];function Fp(e){let t=String(e).replace(/\s+/g,` `).trim();return t.length<=Ap?t:t.slice(0,33).trimEnd()+`…`}function Ip(e){let t=String(e)===`ramnet-lab.github.io`?`portfolio`:String(e);return t.length<=jp?t:t.slice(0,17).trimEnd()+`…`}function Lp(e,t){return Ip(e)+t}function Rp(e){let t=Date.parse(e);return Number.isFinite(t)?t:null}function zp(e,t,n){let r=[],i=e&&e.repos||[];for(let e of i){if(!e||!e.name)continue;let t=Rp(e.created),i=Rp(e.pushed),a=e.full||e.name;if(t!==null&&t<=n&&n-t<7*Np)r.push(e.fork?{text:Lp(e.name,` aboard`),tone:`new`,at:t,url:e.url,_repo:a,_rank:3}:{text:Lp(e.name,`: new world`),tone:`new`,at:t,url:e.url,_repo:a,_rank:3});else if(i!==null&&i<=n&&!e.fork&&n-i<7*Np)r.push({text:Lp(e.name,` pushed`),tone:`info`,at:i,url:e.url,_repo:a,_rank:2});else if(i!==null&&i<=n&&!e.fork){let t=Math.floor((n-i)/Np);t>=7&&t<=60&&r.push({text:Lp(e.name,` quiet `+t+`d`),tone:`warn`,at:i,url:e.url,_repo:a,_rank:1})}}let a=e&&e.account&&e.account.following,o=Rp(e&&e.built);Number.isFinite(a)&&a>0&&r.push({text:a+` systems followed`,tone:`info`,at:o!==null&&o<=n?o:n});let s=t&&t.accounts,c=s&&s.get&&s.get(t.root);if(c&&t.repos)for(let e of c.follows||[]){let i=s.get(e),a=null;for(let e of i&&i.own||[]){let r=t.repos.get(e),i=r&&Rp(r.pushed);i!=null&&i<=n&&(!a||i>a.at)&&(a={at:i,repo:r})}a&&n-a.at<14*Np&&r.push({text:Fp(e+` shipped `+a.repo.n),tone:`new`,at:a.at,url:a.repo.url,_repo:a.repo.full,_rank:3})}return r}function Bp(e,t){let n=new Map;for(let r of e){if(!r||typeof r.text!=`string`||!Number.isFinite(r.at)||r.at>t)continue;let e=r._repo?`r:`+String(r._repo).toLowerCase():`t:`+r.text,i=n.get(e),a=r._rank||0;(!i||a>(i._rank||0)||a===(i._rank||0)&&r.at>i.at)&&n.set(e,r)}let r=[...n.values()].sort((e,t)=>t.at-e.at).slice(0,kp-Pp.length).map(e=>({text:e.text,tone:e.tone,at:e.at,...e.url?{url:e.url}:{}}));for(let e of Pp)r.push({text:e,tone:`info`,at:0});return r}function Vp(e){let t=[];if(!Array.isArray(e))return t;for(let n of e)try{let e=Rp(n.created_at),r=n.repo&&n.repo.name;if(e===null||!r)continue;let i=String(r).split(`/`).pop(),a=`https://github.com/`+r,o=n.payload||{};if(n.type===`PushEvent`)t.push({text:Lp(i,` pushed`),tone:`info`,at:e,url:a,_repo:r,_rank:2});else if(n.type===`CreateEvent`&&o.ref_type===`repository`)t.push({text:Lp(i,`: new world`),tone:`new`,at:e,url:a,_repo:r,_rank:3});else if(n.type===`CreateEvent`&&o.ref_type===`branch`)t.push({text:Lp(i,`: new moon`),tone:`new`,at:e,url:a,_repo:r,_rank:3});else if(n.type===`ForkEvent`){let n=o.forkee&&o.forkee.name||i;t.push({text:Lp(n,` aboard`),tone:`new`,at:e,url:o.forkee&&o.forkee.html_url||a,_repo:o.forkee&&o.forkee.full_name,_rank:3})}else if(n.type===`WatchEvent`)t.push({text:Lp(i,` tracked`),tone:`info`,at:e,url:a,_repo:r,_rank:1});else if(n.type===`ReleaseEvent`){let n=o.release&&o.release.tag_name;t.push({text:Lp(i,n?` `+String(n).slice(0,8):` released`),tone:`new`,at:e,url:a,_repo:r,_rank:3})}}catch{}return t}function Hp({home:e,galaxy:t,onUpdate:n,onPoll:r,intervalMs:i=3e5,login:a=`Ramnet-Lab`}={}){let o=Mp,s=[],c=i,l=null,u=null,d=!1,f=Date.now();function p(){let r=Date.now(),i=zp(e,t,r);try{typeof n==`function`&&n(Bp(i.concat(s),r))}catch{}}async function m(){if(l=null,!d){try{let e=await globalThis.fetch(`https://api.github.com/users/`+encodeURIComponent(a)+`/events/public?per_page=30`,{headers:{Accept:`application/vnd.github+json`}});if(!e.ok)throw Error(`HTTP `+e.status);let t=await e.json();if(!Array.isArray(t))throw Error(`bad payload`);s=Vp(t),c=i,f=Date.now(),d||p()}catch{c=Math.min(o,c*2)}d||(l=setTimeout(m,c))}}return p(),l=setTimeout(m,i),u=setInterval(()=>{try{typeof r==`function`&&r(Math.floor((Date.now()-f)/1e3))}catch{}},1e3),{stop(){d=!0,l&&clearTimeout(l),u&&clearInterval(u),l=u=null}}}var Up=`https://ramnet-lab.github.io/graph.json`,Wp=`/graph.json`,Gp=`./data/graph.json`,Kp=`./data/galaxy-home.json`,qp=`ru-systems`,Jp=8,Yp=4;async function Xp(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),t);try{let t=await fetch(e,{signal:r.signal,cache:n||`default`});if(!t.ok)throw Error(`HTTP `+t.status+` for `+e);return await t.json()}finally{clearTimeout(i)}}var Zp=class extends Map{get(e){let t=super.get(e);return typeof t==`string`&&(t=JSON.parse(t),super.set(e,t)),t}*values(){for(let e of this.keys())yield this.get(e)}*entries(){for(let e of this.keys())yield[e,this.get(e)]}[Symbol.iterator](){return this.entries()}forEach(e,t){for(let[n,r]of this.entries())e.call(t,r,n,this)}};function Qp(e,t,n=6e4){let r=new URL(e,document.baseURI).href,i=performance.now(),a=async()=>{let e=await Xp(r,n,t);return{root:e.root,built:e.built,accounts:e.accounts||{},repos:new Map(Object.entries(e.repos||{})),count:Object.keys(e.accounts||{}).length,timing:{worker:!1,fetchParseMs:performance.now()-i}}},o;try{o=new Worker(new URL(new URL(`graphWorker-ou4uDj40.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return a()}return new Promise((e,s)=>{let c=setTimeout(()=>{o.terminate(),s(Error(`timeout for `+r))},n),l=()=>{clearTimeout(c),o.terminate()};o.onmessage=t=>{l();let n=t.data;n.ok?(n.timing.worker=!0,n.timing.totalMs=performance.now()-i,e(n)):s(Error(n.error))},o.onerror=t=>{t.preventDefault(),l(),a().then(e,s)},o.postMessage({id:1,url:r,cache:t})})}function $p(e){let t=e.split(`/`);return{n:t[1]||e,full:e,sg:0,lang:null,d:``,owner:t[0],db:`main`,url:`https://github.com/`+e,by:[],b:[],nb:0,stub:!0}}function em(e,t){let n=(Array.isArray(e.b)?e.b:[]).filter(e=>typeof e==`string`||typeof e==`number`).map(String),r=Number.isFinite(e.nb)?e.nb:null;return{...e,starred:!!t,name:e.n||e.name||(e.full?e.full.split(`/`)[1]:``),description:e.d||e.description||``,language:e.lang||e.language||null,stars:e.sg||e.stars||0,fork:!!e.fork,archived:!!e.archived,branches:n,branchCount:r===null?e.stub?0:null:Math.max(r,n.length),moons:n.slice()}}function tm(e,t){return[...new Set(t||[])].filter(t=>typeof t==`string`&&t&&t!==e)}function nm(e){let t=new Map(Object.entries(e.accounts||{})),n=new Zp(Object.entries(e.repos||{})),r=new Map;for(let e of t.values())e.c!==void 0&&e.c!==null&&r.set(e.c,(r.get(e.c)||0)+1);function i(e,t){return em(n.get(e)||$p(e),t)}function a(e){let n=t.get(e);if(!n)return null;let r=new Set,a=[];for(let e of n.top||[])r.has(e)||(r.add(e),a.push(i(e,!0)));for(let e of n.own||[])r.has(e)||(r.add(e),a.push(i(e,!1)));if(!s.full&&n.wh)return{account:n,planets:a,wormholes:tm(e,n.wh).slice(0,Jp),uncharted:tm(e,n.un).slice(0,Yp),communities:n.whc||{}};let o=tm(e,n.follows),c=o.filter(e=>t.has(e));return c.sort((e,n)=>(t.get(n).fw||0)-(t.get(e).fw||0)),{account:n,planets:a,wormholes:c.slice(0,Jp),uncharted:o.filter(e=>!t.has(e)).slice(0,Yp)}}function o(e){let r=String(e||``).trim().toLowerCase();if(!r)return[];let i=[],a=[],o=[];for(let e of t.values())e.login.toLowerCase().includes(r)?a.push(e):e.name&&e.name.toLowerCase().includes(r)&&o.push(e);for(let e of a)i.push({type:`account`,login:e.login,name:e.name});for(let e of o)i.push({type:`account`,login:e.login,name:e.name});if(i.length<20){for(let e of n.keys())if(e.toLowerCase().includes(r)&&i.push({type:`repo`,full:e,owner:n.get(e).owner}),i.length>=20)break}return i.slice(0,20)}let s={root:e.root,built:e.built,accounts:t,repos:n,communities:r,system:a,search:o,full:!0,total:t.size,ensureFull:()=>Promise.resolve(s),onFull:()=>{},onChange:()=>{},refresh:()=>Promise.resolve(s)};return s}function rm(e){let t=new Map;for(let n of e.values())n.c!==void 0&&n.c!==null&&t.set(n.c,(t.get(n.c)||0)+1);return t}var im=e=>qp+(e&&e.site?`-site`:``);function am(e){let t=0;try{t=Number(localStorage.getItem(im(e)))||0}catch{}return t>0?t:e.total}function om(e,{site:t=!1}={}){let n=nm({root:e.root,built:e.built,accounts:e.accounts,repos:e.repos}),r=new Set(n.accounts.keys()),i=new Set(n.repos.keys()),a=[],o=[],s=t?[Wp,Gp,Up]:[Gp,Up],c=new Set,l=new Set,u=null,d=Promise.resolve();n.full=!1,n.site=t,n.total=e.totals&&e.totals.systems||n.accounts.size,t&&(n.total=am(n)),n.onFull=e=>{n.full?e():a.push(e)},n.onChange=e=>{o.push(e)};function f(e,t){let s=performance.now(),u=[...n.accounts.keys()].filter(t=>!r.has(t)&&!c.has(t)&&!(t in e.accounts)).map(e=>[e,n.accounts.get(e)]),d=[...n.repos.keys()].filter(t=>!i.has(t)&&!l.has(t)&&!e.repos.has(t)).map(e=>[e,n.repos.get(e)]);n.accounts.clear(),n.repos.clear();for(let t in e.accounts)n.accounts.set(t,e.accounts[t]);for(let[t,r]of e.repos)n.repos.set(t,r);c=new Set(n.accounts.keys()),l=new Set(n.repos.keys());for(let[e,t]of u)n.accounts.set(e,t);for(let[e,t]of d)n.repos.set(e,t);n.communities.clear();for(let[e,t]of rm(n.accounts))n.communities.set(e,t);n.root=e.root||n.root,n.built=e.built||n.built,n.source=t,n.total=e.count,n.timing={...e.timing,mergeMs:performance.now()-s};let f=!n.full;n.full=!0;try{localStorage.setItem(im(n),String(n.total))}catch{}if(f)for(let e of a.splice(0))try{e()}catch{}for(let e of o)try{e()}catch{}}return n.ensureFull=()=>n.full?Promise.resolve(n):u||(u=(async()=>{let e;for(let t of s)try{return f(await Qp(t),t===Wp?`site`:t===Up?`live`:`snapshot`),n}catch(t){e=t}throw e})(),u.catch(()=>{u=null}),u),n.refresh=(e,{canApply:t=()=>!0}={})=>{let r=async()=>{if(n.full||await n.ensureFull(),e&&e===n.built)return n;let r=await Qp(s[0],`no-cache`);if(r.built&&r.built===n.built&&r.count===n.total)return n;for(;!t();)await new Promise(e=>setTimeout(e,250));return f(r,n.source),n};return d=d.then(r,r),d},n}async function sm({site:e=!1}={}){try{let t=om(await Xp(Kp,12e3),{site:e});return t.source=`slice`,e&&(window.requestIdleCallback||(e=>setTimeout(e,1500)))(()=>t.ensureFull().catch(()=>{}),{timeout:4e3}),t}catch{}let t,n=`snapshot`;try{t=await Xp(e?Wp:Gp,12e3),e&&(n=`site`)}catch{t=await Xp(Up,12e3),n=`live`}let r=nm(t);return r.source=n,r}function cm(e,t,n){let r=Error(n);if(r.code=t,t===`rate_limited`){let t=Number(e.headers.get(`X-RateLimit-Reset`)),n=Number(e.headers.get(`Retry-After`));r.resetAt=t?new Date(t*1e3):n?new Date(Date.now()+n*1e3):null}return r}async function lm(e){let t=await fetch(e,{headers:{Accept:`application/vnd.github+json`}});if(t.status===403||t.status===429)throw cm(t,`rate_limited`,`GitHub rate limit reached`);if(t.status===404)throw cm(t,`not_found`,`Account not found`);if(!t.ok)throw Error(`GitHub `+t.status);return t.json()}async function um(e){let t=encodeURIComponent(e),n=await lm(`https://api.github.com/users/`+t),r=await lm(`https://api.github.com/users/`+t+`/repos?sort=pushed&per_page=16`),i=await lm(`https://api.github.com/users/`+t+`/following?per_page=30`).catch(()=>[]);return{account:{login:n.login,name:n.name,bio:n.bio||``,av:n.avatar_url,fw:n.followers,fg:n.following,rp:n.public_repos,org:n.type===`Organization`,follows:Array.isArray(i)?i.map(e=>e&&e.login).filter(Boolean):[],top:[],own:r.map(e=>e.full_name),depth:null,c:null},planets:r.map(e=>em({n:e.name,full:e.full_name,sg:e.stargazers_count,lang:e.language||null,d:e.description||``,owner:e.owner.login,db:e.default_branch,url:e.html_url,homepage:e.homepage||``,topics:e.topics||[],size:e.size||0,forks:e.forks_count||0,fork:!!e.fork,archived:!!e.archived,by:[],b:e.default_branch?[e.default_branch]:[],nb:null},!1)),wormholes:[],uncharted:[]}}function dm(e,t){let n=t.account;e.accounts.set(n.login,n);for(let n of t.planets){let t={...n};for(let e of[`starred`,`moons`,`name`,`description`,`language`,`stars`,`branches`,`branchCount`])delete t[e];e.repos.set(n.full,t)}return e.system(n.login)}function fm(e){let t=e&&e.resetAt instanceof Date&&!isNaN(e.resetAt)?e.resetAt:null;return t?`GitHub's hourly limit is reached. Try this system again after `+t.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`})+`.`:`GitHub's hourly limit is reached. Try this system again later.`}var pm=e=>(e||0).toLocaleString(`en-US`),mm=class{constructor({el:e,galaxy:r,callbacks:i={}}){this.el=e,this.galaxy=r,this.cb=i,this.root=r.accounts.get(r.root)||null,this.active=!1,this.selected=null,this.results=[],this.resIndex=0,this.yaw=.5,this.elev=Math.asin(.42),this.zoom=1,this.pan=[0,0],this.dpr=1,this.w=0,this.h=0,this.screen=null,this._fontsReady=!1,this._index(),e.innerHTML=`
<canvas data-c aria-label="Galaxy chart"></canvas>
<div class="mark"><h1>Galaxy chart</h1><p>Every account in ${n(r.root)}'s network. Pick one to travel there.</p></div>
<div class="topright">
 <div class="reads"><div class="r"><span class="lbl">Systems</span><span class="val" data-systems>${pm(r.total||r.accounts.size)}</span></div><div class="r"><span class="lbl">Wormholes from home</span><span class="val" data-worms>${pm(this.wormholes.size)}</span></div></div>
 <div class="tools"><button type="button" class="hidebtn" data-close><span class="txt">Close chart</span><kbd>G</kbd></button></div>
</div>
<div class="panel find"><label class="search">${t(`search`)}<input type="text" data-q placeholder="Find an account" aria-label="Find an account" autocomplete="off" spellcheck="false"></label><div class="res" data-res></div></div>
<aside class="panel card" hidden data-card></aside>
<div class="loading" role="status" aria-live="polite" hidden data-loading></div>
<div class="legend"><span><i style="width:7px;height:7px;background:#f2f1ee;border-radius:50%"></i>Home</span><span><i style="width:22px;height:1px;background:rgba(242,241,238,.5)"></i>Wormhole</span><span><i style="width:4px;height:4px;background:rgba(242,241,238,.5);border-radius:50%"></i>Uncharted system</span></div>`,this.canvas=e.querySelector(`[data-c]`),this.ctx=this.canvas.getContext(`2d`),this.$q=e.querySelector(`[data-q]`),this.$res=e.querySelector(`[data-res]`),this.$card=e.querySelector(`[data-card]`),this.$loading=e.querySelector(`[data-loading]`),this.$systems=e.querySelector(`[data-systems]`),this.$worms=e.querySelector(`[data-worms]`),e.querySelector(`[data-close]`).addEventListener(`click`,()=>this.cb.onClose&&this.cb.onClose()),this.$q.addEventListener(`input`,()=>this._search()),this.$q.addEventListener(`keydown`,e=>{e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),this.results.length&&(this.resIndex=(this.resIndex+(e.key===`ArrowDown`?1:this.results.length-1))%this.results.length,this._renderResults())):e.key===`Enter`?this.results[this.resIndex]&&this.select(this.results[this.resIndex].login):e.key===`Escape`&&(e.stopPropagation(),this.$q.blur())}),this.$res.addEventListener(`click`,e=>{let t=e.target.closest(`[data-l]`);t&&this.select(t.dataset.l)}),this.$card.addEventListener(`click`,e=>{e.target.closest(`[data-travel]`)&&this.selected&&this.cb.onTravel&&this.cb.onTravel(this.selected)});let a=null;this.canvas.addEventListener(`pointerdown`,e=>{a={x:e.clientX,y:e.clientY,moved:0},this.canvas.setPointerCapture(e.pointerId),this.canvas.classList.add(`drag`)}),this.canvas.addEventListener(`pointermove`,e=>{if(!a)return;let t=e.clientX-a.x,n=e.clientY-a.y;a.x=e.clientX,a.y=e.clientY,a.moved+=Math.abs(t)+Math.abs(n),this.yaw+=t*.006,this.elev=Math.min(1.45,Math.max(.1,this.elev-n*.005)),this.redraw()}),this.canvas.addEventListener(`pointerup`,e=>{if(!a)return;let t=a.moved;a=null,this.canvas.classList.remove(`drag`),t<4&&this._pick(e)}),this.canvas.addEventListener(`pointercancel`,()=>{a=null,this.canvas.classList.remove(`drag`)}),this.canvas.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom=Math.min(8,Math.max(.5,this.zoom*Math.exp(-e.deltaY*.0012))),this.redraw()},{passive:!1}),r.onChange&&r.onChange(()=>this.refresh()),this._ro=new ResizeObserver(()=>{this.active&&(this._size(),this.redraw())}),this._ro.observe(e),document.fonts&&document.fonts.load?Promise.all([document.fonts.load(`600 13px Barlow`),document.fonts.ready]).then(()=>{this._fontsReady=!0,this.redraw()}).catch(()=>{this._fontsReady=!0}):this._fontsReady=!0}_index(){let e=this.galaxy;this.root=e.accounts.get(e.root)||null;let t=this.root?(this.root.follows||[]).filter(t=>e.accounts.has(t)):[];this.wormholes=new Set(t),this.pts=[...e.accounts.values()].filter(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)),this.m=this.pts.map(e=>Math.log10((e.fw||0)+1)),this.at=new Map(this.pts.map((e,t)=>[e.login,t]));let n=new Map;this.pts.forEach((e,t)=>{let r=Math.round(Math.min(.9,.12+this.m[t]*.13)*50);n.has(r)||n.set(r,[]),n.get(r).push(t)}),this.groups=[...n].map(([e,t])=>({style:`rgba(242,241,238,${(e/50).toFixed(2)})`,idx:Int32Array.from(t)})),this.screen=null}refresh(){this._index(),this.$systems&&(this.$systems.textContent=pm(this.galaxy.total||this.galaxy.accounts.size)),this.$worms&&(this.$worms.textContent=pm(this.wormholes.size)),this.$loading.hidden=!0,this.$q.disabled=!1,this.$q.value.trim()&&this._search(),this.selected&&this.select(this.selected),this.redraw()}_needFull(){let e=this.galaxy;e.full||this._loadingFull||(this._loadingFull=!0,this.$loading.hidden=!1,this.$loading.innerHTML=`<span>Charting ${pm(am(e))} systems</span>`,e.ensureFull().then(()=>{this._loadingFull=!1,e.onChange||this.refresh()}).catch(()=>{this._loadingFull=!1,this.$loading.hidden=!1,this.$loading.innerHTML=`<span>The full chart could not load.</span><button type="button" data-retry>Try again</button>`,this.$loading.querySelector(`[data-retry]`).addEventListener(`click`,()=>this._needFull())}))}destroy(){this._ro.disconnect()}setActive(e){this.active=e,e&&(this._size(),this.redraw(),this._needFull())}_size(){let e=window.devicePixelRatio||1,t=this.el.clientWidth,n=this.el.clientHeight;t&&n&&(this.dpr=e,this.w=t,this.h=n,this.canvas.width=Math.round(t*e),this.canvas.height=Math.round(n*e))}_search(){let e=this.$q.value;if(e.trim()&&this._needFull(),!e.trim())this.results=[];else{let t=e.trim().toLowerCase(),n=this.galaxy.search(e).filter(e=>e.type===`account`).map(e=>({login:e.login,fw:(this.galaxy.accounts.get(e.login)||{}).fw||0,byLogin:e.login.toLowerCase().includes(t)})),r=(e,t)=>t.fw-e.fw;this.results=[...n.filter(e=>e.byLogin).sort(r),...n.filter(e=>!e.byLogin).sort(r)].slice(0,8)}this.resIndex=0,this._renderResults()}_renderResults(){this.$q.value.trim()?this.$res.innerHTML=this.results.length?this.results.map((e,t)=>`<button type="button" data-l="${n(e.login)}"${t===this.resIndex?` class="sel"`:``}>${n(e.login)}<span>${pm(e.fw)}</span></button>`).join(``):`<div class="none">No account matches.</div>`:this.$res.innerHTML=``}select(e){let r=e?this.galaxy.accounts.get(e):null;if(this.selected=r?e:null,!r){this.$card.hidden=!0,this.redraw();return}let i=e===this.galaxy.root?`Home system`:this.wormholes.has(e)?`Wormhole from home, 1 jump`:`Uncharted system`,a=(r.top||[]).length+(r.own||[]).length;this.$card.innerHTML=`
<h2>${n(r.login)}</h2><div class="lang">${i}</div>
<div class="grid">
 <div><div class="lbl">Followers</div><div class="val">${pm(r.fw)}</div></div>
 <div><div class="lbl">Planets</div><div class="val">${pm(a)}</div></div>
 <div><div class="lbl">Follows</div><div class="val">${pm(r.fg??(r.follows||[]).length)}</div></div>
 <div><div class="lbl">Public repos</div><div class="val">${pm(r.rp)}</div></div>
</div>
<div class="acts"><button type="button" class="btn pri" data-travel>${t(`nav`)}Travel through the wormhole</button></div>`,this.$card.hidden=!1,this.redraw()}_project(e){let t=Math.cos(this.yaw),n=Math.sin(this.yaw),r=e.x*t-e.y*n,i=e.x*n+e.y*t,a=560*Math.min(this.w/1440,this.h/900)*this.zoom,o=Math.sin(this.elev),s=1.7*Math.cos(this.elev);return[this.w/2+r*a+this.pan[0],this.h*.5222+i*a*o-e.z*a*s+this.pan[1]]}redraw(){if(!this.active||!this.w)return;let e=this.ctx;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.w,this.h);let t=this.pts.length,n=this.screen&&this.screen.length===t*2?this.screen:this.screen=new Float32Array(t*2),r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=560*Math.min(this.w/1440,this.h/900)*this.zoom,o=Math.sin(this.elev),s=1.7*Math.cos(this.elev),c=this.w/2+this.pan[0],l=this.h*.5222+this.pan[1];for(let e=0;e<t;e++){let t=this.pts[e];n[e*2]=c+(t.x*r-t.y*i)*a,n[e*2+1]=l+(t.x*i+t.y*r)*a*o-t.z*a*s}let u=this.w,d=this.h;for(let t of this.groups){e.fillStyle=t.style,e.beginPath();for(let r of t.idx){let t=n[r*2],i=n[r*2+1],a=.6+this.m[r]*.32;t<-a||i<-a||t>u+a||i>d+a||(e.moveTo(t+a,i),e.arc(t,i,a,0,7))}e.fill()}let f=e=>this.at.has(e)?this.at.get(e):-1;if(this.root){let t=f(this.root.login);if(t>=0){let r=n[t*2],i=n[t*2+1];e.strokeStyle=`rgba(242,241,238,.32)`,e.lineWidth=.8;for(let t of this.wormholes){let a=f(t);a<0||(e.beginPath(),e.moveTo(r,i),e.lineTo(n[a*2],n[a*2+1]),e.stroke())}e.fillStyle=`#f2f1ee`,e.beginPath(),e.arc(r,i,3.5,0,7),e.fill(),this._fontsReady&&(e.font=`600 13px 'Barlow', sans-serif`,e.fillText(this.root.login,r+10,i+4))}}if(this.selected&&this.selected!==(this.root&&this.root.login)){let t=f(this.selected);if(t>=0){let r=n[t*2],i=n[t*2+1];e.strokeStyle=`#f2f1ee`,e.lineWidth=1,e.beginPath(),e.arc(r,i,10,0,7),e.stroke(),e.fillStyle=`#f2f1ee`,this._fontsReady&&(e.font=`600 13px 'Barlow', sans-serif`,e.fillText(this.selected,r+16,i+4))}}}_pick(e){let t=this.canvas.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=this.screen;if(!i)return;let a=-1,o=144;for(let e=0;e<this.pts.length;e++){let t=(i[e*2]-n)**2+(i[e*2+1]-r)**2;t<o&&(o=t,a=e)}a>=0&&this.select(this.pts[a].login)}},hm=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function gm(e){let t=new Date(e);return isNaN(t)?``:`${t.getUTCDate()} ${hm[t.getUTCMonth()]} ${t.getUTCFullYear()}`}function _m(e){let t=Math.max(0,e||0),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}:${i.toFixed(2).padStart(5,`0`)}`}var vm=`ru-theme`;function ym(e){return Object.entries(_d).filter(([,t])=>t.kind===e).map(([e,t])=>`<button type="button" data-track="${n(e)}" aria-pressed="${e===`immersed`?`true`:`false`}">${n(t.label)}</button>`).join(``)}var bm=class{constructor({root:e,home:n,galaxy:r,callbacks:i={},input:a=null}){this.root=e,this.input=a,this._held=new Map,this._keyRefs=new Map,this._touch=!!(a&&a.touch),this.home=n,this.galaxy=r,this.cb=i,this.repos=n.repos||[],this.byName=new Map(this.repos.map(e=>[e.name,e])),this.mode=`explore`,this._hidden=!1,this.selected=null,this.segment=`orig`,this.query=``,this.spin=.94,this._last={},this.musicOn=!0,this.track=`immersed`,this.view=`explore`,this.login=`Ramnet-Lab`,this._lostTimer=0;let o=this.el=document.createElement(`div`);o.className=`ru-ui`,o.dataset.mode=`explore`;let s=this.repos.filter(e=>!e.fork).length,c=this.repos.length-s;o.innerHTML=`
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
    <button type="button" class="hidebtn" data-a="hide" aria-label="Hide interface">${t(`eyeoff`)}<span class="txt">Hide interface</span><kbd>H</kbd></button>
   </div>
  </div>
  <div class="sheet">
   <div class="grab"></div>
   <aside class="panel card" hidden data-card></aside>
   <aside class="panel list">
    <header><span class="lbl" data-listlbl>Bodies in orbit</span><span data-count>${this.repos.length}</span></header>
    <label class="search">${t(`search`)}<input type="text" data-search placeholder="Find a project" aria-label="Find a project" autocomplete="off" spellcheck="false"></label>
    <div class="seg"><button type="button" class="on" data-seg="orig">Original <span data-n="orig">${s}</span></button><button type="button" data-seg="fork">Forks <span data-n="fork">${c}</span></button></div>
    <div class="rows" data-rows></div>
   </aside>
  </div>
  <div class="spin"><div class="top"><span class="lbl">Black hole spin</span><span class="val" data-spinval>a 0.94</span></div>
   <div class="track"><input type="range" min="0" max="0.998" step="0.001" value="0.94" data-spin aria-label="Black hole spin"></div>
   <div class="tk"><span>0</span><span>0.5</span><span>0.998</span></div></div>
 </div>
 <div class="lostscreen"><div class="lostc">
  <h3>Past the event horizon</h3><p>Your ship clock stopped at</p><div class="clock" data-lostclock>00:00:00.00</div>
  <div class="sub">Outside, that moment never arrives.</div>
  <button type="button" class="btn pri" data-a="return">Return to the start orbit<kbd>Space</kbd></button>
  <div class="sub" style="margin-top:12px" data-lostcount>Returning in 5 s</div></div></div>
 <div class="chart" data-chart></div>
</div>
 <aside class="panel snd" data-snd id="ru-snd" aria-label="Sound">
  <div class="srow"><span class="lbl">Sound</span><button type="button" class="tog" data-a="soundmute" aria-pressed="true">On</button></div>
  <div class="srow"><span class="lbl">Music</span><button type="button" class="tog" data-a="music" aria-pressed="true">On</button></div>
  <div class="tracks" role="group" aria-label="Track">${ym(`file`)}</div>
  <div class="subhead">SoundCloud</div>
  <div class="tracks" role="group" aria-label="SoundCloud tracks">${ym(`soundcloud`)}</div>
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
</div>`,e.appendChild(o);let l=e=>o.querySelector(e);this.$={snd:l(`[data-snd]`),soundmute:l(`[data-a=soundmute]`),hotkeys:l(`[data-hotkeys]`),dist:l(`[data-r=dist]`),clock:l(`[data-r=clock]`),card:l(`[data-card]`),rows:l(`[data-rows]`),search:l(`[data-search]`),count:l(`[data-count]`),spin:l(`[data-spin]`),spinval:l(`[data-spinval]`),theme:l(`[data-a=theme]`),lostclock:l(`[data-lostclock]`),lostcount:l(`[data-lostcount]`),controls:l(`[data-a=controls]`),sound:l(`[data-a=sound]`),sndhost:l(`[data-sndhost]`),music:l(`[data-a=music]`),vol:l(`[data-vol]`),msnote:l(`[data-msnote]`),nOrig:l(`[data-n=orig]`),nFork:l(`[data-n=fork]`),home:l(`[data-a=home]`),holo:l(`[data-a=holo]`),skip:l(`[data-a=skip]`),verr:l(`[data-verr]`),mark:l(`[data-mark]`),bodies:l(`[data-bodies]`),lbl:l(`[data-listlbl]`)},this.chart=new mm({el:l(`[data-chart]`),galaxy:r,home:n,callbacks:{onTravel:e=>{this._toggleGalaxy(!1),this.cb.onTravel&&this.cb.onTravel(e)},onClose:()=>this._toggleGalaxy(!1)}});let u=null;try{u=localStorage.getItem(vm)}catch{}u!==`light`&&u!==`dark`&&(u=`dark`),this._applyTheme(u),o.addEventListener(`click`,e=>this._click(e)),this.$.search.addEventListener(`input`,()=>{this.query=this.$.search.value,this._renderList()}),this.$.search.addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.$.search.blur(),e.stopPropagation())}),this.$.spin.addEventListener(`input`,()=>this._setSpin(parseFloat(this.$.spin.value),!0)),this._setSpin(this.spin,!1),this.$.vol.addEventListener(`input`,()=>this._setVol(parseFloat(this.$.vol.value),!0)),this._setVol(parseFloat(this.$.vol.value),!1),this._key=e=>this._onKey(e),window.addEventListener(`keydown`,this._key),this._bindHold(),this.setTouch(this._touch),this.setLabels(!0);let d=!0;try{d=localStorage.getItem(`ru.keys`)!==`0`}catch{}this.setKeys(d),this._out=e=>{this.$.snd.classList.contains(`open`)&&!this.$.snd.contains(e.target)&&!this.$.sound.contains(e.target)&&this.setSoundPanel(!1,!1)},window.addEventListener(`pointerdown`,this._out,!0),this._renderList(),document.fonts&&document.fonts.ready.then(()=>this.chart.redraw())}setTouch(e){this._touch=!!e,this.el.dataset.touch=e?`on`:`off`,e||this._releaseAll(),this._renderKeys()}_bindHold(){let e={thrust:[`KeyW`],boost:[`KeyW`,`ShiftLeft`],reverse:[`KeyS`]},t=this.el.querySelector(`[data-thrust]`);this.$.thrust=t;let n=(t,n)=>{let r=t.dataset.hold;if(!this._held.has(r)&&this.input){this._held.set(r,n),t.setAttribute(`aria-pressed`,`true`);for(let t of e[r]){let e=this._keyRefs.get(t)||0;this._keyRefs.set(t,e+1),e||this.input.keys.add(t)}}},r=t=>{let n=t.dataset.hold;if(this._held.has(n)){this._held.delete(n),t.setAttribute(`aria-pressed`,`false`);for(let t of e[n]){let e=(this._keyRefs.get(t)||1)-1;e>0?this._keyRefs.set(t,e):(this._keyRefs.delete(t),this.input&&this.input.keys.delete(t))}}};this._releaseAll=()=>{for(let e of t.querySelectorAll(`[data-hold]`))r(e)};for(let e of t.querySelectorAll(`[data-hold]`)){e.addEventListener(`pointerdown`,t=>{t.preventDefault();try{e.setPointerCapture(t.pointerId)}catch{}n(e,t.pointerId)});let t=t=>{this._held.get(e.dataset.hold)===t.pointerId&&r(e)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`lostpointercapture`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}window.addEventListener(`blur`,()=>this._releaseAll())}_renderKeys(){let e=this.view,t=this._hidden?`Show interface`:`Hide interface`;if(this._touch){let t=e===`explore`?[`Drag: look around`,`Pinch: fly forward or back`,`Two fingers: slide`,`Tap a planet: open it`]:[e===`chase`?`Drag: steer`:`Drag: look around`,`Hold Thrust, Boost or Reverse to fly`,`Tap a planet: open it`];this.$.hotkeys.replaceChildren();for(let e of t.filter(Boolean)){let t=document.createElement(`span`);t.className=`l g`,t.textContent=e,this.$.hotkeys.appendChild(t)}return}let n=(e===`explore`?[[[`WASD`],`Move`],[[`Q`,`E`],`Down and up`],[[`Drag`],`Look`],[[`F`],`Fly to selected`],[[`L`],`Labels`,`labels`],[[`O`],`Holo HUD`,`holo`],[[`C`],`Board the ship`],[[`G`],`Galaxy chart`],[[`H`],t],[[`K`],`Hide keys`]]:[[[`W`],`Thrust`],[[`S`],`Reverse thrust`],[[`Shift`],`Afterburner`],e===`chase`?[[`Arrows`,`Mouse`],`Steer`]:[[`Arrows`],`Steer`],e===`cockpit`?[[`Mouse`],`Look around`]:null,[[`A`,`D`],`Roll`],[[`L`],`Labels`,`labels`],[[`O`],`Holo HUD`,`holo`],e===`cockpit`?null:[[`1`,`2`,`3`],`Views`],[[`G`],`Galaxy chart`],[[`H`],t],[[`K`],`Hide keys`]]).filter(Boolean),r=this.$.hotkeys;r.replaceChildren();for(let[e,t,i]of n){let n=document.createElement(`span`);n.className=`k`;for(let t of e){let e=document.createElement(`kbd`);e.textContent=t,n.appendChild(e)}let a=document.createElement(`span`);a.className=`l`,a.textContent=t,i&&(a.dataset.k=i),r.append(n,a)}}setKeys(e,t=!0){if(this.el.dataset.keys=e?`on`:`off`,t)try{localStorage.setItem(`ru.keys`,e?`1`:`0`)}catch{}}setZoom(e){let t=e?`on`:`off`;this.el.dataset.zoom!==t&&(this.el.dataset.zoom=t)}setSoundPanel(e,t=!0){e=!!e,e!==this.$.snd.classList.contains(`open`)&&(this.$.snd.classList.toggle(`open`,e),this.$.sound.setAttribute(`aria-expanded`,e?`true`:`false`),e?this.$.soundmute.focus():t&&this.$.snd.contains(document.activeElement)&&this.$.sound.focus())}setHolo(e){this.el.dataset.holo=e?`on`:`off`,this.$.holo.setAttribute(`aria-pressed`,e?`true`:`false`)}setLabels(e){this.el.dataset.labels=e?`on`:`off`}get hidden(){return this._hidden}get theme(){return this.el.dataset.theme}destroy(){window.removeEventListener(`keydown`,this._key),window.removeEventListener(`pointerdown`,this._out,!0),clearInterval(this._lostTimer),this.chart.destroy(),this.el.remove()}setReadouts({distance:e,clockRate:t}){let n=e.toFixed(1),r=t.toFixed(3);n!==this._last.d&&(this._last.d=n,this.$.dist.textContent=n),r!==this._last.c&&(this._last.c=r,this.$.clock.textContent=r)}select(e,r){let i=e?this.byName.get(e):null;if(this.selected=i?i.name:null,this.el.classList.toggle(`has-sel`,!!i),!i){this.$.card.hidden=!0,this._markRows(),this._selReHide&&(this._selReHide=!1,this.setHidden(!0));return}!!i.fork!=(this.segment===`fork`)&&(this.segment=i.fork?`fork`:`orig`,this._renderList());let a=r||{},o=(e,t)=>Number.isFinite(e)?e.toFixed(t):`-`,s=gm(i.pushed||i.pushed_at),c=[i.fork?`Fork`:i.language,s?`pushed ${s}`:``].filter(Boolean).join(`, `),l=i.url||i.html_url,u=i.branches||[],d=Number.isFinite(i.branchCount)&&i.branchCount>u.length?` (${u.length} of ${i.branchCount})`:``;this.$.card.innerHTML=`
<h2>${n(i.name)}</h2>
<div class="lang">${n(c)}</div>
<p class="d">${n(i.description||`No description on GitHub.`)}</p>
<div class="grid">
 <div class="g1"><div class="lbl">Orbit radius</div><div class="val">${o(a.orbitRadius,1)}<small>M</small></div></div>
 <div class="g2"><div class="lbl">Clock rate there</div><div class="val">${o(a.clockRate,3)}</div></div>
 <div class="g3"><div class="lbl">Orbital speed</div><div class="val">${o(a.orbitalSpeed,3)}<small>c</small></div></div>
 <div class="g4"><div class="lbl">Stars</div><div class="val">${i.stars||0}</div></div>
</div>
${u.length?`<div class="moons"><span class="lbl">Branches, shown as moons${d}</span><ul>${u.map(e=>`<li>${n(e)}</li>`).join(``)}</ul></div>`:``}
<div class="acts">
 <button type="button" class="btn pri" data-a="fly">${t(`nav`)}<span class="long">Fly to ${n(i.name)}</span><span class="short">Fly to</span><kbd>F</kbd></button>
 <a class="btn" href="${n(l)}" target="_blank" rel="noopener">${t(`ext`)}<span class="long">Open on GitHub</span><span class="short">GitHub</span></a>
 ${i.homepage?`<a class="btn live" href="${n(i.homepage)}" target="_blank" rel="noopener">${t(`ext`)}Open live site</a>`:``}
</div>`,this.$.card.hidden=!1,this._markRows(!0)}setMode(e){e!==this.mode&&(this.mode===`galaxy`&&this.chart.setActive(!1),this.mode===`lost`&&clearInterval(this._lostTimer),this.mode=e,this.el.dataset.mode=e,e!==`ship`&&this._releaseAll&&this._releaseAll(),this._touch&&this.$&&this.$.hotkeys&&this._renderKeys(),e===`galaxy`&&this.chart.setActive(!0))}showLost({shipClock:e}){this._hidden&&(this._lostReHide=!0,this.setHidden(!1)),this.$.lostclock.textContent=_m(e),this.setMode(`lost`),clearInterval(this._lostTimer);let t=5;this.$.lostcount.textContent=`Returning in ${t} s`,this._lostTimer=setInterval(()=>{t--,t<=0?(clearInterval(this._lostTimer),this._return()):this.$.lostcount.textContent=`Returning in ${t} s`},1e3)}_return(){clearInterval(this._lostTimer),this.cb.onReturn&&this.cb.onReturn(),this._lostReHide&&(this._lostReHide=!1,this.setHidden(!0))}setHidden(e){e=!!e,e!==this._hidden&&(this._hidden=e,this.el.classList.toggle(`is-hidden`,e),this.$.hotkeys&&this._renderKeys(),this.$.controls.setAttribute(`aria-pressed`,e?`false`:`true`),e&&document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur(),this.cb.onHiddenChange&&this.cb.onHiddenChange(e))}_setVol(e,t){this.$.vol.parentElement.style.setProperty(`--p`,(e*100).toFixed(1)+`%`),t&&this.cb.onVolume&&this.cb.onVolume(e)}setMusic(e){this.musicOn=!!e,this.$.music.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.music.textContent=e?`On`:`Off`}setTrack(e){this.track=e;for(let t of this.el.querySelectorAll(`[data-track]`))t.setAttribute(`aria-pressed`,t.dataset.track===e?`true`:`false`)}setMusicError(e){this.$.msnote.hidden=!e}setSound(e){this.$.sound.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.soundmute.setAttribute(`aria-pressed`,e?`true`:`false`),this.$.soundmute.textContent=e?`On`:`Off`}setView(e){this.view=e,e===`explore`&&this._releaseAll(),this._renderKeys();for(let t of this.el.querySelectorAll(`[data-view]`))t.setAttribute(`aria-pressed`,t.dataset.view===e?`true`:`false`)}setSkip(e){this.$.skip.hidden=!e,!e&&document.activeElement===this.$.skip&&this.$.skip.blur()}setHomeVisible(e){this.$.home.hidden=!e}setTravelError(e){this.$.verr.textContent=e||``,this.$.verr.hidden=!e}setSystem(e,t){this.login=e,this.repos=t||[],this.byName=new Map(this.repos.map(e=>[e.name,e])),this.selected=null,this.query=``,this.$.search.value=``,this.segment=`orig`,this.$.card.hidden=!0,this.el.classList.remove(`has-sel`),this.$.bodies.textContent=this.repos.length,this.$.mark.textContent=`The public work of ${e}, in orbit around a spinning black hole.`,this._renderList()}revealForSelection(){this._hidden&&this.selected&&(this._selReHide=!0,this.setHidden(!1))}openChart(){this.mode!==`galaxy`&&this.mode!==`lost`&&(this._hidden&&(this._reHide=!0,this.setHidden(!1)),this._toggleGalaxy(!0))}_toggleGalaxy(e){e&&(this._chartFrom=this.mode===`ship`?`ship`:`explore`),this.setMode(e?`galaxy`:this._chartFrom||`explore`),this.cb.onGalaxyOpen&&this.cb.onGalaxyOpen(e),!e&&this._reHide&&(this._reHide=!1,this.setHidden(!0))}_applyTheme(e){this.el.dataset.theme=e,this.$.theme.innerHTML=t(e===`light`?`moon`:`sun`),this.$.theme.setAttribute(`aria-label`,e===`light`?`Switch to dark theme`:`Switch to light theme`)}setTheme(e){this._applyTheme(e);try{localStorage.setItem(vm,e)}catch{}this.cb.onThemeChange&&this.cb.onThemeChange(e)}_setSpin(e,t){this.spin=e,this.$.spin.value=e,this.$.spin.parentElement.style.setProperty(`--p`,(e/.998*100).toFixed(2)+`%`),this.$.spinval.textContent=`a `+e.toFixed(2),t&&this.cb.onSpin&&this.cb.onSpin(e)}setSpinValue(e){this._setSpin(e,!1)}_matches(e){let t=this.query.trim().toLowerCase();return!t||[e.name,e.description,e.language,...e.topics||[]].some(e=>e&&String(e).toLowerCase().includes(t))}_visible(){return this.repos.filter(e=>!!e.fork==(this.segment===`fork`)&&this._matches(e))}_renderList(){let e=this.repos.filter(e=>this._matches(e)),t=e.filter(e=>e.fork).length;this.$.nOrig.textContent=e.length-t,this.$.nFork.textContent=t,this.$.count.textContent=e.length;for(let e of this.el.querySelectorAll(`[data-seg]`))e.classList.toggle(`on`,e.dataset.seg===this.segment);let r=this._visible();this.$.rows.innerHTML=r.length?r.map(e=>`<button type="button" class="row${e.fork?` fork`:``}" data-name="${n(e.name)}"><b>${n(e.name)}</b><span>${n(e.language||``)}</span></button>`).join(``):`<div class="empty">No project matches.</div>`,this._markRows()}_markRows(e){for(let t of this.$.rows.querySelectorAll(`.row`)){let n=t.dataset.name===this.selected;t.classList.toggle(`sel`,n),n?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`),n&&e&&t.scrollIntoView({block:`nearest`})}}_step(e){let t=this._visible();if(!t.length)return;let n=t.findIndex(e=>e.name===this.selected);n=n<0?e>0?0:t.length-1:Math.min(t.length-1,Math.max(0,n+e)),this.cb.onSelect&&this.cb.onSelect(t[n].name)}_click(e){let t=e.target.closest(`[data-a],[data-seg],[data-track],[data-view],.row`);if(t){if(t.dataset.view)this.cb.onView&&this.cb.onView(t.dataset.view);else if(t.classList.contains(`row`))this.cb.onSelect&&this.cb.onSelect(t.dataset.name);else if(t.dataset.track)this.setTrack(t.dataset.track),this.cb.onTrack&&this.cb.onTrack(t.dataset.track);else if(t.dataset.seg)this.segment=t.dataset.seg,this._renderList();else switch(t.dataset.a){case`hide`:this.setHidden(!0);break;case`show`:this.setHidden(!1);break;case`music`:{let e=this.$.music.getAttribute(`aria-pressed`)!==`true`;this.setMusic(e),this.cb.onMusic&&this.cb.onMusic(e);break}case`controls`:this._selReHide=!1,this.setHidden(!this._hidden);break;case`sound`:this.setSoundPanel(!this.$.snd.classList.contains(`open`));break;case`soundmute`:{let e=this.$.soundmute.getAttribute(`aria-pressed`)!==`true`;this.setSound(e),this.cb.onSound&&this.cb.onSound(e);break}case`theme`:this.setTheme(this.theme===`light`?`dark`:`light`);break;case`fly`:this.selected&&this.cb.onFly&&this.cb.onFly(this.selected);break;case`return`:this._return();break;case`home`:this.cb.onHome&&this.cb.onHome();break;case`skip`:this.cb.onSkip&&this.cb.onSkip();break;case`holo`:this.cb.onHolo&&this.cb.onHolo(this.el.dataset.holo!==`on`)}}}_onKey(e){if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target,n=t&&t.tagName;if(n===`INPUT`&&t.type!==`range`||n===`TEXTAREA`||t&&t.isContentEditable)return;let r=e.key,i=n===`INPUT`&&t.type===`range`,a=n===`BUTTON`||n===`A`;r===`Escape`&&this.$.snd.classList.contains(`open`)?this.setSoundPanel(!1):this.mode===`lost`?r===` `&&!a&&(e.preventDefault(),this._return()):(r===`k`||r===`K`)&&!e.repeat?this.setKeys(this.el.dataset.keys!==`on`):r===`h`||r===`H`?e.repeat||(this._selReHide=!1,this.setHidden(!this._hidden)):(r===`g`||r===`G`)&&(this.mode===`explore`||this.mode===`ship`||this.mode===`galaxy`)?e.repeat||(this.mode===`galaxy`?this._toggleGalaxy(!1):this.openChart()):this.mode===`explore`?r===`Escape`?this.selected&&(this.select(null),this.cb.onSelect&&this.cb.onSelect(null)):(r===`f`||r===`F`)&&this.selected&&!e.repeat||r===`Enter`&&!a&&this.selected?this.cb.onFly&&this.cb.onFly(this.selected):r!==`ArrowDown`&&r!==`ArrowUp`||i||this._hidden||(e.preventDefault(),this._step(r===`ArrowDown`?1:-1)):this.mode===`galaxy`&&r===`Escape`&&this._toggleGalaxy(!1)}},xm=[246,243,236],Sm=[242,241,238],Cm=16,wm=5,Tm=2,Em=1024,Dm=12,Om=31,km=e=>`${e?400:600} 13px 'Barlow', sans-serif`,Am=`400 11px 'Martian Mono', monospace`,jm=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Mm=`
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
	let inkRgb = mix( vec3f( ${(xm[0]/255).toFixed(4)}, ${(xm[1]/255).toFixed(4)}, ${(xm[2]/255).toFixed(4)} ), vec3f( 0.47, 0.91, 1.0 ), tagData[ 1 ].z );
	for ( var i = 0u; i < n; i ++ ) {
		let o0 = ${Tm}u + i * ${wm}u;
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
		var org = vec2f( select( v2.z - ${Dm}.0, v2.z + ${Dm}.0 - wc, left ), v2.w - ${Dm}.0 );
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
`,Nm=(e,t)=>{let n=typeof OffscreenCanvas<`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`);return n.width=e,n.height=t,n},Pm=class{constructor({width:e=1280,height:t=720,dpr:n=1}={}){this.width=e,this.height=t,this.dpr=n,this.count=0,this.holo=!1,this.items=[],this.atlasInk=new R({label:`tag atlas ink`,width:Em,height:Em,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`]}),this.atlasShade=new R({label:`tag atlas shade`,width:Em,height:Em,format:`rgba8unorm`,usage:[`sample`,`copyDst`,`render`]}),this.atlasInk.getGPU(),this.atlasShade.getGPU(),this.buffer=new hr({label:`tag layer`,count:82,type:`vec4f`}),this.data=new Float32Array(328),this.entries=new Map,this.rows=[],this.tick=0,this.m=Nm(1,1).getContext(`2d`),this.sInk=Nm(8,8),this.sRaw=Nm(8,8),this.sShade=Nm(8,8),this.stats={raster:0,evicted:0},typeof document<`u`&&document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener(`loadingdone`,()=>this.invalidate())}resize(e,t,n=this.dpr){n!==this.dpr&&this.invalidate(),this.width=e,this.height=t,this.dpr=n}invalidate(){this.entries.clear(),this.rows=[]}_measure(e){let t=this.m;t.font=km(e.dim);let n=t.measureText(e.name||``).width,r=0;return e.sub&&(t.font=Am,r=t.measureText(e.sub).width),Math.max(n,r)}_place(e,t){let n=Math.ceil(55*this.dpr)+1,r=Math.floor(Em/n);if(e>Em||t>n)return null;for(let t=0;t<64;t++){for(let t=0;t<r;t++){let r=this.rows[t]||(this.rows[t]=[]),i=0;for(let t of r){if(t.x-i>=e)break;i=t.x+t.w}if(i+e<=Em)return{x:i,y:t*n,r:t}}let t=null;for(let e of this.entries.values())e.used<this.tick&&(!t||e.used<t.used)&&(t=e);if(!t)return null;this._evict(t)}return null}_evict(e){this.entries.delete(e.key);let t=this.rows[e.row];t.splice(t.indexOf(e),1),this.stats.evicted++}_entry(e,t,n){let i=`${e.name}|${e.sub||``}|${+!!e.dim}|${+!!n}|${this.dpr}`,a=this.entries.get(i);if(a)return a.used=this.tick,a;let o=this.dpr,s=Math.ceil(t)+24,c=Math.ceil(s*o),l=Math.ceil(55*o),u=this._place(c,l);if(!u)return null;for(let e of[this.sInk,this.sRaw,this.sShade])(e.width<c||e.height<l)&&(e.width=Math.max(e.width,c),e.height=Math.max(e.height,l));let d=this.sInk.getContext(`2d`),f=this.sRaw.getContext(`2d`),p=this.sShade.getContext(`2d`);for(let e of[d,f,p])e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.sInk.width,this.sInk.height),e.setTransform(o,0,0,o,0,0),e.textBaseline=`middle`,e.textAlign=n?`right`:`left`,e.lineJoin=`round`;let m=n?Dm+t:Dm,h=[[e.name||``,km(e.dim),e.dim?jm(Sm,.62):jm(xm,1),e.dim?.62:1,20]];e.sub&&h.push([e.sub,Am,e.dim?jm(Sm,.38):jm(Sm,.75),e.dim?.38:.75,35.5]);for(let[e,t,n,r,i]of h)d.font=t,d.fillStyle=n,d.fillText(e,m,i),f.font=t,f.strokeStyle=f.fillStyle=`rgba(0,0,0,${Math.min(1,r*2.2).toFixed(3)})`,f.lineWidth=6,f.strokeText(e,m,i),f.fillText(e,m,i);p.save(),p.setTransform(1,0,0,1,0,0),`filter`in p&&(p.filter=`blur(${5*o}px)`),p.drawImage(this.sRaw,0,0),p.restore();let g=r.queue;g.copyExternalImageToTexture({source:this.sInk},{texture:this.atlasInk.getGPU(),origin:{x:u.x,y:u.y}},[c,l]),g.copyExternalImageToTexture({source:this.sShade},{texture:this.atlasShade.getGPU(),origin:{x:u.x,y:u.y}},[c,l]),a={key:i,x:u.x,y:u.y,w:c,h:l,row:u.r,used:this.tick},this.entries.set(i,a);let _=this.rows[u.r];return _.push(a),_.sort((e,t)=>e.x-t.x),this.stats.raster++,a}update(e){this.tick++;let t=this.data,n=this.items;n.length=0;let r=0,i=Math.SQRT1_2,a=this.width<640?14:32;for(let o of e){if(r>=Cm)break;let e=Math.min(40,Math.max(5,o.r||9)),s=!!o.selected,c=!!o.dim,l=s?26:20,u=s?32:26,d=this._measure(o),f=t=>t>0?Math.max(0,o.x+e*i+l+u+6+d-(this.width-a)):Math.max(0,a-(o.x-e*i-l-u-6-d)),p=o.dir||(f(1)>0&&f(-1)<f(1)?-1:1),m=o.x+p*e*i,h=o.y-e*i,g=m+p*l,_=h-l+(o.dy||0),v=g+p*u,y=_,b=y-16,x=v+p*6,S=this._entry(o,d,p<0),C=(Tm+r*wm)*4;t[C]=o.x,t[C+1]=o.y,t[C+2]=e,t[C+3]=!!s|(c?2:0)|(p<0?4:0),t[C+4]=m,t[C+5]=h,t[C+6]=g,t[C+7]=_,t[C+8]=v,t[C+9]=y,t[C+10]=x,t[C+11]=b,S?(t[C+12]=S.x,t[C+13]=S.y,t[C+14]=S.w,t[C+15]=S.h):(t[C+12]=0,t[C+13]=0,t[C+14]=0,t[C+15]=0);let w=d+24,T=p>0?x-Dm:x+Dm-w;t[C+16]=Math.min(o.x-e-12,m,g,v,T)-24,t[C+17]=Math.min(o.y-e-12,h,_,b-Dm)-24,t[C+18]=Math.max(o.x+e+12,m,g,v,T+w)+24,t[C+19]=Math.max(o.y+e+12,h,_,b+Om+Dm)+24,n.push({index:o.index,name:o.name,x:o.x,y:o.y}),r++}this.count=r,t[0]=r,t[1]=this.width,t[2]=this.height,t[3]=this.dpr,t[4]=Em,t[5]=Em,t[6]=+!!this.holo,(r||this._wasOn)&&this.buffer.write(t),this._wasOn=r>0}},Fm=[246,243,236],Im=[255,74,61],Lm=[224,160,64],X=(e,t)=>({css:`rgba(${e[0]},${e[1]},${e[2]},${t})`,a:t}),Rm=e=>`400 ${10.5*e}px 'Michroma', sans-serif`,zm=e=>`300 ${15*e}px 'Martian Mono', monospace`,Bm=e=>`300 ${30*e}px 'Martian Mono', monospace`,Vm=e=>`400 ${16*e}px 'Barlow', sans-serif`,Hm=125,Um=800,Wm=[],Gm=24,Km=class{constructor(e){this.ops=[],this.m=e}line(e,t,n=1,r=null){this.ops.push({k:`line`,pts:e,col:t,lw:n,dash:r})}poly(e,t){this.ops.push({k:`poly`,pts:e,col:t})}circle(e,t,n,r,i=1,a=null){this.ops.push({k:`circle`,x:e,y:t,r:n,col:r,lw:i,fill:a})}width(e){let t=0;for(let n of e)this.m.font=n.font,this.m.letterSpacing=(n.ls||0)+`px`,t+=this.m.measureText(n.s).width;return t}text(e,t,n,r=`left`){let i=0;for(let t of e)this.m.font=t.font,this.m.letterSpacing=(t.ls||0)+`px`,t.w=this.m.measureText(t.s).width,i+=t.w;let a=r===`right`?t-i:r===`center`?t-i/2:t;for(let t of e)t.x=a,a+=t.w;this.ops.push({k:`text`,runs:e,y:n})}},qm=Mm+`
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
`,Jm=class{constructor({width:e=1280,height:t=720,dpr:n=1,exposure:r=null}={}){this.width=e,this.height=t,this.dpr=n,this.hidden=!1,this._sig=null,this._lastDraw=0,this._lastShade=0,this._lastShipKey=null,this._shadeKeyLast=null,this._shadePending=!1,this._ops=null,this._lt=[],this._ltN=0,this._lc=null,this._drawn=!1,this.reduced=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;let i=()=>typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):document.createElement(`canvas`);this.light=i(),this.shadeRaw=i(),this.shade=i(),this.lctx=this.light.getContext(`2d`),this.rctx=this.shadeRaw.getContext(`2d`),this.sctx=this.shade.getContext(`2d`),this.sctx.filter=`blur(1px)`,this.hasFilter=this.sctx.filter===`blur(1px)`,this.sctx.filter=`none`,this.rec=new Km(this.lctx),this.tagLayer=new Pm({width:e,height:t,dpr:n}),this.exposure=r||new hr({label:`hud exposure`,count:1,type:`f32`,data:new Float32Array([1])});let a=Math.max(1,Math.round(e*n)),o=Math.max(1,Math.round(t*n)),s=[`sample`,`copyDst`,`render`];this.lightTex=new R({label:`hud light`,width:a,height:o,format:`rgba8unorm`,usage:s}),this.shadeTex=new R({label:`hud shade`,width:a,height:o,format:`rgba8unorm`,usage:s}),this.target=new pr(a,o,{colors:[`rgba16float`],label:`hud composite`}),this.lightTex.getGPU(),this.shadeTex.getGPU(),this.target.texture.getGPU(),this.uniforms=new $e(`HudParams`,{k:[`f32`,1.6],shadeAmt:[`f32`,.85],redBoost:[`f32`,1.5],pad:[`f32`,0]},{label:`hud`}),this.params=this.uniforms.fields,this._in={isTexture:!0,label:`hud input`,defaultViewDimension:`2d`,sampleType:`float`,sampleCount:1,isDepth:!1,format:`rgba16float`,version:0,_v:null,getGPU(){return this._v},view(){return this._v},wgslType(){return`texture_2d<f32>`}},this.pass=new Ii({label:`hud composite`,colorFormats:[`rgba16float`],bindings:{hud:{uniform:this.uniforms},hudIn:{texture:this._in},hudLight:{texture:()=>this.lightTex},hudShade:{texture:()=>this.shadeTex},hudExp:{storage:this.exposure,access:`read`},tagData:{storage:this.tagLayer.buffer,access:`read`},tagInk:{texture:()=>this.tagLayer.atlasInk},tagShade:{texture:()=>this.tagLayer.atlasShade}},code:qm}),this._setCanvasSize(a,o),this.fontsReady=document.fonts&&document.fonts.load?Promise.all([`600 13px 'Barlow'`,`400 13px 'Barlow'`,`300 15px 'Martian Mono'`,`400 11px 'Martian Mono'`,`400 10px 'Michroma'`].map(e=>document.fonts.load(e))).then(()=>{this._sig=null}).catch(()=>{}):Promise.resolve()}_setCanvasSize(e,t){for(let n of[this.light,this.shadeRaw,this.shade])n.width=e,n.height=t}resize(e,t,n=this.dpr){this.width=e,this.height=t,this.dpr=n;let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this._setCanvasSize(r,i),this.tagLayer.resize(e,t,n),this.lightTex.resize(r,i),this.shadeTex.resize(r,i),this.target.setSize(r,i),this._sig=null}draw(e){let t=!!(e.hidden||this.hidden),n=e.mode===`ship`&&e.ship;this.tagLayer.update(t||n||e.mode===`explore`?e.tags||[]:Wm),e={...e,tags:Wm};let r=typeof performance<`u`?performance.now():0,i=!!(n&&e.ship.cockpit),a=t?`hidden`:i?`cockpit`:n?`ship`:e.mode;this.params.shadeAmt.value=i?0:.85;let o=null,s=!!e.exact;if(this._sig===a){let i=!1;if(t){let t=this._tagDelta(e.tags||[],null);i=s||t>=Gm||t!==0&&r-this._lastDraw>=Hm}else if(s)i=!0,n&&(o=this._shipKey(e.ship,r/1e3));else if(n){let t=this._tagDelta(e.tags||[],null),n=t>=Gm||t!==0&&r-this._lastDraw>=Hm;r-this._lastDraw>=Hm?(o=this._shipKey(e.ship,r/1e3),i=n||o!==this._lastShipKey):i=n}else if(e.mode===`explore`){let t=this._tagDelta(e.tags||[],e.chevron);i=t>=Gm||t!==0&&r-this._lastDraw>=Hm}if(!i){this._flushShade(r);return}}else this._shadeKeyLast=null,n&&(o=this._shipKey(e.ship,r/1e3));this._sig=a,this._lastDraw=r,n&&o===null&&(o=this._shipKey(e.ship,r/1e3)),this._lastShipKey=o;let c=r/1e3,l=this.rec;if(l.ops=[],t?(this._tags(l,e.tags||[]),this._tagSnapshot(e.tags||[],null)):e.mode===`explore`?(this._tags(l,e.tags||[]),e.chevron&&this._chevron(l,e.chevron),this._tagSnapshot(e.tags||[],e.chevron)):n&&(this._tags(l,e.tags||[]),this._tagSnapshot(e.tags||[],null),this._ship(l,e.ship,c)),!l.ops.length&&!this._drawn)return;this._ops=l.ops,this._renderLight(l.ops),this._drawn=l.ops.length>0,this._drawnHidden=t,this.empty=!this._drawn;let u=this._shadeDue(r,s);u&&this._renderShade(l.ops),this._upload(!0,u)}_shadeDue(e,t){let n=this._shadeKeyOf(this._ops||[]);return n===this._shadeKeyLast?(this._shadePending=!1,!1):!t&&this._shadeKeyLast!==null&&e-this._lastShade<Um?(this._shadePending=!0,!1):(this._shadeKeyLast=n,this._shadePending=!1,this._lastShade=e,!0)}_flushShade(e){!this._shadePending||e-this._lastShade<Um||!this._ops||this._shadeDue(e,!1)&&(this._renderShade(this._ops),this._upload(!1,!0))}_shadeKeyOf(e){let t=``;for(let n of e){if(n.k===`text`){t+=`t`+Math.round(n.y/4);for(let e of n.runs)t+=`,`+Math.round(e.x/8)+`:`+Math.round(e.w/8)}else if(n.k===`circle`)t+=`c`+Math.round(n.x/4)+`,`+Math.round(n.y/4)+`,`+Math.round(n.r);else{t+=n.k[0];for(let e of n.pts)t+=Math.round(e[0]/4)+`,`+Math.round(e[1]/4)+` `}t+=`;`}return t}_shipKey(e,t){let n=e.fpm,r=e.warn===`photon`&&!this.reduced?Math.round(t*8):0;return e.cockpit?`c|`+(e.forecast||``)+`|`+(e.course?e.course.name+Math.round((e.course.bearingDeg||0)*4):``):[(e.speedC||0).toFixed(3),(e.radiusM||0).toFixed(2),e.rIsco.toFixed(2),e.rPhoton.toFixed(2),e.rHorizon.toFixed(2),Math.round((e.thrust||0)*100),_m(e.shipClock),_m(e.outsideClock),e.nearest?e.nearest.name+e.nearest.dist.toFixed(1):``,Math.round((e.bearingDeg||0)*4),e.tide?e.tide.tau.toFixed(1)+e.tide.stretchNose.toFixed(1)+Math.round(e.tide.noseAheadM)+e.tide.toSingularityS.toFixed(1):``,e.course?e.course.name+Math.round((e.course.bearingDeg||0)*4):``,n?Math.round(n.x)+`,`+Math.round(n.y):``,e.warn,r,e.forecast||``].join(`|`)}_tagDelta(e,t){let n=this._lt;if(e.length!==this._ltN||!!t!=!!this._lc)return-1;let r=0;for(let t=0;t<e.length;t++){let i=e[t],a=n[t];if(i.name!==a.name||i.sub!==a.sub||!!i.selected!==a.selected||!!i.dim!==a.dim||(i.dir||0)!==a.dir||(i.dy||0)!==a.dy)return-1;let o=Math.abs(Math.round(i.x)-a.x),s=Math.abs(Math.round(i.y)-a.y);o>r&&(r=o),s>r&&(r=s),Math.round(Math.min(40,Math.max(5,i.r||9)))!==a.r&&(r=Math.max(r,1))}if(t){let e=this._lc;if(t.name!==e.name||t.side!==e.side)return-1;let n=Math.abs(Math.round(t.x)-e.x),i=Math.abs(Math.round(t.y)-e.y);r=Math.max(r,n,i,+(Math.abs(Math.round(t.ax*20)-e.ax)+Math.abs(Math.round(t.ay*20)-e.ay)>0))}return r}_tagSnapshot(e,t){let n=this._lt;this._ltN=e.length;for(let t=0;t<e.length;t++){let r=e[t],i=n[t]||(n[t]={});i.name=r.name,i.sub=r.sub,i.selected=!!r.selected,i.dim=!!r.dim,i.dir=r.dir||0,i.dy=r.dy||0,i.r=Math.round(Math.min(40,Math.max(5,r.r||9))),i.x=Math.round(r.x),i.y=Math.round(r.y)}if(t){let e=this._lc||={};e.name=t.name,e.side=t.side,e.x=Math.round(t.x),e.y=Math.round(t.y),e.ax=Math.round(t.ax*20),e.ay=Math.round(t.ay*20)}else this._lc=null}_renderLight(e){let{dpr:t}=this,n=this.lctx,r=this.light.width,i=this.light.height;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,r,i),n.setTransform(t,0,0,t,0,0),n.lineJoin=`round`,n.lineCap=`butt`;for(let t of e)this._op(n,t,!1)}_renderShade(e){let{dpr:t}=this,n=this.rctx,r=this.sctx,i=this.light.width,a=this.light.height;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i,a),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,a),n.setTransform(t,0,0,t,0,0),n.lineJoin=`round`,n.lineCap=`butt`;for(let t of e)this._op(n,t,!0);r.save(),this.hasFilter&&(r.filter=`blur(${5*t}px)`),r.drawImage(this.shadeRaw,0,0),r.restore()}_op(e,t,n){let r=e=>n?`rgba(0,0,0,${Math.min(1,e.a*2.2).toFixed(3)})`:e.css,i=n?5:0;if(t.k===`line`||t.k===`poly`){if(e.beginPath(),t.pts.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),t.k===`poly`){e.closePath(),e.fillStyle=r(t.col),e.fill(),n&&(e.strokeStyle=r(t.col),e.lineWidth=4,e.stroke());return}e.setLineDash(t.dash||[]),e.strokeStyle=r(t.col),e.lineWidth=t.lw+i,e.stroke(),e.setLineDash([])}else if(t.k===`circle`)e.beginPath(),e.arc(t.x,t.y,t.r,0,Math.PI*2),t.fill&&(e.fillStyle=n?r(t.col):t.fill.css,e.fill()),e.strokeStyle=r(t.col),e.lineWidth=t.lw+i,e.stroke();else{e.textBaseline=`middle`,e.textAlign=`left`;for(let i of t.runs)e.font=i.font,e.letterSpacing=(i.ls||0)+`px`,n?(e.strokeStyle=r(i.col),e.lineWidth=6,e.lineJoin=`round`,e.strokeText(i.s,i.x,t.y),e.fillStyle=r(i.col)):e.fillStyle=i.col.css,e.fillText(i.s,i.x,t.y);e.letterSpacing=`0px`}}_upload(e,t){let n=this.light.width,i=this.light.height;e&&r.queue.copyExternalImageToTexture({source:this.light},{texture:this.lightTex.getGPU()},[n,i]),t&&r.queue.copyExternalImageToTexture({source:this.shade},{texture:this.shadeTex.getGPU()},[n,i])}_tags(e,t){for(let n of t){let t=Math.min(40,Math.max(5,n.r||9)),r=!!n.selected,i=!!n.dim,a=r?.95:i?.45:.6,o=r?.7:i?.3:.4;if(e.circle(n.x,n.y,t,X(Fm,a),1),r){let r=X(Fm,.95);e.line([[n.x,n.y-t-4],[n.x,n.y-t-12]],r),e.line([[n.x,n.y+t+4],[n.x,n.y+t+12]],r),e.line([[n.x-t-4,n.y],[n.x-t-12,n.y]],r),e.line([[n.x+t+4,n.y],[n.x+t+12,n.y]],r)}let s=r?26:20,c=r?32:26,l=Math.SQRT1_2,u=[{s:n.name,font:`${i?400:600} 13px 'Barlow', sans-serif`,col:i?X([242,241,238],.62):X(Fm,1)}],d=n.sub?[{s:n.sub,font:`400 11px 'Martian Mono', monospace`,col:i?X([242,241,238],.38):X([242,241,238],.75)}]:null,f=Math.max(e.width(u),d?e.width(d):0),p=this.width<640?14:32,m=e=>e>0?Math.max(0,n.x+t*l+s+c+6+f-(this.width-p)):Math.max(0,p-(n.x-t*l-s-c-6-f)),h=n.dir||(m(1)>0&&m(-1)<m(1)?-1:1),g=[n.x+h*t*l,n.y-t*l],_=[g[0]+h*s,g[1]-s+(n.dy||0)],v=[_[0]+h*c,_[1]];e.line([g,_,v],X(Fm,o),1);let y=v[1]-16,b=v[0]+h*6,x=h>0?`left`:`right`;e.text(u,b,y+8,x),d&&e.text(d,b,y+23.5,x)}}_chevron(e,t){let n=X(Fm,.95),r=-t.ay,i=t.ax,a=[t.x+t.ax*7,t.y+t.ay*7],o=[t.x-t.ax*6+r*8,t.y-t.ay*6+i*8],s=[t.x-t.ax*6-r*8,t.y-t.ay*6-i*8];e.line([o,a,s],n,1.5);let c=[{s:t.name,font:`600 13px 'Barlow', sans-serif`,col:X(Fm,1)}];t.side===`left`?e.text(c,t.x+18,t.y,`left`):t.side===`right`?e.text(c,t.x-18,t.y,`right`):e.text(c,t.x,t.y+(t.side===`top`?22:-22),`center`)}_ship(e,t,n){let r=this.width,i=this.height,a=Math.min(1.25,Math.max(.62,Math.min(r/1440,i/900))),o=r/2,s=i/2,c=Math.min(420*a,o-90),l=o-c,u=o+c,d=e=>X(Fm,e),f=t.warn===`photon`||t.warn===`horizon`,p=X(Im,1),m=(t,n,r,i=`left`)=>e.text([{s:t,font:Rm(a),col:d(.55),ls:.63*a}],n,r,i),h=(t,n,r,i=`left`,o=d(.92))=>e.text([{s:t,font:zm(a),col:o}],n,r,i),g=(t,n,r,i,o,s)=>e.text([{s:t,font:Bm(a),col:s},{s:n,font:Vm(a),col:f&&s===p?p:d(.6)}],r,i,o);if(t.cockpit){let n=d(.7);if(e.line([[o-5*a,s],[o-12*a,s]],n),e.line([[o+5*a,s],[o+12*a,s]],n),e.line([[o,s-5*a],[o,s-12*a]],n),e.line([[o,s+5*a],[o,s+12*a]],n),t.forecast&&this._forecast(e,t.forecast,o,s-90*a,a),t.course){let n=((t.course.bearingDeg||0)%360+540)%360-180,r=Math.abs(n)>63,i=s-150*a,c=o+Math.max(-63,Math.min(63,n))*3.17*a,l=5*a;e.line([[o-200*a,i+l+6*a],[o+200*a,i+l+6*a]],d(.25)),e.poly([[o,i+l+12*a],[o-4*a,i+l+19*a],[o+4*a,i+l+19*a]],d(.8)),e.line([[c,i-l],[c+l,i],[c,i+l],[c-l,i],[c,i-l]],d(.95),1.5);let u=`course ${t.course.name}${r?n<0?`  <`:`  >`:``}`;c>o+140*a?h(u,c-12*a,i,`right`):h(u,c+12*a,i)}return}e.line([[o-8*a,s],[o-18*a,s]],d(.6)),e.line([[o+8*a,s],[o+18*a,s]],d(.6)),e.line([[o,s-8*a],[o,s-18*a]],d(.6));let _=t.fpm||{x:o,y:s};e.circle(_.x,_.y,7*a,d(.9),1),e.line([[_.x-7*a,_.y],[_.x-23*a,_.y]],d(.9)),e.line([[_.x+7*a,_.y],[_.x+23*a,_.y]],d(.9)),e.line([[_.x,_.y-7*a],[_.x,_.y-15*a]],d(.9));for(let[t,n]of[[-70,null],[70,[6,5]]])e.line([[o-120*a,s+t*a],[o-50*a,s+t*a]],d(.45),1,n),e.line([[o+50*a,s+t*a],[o+120*a,s+t*a]],d(.45),1,n);let v=s-358*a;e.line([[o-200*a,v],[o+200*a,v]],d(.35));for(let t=0;t<10;t++){let n=o+(-180+t*40)*a;e.line([[n,v],[n,v+(t%2?5:8)*a]],d(.7))}e.poly([[o,v+12*a],[o-5*a,v+20*a],[o+5*a,v+20*a]],d(.9)),m(`Heading`,o,v+33*a,`center`);let y=((t.bearingDeg||0)%360+540)%360-180,b=o+Math.max(-63,Math.min(63,y))*3.17*a;e.circle(b,v-12*a,5*a,d(.9),1,X([0,0,0],1));let x=String(Math.round(((t.bearingDeg||0)%360+360)%360)%360).padStart(3,`0`);if(b>o+140*a?h(`hole ${x}°`,b-12*a,v-12*a,`right`):h(`hole ${x}°`,b+12*a,v-12*a),t.course){let n=((t.course.bearingDeg||0)%360+540)%360-180,r=Math.abs(n)>63,i=o+Math.max(-63,Math.min(63,n))*3.17*a,s=v-34*a,c=5*a;e.line([[i,s-c],[i+c,s],[i,s+c],[i-c,s],[i,s-c]],d(.95),1.5);let l=`course ${t.course.name}${r?n<0?`  <`:`  >`:``}`;i>o+140*a?h(l,i-12*a,s,`right`):h(l,i+12*a,s)}if(t.tide){let e=t.tide,n=v+66*a,r=24*a;[[`Tau`,`${e.tau.toFixed(2)} s`],[`Stretch`,`x ${e.stretchNose<100?e.stretchNose.toFixed(2):e.stretchNose.toFixed(0)}`],[`Nose ahead`,(e=>e>=1e3?(e/1e3).toFixed(2)+` km`:e.toFixed(+(e<100))+` m`)(e.noseAheadM)],[`Tide`,`${(e=>Number.isFinite(e)?Math.abs(e)>=100?e.toFixed(0):Math.abs(e)>=1?e.toFixed(2):Math.abs(e)>=.001||e===0?e.toFixed(3):e.toExponential(1):`--`)(e.tideGPerM)} g/m`],[`Singularity`,`${e.toSingularityS.toFixed(1)} s`]].forEach(([e,t],i)=>{m(e,o-12*a,n+i*r,`right`),h(t,o+12*a,n+i*r,`left`,i===4?p:d(.92))})}let S=t.speedC||0,C=2e3*a;e.line([[l,s-220*a],[l,s+220*a]],d(.35)),m(`Velocity`,l,s-245*a);let w=Math.ceil(Math.max(0,S-210*a/C)/.025-1e-9);for(let t=w;t*.025<=S+210*a/C;t++){let n=t*.025,r=s-(n-S)*C;if(Math.abs(r-s)<6*a||Math.abs(r-s)>210*a)continue;let i=t%2==0;e.line([[l,r],[l+(i?10:6)*a,r]],d(.7)),i&&Math.abs(r-s)>28*a&&h(n.toFixed(2),l+20*a,r,`left`,d(.5))}e.poly([[l+14*a,s],[l+24*a,s-8*a],[l+24*a,s+8*a]],d(.9)),g(S.toFixed(3),` c`,l+36*a,s,`left`,d(.92));let T=Math.max(.001,t.radiusM||1),E=110*a,D=f?p:d(.9);e.line([[u,s-220*a],[u,s+220*a]],d(.35)),m(`Radius`,u,s-245*a,`right`);for(let t=-4;t<30;t++){let n=s+E*Math.log(T/1.5**t);Math.abs(n-s)<8*a||Math.abs(n-s)>210*a||e.line([[u,n],[u-(t%2?6:10)*a,n]],d(.7))}e.poly([[u-14*a,s],[u-24*a,s-8*a],[u-24*a,s+8*a]],D),g(T.toFixed(2),` M`,u-30*a,s,`right`,f?p:d(.92));let ee=[[`innermost stable orbit`,t.rIsco,d(.6),d(.9),1],[`photon orbit`,t.rPhoton,X(Im,.8),X(Im,.75),1.5],[`event horizon`,t.rHorizon,p,p,2]],O=ee.map(e=>s+E*Math.log(T/e[1])),k=32*a;O[0]=Math.max(O[0],s+100*a),O[1]=Math.max(O[1],O[0]+k),O[2]=Math.max(O[2],O[1]+k);let A=s+210*a;O[2]>A&&(O[2]=A,O[1]=Math.min(O[1],A-k),O[0]=Math.min(O[0],O[1]-k)),ee.forEach((t,n)=>{h(`${t[0]} ${t[1].toFixed(2)}`,u-20*a,O[n],`right`,t[2]);let r=(n===2?12:8)*a;e.line([[u-r,O[n]],[u+r,O[n]]],t[3],t[4])});let j=s+292*a,te=Math.max(0,Math.min(1,t.thrust||0)),ne=r<640?j-64*a:j;m(`Thrust`,l,ne-16*a+7);let re=ne-16*a+24;e.line([[l,re],[l+180*a,re]],d(.3)),te>0&&e.line([[l,re],[l+180*a*te,re]],d(.92),3),h(`${Math.round(te*100)}%`,l,re+19*a),m(`Ship clock`,o-160*a,j+7),h(_m(t.shipClock),o-160*a,j+30*a);let ie=t.nearest?`${t.nearest.name} ${t.nearest.dist.toFixed(1)} M`:`none`,ae=_m(t.outsideClock),oe=_m(t.shipClock),se=t=>e.width([{s:t,font:Rm(a),ls:.63*a}]),ce=t=>e.width([{s:t,font:zm(a)}]),le=Math.max(se(`Outside`),ce(ae)),ue=Math.max(se(`Nearest`),ce(ie)),de=r<640?14:32,fe=o+160*a,pe=u,me=o-160*a+Math.max(se(`Ship clock`),ce(oe));if(fe-le<me+32&&(fe=me+32+le),pe=Math.max(pe,fe+32+ue),pe>r-de){let e=pe-(r-de);pe-=e,fe=Math.max(me+32+le,fe-e)}m(`Outside`,fe,j+7,`right`),h(ae,fe,j+30*a,`right`);let he=j;if(pe-ue<fe+12&&(pe=r<640?Math.min(l+ue,r-de-100-12):r-de,he=j+62*a),m(`Nearest`,pe,he+7,`right`),h(ie,pe,he+30*a,`right`),f){let r=s+230*a,i=t.warn===`photon`&&!this.reduced?.7+.3*Math.sin(2*Math.PI*2*n):1;e.text([{s:t.warn===`photon`?`Below the photon orbit`:`Past the event horizon`,font:`400 ${15*a}px 'Michroma', sans-serif`,col:X(Im,i.toFixed(3)),ls:1.8*a}],o,r+10*a,`center`),t.warn===`photon`&&e.text([{s:`Burn outward at full thrust now. Under ${t.rHorizon.toFixed(2)} M no thrust gets you out.`,font:`400 ${16*a}px 'Barlow', sans-serif`,col:X(Fm,(.86*i).toFixed(3))}],o,r+39*a,`center`)}t.forecast&&this._forecast(e,t.forecast,o,s+(f?230*a+74*a:230*a),a)}static shipAvoid(e,t){let n=Math.min(1.25,Math.max(.62,Math.min(e/1440,t/900))),r=e/2,i=t/2,a=Math.min(420*n,r-90),o=r-a,s=r+a;return[[o-8,i-255*n,o+190*n,i+225*n],[s-270*n,i-255*n,s+12,i+225*n],[r-210*n,i-380*n,r+210*n,i-300*n],[o-8,i+270*n,e-20,i+340*n]]}_forecast(e,t,n,r,i){let a=t===`free`?`Main engine can escape`:t===`afterburner`?`Escape needs afterburner (Shift)`:`Past the point of no return`,o=t===`none`?Im:t===`afterburner`?Lm:Fm;e.text([{s:a,font:`400 ${15*i}px 'Michroma', sans-serif`,col:X(o,t===`free`?.8:1),ls:1.8*i}],n,r+10*i,`center`)}composite(e,t){return!(this.tagLayer.count>0)&&(!this._drawn||this.hidden&&!this._drawnHidden)?t:(this._in._v!==t&&(this._in._v=t,this._in.version++),this.pass.render({colorViews:[this.target.texture],encoder:e}),this.target.texture.view())}},Z=128,Ym=new Float64Array(Z),Xm=new Float64Array(Z);for(let e=0;e<Z;e++)Ym[e]=Math.cos(e/Z*Math.PI*2),Xm[e]=Math.sin(e/Z*Math.PI*2);var Zm=24,Qm=5.4,$m=-.02,eh=6,th=16,nh=8,rh=60,ih=e=>`rgba(120,232,255,${e})`,ah=e=>`rgba(0,12,18,${e})`,oh=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),sh=e=>typeof e==`string`&&(/^https?:\/\//i.test(e)||/^#[\w-]*$/.test(e))?e:null,ch=e=>typeof e==`string`&&/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/i.test(e.trim())?e.trim():null;function lh(e,t,n){let[r,i,a,o,s,c,l,u]=n,d=a-s,f=l-s,p=r-a+s-l,m=o-c,h=u-c,g=i-o+c-u,_=d*h-f*m||1e-9,v=(p*h-f*g)/_,y=(d*g-p*m)/_,b=a-r+v*a,x=l-r+y*l,S=o-i+v*o,C=u-i+y*u;return`matrix3d(`+[b/e,S/e,0,v/e,x/t,C/t,0,y/t,0,0,1,0,r,i,0,1].map(e=>+e.toFixed(7)).join(`,`)+`)`}var uh=class{constructor({root:e,onSelect:t=()=>{},onClose:n=()=>{},onNav:r=()=>{},onFly:i=null}={}){this.cb={onSelect:t,onClose:n,onNav:r,onFly:i},this.on=!0,this.visible=!1,this.info=null,this.reduced=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;let a=this.el=document.createElement(`div`);a.className=`holo`,a.hidden=!0,a.innerHTML=`<canvas class="holo-cv" aria-hidden="true"></canvas><div class="holo-pop" hidden></div><aside class="holo-card" hidden aria-live="polite"></aside>`,e.insertBefore(a,e.firstChild),this.cv=a.querySelector(`canvas`),this.ctx=this.cv.getContext(`2d`),this.pop=a.querySelector(`.holo-pop`),this.card=a.querySelector(`.holo-card`),this._popKey=``,this._popXY=[NaN,NaN],this._popIndex=-1,this._cw=0,this._ch=0,this._dpr=0,this._pts=[],this._scr=new Float64Array(384),this._bin=new Uint8Array(Z),this._cardRect=null,this._glass=!1,this._quad=[],this._clipKey=``,this.ms=0,this._t=0,this.card.addEventListener(`click`,e=>this._cardClick(e)),this.pop.addEventListener(`click`,()=>{this._popIndex>=0&&this.cb.onSelect(this._popIndex,`popup`)}),window.addEventListener(`resize`,()=>{this._cardRect=null})}setOn(e){this.on=!!e,this.on||this._hide()}_hide(){this.visible&&(this.visible=!1,this.el.hidden=!0,this.hoverPopup(null))}open(e){this.info=e,this.card.innerHTML=this._cardHtml(e),this.card.hidden=!1,this.card.classList.remove(`in`),this.card.offsetWidth,this.card.classList.add(`in`),this.card.classList.toggle(`classified`,!!e.classified),this._cardRect=null}close(){this.info=null,this.card.hidden=!0,this.card.innerHTML=``}_cardClick(e){let t=e.target.closest(`a, button`);if(!t)return;if(t.dataset.act===`close`){e.preventDefault(),this.cb.onClose();return}if(t.dataset.act===`fly`){e.preventDefault(),this.cb.onFly&&this.info&&this.cb.onFly(this.info.name);return}let n=t.getAttribute(`href`);n&&n[0]===`#`&&(e.preventDefault(),this.cb.onNav(n))}_cardHtml(e){let t=ch(e.color),n=(e,t)=>`<div class="hc-bars" aria-label="Redacted">${Array.from({length:e},(e,n)=>`<i style="width:${t[n%t.length]}%"></i>`).join(``)}</div>`,r=e.science?`<dl class="hc-sci">
<div><dt>Orbit</dt><dd>${e.science.r.toFixed(1)}<small>M</small></dd></div>
<div><dt>Speed</dt><dd>${e.science.v.toFixed(2)}<small>c</small></dd></div>
<div><dt>Clock</dt><dd>${e.science.clock.toFixed(3)}</dd></div></dl>`:``,i;if(e.classified)i=`<div class="hc-stamp">Classified</div>${n(3,[96,88,62])}<div class="hc-chips">${n(1,[48])}</div>`;else{let t=(e.stack||[]).slice(0,8).map(e=>`<span>${oh(e)}</span>`).join(``),n=(e.branches||[]).slice(0,6),r=Math.max((e.branches||[]).length,Number.isFinite(e.branchCount)?e.branchCount:0)-n.length;i=`${e.desc?`<p class="hc-d">${oh(e.desc)}</p>`:`<p class="hc-d hc-none">No description.</p>`}
${t?`<div class="hc-chips">${t}</div>`:``}
${n.length?`<div class="hc-br"><span class="hc-lbl">Branches</span>${n.map(e=>`<span>${oh(e)}</span>`).join(``)}${r>0?`<span class="hc-more">+${r}</span>`:``}</div>`:``}`}let a=(e.links||[]).map(e=>{let t=sh(e&&e.href);return t?t[0]===`#`?`<a href="${oh(t)}" data-nav>${oh(e.label||`More`)}</a>`:`<a href="${oh(t)}" target="_blank" rel="noopener">${oh(e.label||`Open`)}${/[→↗›»]\s*$/.test(e.label||``)?``:`<span aria-hidden="true"> ↗</span>`}</a>`:``}).join(``),o=e.fly?`<button type="button" data-act="fly">Fly to</button>`:``;return`<span class="hc-c tl"></span><span class="hc-c tr"></span><span class="hc-c bl"></span><span class="hc-c br"></span><div class="hc-scan"></div>
<header><span class="hc-k">${oh(e.kicker||`Planet`)}${e.status?` <b class="hc-st">${oh(e.status)}</b>`:``}</span><button type="button" class="hc-x" data-act="close" aria-label="Close">×</button></header>
<h3${t?` style="--acc:${t}"`:``}>${t?`<i class="hc-sw"></i>`:``}${oh(e.name)}</h3>
${e.sub?`<div class="hc-sub">${oh(e.sub)}</div>`:``}
${i}
${r}
${a||o?`<div class="hc-links">${a}${o}</div>`:``}`}hoverPopup(e,t){if(!e){this.pop.hidden||(this.pop.hidden=!0,this._popKey=``,this._popIndex=-1);return}let n=e.name+`|`+e.sub+`|`+ +!!t;n!==this._popKey&&(this._popKey=n,this.pop.innerHTML=`<b>${oh(e.name)}</b><span>${oh(e.sub)}</span><em>${t?`Tap to open`:`Click to open`}</em>`,this.pop.classList.toggle(`touch`,!!t)),this._popIndex=e.index,this.pop.hidden=!1;let r=window.innerWidth,i=e.x+e.r+14,a=e.y-e.r-12,o=this.pop.offsetWidth||160,s=this.pop.offsetHeight||54;i+o>r-10&&(i=e.x-e.r-14-o),i=Math.max(8,i),a=Math.max(8,Math.min(window.innerHeight-s-8,a-s/2)),Math.abs(i-this._popXY[0])<.5&&Math.abs(a-this._popXY[1])<.5||(this._popXY[0]=i,this._popXY[1]=a,this.pop.style.transform=`translate(${i.toFixed(1)}px,${a.toFixed(1)}px)`)}ringAt(e,t){let n=-1,r=1/0;for(let i of this._rings||[]){let a=Math.max(14,Math.min(rh,i.r)+6),o=Math.hypot(e-i.x,t-i.y);o<=a&&o<r&&(r=o,n=i.index)}return n}frame(e){let t=performance.now();if(this._rings=e.show&&this.on?e.rings:null,!e.show||!this.on){this._hide(),this.ms=performance.now()-t;return}this.visible||(this.visible=!0,this.el.hidden=!1),this._glassFrame(e),this._t+=this.reduced?0:Math.min(e.dt||0,.1);let n=e.width,r=e.height,i=Math.min(window.devicePixelRatio||1,2),a=Math.round(n*i),o=Math.round(r*i);(a!==this._cw||o!==this._ch)&&(this.cv.width=this._cw=a,this.cv.height=this._ch=o,this._cardRect=null);let s=this.ctx;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,o),s.setTransform(i,0,0,i,0,0),s.lineCap=`round`,s.lineJoin=`round`;let c=e.avoid||[],l=e.clip;if(s.save(),l&&l.length>=6){s.beginPath(),s.moveTo(l[0],l[1]);for(let e=2;e<l.length;e+=2)s.lineTo(l[e],l[e+1]);s.closePath(),s.clip()}let u=this._glass&&!this.card.hidden&&this.card.style.visibility!==`hidden`?this._quad:null;if(c.length||u){s.beginPath(),s.rect(0,0,n,r);for(let e of c)s.rect(e[0],e[1],e[2]-e[0],e[3]-e[1]);if(u){s.moveTo(u[0],u[1]);for(let e=2;e<8;e+=2)s.lineTo(u[e],u[e+1]);s.closePath()}s.clip(`evenodd`)}this._orbits(s,e),this._ringsDraw(s,e),this._leader(s,e),s.restore(),this.ms=performance.now()-t}_glassFrame(e){let t=!!(e.glass&&e.clip);if(t!==this._glass&&(this._glass=t,this.el.classList.toggle(`glass`,t),t||(this.el.style.clipPath=``,this._clipKey=``,this.card.style.transform=``,this.card.style.visibility=``,this.card.style.width=``),this._cardRect=null),!t)return;let n=e.clip,r=`polygon(`;for(let e=0;e<n.length;e+=2)r+=(e?`,`:``)+n[e].toFixed(0)+`px `+n[e+1].toFixed(0)+`px`;if(r+=`)`,r!==this._clipKey&&(this._clipKey=r,this.el.style.clipPath=r),this.card.hidden)return;let i=e.width,a=e.height,o=i<768,s=o?Math.min(360,i-24):Math.min(344,i/2-60);this.card.style.width!==s+`px`&&(this.card.style.width=s+`px`);let c=this.card.offsetHeight||300,l=o?(i-s)/2:Math.min(i-s-24,i/2+96),u=o?136:Math.max(56,a*.46-c),d=e.glass.glassQuad(l,u,s,c,i,a,e.camera.fov,this._quad);d?(this.card.style.visibility=``,this.card.style.transform=lh(s,c,d),this._cardRect=[Math.min(d[0],d[6]),Math.min(d[1],d[3]),Math.max(d[2],d[4]),Math.max(d[5],d[7])]):(this.card.style.visibility=`hidden`,this._cardRect=[0,0,0,0])}_proj(e){let t=e.camera;t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert();let n=e.lens||[0,0];return{m:t.matrixWorldInverse.elements,fy:e.height/2/Math.tan(t.fov*Math.PI/360),cx:e.width/2*(1+n[0]),cy:e.height/2*(1-n[1]),cam:t.position}}_orbitPts(e,t,n){let r=this._pts[t]||(this._pts[t]=new Float64Array(384)),i=e.params.orbitRadius;if(n){let e=n.position;for(let t=0;t<Z;t++)r[t*3]=e.x+i*Ym[t],r[t*3+1]=e.y+.25*i*Xm[t],r[t*3+2]=e.z-i*Xm[t]}else{let t=Math.sin(e.params.orbitTilt||0),n=Math.cos(e.params.orbitTilt||0);for(let e=0;e<Z;e++){let a=-i*Xm[e];r[e*3]=i*Ym[e],r[e*3+1]=-t*a,r[e*3+2]=n*a}}return r}_project(e,t){let n=e.m,r=this._scr,i=e.cam,a=Math.hypot(i.x,i.y,i.z),o=a>Qm?Math.cos(Math.asin(Qm/a)):2;for(let e=0;e<Z;e++){let s=t[e*3],c=t[e*3+1],l=t[e*3+2],u=n[0]*s+n[4]*c+n[8]*l+n[12],d=n[1]*s+n[5]*c+n[9]*l+n[13],f=n[2]*s+n[6]*c+n[10]*l+n[14],p=s-i.x,m=c-i.y,h=l-i.z,g=Math.hypot(p,m,h),_=g>a&&-(p*i.x+m*i.y+h*i.z)/(g*a)>o;r[e*3]=u,r[e*3+1]=d,r[e*3+2]=_?1:f,this._bin[e]=g<eh?0:g<th?1:2}}_trace(e,t,n,r,i=0){let a=this._scr,o=this._bin,s=!1;for(let c=n;c<r;c++){let n=(c%Z+Z)%Z,r=(n+1)%Z,l=Math.min(o[n],o[r]);if(l===0||i&&l!==i){s=!1;continue}let u=a[n*3],d=a[n*3+1],f=a[n*3+2],p=a[r*3],m=a[r*3+1],h=a[r*3+2];if(f>.5||h>.5||f>=$m&&h>=$m){s=!1;continue}let g=!1;if(f>=$m){let e=($m-h)/(f-h);u=p+(u-p)*e,d=m+(d-m)*e,f=$m,s=!1}else if(h>=$m){let e=($m-f)/(h-f);p=u+(p-u)*e,m=d+(m-d)*e,h=$m,g=!0}s||e.moveTo(t.cx+u/-f*t.fy,t.cy-d/-f*t.fy),e.lineTo(t.cx+p/-h*t.fy,t.cy-m/-h*t.fy),s=!g}}_orbits(e,t){let n=this._proj(t),r=t.bodies,i=e=>e&&(e.kind===`planet`||e.kind===`fork`)&&e.params&&e.params.orbitRadius>0,a=t.selected,o=t.hover,s=this.reduced?1:.93+.07*Math.sin(this._t*9.1)*Math.sin(this._t*2.3),c=e=>{let t=Math.sin(e.params.orbitTilt||0),n=Math.cos(e.params.orbitTilt||0),r=e.position,i=-r.y*t+r.z*n,a=Math.atan2(-i,r.x);return Math.round((a<0?a+Math.PI*2:a)/(Math.PI*2)*Z)},l=new Path2D,u=new Path2D,d=[new Path2D,new Path2D,new Path2D,new Path2D],f=Zm/4;for(let e=0;e<r.length;e++){let t=r[e];if(!i(t)||(this._project(n,this._orbitPts(t,e)),e!==a&&e!==o&&(this._trace(l,n,0,Z,2),this._trace(u,n,0,Z,1)),e===a))continue;let s=c(t);for(let e=0;e<4;e++)this._trace(d[e],n,s-(e+1)*f,s-e*f)}for(let[t,n]of[[l,1],[u,.45]])e.strokeStyle=ah(.22*n),e.lineWidth=3,e.stroke(t),e.strokeStyle=ih(.13*n*s),e.lineWidth=1,e.stroke(t);e.lineWidth=1.1;for(let t=0;t<4;t++)e.strokeStyle=ih((.5-t*.1)*s),e.stroke(d[t]);for(let[t,c]of[[o,.42],[a,.7]]){let a=r[t];t<0||!i(a)||(this._project(n,this._orbitPts(a,t)),e.beginPath(),this._trace(e,n,0,Z),e.strokeStyle=ah(.4),e.lineWidth=4,e.stroke(),e.strokeStyle=ih(c*.28*s),e.lineWidth=5,e.stroke(),e.strokeStyle=ih(c*s),e.lineWidth=1.3,e.stroke())}if(a>=0&&i(r[a])){e.beginPath();for(let t=0;t<r.length;t++){let i=r[t];i.kind===`moon`&&i.parent===a&&i.params&&i.params.orbitRadius>0&&(this._project(n,this._orbitPts(i,t,r[a])),this._trace(e,n,0,Z))}e.setLineDash([3,4]),e.strokeStyle=ih(.45*s),e.lineWidth=1,e.stroke(),e.setLineDash([])}}_ringsDraw(e,t){let n=t.rings||[],r=t.tagged,i=this._t;e.beginPath();for(let a of n){if(a.index===t.selected||a.index===t.hover||r&&r.has(a.index))continue;let n=Math.min(rh,Math.max(nh,a.r)),o=i*.35+a.index*1.7;for(let t=0;t<3;t++){let r=o+t*Math.PI*2/3;e.moveTo(a.x+n*Math.cos(r),a.y+n*Math.sin(r)),e.arc(a.x,a.y,n,r,r+Math.PI*2/3-.45)}}e.strokeStyle=ah(.35),e.lineWidth=3,e.stroke(),e.strokeStyle=ih(.55),e.lineWidth=1,e.stroke();for(let r of n){let n=r.index===t.selected,a=r.index===t.hover;if(!n&&!a)continue;let o=Math.min(rh,Math.max(nh,r.r))+(n?4:2);e.beginPath(),e.arc(r.x,r.y,o,0,Math.PI*2);let s=o+9,c=Math.max(7,o*.35),l=n?i*.25:0,u=Math.cos(l),d=Math.sin(l),f=(e,t)=>[r.x+e*u-t*d,r.y+e*d+t*u];for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=f(t*s,n*(s-c)),i=f(t*s,n*s),a=f(t*(s-c),n*s);e.moveTo(r[0],r[1]),e.lineTo(i[0],i[1]),e.lineTo(a[0],a[1])}if(e.strokeStyle=ah(.45),e.lineWidth=3.5,e.stroke(),e.strokeStyle=ih(n?.95:.8),e.lineWidth=n?1.4:1.1,e.stroke(),n){let t=this.reduced?.5:i*.6%1;e.beginPath(),e.arc(r.x,r.y,o+6+t*22,0,Math.PI*2),e.strokeStyle=ih(.35*(1-t)),e.lineWidth=1,e.stroke()}}}_leader(e,t){if(!this.info||this.card.hidden)return;let n=(t.rings||[]).find(e=>e.index===t.selected);if(!n)return;if(!this._cardRect){if(this._glass)return;let e=this.card.getBoundingClientRect();this._cardRect=[e.left,e.top,e.right,e.bottom]}let[r,i,a,o]=this._cardRect;if(a<=r)return;let s=Math.min(rh,Math.max(nh,n.r))+8,c,l,u,d=this._glass?this._quad:null;if(d&&d.length===8){let e=(d[0]+d[6])/2,t=(d[2]+d[4])/2;if(n.x<e||n.x>t){let t=n.x<e,r=Math.min(1/3,40/Math.max(1,Math.hypot(d[6]-d[0],d[7]-d[1]))),i=t?0:2,a=t?6:4;c=d[i]+(d[a]-d[i])*r,l=d[i+1]+(d[a+1]-d[i+1])*r,u=`x`}else{let e=n.y>(d[5]+d[7])/2,t=e?6:0,r=e?4:2,i=Math.min(.9,Math.max(.1,(n.x-d[t])/(d[r]-d[t]||1)));c=d[t]+(d[r]-d[t])*i,l=d[t+1]+(d[r+1]-d[t+1])*i,u=e?`yb`:`y`}}else if(n.x<r)c=r,l=i+Math.min(40,(o-i)/3),u=`x`;else if(n.x>a)c=a,l=i+Math.min(40,(o-i)/3),u=`x`;else if(n.y<i)c=Math.min(a-20,Math.max(r+20,n.x)),l=i,u=`y`;else return;let f=c-n.x,p=l-n.y,m=Math.hypot(f,p);if(m<s+10)return;let h=n.x+f/m*s,g=n.y+p/m*s;if(e.beginPath(),e.moveTo(h,g),u===`x`){let t=c-Math.sign(f)*22;e.lineTo(t,l)}else e.lineTo(c,u===`yb`?l+22:l-22);e.lineTo(c,l),e.strokeStyle=ah(.4),e.lineWidth=3,e.stroke(),e.strokeStyle=ih(.75),e.lineWidth=1,e.stroke(),e.beginPath(),e.arc(h,g,2,0,Math.PI*2),e.fillStyle=ih(.9),e.fill()}},dh=16,fh=1024,ph=1280,mh=0xffffffff,hh=40,gh=8,_h=60,vh=.12,yh=.25,bh=1.5,xh=3,Sh=4,Ch=[0,38,-38,76,-76],wh=.25,Th=16,Eh=new d,Dh=class{constructor(){this.source=null,this.traceDepth=null,this.sceneDepth=null,this.dummy=new R({label:`tag hit (none)`,width:1,height:1,format:`r32uint`,usage:[`sample`,`copyDst`],data:new Uint32Array([mh])}),this.dummyDepth=new R({label:`tag depth (none)`,width:1,height:1,format:`r32float`,usage:[`sample`,`copyDst`],data:new Float32Array([0])}),this.buffer=new hr({label:`tag stats`,count:ph,type:`atomic<u32>`}),this.params=new hr({label:`tag params`,count:65,type:`vec4f`}),this._params=new Float32Array(260),this.readback=new Pi({byteLength:ph*4,label:`tag stats`}),this.latest=null,this.latestSize=[1,1],this.latestFrame=-1,this._hist=[],this._pc=[],this._sizeAtRecord=[1,1],this._pending=new Map,this.readback.onData=(e,t)=>{this.latest=new Uint32Array(e),this.latestSize=this._pending.get(t)||this._sizeAtRecord,this.latestFrame=t,this._pending.delete(t)};let e={tagHit:{texture:()=>this.source||this.dummy},tagTraceDepth:{texture:()=>this.traceDepth||this.dummyDepth,sampleType:`unfilterable-float`},tagSceneDepth:{texture:()=>this.sceneDepth||this.dummyDepth,sampleType:`unfilterable-float`},tagOut:{storage:this.buffer,access:`read_write`},tagParams:{storage:this.params,access:`read`}},t=`
const MAXB: u32 = 64u;
const STRIDE: u32 = ${dh}u;
const SNAP0: u32 = ${fh}u;

// the body id of a pixel, or 0xffffffff where nothing or the craft is ( the craft wrote a nearer depth )
fn visibleId( p: vec2i ) -> u32 {
	let id = textureLoad( tagHit, p, 0 ).r;
	if ( id == 0xffffffffu ) { return id; }
	if ( tagParams[ MAXB ].y > 0.5 && textureLoad( tagSceneDepth, p, 0 ).r > textureLoad( tagTraceDepth, p, 0 ).r ) { return 0xffffffffu; }
	return id;
}
`;this.initKernel=new si({label:`tag init`,bindings:e,workgroupSize:[64,1,1],code:t+`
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
`}),this.statsKernel=new si({label:`tag stats`,bindings:e,workgroupSize:[8,8,1],code:t+`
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
`}),this.snapKernel=new si({label:`tag snap`,bindings:e,workgroupSize:[64,1,1],code:t+`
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
	for ( var dy = -${hh}; dy <= ${hh}; dy ++ ) {
		for ( var dx = -${hh}; dx <= ${hh}; dx ++ ) {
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
`}),this._split=new Map,this._targets=new Map,this._springs=new Map,this._holdSplit=new Map,this._ext=new Map,this._clock=0,this._kept=new Set,this.tags=[],this.mode=`projection`,this._n=0}setSource(e){this.source=e||null,this.mode=this.source?`hits`:`projection`}setDepth(e,t){this.traceDepth=e||null,this.sceneDepth=t||null}record(e,t,n){if(!this.source)return;this._n=Math.min(n,64),this._sizeAtRecord=[e,t];let i=this._params;i.fill(0);for(let e=0;e<64;e++){let t=this._split.get(e),n=this._targets.get(e);i[e*4]=t?t.mid:0,i[e*4+1]=t?t.axis:0,i[e*4+2]=n?n[0]:-1,i[e*4+3]=n?n[1]:-1}i[256]=this._n,i[257]=this.traceDepth&&this.sceneDepth?1:0,this.params.write(i),this.initKernel.dispatch(1),this.statsKernel.dispatch(this.statsKernel.groups(this.source.width,this.source.height)),this.snapKernel.dispatch(1),this.readback.request(this.buffer)&&this._pending.set(r.frame,[this.source.width,this.source.height])}_body(e){let t=this.latest;if(!t)return null;let n=[];for(let r=0;r<2;r++){let i=e*dh+r*8,a=t[i];a>0&&n.push({n:a,cx:t[i+1]/a,cy:t[i+2]/a,x0:t[i+3],y0:t[i+4],x1:t[i+5],y1:t[i+6]})}let r=fh+e*4;return{halves:n,snap:t[r+2]?{x:t[r],y:t[r+1]}:null}}update(e){let{dt:t,bodies:n,camera:i,width:a}=e,o=i;o.updateMatrixWorld(),o.matrixWorldInverse&&o.matrixWorldInverse.copy(o.matrixWorld).invert();let s=this.mode===`hits`,[c,l]=s?this.latestSize:e.internal,u=a/(s?c:e.internal[0]),d=l/2/Math.tan(o.fov*Math.PI/360),f=[],p=o.position;for(let t=0;t<n.length&&t<64;t++){let r=n[t],i=Eh.copy(r.position).sub(p).length(),a=Eh.copy(r.position).applyMatrix4(o.matrixWorldInverse),s=a.z<-1e-4,m=null;if(s){let t=a.x/-a.z,n=a.y/-a.z,r=e.lens||[0,0];m=[c/2*(1+r[0])+t*d,l/2*(1-r[1])-n*d]}f.push({i:t,b:r,dist:i,front:s,proj:m,pc:m?[m[0]*u,m[1]*u]:null,rExp:Math.max(2,r.radius*d/Math.max(i,.001))})}let m=this._pc=f.map(e=>e.pc),h=this._hist[this._hist.length-1];h&&h.frame===r.frame?(h.p=m,h.width=a):(this._hist.push({frame:r.frame,width:a,p:m}),this._hist.length>Th&&this._hist.shift());let g=s?this._hist.find(e=>e.frame===this.latestFrame&&e.width===a):null,_=e=>{if(!s)return e.front&&e.proj[0]>-20&&e.proj[0]<c+20&&e.proj[1]>-20&&e.proj[1]<l+20&&e.dist>e.b.radius;let t=this._body(e.i);return t&&t.halves.reduce((e,t)=>e+t.n,0)>=xh},v=f.filter(t=>_(t)&&(t.b.kind!==`moon`||t.i===e.selected||t.i===e.hover));this._clock+=Math.min(Math.max(t,0),.1),this._split.clear(),this._targets.clear();let y=[];for(let t of v){let n=t.i,r,i,a,o=0,c=0,l=!1;if(s){let e=this._body(n);if(!e||!e.halves.length||e.halves.reduce((e,t)=>e+t.n,0)<xh)continue;let s={x0:Math.min(...e.halves.map(e=>e.x0)),y0:Math.min(...e.halves.map(e=>e.y0)),x1:Math.max(...e.halves.map(e=>e.x1)),y1:Math.max(...e.halves.map(e=>e.y1))},d=s.x1-s.x0+1,f=s.y1-s.y0+1;if(Math.hypot(d,f)/2>3*t.rExp){let e=d>=f;this._holdSplit.set(n,{axis:e?1:2,mid:e?(s.x0+s.x1+1)/2:(s.y0+s.y1+1)/2,born:this._clock,until:this._clock+bh})}let p=e.halves.reduce((e,t)=>t.n>e.n?t:e);if(p.n<xh)continue;let m=p.x1-p.x0+1,h=p.y1-p.y0+1,_=Math.hypot(m,h)/2,v=this._ext.get(n),y=!!v&&_>1.8*v.hd+4&&p.n<1.3*v.n+8;y?_=v.hd:this._ext.set(n,{hd:_,n:p.n});let b=!y&&_>3*t.rExp;r=Math.min(p.x1,Math.max(p.x0,p.cx))+.5,i=Math.min(p.y1,Math.max(p.y0,p.cy))+.5,b&&(t.proj&&this._targets.set(n,t.proj),e.snap&&(r=e.snap.x+.5,i=e.snap.y+.5)),a=_*u,r*=u,i*=u;let x=g?g.p[n]:null;x&&(o=r-x[0],c=i-x[1],l=!0)}else{if(!_(t))continue;r=t.pc[0],i=t.pc[1],l=!0,a=t.rExp*u}a=Math.min(_h,Math.max(gh,a)),y.push({index:n,x:r,y:i,ox:o,oy:c,hasOff:l,r:a,dist:t.dist,name:e.name(t.b),sub:e.sub(t.b),selected:n===e.selected,dim:t.b.kind===`fork`})}for(let e of this._ext.keys())v.some(t=>t.i===e)||this._ext.delete(e);for(let[e,t]of this._holdSplit){if(t.until<this._clock||!v.some(t=>t.i===e)){this._holdSplit.delete(e);continue}let n=s?this._body(e):null,r=n&&n.halves.length?n.halves.reduce((e,t)=>t.n>e.n?t:e):null;if(r&&this._clock-t.born>.15){let i=t.axis===1?r.x0:r.y0,a=t.axis===1?r.x1+1:r.y1+1;if(n.halves.length===1&&t.mid>i-3&&t.mid<a+3){this._holdSplit.delete(e);continue}}this._split.set(e,t)}return this.tags=this._declutter(this._finish(y,e,t),e)}_rects(e,t=1,n=0){let r=Math.min(40,Math.max(5,e.r)),i=Math.SQRT1_2,a=e.selected?26:20,o=e.selected?32:26,s=e.selected?12:0,c=e.x+t*(r*i+a+o),l=e.y-r*i-a+n-16,u=Math.max((e.name||``).length*7.8,(e.sub||``).length*7.8),d=c+t*6,f=d+t*u;return[[e.x-r-s,e.y-r-s,e.x+r+s,e.y+r+s],[Math.min(d,f)-3,l-3,Math.max(d,f)+3,l+31]]}_side(e,t){if(!t)return 1;let n=t<640?14:32,r=r=>{let i=this._rects(e,r)[1];return Math.max(0,r>0?i[2]-3-(t-n):n-(i[0]+3))};return r(1)>0&&r(-1)<r(1)?-1:1}_declutter(e,t){let n=e=>e.selected?0:e.index===t.hover?1:2,r=[...e].sort((e,t)=>n(e)-n(t)||e.dist-t.dist),i=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1],a=(e,t)=>[e[0]-t,e[1]-t,e[2]+t,e[3]+t],o=[],s=[],c=new Set,l=0;for(let e of r){if(n(e)===2&&l>=Sh)break;let r=this._kept.has(e.index)?0:3,u=this._side(e,t.width),d=t.avoid||[],f=null,p=u,m=0;for(let n of Ch){for(let s of[u,-u]){let c=this._rects(e,s,n).map(e=>a(e,r));if(!(t.width&&(c[1][0]<0||c[1][2]>t.width))&&!d.some(e=>c.some(t=>i(t,e)))&&!o.some(e=>e.some(e=>c.some(t=>i(t,e))))){f=c,p=s,m=n;break}}if(f)break}if(!f&&e.selected){let t=this._rects(e,u).map(e=>a(e,r));d.some(e=>i(t[0],e))||(f=t,p=u)}f&&(e.dir=p,e.dy=m,o.push(f),s.push(e),c.add(e.index),n(e)===2&&l++)}return this._kept=c,s}_finish(e,t,n){n=Math.min(Math.max(n,1e-4),.1);let r=new Set(e.map(e=>e.index));for(let t of e){let e=this._springs.get(t.index),n=e?Math.max(6,yh*e.r):0;e?(Math.hypot(t.x-e.ax,t.y-e.ay)>n&&(e.ax=t.x,e.ay=t.y),t.hasOff&&(!e.off||Math.hypot(t.ox-e.ox,t.oy-e.oy)>n)&&(e.ox=t.ox,e.oy=t.oy),e.off=t.hasOff,Math.abs(t.r-e.r)>yh*e.r&&(e.r=t.r)):(e={ax:t.x,ay:t.y,ox:t.ox,oy:t.oy,off:t.hasOff,r:t.r,miss:0},this._springs.set(t.index,e)),e.miss=0,e.tx=t.x,e.ty=t.y,e.tox=t.ox,e.toy=t.oy,e.tr=t.r,e.dist=t.dist}let i=1-Math.exp(-n/vh);for(let[e,a]of this._springs)!r.has(e)&&(a.miss+=n,a.miss>wh||!t.bodies[e])?this._springs.delete(e):(a.ax+=(a.tx-a.ax)*i,a.ay+=(a.ty-a.ay)*i,a.ox+=(a.tox-a.ox)*i,a.oy+=(a.toy-a.oy)*i,a.r+=(a.tr-a.r)*i);let a=[];for(let[e,n]of this._springs){let r=t.bodies[e],i=this._pc[e],o=n.off&&i;a.push({index:e,x:o?i[0]+n.ox:n.ax,y:o?i[1]+n.oy:n.ay,r:n.r,dist:n.dist,name:t.name(r),sub:t.sub(r),selected:e===t.selected,dim:r.kind===`fork`})}return a}};function Oh(e,t){let n=t*e**-1.5;return Math.sqrt(Math.max(0,1-3/e+2*n))/(1+n)}function kh(e,t){let n=e*e-2*e+t*t;return(e*e-2*t*Math.sqrt(e)+t*t)/(Math.sqrt(Math.max(1e-12,n))*(e**1.5+t))}var Ah=16.5,jh=1.3,Mh=.85,Nh=2e3,Ph=1e3,Fh=600,Ih=300,Lh=450,Rh=220,zh=3,Bh=.5,Vh=.5,Hh=1,Uh=2e3,Wh=3,Gh=6e3,Kh=4e3,qh=.6,Jh=4,Yh=8,Xh=e=>Math.floor(e*20+1e-6)/20;function Zh(e,t=!1){let n=[];for(let t=20;t>=10;t--)n.push({dpr:e,scale:t/20,cut:!1});let r=e*.5;for(let i of t?[]:[1.5,1].filter(t=>e>t)){let e=Math.round(Math.min(1,Math.max(.5,Xh(r/i)))*20);for(let t=e;t>=10;t--)n.push({dpr:i,scale:t/20,cut:!1});r=i*.5}return n.push({dpr:t?e:1,scale:.5,cut:!0}),n}var Qh=e=>(e.dpr*e.scale)**2,$h=1/240,eg=.05,tg=2/9,ng=10,rg=new URLSearchParams(location.search).get(`embed`)===`1`&&window.parent!==window,ig=2.5,ag=6,og=5,sg=4,cg=3,lg=6e3,Q=`Ramnet-Lab`,ug=/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/,dg=[[`Digit1`,`cockpit`],[`Numpad1`,`cockpit`],[`Digit2`,`chase`],[`Numpad2`,`chase`],[`Digit3`,`explore`],[`Numpad3`,`explore`]],fg=1.6,pg=.3,mg=1.6,hg=.6,gg=.45,_g=.35,vg=1.5,yg=16,bg=18*Math.PI/180,xg=6*Math.PI/180,Sg=150,Cg=2,wg=`ru.labels`,Tg=1,Eg=`ru.holo`,Dg=()=>{try{return localStorage.getItem(Eg)!==`0`}catch{return!0}},Og=4.5,kg=3,Ag=new c,jg=new c,Mg=()=>{try{return localStorage.getItem(wg)===`1`}catch{return!1}},Ng=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`Space`],Pg=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Fg=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;async function Ig(){try{return await e()}catch{let e=await(await fetch(`./data/home.json`)).json();for(let t of e.repos)t.kind=t.fork?`fork`:`planet`;return{account:e.account,repos:e.repos,built:e.built,live:!1}}}async function Lg(){try{return await sm({site:rg})}catch{return nm(await(await fetch(`./data/graph.json`)).json())}}var $=new d,Rg=new d,zg=new d,Bg=new c().setFromAxisAngle(new d(1,0,0),-bg),Vg=class{constructor(e){this.container=e,this.adaptive=!0,this.renderScale=1,this.gpuMs=void 0,this.fps=0,this._lastScaleChange=0,this._judgeAt=1/0,this._ladder=[{dpr:1,scale:1,cut:!1}],this._rung=0,this._plungeFrom=null,this._prevCam=new d,this._havePrevCam=!1,this._gpuStart=0,this._gpuPending=!1,this._gpuWin=new Float32Array(Yh),this._gpuN=0,this._sorted=new Float32Array(Yh),this._winStart=0,this._winMeds=[],this._overRun=0,this._underSince=0,this._lastMoveT=0,this._prevSpeedC=0,this._moving=!1,this._sdt=0,this._readD=NaN,this._readC=NaN,this._fwdA=[0,0,0],this._upA=[0,0,0],this._flightCtl={forward:this._fwdA,up:this._upA,throttle:0,afterburner:!1},this._shipS={speedC:0,radiusM:0,rHorizon:0,rPhoton:0,rIsco:0,thrust:0,shipClock:0,outsideClock:0,warn:`none`,nearest:null,bearingDeg:0,course:null,tide:null,fpm:null,cockpit:!1},this._nearest={name:``,dist:0},this._fpm={x:0,y:0},this._onGpuDone=()=>{this._gpuPending=!1,this._onGpuSample(performance.now()-this._gpuStart)},this._v=new N,this.clockPaused=!1,this.selected=-1,this.hoverId=-1,this._hoverXY=null,this._hoverBusy=!1,this._clickBusy=!1,this._down=null,this._fly=null,this._thrust=0,this._prevShipPos=new d,this._shipVel=new d,this._hasPrevShip=!1,this._lostShown=!1,this.tags=[],this.labels=Mg(),this.holoOn=Dg(),this.holoShown=!1,this.projects=new Map,this._rings=[],this._centre=null,this._cardName=null,this._touchPop=-1,this._ckScreen=!1,this.cockpit=null,this.course=null,this._courseIdx=-1,this._courseS={name:``,bearingDeg:0},this.revealed=!1,this._travel=null,this.travelPhases=[],this._fovBase=null,this._wormBlock=``,this._jumps=[]}async init(){let e=new URLSearchParams(location.search),t=Promise.all([Ig(),Lg()]),n=this.engine=new dr(this.container);await n.init(),this._bootEl=this._bootCover(n.canvas),n.setRenderScale(e.has(`dpr`)?Number(e.get(`dpr`))||1:Math.min(window.devicePixelRatio||1,2));let i=this.camera=n.camera;i.fov=60,i.near=.05,i.far=5e3,i.updateProjectionMatrix(),this.input=new _r(n.canvas),this.input.onTouch=()=>this.ui&&this.ui.setTouch(!0),this.fly=new oi(i,n.canvas,this.input),this.fly.setPose(new d(0,6,38),0,Math.atan2(-6,38)),this.color=new R({label:`scene color`,format:`rgba16float`,usage:[`sample`,`storage`,`render`,`copySrc`]}),this.velocity=new R({label:`scene velocity`,format:`rgba16float`,usage:[`sample`,`storage`,`render`]}),this.depth=new R({label:`scene depth`,format:`depth32float`,usage:[`sample`,`render`,`copySrc`]}),this.starfield=new Ni({seed:e.has(`seed`)?Number(e.get(`seed`)):0,size:2048}),this.starfield.bake(),this.blackbody=new bi,this.trace=new Ga({starfield:this.starfield,blackbody:this.blackbody,color:this.color,velocity:this.velocity,depth:this.depth});let[a,o]=await t;this.home=a,this.timeM=0,this.world=new qu({trace:this.trace,starfield:this.starfield,home:a,galaxy:o}),this.post=new oo({camera:i,color:this.color,depth:this.depth,velocity:this.velocity}),this.tagPass=new Dh,this._installHud(),this._buildUi(a,o),this._watchPanels(),this._installHolo(),this.ship=new yl({blackbody:this.blackbody}),this.ship.position.set(0,4,40),this.ship.lookAt(new d(0,0,0)),this.shipRenderer=new Pl({engine:n,ship:this.ship,color:this.color,velocity:this.velocity,depth:this.depth}),this.shipControl=new au(this.ship,this.input),this.flight=new hd({startWorld:[0,4,40],timeRate:ng}),this.shipCamera=new Gl(i,this.ship),this.galaxy=o,this.mode=`explore`,this.setMode(e.get(`mode`)||`explore`);let s=!!(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);if(e.get(`prologue`)!==`0`&&!s&&this._enterPrologue(),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&this._prologue&&this.skipPrologue()}),this._bindPointer(n.canvas),this._initAudio(),this.ui.setLabels(this.labels),e.has(`ui`)||this.ui.setHidden(!0),rg&&(this.input.passWheel=!0,this.ui.setKeys(!1,!1),this.ui.el.dataset.embed=``),this._initQuality(e),e.has(`scale`)&&(this.adaptive=!1,this.setRenderScale(Number(e.get(`scale`))||1)),e.get(`debug`)===`1`){let e=this.fpsEl=document.createElement(`div`);e.style.cssText=`position:fixed;left:8px;top:6px;z-index:50;font:12px/1 ui-monospace,Menlo,monospace;color:#8a8a8a;pointer-events:none`,document.body.appendChild(e)}await r.pipelinesReady(),window.__app=this,window.__flight=this.flight,window.__resetFlight=()=>this.onReturn(),n.start(e=>this._frame(e)),rg&&this._bindHost(),this._revealWhenReady()}_bindHost(){window.addEventListener(`message`,e=>{if(e.source!==window.parent||e.origin!==location.origin)return;let t=e.data||{};t.type===`ramnet:pause`?this.setPaused(!0):t.type===`ramnet:resume`?(this.setPaused(!1),this.revealed&&!this._hostResumed&&(this._hostResumed=!0,this._autoAudio(),this._startPrologue())):t.type===`ramnet:skip`?this.skipPrologue():t.type===`ramnet:select`&&typeof t.repo==`string`&&this.world.login===Q&&!this._prologue&&!this._travel?this.selectByName(t.repo,!0):t.type===`ramnet:info`&&Array.isArray(t.projects)?this.setProjects(t.projects):t.type===`ramnet:travel`&&typeof t.login==`string`&&ug.test(t.login)?this._hostTravel(t.login):t.type===`ramnet:home`?this._hostTravel(Q):t.type===`ramnet:graph`&&this.galaxy.refresh(typeof t.built==`string`?t.built:null,{canApply:()=>!this._travel&&!this._prologue}).catch(()=>{})})}_hostTravel(e){this._prologue&&!this._travel&&(this.skipPrologue(),e===Q)||(this._travel?this._travelNext=e:(this._travelNext=null,e.toLowerCase()===String(this.world.login).toLowerCase()?this._postArrived():this.travel(e)||this._postArrived()))}_postArrived(e){if(!rg)return;let t={type:`ramnet:arrived`,login:this.world.login===Q?null:this.world.login};e&&(t.aborted=!0,t.error=this.travelError||null),window.parent.postMessage(t,location.origin)}_travelEnded(e){this._prologue&&this._endPrologue(),this._postArrived(e);let t=this._travelNext;this._travelNext=null,t&&this._hostTravel(t)}setPaused(e){if(e===!!this.paused)return;this.paused=e;let t=this.audio,n=t&&t.ctx;e?(this.engine.stop(),this._musicWas=!!(t&&t.musicPlaying),this._musicWas&&t.pauseMusic(),n&&n.state===`running`&&n.suspend().catch(()=>{})):(n&&t.started&&n.state===`suspended`&&n.resume().catch(()=>{}),this._musicWas&&t.playMusic(),this._audioPending&&this._autoAudio(),this.engine.start(e=>this._frame(e)))}_autoAudio(){this.paused?this._audioPending=!0:(this._audioPending=!1,this._startAudio())}_startAudio(){let e=this.audio;e.start().catch(()=>{}),e.setTrack(_d[this.ui.track]||_d.immersed),this.ui.musicOn&&e.playMusic()}_initAudio(){let e=this.audio=new Md;this._audioS={proximity:0,thrust:0,stress:0,inside:!1},e.mountMusic(this.ui.$.sndhost),e.onMusicError(()=>this.ui.setMusicError(!0)),(window.requestIdleCallback||(e=>setTimeout(e,1500)))(()=>{try{e.prepare()}catch{}});let t=()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,t,!0),this.paused?this._audioPending=!0:(this._audioPending=!1,this._startAudio())};window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,t,!0)}_audioFrame(e,t){let n=this.audio;if(!n||!n.started)return;let r=this.flight,i=this._audioS,a=r.tide,o=t?r.radiusM:this.camera.position.length();i.proximity=Math.min(1,Math.max(0,1-(o-r.rHorizon)/30)),i.thrust=t?this.input.down(`ShiftLeft`)||this.input.down(`ShiftRight`)?1:Math.min(1,Math.max(0,this.ship.throttle,this.input.down(`KeyS`)?.55:0)):0,i.stress=t&&a?Math.min(1,Math.max(0,a.tideGPerM/1e-4)):0,i.inside=t&&!!a&&a.phase!==`outside`,n.update(i)}_onSound(e){this.audio.setMuted(!e)}_onMusic(e){e?this.audio.playMusic():this.audio.pauseMusic()}_onTrack(e){this.audio.setTrack(_d[e]||_d.immersed)}_onVolume(e){this.audio.setVolume(e),this.audio.setMusicVolume(e)}_plungeCheck(){let e=this.camera.position;if(this.mode!==`explore`||this._travel||this._fly||this.flight.state!==`flying`){this._havePrevCam=!1;return}let t=this._prevCam,n=this._havePrevCam,r=e.length()<zh?e:null;if(!r&&n){let n=e.x-t.x,i=e.y-t.y,a=e.z-t.z,o=n*n+i*i+a*a,s=2*(t.x*n+t.y*i+t.z*a),c=t.lengthSq()-9,l=s*s-4*o*c;if(o>1e-12&&l>=0){let e=(-s-Math.sqrt(l))/(2*o);e>=0&&e<=1&&(r=$.set(t.x+n*e,t.y+i*e,t.z+a*e))}}if(t.copy(e),this._havePrevCam=!0,!r)return;let i=this.fly.velocity,a=i.length(),o=a>.001?[i.x/a,i.y/a,i.z/a]:[-r.x,-r.y,-r.z];this.flight.setPose({world:[r.x,r.y,r.z],beta:Math.min(Bh,a/ng),dir:o,observer:`zamo`}),this.ship.quaternion.copy(this.camera.quaternion),this.ship.position.copy(r),this._plungeFrom=`explore`,this._havePrevCam=!1,this._lostShown=!1,this._stretchSeen=!1,this.setMode(`chase`),this._plungeFrom=`explore`}_tideFrame(){let e=this.flight.tide;if(!e)return;let t=e.phase!==`outside`;(t||this._tideLive)&&tl(e),this._tideLive=t,e.phase===`stretching`&&!this._stretchSeen&&(this._stretchSeen=!0,this._modeBeforeStretch=this._plungeFrom||this.mode,this.mode!==`chase`&&this.setMode(`chase`),this.ship.throttle=0,this.cockpit&&this.cockpit.screens.mars.say(`Horizon crossed. It is gentle here. It will not stay gentle.`,`warn`))}_bootCover(e){e.style.opacity=`0`;let t=document.createElement(`div`);return t.setAttribute(`role`,`status`),t.style.cssText=`position:fixed;inset:0;z-index:5;background:#050607;color:#8f8d86;font:400 13px/1 'Barlow',sans-serif;display:flex;align-items:center;justify-content:center;transition:opacity .4s ease;pointer-events:none`,t.textContent=`Starting the engines`,this.container.appendChild(t),t}async _revealWhenReady(){let e=performance.now(),t=this.engine.canvas;try{await r.pipelinesReady();let t=this.engine.frame;for(;this.engine.frame<t+cg&&performance.now()-e<lg;)await new Promise(e=>setTimeout(e,16));await r.pipelinesReady(),await r.queue.onSubmittedWorkDone()}catch{}t.style.transition=`opacity .4s ease`,t.style.opacity=`1`;let n=this._bootEl;n&&(n.style.opacity=`0`,setTimeout(()=>n.remove(),450)),this.revealed=!0,rg&&(window.parent.postMessage({type:`ramnet:ready`},location.origin),this._prologue||this._postPrologue(`done`,!0)),this._startPrologue(),this._judgeAt=performance.now()+Ph,(window.requestIdleCallback||(e=>setTimeout(e,2e3)))(()=>{try{this._ensureCockpit()}catch{}},{timeout:8e3})}_ensureCockpit(){return this.cockpit||(this.cockpit=new _p({ship:this.ship,camera:this.camera}),this.shipCamera.cockpit=this.cockpit,this.cockpit.setActive(this.mode===`cockpit`),this.cockpit.screens.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen(),this.galaxy.onChange(()=>this._galaxyScreen())),this.cockpit}_startFeed(){if(this._feed||!this.cockpit)return;let e=this.cockpit.screens;this._feed=Hp({home:this.home,galaxy:this.galaxy,onUpdate:t=>{e.mars.setFeed(t);for(let t of this._jumps)e.mars.push(t)},onPoll:t=>e.mars.setLastPoll(t)})}_galaxyScreen(){if(!this.cockpit)return;let e=this.galaxy,t=e.accounts&&e.accounts.get(e.root),n=t?(t.follows||[]).filter(t=>e.accounts.has(t)).length:0;this.cockpit.screens.galaxy.setGalaxy({systems:e.total||(e.accounts?e.accounts.size:0),followed:n})}_repoList(){return this.world.login===Q||this.world.isPrologue?this.home.repos||[]:this.world.bodies.filter(e=>e.kind===`planet`||e.kind===`fork`).map(e=>{let t=e.repo;return{name:t.name,fork:!!t.fork,language:t.language||t.lang||``,description:t.description||t.d||``,pushed:null,url:t.url||(t.full?`https://github.com/`+t.full:``),stars:t.stars||t.sg||0,branches:t.branches||t.moons||[],branchCount:t.branchCount??null,homepage:t.homepage||``}})}_cockpitWorlds(){return this._repoList().map(e=>{let t=this._bodyIndex(e.name),n=t>=0?this.world.bodies[t]:null;return{name:e.name,fork:!!e.fork,language:e.language||``,description:e.description||``,pushed:e.pushed||e.pushed_at||null,orbitM:n?n.params.orbitRadius:0,url:e.url||e.html_url||``}})}_cockpitAction(e){if(e)switch(e.type){case`select`:this.selectByName(e.name);break;case`fly`:this.setCourse(e.name);break;case`open`:/^https?:\/\//i.test(e.url||``)&&window.open(e.url,`_blank`,`noopener`);break;case`chart`:this.ui.openChart()}}setCourse(e,t){let n=e?this._bodyIndex(e):-1;this.course=n>=0?e:null,this._courseIdx=n,this.cockpit&&(this.cockpit.screens.nav.setCourse(this.course),this.course&&!t&&this.cockpit.screens.mars.say(`Course laid in for ${e}.`))}_cockpitFeed(e){(this._ckFeed||=new Op(this)).update(e)}_buildUi(e,t){let n=document.getElementById(`ui-root`);n||(n=document.createElement(`div`),n.id=`ui-root`,n.style.cssText=`position:fixed;inset:0;z-index:10;pointer-events:none`,document.body.appendChild(n)),this.ui=new bm({root:n,home:e,galaxy:t,input:this.input,callbacks:{onSelect:e=>this.selectByName(e),onFly:e=>this.flyTo(e),onSpin:e=>this.setSpin(e),onHiddenChange:e=>{this.hud.hidden=e},onGalaxyOpen:e=>{this.clockPaused=e},onTravel:e=>this.travel(e),onView:e=>this.setMode(e),onHome:()=>this.goHome(),onSkip:()=>this.skipPrologue(),onHolo:e=>this.setHolo(e),onReturn:()=>this.onReturn(),onSound:e=>this._onSound(e),onMusic:e=>this._onMusic(e),onTrack:e=>this._onTrack(e),onVolume:e=>this._onVolume(e),onThemeChange:()=>{}}})}_installHud(){let e=this.engine;this.hud=new Jm({width:window.innerWidth,height:window.innerHeight,dpr:e.renderScale,exposure:this.post.exposure}),e.onResize.push((t,n)=>this.hud.resize(t,n,e.renderScale));for(let e of[`400 13px 'Barlow'`,`600 13px 'Barlow'`,`400 11px 'Michroma'`,`300 15px 'Martian Mono'`])document.fonts?.load(e).catch(()=>{});document.fonts?.ready.then(()=>{this.hud._sig=null});let t=this.post.taau,n=Object.getPrototypeOf(t),i=Object.getOwnPropertyDescriptor(n,`texture`).get,a=Object.getOwnPropertyDescriptor(n,`output`).get,o=null,s=t.render.bind(t);t.render=()=>{s(),o=null;let e=i.call(t).view();this.hud.composite(r.getEncoder(),e)!==e&&(o=this.hud.target.texture)},Object.defineProperty(t,"texture",{get:()=>o||i.call(t),configurable:!0}),Object.defineProperty(t,"output",{get:()=>t.debugView>0?a.call(t):o||i.call(t),configurable:!0})}_watchPanels(){this._rects=[],this._rectsDirty=!0;let e=()=>{this._rectsDirty=!0},t=new ResizeObserver(e);for(let e of this.ui.el.querySelectorAll(`.panel, .spin, .topright, .mark, .hotkeys, .sheet, .views`))t.observe(e);new MutationObserver(e).observe(this.ui.el,{attributes:!0,subtree:!0,attributeFilter:[`hidden`,`data-mode`,`class`]}),window.addEventListener(`resize`,e),document.fonts?.ready.then(e)}_panelRects(){if(this.ui.hidden)return[];if(this._rectsDirty){this._rectsDirty=!1,this._rects=[];let e=window.innerWidth,t=window.innerHeight,n=e<640,r=0,i=e,a=t;for(let o of this.ui.el.querySelectorAll(`.panel, .spin, .topright, .mark, .hotkeys, .sheet, .views`)){let s=o.getBoundingClientRect();s.width<=0||s.height<=0||(this._rects.push([s.left-4,s.top-4,s.right+4,s.bottom+4]),n?o.matches(`.sheet`)&&(a=Math.min(a,s.top)):o.matches(`.panel`)&&s.height>.25*t&&(s.left+s.width/2<e/2?r=Math.max(r,s.right):i=Math.min(i,s.left)))}let o=n?14:32;this._free=n?{l:o,t:56,r:e-o,b:Math.max(120,a-o)}:{l:r+o,t:72,r:i-o,b:t-72},this._free.r-this._free.l<80&&(this._free.l=o,this._free.r=e-o);let s=(this._free.l+this._free.r)/2,c=n?(0+this._free.b)/2:t/2;this._lensTarget=[2*(n?e/2:s)/e-1,1-2*c/t]}return this._rects}_bodyIndex(e){return this.world.bodies.findIndex(t=>(t.kind===`planet`||t.kind===`fork`)&&t.repo.name===e)}_bodyName(e){return e.kind===`moon`?e.branch:e.kind===`wormhole`?e.login:e.kind===`prologue`?e.name:e.repo.name}_bodySub(e){let t=e.params.orbitRadius;return e.kind===`moon`?e.prologue?`moon`:`branch`:e.kind===`wormhole`?`wormhole`:e.kind===`prologue`?`gas giant`:(e.kind===`fork`?`fork, `:``)+`r `+t.toFixed(1)+` M`}selectByName(e,t,n={}){let r=e?this._bodyIndex(e):-1,i=this.selected>=0||!!this._cardName;if(this.selected=r,this.world.focus(r),rg&&!t&&r>=0&&!this.world.isPrologue){let t=this.world.login,n=this.world.bodies[r].repo||{},i=t===Q&&this.ui.byName.get(e)||n,a={description:i.description||i.d||``,language:i.language||i.lang||``,fork:!!i.fork,branches:(i.branches||i.moons||[]).map(String),branchCount:Number.isFinite(i.branchCount)?i.branchCount:null},o=n.full||`${t}/${e}`;window.parent.postMessage({type:`ramnet:selected`,repo:e,full:o,owner:o.split(`/`)[0],login:t===Q?null:t,card:a},location.origin)}if(r<0){if(this.ui.select(null),this._centre=null,e&&this.holoOn&&this.world.login===Q&&this.projects.has(e)){this._openCard(e,-1,null);return}this._closeCard(i);return}let a=this.world.bodies[r].params.orbitRadius,o=ha.get(`spin`),s={orbitRadius:a,clockRate:Oh(a,o),orbitalSpeed:kh(a,o)};this.ui.select(e,s),this.holoOn&&this._openCard(e,r,s),n.centre!==!1&&this._centreOn(r)}_installHolo(){this.holo=new uh({root:this.ui.root||document.getElementById(`ui-root`),onSelect:e=>{this._touchPop=-1;let t=this.world.bodies[e];t&&this.selectByName(this._bodyName(t))},onClose:()=>this.selectByName(null),onNav:e=>{rg?window.parent.postMessage({type:`ramnet:nav`,href:e},location.origin):location.hash=e},onFly:e=>this.flyTo(e)}),this.holo.setOn(this.holoOn),this.ui.setHolo(this.holoOn);let e=this.tagPass,t=e._declutter.bind(e);e._declutter=(e,n)=>{let r=this._rings;r.length=0;for(let t of e){let e=n.bodies[t.index];e&&(e.kind===`planet`||e.kind===`fork`)&&r.push(t)}return t(e,n)}}setHolo(e){this.holoOn=!!e;try{localStorage.setItem(Eg,this.holoOn?`1`:`0`)}catch{}this.holo.setOn(this.holoOn),this.ui.setHolo(this.holoOn),this.holoOn?this.selected>=0&&this.selectByName(this._bodyName(this.world.bodies[this.selected]),!0,{centre:!1}):(this._closeCard(!1),this._touchPop=-1)}setProjects(e){this.projects.clear();for(let t of e)t&&typeof t.repo==`string`&&this.projects.set(t.repo,t);this._cardName&&this.world.login===Q&&this._openCard(this._cardName,this.selected,this._cardPhys)}_openCard(e,t,n){let r=this.world.login,i=r===Q&&!this.world.isPrologue,a=t>=0?this.world.bodies[t]:null,o=a&&a.repo||{},s=i?this.projects.get(e):null,c=i&&this.ui.byName.get(e)||o,l=n?{r:n.orbitRadius,v:n.orbitalSpeed,clock:n.clockRate}:null,u=o.full||`${r}/${e}`,d=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`||typeof e==`number`).map(String):[],f;if(s){let t=!!s.classified;f={name:typeof s.name==`string`&&s.name?s.name:e,kicker:t?`Project / restricted`:`Project`,status:typeof s.status==`string`?s.status:``,sub:t?`${Q} / ${`█`.repeat(8)}`:`${u}${c.language?` · `+c.language:``}`,color:s.color,classified:t,desc:typeof s.desc==`string`?s.desc:``,stack:d(s.stack),branches:d(s.branches).length?d(s.branches):d(c.branches),links:Array.isArray(s.links)?s.links:[],science:l}}else{let t=c.language||c.lang||``,n=c.url||c.html_url||`https://github.com/`+u;f={name:e,kicker:c.fork||a&&a.kind===`fork`?`Fork`:`Repository`,status:c.stars||c.sg?`${c.stars||c.sg} stars`:``,sub:[u,t].filter(Boolean).join(` · `),desc:c.description||c.d||``,stack:[],branches:d(c.branches||c.moons),branchCount:Number.isFinite(c.branchCount)?c.branchCount:null,links:[{label:`Code on GitHub`,href:n},c.homepage?{label:`Live site`,href:c.homepage}:null].filter(Boolean),science:l}}f.fly=this.mode===`explore`&&t>=0,this._cardName=e,this._cardPhys=n,this.holo.open(f)}_closeCard(e=!0){let t=!!this._cardName;this._cardName=null,this._cardPhys=null,this.holo&&this.holo.close(),rg&&e&&(t||e===!0)&&this.revealed&&window.parent.postMessage({type:`ramnet:deselected`},location.origin)}_centreOn(e){this._centre={index:e,aligned:!1},this._fly=null}_centreStep(e,t){let n=this._centre,r=n&&this.world.bodies[n.index];if(!r||this._travel||this._prologue){this._centre=null;return}let i=1-Math.exp(-Math.min(e,.1)*Og),a=t&&this.mode===`chase`,o=a?this.ship.position:this.camera.position,s=$.copy(r.position).sub(o),c=s.length();if(c<1e-6)return;s.multiplyScalar(1/c);let l=!a&&this._rings.find(e=>e.index===n.index);l&&(zg.set(l.x/window.innerWidth*2-1,1-l.y/window.innerHeight*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),zg.dot(s)>.5&&s.copy(zg));let u=Rg.set(0,0,-1).applyQuaternion(a?this.ship.quaternion:this.camera.quaternion);if(n.aligned=u.dot(s)>Math.cos(1.5*Math.PI/180),t)Ag.setFromUnitVectors(u,s),jg.set(0,0,0,1).slerp(Ag,i),this.ship.quaternion.premultiply(jg).normalize();else{let e=Math.atan2(-s.x,-s.z),t=Math.asin(M.clamp(s.y,-1,1));this.fly.yaw=Fg(this.fly.yaw,e,i),this.fly.pitch+=(M.clamp(t,-1.55,1.55)-this.fly.pitch)*i}}flyTo(e){let t=this._bodyIndex(e);if(t<0)return;this.mode!==`explore`&&this.setMode(`explore`);let n=new T().setFromQuaternion(this.camera.quaternion,`YXZ`);this._fly={index:t,t:0,t0:performance.now(),from:{pos:this.camera.position.clone(),yaw:this.fly.yaw,pitch:n.x}},this.fly.velocity.set(0,0,0)}_flyStep(){let e=this._fly,t=this.world.bodies[e.index];if(!t){this._fly=null;return}e.t=(performance.now()-e.t0)/1e3;let n=Pg(Math.min(1,e.t/ig)),r=$.copy(t.position).negate().normalize(),i=Rg.copy(t.position).addScaledVector(r,ag*t.radius),a=this.camera.position.copy(e.from.pos).lerp(i,n),o=zg.copy(t.position).sub(a),s=o.length()||1,c=Math.atan2(-o.x,-o.z),l=Math.asin(M.clamp(o.y/s,-1,1));this.fly.velocity.set(0,0,0),this.fly.setPose(a,Fg(e.from.yaw,c,n),e.from.pitch+(l-e.from.pitch)*n)}setSpin(e){_a(e),this.world._rebuildLights(),this.ui.setSpinValue(e)}goHome(){return this.travel(Q)}travel(e,t={}){if(this._prologue&&!t.prologue&&!this._travel&&this.skipPrologue(),this._travel||!e||e===this.world.login)return!1;let n=this._travel={login:e,phase:`dive`,t:0,s:0,mul:1,dim:1,ready:!1,failed:null,body:null,from:null,q0:null,look:null,loading:!1,prologue:!!t.prologue,k0:t.k0||0};this.travelPhases=[`dive`],this.ui.setTravelError(null),this._fly=null,this._lostShown=!1;let r=this.mode===`explore`?this.camera.position:this.ship.position,i=1/0;for(let t of this.world.bodies){if(t.kind!==`wormhole`)continue;let a=t.login===e?-1:t.position.distanceTo(r);a<i&&(i=a,n.body=t)}if(this.mode===`explore`){let e=new T().setFromQuaternion(this.camera.quaternion,`YXZ`);n.from={pos:this.camera.position.clone(),yaw:this.fly.yaw,pitch:e.x}}else n.from={pos:this.ship.position.clone()},n.q0=this.ship.quaternion.clone(),n.look=this.ship.quaternion.clone();return n.body||(n.ahead=new d(0,0,-1).applyQuaternion(this.mode===`explore`?this.camera.quaternion:this.ship.quaternion).multiplyScalar(40).add(n.from.pos)),this.world.hasSystem(e)?n.ready=!0:(n.loading=!0,(this.galaxy.full?Promise.resolve():this.galaxy.ensureFull().catch(()=>{})).then(()=>this.world.hasSystem(e)?(n.ready=!0,null):um(e).then(e=>{dm(this.world.galaxy,e),n.ready=!0})).catch(e=>{n.failed=e})),!0}_travelPose(e){let t=this._travel,n=t.body,r=Rg;n?r.copy(n.position).sub(t.from.pos).normalize().multiplyScalar(-1.1*n.radius).add(n.position):r.copy(t.ahead);let i=n?n.position:t.ahead;if(this.mode===`explore`){let n=this.camera.position.copy(t.from.pos).lerp(r,e),a=zg.copy(i).sub(n),o=a.length()||1,s=Math.atan2(-a.x,-a.z),c=Math.asin(M.clamp(a.y/o,-1,1));this.fly.velocity.set(0,0,0),this.fly.setPose(n,Fg(t.from.yaw,s,e),t.from.pitch+(c-t.from.pitch)*e)}else{let n=this.ship;n.position.copy(t.from.pos).lerp(r,e),n.lookAt(i),t.prologue&&n.quaternion.multiply(Bg),t.look.copy(n.quaternion),n.quaternion.copy(t.q0).slerp(t.look,e),this.flight.positionOut[0]=n.position.x,this.flight.positionOut[1]=n.position.y,this.flight.positionOut[2]=n.position.z}}_startPose(e){this.mode===`explore`?(this.fly.velocity.set(0,0,0),this.fly.setPose($.set(0,6,38).multiplyScalar(e),0,Math.atan2(-6,38))):(this.ship.velocity.set(0,0,0),this.ship.position.set(0,4,40).multiplyScalar(e),this.ship.lookAt($.set(0,0,0)))}_swapSystem(e,t){if(this.world.setSystem(e),(this.selected>=0||this._cardName)&&this._closeCard(),this.selected=-1,this._centre=null,this._touchPop=-1,this.hoverId=-1,this.tags=[],this._fly=null,this.ui.setSystem(e,this._repoList()),this.ui.setSpinValue(ha.get(`spin`)),this.ui.setHomeVisible(e!==Q),this.setCourse(null,!0),this.flight.respawn(),this._hasPrevShip=!1,this._tideLive=!1,tl(),this.fly.setPose(new d(0,6,38),0,Math.atan2(-6,38)),this._startPose(.5),t){this.cockpit&&(this.cockpit.screens.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen());return}let n=`jumped to ${e}`;if(this._jumps.push(n),this._jumps.length>20&&this._jumps.shift(),this.cockpit){let t=this.cockpit.screens;t.worlds.setWorlds(this._cockpitWorlds(),this.world.login),this._galaxyScreen(),t.mars.say(`Arrived at ${e}.`),t.mars.push(n)}}_travelFailed(e){let t=e.failed,n=t&&t.code===`rate_limited`?fm(t):t&&t.code===`not_found`?`${e.login} is not on GitHub.`:`Could not reach ${e.login}. Try again in a moment.`;this.ui.setTravelError(n),this.cockpit&&this.cockpit.screens.mars.say(n,`warn`),this._wormBlock=e.login,e.phase=`abort`,e.t=0,e.s0=e.s,e.d0=e.dim,this.travelError=n}_travelStep(e){let t=this._travel;if(!t)return;let n=e=>{t.phase=e,t.t=0,this.travelPhases.push(e)};if(t.failed&&t.phase!==`abort`&&t.phase!==`emerge`&&this._travelFailed(t),t.t+=e,t.phase===`dive`){let e=Math.min(1,t.t/fg);t.s=t.k0?(3-2*e)*e*e+t.k0*e*(1-e)*(1-e):Pg(e),t.mul=1-.55*t.s;let r=Math.max(0,(t.t/fg-.65)/.35);t.dim=1-.65*Math.min(1,r),this._travelPose(t.s),t.t>=fg&&t.ready&&(n(`throat`),t.mul=gg,t.dim=_g,this._swapSystem(t.login,t.prologue))}else if(t.phase===`throat`)this._startPose(.5),t.t>=pg&&n(`emerge`);else if(t.phase===`emerge`){let e=Math.min(1,t.t/mg),n=Pg(e);t.mul=gg+.55*n,t.dim=_g+.65*Math.min(1,e/.4),this._startPose(.5+.5*n),e>=1&&(t.mul=1,t.dim=1,this.travelPhases.push(`done`),this._travel=null,this._startPose(1),this._travelEnded(!1))}else if(t.phase===`abort`){let e=Math.min(1,t.t/hg);t.s=t.s0*(1-Pg(e)),t.mul=1-.55*t.s,t.dim=1-(1-t.d0)*(1-e),this._travelPose(t.s),e>=1&&(this.travelPhases.push(`aborted`),this._travel=null,this._travelEnded(!0))}}_wormholeCheck(){if(this._travel||this._prologue||this.flight.state===`lost`)return;let e=this.ship.position;for(let t of this.world.bodies){if(t.kind!==`wormhole`)continue;let n=t.position.distanceTo(e);if(t.login===this._wormBlock)n>2.5*t.radius&&(this._wormBlock=``);else if(n<vg*t.radius){this.travel(t.login);return}}}_enterPrologue(){this.world.setPrologue();let e=this.world.prologue,t=new d(...e.camera),n=new d(...e.wormhole.position),r=$.copy(n).sub(t),i=r.length();r.normalize();let a=n.clone().addScaledVector(r,-6*e.wormhole.radius),o=a.distanceTo(t),s=Math.max(i-o-1.1*e.wormhole.radius,1),c=Math.min(2,2*o/yg*fg/s),l=new d(...e.look);this.mode===`explore`&&window.innerWidth<.8*window.innerHeight&&l.sub(t).applyAxisAngle(new d(0,1,0),-xg).add(t),this._prologue={phase:`wait`,t:0,c0:t,end:a,look0:l,worm:n,k0:c,skipped:!1,pos:new d,look:new d},this.flight.setPose({world:e.camera,observer:`static`}),this._prologuePose(t,this._prologue.look0),this.ui.setSkip(!0)}_startPrologue(){let e=this._prologue;e&&e.phase===`wait`&&this.revealed&&(!rg||this._hostResumed)&&(e.phase=`drift`,this._postPrologue(`start`))}_prologueStep(e){let t=this._prologue;if(!t||t.phase===`dive`)return;t.phase===`drift`&&(t.t+=e);let n=Math.min(1,t.t/yg);t.pos.copy(t.c0).lerp(t.end,n*n),t.look.copy(t.look0).lerp(t.worm,Pg(n)),this._prologuePose(t.pos,t.look),n>=1&&(t.phase=`dive`,this.travel(Q,{prologue:!0,k0:t.k0}),this._postPrologue(`dive`))}_prologuePose(e,t){if(this.mode===`explore`){let n=zg.copy(t).sub(e),r=n.length()||1;this.fly.velocity.set(0,0,0),this.fly.setPose(e,Math.atan2(-n.x,-n.z),Math.asin(M.clamp(n.y/r,-1,1)))}else{let n=this.ship;n.velocity.set(0,0,0),n.position.copy(e),n.lookAt(t),n.quaternion.multiply(Bg);let r=this.flight.positionOut;r[0]=e.x,r[1]=e.y,r[2]=e.z}}get prologuePhase(){return this._prologue?this._prologue.phase:null}skipPrologue(){let e=this._prologue;return e?(e.skipped=!0,this._travel&&(this._travel=null,this.travelPhases.push(`skipped`)),this.world.isPrologue&&this._swapSystem(Q,!0),this._startPose(1),this._travelEnded(!1),!0):!1}_endPrologue(){let e=this._prologue;this._prologue=null,this.ui.setSkip(!1),this._postPrologue(`done`,e.skipped)}_postPrologue(e,t){if(!rg)return;let n={type:`ramnet:prologue`,phase:e};t&&(n.skipped=!0),window.parent.postMessage(n,location.origin)}onReturn(){this.flight.respawn(),this.ship.velocity.set(0,0,0),this.ship.position.set(0,4,40),this.ship.lookAt(new d(0,0,0)),this._lostShown=!1,this._hasPrevShip=!1;let e=this._modeBeforeStretch||this._plungeFrom||this.mode;this._modeBeforeStretch=null,this._plungeFrom=null,this._stretchSeen=!1,this._tideLive=!1,tl(),this.setMode(e),e===`explore`&&(this.fly.velocity.set(0,0,0),this.fly.setPose(new d(0,6,38),0,Math.atan2(-6,38)),this._havePrevCam=!1),this.ui.setMode(e===`explore`?`explore`:`ship`)}async pickAt(e,t){let n=this.post.internalSize(new N);return this.trace.setCursor(e*n.x/window.innerWidth,t*n.y/window.innerHeight),await this.trace.pick()??-1}_bindPointer(e){e.addEventListener(`click`,e=>{this.mode===`chase`&&e.pointerType!==`touch`&&((this.holoShown?this.holo.ringAt(e.clientX,e.clientY):-1)>=0?this._sceneTap(e.clientX,e.clientY,!1):this.input.requestLock())});let t=()=>this.mode===`cockpit`&&this.cockpit;e.addEventListener(`pointerdown`,n=>{let r=t();if(r&&(n.pointerType!==`touch`||n.isPrimary)){try{e.setPointerCapture(n.pointerId)}catch{}r.pointerDown(n.clientX,n.clientY,window.innerWidth,window.innerHeight,n.button)}}),e.addEventListener(`pointermove`,n=>{let r=t();if(!r||n.pointerType===`touch`&&!n.isPrimary)return;let i=r.pointerMove(n.clientX,n.clientY,window.innerWidth,window.innerHeight).cursor||``;this._ckScreen=i===`pointer`||!!r.down,this._ckCursor=i,e.style.cursor=i===`grab`&&this.hoverId>=0?`pointer`:i}),e.addEventListener(`pointerup`,e=>{let n=t();if(!n||e.pointerType===`touch`&&!e.isPrimary)return;let r=n.pointerUp(e.clientX,e.clientY,window.innerWidth,window.innerHeight,e.button);r.action?this._cockpitAction(r.action):r.empty&&this._sceneTap(e.clientX,e.clientY,e.pointerType===`touch`)}),e.addEventListener(`wheel`,e=>{let n=t();n&&n.wheel(e.clientX,e.clientY,e.deltaY,window.innerWidth,window.innerHeight)&&e.preventDefault()},{passive:!1}),window.addEventListener(`keydown`,e=>{e.code!==`Escape`||this._prologue||t()&&t().escape()||this._cardName&&!(this.ui.mode===`explore`&&this.ui.selected)&&this.selectByName(null)}),e.addEventListener(`pointerdown`,e=>{e.button===0&&(this._down={x:e.clientX,y:e.clientY})}),e.addEventListener(`pointerup`,e=>{let t=this._down;if(this._down=null,e.button!==0||!t||this.mode===`cockpit`||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=og)return;let n=e.pointerType===`touch`;this.mode===`explore`&&this.ui.mode===`explore`?this._sceneTap(e.clientX,e.clientY,n):this.mode===`chase`&&n&&this.ui.mode===`ship`&&this._sceneTap(e.clientX,e.clientY,!0)}),e.addEventListener(`pointermove`,e=>{this._hoverXY=e.buttons||e.pointerType===`touch`?null:[e.clientX,e.clientY]}),e.addEventListener(`pointerleave`,()=>{this._hoverXY=null,this.hoverId=-1,this._pickHover=-1,e.style.cursor=``})}async _planetAt(e,t){let n=this.holoShown?this.holo.ringAt(e,t):-1;if(n<0&&this.mode===`explore`){this._clickBusy=!0;try{n=await this.pickAt(e,t)}finally{this._clickBusy=!1}let r=this.world.bodies[n];r&&r.kind===`moon`&&(n=r.parent)}let r=this.world.bodies[n];return r&&(r.kind===`planet`||r.kind===`fork`)&&!r.prologue?n:-1}async _sceneTap(e,t,n){if(!this.holoShown&&this.mode!==`explore`)return;let r=await this._planetAt(e,t);if(n&&this.holoShown){if(r>=0&&r!==this._touchPop&&r!==this.selected){this._touchPop=r;return}if(this._touchPop=-1,r<0)return}r<0?(this.selected>=0||this._cardName)&&this.selectByName(null):(this.selectByName(this._bodyName(this.world.bodies[r])),!rg&&!this.holoOn&&this.mode===`explore`&&this.ui.revealForSelection())}_hoverStep(){let e=this._hoverXY,t=e&&this.holoShown&&!this.input.locked&&!(this.mode===`cockpit`&&this._ckScreen)?this.holo.ringAt(e[0],e[1]):-1,n=performance.now(),r=this._ringHold;t>=0?this._ringHold={i:t,t:n,x:e[0],y:e[1]}:e&&r&&n-r.t<300&&Math.hypot(e[0]-r.x,e[1]-r.y)<4&&(t=r.i);let i=this.mode===`explore`&&this.ui.mode===`explore`;this.hoverId=t>=0?t:i?this._pickHover??-1:-1,e&&!i&&this.mode===`cockpit`&&!this._ckScreen&&(this.engine.canvas.style.cursor=this.hoverId>=0?`pointer`:this._ckCursor||``),e&&this.mode===`chase`&&!this.input.locked&&(this.engine.canvas.style.cursor=this.hoverId>=0?`pointer`:``),!e||this._hoverBusy||this._clickBusy||!i?i?t>=0&&(this.engine.canvas.style.cursor=`pointer`):this._pickHover=-1:this.engine.frame%sg?t>=0&&(this.engine.canvas.style.cursor=`pointer`):(this._hoverBusy=!0,this.pickAt(e[0],e[1]).then(e=>{this._hoverBusy=!1;let t=e>=0?this.world.bodies[e]:null;this._pickHover=this._hoverXY?t&&t.kind===`moon`?t.parent:e:-1;let n=this.world.bodies[this._pickHover];this.engine.canvas.style.cursor=this.hoverId>=0||n&&n.kind!==`wormhole`&&!n.prologue?`pointer`:``}))}setRenderScale(e){this.renderScale=M.clamp(Math.round(e*20)/20,Vh,Hh),this.post.setScale(this.renderScale)}get quality(){return{rung:this._rung,dpr:this.engine.renderScale,scale:this.renderScale,steps:this.trace.maxStepsRest}}_initQuality(e){let t=e.has(`dpr`),n=t?Number(e.get(`dpr`))||1:Math.min(window.devicePixelRatio||1,2);this._ladder=Zh(n,t);let r=0;if(!e.has(`scale`)&&window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches){let e=1/0;this._ladder.forEach((t,n)=>{let i=Math.abs(t.dpr*t.scale-1);i<e-1e-9&&(e=i,r=n)})}this._applyRung(r)}_applyRung(e){let t=this._ladder[e];this._rung=e,t.dpr!==this.engine.renderScale&&this.engine.setRenderScale(t.dpr),t.scale!==this.renderScale&&this.setRenderScale(t.scale),this.trace.maxStepsRest=t.cut?Lh:Fh,this.trace.maxStepsMoving=t.cut?Rh:Ih}setMode(e){let t=this.mode;this.mode=e,this._fly=null;let n=this.camera;if(e===`explore`){if(n.fov=60,n.near=.01,n.far=5e3,n.updateProjectionMatrix(),this.ship.setView(`external`),t!==`explore`){let e=new T().setFromQuaternion(n.quaternion,`YXZ`);this.fly.velocity.set(0,0,0),this.fly.setPose(n.position,e.y,e.x)}}else this.shipCamera.setMode(e);this.fly.enabled=e===`explore`,e===`explore`&&(this._plungeFrom=null),this._havePrevCam=!1,this.shipControl.mouseSteer=e!==`cockpit`,e===`cockpit`&&(this._ensureCockpit(),this._startFeed()),this.cockpit&&this.cockpit.setActive(e===`cockpit`),this.input.consumeLook(),this.ui&&this.ui.setView(e),this.ui&&(this.ui.mode===`explore`||this.ui.mode===`ship`)&&this.ui.setMode(e===`explore`?`explore`:`ship`)}setLabels(e){this.labels=!!e;try{localStorage.setItem(wg,this.labels?`1`:`0`)}catch{}this.ui&&this.ui.setLabels(this.labels),this.labels||(this.tags=[])}cycleMode(){this.setMode({explore:`chase`,chase:`cockpit`,cockpit:`explore`}[this.mode])}_frame(e){this._sdt=this._sdt?this._sdt+(e-this._sdt)*tg:e,this._sdt=M.clamp(this._sdt,$h,eg);let t=this._sdt;this._fovBase!==null&&(this.camera.fov=this._fovBase,this._fovBase=null),this._manual=this.engine.frame===this._seenFrame,this._seenFrame=this.engine.frame,r.beginFrame(),I.fields.frameIndex.value=r.frame,Un.dt.value=t,Un.time.value+=t;let n=document.activeElement,i=!!n&&(n.tagName===`INPUT`&&n.type!==`range`||n.tagName===`TEXTAREA`||n.isContentEditable),a=this.ui.mode;this.input.enabled=!i&&a!==`galaxy`&&a!==`lost`&&!this._travel&&!this._prologue,this.input.hit(`KeyC`)&&this.cycleMode(),this.input.hit(`KeyL`)&&this.setLabels(!this.labels),this.input.hit(`KeyO`)&&this.setHolo(!this.holoOn);for(let[e,t]of dg)this.input.hit(e)&&this.mode!==t&&this.setMode(t);(this.input.hit(`Digit0`)||this.input.hit(`Numpad0`))&&this.world.login!==Q&&this.goHome();let o=!1;for(let e=0;e<Ng.length;e++)if(this.input.down(Ng[e])){o=!0;break}if(this._fly&&(o||Math.abs(this.input.look.x)+Math.abs(this.input.look.y)>0)&&(this._fly=null),this._centre){let e=Math.abs(this.input.look.x)+Math.abs(this.input.look.y)>kg,t=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`].some(e=>this.input.down(e)),n=this.mode===`cockpit`&&this.cockpit&&this.cockpit.down&&this.cockpit.down.moved>=og;(e||n||(this.mode===`explore`?o:t)||this.input.dolly||this.input.pan.x||this.input.pan.y)&&(this._centre=null)}let s=this.flight.speedC;this._moving=o||!!this._fly||this.fly.velocity.lengthSq()>.01||Math.abs(s-this._prevSpeedC)>1e-5,this._prevSpeedC=s,this._moving&&(this._lastMoveT=performance.now()),this._centre&&this.mode===`explore`&&this._centreStep(t,!1),this.fly.update(t),this._fly&&this._flyStep(),this._plungeCheck(),this.mode!==`explore`&&(this.input.consumeDolly(),this.input.consumePan());let c=this.mode!==`explore`;c&&this.ship.velocity.set(0,0,0),this.shipControl.update(t,c),this._centre&&c&&this._centreStep(t,!0),c&&!this._travel&&!this._prologue&&this._flightStep(t),this._prologueStep(t),this._travelStep(t),c&&this._wormholeCheck(),this._tideFrame(),this._audioFrame(t,c),this.ui.setZoom(this.mode===`cockpit`&&this.cockpit.zoomName!==null),c&&(this.mode===`cockpit`&&(this._cockpitFeed(t),this.cockpit.update(t)),this.shipCamera.update(t)),this._cameraFrame(c,t),Nl(this.world.isPrologue?$.copy(this.ship.position).setLength(Sg):this.ship.position),this.post.beginFrame();let l=this.post.internalSize(this._v);this.clockPaused||(this.timeM+=t*ng*(c?this.flight.dtdtau:1)),this.world.update(t,this.timeM),this.trace.render(l.x,l.y),this.shipRenderer.render(this.camera,l.x,l.y),this.tagPass.setSource(this.trace.hitTexture||null),this.tagPass.setDepth(this.trace.depthStore,this.depth),this.tagPass.record(l.x,l.y,this.world.bodies.length),this._hoverStep(),this._hudFrame(t,c,l),this.post.render(),this.post.endFrame(),r.submit(),this.input.endFrame(),this._trackGpu(e)}_hudFrame(e,t,n){let r=this.ui,i=this.camera,a=this.flight,o=r.mode,s={mode:`none`,hidden:r.hidden};if(t)a.state===`lost`&&o!==`lost`&&!this._lostShown&&(this._lostShown=!0,r.showLost({shipClock:a.shipClock})),o===`ship`?(this.tags=this.labels||this._holoWanted()?this._tagFrame(e,n):[],this.labels||(this.tags=[]),s={mode:`ship`,hidden:r.hidden,ship:this._shipState(e),tags:this.tags}):this.tags=[];else{let t=i.position,a=Xi(zi([t.x,t.y,t.z])),c=a<1?Math.sqrt(1-a):1/Math.sqrt(1+a),l=t.length(),u=Math.round(l*10),d=Math.round(c*1e3);(u!==this._readD||d!==this._readC)&&(this._readD=u,this._readC=d,this.readouts={distance:l,clockRate:c},r.setReadouts(this.readouts)),o===`explore`?(this.tags=this.labels||this._holoWanted()?this._tagFrame(e,n):[],this.labels||(this.tags=[]),s={mode:`explore`,hidden:r.hidden,tags:this.tags,chevron:this.labels?this._chevron():null}):this.tags=[]}t||(this._lostShown=!1),s.exact=this._manual,this.hud.tagLayer.holo=this.holoShown,this.hud.draw(s),this._holoFrame(e)}_holoWanted(){let e=this.ui.mode;return this.mode===`cockpit`&&this.cockpit&&this.cockpit.zoomName!==null?!1:this.holoOn&&this.revealed&&!this._prologue&&!this._travel&&!this.world.isPrologue&&(e===`explore`||e===`ship`)&&(this.mode===`explore`||this.flight.state!==`lost`)}_holoFrame(e){let t=this._holoWanted();if(t!==this.holoShown&&(this.holoShown=t,t||(this._touchPop=-1)),!t&&!this.holo.visible)return;let n=this._holoF||={tagged:new Set,lens:[0,0]};n.show=t,n.dt=e,n.camera=this.camera,n.width=window.innerWidth,n.height=window.innerHeight,n.lens=this.lens||n.lens,n.bodies=this.world.bodies,n.rings=this._rings,n.selected=this.selected,n.hover=this.hoverId,n.tagged.clear();for(let e of this.tags)n.tagged.add(e.index);if(n.avoid=this.mode===`cockpit`?this._panelRects().concat(this._cockpitRects()):this._panelRects(),n.glass=this.mode===`cockpit`?this.cockpit:null,n.clip=this.mode===`cockpit`&&this.cockpit?this.cockpit.windowPolygon(n.width,n.height,this.camera.fov,this._winPoly||=[]):null,this.holo.el.toggleAttribute(`data-ship-touch`,this.mode!==`explore`&&this.ui._touch),this.holo.frame(n),!t)return;let r=this._touchPop>=0?this._touchPop:this.hoverId,i=this.world.bodies[r],a=i&&r!==this.selected&&(i.kind===`planet`||i.kind===`fork`)?this._rings.find(e=>e.index===r):null;if(a){let e=i.repo||{},t=this.world.login===Q?(this.ui.byName.get(e.name)||{}).language||e.lang:e.lang||e.language;this.holo.hoverPopup({index:r,name:this._bodyName(i),sub:[i.kind===`fork`?`fork`:`planet`,t,`r `+i.params.orbitRadius.toFixed(1)+` M`].filter(Boolean).join(` · `),x:a.x,y:a.y,r:Math.min(60,Math.max(8,a.r))},this._touchPop>=0)}else this.holo.hoverPopup(null)}_tagFrame(e,t){let n=this.camera,r=this._tagArgs||={internal:[0,0],lens:[0,0],name:e=>this._bodyName(e),sub:e=>this._bodySub(e)};r.dt=e,r.bodies=this.world.bodies,r.camera=n,r.selected=this.selected,r.hover=this.hoverId,r.width=window.innerWidth,r.height=window.innerHeight,r.internal[0]=t.x,r.internal[1]=t.y,r.lens=this.lens||r.lens;let i=this._panelRects();return r.avoid=this.mode===`cockpit`?i.concat(this._cockpitRects()):this.mode===`chase`?i.concat(Jm.shipAvoid(r.width,r.height)):i,this.tagPass.update(r)}_cockpitRects(){let e=this.cockpit,t=this.camera,n=this._ckRects||=[];if(n.length=0,!e||!e.quads)return n;t.updateMatrixWorld(),t.matrixWorldInverse&&t.matrixWorldInverse.copy(t.matrixWorld).invert();let r=window.innerWidth,i=window.innerHeight;for(let a of Object.keys(e.quads)){let o=e.quads[a],s=e.meshes[a];if(!o||!s)continue;s.updateWorldMatrix(!0,!1);let c=1/0,l=1/0,u=-1/0,d=-1/0,f=!1;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){if($.copy(o.center).addScaledVector(o.right,e*o.w/2).addScaledVector(o.up,n*o.h/2),s.localToWorld($),Rg.copy($).applyMatrix4(t.matrixWorldInverse).z>=-t.near*.5){f=!0;break}$.project(t),c=Math.min(c,($.x*.5+.5)*r),u=Math.max(u,($.x*.5+.5)*r),l=Math.min(l,(.5-$.y*.5)*i),d=Math.max(d,(.5-$.y*.5)*i)}!f&&u>0&&c<r&&d>0&&l<i&&n.push([c-6,l-6,u+6,d+6])}return n}_chevron(){let e=this.selected,t=this.world.bodies[e];if(e<0||!t||this.ui.hidden||this.tags.some(t=>t.index===e)||!this._free)return null;let n=window.innerWidth,r=window.innerHeight,i=this._free,a=this.camera,o=$.copy(t.position).applyMatrix4(a.matrixWorldInverse),s=o.z<0,c=a.projectionMatrix.elements,l=(c[0]*o.x+c[8]*o.z)/-o.z,u=(c[5]*o.y+c[9]*o.z)/-o.z;s||(l=-l,u=-u);let d=(l*.5+.5)*n,f=(.5-u*.5)*r,p=(i.l+i.r)/2,m=(i.t+i.b)/2,h=d-p,g=f-m;Math.hypot(h,g)<.001&&(h=1,g=0);let _=(i.r-i.l)/2,v=(i.b-i.t)/2,y=Math.min(_/Math.max(Math.abs(h),1e-6),v/Math.max(Math.abs(g),1e-6)),b=Math.hypot(h,g),x=Math.abs(h)*v>=Math.abs(g)*_?h<0?`left`:`right`:g<0?`top`:`bottom`;return{x:p+h*y,y:m+g*y,ax:h/b,ay:g/b,side:x,name:this._bodyName(t)}}_shipState(e){let t=this.flight,n=this.ship,r=this.camera,i=n.position;this._hasPrevShip&&e>0&&this._shipVel.copy(i).sub(this._prevShipPos).multiplyScalar(1/e),this._prevShipPos.copy(i),this._hasPrevShip=!0;let a=this.input.down(`KeyW`)||this.input.down(`KeyS`)||this.shipControl.forced&&this.shipControl.forced.throttle>0?this.shipControl.forced?this.shipControl.forced.throttle:1:0;this._thrust+=(a-this._thrust)*(1-Math.exp(-e*5));let o=$.set(0,0,-1).applyQuaternion(n.quaternion),s=Rg.set(1,0,0).applyQuaternion(n.quaternion),c=zg.copy(i).negate().normalize(),l=Math.atan2(c.dot(s),c.dot(o))*180/Math.PI,u=null,d=this._courseIdx>=0?this.world.bodies[this._courseIdx]:null;d&&(c.copy(d.position).sub(i).normalize(),u=this._courseS,u.name=this.course,u.bearingDeg=Math.atan2(c.dot(s),c.dot(o))*180/Math.PI);let f=null,p=1/0,m=null;for(let e of this.world.bodies){let t=Math.max(0,e.position.distanceTo(i)-e.radius);t<p&&(p=t,m=e)}m&&(f=this._nearest,f.name=this._bodyName(m),f.dist=p);let h=null;if(this._shipVel.length()>1e-4){let e=$.copy(this._shipVel).normalize().multiplyScalar(100).add(r.position);if(Rg.copy(e).applyMatrix4(r.matrixWorldInverse).z<0){let t=e.project(r);h=this._fpm,h.x=(t.x*.5+.5)*window.innerWidth,h.y=(.5-t.y*.5)*window.innerHeight}}let g=this._shipS;return g.speedC=t.speedC,g.radiusM=t.radiusM,g.rHorizon=t.rHorizon,g.rPhoton=t.rPhoton,g.rIsco=t.rIsco,g.thrust=this._thrust,g.shipClock=t.shipClock,g.outsideClock=t.outsideClock,g.warn=t.warn,g.nearest=f,g.bearingDeg=l,g.course=u,g.tide=t.state===`stretching`?t.tide:null,g.fpm=h,g.cockpit=this.mode===`cockpit`,g.forecast=t.radiusM<15&&t.state===`flying`?t.escapeForecast(Tg):null,g}_flightStep(e){let t=this.flight,n=this.ship,r=this.input;$.set(0,0,-1).applyQuaternion(n.quaternion).toArray(this._fwdA),$.set(0,1,0).applyQuaternion(n.quaternion).toArray(this._upA);let i=this.shipControl.forced,a=this._flightCtl;a.throttle=i?i.throttle:+!!r.down(`KeyW`)-!!r.down(`KeyS`),a.afterburner=r.down(`ShiftLeft`)||r.down(`ShiftRight`),t.update(e,a),n.position.set(t.positionOut[0],t.positionOut[1],t.positionOut[2])}_lensShift(e,t){let n=this.camera,r=!e&&this.ui.mode===`explore`&&!this.ui.hidden;r&&this._panelRects();let i=r&&this._lensTarget?this._lensTarget:[0,0],a=this.lens||=[0,0],o=1-Math.exp(-Math.min(.1,t)*11.5);a[0]+=(i[0]-a[0])*o,a[1]+=(i[1]-a[1])*o,Math.abs(i[0]-a[0])<1e-4&&(a[0]=i[0]),Math.abs(i[1]-a[1])<1e-4&&(a[1]=i[1]),n.updateProjectionMatrix();let s=n.projectionMatrix.elements;s[8]=-a[0],s[9]=-a[1],n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}_cameraFrame(e,t){let n=this.camera.position;this.trace.setCameraTetrad(e?this.flight.tetradAt([n.x,n.y,n.z]):null);let r=this._travel,i=1;e&&this.world.isPrologue&&(i=r&&r.prologue?1+(1-r.s):Cg),this.post.params.exposure.value=(e?this.flight.fade**4:1)*(r?r.dim:1)*i,this._travel&&(this._fovBase=this.camera.fov,this.camera.fov=this._fovBase*this._travel.mul),this._lensShift(e,t)}_trackGpu(e){!this._gpuPending&&this.engine.frame%Jh===0&&(this._gpuPending=!0,this._gpuStart=performance.now(),r.queue.onSubmittedWorkDone().then(this._onGpuDone)),this.fps=this.fps?this.fps+(1/Math.max(e,1e-4)-this.fps)*.05:60,this.fpsEl&&this.engine.frame%15==0&&(this.fpsEl.textContent=`${this.fps.toFixed(0)} fps  gpu ${(this.gpuMs??0).toFixed(1)} ms  rung ${this._rung}/${this._ladder.length-1}  dpr ${this.engine.renderScale.toFixed(2)}  scale ${this.renderScale.toFixed(2)}  steps ${this.trace.maxStepsRest}/${this.trace.maxStepsMoving}`)}_onGpuSample(e){this._gpuWin[this._gpuN++]=e,this._gpuN<Yh||(this._gpuN=0,this._sorted.set(this._gpuWin),this._sorted.sort(),this._onGpuTime((this._sorted[Yh/2-1]+this._sorted[Yh/2])/2))}_onGpuTime(e){this.gpuMs=e;let t=performance.now();if(!this.adaptive||!(t>=this._judgeAt))return;this._winStart||=t,this._winMeds.push(e),e<Ah*qh&&!this._moving&&t-this._lastMoveT>1e3?this._underSince||=t:this._underSince=0;let n=0;if(t-this._winStart>=Uh){let e=this._winMeds.slice().sort((e,t)=>e-t);n=e[e.length>>1],this._winMeds.length=0,this._winStart=t,this._overRun=n>Ah?this._overRun+1:0}let r=this._ladder,i=this._rung,a=r.length-1,o=i;if(n>Ah*jh){if(t-this._lastScaleChange<Nh){this._overRun=Math.max(this._overRun,Wh);return}let e=Qh(r[i])*Mh*Ah/n;o=r.findIndex((t,n)=>n>i&&Qh(t)<=e),o<0&&(o=a)}else{if(t-this._lastScaleChange<Kh)return;this._overRun>=Wh?o=Math.min(a,i+1):this._underSince&&t-this._underSince>=Gh&&(o=Math.max(0,i-1))}o!==i&&(this._applyRung(o),this._lastScaleChange=t,this._overRun=0,this._underSince=0,this._winMeds.length=0,this._winStart=t)}};export{Vg as App};