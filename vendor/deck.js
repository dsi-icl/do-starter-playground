var p2=Object.create;var{getPrototypeOf:g2,defineProperty:ql,getOwnPropertyNames:m2}=Object;var Up=Object.prototype.hasOwnProperty;function _2(e){return this[e]}var y2,x2,b2=(e,t,r)=>{var i=e!=null&&typeof e==="object";if(i){var n=t?y2??=new WeakMap:x2??=new WeakMap,o=n.get(e);if(o)return o}r=e!=null?p2(g2(e)):{};let s=t||!e||!e.__esModule||!Up.call(e,"default")?ql(r,"default",{value:e,enumerable:!0}):r;if(e&&typeof e==="object"||typeof e==="function"){for(let a of m2(e))if(!Up.call(s,a))ql(s,a,{get:_2.bind(e,a),enumerable:!0})}if(i)n.set(e,s);return s};var v2=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var w2=(e)=>e;function E2(e,t){this[e]=w2.bind(null,t)}var Zl=(e,t)=>{for(var r in t)ql(e,r,{get:t[r],enumerable:!0,configurable:!0,set:E2.bind(t,r)})};var b=(e,t,r)=>()=>{if(e)try{t=e(e=0)}catch(i){r=[i]}if(r)throw r[0];return t};var fn,P2,Qo,S2,Gp;var Xl=b(()=>{fn=globalThis,P2=globalThis.document||{},Qo=globalThis.process||{},S2=globalThis.console,Gp=globalThis.navigator||{}});function Jo(e){if(typeof window<"u"&&window.process?.type==="renderer")return!0;if(typeof process<"u"&&Boolean(process.versions?.electron))return!0;let t=typeof navigator<"u"&&navigator.userAgent,r=e||t;return Boolean(r&&r.indexOf("Electron")>=0)}function De(){return!(typeof process==="object"&&String(process)==="[object process]"&&!process?.browser)||Jo()}var Kl=()=>{};function Ql(e){if(!e&&!De())return"Node";if(Jo(e))return"Electron";if((e||Gp.userAgent||"").indexOf("Edge")>-1)return"Edge";if(globalThis.chrome)return"Chrome";if(globalThis.safari)return"Safari";if(globalThis.mozInnerScreenX)return"Firefox";return"Unknown"}var $p=b(()=>{Kl();Xl()});var Jl="4.1.2";var br=b(()=>{Xl();Kl();$p()});function ii(e,t){if(!e)throw Error(t||"Assertion failed")}function ef(e){if(!e)return 0;let t;switch(typeof e){case"number":t=e;break;case"object":t=e.logLevel||e.priority||0;break;default:return 0}return ii(Number.isFinite(t)&&t>=0),t}function Vp(e){let{logLevel:t,message:r}=e;e.logLevel=ef(t);let i=e.args?Array.from(e.args):[];while(i.length&&i.shift()!==r);switch(typeof t){case"string":case"function":if(r!==void 0)i.unshift(r);e.message=t;break;case"object":Object.assign(e,t);break;default:}if(typeof e.message==="function")e.message=e.message();let n=typeof e.message;return ii(n==="string"||n==="object"),Object.assign(e,{args:i},e.opts)}var Wp=()=>{};class tf{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...t){return this._log("warn",0,e,t,{once:!0})}error(e,...t){return this._log("error",0,e,t)}log(e,t,...r){return this._log("log",e,t,r)}info(e,t,...r){return this._log("info",e,t,r)}once(e,t,...r){return this._log("once",e,t,r,{once:!0})}_log(e,t,r,i,n={}){let o=Vp({logLevel:t,message:r,args:this._buildArgs(t,r,i),opts:n});return this._createLogFunction(e,o,n)}_buildArgs(e,t,r){return[e,t,...r]}_createLogFunction(e,t,r){if(!this._shouldLog(t.logLevel))return vr;let i=this._getOnceTag(r.tag??t.tag??t.message);if((r.once||t.once)&&i!==void 0){if(this._onceCache.has(i))return vr;this._onceCache.add(i)}return this._emit(e,t)}_shouldLog(e){return this.getLevel()>=ef(e)}_getOnceTag(e){if(e===void 0)return;try{return typeof e==="string"?e:String(e)}catch{return}}}var vr=()=>{};var jp=b(()=>{Wp()});function L2(e){try{let t=window[e],r="__storage_test__";return t.setItem("__storage_test__","__storage_test__"),t.removeItem("__storage_test__"),t}catch(t){return null}}class rf{constructor(e,t,r="sessionStorage"){this.storage=L2(r),this.id=e,this.config=t,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){let t=JSON.stringify(this.config);this.storage.setItem(this.id,t)}}_loadConfiguration(){let e={};if(this.storage){let t=this.storage.getItem(this.id);e=t?JSON.parse(t):{}}return Object.assign(this.config,e),this}}function Hp(e){let t;if(e<10)t=`${e.toFixed(2)}ms`;else if(e<100)t=`${e.toFixed(1)}ms`;else if(e<1000)t=`${e.toFixed(0)}ms`;else t=`${(e/1000).toFixed(2)}s`;return t}function Yp(e,t=8){let r=Math.max(t-e.length,0);return`${" ".repeat(r)}${e}`}function qp(e){if(typeof e!=="string")return e;return e=e.toUpperCase(),es[e]||es.WHITE}function Zp(e,t,r){if(!De&&typeof e==="string"){if(t)e=`\x1B[${qp(t)}m${e}\x1B[39m`;if(r)e=`\x1B[${qp(r)+A2}m${e}\x1B[49m`}return e}var es,A2=10;var Xp=b(()=>{br();(function(e){e[e.BLACK=30]="BLACK",e[e.RED=31]="RED",e[e.GREEN=32]="GREEN",e[e.YELLOW=33]="YELLOW",e[e.BLUE=34]="BLUE",e[e.MAGENTA=35]="MAGENTA",e[e.CYAN=36]="CYAN",e[e.WHITE=37]="WHITE",e[e.BRIGHT_BLACK=90]="BRIGHT_BLACK",e[e.BRIGHT_RED=91]="BRIGHT_RED",e[e.BRIGHT_GREEN=92]="BRIGHT_GREEN",e[e.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",e[e.BRIGHT_BLUE=94]="BRIGHT_BLUE",e[e.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",e[e.BRIGHT_CYAN=96]="BRIGHT_CYAN",e[e.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(es||(es={}))});function Kp(e,t=["constructor"]){let r=Object.getPrototypeOf(e),i=Object.getOwnPropertyNames(r),n=e;for(let o of i){let s=n[o];if(typeof s==="function"){if(!t.find((a)=>o===a))n[o]=s.bind(e)}}}class nf{getHighResolutionTimer(){let e;if(De()&&fn.performance)e=fn?.performance?.now?.();else if("hrtime"in Qo){let t=Qo?.hrtime?.();e=t[0]*1000+t[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){let t=fn?.performance?.memory?.usedJSHeapSize;if(t===void 0||t===null)return null;return Math.trunc(t/1024/1024)}}var ft;var of=b(()=>{br();ft=new nf;globalThis.Probe=nf;globalThis.probe=ft});function C2(e,t,r){if(typeof t==="string"){let i=r.time?Yp(Hp(r.total)):"";t=r.time?`${e}: ${i}  ${t}`:`${e}: ${t}`,t=Zp(t,r.color,r.background)}return t}function M2(e){for(let t in e)for(let r in e[t])return r||"untitled";return"empty"}var ni,sf,Le;var af=b(()=>{br();jp();Xp();of();ni={debug:De()?console.debug||console.log:console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},sf={enabled:!0,level:0};Le=class Le extends tf{constructor({id:e}={id:""}){super({level:0});this.VERSION=Jl,this._startTs=ft.getHighResolutionTimer(),this._deltaTs=ft.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new rf(`__probe-${this.id}__`,{[this.id]:sf}),this.timeStamp(`${this.id} started`),Kp(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((ft.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((ft.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,t){this._updateConfiguration({[e]:t})}settings(){if(console.table)console.table(this._storage.config);else console.log(this._storage.config)}assert(e,t){if(!e)throw Error(t||"Assertion failed")}warn(e,...t){return this._log("warn",0,e,t,{method:ni.warn,once:!0})}error(e,...t){return this._log("error",0,e,t,{method:ni.error})}deprecated(e,t){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${t}\` instead`)}removed(e,t){return this.error(`\`${e}\` has been removed. Use \`${t}\` instead`)}probe(e,t,...r){let i=ft.getMemoryUsageMB();if(i!==null){let n=`${i}MB `;if(typeof t==="function")t=()=>`${n}${t()}`;else if(typeof t==="string")t=`${n}${t}`}return this._log("log",e,t,r,{method:ni.log,time:!0,once:!0})}log(e,t,...r){return this._log("log",e,t,r,{method:ni.debug})}info(e,t,...r){return this._log("info",e,t,r,{method:console.info})}once(e,t,...r){return this._log("once",e,t,r,{method:ni.debug||ni.info,once:!0})}table(e,t,r){if(t)return this._log("table",e,t,r&&[r]||[],{method:console.table||vr,tag:M2(t)});return vr}time(e,t){return this._log("time",e,t,[],{method:console.time?console.time:console.info})}timeEnd(e,t){return this._log("time",e,t,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,t){return this._log("time",e,t,[],{method:console.timeStamp||vr})}group(e,t,r={collapsed:!1}){let i=(r.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,t,[],{method:i})}groupCollapsed(e,t,r={}){return this.group(e,t,Object.assign({},r,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||vr})}withGroup(e,t,r){this.group(e,t)();try{r()}finally{this.groupEnd(e)()}}trace(){if(console.trace)console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,t){let r=t.method;ii(r),t.total=this.getTotal(),t.delta=this.getDelta(),this._deltaTs=ft.getHighResolutionTimer();let i=C2(this.id,t.message,t);return r.bind(console,i,...t.args)}_getConfiguration(){if(!this._storage.config[this.id])this._updateConfiguration(sf);return this._storage.config[this.id]}_updateConfiguration(e){let t=this._storage.config[this.id]||{...sf};this._storage.setConfiguration({[this.id]:{...t,...e}})}};Le.VERSION=Jl});var Qp=b(()=>{of();if(!globalThis.probe)globalThis.probe=ft});var ok;var un=b(()=>{af();af();Qp();ok=new Le({id:"@probe.gl/log"})});var E;var xe=b(()=>{un();E=new Le({id:"luma.gl"})});function lS(e,t){if(e!==void 0&&e!==null)return Boolean(e);if(t!==void 0)return t!=="production";return!1}function fS(){return lS(E.get("debug"),uS())}function uS(){let e=globalThis.process;if(!e?.env)return;return e.env.NODE_ENV}var fs;var Sf=b(()=>{xe();fs={id:null,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],xrCompatible:!1,createCanvasContext:void 0,webgl:{},onError:(e,t)=>{},onResize:(e,t)=>{let[r,i]=e.getDevicePixelSize();E.log(1,`${e} resized => ${r}x${i}px`)()},onPositionChange:(e,t)=>{let[r,i]=e.getPosition();E.log(1,`${e} repositioned => ${r},${i}`)()},onVisibilityChange:(e)=>E.log(1,`${e} Visibility changed ${e.isVisible}`)(),onDevicePixelRatioChange:(e,t)=>E.log(1,`${e} DPR changed ${t.oldRatio} => ${e.devicePixelRatio}`)(),debug:fS(),debugGPUTime:!1,debugShaders:E.get("debug-shaders")||void 0,debugFramebuffers:Boolean(E.get("debug-framebuffers")),debugFactories:Boolean(E.get("debug-factories")),debugWebGL:Boolean(E.get("debug-webgl")),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0}});function yn(){let e;if(typeof window<"u"&&window.performance)e=window.performance.now();else if(typeof process<"u"&&process.hrtime){let t=process.hrtime();e=t[0]*1000+t[1]/1e6}else e=Date.now();return e}class ui{constructor(e,t){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=t,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=yn(),this._timerPending=!0,this}timeEnd(){if(!this._timerPending)return this;return this.addTime(yn()-this._startTime),this._timerPending=!1,this._checkSampling(),this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1000):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1000):0}_checkSampling(){if(this._samples===this.sampleSize)this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0}}var Tf=()=>{};class Je{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,t="count"){return this._getOrCreate({name:e,type:t})}get size(){return Object.keys(this.stats).length}reset(){for(let e of Object.values(this.stats))e.reset();return this}forEach(e){for(let t of Object.values(this.stats))e(t)}getTable(){let e={};return this.forEach((t)=>{e[t.name]={time:t.time||0,count:t.count||0,average:t.getAverageTime()||0,hz:t.getHz()||0}}),e}_initializeStats(e=[]){e.forEach((t)=>this._getOrCreate(t))}_getOrCreate(e){let{name:t,type:r}=e,i=this.stats[t];if(!i){if(e instanceof ui)i=e;else i=new ui(t,r);this.stats[t]=i}return i}}var bg=b(()=>{Tf()});var xn=b(()=>{bg();Tf()});class Eg{stats=new Map;getStats(e){return this.get(e)}get(e){if(!this.stats.has(e))this.stats.set(e,new Je({id:e}));let t=this.stats.get(e);if(e===dS)pS(t,hS);return t}}function pS(e,t){let r=e.stats,i=!1;for(let c of t)if(!r[c])e.get(c),i=!0;let n=Object.keys(r).length,o=vg.get(e);if(!i&&o?.orderedStatNames===t&&o.statCount===n)return;let s={},a=wg.get(t);if(!a)a=new Set(t),wg.set(t,a);for(let c of t)if(r[c])s[c]=r[c];for(let[c,l]of Object.entries(r))if(!a.has(c))s[c]=l;for(let c of Object.keys(r))delete r[c];Object.assign(r,s),vg.set(e,{orderedStatNames:t,statCount:n})}var dS="GPU Time and Memory",hS,vg,wg,us;var Lf=b(()=>{xn();hS=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],vg=new WeakMap,wg=new WeakMap;us=new Eg});var gS="set luma.log.level=1 (or higher) to trace rendering",Pg="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.",ds,di;var Sg=b(()=>{Sf();Lf();xe();ds=class ds{static defaultProps={...fs,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=us;log=E;VERSION="9.4.2";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw E.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),E.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),Error("luma.gl - multiple versions detected: see console log");E.error("This version of luma.gl has already been initialized")()}E.log(1,`${this.VERSION} - ${gS}`)(),globalThis.luma=this}async createDevice(e={}){let t={...ds.defaultProps,...e},r=this.selectAdapter(t.type,t.adapters);if(!r)throw Error(Pg);if(t.waitForPageLoad)await r.pageLoaded;return await r.create(t)}async attachDevice(e,t){let r=this._getTypeFromHandle(e,t.adapters),i=r&&this.selectAdapter(r,t.adapters);if(!i)throw Error(Pg);return await i?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){let t=this._getAdapterMap(e);return Array.from(t).map(([,r])=>r).filter((r)=>r.isSupported?.()).map((r)=>r.type)}getBestAvailableAdapterType(e=[]){let t=["webgpu","webgl","null"],r=this._getAdapterMap(e);for(let i of t)if(r.get(i)?.isSupported?.())return i;return null}selectAdapter(e,t=[]){let r=e;if(e==="best-available")r=this.getBestAvailableAdapterType(t);let i=this._getAdapterMap(t);return r&&i.get(r)||null}enforceWebGL2(e=!0,t=[]){let i=this._getAdapterMap(t).get("webgl");if(!i)E.warn("enforceWebGL2: webgl adapter not found")();i?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(ds.defaultProps,e)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let r of e)t.set(r.type,r);return t}_getTypeFromHandle(e,t=[]){if(e instanceof WebGL2RenderingContext)return"webgl";if(typeof GPUDevice<"u"&&e instanceof GPUDevice)return"webgpu";if(e?.queue)return"webgpu";if(e===null)return"null";if(e instanceof WebGLRenderingContext)E.warn("WebGL1 is not supported",e)();else E.warn("Unknown handle type",e)();return null}};di=new ds});class ps{get pageLoaded(){return yS()}}function yS(){if(!hs)if(_S()||typeof window>"u")hs=Promise.resolve();else hs=new Promise((e)=>window.addEventListener("load",()=>e()));return hs}var mS,_S=()=>mS&&document.readyState==="complete",hs=null;var Tg=b(()=>{br();mS=De()&&typeof document<"u"});function dt(e="id"){Af[e]=Af[e]||1;let t=Af[e]++;return`${e}-${t}`}var Af;var hi=b(()=>{Af={}});function PS(e,t){let r={...t};for(let i in e)if(e[i]!==void 0)r[i]=e[i];return r}function Rg(e,t){let r=e.stats,i=!1;for(let c of t)if(!r[c])e.get(c),i=!0;let n=Object.keys(r).length,o=Mg.get(e);if(!i&&o?.orderedStatNames===t&&o.statCount===n)return;let s={},a=Ig.get(t);if(!a)a=new Set(t),Ig.set(t,a);for(let c of t)if(r[c])s[c]=r[c];for(let[c,l]of Object.entries(r))if(!a.has(c))s[c]=l;for(let c of Object.keys(r))delete r[c];Object.assign(r,s),Mg.set(e,{orderedStatNames:t,statCount:n})}function Og(e){return e.type==="webgl"?ES:wS}function bn(e){let t=e.userData[xS];return t?.enabled?t:null}function Zt(){return globalThis.performance?.now?.()??Date.now()}function SS(e,t){let r=bn(e);if(!r||!r.activeDefaultFramebufferAcquireDepth)return;switch(r.transientCanvasResourceCreates=(r.transientCanvasResourceCreates||0)+1,t){case"Texture":r.transientCanvasTextureCreates=(r.transientCanvasTextureCreates||0)+1;break;case"TextureView":r.transientCanvasTextureViewCreates=(r.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":r.transientCanvasSamplerCreates=(r.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":r.transientCanvasFramebufferCreates=(r.transientCanvasFramebufferCreates||0)+1;break;default:break}}function TS(e){let t=Object.getPrototypeOf(e);while(t){let r=Object.getPrototypeOf(t);if(!r||r===D.prototype)return LS(t)||e[Symbol.toStringTag]||e.constructor.name;t=r}return e[Symbol.toStringTag]||e.constructor.name}function LS(e){let t=Object.getOwnPropertyDescriptor(e,Symbol.toStringTag);if(typeof t?.get==="function")return t.get.call(e);if(typeof t?.value==="string")return t.value;return null}var xS="cpu-hotspot-profiler",Lg="GPU Resource Counts",Ag="Resource Counts",Cg="GPU Time and Memory",bS,vS,wS,ES,Mg,Ig,D;var oe=b(()=>{hi();bS=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],vS=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],wS=bS.flatMap((e)=>[`${e} Created`,`${e} Active`]),ES=vS.flatMap((e)=>[`${e} Created`,`${e} Active`]),Mg=new WeakMap,Ig=new WeakMap;D=class D{static defaultProps={id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}id;props;userData={};_device;destroyed=!1;allocatedBytes=0;allocatedBytesName=null;_attachedResources=new Set;get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return Boolean(this.props._isHandleBorrowed)}constructor(e,t,r){if(!e)throw Error("no device");this._device=e,this.props=PS(t,r);let i=this.props.id!=="undefined"?this.props.id:dt(this[Symbol.toStringTag]);this.props.id=i,this.id=i,this.userData=this.props.userData||{},this.addStats()}destroy(){if(this.destroyed)return;this.destroyResource()}delete(){return this.destroy(),this}getProps(){return this.props}attachResource(e){this._attachedResources.add(e)}detachResource(e){this._attachedResources.delete(e)}destroyAttachedResource(e){if(this._attachedResources.delete(e))e.destroy()}destroyAttachedResources(){for(let e of this._attachedResources)e.destroy();this._attachedResources=new Set}destroyResource(){if(this.destroyed)return;this.destroyAttachedResources(),this.removeStats(),this.destroyed=!0}removeStats(){let e=bn(this._device),t=e?Zt():0,r=[this._device.statsManager.getStats(Lg),this._device.statsManager.getStats(Ag)],i=Og(this._device);for(let o of r)Rg(o,i);let n=this.getStatsName();for(let o of r)o.get("Resources Active").decrementCount(),o.get(`${n}s Active`).decrementCount();if(e)e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(Zt()-t)}trackAllocatedMemory(e,t=this.getStatsName()){let r=bn(this._device),i=r?Zt():0,n=this._device.statsManager.getStats(Cg);if(this.allocatedBytes>0&&this.allocatedBytesName)n.get("GPU Memory").subtractCount(this.allocatedBytes),n.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes);if(n.get("GPU Memory").addCount(e),n.get(`${t} Memory`).addCount(e),r)r.statsBookkeepingCalls=(r.statsBookkeepingCalls||0)+1,r.statsBookkeepingTimeMs=(r.statsBookkeepingTimeMs||0)+(Zt()-i);this.allocatedBytes=e,this.allocatedBytesName=t}trackReferencedMemory(e,t=this.getStatsName()){this.trackAllocatedMemory(e,`External ${t}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}let t=bn(this._device),r=t?Zt():0,i=this._device.statsManager.getStats(Cg);if(i.get("GPU Memory").subtractCount(this.allocatedBytes),i.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),t)t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(Zt()-r);this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){let e=this.getStatsName(),t=bn(this._device),r=t?Zt():0,i=[this._device.statsManager.getStats(Lg),this._device.statsManager.getStats(Ag)],n=Og(this._device);for(let o of i)Rg(o,n);for(let o of i)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();if(t)t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(Zt()-r);SS(this._device,e)}getStatsName(){return TS(this)}}});var B;var gs=b(()=>{oe();B=class B extends D{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return"Buffer"}usage;indexType;updateTimestamp;constructor(e,t){let r={...t};if((t.usage||0)&B.INDEX&&!t.indexType){if(t.data instanceof Uint32Array)r.indexType="uint32";else if(t.data instanceof Uint16Array)r.indexType="uint16";else if(t.data instanceof Uint8Array)r.indexType="uint8"}delete r.data;super(e,r,B.defaultProps);this.usage=r.usage||0,this.indexType=r.indexType,this.updateTimestamp=e.incrementTimestamp()}clone(e){return this.device.createBuffer({...this.props,...e})}static DEBUG_DATA_MAX_LENGTH=32;debugData=new ArrayBuffer(0);_setDebugData(e,t,r){if(!this.device.props.debug)return;let i=null,n;if(ArrayBuffer.isView(e))i=e,n=e.buffer;else n=e;let o=Math.min(e?e.byteLength:r,B.DEBUG_DATA_MAX_LENGTH);if(n===null)this.debugData=new ArrayBuffer(o);else{let s=Math.min(i?.byteOffset||0,n.byteLength),a=Math.max(0,n.byteLength-s),c=Math.min(o,a);this.debugData=new Uint8Array(n,s,c).slice().buffer}}static defaultProps={...D.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0}}});function Bg(){return Cf??Uint16Array}function kg(e){return Boolean(Cf&&e===Cf)}var Cf;var Dg=b(()=>{Cf=globalThis.Float16Array});function Ng(e){let t=e.includes("norm"),r=!t&&!e.startsWith("float"),i=e.startsWith("s"),n=Mf[e],[o,s,a]=n||["uint8 ","i32",1];return{signedType:o,primitiveType:s,byteLength:a,normalized:t,integer:r,signed:i}}function Fg(e){let t=e;switch(t){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return t}}function je(e,t){switch(t){case 1:return e;case 2:return e+e%2;default:return e+(4-e%4)%4}}function ms(e){let t=ArrayBuffer.isView(e)?e.constructor:e;if(kg(t))return"float16";if(t===Uint8ClampedArray)return"uint8";let r=Object.values(Mf).find((i)=>t===i[4]);if(!r)throw Error(t.name);return r[0]}function zg(e){return ms(e)}function Sr(e){if(e==="float16")return Bg();let t=Mf[e];if(!t)throw Error(e);let[,,,,r]=t;return r}function Tr(e){return Sr(e)}var Mf;var _s=b(()=>{Dg();Mf={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]}});class Ug{getDataTypeInfo(e){return Ng(e)}getNormalizedDataType(e){return Fg(e)}alignTo(e,t){return je(e,t)}getDataType(e){return zg(e)}getTypedArrayConstructor(e){return Tr(e)}}var ae;var ys=b(()=>{_s();ae=new Ug});class Gg{getVertexFormatInfo(e){if(e==="unorm10-10-10-2")return{type:"unorm8",components:4,byteLength:4,integer:!1,signed:!1,normalized:!0};let t=e==="unorm8x4-bgra"?"unorm8x4":e,r;if(t.endsWith("-webgl"))t=t.slice(0,-6),r=!0;let i=t.split("x");if(i.length>2)throw Error(`Unsupported vertex format: ${e}`);let[n,o]=i,s=n,a=CS(e,o),c=AS(e,s),l;try{l=r?MS(e,s,a):this.makeVertexFormat(c.signedType,a,c.normalized)}catch{throw Error(`Unsupported vertex format: ${e}`)}if(l!==(r?e:t))throw Error(`Unsupported vertex format: ${e}`);let f={type:s,components:a,byteLength:c.byteLength*a,integer:c.integer,signed:c.signed,normalized:c.normalized};if(r)f.webglOnly=!0;return f}makeVertexFormat(e,t,r){let i=r?ae.getNormalizedDataType(e):e;switch(i){case"unorm8":if(t===1)return"unorm8";if(t===3)return"unorm8x3-webgl";return`${i}x${t}`;case"snorm8":if(t===1)return"snorm8";if(t===3)return"snorm8x3-webgl";return`${i}x${t}`;case"uint8":case"sint8":if(t===3)throw Error(`size: ${t}`);return t===1?i:`${i}x${t}`;case"uint16":if(t===1)return"uint16";if(t===3)return"uint16x3-webgl";return`${i}x${t}`;case"sint16":if(t===1)return"sint16";if(t===3)return"sint16x3-webgl";return`${i}x${t}`;case"unorm16":if(t===1)return"unorm16";if(t===3)return"unorm16x3-webgl";return`${i}x${t}`;case"snorm16":if(t===1)return"snorm16";if(t===3)return"snorm16x3-webgl";return`${i}x${t}`;case"float16":if(t===3)throw Error(`size: ${t}`);return t===1?i:`${i}x${t}`;default:return t===1?i:`${i}x${t}`}}getVertexFormatFromAttribute(e,t,r){if(!t||t>4)throw Error(`size ${t}`);let i=t,n=ae.getDataType(e);return this.makeVertexFormat(n,i,r)}getCompatibleVertexFormat(e){let t;switch(e.primitiveType){case"f32":t="float32";break;case"i32":t="sint32";break;case"u32":t="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}if(e.components===1)return t;return`${t}x${e.components}`}}function AS(e,t){try{return ae.getDataTypeInfo(t)}catch{throw Error(`Unsupported vertex format: ${e}`)}}function CS(e,t){if(!t)return 1;let r=Number(t);if(r===2||r===3||r===4)return r;throw Error(`Unsupported vertex format: ${e}`)}function MS(e,t,r){if(r!==3)throw Error(`Unsupported vertex format: ${e}`);switch(t){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${t}x3-webgl`;default:throw Error(`Unsupported vertex format: ${e}`)}}var q;var vn=b(()=>{ys();q=new Gg});function xs(e){let t=Vg[e];if(!t)throw Error(`Unsupported texture format ${e}`);return t}function $g(){return Vg}var IS,RS,Vg;var If=b(()=>{IS={r8unorm:{webgpu:527},rg8unorm:{webgpu:527},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:31},"rgba8unorm-srgb":{webgpu:15},r8snorm:{render:"snorm8-renderable-webgl",webgpu:837},rg8snorm:{render:"snorm8-renderable-webgl",webgpu:837},"rgb8snorm-webgl":{},rgba8snorm:{render:"snorm8-renderable-webgl",webgpu:341},r8uint:{webgpu:515},rg8uint:{webgpu:515},rgba8uint:{webgpu:19},r8sint:{webgpu:515},rg8sint:{webgpu:515},rgba8sint:{webgpu:19},bgra8unorm:{webgpu:15},"bgra8unorm-srgb":{webgpu:15360},r16unorm:{f:"norm16-webgl",render:"norm16-renderable-webgl",webgpu:992},rg16unorm:{f:"norm16-webgl",render:"norm16-renderable-webgl",webgpu:992},"rgb16unorm-webgl":{f:"norm16-webgl",render:!1},rgba16unorm:{f:"norm16-webgl",render:"norm16-renderable-webgl",webgpu:992},r16snorm:{f:"norm16-webgl",render:"snorm16-renderable-webgl",webgpu:992},rg16snorm:{f:"norm16-webgl",render:"snorm16-renderable-webgl",webgpu:992},"rgb16snorm-webgl":{f:"norm16-webgl",render:!1},rgba16snorm:{f:"norm16-webgl",render:"snorm16-renderable-webgl",webgpu:992},r16uint:{webgpu:515},rg16uint:{webgpu:515},rgba16uint:{webgpu:19},r16sint:{webgpu:515},rg16sint:{webgpu:515},rgba16sint:{webgpu:19},r16float:{render:"float16-renderable-webgl",filter:"float16-filterable-webgl",webgpu:527},rg16float:{render:"float16-renderable-webgl",filter:"float16-filterable-webgl",webgpu:527},rgba16float:{render:"float16-renderable-webgl",filter:"float16-filterable-webgl",webgpu:31},r32uint:{webgpu:19},rg32uint:{webgpu:16387},rgba32uint:{webgpu:19},r32sint:{webgpu:19},rg32sint:{webgpu:16387},rgba32sint:{webgpu:19},r32float:{render:"float32-renderable-webgl",filter:"float32-filterable",webgpu:19},rg32float:{render:!1,filter:"float32-filterable",webgpu:16387},"rgb32float-webgl":{render:"float32-renderable-webgl",filter:"float32-filterable"},rgba32float:{render:"float32-renderable-webgl",filter:"float32-filterable",webgpu:19},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:"rgb9e5ufloat-renderable-webgl",webgpu:5},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:"float32-renderable-webgl",webgpu:517},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:527},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:515},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:3},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:3},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:3},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:3},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:3},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:3}},RS={"bc1-rgb-unorm-webgl":{f:"texture-compression-bc"},"bc1-rgb-unorm-srgb-webgl":{f:"texture-compression-bc"},"bc1-rgba-unorm":{f:"texture-compression-bc"},"bc1-rgba-unorm-srgb":{f:"texture-compression-bc"},"bc2-rgba-unorm":{f:"texture-compression-bc"},"bc2-rgba-unorm-srgb":{f:"texture-compression-bc"},"bc3-rgba-unorm":{f:"texture-compression-bc"},"bc3-rgba-unorm-srgb":{f:"texture-compression-bc"},"bc4-r-unorm":{f:"texture-compression-bc"},"bc4-r-snorm":{f:"texture-compression-bc"},"bc5-rg-unorm":{f:"texture-compression-bc"},"bc5-rg-snorm":{f:"texture-compression-bc"},"bc6h-rgb-ufloat":{f:"texture-compression-bc"},"bc6h-rgb-float":{f:"texture-compression-bc"},"bc7-rgba-unorm":{f:"texture-compression-bc"},"bc7-rgba-unorm-srgb":{f:"texture-compression-bc"},"etc2-rgb8unorm":{f:"texture-compression-etc2"},"etc2-rgb8unorm-srgb":{f:"texture-compression-etc2"},"etc2-rgb8a1unorm":{f:"texture-compression-etc2"},"etc2-rgb8a1unorm-srgb":{f:"texture-compression-etc2"},"etc2-rgba8unorm":{f:"texture-compression-etc2"},"etc2-rgba8unorm-srgb":{f:"texture-compression-etc2"},"eac-r11unorm":{f:"texture-compression-etc2"},"eac-r11snorm":{f:"texture-compression-etc2"},"eac-rg11unorm":{f:"texture-compression-etc2"},"eac-rg11snorm":{f:"texture-compression-etc2"},"astc-4x4-unorm":{f:"texture-compression-astc"},"astc-4x4-unorm-srgb":{f:"texture-compression-astc"},"astc-5x4-unorm":{f:"texture-compression-astc"},"astc-5x4-unorm-srgb":{f:"texture-compression-astc"},"astc-5x5-unorm":{f:"texture-compression-astc"},"astc-5x5-unorm-srgb":{f:"texture-compression-astc"},"astc-6x5-unorm":{f:"texture-compression-astc"},"astc-6x5-unorm-srgb":{f:"texture-compression-astc"},"astc-6x6-unorm":{f:"texture-compression-astc"},"astc-6x6-unorm-srgb":{f:"texture-compression-astc"},"astc-8x5-unorm":{f:"texture-compression-astc"},"astc-8x5-unorm-srgb":{f:"texture-compression-astc"},"astc-8x6-unorm":{f:"texture-compression-astc"},"astc-8x6-unorm-srgb":{f:"texture-compression-astc"},"astc-8x8-unorm":{f:"texture-compression-astc"},"astc-8x8-unorm-srgb":{f:"texture-compression-astc"},"astc-10x5-unorm":{f:"texture-compression-astc"},"astc-10x5-unorm-srgb":{f:"texture-compression-astc"},"astc-10x6-unorm":{f:"texture-compression-astc"},"astc-10x6-unorm-srgb":{f:"texture-compression-astc"},"astc-10x8-unorm":{f:"texture-compression-astc"},"astc-10x8-unorm-srgb":{f:"texture-compression-astc"},"astc-10x10-unorm":{f:"texture-compression-astc"},"astc-10x10-unorm-srgb":{f:"texture-compression-astc"},"astc-12x10-unorm":{f:"texture-compression-astc"},"astc-12x10-unorm-srgb":{f:"texture-compression-astc"},"astc-12x12-unorm":{f:"texture-compression-astc"},"astc-12x12-unorm-srgb":{f:"texture-compression-astc"},"pvrtc-rgb4unorm-webgl":{f:"texture-compression-pvrtc-webgl"},"pvrtc-rgba4unorm-webgl":{f:"texture-compression-pvrtc-webgl"},"pvrtc-rgb2unorm-webgl":{f:"texture-compression-pvrtc-webgl"},"pvrtc-rgba2unorm-webgl":{f:"texture-compression-pvrtc-webgl"},"etc1-rbg-unorm-webgl":{f:"texture-compression-etc1-webgl"},"atc-rgb-unorm-webgl":{f:"texture-compression-atc-webgl"},"atc-rgba-unorm-webgl":{f:"texture-compression-atc-webgl"},"atc-rgbai-unorm-webgl":{f:"texture-compression-atc-webgl"}},Vg={...IS,...RS}});class Wg{isColor(e){return BS.some((t)=>e.startsWith(t))}isDepthStencil(e){return kS.some((t)=>e.startsWith(t))}isCompressed(e){return NS.some((t)=>e.startsWith(t))}getInfo(e){return jg(e)}getCapabilities(e){return zS(e)}getWebGPUCapabilities(e){let t=xs(e);if(t.webgpu!==void 0)return t.webgpu;return this.isCompressed(e)&&!e.endsWith("-webgl")?DS:0}computeMemoryLayout(e){return FS(e)}}function FS({format:e,width:t,height:r,depth:i,byteAlignment:n}){let o=be.getInfo(e),{bytesPerPixel:s,bytesPerBlock:a=s,blockWidth:c=1,blockHeight:l=1,compressed:f=!1}=o,u=f?Math.ceil(t/c):t,d=f?Math.ceil(r/l):r,h=u*a,p=Math.ceil(h/n)*n,g=d,m=p*g*i;return{bytesPerPixel:s,bytesPerRow:p,rowsPerImage:g,depthOrArrayLayers:i,bytesPerImage:p*g,byteLength:m}}function zS(e){let t=xs(e),r={format:e,create:t.f??!0,render:t.render??!0,filter:t.filter??!0,blend:t.blend??!0,store:t.store??!0},i=jg(e),n=e.startsWith("depth")||e.startsWith("stencil"),o=i?.signed,s=i?.integer,a=i?.webgl,c=Boolean(i?.compressed);return r.render&&=!n&&!c,r.filter&&=!n&&!o&&!s&&!a,r}function jg(e){let t=US(e);if(be.isCompressed(e)){t.channels="rgb",t.components=3,t.bytesPerPixel=1,t.srgb=!1,t.compressed=!0,t.bytesPerBlock=$S(e);let i=GS(e);if(i)t.blockWidth=i.blockWidth,t.blockHeight=i.blockHeight}let r=!t.packed?OS.exec(e):null;if(r){let[,i,n,o,s,a]=r,c=`${o}${n}`,l=ae.getDataTypeInfo(c),f=l.byteLength*8,u=i?.length??1,d=[f,u>=2?f:0,u>=3?f:0,u>=4?f:0];if(t={format:e,attachment:t.attachment,dataType:l.signedType,components:u,channels:i,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:d,bytesPerPixel:l.byteLength*u,packed:t.packed,srgb:t.srgb},a==="-webgl")t.webgl=!0;if(s==="-srgb")t.srgb=!0}if(e.endsWith("-webgl"))t.webgl=!0;if(e.endsWith("-srgb"))t.srgb=!0;return t}function US(e){let t={...xs(e)},r=t.bytesPerPixel||1,i=t.bitsPerChannel||[8,8,8,8];return delete t.bitsPerChannel,delete t.bytesPerPixel,delete t.f,delete t.render,delete t.filter,delete t.blend,delete t.store,delete t.webgpu,{...t,format:e,attachment:t.attachment||"color",channels:t.channels||"r",components:t.components||t.channels?.length||1,bytesPerPixel:r,bitsPerChannel:i,dataType:t.dataType||"uint8",srgb:t.srgb??!1,packed:t.packed??!1,webgl:t.webgl??!1,integer:t.integer??!1,signed:t.signed??!1,normalized:t.normalized??!1,compressed:t.compressed??!1}}function GS(e){let r=/.*-(\d+)x(\d+)-.*/.exec(e);if(r){let[,i,n]=r;return{blockWidth:Number(i),blockHeight:Number(n)}}if(e.startsWith("bc")||e.startsWith("etc1")||e.startsWith("etc2")||e.startsWith("eac")||e.startsWith("atc"))return{blockWidth:4,blockHeight:4};if(e.startsWith("pvrtc-rgb4")||e.startsWith("pvrtc-rgba4"))return{blockWidth:4,blockHeight:4};if(e.startsWith("pvrtc-rgb2")||e.startsWith("pvrtc-rgba2"))return{blockWidth:8,blockHeight:4};return null}function $S(e){if(e.startsWith("bc1")||e.startsWith("bc4")||e.startsWith("etc1")||e.startsWith("etc2-rgb8")||e.startsWith("etc2-rgb8a1")||e.startsWith("eac-r11")||e==="atc-rgb-unorm-webgl")return 8;if(e.startsWith("bc2")||e.startsWith("bc3")||e.startsWith("bc5")||e.startsWith("bc6h")||e.startsWith("bc7")||e.startsWith("etc2-rgba8")||e.startsWith("eac-rg11")||e.startsWith("astc")||e==="atc-rgba-unorm-webgl"||e==="atc-rgbai-unorm-webgl")return 16;if(e.startsWith("pvrtc"))return 8;return 16}var OS,BS,kS,DS=5,NS,be;var bs=b(()=>{ys();If();OS=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,BS=["rgb","rgba","bgra"],kS=["depth","stencil"],NS=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];be=new Wg});function Hg(e){return typeof ImageData<"u"&&e instanceof ImageData||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof VideoFrame<"u"&&e instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}function Yg(e){if(typeof ImageData<"u"&&e instanceof ImageData||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)return{width:e.width,height:e.height};if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement)return{width:e.naturalWidth,height:e.naturalHeight};if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)return{width:e.videoWidth,height:e.videoHeight};if(typeof VideoFrame<"u"&&e instanceof VideoFrame)return{width:e.displayWidth,height:e.displayHeight};throw Error("Unknown image type")}class vs{}function VS(e,t){let r=Rf(e),i=t.map(Rf).filter((n)=>n!==void 0);return[r,...i].filter((n)=>n!==void 0)}function Rf(e){if(e===void 0)return;if(e===null||typeof e==="string"||typeof e==="number"||typeof e==="boolean")return e;if(e instanceof Error)return e.message;if(Array.isArray(e))return e.map(Rf);if(typeof e==="object"){if(WS(e)){let t=String(e);if(t!=="[object Object]")return t}if(jS(e))return HS(e);return e.constructor?.name||"Object"}return String(e)}function WS(e){return"toString"in e&&typeof e.toString==="function"&&e.toString!==Object.prototype.toString}function jS(e){return"message"in e&&"type"in e}function HS(e){let t=typeof e.type==="string"?e.type:"message",r=typeof e.message==="string"?e.message:"",i=typeof e.lineNum==="number"?e.lineNum:null,n=typeof e.linePos==="number"?e.linePos:null,o=i!==null&&n!==null?` @ ${i}:${n}`:i!==null?` @ ${i}`:"";return`${t}${o}: ${r}`.trim()}function Of(){if(typeof HTMLCanvasElement>"u")return!1;let e=HTMLCanvasElement.prototype;return"layoutSubtree"in e&&typeof e.requestPaint==="function"}var ws,Rt;var qg=b(()=>{Lf();xe();hi();gs();vn();bs();If();Sf();ws=class ws{features;disabledFeatures;constructor(e=[],t){this.features=new Set(e),this.disabledFeatures=t||{}}*[Symbol.iterator](){yield*this.features}has(e){return!this.disabledFeatures?.[e]&&this.features.has(e)}};Rt=class Rt{static defaultProps={...fs};get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}id;props;userData={};statsManager=us;_factories={};timestamp=0;_reused=!1;_moduleData={};wgslLanguageFeatures=new Set;_textureCaps={};_debugGPUTimeQuery=null;constructor(e){this.props={...Rt.defaultProps,...e},this.id=this.props.id||dt(this[Symbol.toStringTag].toLowerCase())}getVertexFormatInfo(e){return q.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return be.getInfo(e)}getTextureFormatCapabilities(e){let t=this._textureCaps[e];if(!t){let r=this._getDeviceTextureFormatCapabilities(e);t=this._getDeviceSpecificTextureFormatCapabilities(r),this._textureCaps[e]=t}return t}getMipLevelCount(e,t,r=1){let i=Math.max(e,t,r);return 1+Math.floor(Math.log2(i))}isExternalImage(e){return Hg(e)}getExternalImageSize(e){return Yg(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return be.isCompressed(e)}getSupportedCompressedTextureFormats(){let e=[];for(let t of Object.keys($g()))if(this.isTextureFormatCompressed(t)&&this.isTextureFormatSupported(t))e.push(t);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(e){this.commandEncoder?.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,t,...r){if(!this.props.onError(e,t)){let n=VS(t,r);return E.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...n)}return()=>{}}debug(){if(this.props.debug)debugger;else E.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}createFence(){throw Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,t,r,i=0){throw Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,t){throw Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,t,r,i,n){throw Error("_createBindGroupWebGPU() not implemented")}_supportsDebugGPUTime(){return this.features.has("timestamp-query")&&Boolean(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(e=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:"timestamp",count:e}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){if(!this._debugGPUTimeQuery)return;if(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery)this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id});this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,t){throw Error("not implemented")}readPixelsToBufferWebGL(e,t){throw Error("not implemented")}setParametersWebGL(e){throw Error("not implemented")}getParametersWebGL(e){throw Error("not implemented")}withParametersWebGL(e,t){throw Error("not implemented")}clearWebGL(e){throw Error("not implemented")}resetWebGL(){throw Error("not implemented")}getModuleData(e){return this._moduleData[e]||={},this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){let t=be.getCapabilities(e),r=(n)=>(typeof n==="string"?this.features.has(n):n)??!0,i=r(t.create);return{format:e,create:i,render:i&&r(t.render),filter:i&&r(t.filter),blend:i&&r(t.blend),store:i&&r(t.store)}}_normalizeBufferProps(e){if(e instanceof ArrayBuffer||ArrayBuffer.isView(e))e={data:e};let t={...e};if((e.usage||0)&B.INDEX){if(!e.indexType){if(e.data instanceof Uint32Array)t.indexType="uint32";else if(e.data instanceof Uint16Array)t.indexType="uint16";else if(e.data instanceof Uint8Array)t.data=new Uint16Array(e.data),t.indexType="uint16"}if(!t.indexType)throw Error("indices buffer content must be of type uint16 or uint32")}return t}}});class Bf{props;_resizeObserver;_intersectionObserver;_observeDevicePixelRatioTimeout=null;_observeDevicePixelRatioMediaQuery=null;_handleDevicePixelRatioChange=()=>this._refreshDevicePixelRatio();_trackPositionInterval=null;_started=!1;get started(){return this._started}constructor(e){this.props=e}start(){if(this._started||!this.props.canvas)return;this._started=!0,this._intersectionObserver||=new IntersectionObserver((t)=>this.props.onIntersection(t)),this._resizeObserver||=new ResizeObserver((t)=>this.props.onResize(t)),this._intersectionObserver.observe(this.props.canvas);let e=this.props.resizeObserverBox;try{this._resizeObserver.observe(this.props.canvas,{box:e})}catch{this._resizeObserver.observe(this.props.canvas,{box:"content-box"})}if(this._observeDevicePixelRatioTimeout=setTimeout(()=>this._refreshDevicePixelRatio(),0),this.props.trackPosition)this._trackPosition()}stop(){if(!this._started)return;if(this._started=!1,this._observeDevicePixelRatioTimeout)clearTimeout(this._observeDevicePixelRatioTimeout),this._observeDevicePixelRatioTimeout=null;if(this._observeDevicePixelRatioMediaQuery)this._observeDevicePixelRatioMediaQuery.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=null;if(this._trackPositionInterval)clearInterval(this._trackPositionInterval),this._trackPositionInterval=null;this._resizeObserver?.disconnect(),this._intersectionObserver?.disconnect()}_refreshDevicePixelRatio(){if(!this._started)return;this.props.onDevicePixelRatioChange(),this._observeDevicePixelRatioMediaQuery?.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),this._observeDevicePixelRatioMediaQuery.addEventListener("change",this._handleDevicePixelRatioChange,{once:!0})}_trackPosition(e=100){if(this._trackPositionInterval)return;this._trackPositionInterval=setInterval(()=>{if(!this._started){if(this._trackPositionInterval)clearInterval(this._trackPositionInterval),this._trackPositionInterval=null}else this.props.onPositionChange()},e)}}function Zg(){let e,t;return{promise:new Promise((i,n)=>{e=i,t=n}),resolve:e,reject:t}}function Xt(e,t){if(!e){let r=Error(t??"luma.gl assertion failed.");throw Error.captureStackTrace?.(r,Xt),r}}function Kt(e,t){return Xt(e,t),e}function YS(e){if(typeof e==="string"){let t=document.getElementById(e);if(!t)throw Error(`${e} is not an HTML element`);return t}if(e)return e;return document.body}function qS(e){let t=document.getElementById(e);if(!ht.isHTMLCanvas(t))throw Error("Object is not a canvas element");return t}function ZS(e){let{width:t,height:r}=e,i=document.createElement("canvas");if(i.id=dt("lumagl-auto-created-canvas"),i.width=t||1,i.height=r||1,i.style.width=Number.isFinite(t)?`${t}px`:"100%",i.style.height=Number.isFinite(r)?`${r}px`:"100%",!e?.visible)i.style.visibility="hidden";let n=YS(e?.container||null);return n.insertBefore(i,n.firstChild),i}function XS(e,t,r,i,n){let o=e,s=Xg(o[0],t,r),a=Kg(o[1],t,i,n),c=Xg(o[0]+1,t,r),l=c===r-1?c:c-1;c=Kg(o[1]+1,t,i,n);let f;if(n)c=c===0?c:c+1,f=a,a=c;else f=c===i-1?c:c-1;return{x:s,y:a,width:Math.max(l-s+1,1),height:Math.max(f-a+1,1)}}function Xg(e,t,r){return Math.min(Math.round(e*t),r-1)}function Kg(e,t,r,i){return i?Math.max(0,r-1-Math.round(e*t)):Math.min(Math.round(e*t),r-1)}var ht;var kf=b(()=>{br();hi();ht=class ht{static isHTMLCanvas(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement}static isOffscreenCanvas(e){return typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}static defaultProps={id:void 0,canvas:null,width:800,height:600,useDevicePixels:!0,pixelSizeSource:"exact",autoResize:!0,container:null,visible:!0,alphaMode:"opaque",colorSpace:"srgb",colorFormat:void 0,toneMapping:"standard",trackPosition:!1};id;props;canvas;htmlCanvas;offscreenCanvas;type;initialized;isInitialized=!1;isVisible=!0;cssWidth;cssHeight;devicePixelRatio;devicePixelWidth;devicePixelHeight;drawingBufferWidth;drawingBufferHeight;_initializedResolvers=Zg();_canvasObserver;_position=[0,0];destroyed=!1;_needsDrawingBufferResize=!0;_configuredDrawingBufferSize=[0,0];toString(){return`${this[Symbol.toStringTag]}(${this.id})`}constructor(e){if(this.props={...ht.defaultProps,...e},e=this.props,this.initialized=this._initializedResolvers.promise,!De())this.canvas={width:e.width||1,height:e.height||1};else if(!e.canvas)this.canvas=ZS(e);else if(typeof e.canvas==="string")this.canvas=qS(e.canvas);else this.canvas=e.canvas;if(ht.isHTMLCanvas(this.canvas))this.id=e.id||this.canvas.id,this.type="html-canvas",this.htmlCanvas=this.canvas;else if(ht.isOffscreenCanvas(this.canvas))this.id=e.id||"offscreen-canvas",this.type="offscreen-canvas",this.offscreenCanvas=this.canvas;else this.id=e.id||"node-canvas-context",this.type="node";this.cssWidth=this.htmlCanvas?.clientWidth||this.canvas.width,this.cssHeight=this.htmlCanvas?.clientHeight||this.canvas.height,this.devicePixelWidth=this.canvas.width,this.devicePixelHeight=this.canvas.height,this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height,this._configuredDrawingBufferSize=[this.canvas.width,this.canvas.height],this.devicePixelRatio=globalThis.devicePixelRatio||1,this._position=[0,0],this._canvasObserver=new Bf({canvas:this.htmlCanvas,trackPosition:this.props.trackPosition,resizeObserverBox:this.props.pixelSizeSource==="css-dpr"?"content-box":"device-pixel-content-box",onResize:(t)=>this._handleResize(t),onIntersection:(t)=>this._handleIntersection(t),onDevicePixelRatioChange:()=>this._observeDevicePixelRatio(),onPositionChange:()=>this.updatePosition()})}destroy(){if(!this.destroyed)this.destroyed=!0,this._stopObservers(),this.device=null}setProps(e){if("useDevicePixels"in e)this.props.useDevicePixels=e.useDevicePixels||!1,this._updateDrawingBufferSize();return this}getCurrentFramebuffer(e){return this._resizeDrawingBufferIfNeeded(),this._getCurrentFramebuffer(e)}getCSSSize(){return[this.cssWidth,this.cssHeight]}getPosition(){return this._position}getDevicePixelSize(){return[this.devicePixelWidth,this.devicePixelHeight]}getDrawingBufferSize(){return[this.drawingBufferWidth,this.drawingBufferHeight]}getMaxDrawingBufferSize(){let e=this.device.limits.maxTextureDimension2D;return[e,e]}setDrawingBufferSize(e,t){if(e=Math.floor(e),t=Math.floor(t),this.drawingBufferWidth===e&&this.drawingBufferHeight===t)return;this.drawingBufferWidth=e,this.drawingBufferHeight=t,this._needsDrawingBufferResize=!0}getDevicePixelRatio(){return typeof window<"u"&&window.devicePixelRatio||1}cssToDevicePixels(e,t=!0){let r=this.cssToDeviceRatio(),[i,n]=this.getDrawingBufferSize();return XS(e,r,i,n,t)}getPixelSize(){return this.getDevicePixelSize()}getAspect(){let[e,t]=this.getDrawingBufferSize();return e>0&&t>0?e/t:1}cssToDeviceRatio(){try{let[e]=this.getDrawingBufferSize(),[t]=this.getCSSSize();return t?e/t:1}catch{return 1}}resize(e){this.setDrawingBufferSize(e.width,e.height)}_setAutoCreatedCanvasId(e){if(this.htmlCanvas?.id==="lumagl-auto-created-canvas")this.htmlCanvas.id=e}_startObservers(){if(this.destroyed)return;this._canvasObserver.start()}_stopObservers(){this._canvasObserver.stop()}_handleIntersection(e){if(this.destroyed)return;let t=e.find((i)=>i.target===this.canvas);if(!t)return;let r=t.isIntersecting;if(this.isVisible!==r)this.isVisible=r,this.device.props.onVisibilityChange(this)}_handleResize(e){if(this.destroyed)return;let t=e.find((n)=>n.target===this.canvas);if(!t)return;let r=Kt(t.contentBoxSize?.[0]);this.cssWidth=r.inlineSize,this.cssHeight=r.blockSize;let i=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromResizeEntry(t)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:i})}_updateDrawingBufferSize(){if(this.props.autoResize)if(typeof this.props.useDevicePixels==="number"){let e=this.props.useDevicePixels;this.setDrawingBufferSize(this.cssWidth*e,this.cssHeight*e)}else if(this.props.useDevicePixels)this.setDrawingBufferSize(this.devicePixelWidth,this.devicePixelHeight);else this.setDrawingBufferSize(this.cssWidth,this.cssHeight);this._initializedResolvers.resolve(),this.isInitialized=!0,this.updatePosition()}_getDevicePixelSizeFromResizeEntry(e){let t=Kt(e.contentBoxSize?.[0]);if(this.props.pixelSizeSource==="css-dpr")return this._getDevicePixelSizeFromCSSSize(t.inlineSize,t.blockSize);return{devicePixelWidth:e.devicePixelContentBoxSize?.[0]?.inlineSize||t.inlineSize*devicePixelRatio,devicePixelHeight:e.devicePixelContentBoxSize?.[0]?.blockSize||t.blockSize*devicePixelRatio}}_getDevicePixelSizeFromCSSSize(e,t){let r=this.getDevicePixelRatio();return{devicePixelWidth:Math.floor(e*r),devicePixelHeight:Math.floor(t*r)}}_setDevicePixelSize({devicePixelWidth:e,devicePixelHeight:t}){let[r,i]=this.getMaxDrawingBufferSize();this.devicePixelWidth=Math.max(1,Math.min(e,r)),this.devicePixelHeight=Math.max(1,Math.min(t,i))}_resizeDrawingBufferIfNeeded(){if(this._needsDrawingBufferResize){if(this._needsDrawingBufferResize=!1,this.drawingBufferWidth!==this.canvas.width||this.drawingBufferHeight!==this.canvas.height)this.canvas.width=this.drawingBufferWidth,this.canvas.height=this.drawingBufferHeight;let[t,r]=this._configuredDrawingBufferSize;if(this.drawingBufferWidth!==t||this.drawingBufferHeight!==r)this._configureDevice(),this._configuredDrawingBufferSize=[this.drawingBufferWidth,this.drawingBufferHeight]}}_observeDevicePixelRatio(){if(this.destroyed||!this._canvasObserver.started)return;let e=this.devicePixelRatio;if(this.devicePixelRatio=window.devicePixelRatio,this.props.pixelSizeSource==="css-dpr"){let t=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromCSSSize(this.cssWidth,this.cssHeight)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:t})}this.updatePosition(),this.device.props.onDevicePixelRatioChange?.(this,{oldRatio:e})}updatePosition(){if(this.destroyed)return;let e=this.htmlCanvas?.getBoundingClientRect();if(e){let t=[e.left,e.top];if(this._position??=t,t[0]!==this._position[0]||t[1]!==this._position[1]){let i=this._position;this._position=t,this.device.props.onPositionChange?.(this,{oldPosition:i})}}}}});var Es;var Qg=b(()=>{kf();Es=class Es extends ht{static defaultProps=ht.defaultProps}});var Ps;var Jg=b(()=>{kf();Ps=class Ps extends ht{}});var Qt;var Df=b(()=>{oe();Qt=class Qt extends D{static defaultProps={...D.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1};get[Symbol.toStringTag](){return"Sampler"}constructor(e,t){t=Qt.normalizeProps(e,t);super(e,t,Qt.defaultProps)}static normalizeProps(e,t){return t}}});var KS,z;var Nf=b(()=>{oe();Df();xe();bs();KS={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"};z=class z extends D{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(e,t,r){t=z.normalizeProps(e,t);super(e,t,z.defaultProps);if(this.dimension=this.props.dimension,this.baseDimension=KS[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube")this.depth=6;if(this.props.width===void 0||this.props.height===void 0){if(e.isExternalImage(t.data)){let i=e.getExternalImageSize(t.data);this.width=i?.width||1,this.height=i?.height||1}else if(this.width=1,this.height=1,this.props.width===void 0||this.props.height===void 0)E.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)()}this.byteAlignment=r?.byteAlignment||1,this.updateTimestamp=e.incrementTimestamp()}clone(e){return this.device.createTexture({...this.props,...e})}setSampler(e){this.sampler=e instanceof Qt?e:this.device.createSampler(e)}copyImageData(e){let{data:t,depth:r,...i}=e;this.writeData(t,{...i,depthOrArrayLayers:i.depthOrArrayLayers??r})}computeMemoryLayout(e={}){let t=this._normalizeTextureReadOptions(e),{width:r=this.width,height:i=this.height,depthOrArrayLayers:n=this.depth}=t,{format:o,byteAlignment:s}=this;return be.computeMemoryLayout({format:o,width:r,height:i,depth:n,byteAlignment:s})}readBuffer(e,t){throw Error("readBuffer not implemented")}readDataAsync(e){throw Error("readBuffer not implemented")}writeBuffer(e,t){throw Error("readBuffer not implemented")}writeData(e,t){throw Error("readBuffer not implemented")}readDataSyncWebGL(e){throw Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw Error("generateMipmapsWebGL not available")}static normalizeProps(e,t){let r={...t},{width:i,height:n}=r;if(typeof i==="number")r.width=Math.max(1,Math.ceil(i));if(typeof n==="number")r.height=Math.max(1,Math.ceil(n));return r}_initializeData(e){if(this.device.isExternalImage(e))this.copyExternalImage({image:e,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1});else if(e)this.copyImageData({data:e,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(e){let{data:t,depth:r,...i}=e,n=this._normalizeTextureWriteOptions({...i,depthOrArrayLayers:i.depthOrArrayLayers??r});return{data:t,depth:n.depthOrArrayLayers,...n}}_normalizeCopyExternalImageOptions(e){let t=z._omitUndefined(e),r=t.mipLevel??0,i=this._getMipLevelSize(r),n=this.device.getExternalImageSize(e.image),o={...z.defaultCopyExternalImageOptions,...i,...n,...t};return o.width=Math.min(o.width,i.width-o.x),o.height=Math.min(o.height,i.height-o.y),o.depth=Math.min(o.depth,i.depthOrArrayLayers-o.z),o}_normalizeCopyElementImageOptions(e){let t=z._omitUndefined(e),r=t.mipLevel??0,i=this._getMipLevelSize(r),n={...z.defaultCopyElementImageOptions,...i,...t};return n.width=Math.min(n.width,i.width-n.x),n.height=Math.min(n.height,i.height-n.y),n.depth=Math.min(n.depth,i.depthOrArrayLayers-n.z),n}_normalizeTextureReadOptions(e){let t=z._omitUndefined(e),r=t.mipLevel??0,i=this._getMipLevelSize(r),n={...z.defaultTextureReadOptions,...i,...t};return n.width=Math.min(n.width,i.width-n.x),n.height=Math.min(n.height,i.height-n.y),n.depthOrArrayLayers=Math.min(n.depthOrArrayLayers,i.depthOrArrayLayers-n.z),n}_getSupportedColorReadOptions(e){let t=this._normalizeTextureReadOptions(e),r=be.getInfo(this.format);switch(this._validateColorReadAspect(t),this._validateColorReadFormat(r),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return t;default:throw Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(e){if(e.aspect!=="all")throw Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(e){if(e.compressed)throw Error(`${this} color readback does not support compressed formats (${this.format})`);switch(e.attachment){case"color":return;case"depth":throw Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(e){let t=z._omitUndefined(e),r=t.mipLevel??0,i=this._getMipLevelSize(r),n={...z.defaultTextureWriteOptions,...i,...t};n.width=Math.min(n.width,i.width-n.x),n.height=Math.min(n.height,i.height-n.y),n.depthOrArrayLayers=Math.min(n.depthOrArrayLayers,i.depthOrArrayLayers-n.z);let o=be.computeMemoryLayout({format:this.format,width:n.width,height:n.height,depth:n.depthOrArrayLayers,byteAlignment:this.byteAlignment}),s=o.bytesPerPixel*n.width;if(n.bytesPerRow=t.bytesPerRow??o.bytesPerRow,n.rowsPerImage=t.rowsPerImage??n.height,n.bytesPerRow<s)throw Error(`bytesPerRow (${n.bytesPerRow}) must be at least ${s} for ${this.format}`);if(n.rowsPerImage<n.height)throw Error(`rowsPerImage (${n.rowsPerImage}) must be at least ${n.height} for ${this.format}`);let a=this.device.getTextureFormatInfo(this.format).bytesPerPixel;if(a&&n.bytesPerRow%a!==0)throw Error(`bytesPerRow (${n.bytesPerRow}) must be a multiple of bytesPerPixel (${a}) for ${this.format}`);return n}_getMipLevelSize(e){let t=Math.max(1,this.width>>e),r=this.baseDimension==="1d"?1:Math.max(1,this.height>>e),i=this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth;return{width:t,height:r,depthOrArrayLayers:i}}getAllocatedByteLength(){let e=0;for(let t=0;t<this.mipLevels;t++){let{width:r,height:i,depthOrArrayLayers:n}=this._getMipLevelSize(t);e+=be.computeMemoryLayout({format:this.format,width:r,height:i,depth:n,byteAlignment:1}).byteLength}return e*this.samples}static _omitUndefined(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}static defaultProps={...D.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:z.SAMPLE|z.RENDER|z.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0};static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultCopyElementImageOptions={element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"};static defaultTextureWriteOptions={byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}}});var Lr;var em=b(()=>{oe();Lr=class Lr extends D{get[Symbol.toStringTag](){return"TextureView"}constructor(e,t){super(e,t,Lr.defaultProps)}static defaultProps={...D.defaultProps,format:void 0,dimension:void 0,aspect:"all",baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0}}});var wn;var tm=b(()=>{oe();wn=class wn extends D{width;height;updateTimestamp;get[Symbol.toStringTag](){return"ExternalTexture"}constructor(e,t){super(e,t,wn.defaultProps);let r=this.props.source?e.getExternalImageSize(this.props.source):null;this.width=this.props.width||r?.width||0,this.height=this.props.height||r?.height||0,this.updateTimestamp=e.incrementTimestamp()}static defaultProps={...D.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}}}});function rm(e,t,r){let i="",n=t.split(/\r?\n/),o=e.slice().sort((s,a)=>s.lineNum-a.lineNum);switch(r?.showSourceCode||"no"){case"all":let s=0;for(let a=1;a<=n.length;a++){let c=n[a-1],l=o[s];if(c&&l)i+=im(c,a,r);while(o.length>s&&l.lineNum===a){let f=o[s++];if(f)i+=Ff(f,n,f.lineNum,{...r,inlineSource:!1})}}while(o.length>s){let a=o[s++];if(a)i+=Ff(a,[],0,{...r,inlineSource:!1})}return i;case"issues":case"no":for(let a of e)i+=Ff(a,n,a.lineNum,{inlineSource:r?.showSourceCode!=="no"});return i}}function Ff(e,t,r,i){if(i?.inlineSource){let o=QS(t,r),s=e.linePos>0?`${" ".repeat(e.linePos+5)}^^^
`:"";return`
${o}${s}${e.type.toUpperCase()}: ${e.message}

`}let n=e.type==="error"?"red":"orange";return i?.html?`<div class='luma-compiler-log-${e.type}' style="color:${n};"><b> ${e.type.toUpperCase()}: ${e.message}</b></div>`:`${e.type.toUpperCase()}: ${e.message}`}function QS(e,t,r){let i="";for(let n=t-2;n<=t;n++){let o=e[n-1];if(o!==void 0)i+=im(o,t,r)}return i}function im(e,t,r){let i=r?.html?e3(e):e;return`${JS(String(t),4)}: ${i}${r?.html?"<br/>":`
`}`}function JS(e,t){let r="";for(let i=e.length;i<t;++i)r+=" ";return r+e}function e3(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function t3(e){return r3(e.source)||e.id||dt(`unnamed ${e.stage}-shader`)}function r3(e,t="unnamed"){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(e)?.[1]??t}var Ar;var zf=b(()=>{oe();xe();hi();Ar=class Ar extends D{get[Symbol.toStringTag](){return"Shader"}stage;source;compilationStatus="pending";constructor(e,t){t={...t,debugShaders:t.debugShaders||e.props.debugShaders||"errors"};super(e,{id:t3(t),...t},Ar.defaultProps);this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){let e=this.props.debugShaders;switch(e){case"never":return;case"errors":if(this.compilationStatus==="success")return;break;case"warnings":case"always":break}try{let t=await this.getCompilationInfo();if(e==="warnings"&&t?.length===0)return;this._displayShaderLog(t,this.id)}catch(t){E.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,t)()}}_displayShaderLog(e,t){if(typeof document>"u"||!document?.createElement)return;let r=t,i=`${this.stage} shader "${r}"`,n=rm(e,this.source,{showSourceCode:"all",html:!0}),o=this.getTranslatedSource(),s=document.createElement("div");if(s.innerHTML=`<h1>Compilation error in ${i}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${n}</pre></code>`,o)s.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${o}</pre></code>`;s.style.top="0",s.style.left="0",s.style.background="white",s.style.position="fixed",s.style.zIndex="9999",s.style.maxWidth="100vw",s.style.maxHeight="100vh",s.style.overflowY="auto",document.body.appendChild(s),s.querySelector(".luma-compiler-log-error")?.scrollIntoView(),s.querySelector("button#close").onclick=()=>{s.remove()},s.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps={...D.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0}}});var Cr;var nm=b(()=>{oe();Nf();xe();Cr=class Cr extends D{get[Symbol.toStringTag](){return"Framebuffer"}width;height;constructor(e,t={}){super(e,t,Cr.defaultProps);this.width=this.props.width,this.height=this.props.height}clone(e){let t=this.colorAttachments.map((i)=>i.texture.clone(e)),r=this.depthStencilAttachment&&this.depthStencilAttachment.texture.clone(e);return this.device.createFramebuffer({...this.props,...e,colorAttachments:t,depthStencilAttachment:r})}resize(e){let t=!e;if(e){let[r,i]=Array.isArray(e)?e:[e.width,e.height];t=t||i!==this.height||r!==this.width,this.width=r,this.height=i}if(t)E.log(2,`Resizing framebuffer ${this.id} to ${this.width}x${this.height}`)(),this.resizeAttachments(this.width,this.height)}autoCreateAttachmentTextures(){if(this.props.colorAttachments.length===0&&!this.props.depthStencilAttachment)throw Error("Framebuffer has noattachments");this.colorAttachments=this.props.colorAttachments.map((t,r)=>{if(typeof t==="string"){let i=this.createColorTexture(t,r);return this.attachResource(i),i.view}if(t instanceof z)return t.view;return t});let e=this.props.depthStencilAttachment;if(e)if(typeof e==="string"){let t=this.createDepthStencilTexture(e);this.attachResource(t),this.depthStencilAttachment=t.view}else if(e instanceof z)this.depthStencilAttachment=e.view;else this.depthStencilAttachment=e}createColorTexture(e,t){return this.device.createTexture({id:`${this.id}-color-attachment-${t}`,usage:z.RENDER_ATTACHMENT,format:e,width:this.width,height:this.height,sampler:{magFilter:"linear",minFilter:"linear"}})}createDepthStencilTexture(e){return this.device.createTexture({id:`${this.id}-depth-stencil-attachment`,usage:z.RENDER_ATTACHMENT|z.SAMPLE,format:e,width:this.width,height:this.height})}resizeAttachments(e,t){if(this.colorAttachments.forEach((r,i)=>{let n=r.texture.clone({width:e,height:t});this.destroyAttachedResource(r),this.colorAttachments[i]=n.view,this.attachResource(n.view)}),this.depthStencilAttachment){let r=this.depthStencilAttachment.texture.clone({width:e,height:t});this.destroyAttachedResource(this.depthStencilAttachment),this.depthStencilAttachment=r.view,this.attachResource(r)}this.updateAttachments()}static defaultProps={...D.defaultProps,width:1,height:1,colorAttachments:[],depthStencilAttachment:null}}});var He;var Uf=b(()=>{oe();He=class He extends D{get[Symbol.toStringTag](){return"RenderPipeline"}shaderLayout;bufferLayout;linkStatus="pending";hash="";sharedRenderPipeline=null;get isPending(){return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||this.fs?.compilationStatus==="pending"}get isErrored(){return this.linkStatus==="error"||this.vs.compilationStatus==="error"||this.fs?.compilationStatus==="error"}constructor(e,t){super(e,t,He.defaultProps);this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps={...D.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0}}});var Ss;var om=b(()=>{oe();Ss=class Ss extends D{get[Symbol.toStringTag](){return"SharedRenderPipeline"}constructor(e,t){super(e,t,{...D.defaultProps,handle:void 0,vs:void 0,fs:void 0,varyings:void 0,bufferMode:void 0})}}});var Jt;var Gf=b(()=>{oe();Jt=class Jt extends D{get[Symbol.toStringTag](){return"ComputePipeline"}hash="";shaderLayout;constructor(e,t){super(e,t,Jt.defaultProps);this.shaderLayout=t.shaderLayout}static defaultProps={...D.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}}});var Mr;var sm=b(()=>{Gf();Uf();xe();hi();Mr=class Mr{static defaultProps={...He.defaultProps};static getDefaultPipelineFactory(e){let t=e.getModuleData("@luma.gl/core");return t.defaultPipelineFactory||=new Mr(e),t.defaultPipelineFactory}device;_hashCounter=0;_hashes={};_renderPipelineCache={};_computePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);let t={...He.defaultProps,...e},r=this._renderPipelineCache,i=this._hashRenderPipeline(t),n=r[i]?.resource;if(!n){let o=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(t):void 0;if(n=this.device.createRenderPipeline({...t,id:t.id?`${t.id}-cached`:dt("unnamed-cached"),_sharedRenderPipeline:o}),n.hash=i,r[i]={resource:n,useCount:1},this.device.props.debugFactories)E.log(3,`${this}: ${n} created, count=${r[i].useCount}`)()}else if(r[i].useCount++,this.device.props.debugFactories)E.log(3,`${this}: ${r[i].resource} reused, count=${r[i].useCount}, (id=${e.id})`)();return n}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);let t={...Jt.defaultProps,...e},r=this._computePipelineCache,i=this._hashComputePipeline(t),n=r[i]?.resource;if(!n){if(n=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),n.hash=i,r[i]={resource:n,useCount:1},this.device.props.debugFactories)E.log(3,`${this}: ${n} created, count=${r[i].useCount}`)()}else if(r[i].useCount++,this.device.props.debugFactories)E.log(3,`${this}: ${r[i].resource} reused, count=${r[i].useCount}, (id=${e.id})`)();return n}release(e){if(!this.device.props._cachePipelines){e.destroy();return}let t=this._getCache(e),r=e.hash;if(t[r].useCount--,t[r].useCount===0){if(this._destroyPipeline(e),this.device.props.debugFactories)E.log(3,`${this}: ${e} released and destroyed`)()}else if(t[r].useCount<0)E.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[r].useCount=0;else if(this.device.props.debugFactories)E.log(3,`${this}: ${e} released, count=${t[r].useCount}`)()}createSharedRenderPipeline(e){let t=this._hashSharedRenderPipeline(e),r=this._sharedRenderPipelineCache[t];if(!r)r={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=r;return r.useCount++,r.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;let t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),r=this._sharedRenderPipelineCache[t];if(!r)return;if(r.useCount--,r.useCount===0)r.resource.destroy(),delete this._sharedRenderPipelineCache[t]}_destroyPipeline(e){let t=this._getCache(e);if(!this.device.props._destroyPipelines)return!1;if(delete t[e.hash],e.destroy(),e instanceof He)this.releaseSharedRenderPipeline(e);return!0}_getCache(e){let t;if(e instanceof Jt)t=this._computePipelineCache;if(e instanceof He)t=this._renderPipelineCache;if(!t)throw Error(`${this}`);if(!t[e.hash])throw Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){let{type:t}=this.device,r=this._getHash(e.shader.source),i=this._getHash(JSON.stringify(e.shaderLayout));return`${t}/C/${r}SL${i}`}_hashRenderPipeline(e){let t=e.vs?this._getHash(e.vs.source):0,r=e.fs?this._getHash(e.fs.source):0,i=this._getWebGLVaryingHash(e),n=this._getHash(JSON.stringify(e.shaderLayout)),o=this._getHash(JSON.stringify(e._uniformBlockLayouts)),s=this._getHash(JSON.stringify(e.bufferLayout)),{type:a}=this.device;switch(a){case"webgl":let c=this._getHash(JSON.stringify(e.parameters));return`${a}/R/${t}/${r}V${i}T${e.topology}P${c}SL${n}UBL${o}BL${s}`;case"webgpu":default:let l=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),f=this._getHash(JSON.stringify(e.parameters)),u=this._getWebGPUAttachmentHash(e);return`${a}/R/${t}/${r}V${i}T${e.topology}EP${l}P${f}SL${n}BL${s}A${u}`}}_hashSharedRenderPipeline(e){let t=e.vs?this._getHash(e.vs.source):0,r=e.fs?this._getHash(e.fs.source):0,i=this._getWebGLVaryingHash(e);return`webgl/S/${t}/${r}V${i}`}_getHash(e){if(this._hashes[e]===void 0)this._hashes[e]=this._hashCounter++;return this._hashes[e]}_getWebGLVaryingHash(e){let{varyings:t=[],bufferMode:r=null}=e;return this._getHash(JSON.stringify({varyings:t,bufferMode:r}))}_getWebGPUAttachmentHash(e){let t=e.colorAttachmentFormats??[this.device.preferredColorFormat],r=e.depthStencilAttachmentFormat??(e.parameters?.depthWriteEnabled?this.device.preferredDepthFormat:null);return this._getHash(JSON.stringify({colorAttachmentFormats:t,depthStencilAttachmentFormat:r}))}}});var Ir;var am=b(()=>{zf();xe();Ir=class Ir{static defaultProps={...Ar.defaultProps};static getDefaultShaderFactory(e){let t=e.getModuleData("@luma.gl/core");return t.defaultShaderFactory||=new Ir(e),t.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);let t=this._hashShader(e),r=this._cache[t];if(!r){let i=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});if(this._cache[t]=r={resource:i,useCount:1},this.device.props.debugFactories)E.log(3,`${this}: Created new shader ${i.id}`)()}else if(r.useCount++,this.device.props.debugFactories)E.log(3,`${this}: Reusing shader ${r.resource.id} count=${r.useCount}`)();return r.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}let t=this._hashShader(e),r=this._cache[t];if(r){if(r.useCount--,r.useCount===0){if(this.device.props._destroyShaders){if(delete this._cache[t],r.resource.destroy(),this.device.props.debugFactories)E.log(3,`${this}: Releasing shader ${e.id}, destroyed`)()}}else if(r.useCount<0)throw Error(`ShaderFactory: Shader ${e.id} released too many times`);else if(this.device.props.debugFactories)E.log(3,`${this}: Releasing shader ${e.id} count=${r.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}}});var Ot;var cm=b(()=>{oe();Ot=class Ot extends D{static defaultClearColor=[0,0,0,1];static defaultClearDepth=1;static defaultClearStencil=0;get[Symbol.toStringTag](){return"RenderPass"}constructor(e,t,r=Ot.defaultProps){t=Ot.normalizeProps(e,t);super(e,t,r)}static normalizeProps(e,t){return t}static defaultProps={...D.defaultProps,framebuffer:null,resolveTargets:void 0,parameters:void 0,clearColor:Ot.defaultClearColor,clearColors:void 0,clearDepth:Ot.defaultClearDepth,clearStencil:Ot.defaultClearStencil,depthReadOnly:!1,stencilReadOnly:!1,discard:!1,occlusionQuerySet:void 0,timestampQuerySet:void 0,beginTimestampIndex:void 0,endTimestampIndex:void 0}}});var En;var lm=b(()=>{oe();En=class En extends D{get[Symbol.toStringTag](){return"CommandEncoder"}_timeProfilingQuerySet=null;_timeProfilingSlotCount=0;_gpuTimeMs;constructor(e,t){super(e,t,En.defaultProps);this._timeProfilingQuerySet=t.timeProfilingQuerySet??null,this._timeProfilingSlotCount=0,this._gpuTimeMs=void 0}async resolveTimeProfilingQuerySet(){if(this._gpuTimeMs=void 0,!this._timeProfilingQuerySet)return;let e=Math.floor(this._timeProfilingSlotCount/2);if(e<=0)return;let t=e*2,r=await this._timeProfilingQuerySet.readResults({firstQuery:0,queryCount:t}),i=0n;for(let n=0;n<t;n+=2)i+=r[n+1]-r[n];this._gpuTimeMs=Number(i)/1e6}getTimeProfilingSlotCount(){return this._timeProfilingSlotCount}getTimeProfilingQuerySet(){return this._timeProfilingQuerySet}_applyTimeProfilingToPassProps(e){let t=e||{};if(!this._supportsTimestampQueries()||!this._timeProfilingQuerySet)return t;if(t.timestampQuerySet!==void 0||t.beginTimestampIndex!==void 0||t.endTimestampIndex!==void 0)return t;let r=this._timeProfilingSlotCount;if(r+1>=this._timeProfilingQuerySet.props.count)return t;return this._timeProfilingSlotCount+=2,{...t,timestampQuerySet:this._timeProfilingQuerySet,beginTimestampIndex:r,endTimestampIndex:r+1}}_supportsTimestampQueries(){return this.device.features.has("timestamp-query")}static defaultProps={...D.defaultProps,measureExecutionTime:void 0,timeProfilingQuerySet:void 0}}});var Pn;var fm=b(()=>{oe();Pn=class Pn extends D{get[Symbol.toStringTag](){return"CommandBuffer"}constructor(e,t){super(e,t,Pn.defaultProps)}static defaultProps={...D.defaultProps}}});var Sn;var um=b(()=>{oe();Sn=class Sn extends D{static defaultProps={...D.defaultProps,shaderLayout:void 0,bufferLayout:[]};get[Symbol.toStringTag](){return"VertexArray"}maxVertexAttributes;indexBuffer=null;attributes;constructor(e,t){super(e,t,Sn.defaultProps);this.maxVertexAttributes=e.limits.maxVertexAttributes,this.attributes=Array(this.maxVertexAttributes).fill(null)}getBufferSlot(e){return null}getDrawValidationError(){return null}setConstantWebGL(e,t){this.device.reportError(Error("constant attributes not supported"),this)()}}});var Tn;var dm=b(()=>{oe();Tn=class Tn extends D{static defaultProps={...D.defaultProps,layout:void 0,buffers:{}};get[Symbol.toStringTag](){return"TransformFeedback"}constructor(e,t){super(e,t,Tn.defaultProps)}}});var Ln;var hm=b(()=>{oe();Ln=class Ln extends D{get[Symbol.toStringTag](){return"QuerySet"}constructor(e,t){super(e,t,Ln.defaultProps)}static defaultProps={...D.defaultProps,type:void 0,count:void 0}}});var An;var pm=b(()=>{oe();An=class An extends D{static defaultProps={...D.defaultProps};get[Symbol.toStringTag](){return"Fence"}constructor(e,t={}){super(e,t,An.defaultProps)}}});function pi(e){let t=Ts(e),r=s3[t];if(!r)throw Error(`Unsupported variable shader type: ${e}`);return r}function gm(e){let t=_m(e),r=o3[t];if(!r)throw Error(`Unsupported attribute shader type: ${e}`);let[i,n]=r,o=i==="i32"||i==="u32",s=i!=="u32",a=n3[i]*n;return{primitiveType:i,components:n,byteLength:a,integer:o,signed:s}}class mm{getVariableShaderTypeInfo(e){return pi(e)}getAttributeShaderTypeInfo(e){return gm(e)}makeShaderAttributeType(e,t){return i3(e,t)}resolveAttributeShaderTypeAlias(e){return _m(e)}resolveVariableShaderTypeAlias(e){return Ts(e)}}function i3(e,t){return t===1?e:`vec${t}<${e}>`}function _m(e){return a3[e]||e}function Ts(e){return c3[e]||e}var Ne,n3,o3,s3,a3,c3;var Cn=b(()=>{Ne=new mm,n3={f32:4,f16:2,i32:4,u32:4},o3={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},s3={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}},a3={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},c3={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"}});function Rr(e,t={}){let r={...e},i=t.layout??"std140",n={},o=0;for(let[s,a]of Object.entries(r))o=$f(n,s,a,o,i);return o=je(o,er(r,i)),{layout:i,byteLength:o*4,uniformTypes:r,fields:n}}function Mn(e,t){let r=Ts(e),i=pi(r),n=/^mat(\d)x(\d)<.+>$/.exec(r);if(n){let s=Number(n[1]),a=Number(n[2]),c=ym(a,r,i.type,t),l=f3(c.size,c.alignment,t);return{alignment:c.alignment,size:s*l,components:s*a,columns:s,rows:a,columnStride:l,shaderType:r,type:i.type}}let o=/^vec(\d)<.+>$/.exec(r);if(o)return ym(Number(o[1]),r,i.type,t);return{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:r,type:i.type}}function Vf(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)}function $f(e,t,r,i,n){if(typeof r==="string"){let o=Mn(r,n),s=je(i,o.alignment);return e[t]={offset:s,...o},s+o.size}if(Array.isArray(r)){if(Array.isArray(r[0]))throw Error(`Nested arrays are not supported for ${t}`);let o=r[0],s=r[1],a=bm(o,n),c=je(i,er(r,n));for(let l=0;l<s;l++)$f(e,`${t}[${l}]`,o,c+l*a,n);return c+a*s}if(Vf(r)){let o=er(r,n),s=je(i,o);for(let[a,c]of Object.entries(r))s=$f(e,`${t}.${a}`,c,s,n);return je(s,o)}throw Error(`Unsupported CompositeShaderType for ${t}`)}function xm(e,t){if(typeof e==="string")return Mn(e,t).size;if(Array.isArray(e)){let i=e[0],n=e[1];if(Array.isArray(i))throw Error("Nested arrays are not supported");return bm(i,t)*n}let r=0;for(let i of Object.values(e)){let n=i;r=je(r,er(n,t)),r+=xm(n,t)}return je(r,er(e,t))}function er(e,t){if(typeof e==="string")return Mn(e,t).alignment;if(Array.isArray(e)){let i=e[0],n=er(i,t);return vm(t)?Math.max(n,4):n}let r=1;for(let i of Object.values(e)){let n=er(i,t);r=Math.max(r,n)}return u3(t)?Math.max(r,4):r}function ym(e,t,r,i){return{alignment:e===2?2:4,size:e===3?3:e,components:e,columns:1,rows:e,columnStride:e===3?3:e,shaderType:t,type:r}}function bm(e,t){let r=xm(e,t),i=er(e,t);return l3(r,i,t)}function l3(e,t,r){return je(e,vm(r)?4:t)}function f3(e,t,r){return r==="std140"?4:je(e,t)}function vm(e){return e==="std140"||e==="wgsl-uniform"}function u3(e){return e==="std140"||e==="wgsl-uniform"}var Ls=b(()=>{_s();Cn()});function d3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function gi(e){if(Array.isArray(e))return e.length===0||typeof e[0]==="number";return d3(e)}function wm(e,t,r=16){if(e===t)return!0;let i=e,n=t;if(!gi(i)||!gi(n))return!1;if(i.length!==n.length)return!1;let o=Math.min(r,h3);if(i.length>o)return!1;for(let s=0;s<i.length;++s)if(n[s]!==i[s])return!1;return!0}function Em(e){if(gi(e))return e.slice();return e}var h3=128;var Pm=()=>{};class Wf{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw="initialized";constructor(e){if(this.name=e?.name||"unnamed",e?.name&&e?.shaderLayout){let t=e?.shaderLayout.bindings?.find((i)=>i.type==="uniform"&&i.name===e?.name);if(!t)throw Error(e?.name);let r=t;for(let i of r.uniforms||[])this.bindingLayout[i.name]=i}}setUniforms(e){for(let[t,r]of Object.entries(e))if(this._setUniform(t,r)&&!this.needsRedraw)this.setNeedsRedraw(`${this.name}.${t}=${r}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){if(wm(this.uniforms[e],t))return!1;return this.uniforms[e]=Em(t),this.modifiedUniforms[e]=!0,this.modified=!0,!0}}var Sm=b(()=>{Pm()});function jf(e){if(!As||As.byteLength<e)As=new ArrayBuffer(e);return As}function Hf(e,t){let r=jf(e.BYTES_PER_ELEMENT*t);return new e(r,0,t)}var As;class Yf{layout;constructor(e){this.layout=e}has(e){return Boolean(this.layout.fields[e])}get(e){let t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){let t={};for(let[r,i]of Object.entries(e)){let n=this.layout.uniformTypes[r];if(n)this._flattenCompositeValue(t,r,n,i);else if(this.layout.fields[r])t[r]=i}return t}getData(e){let t=jf(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);let r={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},i=this.getFlatUniformValues(e);for(let[n,o]of Object.entries(i))this._writeLeafValue(r,n,o);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,r,i){if(i===void 0)return;if(typeof r==="string"||this.layout.fields[t]){e[t]=i;return}if(Array.isArray(r)){let n=r[0],o=r[1];if(Array.isArray(n))throw Error(`Nested arrays are not supported for ${t}`);if(typeof n==="string"&&gi(i)){this._flattenPackedArray(e,t,n,o,i);return}if(!Array.isArray(i)){E.warn(`Unsupported uniform array value for ${t}:`,i)();return}for(let s=0;s<Math.min(i.length,o);s++){let a=i[s];if(a===void 0)continue;this._flattenCompositeValue(e,`${t}[${s}]`,n,a)}return}if(Vf(r)&&p3(i)){for(let[n,o]of Object.entries(i)){if(o===void 0)continue;let s=`${t}.${n}`;this._flattenCompositeValue(e,s,r[n],o)}return}E.warn(`Unsupported uniform value for ${t}:`,i)()}_flattenPackedArray(e,t,r,i,n){let o=n,a=Mn(r,this.layout.layout).components;for(let c=0;c<i;c++){let l=c*a;if(l>=o.length)break;if(a===1)e[`${t}[${c}]`]=Number(o[l]);else e[`${t}[${c}]`]=g3(n,l,l+a)}}_writeLeafValue(e,t,r){let i=this.layout.fields[t];if(!i){E.warn(`Uniform ${t} not found in layout`)();return}let{type:n,components:o,columns:s,rows:a,offset:c,columnStride:l}=i,f=e[n];if(o===1){f[c]=Number(r);return}let u=r;if(s===1){for(let h=0;h<o;h++)f[c+h]=Number(u[h]??0);return}let d=0;for(let h=0;h<s;h++){let p=c+h*l;for(let g=0;g<a;g++)f[p+g]=Number(u[d++]??0)}}}function p3(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function g3(e,t,r){return Array.prototype.slice.call(e,t,r)}var Tm=b(()=>{xe();Ls()});class mi{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,t){this.device=e;for(let[r,i]of Object.entries(t)){let n=r,o=Rr(i.uniformTypes??{},{layout:i.layout??_3(e)}),s=new Yf(o);this.shaderBlockLayouts.set(n,o),this.shaderBlockWriters.set(n,s);let a=new Wf({name:r});a.setUniforms(s.getFlatUniformValues(i.defaultUniforms||{})),this.uniformBlocks.set(n,a)}}destroy(){for(let e of this.uniformBuffers.values())e.destroy()}setUniforms(e,t){for(let[r,i]of Object.entries(e)){let n=r,s=this.shaderBlockWriters.get(n)?.getFlatUniformValues(i||{});this.uniformBlocks.get(n)?.setUniforms(s||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){let t=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(t,m3)}getUniformBufferData(e){let t=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(t)||new Uint8Array(0)}createUniformBuffer(e,t){if(t)this.setUniforms(t);let r=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:B.UNIFORM|B.COPY_DST,byteLength:r}),n=this.getUniformBufferData(e);return i.write(n),i}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){let t=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:B.UNIFORM|B.COPY_DST,byteLength:t});this.uniformBuffers.set(e,r)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(let r of this.uniformBlocks.keys()){let i=this.updateUniformBuffer(r,e);t||=i}if(t)E.log(3,`UniformStore.updateUniformBuffers(): ${t}`)();return t}updateUniformBuffer(e,t){let r=this.uniformBlocks.get(e),i=this.uniformBuffers.get(e),n=!1;if(i&&r?.needsRedraw){n||=r.needsRedraw;let o=this.getUniformBufferData(e);if(i=this.uniformBuffers.get(e),i)if(t)this.device.writeBufferViaCommandEncoder(t,i,o);else i.write(o);if(E.level>=4){let s=this.uniformBlocks.get(e)?.getAllUniforms();E.log(4,`Writing to uniform buffer ${String(e)}`,o,s)()}}return n}}function _3(e){return e.type==="webgpu"?"wgsl-uniform":"std140"}var m3=1024;var Lm=b(()=>{gs();xe();Ls();Sm();Tm()});function Cs(e,t,r){let i=e.bindings.find((n)=>n.name===t||`${n.name.toLocaleLowerCase()}uniforms`===t.toLocaleLowerCase());if(!i&&!r?.ignoreWarnings)E.warn(`Binding ${t} not set: Not found in shader layout.`)();return i||null}function Or(e,t){if(!t)return{};if(y3(t))return Object.fromEntries(Object.entries(t).map(([n,o])=>[Number(n),{...o}]));let r={};for(let[i,n]of Object.entries(t)){let s=Cs(e,i)?.group??0;r[s]||={},r[s][i]=n}return r}function _i(e){let t={};for(let r of Object.values(e))Object.assign(t,r);return t}function y3(e){let t=Object.keys(e);return t.length>0&&t.every((r)=>/^\d+$/.test(r))}var Am=b(()=>{xe()});function yi(e){return e.attributes?e.attributes.map((t)=>t.attribute):[e.name]}function qf(e){return Object.fromEntries(e.attributes.map((t)=>[t.name,t.location]))}function Ms(e){let t=1/0;for(let r of e)if(r!==void 0)t=Math.min(t,r);return t}function Zf(e,t,r){x3(t);let i=new Map;for(let n of t){let o=b3(n);if(n.attributes){for(let s of n.attributes)if(!i.has(s.attribute))i.set(s.attribute,{bufferName:n.name,stepMode:n.stepMode,vertexFormat:s.format,byteOffset:s.byteOffset,byteStride:o})}else if(n.format&&!i.has(n.name))i.set(n.name,{bufferName:n.name,stepMode:n.stepMode,vertexFormat:n.format,byteOffset:0,byteStride:o})}return e.attributes.map((n)=>{let o=i.get(n.name);if(!o&&r?.warnOnMissingBufferLayout)E.warn(`layout for attribute "${n.name}" not present in buffer layout`)();let s=Ne.getAttributeShaderTypeInfo(n.type),a=o?.vertexFormat||q.getCompatibleVertexFormat(s);return{attributeName:n.name,bufferName:o?.bufferName||n.name,location:n.location,vertexFormat:a,byteOffset:o?.byteOffset??0,byteStride:o?.byteStride??q.getVertexFormatInfo(a).byteLength,stepMode:o?.stepMode||n.stepMode||(n.name.startsWith("instance")?"instance":"vertex")}}).sort((n,o)=>n.location-o.location)}function x3(e){for(let t of e)if(t.attributes&&t.format||!t.attributes&&!t.format)E.warn(`BufferLayout ${t.name} must have either 'attributes' or 'format' field`)()}function b3(e){if(typeof e.byteStride==="number")return e.byteStride;if(e.attributes){let t=0;for(let r of e.attributes)t+=q.getVertexFormatInfo(r.format).byteLength;return t}return q.getVertexFormatInfo(e.format).byteLength}var Xf=b(()=>{xe();Cn();vn()});function In(e,t){let r={},i=Zf(e,t,{warnOnMissingBufferLayout:!0});for(let n of i){let o=v3(e,n);r[n.attributeName]=o}return r}function v3(e,t){let r=w3(e,t.attributeName),i=Ne.getAttributeShaderTypeInfo(r.type),n=t.vertexFormat,o=q.getVertexFormatInfo(n);return{attributeName:t.attributeName,bufferName:t.bufferName,location:r.location,shaderType:r.type,primitiveType:i.primitiveType,shaderComponents:i.components,vertexFormat:n,bufferDataType:o.type,bufferComponents:o.components,normalized:o.normalized,integer:i.integer,stepMode:t.stepMode,byteOffset:t.byteOffset,byteStride:t.byteStride}}function w3(e,t){let r=e.attributes.find((i)=>i.name===t);if(!r)E.warn(`shader layout attribute "${t}" not present in shader`)();return r||null}var Cm=b(()=>{xe();Cn();vn();Xf()});var O=b(()=>{Sg();Tg();qg();Qg();Jg();gs();Nf();em();tm();zf();Df();nm();Uf();om();sm();am();cm();Gf();lm();fm();um();dm();hm();pm();Ls();Lm();ys();_s();Cn();vn();bs();xe();Am();Cm();Xf()});function pt(e="id"){Kf[e]=Kf[e]||1;let t=Kf[e]++;return`${e}-${t}`}var Kf;var xi=b(()=>{Kf={}});class ce{id;topology;vertexCount;indices;attributes;bufferLayout;userData={};constructor(e){let{attributes:t={},indices:r=null,vertexCount:i=null}=e;if(this.id=e.id||pt("geometry"),this.topology=e.topology,r)this.indices=ArrayBuffer.isView(r)?{value:r,size:1}:r;this.attributes={};for(let[n,o]of Object.entries(t)){let s=ArrayBuffer.isView(o)?{value:o}:o;if(!ArrayBuffer.isView(s.value))throw Error(`${this._print(n)}: must be typed array or object with value as typed array`);if((n==="POSITION"||n==="positions")&&!s.size)s.size=3;if(n==="indices"){if(this.indices)throw Error("Multiple indices detected");this.indices=s}else{let a=Br(n),c=Object.keys(this.attributes).find((l)=>Br(l)===a);if(c)delete this.attributes[c];this.attributes[n]=s}}if(this.indices&&this.indices.isIndexed!==void 0)this.indices=Object.assign({},this.indices),delete this.indices.isIndexed;this.vertexCount=i||this._calculateVertexCount(this.attributes,this.indices),this.bufferLayout=e.bufferLayout||E3(this.attributes)}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}_print(e){return`Geometry ${this.id} attribute ${e}`}_setAttributes(e,t){return this}_calculateVertexCount(e,t){if(t)return t.value.length;let r=1/0;for(let i of Object.values(e)){if(!i)continue;let{value:n,size:o,constant:s}=i;if(!s&&n&&o!==void 0&&o>=1)r=Math.min(r,n.length/o)}return r}}function Br(e){switch(e){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return e}}function E3(e){let t=[];for(let[r,i]of Object.entries(e)){if(!i)continue;let{value:n,size:o,normalized:s}=i;if(o===void 0)throw Error(`Attribute ${r} is missing a size`);t.push({name:Br(r),format:q.getVertexFormatFromAttribute(n,o,s)})}return t}var Is=b(()=>{O();xi()});function Im(e,t={}){let r=t.bufferName||"geometry";if(P3(e,r))return e;let i=t.minAttributeAlignment||4,n=S3(e,t.attributes),o=[],s=0,a=1/0;for(let[f,u]of n){if(!u)continue;if(u.constant)throw Error(`Attribute ${f} is constant`);let{value:d,size:h,normalized:p}=u;if(!ArrayBuffer.isView(d))throw Error(`Attribute ${f} is missing typed array data`);if(h===void 0)throw Error(`Attribute ${f} is missing a size`);let g=q.getVertexFormatFromAttribute(d,h,p),m=q.getVertexFormatInfo(g);s=Mm(s,i),o.push({sourceName:f,attributeName:Br(f),value:d,size:h,format:g,byteOffset:s,byteLength:m.byteLength}),s+=m.byteLength;let x=d.length/h;if(!Number.isInteger(x))throw Error(`Attribute ${f} length is not divisible by size`);a=Math.min(a,x)}if(o.length===0||!Number.isFinite(a))throw Error(`Geometry ${e.id} has no interleavable attributes`);let c=Mm(s,i),l=new ArrayBuffer(a*c);for(let f of o)T3(l,a,c,f);return new ce({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:{[r]:{value:new Uint8Array(l),size:c,byteStride:c}},bufferLayout:[{name:r,stepMode:"vertex",byteStride:c,attributes:o.map((f)=>({attribute:f.attributeName,format:f.format,byteOffset:f.byteOffset}))}]})}function P3(e,t){if(e.bufferLayout.length!==1)return!1;let r=e.bufferLayout[0];return r.name===t&&Boolean(r.attributes?.length)&&Boolean(e.attributes[t])}function S3(e,t){if(t)return t.map((r)=>[r,e.attributes[r]]);return Object.entries(e.attributes)}function T3(e,t,r,i){let n=i.value.constructor,o=n.BYTES_PER_ELEMENT;if(i.byteOffset%o!==0||r%o!==0)throw Error(`Attribute ${i.sourceName} is not aligned to its component type`);let s=new n(e),a=i.value,c=i.byteOffset/o,l=r/o;for(let f=0;f<t;f++){let u=f*i.size,d=f*l+c;for(let h=0;h<i.size;h++)s[d+h]=a[u+h]}}function Mm(e,t){return Math.ceil(e/t)*t}var Rm=b(()=>{O();Is()});function Qf(e,{precision:t=se.precision}={}){return e=A3(e),`${parseFloat(e.toPrecision(t))}`}function Bt(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ve(e,t,r){return M3(e,(i)=>Math.max(t,Math.min(r,i)))}function kr(e,t,r){if(Bt(e))return e.map((i,n)=>kr(i,t[n],r));return r*t+(1-r)*e}function gt(e,t,r){let i=se.EPSILON;if(r)se.EPSILON=r;try{if(e===t)return!0;if(Bt(e)&&Bt(t)){if(e.length!==t.length)return!1;for(let n=0;n<e.length;++n)if(!gt(e[n],t[n]))return!1;return!0}if(e&&e.equals)return e.equals(t);if(t&&t.equals)return t.equals(e);if(typeof e==="number"&&typeof t==="number")return Math.abs(e-t)<=se.EPSILON*Math.max(1,Math.abs(e),Math.abs(t));return!1}finally{se.EPSILON=i}}function A3(e){return Math.round(e/se.EPSILON)*se.EPSILON}function C3(e){return e.clone?e.clone():Array(e.length)}function M3(e,t,r){if(Bt(e)){let i=e;r=r||C3(i);for(let n=0;n<r.length&&n<i.length;++n){let o=typeof e==="number"?e:e[n];r[n]=t(o,n,r)}return r}return t(e)}var cG,lG,L3,se;var bi=b(()=>{cG=1/Math.PI*180,lG=0.005555555555555556*Math.PI,L3={EPSILON:0.000000000001,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...L3}};se=globalThis.mathgl.config});var Rn;var Jf=b(()=>{bi();Rn=class Rn extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let r=0;r<this.ELEMENTS;++r)this[r]=e[r+t];return this.check()}toArray(e=[],t=0){for(let r=0;r<this.ELEMENTS;++r)e[t+r]=this[r];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){if(e===this)return this;return Bt(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(se)}formatString(e){let t="";for(let r=0;r<this.ELEMENTS;++r)t+=(r>0?", ":"")+Qf(this[r],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!gt(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,r){if(r===void 0)return this.lerp(this,e,t);for(let i=0;i<this.ELEMENTS;++i){let n=e[i],o=typeof t==="number"?t:t[i];this[i]=n+r*(o-n)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e[r]),t[r]);return this.check()}add(...e){for(let t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]+=t[r];return this.check()}subtract(...e){for(let t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]-=t[r];return this.check()}scale(e){if(typeof e==="number")for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(se.debug&&!this.validate())throw Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=e;return this.check()}addScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,t){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e),t);return this.check()}get elements(){return this}}});function I3(e,t){if(e.length!==t)return!1;for(let r=0;r<e.length;++r)if(!Number.isFinite(e[r]))return!1;return!0}function de(e){if(!Number.isFinite(e))throw Error(`Invalid number ${JSON.stringify(e)}`);return e}function Rs(e,t,r=""){if(se.debug&&!I3(e,t))throw Error(`math.gl: ${r} some fields set to invalid numbers'`);return e}var On=b(()=>{bi()});function eu(e,t){if(!e)throw Error(`math.gl assertion ${t}`)}var tu;var Om=b(()=>{Jf();On();tu=class tu extends Rn{get x(){return this[0]}set x(e){this[0]=de(e)}get y(){return this[1]}set y(e){this[1]=de(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let r=0;r<this.ELEMENTS;++r){let i=this[r]-e[r];t+=i*i}return de(t)}dot(e){let t=0;for(let r=0;r<this.ELEMENTS;++r)t+=this[r]*e[r];return de(t)}normalize(){let e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(let t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]*=t[r];return this.check()}divide(...e){for(let t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]/=t[r];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return eu(e>=0&&e<this.ELEMENTS,"index is out of range"),de(this[e])}setComponent(e,t){return eu(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){return this.add(new this.constructor(e).multiplyScalar(t))}}});var et=0.000001,le,bG;var Dr=b(()=>{le=typeof Float32Array<"u"?Float32Array:Array,bG=Math.PI/180});function R3(){let e=new le(2);if(le!=Float32Array)e[0]=0,e[1]=0;return e}function Dm(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e}function O3(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e}function B3(e,t){return e[0]=-t[0],e[1]=-t[1],e}function Nm(e,t,r,i){let n=t[0],o=t[1];return e[0]=n+i*(r[0]-n),e[1]=o+i*(r[1]-o),e}function Fm(e,t,r){let i=t[0],n=t[1];return e[0]=r[0]*i+r[4]*n+r[12],e[1]=r[1]*i+r[5]*n+r[13],e}var k3,vG;var ru=b(()=>{Dr();k3=O3,vG=function(){let e=R3();return function(t,r,i,n,o,s){let a,c;if(!r)r=2;if(!i)i=0;if(n)c=Math.min(n*r+i,t.length);else c=t.length;for(a=i;a<c;a+=r)e[0]=t[a],e[1]=t[a+1],o(e,e,s),t[a]=e[0],t[a+1]=e[1];return t}}()});function zm(e,t,r){let i=t[0],n=t[1],o=r[3]*i+r[7]*n||1;return e[0]=(r[0]*i+r[4]*n)/o,e[1]=(r[1]*i+r[5]*n)/o,e}function Bs(e,t,r){let i=t[0],n=t[1],o=t[2],s=r[3]*i+r[7]*n+r[11]*o||1;return e[0]=(r[0]*i+r[4]*n+r[8]*o)/s,e[1]=(r[1]*i+r[5]*n+r[9]*o)/s,e[2]=(r[2]*i+r[6]*n+r[10]*o)/s,e}function Um(e,t,r){let i=t[0],n=t[1];return e[0]=r[0]*i+r[2]*n,e[1]=r[1]*i+r[3]*n,e[2]=t[2],e}function iu(){let e=new le(3);if(le!=Float32Array)e[0]=0,e[1]=0,e[2]=0;return e}function D3(e){let t=e[0],r=e[1],i=e[2];return Math.sqrt(t*t+r*r+i*i)}function nu(e,t,r){let i=new le(3);return i[0]=e,i[1]=t,i[2]=r,i}function N3(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e}function F3(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function Gm(e,t){let r=t[0],i=t[1],n=t[2],o=r*r+i*i+n*n;if(o>0)o=1/Math.sqrt(o);return e[0]=t[0]*o,e[1]=t[1]*o,e[2]=t[2]*o,e}function ou(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function wi(e,t,r){let i=t[0],n=t[1],o=t[2],s=r[0],a=r[1],c=r[2];return e[0]=n*c-o*a,e[1]=o*s-i*c,e[2]=i*a-n*s,e}function ks(e,t,r){let i=t[0],n=t[1],o=t[2],s=r[3]*i+r[7]*n+r[11]*o+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*o+r[12])/s,e[1]=(r[1]*i+r[5]*n+r[9]*o+r[13])/s,e[2]=(r[2]*i+r[6]*n+r[10]*o+r[14])/s,e}function $m(e,t,r){let i=t[0],n=t[1],o=t[2];return e[0]=i*r[0]+n*r[3]+o*r[6],e[1]=i*r[1]+n*r[4]+o*r[7],e[2]=i*r[2]+n*r[5]+o*r[8],e}function Vm(e,t,r){let i=r[0],n=r[1],o=r[2],s=r[3],a=t[0],c=t[1],l=t[2],f=n*l-o*c,u=o*a-i*l,d=i*c-n*a,h=n*d-o*u,p=o*f-i*d,g=i*u-n*f,m=s*2;return f*=m,u*=m,d*=m,h*=2,p*=2,g*=2,e[0]=a+f+h,e[1]=c+u+p,e[2]=l+d+g,e}function Wm(e,t,r,i){let n=[],o=[];return n[0]=t[0]-r[0],n[1]=t[1]-r[1],n[2]=t[2]-r[2],o[0]=n[0],o[1]=n[1]*Math.cos(i)-n[2]*Math.sin(i),o[2]=n[1]*Math.sin(i)+n[2]*Math.cos(i),e[0]=o[0]+r[0],e[1]=o[1]+r[1],e[2]=o[2]+r[2],e}function jm(e,t,r,i){let n=[],o=[];return n[0]=t[0]-r[0],n[1]=t[1]-r[1],n[2]=t[2]-r[2],o[0]=n[2]*Math.sin(i)+n[0]*Math.cos(i),o[1]=n[1],o[2]=n[2]*Math.cos(i)-n[0]*Math.sin(i),e[0]=o[0]+r[0],e[1]=o[1]+r[1],e[2]=o[2]+r[2],e}function Hm(e,t,r,i){let n=[],o=[];return n[0]=t[0]-r[0],n[1]=t[1]-r[1],n[2]=t[2]-r[2],o[0]=n[0]*Math.cos(i)-n[1]*Math.sin(i),o[1]=n[0]*Math.sin(i)+n[1]*Math.cos(i),o[2]=n[2],e[0]=o[0]+r[0],e[1]=o[1]+r[1],e[2]=o[2]+r[2],e}function Ym(e,t){let r=e[0],i=e[1],n=e[2],o=t[0],s=t[1],a=t[2],c=Math.sqrt((r*r+i*i+n*n)*(o*o+s*s+a*a)),l=c&&ou(e,t)/c;return Math.acos(Math.min(Math.max(l,-1),1))}var z3,qm,EG;var Bn=b(()=>{Dr();z3=N3,qm=D3,EG=function(){let e=iu();return function(t,r,i,n,o,s){let a,c;if(!r)r=3;if(!i)i=0;if(n)c=Math.min(n*r+i,t.length);else c=t.length;for(a=i;a<c;a+=r)e[0]=t[a],e[1]=t[a+1],e[2]=t[a+2],o(e,e,s),t[a]=e[0],t[a+1]=e[1],t[a+2]=e[2];return t}}()});var su,Ns,he;var Zm=b(()=>{Om();bi();On();Bn();su=[0,0,0];he=class he extends tu{static get ZERO(){if(!Ns)Ns=new he(0,0,0),Object.freeze(Ns);return Ns}constructor(e=0,t=0,r=0){super(-0,-0,-0);if(arguments.length===1&&Bt(e))this.copy(e);else{if(se.debug)de(e),de(t),de(r);this[0]=e,this[1]=t,this[2]=r}}set(e,t,r){return this[0]=e,this[1]=t,this[2]=r,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){if(se.debug)de(e.x),de(e.y),de(e.z);return this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=de(e)}angle(e){return Ym(this,e)}cross(e){return wi(this,this,e),this.check()}rotateX({radians:e,origin:t=su}){return Wm(this,this,t,e),this.check()}rotateY({radians:e,origin:t=su}){return jm(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=su}){return Hm(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return ks(this,this,e),this.check()}transformAsVector(e){return Bs(this,this,e),this.check()}transformByMatrix3(e){return $m(this,this,e),this.check()}transformByMatrix2(e){return Um(this,this,e),this.check()}transformByQuaternion(e){return Vm(this,this,e),this.check()}}});var au;var Xm=b(()=>{Jf();On();bi();au=class au extends Rn{toString(){let e="[";if(se.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let r=0;r<this.RANK;++r)e+=` ${this[r*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+="]",e}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,r){return this[t*this.RANK+e]=de(r),this}getColumn(e,t=Array(this.RANK).fill(-0)){let r=e*this.RANK;for(let i=0;i<this.RANK;++i)t[i]=this[r+i];return t}setColumn(e,t){let r=e*this.RANK;for(let i=0;i<this.RANK;++i)this[r+i]=t[i];return this}}});function Km(){let e=new le(9);if(le!=Float32Array)e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0;return e[0]=1,e[4]=1,e[8]=1,e}var cu=b(()=>{Dr()});function U3(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Jm(e,t){if(e===t){let r=t[1],i=t[2],n=t[3],o=t[6],s=t[7],a=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=r,e[6]=t[9],e[7]=t[13],e[8]=i,e[9]=o,e[11]=t[14],e[12]=n,e[13]=s,e[14]=a}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}function Fs(e,t){let r=t[0],i=t[1],n=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],d=t[10],h=t[11],p=t[12],g=t[13],m=t[14],x=t[15],y=r*a-i*s,_=r*c-n*s,v=r*l-o*s,w=i*c-n*a,P=i*l-o*a,L=n*l-o*c,S=f*g-u*p,C=f*m-d*p,R=f*x-h*p,N=u*m-d*g,M=u*x-h*g,U=d*x-h*m,F=y*U-_*M+v*N+w*R-P*C+L*S;if(!F)return null;return F=1/F,e[0]=(a*U-c*M+l*N)*F,e[1]=(n*M-i*U-o*N)*F,e[2]=(g*L-m*P+x*w)*F,e[3]=(d*P-u*L-h*w)*F,e[4]=(c*R-s*U-l*C)*F,e[5]=(r*U-n*R+o*C)*F,e[6]=(m*v-p*L-x*_)*F,e[7]=(f*L-d*v+h*_)*F,e[8]=(s*M-a*R+l*S)*F,e[9]=(i*R-r*M-o*S)*F,e[10]=(p*P-g*v+x*y)*F,e[11]=(u*v-f*P-h*y)*F,e[12]=(a*C-s*N-c*S)*F,e[13]=(r*N-i*C+n*S)*F,e[14]=(g*_-p*w-m*y)*F,e[15]=(f*w-u*_+d*y)*F,e}function e_(e){let t=e[0],r=e[1],i=e[2],n=e[3],o=e[4],s=e[5],a=e[6],c=e[7],l=e[8],f=e[9],u=e[10],d=e[11],h=e[12],p=e[13],g=e[14],m=e[15],x=t*s-r*o,y=t*a-i*o,_=r*a-i*s,v=l*p-f*h,w=l*g-u*h,P=f*g-u*p,L=t*P-r*w+i*v,S=o*P-s*w+a*v,C=l*_-f*y+u*x,R=h*_-p*y+g*x;return c*L-n*S+m*C-d*R}function tr(e,t,r){let i=t[0],n=t[1],o=t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],m=t[13],x=t[14],y=t[15],_=r[0],v=r[1],w=r[2],P=r[3];return e[0]=_*i+v*a+w*u+P*g,e[1]=_*n+v*c+w*d+P*m,e[2]=_*o+v*l+w*h+P*x,e[3]=_*s+v*f+w*p+P*y,_=r[4],v=r[5],w=r[6],P=r[7],e[4]=_*i+v*a+w*u+P*g,e[5]=_*n+v*c+w*d+P*m,e[6]=_*o+v*l+w*h+P*x,e[7]=_*s+v*f+w*p+P*y,_=r[8],v=r[9],w=r[10],P=r[11],e[8]=_*i+v*a+w*u+P*g,e[9]=_*n+v*c+w*d+P*m,e[10]=_*o+v*l+w*h+P*x,e[11]=_*s+v*f+w*p+P*y,_=r[12],v=r[13],w=r[14],P=r[15],e[12]=_*i+v*a+w*u+P*g,e[13]=_*n+v*c+w*d+P*m,e[14]=_*o+v*l+w*h+P*x,e[15]=_*s+v*f+w*p+P*y,e}function kn(e,t,r){let i=r[0],n=r[1],o=r[2],s,a,c,l,f,u,d,h,p,g,m,x;if(t===e)e[12]=t[0]*i+t[4]*n+t[8]*o+t[12],e[13]=t[1]*i+t[5]*n+t[9]*o+t[13],e[14]=t[2]*i+t[6]*n+t[10]*o+t[14],e[15]=t[3]*i+t[7]*n+t[11]*o+t[15];else s=t[0],a=t[1],c=t[2],l=t[3],f=t[4],u=t[5],d=t[6],h=t[7],p=t[8],g=t[9],m=t[10],x=t[11],e[0]=s,e[1]=a,e[2]=c,e[3]=l,e[4]=f,e[5]=u,e[6]=d,e[7]=h,e[8]=p,e[9]=g,e[10]=m,e[11]=x,e[12]=s*i+f*n+p*o+t[12],e[13]=a*i+u*n+g*o+t[13],e[14]=c*i+d*n+m*o+t[14],e[15]=l*i+h*n+x*o+t[15];return e}function zs(e,t,r){let i=r[0],n=r[1],o=r[2];return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*o,e[9]=t[9]*o,e[10]=t[10]*o,e[11]=t[11]*o,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function t_(e,t,r,i){let n=i[0],o=i[1],s=i[2],a=Math.sqrt(n*n+o*o+s*s),c,l,f,u,d,h,p,g,m,x,y,_,v,w,P,L,S,C,R,N,M,U,F,W;if(a<et)return null;if(a=1/a,n*=a,o*=a,s*=a,l=Math.sin(r),c=Math.cos(r),f=1-c,u=t[0],d=t[1],h=t[2],p=t[3],g=t[4],m=t[5],x=t[6],y=t[7],_=t[8],v=t[9],w=t[10],P=t[11],L=n*n*f+c,S=o*n*f+s*l,C=s*n*f-o*l,R=n*o*f-s*l,N=o*o*f+c,M=s*o*f+n*l,U=n*s*f+o*l,F=o*s*f-n*l,W=s*s*f+c,e[0]=u*L+g*S+_*C,e[1]=d*L+m*S+v*C,e[2]=h*L+x*S+w*C,e[3]=p*L+y*S+P*C,e[4]=u*R+g*N+_*M,e[5]=d*R+m*N+v*M,e[6]=h*R+x*N+w*M,e[7]=p*R+y*N+P*M,e[8]=u*U+g*F+_*W,e[9]=d*U+m*F+v*W,e[10]=h*U+x*F+w*W,e[11]=p*U+y*F+P*W,t!==e)e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15];return e}function lu(e,t,r){let i=Math.sin(r),n=Math.cos(r),o=t[4],s=t[5],a=t[6],c=t[7],l=t[8],f=t[9],u=t[10],d=t[11];if(t!==e)e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15];return e[4]=o*n+l*i,e[5]=s*n+f*i,e[6]=a*n+u*i,e[7]=c*n+d*i,e[8]=l*n-o*i,e[9]=f*n-s*i,e[10]=u*n-a*i,e[11]=d*n-c*i,e}function r_(e,t,r){let i=Math.sin(r),n=Math.cos(r),o=t[0],s=t[1],a=t[2],c=t[3],l=t[8],f=t[9],u=t[10],d=t[11];if(t!==e)e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15];return e[0]=o*n-l*i,e[1]=s*n-f*i,e[2]=a*n-u*i,e[3]=c*n-d*i,e[8]=o*i+l*n,e[9]=s*i+f*n,e[10]=a*i+u*n,e[11]=c*i+d*n,e}function fu(e,t,r){let i=Math.sin(r),n=Math.cos(r),o=t[0],s=t[1],a=t[2],c=t[3],l=t[4],f=t[5],u=t[6],d=t[7];if(t!==e)e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15];return e[0]=o*n+l*i,e[1]=s*n+f*i,e[2]=a*n+u*i,e[3]=c*n+d*i,e[4]=l*n-o*i,e[5]=f*n-s*i,e[6]=u*n-a*i,e[7]=d*n-c*i,e}function i_(e,t){let r=t[0],i=t[1],n=t[2],o=t[3],s=r+r,a=i+i,c=n+n,l=r*s,f=i*s,u=i*a,d=n*s,h=n*a,p=n*c,g=o*s,m=o*a,x=o*c;return e[0]=1-u-p,e[1]=f+x,e[2]=d-m,e[3]=0,e[4]=f-x,e[5]=1-l-p,e[6]=h+g,e[7]=0,e[8]=d+m,e[9]=h-g,e[10]=1-l-u,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function n_(e,t,r,i,n,o,s){let a=1/(r-t),c=1/(n-i),l=1/(o-s);return e[0]=o*2*a,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=o*2*c,e[6]=0,e[7]=0,e[8]=(r+t)*a,e[9]=(n+i)*c,e[10]=(s+o)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=s*o*2*l,e[15]=0,e}function G3(e,t,r,i,n){let o=1/Math.tan(t/2);if(e[0]=o/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=o,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,n!=null&&n!==1/0){let s=1/(i-n);e[10]=(n+i)*s,e[14]=2*n*i*s}else e[10]=-1,e[14]=-2*i;return e}function $3(e,t,r,i,n,o,s){let a=1/(t-r),c=1/(i-n),l=1/(o-s);return e[0]=-2*a,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+r)*a,e[13]=(n+i)*c,e[14]=(s+o)*l,e[15]=1,e}function a_(e,t,r,i){let n,o,s,a,c,l,f,u,d,h,p=t[0],g=t[1],m=t[2],x=i[0],y=i[1],_=i[2],v=r[0],w=r[1],P=r[2];if(Math.abs(p-v)<et&&Math.abs(g-w)<et&&Math.abs(m-P)<et)return U3(e);if(u=p-v,d=g-w,h=m-P,n=1/Math.sqrt(u*u+d*d+h*h),u*=n,d*=n,h*=n,o=y*h-_*d,s=_*u-x*h,a=x*d-y*u,n=Math.sqrt(o*o+s*s+a*a),!n)o=0,s=0,a=0;else n=1/n,o*=n,s*=n,a*=n;if(c=d*a-h*s,l=h*o-u*a,f=u*s-d*o,n=Math.sqrt(c*c+l*l+f*f),!n)c=0,l=0,f=0;else n=1/n,c*=n,l*=n,f*=n;return e[0]=o,e[1]=c,e[2]=u,e[3]=0,e[4]=s,e[5]=l,e[6]=d,e[7]=0,e[8]=a,e[9]=f,e[10]=h,e[11]=0,e[12]=-(o*p+s*g+a*m),e[13]=-(c*p+l*g+f*m),e[14]=-(u*p+d*g+h*m),e[15]=1,e}var o_,s_;var uu=b(()=>{Dr();o_=G3;s_=$3});function V3(){let e=new le(4);if(le!=Float32Array)e[0]=0,e[1]=0,e[2]=0,e[3]=0;return e}function c_(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e}function l_(e,t){let r=t[0],i=t[1],n=t[2],o=t[3],s=r*r+i*i+n*n+o*o;if(s>0)s=1/Math.sqrt(s);return e[0]=r*s,e[1]=i*s,e[2]=n*s,e[3]=o*s,e}function Ei(e,t,r){let i=t[0],n=t[1],o=t[2],s=t[3];return e[0]=r[0]*i+r[4]*n+r[8]*o+r[12]*s,e[1]=r[1]*i+r[5]*n+r[9]*o+r[13]*s,e[2]=r[2]*i+r[6]*n+r[10]*o+r[14]*s,e[3]=r[3]*i+r[7]*n+r[11]*o+r[15]*s,e}var BG;var Gs=b(()=>{Dr();BG=function(){let e=V3();return function(t,r,i,n,o,s){let a,c;if(!r)r=4;if(!i)i=0;if(n)c=Math.min(n*r+i,t.length);else c=t.length;for(a=i;a<c;a+=r)e[0]=t[a],e[1]=t[a+1],e[2]=t[a+2],e[3]=t[a+3],o(e,e,s),t[a]=e[0],t[a+1]=e[1],t[a+2]=e[2],t[a+3]=e[3];return t}}()});function Y3(){if(!$s)$s=new pe([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze($s);return $s}function q3(){if(!Vs)Vs=new pe,Object.freeze(Vs);return Vs}function f_(e){if(e>Math.PI*2)throw Error("expected radians")}function Z3(e,t,r,i,n,o){let s=2*o/(r-t),a=2*o/(n-i),c=(r+t)/(r-t),l=(n+i)/(n-i),f=-1,u=-1,d=-2*o;return e[0]=s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=c,e[9]=l,e[10]=-1,e[11]=-1,e[12]=0,e[13]=0,e[14]=d,e[15]=0,e}var pu,W3,j3=1,du=0.1,hu=500,H3,pe,$s,Vs;var u_=b(()=>{Xm();On();uu();ru();Bn();Gs();(function(e){e[e.COL0ROW0=0]="COL0ROW0",e[e.COL0ROW1=1]="COL0ROW1",e[e.COL0ROW2=2]="COL0ROW2",e[e.COL0ROW3=3]="COL0ROW3",e[e.COL1ROW0=4]="COL1ROW0",e[e.COL1ROW1=5]="COL1ROW1",e[e.COL1ROW2=6]="COL1ROW2",e[e.COL1ROW3=7]="COL1ROW3",e[e.COL2ROW0=8]="COL2ROW0",e[e.COL2ROW1=9]="COL2ROW1",e[e.COL2ROW2=10]="COL2ROW2",e[e.COL2ROW3=11]="COL2ROW3",e[e.COL3ROW0=12]="COL3ROW0",e[e.COL3ROW1=13]="COL3ROW1",e[e.COL3ROW2=14]="COL3ROW2",e[e.COL3ROW3=15]="COL3ROW3"})(pu||(pu={}));W3=45*Math.PI/180,H3=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);pe=class pe extends au{static get IDENTITY(){return q3()}static get ZERO(){return Y3()}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return pu}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0);if(arguments.length===1&&Array.isArray(e))this.copy(e);else this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,r,i,n,o,s,a,c,l,f,u,d,h,p,g){return this[0]=e,this[1]=t,this[2]=r,this[3]=i,this[4]=n,this[5]=o,this[6]=s,this[7]=a,this[8]=c,this[9]=l,this[10]=f,this[11]=u,this[12]=d,this[13]=h,this[14]=p,this[15]=g,this.check()}setRowMajor(e,t,r,i,n,o,s,a,c,l,f,u,d,h,p,g){return this[0]=e,this[1]=n,this[2]=c,this[3]=d,this[4]=t,this[5]=o,this[6]=l,this[7]=h,this[8]=r,this[9]=s,this[10]=f,this[11]=p,this[12]=i,this[13]=a,this[14]=u,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(H3)}fromObject(e){return this.check()}fromQuaternion(e){return i_(this,e),this.check()}frustum(e){let{left:t,right:r,bottom:i,top:n,near:o=du,far:s=hu}=e;if(s===1/0)Z3(this,t,r,i,n,o);else n_(this,t,r,i,n,o,s);return this.check()}lookAt(e){let{eye:t,center:r=[0,0,0],up:i=[0,1,0]}=e;return a_(this,t,r,i),this.check()}ortho(e){let{left:t,right:r,bottom:i,top:n,near:o=du,far:s=hu}=e;return s_(this,t,r,i,n,o,s),this.check()}orthographic(e){let{fovy:t=W3,aspect:r=j3,focalDistance:i=1,near:n=du,far:o=hu}=e;f_(t);let s=t/2,a=i*Math.tan(s),c=a*r;return this.ortho({left:-c,right:c,bottom:-a,top:a,near:n,far:o})}perspective(e){let{fovy:t=45*Math.PI/180,aspect:r=1,near:i=0.1,far:n=500}=e;return f_(t),o_(this,t,r,i,n),this.check()}determinant(){return e_(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];let r=this.getScale(t),i=1/r[0],n=1/r[1],o=1/r[2];return e[0]=this[0]*i,e[1]=this[1]*n,e[2]=this[2]*o,e[3]=0,e[4]=this[4]*i,e[5]=this[5]*n,e[6]=this[6]*o,e[7]=0,e[8]=this[8]*i,e[9]=this[9]*n,e[10]=this[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}getRotationMatrix3(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];let r=this.getScale(t),i=1/r[0],n=1/r[1],o=1/r[2];return e[0]=this[0]*i,e[1]=this[1]*n,e[2]=this[2]*o,e[3]=this[4]*i,e[4]=this[5]*n,e[5]=this[6]*o,e[6]=this[8]*i,e[7]=this[9]*n,e[8]=this[10]*o,e}transpose(){return Jm(this,this),this.check()}invert(){return Fs(this,this),this.check()}multiplyLeft(e){return tr(this,e,this),this.check()}multiplyRight(e){return tr(this,this,e),this.check()}rotateX(e){return lu(this,this,e),this.check()}rotateY(e){return r_(this,this,e),this.check()}rotateZ(e){return fu(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return t_(this,this,e,t),this.check()}scale(e){return zs(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return kn(this,this,e),this.check()}transform(e,t){if(e.length===4)return t=Ei(t||[-0,-0,-0,-0],e,this),Rs(t,4),t;return this.transformAsPoint(e,t)}transformAsPoint(e,t){let{length:r}=e,i;switch(r){case 2:i=Fm(t||[-0,-0],e,this);break;case 3:i=ks(t||[-0,-0,-0],e,this);break;default:throw Error("Illegal vector")}return Rs(i,e.length),i}transformAsVector(e,t){let r;switch(e.length){case 2:r=zm(t||[-0,-0],e,this);break;case 3:r=Bs(t||[-0,-0,-0],e,this);break;default:throw Error("Illegal vector")}return Rs(r,e.length),r}transformPoint(e,t){return this.transformAsPoint(e,t)}transformVector(e,t){return this.transformAsPoint(e,t)}transformDirection(e,t){return this.transformAsVector(e,t)}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,r){return this.identity().translate([e,t,r])}}});function d_(){let e=new le(4);if(le!=Float32Array)e[0]=0,e[1]=0,e[2]=0;return e[3]=1,e}function X3(e,t,r){r=r*0.5;let i=Math.sin(r);return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=Math.cos(r),e}function gu(e,t,r,i){let n=t[0],o=t[1],s=t[2],a=t[3],c=r[0],l=r[1],f=r[2],u=r[3],d,h,p,g,m;if(d=n*c+o*l+s*f+a*u,d<0)d=-d,c=-c,l=-l,f=-f,u=-u;if(1-d>et)h=Math.acos(d),m=Math.sin(h),p=Math.sin((1-i)*h)/m,g=Math.sin(i*h)/m;else p=1-i,g=i;return e[0]=p*n+g*c,e[1]=p*o+g*l,e[2]=p*s+g*f,e[3]=p*a+g*u,e}function K3(e,t){let r=t[0]+t[4]+t[8],i;if(r>0)i=Math.sqrt(r+1),e[3]=0.5*i,i=0.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;if(t[4]>t[0])n=1;if(t[8]>t[n*3+n])n=2;let o=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[n*3+n]-t[o*3+o]-t[s*3+s]+1),e[n]=0.5*i,i=0.5/i,e[3]=(t[o*3+s]-t[s*3+o])*i,e[o]=(t[o*3+n]+t[n*3+o])*i,e[s]=(t[s*3+n]+t[n*3+s])*i}return e}var h_,JG,e$,t$;var p_=b(()=>{Dr();cu();Bn();Gs();h_=l_,JG=function(){let e=iu(),t=nu(1,0,0),r=nu(0,1,0);return function(i,n,o){let s=ou(n,o);if(s<-0.999999){if(wi(e,t,n),qm(e)<0.000001)wi(e,r,n);return Gm(e,e),X3(i,e,Math.PI),i}else if(s>0.999999)return i[0]=0,i[1]=0,i[2]=0,i[3]=1,i;return wi(e,n,o),i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=1+s,h_(i,i)}}(),e$=function(){let e=d_(),t=d_();return function(r,i,n,o,s,a){return gu(e,i,s,a),gu(t,n,o,a),gu(r,e,t,2*a*(1-a)),r}}(),t$=function(){let e=Km();return function(t,r,i,n){return e[0]=i[0],e[3]=i[1],e[6]=i[2],e[1]=n[0],e[4]=n[1],e[7]=n[2],e[2]=-r[0],e[5]=-r[1],e[8]=-r[2],h_(t,K3(t,e))}}()});var r$,i$,n$,o$;var g_=b(()=>{r$=Math.PI/2,i$=Math.PI/4,n$=Math.PI/6,o$=Math.PI*2});var ge=b(()=>{Zm();u_();g_();bi();cu();uu();p_();ru();Bn();Gs()});class Pi{time=0;channels=new Map;animations=new Map;playing=!1;lastEngineTime=-1;constructor(){}addChannel(e){let{delay:t=0,duration:r=Number.POSITIVE_INFINITY,rate:i=1,repeat:n=1}=e,o=eT++,s={time:0,delay:t,duration:r,rate:i,repeat:n};return this._setChannelTime(s,this.time),this.channels.set(o,s),o}removeChannel(e){this.channels.delete(e);for(let[t,r]of this.animations)if(r.channel===e)this.detachAnimation(t)}isFinished(e){let t=this.channels.get(e);if(t===void 0)return!1;return this.time>=t.delay+t.duration*t.repeat}getTime(e){if(e===void 0)return this.time;let t=this.channels.get(e);if(t===void 0)return-1;return t.time}setTime(e){this.time=Math.max(0,e);let t=this.channels.values();for(let i of t)this._setChannelTime(i,this.time);let r=this.animations.values();for(let i of r){let{animation:n,channel:o}=i;n.setTime(this.getTime(o))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){let r=tT++;return this.animations.set(r,{animation:e,channel:t}),e.setTime(this.getTime(t)),r}detachAnimation(e){this.animations.delete(e)}update(e){if(this.playing){if(this.lastEngineTime===-1)this.lastEngineTime=e;this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e}}_setChannelTime(e,t){let r=t-e.delay,i=e.duration*e.repeat;if(r>=i)e.time=e.duration*e.rate;else e.time=Math.max(0,r)%e.duration,e.time*=e.rate}}var eT=1,tT=1;function m_(e){let t=typeof window<"u"?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null;if(t)return t.call(window,e);return setTimeout(()=>e(typeof performance<"u"?performance.now():Date.now()),16.666666666666668)}function __(e){let t=typeof window<"u"?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null;if(t){t.call(window,e);return}clearTimeout(e)}var rT=0,iT="Animation Loop",y_,Si;var x_=b(()=>{O();xn();y_={requestAnimationFrame:(e)=>m_(e),cancelAnimationFrame:(e)=>__(e)};Si=class Si{static defaultAnimationLoopProps={device:null,onAddHTML:()=>"",onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:(e)=>{console.error(e)},stats:void 0,autoResizeViewport:!1,animationFrameProvider:y_};device=null;canvas=null;props;animationProps=null;timeline=null;stats;sharedStats;cpuTime;gpuTime;frameRate;display;_needsRedraw="initialized";_initialized=!1;_running=!1;_animationFrameId=null;_nextFramePromise=null;_resolveNextFrame=null;_cpuStartTime=0;_error=null;_lastFrameTime=0;constructor(e){if(this.props={...Si.defaultAnimationLoopProps,...e},e=this.props,!e.device)throw Error("No device provided");this.stats=e.stats||new Je({id:`animation-loop-${rT++}`}),this.sharedStats=di.stats.get(iT),this.frameRate=this.stats.get("Frame Rate"),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get("CPU Time"),this.gpuTime=this.stats.get("GPU Time"),this.setProps({autoResizeViewport:e.autoResizeViewport,animationFrameProvider:e.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){this.stop(),this._setDisplay(null),this.device?._disableDebugGPUTime()}delete(){this.destroy()}reportError(e){if(this._error=e,this.props.onError(e),this.props.onError===Si.defaultAnimationLoopProps.onError&&typeof window<"u"&&typeof ErrorEvent<"u")window.dispatchEvent(new ErrorEvent("error",{error:e,message:e.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){let e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if("autoResizeViewport"in e)this.props.autoResizeViewport=e.autoResizeViewport||!1;if("animationFrameProvider"in e){let t=e.animationFrameProvider||y_;if(t!==this.props.animationFrameProvider){let r=this._animationFrameId!==null;if(r)this._cancelAnimationFrame();if(this.props.animationFrameProvider=t,r)this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{let e;if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}if(!this._running)return null;if(e!==!1)this._cancelAnimationFrame(),this._requestAnimationFrame();return this}catch(e){let t=e instanceof Error?e:Error("Unknown error");throw this.props.onError(t),t}}stop(){if(this._running){let e=this.animationProps;if(this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e)this.props.onFinalize(e)}return this}redraw(e,t=null){if(this.device?.isLost||this._error)return this;if(this._beginFrameTimers(e),this._setupFrame(),this.animationProps)this.animationProps.animationFrame=t;if(this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame)this._resolveNextFrame(this),this._nextFramePromise=null,this._resolveNextFrame=null;return this._endFrameTimers(),this}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){if(this.setNeedsRedraw("waitForRender"),!this._nextFramePromise)this._nextFramePromise=new Promise((e)=>{this._resolveNextFrame=e});return this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw("toDataURL"),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw Error("OffscreenCanvas")}_initialize(){this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),this.device?._enableDebugGPUTime()}_setDisplay(e){if(this.display)this.display.destroy(),this.display.animationLoop=null;if(e)e.animationLoop=this;this.display=e}_requestAnimationFrame(){if(!this._running)return;this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this))}_cancelAnimationFrame(){if(this._animationFrameId===null)return;this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null}_animationFrame(e,t){if(!this._running)return;try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(r){let i=r instanceof Error?r:Error(String(r));this.reportError(i),this.stop()}}_renderFrame(e){if(this.display){this.display._renderFrame(e);return}let t=this.props.onRender(this._getAnimationProps());if(this.device&&t!==!1)this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){let e=this.device?.getDefaultCanvasContext();if(!this.device||!e)throw Error("loop");let t=e?.canvas,r=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:r,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null}}_getAnimationProps(){if(!this.animationProps)throw Error("animationProps");return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;let{width:e,height:t,aspect:r}=this._getSizeAndAspect();if(e!==this.animationProps.width||t!==this.animationProps.height)this.setNeedsRedraw("drawing buffer resized");if(r!==this.animationProps.aspect)this.setNeedsRedraw("drawing buffer aspect changed");if(this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=r,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline)this.timeline.update(this.animationProps.engineTime);this.animationProps.tick=Math.floor(this.animationProps.time/1000*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw Error("No device provided");this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){let e=document.createElement("div");document.body.appendChild(e),e.style.position="relative";let t=document.createElement("div");if(t.style.position="absolute",t.style.left="10px",t.style.bottom="10px",t.style.width="300px",t.style.background="white",this.canvas instanceof HTMLCanvasElement)e.appendChild(this.canvas);e.appendChild(t);let r=this.props.onAddHTML(t);if(r)t.innerHTML=r}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};let[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize(),r=e>0&&t>0?e/t:1;return{width:e,height:t,aspect:r}}_resizeViewport(){if(this.props.autoResizeViewport&&this.device.gl)this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){let t=e??(typeof performance<"u"?performance.now():Date.now());if(this._lastFrameTime){let r=t-this._lastFrameTime;if(r>0)this.frameRate.addTime(r)}if(this._lastFrameTime=t,this.device?._isDebugGPUTimeEnabled())this._consumeEncodedGpuTime();this.cpuTime.timeStart()}_endFrameTimers(){if(this.device?._isDebugGPUTimeEnabled())this._consumeEncodedGpuTime();this.cpuTime.timeEnd(),this._updateSharedStats()}_consumeEncodedGpuTime(){if(!this.device)return;let e=this.device.commandEncoder._gpuTimeMs;if(e!==void 0)this.gpuTime.addTime(e),this.device.commandEncoder._gpuTimeMs=void 0}_updateSharedStats(){if(this.stats===this.sharedStats)return;for(let e of Object.keys(this.sharedStats.stats))if(!this.stats.stats[e])delete this.sharedStats.stats[e];this.stats.forEach((e)=>{let t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}_startEventHandling(){if(this.canvas)this.canvas.addEventListener("mousemove",this._onMousemove.bind(this)),this.canvas.addEventListener("mouseleave",this._onMouseleave.bind(this))}_onMousemove(e){if(e instanceof MouseEvent)this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY]}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}}});function kt(e,t){if(!e){let r=Error(t||"shadertools: assertion failed.");throw Error.captureStackTrace?.(r,kt),r}}function v_(e){let t={};for(let[r,i]of Object.entries(e))t[r]=nT(i);return t}function nT(e){let t=b_(e);if(t!=="object")return{value:e,...mu[t],type:t};if(typeof e==="object"){if(!e)return{type:"object",value:null};if(e.type!==void 0)return{...e,...mu[e.type],type:e.type};if(e.value===void 0)return{type:"object",value:e};return t=b_(e.value),{...e,...mu[t],type:t}}throw Error("props")}function b_(e){if(Array.isArray(e)||ArrayBuffer.isView(e))return"array";return typeof e}var mu;var w_=b(()=>{mu={number:{type:"number",validate(e,t){return Number.isFinite(e)&&typeof t==="object"&&(t.max===void 0||e<=t.max)&&(t.min===void 0||e>=t.min)}},array:{type:"array",validate(e,t){return Array.isArray(e)||ArrayBuffer.isView(e)}}}});var E_=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,P_=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`;function L_(e){let t={vertex:{},fragment:{}};for(let r in e){let i=e[r],n=sT(r);if(typeof i==="string")i={order:0,injection:i};t[n][r]=i}return t}function sT(e){let t=e.slice(0,2);switch(t){case"vs":return"vertex";case"fs":return"fragment";default:throw Error(t)}}function Fn(e,t,r,i=!1,n="glsl",o={}){let s=t==="vertex";for(let a in r){let c=r[a];c.sort((f,u)=>f.order-u.order),_u.length=c.length;for(let f=0,u=c.length;f<u;++f)_u[f]=c[f].injection;let l=`${_u.join(`
`)}
`;switch(a){case"vs:#decl":if(n==="wgsl"||s)e=e.replace(Nn,l);break;case"vs:#main-start":if(n==="wgsl"||s)e=n==="wgsl"?Ws(e,"vertex",l,"start",o.vertex):e.replace(S_,(f)=>f+l);break;case"vs:#main-end":if(n==="wgsl"||s)e=n==="wgsl"?Ws(e,"vertex",l,"end",o.vertex):e.replace(T_,(f)=>l+f);break;case"fs:#decl":if(n==="wgsl"||!s)e=e.replace(Nn,l);break;case"fs:#main-start":if(n==="wgsl"||!s)e=n==="wgsl"?Ws(e,"fragment",l,"start",o.fragment):e.replace(S_,(f)=>f+l);break;case"fs:#main-end":if(n==="wgsl"||!s)e=n==="wgsl"?Ws(e,"fragment",l,"end",o.fragment):e.replace(T_,(f)=>l+f);break;default:e=e.replace(a,(f)=>f+l)}}if(e=e.replace(Nn,""),i)e=e.replace(/\}\s*$/,(a)=>a+oT[t]);return e}function Ws(e,t,r,i,n){let o=aT(e,t,n);if(!o)return e;if(i==="start"){let s=o.openBraceIndex+1;return`${e.slice(0,s)}
${r}${e.slice(s)}`}return`${e.slice(0,o.closeBraceIndex)}${r}${e.slice(o.closeBraceIndex)}`}function aT(e,t,r){let i=t==="vertex"?"@vertex":"@fragment",n=e.indexOf(i);if(n<0)return null;let o=r?e.search(new RegExp(`\\bfn\\s+${cT(r)}\\s*\\(`)):e.indexOf("fn",n);if(o<0)return null;let s=e.indexOf("{",o);if(s<0)return null;let a=0;for(let c=s;c<e.length;c++){let l=e[c];if(l==="{")a++;else if(l==="}"){if(a--,a===0)return{openBraceIndex:s,closeBraceIndex:c}}}return null}function cT(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var oT,S_,T_,_u,Nn="__LUMA_INJECT_DECLARATIONS__";var yu=b(()=>{oT={vertex:E_,fragment:P_},S_=/void\s+main\s*\([^)]*\)\s*\{\n?/,T_=/}\n?[^{}]*$/,_u=[]});function Ti(e){e.map((t)=>lT(t))}function lT(e){if(e.instance)return;Ti(e.dependencies||[]);let{propTypes:t={},deprecations:r=[],inject:i={}}=e,n={normalizedInjections:L_(i),parsedDeprecations:fT(r)};if(t)n.propValidators=v_(t);e.instance=n;let o={};if(t)o=Object.entries(t).reduce((s,[a,c])=>{let l=c?.value;if(l)s[a]=l;return s},{});e.defaultUniforms={...e.defaultUniforms,...o}}function xu(e,t,r){e.deprecations?.forEach((i)=>{if(i.regex?.test(t))if(i.deprecated)r.deprecated(i.old,i.new)();else r.removed(i.old,i.new)()})}function fT(e){return e.forEach((t)=>{switch(t.type){case"function":t.regex=new RegExp(`\\b${t.old}\\(`);break;default:t.regex=new RegExp(`${t.type} ${t.old};`)}}),e}var js=b(()=>{w_();yu()});function Nr(e){Ti(e);let t={},r={};A_({modules:e,level:0,moduleMap:t,moduleDepth:r});let i=Object.keys(r).sort((n,o)=>r[o]-r[n]).map((n)=>t[n]);return Ti(i),i}function A_(e){let{modules:t,level:r,moduleMap:i,moduleDepth:n}=e;if(r>=5)throw Error("Possible loop in shader dependency graph");for(let o of t)if(i[o.name]=o,n[o.name]===void 0||n[o.name]<r)n[o.name]=r;for(let o of t)if(o.dependencies)A_({modules:o.dependencies,level:r+1,moduleMap:i,moduleDepth:n})}var bu=b(()=>{js()});function zn(e=[],t){let r=[],i={},n={},o={},s={};for(let a of e)C_({modules:r,defines:i,injections:n,vertexInputs:o,varyings:s},a),C_({modules:r,defines:i,injections:n,vertexInputs:o,varyings:s},a[t]);for(let a of Object.keys(s))if(o[a])throw Error(`ShaderPlugin name "${a}" cannot be both a vertex input and a varying`);return{modules:r,defines:i,injections:n,vertexInputs:o,varyings:s}}function Un(e=[],t=[]){let r=[...e],i=new Set(r.map((n)=>n.name));for(let n of t)if(!i.has(n.name))r.push(n),i.add(n.name);return r}function C_(e,t){if(!t)return;if(t.modules?.length)e.modules.push(...t.modules);if(t.defines)Object.assign(e.defines,t.defines);for(let[r,i]of Object.entries(t.vertexInputs||{})){M_(r,"vertex input");let n=e.vertexInputs[r];if(n&&n!==i)throw Error(`ShaderPlugin vertex input "${r}" has conflicting types "${n}" and "${i}"`);e.vertexInputs[r]=i}for(let[r,i]of Object.entries(t.varyings||{})){M_(r,"varying");let n=dT(r,i),o=e.varyings[r];if(o&&(o.type!==n.type||o.interpolation!==n.interpolation))throw Error(`ShaderPlugin varying "${r}" has conflicting declarations "${o.type}/${o.interpolation}" and "${n.type}/${n.interpolation}"`);e.varyings[r]=n}for(let r of t.injections||[]){if(hT(r.target),!e.injections[r.target])e.injections[r.target]=[];e.injections[r.target].push({injection:r.injection,order:r.order??0})}}function M_(e,t){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e)||e.startsWith("_luma_"))throw Error(`ShaderPlugin ${t} "${e}" must be a valid non-reserved identifier`)}function dT(e,t){let{primitiveType:r}=Ne.getAttributeShaderTypeInfo(t.type),i=r==="i32"||r==="u32",n=t.interpolation||(i?"flat":"smooth");if(i&&n==="smooth")throw Error(`ShaderPlugin integer varying "${e}" must use flat interpolation`);return{type:t.type,interpolation:n}}function hT(e){if(!uT.test(e))throw Error(`ShaderPlugin injection target "${e}" must be a named shader anchor or hook`)}var uT;var I_=b(()=>{O();uT=/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][\w-]*)$/});function Gn(e){return`${e.name}Uniforms`}function O_(e,t){let r=t==="wgsl"?e.source:t==="vertex"?e.vs:e.fs;if(!r)return null;let i=Gn(e);return mT(r,t==="wgsl"?"wgsl":"glsl",i)}function B_(e,t){let r=Object.keys(e.uniformTypes||{});if(!r.length)return null;let i=O_(e,t);if(!i)return null;return{moduleName:e.name,uniformBlockName:Gn(e),stage:t,expectedUniformNames:r,actualUniformNames:i,matches:xT(r,i)}}function vu(e,t,r={}){let i=B_(e,t);if(!i||i.matches)return i;let n=bT(i);if(r.log?.error?.(n,i)(),r.throwOnError!==!1)kt(!1,n);return i}function $n(e){let t=[],r=vT(e);for(let i of r.matchAll(gT)){let n=i[1]?.trim()||null;t.push({blockName:i[2],body:i[3],instanceName:i[4]||null,layoutQualifier:n,hasLayoutQualifier:Boolean(n),isStd140:Boolean(n&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(n))})}return t}function wu(e,t,r,i){let n=$n(e).filter((s)=>!s.isStd140),o=new Set;for(let s of n){if(o.has(s.blockName))continue;o.add(s.blockName);let a=i?.label?`${i.label} `:"",c=s.hasLayoutQualifier?`declares ${wT(s.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${t} shader uniform block ${s.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;r?.warn?.(l,s)()}return n}function mT(e,t,r){let i=t==="wgsl"?_T(e,r):yT(e,r);if(!i)return null;let n=[];for(let o of i.split(`
`)){let s=o.replace(/\/\/.*$/,"").trim();if(!s||s.startsWith("#"))continue;let a=t==="wgsl"?s.match(/^([A-Za-z0-9_]+)\s*:/):s.match(pT);if(a)n.push(a[1])}return n}function _T(e,t){let r=new RegExp(`\\bstruct\\s+${t}\\b`,"m").exec(e);if(!r)return null;let i=e.indexOf("{",r.index);if(i<0)return null;let n=0;for(let o=i;o<e.length;o++){let s=e[o];if(s==="{"){n++;continue}if(s!=="}")continue;if(n--,n===0)return e.slice(i+1,o)}return null}function yT(e,t){return $n(e).find((i)=>i.blockName===t)?.body||null}function xT(e,t){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}function bT(e){let{expectedUniformNames:t,actualUniformNames:r}=e,i=t.filter((a)=>!r.includes(a)),n=r.filter((a)=>!t.includes(a)),o=[`Expected ${t.length} fields, found ${r.length}.`],s=ET(t,r);if(s)o.push(s);if(i.length)o.push(`Missing from shader block (${i.length}): ${R_(i)}.`);if(n.length)o.push(`Unexpected in shader block (${n.length}): ${R_(n)}.`);if(t.length<=12&&r.length<=12&&(i.length||n.length))o.push(`Expected: ${t.join(", ")}.`),o.push(`Actual: ${r.join(", ")}.`);return`${e.moduleName}: ${e.stage} shader uniform block ${e.uniformBlockName} does not match module.uniformTypes. ${o.join(" ")}`}function vT(e){return e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function wT(e){return e.replace(/\s+/g," ").trim()}function ET(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++)if(e[i]!==t[i])return`First mismatch at field ${i+1}: expected ${e[i]}, found ${t[i]}.`;if(e.length>t.length)return`Shader block ends after field ${t.length}; expected next field ${e[t.length]}.`;if(t.length>e.length)return`Shader block has extra field ${t.length}: ${t[e.length]}.`;return null}function R_(e,t=8){if(e.length<=t)return e.join(", ");let r=e.length-t;return`${e.slice(0,t).join(", ")}, ... (${r} more)`}var pT,gT;var Eu=b(()=>{pT=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,gT=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g});function k_(e){switch(e?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function N_(e,t){if(Number(e.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(t){case"vertex":return e=D_(e,PT),e;case"fragment":return e=D_(e,ST),e;default:throw Error(t)}}function D_(e,t){for(let[r,i]of t)e=e.replace(r,i);return e}function Pu(e){return new RegExp(`\\b${e}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}var F_,PT,ST;var z_=b(()=>{F_=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],PT=[...F_,[Pu("attribute"),"in $1"],[Pu("varying"),"out $1"]],ST=[...F_,[Pu("varying"),"in $1"]]});function Hs(e,t,r="glsl"){let i="";for(let n in e){let o=e[n];if(i+=`${r==="wgsl"?"fn":"void"} ${o.signature} {
`,o.header)i+=`  ${o.header}`;if(t[n]){let a=t[n];a.sort((c,l)=>c.order-l.order);for(let c of a)i+=`  ${c.injection}
`}if(o.footer)i+=`  ${o.footer}`;i+=`}
`}return i}function Su(e){let t={vertex:{},fragment:{}};for(let r of e){let i,n;if(typeof r!=="string")i=r,n=i.hook;else i={},n=r;n=n.trim();let o=n.indexOf(":"),s=n.slice(0,o),a=n.slice(o+1),c=n.replace(/\(.+/,""),l=Object.assign(i,{signature:a});switch(s){case"vs":t.vertex[c]=l;break;case"fs":t.fragment[c]=l;break;default:throw Error(s)}}return t}function U_(e,t){return{name:TT(e,t),language:"glsl",version:LT(e)}}function TT(e,t="unnamed"){let i=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(e);return i?i[1]:t}function LT(e){let t=100,r=e.match(/[^\s]+/g);if(r&&r.length>=2&&r[0]==="#version"){let i=parseInt(r[1],10);if(Number.isFinite(i))t=i}if(t!==100&&t!==300)throw Error(`Invalid GLSL version ${t}`);return t}function Ai(e){let t=e.split(""),r=0,i=0,n=!1,o=!1,s=!1;while(r<e.length){let a=e[r],c=e[r+1];if(o){if(s)s=!1;else if(a==="\\")s=!0;else if(a==='"')o=!1;r++;continue}if(n){if(a===`
`||a==="\r")n=!1;else t[r]=" ";r++;continue}if(i>0){if(a==="/"&&c==="*"){t[r]=" ",t[r+1]=" ",i++,r+=2;continue}if(a==="*"&&c==="/"){t[r]=" ",t[r+1]=" ",i--,r+=2;continue}if(a!==`
`&&a!=="\r")t[r]=" ";r++;continue}if(a==='"'){o=!0,r++;continue}if(a==="/"&&c==="/"){t[r]=" ",t[r+1]=" ",n=!0,r+=2;continue}if(a==="/"&&c==="*"){t[r]=" ",t[r+1]=" ",i=1,r+=2;continue}r++}return t.join("")}function Fr(e,t){let r=Ai(e),i=[];for(let n of t){n.lastIndex=0;let o;o=n.exec(r);while(o){let s=n===t[0],a=o.index,c=o[0].length;i.push({match:e.slice(a,a+c),index:a,length:c,bindingToken:o[s?1:2],groupToken:o[s?2:1],accessDeclaration:o[3]?.trim(),name:o[4]}),o=n.exec(r)}}return i.sort((n,o)=>n.index-o.index)}function Lu(e,t,r){let i=Fr(e,t);if(!i.length)return e;let n="",o=0;for(let s of i)n+=e.slice(o,s.index),n+=r(s),o=s.index+s.length;return n+=e.slice(o),n}function Au(e){return/@binding\(\s*auto\s*\)/.test(Ai(e))}function $_(e,t){return Fr(e,t===Li||t===Ys?AT:t).find((i)=>i.bindingToken==="auto")}var Tu="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Li,Ys,G_,AT;var qs=b(()=>{Li=[new RegExp("@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g")],Ys=[new RegExp("@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g")],G_=[new RegExp("@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g")],AT=[new RegExp("@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g"),new RegExp("@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)","g")]});function Zs(e,t=[]){let r=Ai(e),i=new Map;for(let o of t)i.set(W_(o.name,o.group,o.location),o.moduleName);let n=[];for(let o of V_){o.lastIndex=0;let s;s=o.exec(r);while(s){let a=o===V_[0],c=Number(s[a?1:2]),l=Number(s[a?2:1]),f=s[3]?.trim(),u=s[4],d=s[5].trim(),h=i.get(W_(u,l,c));n.push(CT({name:u,group:l,binding:c,owner:h?"module":"application",moduleName:h,accessDeclaration:f,resourceType:d})),s=o.exec(r)}}return n.sort((o,s)=>{if(o.group!==s.group)return o.group-s.group;if(o.binding!==s.binding)return o.binding-s.binding;return o.name.localeCompare(s.name)})}function CT(e){let t={name:e.name,group:e.group,binding:e.binding,owner:e.owner,kind:"unknown",moduleName:e.moduleName,resourceType:e.resourceType};if(e.accessDeclaration){let r=e.accessDeclaration.split(",").map((i)=>i.trim());if(r[0]==="uniform")return{...t,kind:"uniform",access:"uniform"};if(r[0]==="storage"){let i=r[1]||"read_write";return{...t,kind:i==="read"?"read-only-storage":"storage",access:i}}}if(e.resourceType==="sampler"||e.resourceType==="sampler_comparison")return{...t,kind:"sampler",samplerKind:e.resourceType==="sampler_comparison"?"comparison":"filtering"};if(e.resourceType.startsWith("texture_storage_"))return{...t,kind:"storage-texture",access:IT(e.resourceType),viewDimension:j_(e.resourceType)};if(e.resourceType.startsWith("texture_"))return{...t,kind:"texture",viewDimension:j_(e.resourceType),sampleType:MT(e.resourceType),multisampled:e.resourceType.startsWith("texture_multisampled_")};return t}function W_(e,t,r){return`${t}:${r}:${e}`}function j_(e){if(e.includes("cube_array"))return"cube-array";if(e.includes("2d_array"))return"2d-array";if(e.includes("cube"))return"cube";if(e.includes("3d"))return"3d";if(e.includes("2d"))return"2d";if(e.includes("1d"))return"1d";return}function MT(e){if(e.startsWith("texture_depth_"))return"depth";if(e.includes("<i32>"))return"sint";if(e.includes("<u32>"))return"uint";if(e.includes("<f32>"))return"float";return}function IT(e){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(e)?.[1]}var V_;var Cu=b(()=>{qs();V_=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Tu}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Tu}\\s*:\\s*([^;]+);`,"g")]});function Ks(e,t={}){let r=H_(e),i=RT(r);if(!i)return null;let n=OT(r,i);if(!n)return null;let o=kT(r,i,n);if(!o)return null;if(t.scanVertexAttributes===!1)return{attributes:[],bindings:o};let s=BT(r,i);if(!s)return null;let a=UT(r,i,n,s,t.vertexEntryPoint);return a?{attributes:a,bindings:o}:null}function H_(e){let t=Ai(e),r=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,i=[],n=r.exec(t);while(n)i.push({value:n[0],index:n.index}),n=r.exec(t);return i}function RT(e){let t=[],r=0;for(let i of e){if(i.value==="}"&&r===0)return null;if(t.push(r),i.value==="{")r++;else if(i.value==="}")r--}return r===0?t:null}function OT(e,t){let r=new Map;for(let i=0;i<e.length;i++){if(t[i]!==0||e[i].value!=="alias")continue;let n=e[i+1]?.value;if(!Vn(n)||e[i+2]?.value!=="="||r.has(n))return null;let o=Z_(e,t,i+3,";");if(o<0||o===i+3)return null;r.set(n,Xs(e.slice(i+3,o))),i=o}return r}function BT(e,t){let r=new Map;for(let i=0;i<e.length;i++){if(t[i]!==0||e[i].value!=="struct")continue;let n=e[i+1]?.value,o=i+2;if(!Vn(n)||r.has(n)||e[o]?.value!=="{")return null;let s=Ou(e,o,"{","}");if(s<0)return null;r.set(n,e.slice(o+1,s)),i=s}return r}function kT(e,t,r){let i=[],n=new Set,o=new Set;for(let s=0;s<e.length;s++){if(t[s]!==0||e[s].value!=="var")continue;let a=X_(e,t,s),c=e.slice(a,s),l=Mu(c,"group"),f=Mu(c,"binding");if(l===null||f===null||l===void 0!==(f===void 0))return null;if(l===void 0||f===void 0)continue;let u=s+1,d=[];if(e[u]?.value==="<"){let y=Ou(e,u,"<",">");if(y<0)return null;let _=Qs(e.slice(u+1,y),",");if(!_)return null;d=_.map(Xs),u=y+1}let h=e[u]?.value;if(!Vn(h)||e[u+1]?.value!==":")return null;let p=Z_(e,t,u+2,";");if(p<0||p===u+2)return null;let g=Ru(Xs(e.slice(u+2,p)),r);if(!g)return null;let m=DT({name:h,group:l,location:f,addressSpace:d,resourceType:g}),x=`${l}:${f}`;if(!m||n.has(x)||o.has(h))return null;i.push(m),n.add(x),o.add(h),s=p}return zT(i),i.sort((s,a)=>s.group-a.group||s.location-a.location||s.name.localeCompare(a.name))}function DT(e){let{name:t,group:r,location:i,addressSpace:n,resourceType:o}=e,s={name:t,group:r,location:i};if(n[0]==="uniform"&&n.length===1)return{...s,type:"uniform"};if(n[0]==="storage"&&n.length<=2){let a=n[1]||"read";if(a==="read")return{...s,type:"read-only-storage"};return a==="read_write"?{...s,type:"storage"}:null}if(n.length>0)return null;if(o==="sampler"||o==="sampler_comparison")return{...s,type:"sampler",...o==="sampler_comparison"?{samplerType:"comparison"}:{}};if(o==="texture_external")return{...s,type:"external-texture"};return NT(s,o)||FT(s,o)}function NT(e,t){let r=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(t);if(!r)return null;let i={read:"read-only",write:"write-only",read_write:"read-write"}[r[3]];return{...e,type:"storage",format:r[2],access:i,viewDimension:Iu(r[1])}}function FT(e,t){let r=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(t);if(r){if(r[1]&&r[2]!=="2d")return null;let n={f32:"float",i32:"sint",u32:"uint"}[r[3]];return{...e,type:"texture",viewDimension:Iu(r[2]),sampleType:n,multisampled:Boolean(r[1])}}let i=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(t);if(!i||i[1]&&i[2]!=="2d")return null;return{...e,type:"texture",viewDimension:Iu(i[2]),sampleType:"depth",multisampled:Boolean(i[1])}}function zT(e){for(let t of e){if(t.type!=="sampler"||t.samplerType||!t.name.endsWith("Sampler"))continue;let r=t.name.slice(0,-7);if(e.find((n)=>n.type==="texture"&&n.name===r&&n.group===t.group)?.sampleType==="depth")t.samplerType="non-filtering"}}function UT(e,t,r,i,n){let o=GT(e,t);if(!o)return null;let s=o.filter((h)=>h.vertex),a=n?s.find((h)=>h.name===n):s.length===1?s[0]:void 0;if(!a)return s.length===0&&!n?[]:null;let c=Qs(a.parameters,",");if(!c)return null;let l=[],f=new Set,u=new Set,d=new Set;for(let h of c)if(h.length>0&&!Y_({declaration:h,aliases:r,structures:i,attributes:l,attributeLocations:f,attributeNames:u,visitedStructures:d}))return null;return l.sort((h,p)=>h.location-p.location||h.name.localeCompare(p.name))}function GT(e,t){let r=[],i=new Set;for(let n=0;n<e.length;n++){if(t[n]!==0||e[n].value!=="fn")continue;let o=e[n+1]?.value,s=n+2;if(!Vn(o)||i.has(o)||e[s]?.value!=="(")return null;let a=Ou(e,s,"(",")");if(a<0)return null;let c=X_(e,t,n);r.push({name:o,vertex:q_(e.slice(c,n),"vertex"),parameters:e.slice(s+1,a)}),i.add(o),n=a}return r}function Y_(e){let{declaration:t,aliases:r,structures:i,attributes:n,attributeLocations:o,attributeNames:s,visitedStructures:a}=e,c=WT(t,":");if(c<1||c===t.length-1)return!1;let l=jT(t.slice(0,c)),f=Mu(t.slice(0,c),"location"),u=q_(t.slice(0,c),"builtin"),d=Ru(Xs(t.slice(c+1)),r);if(!l||f===null||!d||f!==void 0&&u)return!1;if(f!==void 0){let g=VT(d);if(!g||o.has(f)||s.has(l))return!1;return n.push({name:l,location:f,type:g}),o.add(f),s.add(l),!0}if(u)return!0;let h=i.get(d);if(!h||a.has(d))return!1;let p=Qs(h,",");if(!p)return!1;a.add(d);for(let g of p)if(g.length>0&&!Y_({...e,declaration:g}))return!1;return a.delete(d),!0}function Ru(e,t,r=new Set){let i=H_(e),n="";for(let o of i){let s=t.get(o.value);if(!s){n+=$T(o.value);continue}if(r.has(o.value))return null;let a=new Set(r);a.add(o.value);let c=Ru(s,t,a);if(!c)return null;n+=c}return n}function $T(e){let t=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(e);if(!t)return e;let r={f:"f32",i:"i32",u:"u32",h:"f16"}[t[2]];return`${t[1]}<${r}>`}function VT(e){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(e)?e:null}function Mu(e,t){let r;for(let i=0;i<e.length;i++){if(e[i].value!=="@"||e[i+1]?.value!==t)continue;if(r!==void 0||e[i+2]?.value!=="("||!/^\d+$/.test(e[i+3]?.value||"")||e[i+4]?.value!==")")return null;r=Number(e[i+3].value)}return r}function q_(e,t){return e.some((r,i)=>r.value==="@"&&e[i+1]?.value===t)}function Iu(e){return e.replace("_","-")}function Ou(e,t,r,i){let n=0;for(let o=t;o<e.length;o++)if(e[o].value===r)n++;else if(e[o].value===i&&--n===0)return o;return-1}function Qs(e,t){let r=[],i=0,n={"(":0,"<":0,"[":0,"{":0},o=Object.keys(n),s={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<e.length;a++){let c=e[a].value;if(c===t&&o.every((l)=>n[l]===0)){r.push(e.slice(i,a)),i=a+1;continue}if(c in n)n[c]++;else if(c in s){let l=s[c];if(n[l]--,n[l]<0)return null}}if(!o.every((a)=>n[a]===0))return null;return r.push(e.slice(i)),r}function WT(e,t){let r=Qs(e,t);return r&&r.length===2?r[0].length:-1}function Z_(e,t,r,i){for(let n=r;n<e.length;n++)if(t[n]===0&&e[n].value===i)return n;return-1}function X_(e,t,r){for(let i=r-1;i>=0;i--)if(e[i].value===";"&&t[i]===0||e[i].value==="}"&&t[i]===1)return i+1;return 0}function jT(e){for(let t=e.length-1;t>=0;t--)if(Vn(e[t].value))return e[t].value;return null}function Xs(e){return e.map((t)=>t.value).join("")}function Vn(e){return Boolean(e&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))}var Bu=b(()=>{qs()});function zr(e,t){let r=e.split(`
`),i=[],n=[],o=!0;for(let s of r){let a=s.match(HT),c=s.match(KT)||s.match(YT),l=s.match(qT),f=s.match(ZT),u=s.match(QT)||s.match(XT);if(a){let d=JT(a[1],t?.defines||{}),h=o&&d;n.push({parentActive:o,branchTaken:d,active:h}),o=h}else if(c||l){let d=(c||l)?.[1],h=Boolean(t?.defines?.[d]),p=c?h:!h,g=o&&p;n.push({parentActive:o,branchTaken:p,active:g}),o=g}else if(f){let d=n[n.length-1];if(!d)throw Error("Encountered #else without matching #if, #ifdef or #ifndef");d.active=d.parentActive&&!d.branchTaken,d.branchTaken=!0,o=d.active}else if(u)n.pop(),o=n.length?n[n.length-1].active:!0;else if(o)i.push(s)}if(n.length>0)throw Error("Unterminated conditional block in shader source");return i.join(`
`)}function JT(e,t){let r=e.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(r))return Number(r)!==0;if(r==="true")return!0;if(r==="false")return!1;let i=r.match(new RegExp("^!\\s*([a-zA-Z_][a-zA-Z0-9_]*)$"));if(i)return!Boolean(t[i[1]]);let n=r.match(new RegExp("^([a-zA-Z_][a-zA-Z0-9_]*)$"));if(n)return Boolean(t[n[1]]);let o=r.match(new RegExp("^defined\\s*\\(\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\)$"));if(o)return t[o[1]]!==void 0;let s=r.match(new RegExp("^!\\s*defined\\s*\\(\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\)$"));if(s)return t[s[1]]===void 0;throw Error(`Unsupported #if expression "${e}"`)}var HT,YT,qT,ZT,XT,KT,QT;var ku=b(()=>{HT=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,YT=new RegExp("^\\s*\\#\\s*ifdef\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*$"),qT=new RegExp("^\\s*\\#\\s*ifndef\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*(?:\\/\\/.*)?$"),ZT=/^\s*\#\s*else\s*(?:\/\/.*)?$/,XT=/^\s*\#\s*endif\s*$/,KT=new RegExp("^\\s*\\#\\s*ifdef\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*(?:\\/\\/.*)?$"),QT=/^\s*\#\s*endif\s*(?:\/\/.*)?$/});function J_(e,t){let r=[];for(let[i,n]of Object.entries(t))e1(e,i),r.push(`in ${Js(n)} ${i};`);return r.join(`
`)}function ey(e,t,r){let i=Object.entries(r);if(i.length===0)return{source:e,declarations:"",initialization:""};let n=t1(e,t),o=e.slice(n.openParenthesis+1,n.closeParenthesis),s=r1(e,o),a=new Set(s.locations),c=[],l=[],f=[];for(let[g,m]of i){if(s.names.has(g)||o1(e,g))throw Error(`ShaderPlugin vertex input "${g}" conflicts with an existing WGSL shader input or variable`);let x=s1(a);a.add(x);let y=`_luma_${g}`;c.push(`@location(${x}) ${y}: ${m}`),l.push(`var<private> ${g}: ${m};`),f.push(`${g} = ${y};`)}let u=o.trim()?`,
  `:`
  `,d=o.trim()?"":`
`,h=`${o}${u}${c.join(`,
  `)}${d}`;return{source:e.slice(0,n.openParenthesis+1)+h+e.slice(n.closeParenthesis),declarations:l.join(`
`),initialization:f.join(`
`)}}function Js(e){let{primitiveType:t,components:r}=Ne.getAttributeShaderTypeInfo(e),i=t==="i32"?"int":t==="u32"?"uint":"float";if(r===1)return i;return`${i==="int"?"i":i==="uint"?"u":""}vec${r}`}function e1(e,t){let r=ea(t);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${r}\\s*(?:\\[|;)`).test(e))throw Error(`ShaderPlugin vertex input "${t}" conflicts with an existing GLSL input`)}function t1(e,t){let i=new RegExp(`\\bfn\\s+${ea(t)}\\s*\\(`,"g").exec(e);if(!i)throw Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${t}"`);let n=e.indexOf("(",i.index),o=ty(e,n,"(",")");if(o<0)throw Error(`Unable to parse WGSL vertex entry point "${t}" parameters`);return{openParenthesis:n,closeParenthesis:o}}function r1(e,t){let r=K_(t),i=new Set(Q_(t)),n=i1(t);for(let o of n){let s=n1(e,o);if(s===null)continue;r.push(...K_(s));for(let a of Q_(s))i.add(a)}return{locations:r,names:i}}function K_(e){let t=[],r=/@location\s*\(\s*(\d+)\s*\)/g,i=r.exec(e);while(i)t.push(Number(i[1])),i=r.exec(e);return t}function Q_(e){let t=[],r=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,i=r.exec(e);while(i)t.push(i[1]),i=r.exec(e);return t}function i1(e){let t=[],r=/:\s*([A-Za-z_][\w]*)\b/g,i=r.exec(e);while(i)t.push(i[1]),i=r.exec(e);return t}function n1(e,t){let i=new RegExp(`\\bstruct\\s+${ea(t)}\\s*\\{`,"g").exec(e);if(!i)return null;let n=e.indexOf("{",i.index),o=ty(e,n,"{","}");return o<0?null:e.slice(n+1,o)}function o1(e,t){let r=ea(t),i=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${r}\\b`,"g"),n=i.exec(e);while(n){if(a1(e,n.index)===0)return!0;n=i.exec(e)}return!1}function s1(e){let t=0;while(e.has(t))t++;return t}function ty(e,t,r,i){let n=0,o=0,s=!1;for(let a=t;a<e.length;a++){let c=e[a],l=e[a+1];if(s){if(c===`
`)s=!1;continue}if(o>0){if(c==="/"&&l==="*")o++,a++;else if(c==="*"&&l==="/")o--,a++;continue}if(c==="/"&&l==="/"){s=!0,a++;continue}if(c==="/"&&l==="*"){o=1,a++;continue}if(c===r)n++;if(c===i&&--n===0)return a}return-1}function a1(e,t){let r=0,i=0,n=!1;for(let o=0;o<t;o++){let s=e[o],a=e[o+1];if(n){if(s===`
`)n=!1;continue}if(i>0){if(s==="/"&&a==="*")i++,o++;else if(s==="*"&&a==="/")i--,o++;continue}if(s==="/"&&a==="/")n=!0,o++;else if(s==="/"&&a==="*")i=1,o++;else if(s==="{")r++;else if(s==="}")r--}return r}function ea(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Du=b(()=>{O()});function iy(e,t,r){let i=[],n=[];for(let[o,s]of Object.entries(r)){b1(e,o);let a=s.interpolation==="flat"?"flat ":"",c=t==="vertex"?"out":"in";if(i.push(`${a}${c} ${Js(s.type)} ${o};`),t==="vertex")n.push(`${o} = ${y1(s.type)};`)}return{declarations:i.join(`
`),initialization:n.join(`
`)}}function ny(e,t,r,i){let n=Object.entries(i);if(n.length===0)return{source:e,declarations:"",vertexInitialization:"",fragmentInitialization:""};let o=e,s=ta(o,t,"vertex"),a=c1(o,s),c=ta(o,r,"fragment"),l=l1(o,c),f=Nu(o,a),u=Nu(o,l.type),d=new Set([...ra(s.parameters),...ra(f.body),...ra(c.parameters),...ra(u.body)]),h=new Set([...ry(f.body),...ry(u.body)]),p=[],g=[],m=[],x=[];for(let[w,P]of n){if(d.has(w)||m1(o,w))throw Error(`ShaderPlugin varying "${w}" conflicts with existing WGSL stage I/O or a module variable`);let L=_1(h);h.add(L);let S=P.interpolation==="flat"?" @interpolate(flat)":"";p.push(`  @location(${L})${S} ${w}: ${P.type},`),g.push(`var<private> ${w}: ${P.type};`),m.push(`${w} = ${x1(P.type)};`),x.push(`${w} = ${l.name}.${w};`)}f1(o,a,s.openBrace,s.closeBrace),o=u1(o,a,s,n.map(([w])=>w)),s=ta(o,t,"vertex"),o=d1(o,s,n.map(([w])=>w));let _=(a===l.type?[a]:[a,l.type]).map((w)=>Nu(o,w).closeBrace).sort((w,P)=>P-w);for(let w of _)o=o.slice(0,w)+`${p.join(`
`)}
`+o.slice(w);if(c=ta(o,r,"fragment"),!new RegExp(`\\b${Ur(l.name)}\\s*:`).test(c.parameters))throw Error(`Unable to preserve WGSL fragment input "${l.name}"`);return{source:o,declarations:g.join(`
`),vertexInitialization:m.join(`
`),fragmentInitialization:x.join(`
`)}}function ta(e,t,r){let n=new RegExp(`\\bfn\\s+${Ur(t)}\\s*\\(`,"g").exec(e);if(!n)throw Error(`ShaderPlugin varyings require WGSL ${r} entry point "${t}"`);let o=e.indexOf("(",n.index),s=ia(e,o,"(",")"),a=e.indexOf("{",s),c=ia(e,a,"{","}");if(s<0||a<0||c<0)throw Error(`Unable to parse WGSL ${r} entry point "${t}"`);return{openParenthesis:o,closeParenthesis:s,openBrace:a,closeBrace:c,parameters:e.slice(o+1,s)}}function c1(e,t){let r=e.slice(t.closeParenthesis+1,t.openBrace),i=/->\s*([A-Za-z_][\w]*)\s*$/.exec(r.trim());if(!i||Fu(e,i[1])===null)throw Error("ShaderPlugin varyings require the WGSL vertex entry point to return a named struct");return i[1]}function l1(e,t){let r=[];for(let i of g1(t.parameters,",")){let n=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(i.trim());if(n&&Fu(e,n[2]))r.push({name:n[1],type:n[2]})}if(r.length!==1)throw Error(`ShaderPlugin varyings require exactly one named WGSL fragment input struct; found ${r.length}`);return r[0]}function Nu(e,t){let r=Fu(e,t);if(!r)throw Error(`Unable to find WGSL stage I/O struct "${t}"`);return r}function Fu(e,t){let i=new RegExp(`\\bstruct\\s+${Ur(t)}\\s*\\{`,"g").exec(e);if(!i)return null;let n=e.indexOf("{",i.index),o=ia(e,n,"{","}");return o<0?null:{openBrace:n,closeBrace:o,body:e.slice(n+1,o)}}function f1(e,t,r,i){let n=new RegExp(`\\b${Ur(t)}\\s*\\(`,"g"),o=n.exec(e);while(o){if(o.index<r||o.index>i)throw Error(`ShaderPlugin varying output struct "${t}" is constructed outside the selected vertex entry point`);o=n.exec(e)}}function u1(e,t,r,i){let n=new RegExp(`\\b${Ur(t)}\\s*\\(`,"g"),o=[],s=n.exec(e);while(s){if(s.index>r.openBrace&&s.index<r.closeBrace){let a=e.indexOf("(",s.index),c=ia(e,a,"(",")");if(c<0||c>r.closeBrace)throw Error(`Unable to parse WGSL output constructor "${t}"`);o.push({openParenthesis:a,closeParenthesis:c})}s=n.exec(e)}for(let a of o.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){let l=e.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";e=e.slice(0,a.closeParenthesis)+l+i.join(", ")+e.slice(a.closeParenthesis)}return e}function d1(e,t,r){let i=h1(e,t.openBrace+1,t.closeBrace);for(let n=i.length-1;n>=0;n--){let o=i[n],s=e.slice(o.expressionStart,o.semicolon).trim();if(!s)throw Error("ShaderPlugin varying vertex entry point cannot use an empty return");let a=`_luma_vertexOutput${n}`,c=r.map((f)=>`${a}.${f} = ${f};`).join(`
`),l=`{
var ${a} = ${s};
${c}
return ${a};
}`;e=e.slice(0,o.start)+l+e.slice(o.semicolon+1)}return e}function h1(e,t,r){let i=[],n=t;while(n<r)if(n=zu(e,n,r),e.slice(n,n+6)==="return"&&!/[A-Za-z0-9_]/.test(e[n+6]||"")){let o=n+6,s=p1(e,o,r);if(s<0)throw Error("Unable to parse WGSL return statement in selected vertex entry point");i.push({start:n,expressionStart:o,semicolon:s}),n=s+1}else n++;return i}function p1(e,t,r){let i=0,n=0;for(let o=t;o<r;o++){let s=zu(e,o,r);if(s!==o){o=s-1;continue}let a=e[o];if(a==="(")i++;if(a===")")i--;if(a==="[")n++;if(a==="]")n--;if(a===";"&&i===0&&n===0)return o}return-1}function zu(e,t,r){let i=t;if(e[i]==="/"&&e[i+1]==="/"){let n=e.indexOf(`
`,i+2);return n<0||n>r?r:n+1}if(e[i]==="/"&&e[i+1]==="*"){let n=1;i+=2;while(i<r&&n>0)if(e[i]==="/"&&e[i+1]==="*")n++,i+=2;else if(e[i]==="*"&&e[i+1]==="/")n--,i+=2;else i++}return i}function g1(e,t){let r=[],i=0,n=0,o=0;for(let s=0;s<e.length;s++){let a=e[s];if(a==="(")n++;if(a===")")n--;if(a==="<")o++;if(a===">")o--;if(a===t&&n===0&&o===0)r.push(e.slice(i,s)),i=s+1}return r.push(e.slice(i)),r}function ry(e){let t=[],r=/@location\s*\(\s*(\d+)\s*\)/g,i=r.exec(e);while(i)t.push(Number(i[1])),i=r.exec(e);return t}function ra(e){let t=[],r=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,i=r.exec(e);while(i)t.push(i[1]),i=r.exec(e);return t}function m1(e,t){let r=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Ur(t)}\\b`,"g"),i=r.exec(e);while(i){if(v1(e,i.index)===0)return!0;i=r.exec(e)}return!1}function _1(e){let t=0;while(e.has(t))t++;return t}function y1(e){let{primitiveType:t,components:r}=Ne.getAttributeShaderTypeInfo(e),i=t==="u32"?"0u":t==="i32"?"0":"0.0";return r===1?i:`${Js(e)}(${i})`}function x1(e){let{primitiveType:t,components:r}=Ne.getAttributeShaderTypeInfo(e),i=`${t}(0)`;return r===1?i:`${e}(${i})`}function b1(e,t){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Ur(t)}\\s*(?:\\[|;)`).test(e))throw Error(`ShaderPlugin varying "${t}" conflicts with existing GLSL stage I/O`)}function ia(e,t,r,i){let n=0,o=0,s=!1;for(let a=t;a<e.length;a++){let c=e[a],l=e[a+1];if(s){if(c===`
`)s=!1;continue}if(o>0){if(c==="/"&&l==="*")o++,a++;else if(c==="*"&&l==="/")o--,a++;continue}if(c==="/"&&l==="/"){s=!0,a++;continue}if(c==="/"&&l==="*"){o=1,a++;continue}if(c===r)n++;if(c===i&&--n===0)return a}return-1}function v1(e,t){let r=0;for(let i=0;i<t;i++){let n=zu(e,i,t);if(n!==i){i=n-1;continue}if(e[i]==="{")r++;if(e[i]==="}")r--}return r}function Ur(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var oy=b(()=>{O();Du()});function cy(e){let t=Nr(e.modules||[]),{source:r,bindingAssignments:i}=E1(e.platformInfo,{...e,source:e.source,stage:"vertex",modules:t});return{source:r,getUniforms:fy(t),bindingAssignments:i,bindingTable:Zs(r,i),shaderLayout:Ks(r,{vertexEntryPoint:e.vertexEntryPoint,scanVertexAttributes:e.scanVertexAttributes})}}function ly(e){let{vs:t,fs:r}=e,i=Nr(e.modules||[]);return{vs:sy(e.platformInfo,{...e,source:t,stage:"vertex",modules:i}),fs:sy(e.platformInfo,{...e,source:r,stage:"fragment",modules:i}),getUniforms:fy(i)}}function E1(e,t){let{source:r,stage:i,modules:n,defines:o={},hookFunctions:s=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginVaryings:f={},vertexEntryPoint:u="vertexMain",fragmentEntryPoint:d="fragmentMain",log:h}=t;kt(typeof r==="string","shader source must be a string");let p=zr(r,{defines:o}),g=ey(p,u,l),m=ny(g.source,u,d,f),x=m.source,y="",_=Su(s),v={},w={},P={};uy(c,v,w,P);for(let M in a){let U=typeof a[M]==="string"?{injection:a[M],order:0}:a[M],F=/^(v|f)s:(#)?([\w-]+)$/.exec(M);if(F){let W=F[2],j=F[3];if(W)if(j==="decl")w[M]=[U];else P[M]=[U];else v[M]=[U]}else P[M]=[U]}P1(g.declarations,g.initialization,w,P),S1(m,w,P);let L=n,S=I1(x),C=M1(S.source),R=k1(L,t._bindingRegistry,C,o),N=[];for(let M of L){if(h)xu(M,x,h);let U=zr(dy(M,"wgsl",h),{defines:o}),F=R1(U,M,{usedBindingsByGroup:C,bindingRegistry:t._bindingRegistry,reservedBindingKeysByGroup:R});N.push(...F.bindingAssignments);let W=F.source;y+=W;let j=T1(M);for(let Qe in j){let Ko=/^(v|f)s:#([\w-]+)$/.exec(Qe);if(Ko){let Yl=Ko[2]==="decl"?w:P;Yl[Qe]=Yl[Qe]||[],Yl[Qe].push(j[Qe])}else v[Qe]=v[Qe]||[],v[Qe].push(j[Qe])}}return y+=Uu,y=Fn(y,i,L1(w),!1,"wgsl",{vertex:u,fragment:d}),y+=A1(_,v),y+=G1(N),y+=S.source,y=Fn(y,i,P,!1,"wgsl",{vertex:u,fragment:d}),U1(y),{source:y,bindingAssignments:N}}function sy(e,t){let{source:r,stage:i,language:n="glsl",modules:o,defines:s={},hookFunctions:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:f={},pluginVaryings:u={},prologue:d=!0,log:h}=t;kt(typeof r==="string","shader source must be a string");let p=n==="glsl"?U_(r).version:-1,g=e.shaderLanguageVersion,m=p===100?"#version 100":"#version 300 es",y=r.split(`
`).slice(1).join(`
`),_={};o.forEach((R)=>{Object.assign(_,R.defines)}),Object.assign(_,s);let v="";switch(n){case"wgsl":break;case"glsl":v=d?`${m}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${i.toUpperCase()}`}

${k_(e)}
${i==="fragment"?w1:""}

// ----- APPLICATION DEFINES -------------------------

${C1(_)}

`:`${m}
`;break}let w=Su(a),P={},L={},S={};uy(l,P,L,S);for(let R in c){let N=typeof c[R]==="string"?{injection:c[R],order:0}:c[R],M=/^(v|f)s:(#)?([\w-]+)$/.exec(R);if(M){let U=M[2],F=M[3];if(U)if(F==="decl")L[R]=[N];else S[R]=[N];else P[R]=[N]}else S[R]=[N]}if(i==="vertex"){let R=J_(y,f);if(R)L["vs:#decl"]=L["vs:#decl"]||[],L["vs:#decl"].push({injection:R,order:Number.MIN_SAFE_INTEGER})}let C=iy(y,i,u);if(C.declarations){let R=i==="vertex"?"vs:#decl":"fs:#decl";L[R]=L[R]||[],L[R].push({injection:C.declarations,order:Number.MIN_SAFE_INTEGER})}if(C.initialization)S["vs:#main-start"]=S["vs:#main-start"]||[],S["vs:#main-start"].push({injection:C.initialization,order:Number.MIN_SAFE_INTEGER});for(let R of o){if(h)xu(R,y,h);let N=dy(R,i,h);v+=N;let M=R.instance?.normalizedInjections[i]||{};for(let U in M){let F=/^(v|f)s:#([\w-]+)$/.exec(U);if(F){let j=F[2]==="decl"?L:S;j[U]=j[U]||[],j[U].push(M[U])}else P[U]=P[U]||[],P[U].push(M[U])}}if(v+="// ----- MAIN SHADER SOURCE -------------------------",v+=Uu,v=Fn(v,i,L),v+=Hs(w[i],P),v+=y,v=Fn(v,i,S),n==="glsl"&&p!==g)v=N_(v,i);if(n==="glsl")wu(v,i,h);return v.trim()}function fy(e){return function(r){let i={};for(let n of e){let o=n.getUniforms?.(r,i);Object.assign(i,o)}return i}}function uy(e,t,r,i){for(let n in e){let o=/^(v|f)s:(#)?([\w-]+)$/.exec(n);if(o){let s=o[2],a=o[3],c=s?a==="decl"?r:i:t;c[n]=c[n]||[],c[n].push(...e[n])}else i[n]=i[n]||[],i[n].push(...e[n])}}function P1(e,t,r,i){if(e)r["vs:#decl"]=r["vs:#decl"]||[],r["vs:#decl"].push({injection:e,order:Number.MIN_SAFE_INTEGER});if(t)i["vs:#main-start"]=i["vs:#main-start"]||[],i["vs:#main-start"].push({injection:t,order:Number.MIN_SAFE_INTEGER})}function S1(e,t,r){if(e.declarations)t["vs:#decl"]=t["vs:#decl"]||[],t["vs:#decl"].push({injection:e.declarations,order:Number.MIN_SAFE_INTEGER});if(e.vertexInitialization)r["vs:#main-start"]=r["vs:#main-start"]||[],r["vs:#main-start"].push({injection:e.vertexInitialization,order:Number.MIN_SAFE_INTEGER});if(e.fragmentInitialization)r["fs:#main-start"]=r["fs:#main-start"]||[],r["fs:#main-start"].push({injection:e.fragmentInitialization,order:Number.MIN_SAFE_INTEGER})}function T1(e){return{...e.instance?.normalizedInjections.vertex||{},...e.instance?.normalizedInjections.fragment||{}}}function L1(e){let t=[...e["vs:#decl"]||[],...e["fs:#decl"]||[]];return t.length?{"vs:#decl":t}:{}}function A1(e,t){return Hs(e.vertex,t,"wgsl")+Hs(e.fragment,t,"wgsl")}function C1(e={}){let t="";for(let r in e){let i=e[r];if(i||Number.isFinite(i))t+=`#define ${r.toUpperCase()} ${e[r]}
`}return t}function dy(e,t,r){let i;switch(t){case"vertex":i=e.vs||"";break;case"fragment":i=e.fs||"";break;case"wgsl":i=e.source||"";break;default:kt(!1)}if(!e.name)throw Error("Shader module must have a name");vu(e,t,{log:r});let n=e.name.toUpperCase().replace(/[^0-9a-z]/gi,"_"),o=`// ----- MODULE ${e.name} ---------------

`;if(t!=="wgsl")o+=`#define MODULE_${n}
`;return o+=`${i}
`,o}function M1(e){let t=new Map;for(let r of Fr(e,G_)){let i=Number(r.bindingToken),n=Number(r.groupToken);Gu(n,i,r.name),Ci(t,n,i,`application binding "${r.name}"`)}return t}function I1(e){let t=Fr(e,Ys),r=new Map;for(let o of t){if(o.bindingToken==="auto")continue;let s=Number(o.bindingToken),a=Number(o.groupToken);Gu(a,s,o.name),Ci(r,a,s,`application binding "${o.name}"`)}let i={sawSupportedBindingDeclaration:t.length>0},n=Lu(e,Ys,(o)=>B1(o,r,i));if(Au(e)&&!i.sawSupportedBindingDeclaration)throw Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:n}}function R1(e,t,r){let i=[],o={sawSupportedBindingDeclaration:Fr(e,Li).length>0,nextHintedBindingLocation:typeof t.firstBindingSlot==="number"?t.firstBindingSlot:null},s=Lu(e,Li,(a)=>O1(a,{module:t,context:r,bindingAssignments:i,relocationState:o}));if(Au(e)&&!o.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in module "${t.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:s,bindingAssignments:i}}function O1(e,t){let{module:r,context:i,bindingAssignments:n,relocationState:o}=t,{match:s,bindingToken:a,groupToken:c,name:l}=e,f=Number(c);if(a==="auto"){let d=hy(f,r.name,l),h=i.bindingRegistry?.get(d),p=h!==void 0?h:F1(f,i.usedBindingsByGroup,r.name,o.nextHintedBindingLocation??void 0,i.bindingRegistry);if(ay(r.name,f,p,l),h!==void 0&&D1(i.reservedBindingKeysByGroup,f,p,d))return n.push({moduleName:r.name,name:l,group:f,location:p}),s.replace(/@binding\(\s*auto\s*\)/,`@binding(${p})`);if(Ci(i.usedBindingsByGroup,f,p,`module "${r.name}" binding "${l}"`),i.bindingRegistry?.set(d,p),n.push({moduleName:r.name,name:l,group:f,location:p}),o.nextHintedBindingLocation!==null&&h===void 0)o.nextHintedBindingLocation=p+1;return s.replace(/@binding\(\s*auto\s*\)/,`@binding(${p})`)}let u=Number(a);return ay(r.name,f,u,l),Ci(i.usedBindingsByGroup,f,u,`module "${r.name}" binding "${l}"`),n.push({moduleName:r.name,name:l,group:f,location:u}),s}function B1(e,t,r){let{match:i,bindingToken:n,groupToken:o,name:s}=e,a=Number(o);if(n==="auto"){let c=z1(a,t);return Gu(a,c,s),Ci(t,a,c,`application binding "${s}"`),i.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return r.sawSupportedBindingDeclaration=!0,i}function k1(e,t,r,i){let n=new Map;if(!t)return n;for(let o of e)for(let s of N1(o,i)){let a=hy(s.group,o.name,s.name),c=t.get(a);if(c!==void 0){let l=n.get(s.group)||new Map,f=l.get(c);if(f&&f!==a)throw Error(`Duplicate WGSL binding reservation for modules "${f}" and "${a}": group ${s.group}, binding ${c}.`);Ci(r,s.group,c,`registered module binding "${a}"`),l.set(c,a),n.set(s.group,l)}}return n}function D1(e,t,r,i){let n=e.get(t);if(!n)return!1;let o=n.get(r);if(!o)return!1;if(o!==i)throw Error(`Registered module binding "${i}" collided with "${o}": group ${t}, binding ${r}.`);return!0}function N1(e,t){let r=[],i=zr(e.source||"",{defines:t});for(let n of Fr(i,Li))r.push({name:n.name,group:Number(n.groupToken)});return r}function Gu(e,t,r){if(e===0&&t>=Wn)throw Error(`Application binding "${r}" in group 0 uses reserved binding ${t}. Application-owned explicit group-0 bindings must stay below ${Wn}.`)}function ay(e,t,r,i){if(t===0&&r<Wn)throw Error(`Module "${e}" binding "${i}" in group 0 uses reserved application binding ${r}. Module-owned explicit group-0 bindings must be ${Wn} or higher.`)}function Ci(e,t,r,i){let n=e.get(t)||new Set;if(n.has(r))throw Error(`Duplicate WGSL binding assignment for ${i}: group ${t}, binding ${r}.`);n.add(r),e.set(t,n)}function F1(e,t,r,i,n){let o=t.get(e)||new Set,s=new Set,a=`${e}:`,c=`${a}${r}:`;for(let[f,u]of n||[])if(f.startsWith(c))s.add(u);let l=i??(e===0?Wn:o.size>0?Math.max(...o)+1:0);while(o.has(l)||s.has(l))l++;for(let[f,u]of n||[])if(u===l&&f.startsWith(a))n?.delete(f);return l}function z1(e,t){let r=t.get(e)||new Set,i=0;while(r.has(i))i++;return i}function U1(e){let t=$_(e,Li);if(!t)return;let r=$1(e,t.index);if(r)throw Error(`Unresolved @binding(auto) for module "${r}" binding "${t.name}" remained in assembled WGSL source.`);if(V1(e,t.index))throw Error(`Unresolved @binding(auto) for application binding "${t.name}" remained in assembled WGSL source.`);throw Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${W1(t.match)}".`)}function G1(e){if(e.length===0)return"";let t=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let r of e)t+=`// ${r.moduleName}.${r.name} -> @group(${r.group}) @binding(${r.location})
`;return t+=`
`,t}function hy(e,t,r){return`${e}:${t}:${r}`}function $1(e,t){let r=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,i,n;n=r.exec(e);while(n&&n.index<=t)i=n[1],n=r.exec(e);return i}function V1(e,t){let r=e.indexOf(Uu);return r>=0?t>r:!0}function W1(e){return e.replace(/\s+/g," ").trim()}var Uu,Wn=100,w1=`precision highp float;
`;var py=b(()=>{bu();yu();z_();js();Eu();Cu();Bu();ku();Du();oy();qs();Uu=`

${Nn}
`});var fe,jn,Dt;var gy=b(()=>{js();py();Cu();ku();Bu();fe=class fe{static defaultShaderAssemblers={};_hookFunctions=[];_defaultModules=[];static getDefaultShaderAssembler(e){if(kt(e==="glsl"||e==="wgsl"),e==="wgsl")return fe.defaultShaderAssemblers.wgsl=fe.defaultShaderAssemblers.wgsl||new Dt,fe.defaultShaderAssemblers.wgsl;return fe.defaultShaderAssemblers.glsl=fe.defaultShaderAssemblers.glsl||new jn,fe.defaultShaderAssemblers.glsl}addDefaultModule(e){if(!this._defaultModules.find((t)=>t.name===(typeof e==="string"?e:e.name)))this._defaultModules.push(e)}removeDefaultModule(e){let t=typeof e==="string"?e:e.name;this._defaultModules=this._defaultModules.filter((r)=>r.name!==t)}addShaderHook(e,t){if(t)e=Object.assign(t,{hook:e});this._hookFunctions.push(e)}_getModuleList(e=[]){let t=Array(this._defaultModules.length+e.length),r={},i=0;for(let n=0,o=this._defaultModules.length;n<o;++n){let s=this._defaultModules[n],a=s.name;t[i++]=s,r[a]=!0}for(let n=0,o=e.length;n<o;++n){let s=e[n],a=s.name;if(!r[a])t[i++]=s,r[a]=!0}return t.length=i,Ti(t),t}};jn=class jn extends fe{shaderLanguage="glsl";assembleGLSLShaderPair(e){let t=this._getModuleList(e.modules),r=this._hookFunctions;return{...ly({...e,vs:e.vs,fs:e.fs,modules:t,hookFunctions:r}),modules:t}}};Dt=class Dt extends fe{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){let t=this._getModuleList(e.modules),r=this._hookFunctions,i=Dt.getShaderPreprocessorDefines(e,t),n=e.platformInfo.shaderLanguage==="wgsl"&&e.source?zr(e.source,{defines:i}):e.source,{source:o,getUniforms:s,bindingAssignments:a}=cy({...e,source:n,defines:i,_bindingRegistry:this._wgslBindingRegistry,modules:t,hookFunctions:r}),c=e.platformInfo.shaderLanguage==="wgsl"?zr(o,{defines:i}):o;return{source:c,getUniforms:s,modules:t,bindingAssignments:a,bindingTable:Zs(c,a),shaderLayout:Ks(c,{vertexEntryPoint:e.vertexEntryPoint,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,t){return{...Dt.getPlatformPreprocessorDefines(e.platformInfo),...t.reduce((r,i)=>(Object.assign(r,i.defines),r),{}),...e.defines}}static getPlatformPreprocessorDefines(e){let t=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(t.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}}});function $u(e){let{input:t,inputChannels:r,output:i}=e||{};if(!t)return`#version 300 es
out vec4 transform_output;
void main() {
  transform_output = vec4(0);
}`;if(!r)throw Error("inputChannels");let n=j1(r),o=my(t,r);return`#version 300 es
in ${n} ${t};
out vec4 ${i};
void main() {
  ${i} = ${o};
}`}function j1(e){switch(e){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw Error(`invalid channels: ${e}`)}}function my(e,t){switch(t){case 1:return`vec4(${e}, 0.0, 0.0, 1.0)`;case 2:return`vec4(${e}, 0.0, 1.0)`;case 3:return`vec4(${e}, 1.0)`;case 4:return e;default:throw Error(`invalid channels: ${t}`)}}var Gr;var _y=b(()=>{Gr={name:"fp32",source:`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
const FP32_TWO_PI: f32 = 6.2831854820251465;
const FP32_PI_2: f32 = 1.5707963705062866;
const FP32_PI_16: f32 = 0.1963495463132858;

const FP32_SIN_TABLE_0: f32 = 0.19509032368659973;
const FP32_SIN_TABLE_1: f32 = 0.3826834261417389;
const FP32_SIN_TABLE_2: f32 = 0.5555702447891235;
const FP32_SIN_TABLE_3: f32 = 0.7071067690849304;

const FP32_COS_TABLE_0: f32 = 0.9807852506637573;
const FP32_COS_TABLE_1: f32 = 0.9238795042037964;
const FP32_COS_TABLE_2: f32 = 0.8314695954322815;
const FP32_COS_TABLE_3: f32 = 0.7071067690849304;

const FP32_INVERSE_FACTORIAL_3: f32 = 1.666666716337204e-01;
const FP32_INVERSE_FACTORIAL_5: f32 = 8.333333767950535e-03;
const FP32_INVERSE_FACTORIAL_7: f32 = 1.9841270113829523e-04;
const FP32_INVERSE_FACTORIAL_9: f32 = 2.75573188446287533e-06;
const FP32_OVERFLOW: f32 = 3.402823466e+38;

fn sin_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let x = -a * a;
  var sum = a;
  var term = a;

  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_3;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_5;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_7;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_9;

  return sum;
}

fn tan_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let z = floor(a / FP32_TWO_PI);
  let reduced = a - FP32_TWO_PI * z;

  var quadrantValue = floor(reduced / FP32_PI_2 + 0.5);
  let quadrant = i32(quadrantValue);
  if (quadrant < -2 || quadrant > 2) {
    return FP32_OVERFLOW;
  }

  var angle = reduced - FP32_PI_2 * quadrantValue;
  quadrantValue = floor(angle / FP32_PI_16 + 0.5);
  let tableIndex = i32(quadrantValue);
  let absoluteTableIndex = abs(tableIndex);
  if (absoluteTableIndex > 4) {
    return FP32_OVERFLOW;
  }

  angle = angle - FP32_PI_16 * quadrantValue;
  let sinAngle = sin_taylor_fp32(angle);
  let cosAngle = sqrt(1.0 - sinAngle * sinAngle);

  var tableCos = 0.0;
  var tableSin = 0.0;
  if (absoluteTableIndex == 1) {
    tableCos = FP32_COS_TABLE_0;
    tableSin = FP32_SIN_TABLE_0;
  } else if (absoluteTableIndex == 2) {
    tableCos = FP32_COS_TABLE_1;
    tableSin = FP32_SIN_TABLE_1;
  } else if (absoluteTableIndex == 3) {
    tableCos = FP32_COS_TABLE_2;
    tableSin = FP32_SIN_TABLE_2;
  } else if (absoluteTableIndex == 4) {
    tableCos = FP32_COS_TABLE_3;
    tableSin = FP32_SIN_TABLE_3;
  }

  var sinReduced = sinAngle;
  var cosReduced = cosAngle;
  if (tableIndex > 0) {
    sinReduced = tableCos * sinAngle + tableSin * cosAngle;
    cosReduced = tableCos * cosAngle - tableSin * sinAngle;
  } else if (tableIndex < 0) {
    sinReduced = tableCos * sinAngle - tableSin * cosAngle;
    cosReduced = tableCos * cosAngle + tableSin * sinAngle;
  }

  var sinValue = 0.0;
  var cosValue = 0.0;
  if (quadrant == 0) {
    sinValue = sinReduced;
    cosValue = cosReduced;
  } else if (quadrant == 1) {
    sinValue = cosReduced;
    cosValue = -sinReduced;
  } else if (quadrant == -1) {
    sinValue = -cosReduced;
    cosValue = sinReduced;
  } else {
    sinValue = -sinReduced;
    cosValue = -cosReduced;
  }

  return sinValue / cosValue;
}

fn tan_fp32(a: f32) -> f32 {
  return tan_taylor_fp32(a);
}
#else
fn tan_fp32(a: f32) -> f32 {
  return tan(a);
}
#endif
`,vs:`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND

// All these functions are for substituting tan() function from Intel GPU only
const float TWO_PI = 6.2831854820251465;
const float PI_2 = 1.5707963705062866;
const float PI_16 = 0.1963495463132858;

const float SIN_TABLE_0 = 0.19509032368659973;
const float SIN_TABLE_1 = 0.3826834261417389;
const float SIN_TABLE_2 = 0.5555702447891235;
const float SIN_TABLE_3 = 0.7071067690849304;

const float COS_TABLE_0 = 0.9807852506637573;
const float COS_TABLE_1 = 0.9238795042037964;
const float COS_TABLE_2 = 0.8314695954322815;
const float COS_TABLE_3 = 0.7071067690849304;

const float INVERSE_FACTORIAL_3 = 1.666666716337204e-01; // 1/3!
const float INVERSE_FACTORIAL_5 = 8.333333767950535e-03; // 1/5!
const float INVERSE_FACTORIAL_7 = 1.9841270113829523e-04; // 1/7!
const float INVERSE_FACTORIAL_9 = 2.75573188446287533e-06; // 1/9!

float sin_taylor_fp32(float a) {
  float r, s, t, x;

  if (a == 0.0) {
    return 0.0;
  }

  x = -a * a;
  s = a;
  r = a;

  r = r * x;
  t = r * INVERSE_FACTORIAL_3;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_5;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_7;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_9;
  s = s + t;

  return s;
}

void sincos_taylor_fp32(float a, out float sin_t, out float cos_t) {
  if (a == 0.0) {
    sin_t = 0.0;
    cos_t = 1.0;
  }
  sin_t = sin_taylor_fp32(a);
  cos_t = sqrt(1.0 - sin_t * sin_t);
}

float tan_taylor_fp32(float a) {
    float sin_a;
    float cos_a;

    if (a == 0.0) {
        return 0.0;
    }

    // 2pi range reduction
    float z = floor(a / TWO_PI);
    float r = a - TWO_PI * z;

    float t;
    float q = floor(r / PI_2 + 0.5);
    int j = int(q);

    if (j < -2 || j > 2) {
        return 1.0 / 0.0;
    }

    t = r - PI_2 * q;

    q = floor(t / PI_16 + 0.5);
    int k = int(q);
    int abs_k = int(abs(float(k)));

    if (abs_k > 4) {
        return 1.0 / 0.0;
    } else {
        t = t - PI_16 * q;
    }

    float u = 0.0;
    float v = 0.0;

    float sin_t, cos_t;
    float s, c;
    sincos_taylor_fp32(t, sin_t, cos_t);

    if (k == 0) {
        s = sin_t;
        c = cos_t;
    } else {
        if (abs(float(abs_k) - 1.0) < 0.5) {
            u = COS_TABLE_0;
            v = SIN_TABLE_0;
        } else if (abs(float(abs_k) - 2.0) < 0.5) {
            u = COS_TABLE_1;
            v = SIN_TABLE_1;
        } else if (abs(float(abs_k) - 3.0) < 0.5) {
            u = COS_TABLE_2;
            v = SIN_TABLE_2;
        } else if (abs(float(abs_k) - 4.0) < 0.5) {
            u = COS_TABLE_3;
            v = SIN_TABLE_3;
        }
        if (k > 0) {
            s = u * sin_t + v * cos_t;
            c = u * cos_t - v * sin_t;
        } else {
            s = u * sin_t - v * cos_t;
            c = u * cos_t + v * sin_t;
        }
    }

    if (j == 0) {
        sin_a = s;
        cos_a = c;
    } else if (j == 1) {
        sin_a = c;
        cos_a = -s;
    } else if (j == -1) {
        sin_a = -c;
        cos_a = s;
    } else {
        sin_a = -s;
        cos_a = -c;
    }
    return sin_a / cos_a;
}
#endif

float tan_fp32(float a) {
#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
  return tan_taylor_fp32(a);
#else
  return tan(a);
#endif
}
`}});function Vu(e,t=[],r=0){let i=Math.fround(e),n=e-i;return t[r]=i,t[r+1]=n,t}function yy(e){return e-Math.fround(e)}function xy(e){let t=new Float32Array(32);for(let r=0;r<4;++r)for(let i=0;i<4;++i){let n=r*4+i;Vu(e[i*4+r],t,n*2)}return t}var Wu=`
layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`;var by=`struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product.y = fp64_round_add_integer(product.y, crossProduct1);
  product = fp64_two_sum_integer(product.x, product.y);
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  product.y = fp64_round_add_integer(product.y, crossProduct2);
  return fp64_two_sum_integer(product.x, product.y);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif
`;var vy;var wy=b(()=>{vy=`struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_runtime_zero() -> f32 {
  return fp64arithmetic.ONE * 0.0;
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return value + fp64_runtime_zero();
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${by}
#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = b.y + a.y;
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let sum = prevent_fp64_optimization((a + b) * fp64arithmetic.ONE);
  let err = prevent_fp64_optimization(b - (sum - a) * fp64arithmetic.ONE);
#else
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - (sum - a));
#endif
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) +
    prevent_fp64_optimization(b - v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) + prevent_fp64_optimization(b - v);
#endif
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) -
    prevent_fp64_optimization(b + v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) - prevent_fp64_optimization(b + v);
#endif
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err =
    (prevent_fp64_optimization(highProduct - prod) * fp64arithmetic.ONE +
      crossProduct * fp64arithmetic.ONE * fp64arithmetic.ONE) +
    lowProduct * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
#else
  let err = ((prevent_fp64_optimization(highProduct - prod) + crossProduct) + lowProduct);
#endif
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}
#endif
`});var H1,ju;var Ey=b(()=>{wy();H1={ONE:1,SPLIT:4097},ju={name:"fp64arithmetic",source:vy,fs:Wu,vs:Wu,defaultUniforms:H1,uniformTypes:{ONE:"f32",SPLIT:"f32"},fp64ify:Vu,fp64LowPart:yy,fp64ifyMatrix4:xy}});function na(e,t=!0){return e??t}function Hu(e=[0,0,0],t=!0){if(!t)return[...e];return e.map((r)=>r/255)}function Py(e,t=!0){let r=Hu(e.slice(0,3),t),i=Number.isFinite(e[3]),n=i?e[3]:1;return[r[0],r[1],r[2],t&&i?n/255:n]}function X1(e={},t){let r={},i=na(e.useByteColors,!0);if(e.highlightedObjectColor===void 0);else if(e.highlightedObjectColor===null)r.isHighlightActive=!1;else{r.isHighlightActive=!0;let n=e.highlightedObjectColor.slice(0,3);r.highlightedObjectColor=n}if(e.highlightColor)r.highlightColor=Py(e.highlightColor,i);if(e.isActive!==void 0)r.isActive=Boolean(e.isActive),r.isAttribute=Boolean(e.isAttribute);if(e.useByteColors!==void 0)r.useByteColors=Boolean(e.useByteColors);return r}var Y1,q1=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,Z1=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,rr;var Sy=b(()=>{Y1=[0,1,1,1],rr={props:{},uniforms:{},name:"picking",uniformTypes:{isActive:"f32",isAttribute:"f32",isHighlightActive:"f32",useByteColors:"f32",highlightedObjectColor:"vec3<f32>",highlightColor:"vec4<f32>"},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:Y1},vs:q1,fs:Z1,getUniforms:X1}});function Ly(e){return`layout(std140) uniform ${e}Uniforms {
  float useByteColors;
} ${e};

vec3 ${e}_normalize(vec3 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_normalize(vec4 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_premultiplyAlpha(vec4 inputColor) {
  return vec4(inputColor.rgb * inputColor.a, inputColor.a);
}

vec4 ${e}_unpremultiplyAlpha(vec4 inputColor) {
  return inputColor.a > 0.0 ? vec4(inputColor.rgb / inputColor.a, inputColor.a) : vec4(0.0);
}

vec4 ${e}_premultiply_alpha(vec4 inputColor) {
  return ${e}_premultiplyAlpha(inputColor);
}

vec4 ${e}_unpremultiply_alpha(vec4 inputColor) {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}function Ay(e){return`struct ${e}Uniforms {
  useByteColors: f32
};

@group(0) @binding(auto) var<uniform> ${e} : ${e}Uniforms;

fn ${e}_normalize(inputColor: vec3<f32>) -> vec3<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_normalize4(inputColor: vec4<f32>) -> vec4<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_premultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(inputColor.rgb * inputColor.a, inputColor.a);
}

fn ${e}_unpremultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return select(
    vec4<f32>(0.0),
    vec4<f32>(inputColor.rgb / inputColor.a, inputColor.a),
    inputColor.a > 0.0
  );
}

fn ${e}_premultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_premultiplyAlpha(inputColor);
}

fn ${e}_unpremultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}var Nt,K1,Q1,VV,WV,J1,eL,jV,HV,Ty,YV,tL,qV,Cy;var My=b(()=>{Nt={RGBA8UNORM:0,RGBA16FLOAT:1,RGBA32FLOAT:2},K1={rgba8unorm:4,rgba16float:8,rgba32float:16},Q1={...K1},VV={rgba8unorm:Nt.RGBA8UNORM,rgba16float:Nt.RGBA16FLOAT,rgba32float:Nt.RGBA32FLOAT},WV={[Nt.RGBA8UNORM]:"rgba8unorm",[Nt.RGBA16FLOAT]:"rgba16float",[Nt.RGBA32FLOAT]:"rgba32float"},J1={useByteColors:"f32"},eL={useByteColors:!0},jV={format:Nt.RGBA8UNORM,wordStride:Q1.rgba8unorm/Uint32Array.BYTES_PER_ELEMENT,wordOffset:0,_padding:0},HV=Ly("colors"),Ty=Ly("floatColors"),YV=Ay("colors"),tL=Ay("floatColors"),qV=`struct storageColorsUniforms {
  format: u32,
  wordStride: u32,
  wordOffset: u32,
  _padding: u32
};

@group(0) @binding(auto) var<uniform> storageColors : storageColorsUniforms;
@group(0) @binding(auto) var<storage, read> storageColorsBuffer : array<u32>;

const STORAGE_COLOR_FORMAT_RGBA8UNORM : u32 = ${Nt.RGBA8UNORM}u;
const STORAGE_COLOR_FORMAT_RGBA16FLOAT : u32 = ${Nt.RGBA16FLOAT}u;

fn storageColors_getWordIndex(rowIndex: u32) -> u32 {
  return storageColors.wordOffset + rowIndex * storageColors.wordStride;
}

fn storageColors_readRgba8UnormColor(wordIndex: u32) -> vec4<f32> {
  return unpack4x8unorm(storageColorsBuffer[wordIndex]);
}

fn storageColors_readRgba16FloatColor(wordIndex: u32) -> vec4<f32> {
  let redGreen = unpack2x16float(storageColorsBuffer[wordIndex]);
  let blueAlpha = unpack2x16float(storageColorsBuffer[wordIndex + 1u]);
  return vec4<f32>(redGreen.x, redGreen.y, blueAlpha.x, blueAlpha.y);
}

fn storageColors_readRgba32FloatColor(wordIndex: u32) -> vec4<f32> {
  return vec4<f32>(
    bitcast<f32>(storageColorsBuffer[wordIndex]),
    bitcast<f32>(storageColorsBuffer[wordIndex + 1u]),
    bitcast<f32>(storageColorsBuffer[wordIndex + 2u]),
    bitcast<f32>(storageColorsBuffer[wordIndex + 3u])
  );
}

fn storageColors_readColor(rowIndex: u32) -> vec4<f32> {
  let wordIndex = storageColors_getWordIndex(rowIndex);
  if (storageColors.format == STORAGE_COLOR_FORMAT_RGBA8UNORM) {
    return storageColors_readRgba8UnormColor(wordIndex);
  }
  if (storageColors.format == STORAGE_COLOR_FORMAT_RGBA16FLOAT) {
    return storageColors_readRgba16FloatColor(wordIndex);
  }
  return storageColors_readRgba32FloatColor(wordIndex);
}
`;Cy={name:"floatColors",props:{},uniforms:{},vs:Ty,fs:Ty,source:tL,uniformTypes:J1,defaultUniforms:eL}});var Yu=`precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`;var Iy=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`;function iL(e,t={}){if(e=e?{...e}:e,!e)return sa();if(e.lights)e={...e,...oL(e.lights),lights:void 0};let{useByteColors:r,ambientLight:i,pointLights:n,spotLights:o,directionalLights:s}=e||{};if(!(i||n&&n.length>0||o&&o.length>0||s&&s.length>0))return{...sa(),enabled:0};let c={...sa(),...nL({useByteColors:r,ambientLight:i,pointLights:n,spotLights:o,directionalLights:s})};if(e.enabled!==void 0)c.enabled=e.enabled?1:0;return c}function nL({useByteColors:e,ambientLight:t,pointLights:r=[],spotLights:i=[],directionalLights:n=[]}){let o=Oy(),s=0,a=0,c=0,l=0;for(let f of r){if(s>=$r)break;o[s]={...o[s],color:oa(f,e),position:f.position,attenuation:f.attenuation||[1,0,0]},s++,a++}for(let f of i){if(s>=$r)break;o[s]={...o[s],color:oa(f,e),position:f.position,direction:f.direction,attenuation:f.attenuation||[1,0,0],coneCos:aL(f)},s++,c++}for(let f of n){if(s>=$r)break;o[s]={...o[s],color:oa(f,e),direction:f.direction},s++,l++}if(r.length+i.length+n.length>$r)E.warn(`MAX_LIGHTS exceeded, truncating to ${$r}`)();return{ambientColor:oa(t,e),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:o}}function oL(e){let t={pointLights:[],spotLights:[],directionalLights:[]};for(let r of e||[])switch(r.type){case"ambient":t.ambientLight=r;break;case"directional":t.directionalLights?.push(r);break;case"point":t.pointLights?.push(r);break;case"spot":t.spotLights?.push(r);break;default:}return t}function oa(e={},t){let{color:r=[0,0,0],intensity:i=1}=e;return Hu(r,na(t,!0)).map((o)=>o*i)}function sa(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[0.1,0.1,0.1],lights:Oy()}}function Oy(){return Array.from({length:$r},()=>sL())}function sL(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function aL(e){let t=e.innerConeAngle??0,r=e.outerConeAngle??Math.PI/4;return[Math.cos(t),Math.cos(r)]}var $r=5,rL,Ry;var By=b(()=>{O();rL={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Ry={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[rL,$r]},defaultUniforms:sa(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:Iy,vs:Yu,fs:Yu,getUniforms:iL}});var ky=`layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;
`,Dy=`layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 light_direction, vec3 view_direction, vec3 normal_worldspace, vec3 color) {
  vec3 halfway_direction = normalize(light_direction + view_direction);
  float lambertian = dot(light_direction, normal_worldspace);
  float specular = 0.0;
  if (lambertian > 0.0) {
    float specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, material.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (lambertian * material.diffuse * surfaceColor + specular * floatColors_normalize(material.specularColor)) * color;
}

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 cameraPosition, vec3 position_worldspace, vec3 normal_worldspace) {
  vec3 lightColor = surfaceColor;

  if (material.unlit) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  vec3 view_direction = normalize(cameraPosition - position_worldspace);
  lightColor = material.ambient * surfaceColor * lighting.ambientColor;

  for (int i = 0; i < lighting.pointLightCount; i++) {
    PointLight pointLight = lighting_getPointLight(i);
    vec3 light_position_worldspace = pointLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getPointLightAttenuation(pointLight, distance(light_position_worldspace, position_worldspace));
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, pointLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.spotLightCount; i++) {
    SpotLight spotLight = lighting_getSpotLight(i);
    vec3 light_position_worldspace = spotLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, spotLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.directionalLightCount; i++) {
    DirectionalLight directionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }
  
  return lightColor;
}
`;var Ny=`struct phongMaterialUniforms {
  unlit: u32,
  ambient: f32,
  diffuse: f32,
  shininess: f32,
  specularColor: vec3<f32>,
};

@group(3) @binding(auto) var<uniform> phongMaterial : phongMaterialUniforms;

fn lighting_getLightColor(surfaceColor: vec3<f32>, light_direction: vec3<f32>, view_direction: vec3<f32>, normal_worldspace: vec3<f32>, color: vec3<f32>) -> vec3<f32> {
  let halfway_direction: vec3<f32> = normalize(light_direction + view_direction);
  var lambertian: f32 = dot(light_direction, normal_worldspace);
  var specular: f32 = 0.0;
  if (lambertian > 0.0) {
    let specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, phongMaterial.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (
    lambertian * phongMaterial.diffuse * surfaceColor +
    specular * floatColors_normalize(phongMaterial.specularColor)
  ) * color;
}

fn lighting_getLightColor2(surfaceColor: vec3<f32>, cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32> {
  var lightColor: vec3<f32> = surfaceColor;

  if (phongMaterial.unlit != 0u) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  let view_direction: vec3<f32> = normalize(cameraPosition - position_worldspace);
  lightColor = phongMaterial.ambient * surfaceColor * lighting.ambientColor;

  for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
    let pointLight: PointLight = lighting_getPointLight(i);
    let light_position_worldspace: vec3<f32> = pointLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getPointLightAttenuation(
      pointLight,
      distance(light_position_worldspace, position_worldspace)
    );
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      pointLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
    let spotLight: SpotLight = lighting_getSpotLight(i);
    let light_position_worldspace: vec3<f32> = spotLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      spotLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
    let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }  
  
  return lightColor;
}

fn lighting_getSpecularLightColor(cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32>{
  var lightColor = vec3<f32>(0, 0, 0);
  let surfaceColor = vec3<f32>(0, 0, 0);

  if (lighting.enabled != 0) {
    let view_direction = normalize(cameraPosition - position_worldspace);

    for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
      let pointLight: PointLight = lighting_getPointLight(i);
      let light_position_worldspace: vec3<f32> = pointLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getPointLightAttenuation(
        pointLight,
        distance(light_position_worldspace, position_worldspace)
      );
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        pointLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
      let spotLight: SpotLight = lighting_getSpotLight(i);
      let light_position_worldspace: vec3<f32> = spotLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        spotLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
        let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
        lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
    }
  }
  return lightColor;
}
`;var cL,Mi;var Fy=b(()=>{My();By();cL=[38.25,38.25,38.25],Mi={props:{},name:"gouraudMaterial",bindingLayout:[{name:"gouraudMaterial",group:3}],vs:Dy.replace("phongMaterial","gouraudMaterial"),fs:ky.replace("phongMaterial","gouraudMaterial"),source:Ny.replaceAll("phongMaterial","gouraudMaterial"),defines:{LIGHTING_VERTEX:!0},dependencies:[Ry,Cy],uniformTypes:{unlit:"i32",ambient:"f32",diffuse:"f32",shininess:"f32",specularColor:"vec3<f32>"},defaultUniforms:{unlit:!1,ambient:0.35,diffuse:0.6,shininess:32,specularColor:cL},getUniforms(e){return{...Mi.defaultUniforms,...e}}}});var Ae=b(()=>{bu();I_();Eu();gy();_y();Ey();Sy();Fy()});class qu{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e){if(this.id=e.id||pt("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices){if(!(this.indices.usage&B.INDEX))throw Error("Index buffer must have INDEX usage")}}destroy(){this.indices?.destroy();for(let e of Object.values(this.attributes))e.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function zy(e,t){if(t instanceof qu)return t;let r=Im(t),i=lL(e,r),{attributes:n,bufferLayout:o}=fL(e,r);return new qu({topology:r.topology||"triangle-list",bufferLayout:o,vertexCount:r.vertexCount,indices:i,attributes:n})}function lL(e,t){if(!t.indices)return;let r=t.indices.value;return e.createBuffer({usage:B.INDEX,data:r})}function fL(e,t){let r={};for(let[i,n]of Object.entries(t.attributes)){let o=t.bufferLayout.find((s)=>s.name===i)?.name||Br(i);if(n)r[o]=e.createBuffer({data:n.value,id:`${i}-buffer`})}return{attributes:r,bufferLayout:t.bufferLayout,vertexCount:t.vertexCount}}var Uy=b(()=>{O();Is();Rm();xi()});function Gy(e,t){let r={},i="Values";if(e.attributes.length===0&&!e.varyings?.length)return{"No attributes or varyings":{["Values"]:"N/A"}};for(let n of e.attributes)if(n){let o=`${n.location} ${n.name}: ${n.type}`;r[`in ${o}`]={["Values"]:n.stepMode||"vertex"}}for(let n of e.varyings||[]){let o=`${n.location} ${n.name}`;r[`out ${o}`]={["Values"]:JSON.stringify(n)}}return r}function Vy(e,t,r){if(e.device.type!=="webgl")return;let i=hL(e.device);if(i.flushing)return;if(gL(e)){uL(e,r,i);return}if(t&&pL(t)&&t.handle!==null){if(!i.queuedFramebuffers.includes(t))i.queuedFramebuffers.push(t)}}function uL(e,t,r){if(r.queuedFramebuffers.length===0)return;let i=e.device,{gl:n}=i,o=n.getParameter(36010),s=n.getParameter(36006),[a,c]=e.device.getDefaultCanvasContext().getDrawingBufferSize(),l=$y(t.top,8),f=$y(t.left,8);r.flushing=!0;try{for(let u of r.queuedFramebuffers){let[d,h,p,g,m]=dL({framebuffer:u,targetWidth:a,targetHeight:c,topPx:l,leftPx:f,minimap:t.minimap});n.bindFramebuffer(36008,u.handle),n.bindFramebuffer(36009,null),n.blitFramebuffer(0,0,u.width,u.height,d,h,p,g,16384,9728),l+=m+8}}finally{n.bindFramebuffer(36008,o),n.bindFramebuffer(36009,s),r.flushing=!1}}function dL(e){let{framebuffer:t,targetWidth:r,targetHeight:i,topPx:n,leftPx:o,minimap:s}=e,a=s?Math.max(Math.floor(r/4),1):r,c=s?Math.max(Math.floor(i/4),1):i,l=Math.min(a/t.width,c/t.height),f=Math.max(Math.floor(t.width*l),1),u=Math.max(Math.floor(t.height*l),1),d=o,h=Math.max(i-n-u,0),p=d+f,g=h+u;return[d,h,p,g,u]}function hL(e){return e.userData.__debugFramebufferState||={flushing:!1,queuedFramebuffers:[]},e.userData.__debugFramebufferState}function pL(e){return"colorAttachments"in e}function gL(e){let t=e.props.framebuffer;return!t||t.handle===null}function $y(e,t){if(!e)return t;let r=Number.parseInt(e,10);return Number.isFinite(r)?r:t}function Ii(e,t,r){if(e===t)return!0;if(!r||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!Ii(e[i],t[i],r-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof e==="object"&&typeof t==="object"){let i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(let o of i){if(!t.hasOwnProperty(o))return!1;if(!Ii(e[o],t[o],r-1))return!1}return!0}return!1}class Hn{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find((t)=>t.name===e)||null}getAttributeNamesForBuffer(e){return yi(e)}mergeBufferLayouts(e,t){let r=[...e];for(let i of t){let n=r.findIndex((o)=>o.name===i.name);if(n<0)r.push(i);else r[n]=i}return r}}var Wy=b(()=>{O()});function jy(e,t){let r=qf(e),i=t.slice();return i.sort((n,o)=>{let s=Ms(yi(n).map((c)=>r[c])),a=Ms(yi(o).map((c)=>r[c]));return s-a}),i}var Hy=b(()=>{O()});function Ri(e,t){if(!e||!t.some((i)=>i.bindingLayout?.length))return e;let r={...e,bindings:e.bindings.map((i)=>({...i}))};if("attributes"in(e||{}))r.attributes=e?.attributes||[];for(let i of t)for(let n of i.bindingLayout||[])for(let o of mL(n.name)){let s=r.bindings.find((a)=>a.name===o);if(s?.group===0)s.group=n.group;if(s&&n.visibility!==void 0)s.visibility=n.visibility}return r}function Yy(e,t,r=[]){if(!e)return t;if(!t)return e;return{...e,attributes:e.attributes.length?xL(e.attributes,t.attributes.filter((i)=>r.includes(i.name))):t.attributes,bindings:yL(e.bindings,t.bindings)}}function Yn(e){return Boolean(e.uniformTypes&&!_L(e.uniformTypes))}function qy(e){let t=[];for(let r of e){let i=Gn(r),n=new Set([r.vs,r.fs].flatMap((s)=>s?$n(s).filter((a)=>a.isStd140).map((a)=>a.blockName):[])),o=n.has(i)?i:n.size===1?n.values().next().value:void 0;if(Yn(r)&&o)t.push({name:o,uniformTypes:r.uniformTypes})}return t}function aa(e,t){let r=[],i=new Set;for(let n of[...e||[],...t||[]])if(!i.has(n.name))i.add(n.name),r.push(n);return r}function mL(e){let t=new Set([e,`${e}Uniforms`]);if(!e.endsWith("Uniforms"))t.add(`${e}Sampler`);return[...t]}function _L(e){for(let t in e)return!1;return!0}function yL(e,t){let r=e.map((o)=>({...o})),i=new Set(e.map((o)=>o.name)),n=new Set(e.map((o)=>`${o.group}:${o.location}`));for(let o of t){let s=`${o.group}:${o.location}`;if(!i.has(o.name)&&!n.has(s))r.push({...o})}return r}function xL(e,t){let r=e.map((o)=>({...o})),i=new Map(e.map((o)=>[o.name,o])),n=new Map(e.map((o)=>[o.location,o]));for(let o of t){let s=i.get(o.name);if(s){if(s.type!==o.type||s.location!==o.location)throw Error(`Shader attribute "${o.name}" conflicts with its inferred type or location`);continue}let a=n.get(o.location);if(a)throw Error(`Shader attributes "${a.name}" and "${o.name}" both use location ${o.location}`);r.push({...o})}return r}var Zu=b(()=>{Ae()});function Zy(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xy(e){if(Array.isArray(e))return e.length===0||typeof e[0]==="number";return!1}function qn(e){return Zy(e)||Xy(e)}var Xu=()=>{};function bL(e){return qn(e)||typeof e==="number"||typeof e==="boolean"}function Ky(e,t={}){let r={bindings:{},uniforms:{}};return Object.keys(e).forEach((i)=>{let n=e[i];if(Object.prototype.hasOwnProperty.call(t,i)||bL(n))r.uniforms[i]=n;else r.bindings[i]=n}),r}var Qy=b(()=>{Xu()});class Xn{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,t){Object.assign(this.options,t);let r=Nr(Object.values(e).filter(vL));for(let i of r)e[i.name]=i;E.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[i,n]of Object.entries(e))if(n){if(this._addModule(n),n.name&&i!==n.name&&!this.options.disableWarnings)E.warn(`Module name: ${i} vs ${n.name}`)()}}destroy(){}setProps(e){if(e.bindings)Object.assign(this.directBindings,e.bindings);for(let t of Object.keys(e)){if(t==="bindings")continue;let r=t,i=e[r]||{},n=this.modules[r];if(!n){if(!this.options.disableWarnings)E.warn(`Module ${t} not found`)()}else{let o=this.moduleUniforms[r],s=this.moduleBindings[r],a=n.getUniforms?.(i,o)||i,{uniforms:c,bindings:l}=Ky(a,n.uniformTypes);this.moduleUniforms[r]=Jy(o,c,n.uniformTypes),this.moduleBindings[r]={...s,...l}}}}getModules(){return Object.values(this.modules)}addModules(e){let t=Nr(e);for(let r of t){let i=r.name;if(!this.modules[i])this.modules[i]=r,this._addModule(r)}}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){let t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){let e={};for(let[t,r]of Object.entries(this.moduleUniforms))for(let[i,n]of Object.entries(r))e[`${t}.${i}`]={type:this.modules[t].uniformTypes?.[i],value:String(n)};return e}_addModule(e){let t=e.name;this.moduleUniforms[t]=Jy({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}}function Jy(e={},t={},r={}){let i={...e};for(let[n,o]of Object.entries(t))if(o!==void 0)i[n]=Ku(e[n],o,r[n]);return i}function Ku(e,t,r){if(!r||typeof r==="string")return Zn(t);if(Array.isArray(r)){if(Qu(t)||!Array.isArray(t))return Zn(t);let s=Array.isArray(e)&&!Qu(e)?[...e]:[],a=s.slice();for(let c=0;c<t.length;c++){let l=t[c];if(l!==void 0)a[c]=Ku(s[c],l,r[0])}return a}if(!Ju(t))return Zn(t);let i=r,n=Ju(e)?e:{},o={...n};for(let[s,a]of Object.entries(t))if(a!==void 0)o[s]=Ku(n[s],a,i[s]);return o}function Zn(e){if(ArrayBuffer.isView(e))return Array.prototype.slice.call(e);if(Array.isArray(e)){if(Qu(e))return e.slice();return e.map((r)=>r===void 0?void 0:Zn(r))}if(Ju(e))return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,r===void 0?void 0:Zn(r)]));return e}function Qu(e){return ArrayBuffer.isView(e)||Array.isArray(e)&&(e.length===0||typeof e[0]==="number")}function Ju(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function vL(e){return Boolean(e?.dependencies)}var ed=b(()=>{O();Ae();Qy()});function td(e){return e!==null&&typeof e==="object"&&"buffer"in e}function EL(e){return e instanceof we?e.buffer:e}function ex(e){return{buffer:EL(e.buffer),offset:e.offset,size:e.size}}var wL,we;var rd=b(()=>{O();xi();wL=B.DEBUG_DATA_MAX_LENGTH;we=class we{device;id;ready;usage;props;isReady=!0;destroyed=!1;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_ownsBuffer;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,t){let{debugData:r=!1,buffer:i,ownsBuffer:n=!0,...o}=t;if(i&&i.device!==e)throw Error("DynamicBuffer adopted buffers must belong to the supplied device");if(i&&(o.byteLength!==void 0||o.data!==void 0))throw Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");let s=t.id||i?.id||pt("dynamic-buffer"),a={...o,id:s,usage:o.usage??i?.usage,indexType:o.indexType??i?.indexType};if((a.usage||0)&B.INDEX&&!a.indexType){if(o.data instanceof Uint32Array)a.indexType="uint32";else if(o.data instanceof Uint16Array)a.indexType="uint16";else if(o.data instanceof Uint8Array)a.indexType="uint8"}if(delete a.data,delete a.byteOffset,this.device=e,this.id=s,this.props=a,this.usage=a.usage||0,this._debugDataEnabled=Boolean(r),this._maxDebugDataByteLength=typeof r==="object"&&r.maxByteLength!==void 0?r.maxByteLength:wL,this._ownsBuffer=n,this._buffer=i??this.device.createBuffer({...o,id:s}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data)this._writeDebugData(o.data,o.byteOffset||0)}write(e,t=0){this._buffer.write(e,t),this._touch(),this._writeDebugData(e,t)}async mapAndWriteAsync(e,t=0,r=this.byteLength-t){let i=null;if(await this._buffer.mapAndWriteAsync(async(n,o)=>{await e(n,o),i=new Uint8Array(n.slice(0,r))},t,r),this._touch(),i)this._writeDebugData(i,t)}async readAsync(e=0,t=this.byteLength-e){let r=await this._buffer.readAsync(e,t);if(this._writeDebugData(r,e))this._touch();return r}async mapAndReadAsync(e,t=0,r=this.byteLength-t){let i=null,n=await this._buffer.mapAndReadAsync(async(o,s)=>(i=new Uint8Array(o.slice(0)),await e(o,s)),t,r);if(i&&this._writeDebugData(i,t))this._touch();return n}resize(e){let{byteLength:t,preserveData:r=!1}=e;if(t===this.byteLength)return!1;let i=Math.min(e.copyByteLength??Math.min(this.byteLength,t),this.byteLength,t),n=this._buffer,o=this.debugData.slice(0),{data:s,byteOffset:a,...c}=this.props,l=this.device.createBuffer({...c,byteLength:t});if(r&&i>0)this._copyBufferContents(n,l,i);if(this._buffer=l,this._resetDebugData(t),r&&o.byteLength>0)this._writeDebugData(o,0);if(this._ownsBuffer)n.destroy();return this._ownsBuffer=!0,this.generation++,this._touch(),!0}ensureSize(e,t){if(e<=this.byteLength)return!1;return this.resize({byteLength:e,preserveData:t?.preserveData})}getBinding(e){if(e?.offset===void 0&&e?.size===void 0)return this._buffer;return{buffer:this._buffer,offset:e?.offset,size:e?.size}}destroy(){if(!this.destroyed){if(this._ownsBuffer)this._buffer.destroy();this.destroyed=!0,this.debugData=new ArrayBuffer(0)}}_copyBufferContents(e,t,r){let i=this.device.type==="webgpu"?Math.ceil(r/4)*4:r,n=this.device.createCommandEncoder();n.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:t,size:i}),this.device.submit(n.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,t){if(!this._debugDataEnabled||this.debugData.byteLength===0||t>=this.debugData.byteLength)return!1;let r=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),i=new Uint8Array(this.debugData),n=Math.min(r.byteLength,i.byteLength-t);return i.set(r.subarray(0,n),t),n>0}}});function Kn(e){return e!==null&&typeof e==="object"&&"resolveTextureBinding"in e&&typeof e.resolveTextureBinding==="function"}function PL(e){return e?.type==="texture"||e?.type==="external-texture"}function tx(e,t,r){let i=Cs(e,t,{ignoreWarnings:!0});if(PL(i))return i;return e.bindings.length===0&&r?.fallbackGroup!==void 0?{type:"texture",name:t,group:r.fallbackGroup,location:0}:null}var rx=b(()=>{O()});function nd(e,t){if(e.shaderLanguage!==void 0&&e.shaderLanguage!==t)return!1;return t==="glsl"?"assembleGLSLShaderPair"in e&&typeof e.assembleGLSLShaderPair==="function":("assembleWGSLShader"in e)&&typeof e.assembleWGSLShader==="function"}function LL(e,t){if(!e||Object.keys(t).length===0)return e;return{...e,attributes:e.attributes.map((r)=>{let i=r.name.startsWith("_luma_")?r.name.slice(6):null;return i&&t[i]?{...r,name:i}:r})}}function AL(e,t,r){if(Kn(t)){let i=tx(r,e,{fallbackGroup:0});return i?t.resolveTextureBinding(i):null}if(t instanceof we)return t.buffer;if(td(t))return ex(t);return t}function CL(e){return e&&!ix(e)?e:null}function ML(e){return e&&ix(e)?e:void 0}function ix(e){return TL.includes(e)}function IL(e){return{type:e.type,shaderLanguage:e.info.shadingLanguage,shaderLanguageVersion:e.info.shadingLanguageVersion,gpu:e.info.gpu,limits:e.limits,features:e.features}}var mt=2,SL=1e4,id="render pipeline initialization failed",TL,X;var od=b(()=>{O();Ae();Uy();Wy();Hy();Zu();xi();ed();rd();rx();TL=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"];X=class X{static defaultProps={...He.defaultProps,source:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],geometry:null,indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:fe.getDefaultShaderAssembler("glsl"),debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;material=null;_uniformStore;_attributeInfos={};_gpuGeometry=null;props;_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_needsRedraw="initializing";_drawBlockedReason=!1;_destroyed=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,t){let r=X.defaultProps.shaderAssembler,i=t.vertexCount!==void 0;this.props={...X.defaultProps,...t,shaderAssembler:t.shaderAssembler??(nd(r,e.info.shadingLanguage)?r:fe.getDefaultShaderAssembler(e.info.shadingLanguage))},this._vertexCountSet=i,t=this.props,this.id=t.id||pt("model"),this.device=e,Object.assign(this.userData,t.userData),this.material=t.material||null;let n=IL(e),o=zn(this.props.plugins,n.shaderLanguage),s=Un(this.props.modules,o.modules),a=Object.fromEntries(s.map((d)=>[d.name,d])),c=t.shaderInputs||new Xn(a,{disableWarnings:this.props.disableWarnings});if(t.shaderInputs&&o.modules.length>0)c.addModules(o.modules);this.setShaderInputs(c);let l=aa(this.props.modules,c.getModules()),f={...o.defines,...this.props.defines};if(this.device.type==="webgl")this.props._uniformBlockLayouts=qy(l);if(this.props.shaderLayout=Ri(this.props.shaderLayout,l)||null,this.device.type==="webgpu"&&this.props.source){let d=this.props.shaderAssembler;Xt(nd(d,"wgsl"));let{source:h,getUniforms:p,bindingTable:g,shaderLayout:m}=d.assembleWGSLShader({platformInfo:n,...this.props,modules:l,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.source=h,this._getModuleUniforms=p,this._bindingTable=g;let x=m??e.getShaderLayout?.(this.source),y=LL(x,o.vertexInputs),_=Yy(this.props.shaderLayout,y,Object.keys(o.vertexInputs));this.props.shaderLayout=Ri(_||null,l)||null}else{let d=this.props.shaderAssembler;Xt(nd(d,"glsl"));let{vs:h,fs:p,getUniforms:g}=d.assembleGLSLShaderPair({platformInfo:n,...this.props,modules:l,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.vs=h,this.fs=p,this._getModuleUniforms=g,this._bindingTable=[]}if(this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this._depthStencilAttachmentFormat=this.props.depthStencilAttachmentFormat,t.geometry)this.setGeometry(t.geometry);if(this.pipelineFactory=t.pipelineFactory||Mr.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Ir.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=e.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry)this._setGeometryAttributes(this._gpuGeometry);if("isInstanced"in t)this.isInstanced=t.isInstanced;if(t.instanceCount)this.setInstanceCount(t.instanceCount);if(t.vertexCount)this.setVertexCount(t.vertexCount);if(t.indexBuffer)this.setIndexBuffer(t.indexBuffer);if(t.attributes)this.setAttributes(t.attributes);if(t.constantAttributes)this.setConstantAttributes(t.constantAttributes);if(t.bindings)this.setBindings(t.bindings);if(t.transformFeedback)this.transformFeedback=t.transformFeedback}destroy(){if(!this._destroyed){if(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs)this.shaderFactory.release(this.pipeline.fs);this._uniformStore.destroy(),this._gpuGeometry?.destroy(),this._destroyed=!0}}needsRedraw(){if(this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp)this.setNeedsRedraw("contents of bound textures or buffers updated");let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.material?.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e){if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return E.info(mt,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;let t=this._areBindingsLoading();if(t)return E.info(mt,`>>> DRAWING ABORTED ${this.id}: ${t} not loaded`)(),!1;this._syncAttachmentFormats(e);try{if(e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu")this.updateShaderInputs(),this.material?.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline();else this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let r,i=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),i=this.pipeline.isErrored,i)E.info(mt,`>>> DRAWING ABORTED ${this.id}: ${id}`)(),r=!1;else{let n=this.vertexArray.getDrawValidationError();if(n)E.info(mt,`>>> DRAWING ABORTED ${this.id}: ${n}`)(),this._drawBlockedReason=n,r=!1;else{let o=this._getCurrentShaderLayout(),s=this._getBindings(o),a=this._getBindGroups(o,s),{indexBuffer:c}=this.vertexArray,l=c?this.indexCount??(this._vertexCountSet?this.vertexCount:c.byteLength/(c.indexType==="uint32"?4:2)):void 0;e.setPipeline(this.pipeline),e.setBindings(a,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),r=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:l,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd()}if(this._logFramebuffer(e),r)this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1;else if(i)this._needsRedraw=id,this._drawBlockedReason=id;else if(this._drawBlockedReason)this._needsRedraw=this._drawBlockedReason;else this._needsRedraw="waiting for resource initialization";return r}setGeometry(e){this._gpuGeometry?.destroy();let t=e&&zy(this.device,e);if(t){this.setTopology(t.topology||"triangle-list");let r=new Hn(this.bufferLayout);if(this.bufferLayout=r.mergeBufferLayouts(t.bufferLayout,this.bufferLayout),this.vertexArray)this._setGeometryAttributes(t)}this._gpuGeometry=t}setTopology(e){if(e!==this.topology)this.topology=e,this._setPipelineNeedsUpdate("topology")}setBufferLayout(e){let t=new Hn(this.bufferLayout),r=this._gpuGeometry?t.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e;if(Ii(r,this.bufferLayout,-1))return;if(this.bufferLayout=r,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry)this._setGeometryAttributes(this._gpuGeometry)}setParameters(e){if(!Ii(e,this.parameters,2))this.parameters=e,this._setPipelineNeedsUpdate("parameters")}setInstanceCount(e){if(this.instanceCount=e,this.isInstanced===void 0&&e>0)this.isInstanced=!0;this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new mi(this.device,this.shaderInputs.modules);for(let[t,r]of Object.entries(this.shaderInputs.modules))if(Yn(r)&&!this.material?.ownsModule(t)){let i=this._uniformStore.getManagedUniformBuffer(t);this.bindings[`${t}Uniforms`]=i}this.setNeedsRedraw("shaderInputs")}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw("shaderInputs")}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){let t=e instanceof we?e.buffer:e;this.indexBuffer=t,this._dynamicIndexBufferSource=e instanceof we?{source:e,generation:e.generation}:null,this.vertexArray.setIndexBuffer(t),this.setNeedsRedraw("indexBuffer")}setAttributes(e,t){this._drawBlockedReason=!1;let r=t?.disableWarnings??this.props.disableWarnings;if(e.indices)E.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)();this.bufferLayout=jy(this.pipeline.shaderLayout,this.bufferLayout);let i=new Hn(this.bufferLayout);for(let[n,o]of Object.entries(e)){let s=o instanceof we?o.buffer:o,a=i.getBufferLayout(n);if(!a){if(!r)E.warn(`Model(${this.id}): Missing layout for buffer "${n}".`)();continue}let c=i.getAttributeNamesForBuffer(a),l=!1;for(let f of c){let u=this._attributeInfos[f];if(u){let d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(u.bufferName):u.location;if(d===null){if(!r)E.warn(`Model(${this.id}): Missing vertex array slot for buffer "${u.bufferName}".`)();continue}if(this.vertexArray.setBuffer(d,s),o instanceof we)this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation};else delete this._dynamicAttributeBufferSources[d];l=!0}}if(!l&&!r)E.warn(`Model(${this.id}): Ignoring buffer "${s.id}" for unknown attribute "${n}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,t){for(let[r,i]of Object.entries(e)){let n=this._attributeInfos[r];if(n)this.vertexArray.setConstantWebGL(n.location,i);else if(!(t?.disableWarnings??this.props.disableWarnings))E.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${r}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(Kn(e)&&!e.isReady)return e.id;for(let e of Object.values(this.material?.bindings||{}))if(Kn(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){let t={};for(let[r,i]of Object.entries(this.bindings)){let n=AL(r,i,e);if(n)t[r]=n}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){let r=e.bindings.length?Or(e,t):{0:t};if(!this.material)return r;for(let[i,n]of Object.entries(this.material.getBindingsByGroup(e))){let o=Number(i);r[o]={...r[o]||{},...n}}return r}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){let e=0;if(this._dynamicIndexBufferSource)e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp);for(let t of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,t.source.updateTimestamp);for(let t of Object.values(this.bindings))if(t instanceof Lr)e=Math.max(e,t.texture.updateTimestamp);else if(t instanceof B||t instanceof z||t instanceof wn)e=Math.max(e,t.updateTimestamp);else if(t instanceof we)e=Math.max(e,t.updateTimestamp);else if(Kn(t))e=t.isReady?Math.max(e,t.updateTimestamp):1/0;else if(td(t))e=Math.max(e,t.buffer instanceof we?t.buffer.updateTimestamp:t.buffer.updateTimestamp);return Math.max(e,this.material?.getBindingsUpdateTimestamp()||0)}_setGeometryAttributes(e){let t={...e.attributes};for(let[r]of Object.entries(t))if(!this.pipeline.shaderLayout.attributes.find((i)=>i.name===r)&&r!=="positions")delete t[r];this.vertexCount=e.vertexCount,this._vertexCountSet=!0,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(t,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw("geometry attributes")}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,t=null;if(this.pipeline)E.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,t=this.pipeline.fs;this._pipelineNeedsUpdate=!1;let r=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),i=null;if(this.source)i=r;else if(this.fs)i=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.source||this.fs,debugShaders:this.props.debugShaders});if(this.pipeline=this.pipelineFactory.createRenderPipeline({...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat,topology:this.topology,parameters:this.parameters,bindGroups:void 0,vs:r,fs:i}),this._attributeInfos=In(this.pipeline.shaderLayout,this.bufferLayout),e)this.shaderFactory.release(e);if(t&&t!==e)this.shaderFactory.release(t)}return this.pipeline}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=E.level>3?0:SL;if(E.level<2||Date.now()-this._lastLogTime<e)return;this._lastLogTime=Date.now(),this._logOpen=!0,E.group(mt,`>>> DRAWING MODEL ${this.id}`,{collapsed:E.level<=2})()}_logDrawCallEnd(){if(this._logOpen){let e=Gy(this.pipeline.shaderLayout,this.id);E.table(mt,e)();let t=this.shaderInputs.getDebugTable();E.table(mt,t)();let r=this._getAttributeDebugTable();E.table(mt,this._attributeInfos)(),E.table(mt,r)(),E.groupEnd(mt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;let r=e.props.framebuffer;Vy(e,r,{id:r?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[t,r]of Object.entries(this._attributeInfos)){let i=this.vertexArray.attributes[r.location];e[r.location]={name:t,type:r.shaderType,values:i?this._getBufferOrConstantValues(i,r.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){let{indexBuffer:t}=this.vertexArray,r=t.indexType==="uint32"?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:"indices",type:t.indexType,values:r.toString()}}return e}_getBufferOrConstantValues(e,t){let r=ae.getTypedArrayConstructor(t);return(e instanceof B?new r(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;let t={};for(let[r,i]of Object.entries(e))if(!this.material.ownsBinding(r))t[r]=i;return t}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){let e=this._dynamicIndexBufferSource.source.buffer;this.indexBuffer=e,this.vertexArray.setIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(let[e,t]of Object.entries(this._dynamicAttributeBufferSources))if(t.generation!==t.source.generation)this.vertexArray.setBuffer(Number(e),t.source.buffer),t.generation=t.source.generation,this.setNeedsRedraw("dynamic attribute buffer")}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;let t=e.framebuffer||e.props.framebuffer,r=e.props,i=r.colorAttachmentFormats??t?.colorAttachments?.map((o)=>CL(o?.texture?.format)),n=r.depthStencilAttachmentFormat===!1?void 0:r.depthStencilAttachmentFormat??ML(t?.depthStencilAttachment?.texture?.format);if(!Ii(this._colorAttachmentFormats,i,1)||this._depthStencilAttachmentFormat!==n)this._colorAttachmentFormats=i,this._depthStencilAttachmentFormat=n,this._setPipelineNeedsUpdate("attachment formats")}}});var RL=35980,OL=35981,ue;var nx=b(()=>{O();Ae();od();ue=class ue{device;model;transformFeedback;static defaultProps={...X.defaultProps,feedbackBufferMode:"separate",outputs:void 0,feedbackBuffers:void 0};static isSupported(e){return e?.info?.type==="webgl"}constructor(e,t=ue.defaultProps){if(!ue.isSupported(e))throw Error("BufferTransform not yet implemented on WebGPU");this.device=e,this.model=new X(this.device,{id:t.id||"buffer-transform-model",fs:t.fs||$u(),topology:t.topology||"point-list",varyings:t.outputs||t.varyings,...t,bufferMode:t.bufferMode||(t.feedbackBufferMode==="interleaved"?RL:OL)}),this.transformFeedback=this.device.createTransformFeedback({layout:this.model.pipeline.shaderLayout,buffers:t.feedbackBuffers}),this.model.setTransformFeedback(this.transformFeedback)}destroy(){if(this.model)this.model.destroy()}delete(){this.destroy()}run(e){if(e?.inputBuffers)this.model.setAttributes(e.inputBuffers);if(e?.outputBuffers)this.transformFeedback.setBuffers(e.outputBuffers);let t=this.device.beginRenderPass({discard:!0,...e});this.model.draw(t),t.end()}getBuffer(e){return this.transformFeedback.getBuffer(e)}readAsync(e){let t=this.getBuffer(e);if(!t)throw Error("BufferTransform#getBuffer");if(t instanceof B)return t.readAsync();let{buffer:r,byteOffset:i=0,byteLength:n=r.byteLength}=t;return r.readAsync(i,n)}}});function kL(e){return{type:e.type,shaderLanguage:e.info.shadingLanguage,shaderLanguageVersion:e.info.shadingLanguageVersion,gpu:e.info.gpu,limits:e.limits,features:e.features}}var sd=2,BL=1e4,Fe;var ox=b(()=>{O();Ae();Xu();ed();Zu();xi();Fe=class Fe{static defaultProps={...Jt.defaultProps,id:"unnamed",handle:void 0,userData:{},source:"",modules:[],defines:{},plugins:[],bindings:void 0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,shaderAssembler:fe.getDefaultShaderAssembler("wgsl"),debugShaders:void 0};device;id;pipelineFactory;shaderFactory;userData={};bindings={};pipeline;source;shader;shaderInputs;_uniformStore;_pipelineNeedsUpdate="newly created";_getModuleUniforms;props;_destroyed=!1;constructor(e,t){if(e.type!=="webgpu")throw Error("Computation is only supported in WebGPU");this.props={...Fe.defaultProps,...t},t=this.props,this.id=t.id||pt("model"),this.device=e,Object.assign(this.userData,t.userData);let r=kL(e),i=zn(this.props.plugins,r.shaderLanguage);if(Object.keys(i.vertexInputs).length>0||Object.keys(i.varyings).length>0)throw Error("Computation does not support ShaderPlugin vertex inputs or varyings");let n=Un(this.props.modules,i.modules),o=Object.fromEntries(n.map((h)=>[h.name,h]));if(this.shaderInputs=t.shaderInputs||new Xn(o),t.shaderInputs&&i.modules.length>0)this.shaderInputs.addModules(i.modules);this.setShaderInputs(this.shaderInputs);let s=aa(this.props.modules,this.shaderInputs?.getModules()),a={...i.defines,...this.props.defines};this.props.shaderLayout=Ri(this.props.shaderLayout,s)||null,this.pipelineFactory=t.pipelineFactory||Mr.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Ir.getDefaultShaderFactory(this.device);let c=this.props.shaderAssembler;Xt(c instanceof Dt);let{source:l,getUniforms:f,shaderLayout:u}=c.assembleWGSLShader({platformInfo:r,...this.props,modules:s,defines:a,scanVertexAttributes:!1,pluginInjections:i.injections});this.source=l,this._getModuleUniforms=f;let d=u??e.getShaderLayout?.(this.source,{scanVertexAttributes:!1});if(this.props.shaderLayout=Ri(this.props.shaderLayout||d||null,s)||null,this.pipeline=this._updatePipeline(),t.bindings)this.setBindings(t.bindings)}destroy(){if(this._destroyed)return;this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.shader),this._uniformStore.destroy(),this._destroyed=!0}predraw(e){this.updateShaderInputs(e)}dispatch(e,t,r,i){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatch(t,r,i)}finally{this._logDrawCallEnd()}}dispatchIndirect(e,t,r=0){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatchIndirect(t,r)}finally{this._logDrawCallEnd()}}_setPipeline(e){this.pipeline=this._updatePipeline(),this.pipeline.setBindings(this.bindings),e.setPipeline(this.pipeline),e.setBindings({})}setVertexCount(e){}setInstanceCount(e){}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new mi(this.device,this.shaderInputs.modules);for(let[t,r]of Object.entries(this.shaderInputs.modules))if(Yn(r)){let i=this._uniformStore.getManagedUniformBuffer(t);this.bindings[`${t}Uniforms`]=i}}setShaderModuleProps(e){let t=this._getModuleUniforms(e),r=Object.keys(t).filter((n)=>{let o=t[n];return!qn(o)&&typeof o!=="number"&&typeof o!=="boolean"}),i={};for(let n of r)i[n]=t[n],delete t[n]}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e)}setBindings(e){Object.assign(this.bindings,e)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate=this._pipelineNeedsUpdate||e}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null;if(this.pipeline)E.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.shader;if(this._pipelineNeedsUpdate=!1,this.shader=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"compute",source:this.source,debugShaders:this.props.debugShaders}),this.pipeline=this.pipelineFactory.createComputePipeline({...this.props,shader:this.shader}),e)this.shaderFactory.release(e)}return this.pipeline}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=E.level>3?0:BL;if(E.level<2||Date.now()-this._lastLogTime<e)return;this._lastLogTime=Date.now(),this._logOpen=!0,E.group(sd,`>>> DRAWING MODEL ${this.id}`,{collapsed:E.level<=2})()}_logDrawCallEnd(){if(this._logOpen){let e=this.shaderInputs.getDebugTable();E.table(sd,e)(),E.groupEnd(sd)(),this._logOpen=!1}}_drawCount=0;_getBufferOrConstantValues(e,t){let r=ae.getTypedArrayConstructor(t);return(e instanceof B?new r(e.debugData):e).toString()}}});var H=b(()=>{x_();od();nx();Is();rd();ox()});function Qb(e=!0){let t=HTMLCanvasElement.prototype;if(!e&&t.originalGetContext){t.getContext=t.originalGetContext,t.originalGetContext=void 0;return}t.originalGetContext=t.getContext,t.getContext=function(r,i){if(r==="webgl"||r==="experimental-webgl"){let n=this.originalGetContext("webgl2",i);if(n instanceof HTMLElement)NM(n);return n}return this.originalGetContext(r,i)}}function NM(e){e.getExtension("EXT_color_buffer_float");let t={...OM,WEBGL_disjoint_timer_query:e.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:BM(e),OES_vertex_array_object:kM(e),ANGLE_instanced_arrays:DM(e)},r=e.getExtension.bind(e);e.getExtension=function(n){let o=r(n);if(o)return o;if(n in t)return t[n];return null};let i=e.getSupportedExtensions;e.getSupportedExtensions=function(){return(i.apply(e)||[])?.concat(Object.keys(t))}}var OM,BM=(e)=>({drawBuffersWEBGL(t){return e.drawBuffers(t)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),kM=(e)=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return e.createVertexArray()},deleteVertexArrayOES(t){return e.deleteVertexArray(t)},isVertexArrayOES(t){return e.isVertexArray(t)},bindVertexArrayOES(t){return e.bindVertexArray(t)}}),DM=(e)=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...t){return e.drawArraysInstanced(...t)},drawElementsInstancedANGLE(...t){return e.drawElementsInstanced(...t)},vertexAttribDivisorANGLE(...t){return e.vertexAttribDivisor(...t)}});var Jb=b(()=>{OM={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}}});async function t0(){if(!tc){uh();return}await tc.load()}function r0(e,t){if(!tc)return uh(),e;return tc.makeDebugContext(e,t)}async function i0(e){if(!fh){uh();return}await fh.load(e)}function n0(e){return fh?.initialize(e)||null}function uh(){if(!e0)e0=!0,E.warn("Import @luma.gl/webgl/debug before enabling WebGL debugging.")()}var tc=null,fh=null,e0=!1;var dh=b(()=>{O()});function hh(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ee(e,t,r){return t[e]!==void 0?t[e]:r[e]}var vo,re=(e,t,r)=>t?e.enable(r):e.disable(r),o0=(e,t,r)=>e.hint(r,t),Ve=(e,t,r)=>e.pixelStorei(r,t),s0=(e,t,r)=>{let i=r===36006?36009:36008;return e.bindFramebuffer(i,t)},bo=(e,t,r)=>{let n={[34964]:34962,[36662]:36662,[36663]:36663,[35053]:35051,[35055]:35052}[r];e.bindBuffer(n,t)},a0,c0,ph,Lt=(e,t)=>e.isEnabled(t),gh,l0;var mh=b(()=>{vo={[3042]:!1,[32773]:new Float32Array([0,0,0,0]),[32777]:32774,[34877]:32774,[32969]:1,[32968]:0,[32971]:1,[32970]:0,[3106]:new Float32Array([0,0,0,0]),[3107]:[!0,!0,!0,!0],[2884]:!1,[2885]:1029,[2929]:!1,[2931]:1,[2932]:513,[2928]:new Float32Array([0,1]),[2930]:!0,[3024]:!0,[35725]:null,[36006]:null,[36007]:null,[34229]:null,[34964]:null,[2886]:2305,[33170]:4352,[2849]:1,[32823]:!1,[32824]:0,[10752]:0,[32926]:!1,[32928]:!1,[32938]:1,[32939]:!1,[3089]:!1,[3088]:new Int32Array([0,0,1024,1024]),[2960]:!1,[2961]:0,[2968]:4294967295,[36005]:4294967295,[2962]:519,[2967]:0,[2963]:4294967295,[34816]:519,[36003]:0,[36004]:4294967295,[2964]:7680,[2965]:7680,[2966]:7680,[34817]:7680,[34818]:7680,[34819]:7680,[2978]:[0,0,1024,1024],[36389]:null,[36662]:null,[36663]:null,[35053]:null,[35055]:null,[35723]:4352,[36010]:null,[35977]:!1,[3333]:4,[3317]:4,[37440]:!1,[37441]:!1,[37443]:37444,[3330]:0,[3332]:0,[3331]:0,[3314]:0,[32878]:0,[3316]:0,[3315]:0,[32877]:0};a0={[3042]:re,[32773]:(e,t)=>e.blendColor(...t),[32777]:"blendEquation",[34877]:"blendEquation",[32969]:"blendFunc",[32968]:"blendFunc",[32971]:"blendFunc",[32970]:"blendFunc",[3106]:(e,t)=>e.clearColor(...t),[3107]:(e,t)=>e.colorMask(...t),[2884]:re,[2885]:(e,t)=>e.cullFace(t),[2929]:re,[2931]:(e,t)=>e.clearDepth(t),[2932]:(e,t)=>e.depthFunc(t),[2928]:(e,t)=>e.depthRange(...t),[2930]:(e,t)=>e.depthMask(t),[3024]:re,[35723]:o0,[35725]:(e,t)=>e.useProgram(t),[36007]:(e,t)=>e.bindRenderbuffer(36161,t),[36389]:(e,t)=>e.bindTransformFeedback?.(36386,t),[34229]:(e,t)=>e.bindVertexArray(t),[36006]:s0,[36010]:s0,[34964]:bo,[36662]:bo,[36663]:bo,[35053]:bo,[35055]:bo,[2886]:(e,t)=>e.frontFace(t),[33170]:o0,[2849]:(e,t)=>e.lineWidth(t),[32823]:re,[32824]:"polygonOffset",[10752]:"polygonOffset",[35977]:re,[32926]:re,[32928]:re,[32938]:"sampleCoverage",[32939]:"sampleCoverage",[3089]:re,[3088]:(e,t)=>e.scissor(...t),[2960]:re,[2961]:(e,t)=>e.clearStencil(t),[2968]:(e,t)=>e.stencilMaskSeparate(1028,t),[36005]:(e,t)=>e.stencilMaskSeparate(1029,t),[2962]:"stencilFuncFront",[2967]:"stencilFuncFront",[2963]:"stencilFuncFront",[34816]:"stencilFuncBack",[36003]:"stencilFuncBack",[36004]:"stencilFuncBack",[2964]:"stencilOpFront",[2965]:"stencilOpFront",[2966]:"stencilOpFront",[34817]:"stencilOpBack",[34818]:"stencilOpBack",[34819]:"stencilOpBack",[2978]:(e,t)=>e.viewport(...t),[34383]:re,[10754]:re,[12288]:re,[12289]:re,[12290]:re,[12291]:re,[12292]:re,[12293]:re,[12294]:re,[12295]:re,[3333]:Ve,[3317]:Ve,[37440]:Ve,[37441]:Ve,[37443]:Ve,[3330]:Ve,[3332]:Ve,[3331]:Ve,[3314]:Ve,[32878]:Ve,[3316]:Ve,[3315]:Ve,[32877]:Ve,framebuffer:(e,t)=>{let r=t&&"handle"in t?t.handle:t;return e.bindFramebuffer(36160,r)},blend:(e,t)=>t?e.enable(3042):e.disable(3042),blendColor:(e,t)=>e.blendColor(...t),blendEquation:(e,t)=>{let r=typeof t==="number"?[t,t]:t;e.blendEquationSeparate(...r)},blendFunc:(e,t)=>{let r=t?.length===2?[...t,...t]:t;e.blendFuncSeparate(...r)},clearColor:(e,t)=>e.clearColor(...t),clearDepth:(e,t)=>e.clearDepth(t),clearStencil:(e,t)=>e.clearStencil(t),colorMask:(e,t)=>e.colorMask(...t),cull:(e,t)=>t?e.enable(2884):e.disable(2884),cullFace:(e,t)=>e.cullFace(t),depthTest:(e,t)=>t?e.enable(2929):e.disable(2929),depthFunc:(e,t)=>e.depthFunc(t),depthMask:(e,t)=>e.depthMask(t),depthRange:(e,t)=>e.depthRange(...t),dither:(e,t)=>t?e.enable(3024):e.disable(3024),derivativeHint:(e,t)=>{e.hint(35723,t)},frontFace:(e,t)=>e.frontFace(t),mipmapHint:(e,t)=>e.hint(33170,t),lineWidth:(e,t)=>e.lineWidth(t),polygonOffsetFill:(e,t)=>t?e.enable(32823):e.disable(32823),polygonOffset:(e,t)=>e.polygonOffset(...t),sampleCoverage:(e,t)=>e.sampleCoverage(t[0],t[1]||!1),scissorTest:(e,t)=>t?e.enable(3089):e.disable(3089),scissor:(e,t)=>e.scissor(...t),stencilTest:(e,t)=>t?e.enable(2960):e.disable(2960),stencilMask:(e,t)=>{t=hh(t)?t:[t,t];let[r,i]=t;e.stencilMaskSeparate(1028,r),e.stencilMaskSeparate(1029,i)},stencilFunc:(e,t)=>{t=hh(t)&&t.length===3?[...t,...t]:t;let[r,i,n,o,s,a]=t;e.stencilFuncSeparate(1028,r,i,n),e.stencilFuncSeparate(1029,o,s,a)},stencilOp:(e,t)=>{t=hh(t)&&t.length===3?[...t,...t]:t;let[r,i,n,o,s,a]=t;e.stencilOpSeparate(1028,r,i,n),e.stencilOpSeparate(1029,o,s,a)},viewport:(e,t)=>e.viewport(...t)};c0={blendEquation:(e,t,r)=>e.blendEquationSeparate(ee(32777,t,r),ee(34877,t,r)),blendFunc:(e,t,r)=>e.blendFuncSeparate(ee(32969,t,r),ee(32968,t,r),ee(32971,t,r),ee(32970,t,r)),polygonOffset:(e,t,r)=>e.polygonOffset(ee(32824,t,r),ee(10752,t,r)),sampleCoverage:(e,t,r)=>e.sampleCoverage(ee(32938,t,r),ee(32939,t,r)),stencilFuncFront:(e,t,r)=>e.stencilFuncSeparate(1028,ee(2962,t,r),ee(2967,t,r),ee(2963,t,r)),stencilFuncBack:(e,t,r)=>e.stencilFuncSeparate(1029,ee(34816,t,r),ee(36003,t,r),ee(36004,t,r)),stencilOpFront:(e,t,r)=>e.stencilOpSeparate(1028,ee(2964,t,r),ee(2965,t,r),ee(2966,t,r)),stencilOpBack:(e,t,r)=>e.stencilOpSeparate(1029,ee(34817,t,r),ee(34818,t,r),ee(34819,t,r))},ph={enable:(e,t)=>e({[t]:!0}),disable:(e,t)=>e({[t]:!1}),pixelStorei:(e,t,r)=>e({[t]:r}),hint:(e,t,r)=>e({[t]:r}),useProgram:(e,t)=>e({[35725]:t}),bindRenderbuffer:(e,t,r)=>e({[36007]:r}),bindTransformFeedback:(e,t,r)=>e({[36389]:r}),bindVertexArray:(e,t)=>e({[34229]:t}),bindFramebuffer:(e,t,r)=>{switch(t){case 36160:return e({[36006]:r,[36010]:r});case 36009:return e({[36006]:r});case 36008:return e({[36010]:r});default:return null}},bindBuffer:(e,t,r)=>{let i={[34962]:[34964],[36662]:[36662],[36663]:[36663],[35051]:[35053],[35052]:[35055]}[t];if(i)return e({[i]:r});return{valueChanged:!0}},blendColor:(e,t,r,i,n)=>e({[32773]:new Float32Array([t,r,i,n])}),blendEquation:(e,t)=>e({[32777]:t,[34877]:t}),blendEquationSeparate:(e,t,r)=>e({[32777]:t,[34877]:r}),blendFunc:(e,t,r)=>e({[32969]:t,[32968]:r,[32971]:t,[32970]:r}),blendFuncSeparate:(e,t,r,i,n)=>e({[32969]:t,[32968]:r,[32971]:i,[32970]:n}),clearColor:(e,t,r,i,n)=>e({[3106]:new Float32Array([t,r,i,n])}),clearDepth:(e,t)=>e({[2931]:t}),clearStencil:(e,t)=>e({[2961]:t}),colorMask:(e,t,r,i,n)=>e({[3107]:[t,r,i,n]}),cullFace:(e,t)=>e({[2885]:t}),depthFunc:(e,t)=>e({[2932]:t}),depthRange:(e,t,r)=>e({[2928]:new Float32Array([t,r])}),depthMask:(e,t)=>e({[2930]:t}),frontFace:(e,t)=>e({[2886]:t}),lineWidth:(e,t)=>e({[2849]:t}),polygonOffset:(e,t,r)=>e({[32824]:t,[10752]:r}),sampleCoverage:(e,t,r)=>e({[32938]:t,[32939]:r}),scissor:(e,t,r,i,n)=>e({[3088]:new Int32Array([t,r,i,n])}),stencilMask:(e,t)=>e({[2968]:t,[36005]:t}),stencilMaskSeparate:(e,t,r)=>e({[t===1028?2968:36005]:r}),stencilFunc:(e,t,r,i)=>e({[2962]:t,[2967]:r,[2963]:i,[34816]:t,[36003]:r,[36004]:i}),stencilFuncSeparate:(e,t,r,i,n)=>e({[t===1028?2962:34816]:r,[t===1028?2967:36003]:i,[t===1028?2963:36004]:n}),stencilOp:(e,t,r,i)=>e({[2964]:t,[2965]:r,[2966]:i,[34817]:t,[34818]:r,[34819]:i}),stencilOpSeparate:(e,t,r,i,n)=>e({[t===1028?2964:34817]:r,[t===1028?2965:34818]:i,[t===1028?2966:34819]:n}),viewport:(e,t,r,i,n)=>e({[2978]:[t,r,i,n]})},gh={[3042]:Lt,[2884]:Lt,[2929]:Lt,[3024]:Lt,[32823]:Lt,[32926]:Lt,[32928]:Lt,[3089]:Lt,[2960]:Lt,[35977]:Lt},l0=new Set([34016,36388,36387,35983,35368,34965,35739,35738,3074,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,35097,32873,35869,32874,34068])});function st(e,t){if(FM(t))return;let r={};for(let n in t){let o=Number(n),s=a0[n];if(s)if(typeof s==="string")r[s]=!0;else s(e,t[n],o)}let i=e.lumaState?.cache;if(i)for(let n in r){let o=c0[n];o(e,t,i)}}function rc(e,t=vo){if(typeof t==="number"){let n=t,o=gh[n];return o?o(e,n):e.getParameter(n)}let r=Array.isArray(t)?t:Object.keys(t),i={};for(let n of r){let o=gh[n];i[n]=o?o(e,Number(n)):e.getParameter(Number(n))}return i}function f0(e){st(e,vo)}function FM(e){for(let t in e)return!1;return!0}var Yi=b(()=>{mh()});function d0(e,t){if(e===t)return!0;if(u0(e)&&u0(t)&&e.length===t.length){for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}return!1}function u0(e){return Array.isArray(e)||ArrayBuffer.isView(e)}class At{static get(e){return e.lumaState}gl;program=null;stateStack=[];enable=!0;cache=null;log;initialized=!1;constructor(e,t){this.gl=e,this.log=t?.log||(()=>{}),this._updateCache=this._updateCache.bind(this),Object.seal(this)}push(e={}){this.stateStack.push({})}pop(){let e=this.stateStack[this.stateStack.length-1];st(this.gl,e),this.stateStack.pop()}trackState(e,t){if(this.cache=t?.copyState?rc(e):Object.assign({},vo),this.initialized)throw Error("WebGLStateTracker");this.initialized=!0,this.gl.lumaState=this,UM(e);for(let r in ph){let i=ph[r];zM(e,r,i)}h0(e,"getParameter"),h0(e,"isEnabled")}_updateCache(e){let t=!1,r,i=this.stateStack.length>0?this.stateStack[this.stateStack.length-1]:null;for(let n in e){let o=e[n],s=this.cache[n];if(!d0(o,s)){if(t=!0,r=s,i&&!(n in i))i[n]=s;this.cache[n]=o}}return{valueChanged:t,oldValue:r}}}function h0(e,t){let r=e[t].bind(e);e[t]=function(n){if(n===void 0||l0.has(n))return r(n);let o=At.get(e);if(!(n in o.cache))o.cache[n]=r(n);return o.enable?o.cache[n]:r(n)},Object.defineProperty(e[t],"name",{value:`${t}-from-cache`,configurable:!1})}function zM(e,t,r){if(!e[t])return;let i=e[t].bind(e);e[t]=function(...o){let s=At.get(e),{valueChanged:a,oldValue:c}=r(s._updateCache,...o);if(a)i(...o);return c},Object.defineProperty(e[t],"name",{value:`${t}-to-cache`,configurable:!1})}function UM(e){let t=e.useProgram.bind(e);e.useProgram=function(i){let n=At.get(e);if(n.program!==i)t(i),n.program=i}}var _h=b(()=>{Yi();mh()});function wo(e){let t=e.luma||{_polyfilled:!1,extensions:{},softwareRenderer:!1};return t._polyfilled??=!1,t.extensions||={},e.luma=t,t}function p0(e,t,r){let i="",n=(c)=>{let l=c.statusMessage;if(l)i||=l};e.addEventListener("webglcontextcreationerror",n,!1);let o=r.failIfMajorPerformanceCaveat!==!0,s={preserveDrawingBuffer:!0,...r,failIfMajorPerformanceCaveat:!0},a=null;try{if(a||=e.getContext("webgl2",s),!a&&s.failIfMajorPerformanceCaveat)i||="Only software GPU is available. Set `failIfMajorPerformanceCaveat: false` to allow.";let c=!1;if(!a&&o)s.failIfMajorPerformanceCaveat=!1,a=e.getContext("webgl2",s),c=!0;if(!a){if(a=e.getContext("webgl",{}),a)a=null,i||="Your browser only supports WebGL1"}if(!a)throw i||="Your browser does not support WebGL",Error(`Failed to create WebGL context: ${i}`);let l=wo(a);l.softwareRenderer=c;let{onContextLost:f,onContextRestored:u}=t;return e.addEventListener("webglcontextlost",(d)=>f(d),!1),e.addEventListener("webglcontextrestored",(d)=>u(d),!1),a}finally{e.removeEventListener("webglcontextcreationerror",n,!1)}}var g0=()=>{};function at(e,t,r){if(r[t]===void 0)r[t]=e.getExtension(t)||null;return r[t]}function m0(e,t){let r=e.getParameter(7936),i=e.getParameter(7937);at(e,"WEBGL_debug_renderer_info",t);let n=t.WEBGL_debug_renderer_info,o=e.getParameter(n?n.UNMASKED_VENDOR_WEBGL:7936),s=e.getParameter(n?n.UNMASKED_RENDERER_WEBGL:7937),a=o||r,c=s||i,l=e.getParameter(7938),f=_0(a,c),u=GM(a,c),d=$M(a,c);return{type:"webgl",gpu:f,gpuType:d,gpuBackend:u,vendor:a,renderer:c,version:l,shadingLanguage:"glsl",shadingLanguageVersion:300}}function _0(e,t){if(/NVIDIA/i.exec(e)||/NVIDIA/i.exec(t))return"nvidia";if(/INTEL/i.exec(e)||/INTEL/i.exec(t))return"intel";if(/Apple/i.exec(e)||/Apple/i.exec(t))return"apple";if(/AMD/i.exec(e)||/AMD/i.exec(t)||/ATI/i.exec(e)||/ATI/i.exec(t))return"amd";if(/SwiftShader/i.exec(e)||/SwiftShader/i.exec(t))return"software";return"unknown"}function GM(e,t){if(/Metal/i.exec(e)||/Metal/i.exec(t))return"metal";if(/ANGLE/i.exec(e)||/ANGLE/i.exec(t))return"opengl";return"unknown"}function $M(e,t){if(/SwiftShader/i.exec(e)||/SwiftShader/i.exec(t))return"cpu";switch(_0(e,t)){case"apple":return VM(e,t)?"integrated":"unknown";case"intel":return"integrated";case"software":return"cpu";case"unknown":return"unknown";default:return"discrete"}}function VM(e,t){return/Apple (M\d|A\d|GPU)/i.test(`${e} ${t}`)}var y0=()=>{};function ic(e){switch(e){case"uint8":return 5121;case"sint8":return 5120;case"unorm8":return 5121;case"snorm8":return 5120;case"uint16":return 5123;case"sint16":return 5122;case"unorm16":return 5123;case"snorm16":return 5122;case"uint32":return 5125;case"sint32":return 5124;case"float16":return 5131;case"float32":return 5126}throw Error(String(e))}var yh=()=>{};function v0(e){return e in oc}function Eh(e,t,r){return w0(e,t,r,new Set)}function w0(e,t,r,i){let n=oc[t];if(!n)return!1;if(i.has(t))return!1;i.add(t);let o=(n.features||[]).every((s)=>w0(e,s,r,i));if(i.delete(t),!o)return!1;return(n.extensions||[]).every((s)=>Boolean(at(e,s,r)))}function E0(e,t,r){let i=t.create,n=sc[t.format];if(n?.gl===void 0)i=!1;if(n?.x)i=i&&Boolean(at(e,n.x,r));if(t.format==="stencil8")i=!1;let o=n?.r===!1?!1:n?.r===void 0||Eh(e,n.r,r),s=i&&t.render&&o&&KM(e,t.format,r);return{format:t.format,create:i&&t.create,render:s,filter:i&&t.filter,blend:i&&t.blend,store:i&&t.store}}function KM(e,t,r){let i=sc[t],n=i?.gl;if(n===void 0)return!1;if(i?.x&&!at(e,i.x,r))return!1;let o=e.getParameter(32873),s=e.getParameter(36006),a=e.createTexture(),c=e.createFramebuffer();if(!a||!c)return!1;let l=Number(0),f=Number(e.getError());while(f!==l)f=e.getError();let u=!1;try{if(e.bindTexture(3553,a),e.texStorage2D(3553,1,n,1,1),Number(e.getError())!==l)return!1;e.bindFramebuffer(36160,c),e.framebufferTexture2D(36160,36064,3553,a,0),u=Number(e.checkFramebufferStatus(36160))===Number(36053)&&Number(e.getError())===l}finally{e.bindFramebuffer(36160,s),e.deleteFramebuffer(c),e.bindTexture(3553,o),e.deleteTexture(a)}return u}function ac(e){let t=sc[e],r=JM(e),i=be.getInfo(e);if(i.compressed)t.dataFormat=r;return{internalFormat:r,format:t?.dataFormat||QM(i.channels,i.integer,i.normalized,r),type:i.dataType?ic(i.dataType):t?.types?.[0]||5121,compressed:i.compressed||!1}}function P0(e){switch(be.getInfo(e).attachment){case"depth":return 36096;case"stencil":return 36128;case"depth-stencil":return 33306;default:throw Error(`Not a depth stencil format: ${e}`)}}function QM(e,t,r,i){if(i===6408||i===6407)return i;switch(e){case"r":return t&&!r?36244:6403;case"rg":return t&&!r?33320:33319;case"rgb":return t&&!r?36248:6407;case"rgba":return t&&!r?36249:6408;case"bgra":throw Error("bgra pixels not supported by WebGL");default:return 6408}}function JM(e){let r=sc[e]?.gl;if(r===void 0)throw Error(`Unsupported texture format ${e}`);return r}var Eo="WEBGL_compressed_texture_s3tc",Po="WEBGL_compressed_texture_s3tc_srgb",qi="EXT_texture_compression_rgtc",Zi="EXT_texture_compression_bptc",WM="WEBGL_compressed_texture_etc",jM="WEBGL_compressed_texture_astc",HM="WEBGL_compressed_texture_etc1",YM="WEBGL_compressed_texture_pvrtc",qM="WEBGL_compressed_texture_atc",ZM="EXT_texture_norm16",x0="EXT_render_snorm",b0="EXT_color_buffer_float",xh="snorm8-renderable-webgl",bh="norm16-renderable-webgl",vh="snorm16-renderable-webgl",wh="float16-renderable-webgl",nc="float32-renderable-webgl",XM="rgb9e5ufloat-renderable-webgl",oc,sc;var Xi=b(()=>{O();yh();oc={"float32-renderable-webgl":{extensions:[b0]},"float16-renderable-webgl":{extensions:["EXT_color_buffer_half_float"]},"rgb9e5ufloat-renderable-webgl":{extensions:["WEBGL_render_shared_exponent"]},"snorm8-renderable-webgl":{extensions:[x0]},"norm16-webgl":{extensions:[ZM]},"norm16-renderable-webgl":{features:["norm16-webgl"]},"snorm16-renderable-webgl":{features:["norm16-webgl"],extensions:[x0]},"float32-filterable":{extensions:["OES_texture_float_linear"]},"float16-filterable-webgl":{extensions:["OES_texture_half_float_linear"]},"texture-filterable-anisotropic-webgl":{extensions:["EXT_texture_filter_anisotropic"]},"texture-blend-float-webgl":{extensions:["EXT_float_blend"]},"texture-compression-bc":{extensions:[Eo,Po,qi,Zi]},"texture-compression-bc5-webgl":{extensions:[qi]},"texture-compression-bc7-webgl":{extensions:[Zi]},"texture-compression-etc2":{extensions:[WM]},"texture-compression-astc":{extensions:[jM]},"texture-compression-etc1-webgl":{extensions:[HM]},"texture-compression-pvrtc-webgl":{extensions:[YM]},"texture-compression-atc-webgl":{extensions:[qM]}};sc={r8unorm:{gl:33321,rb:!0},r8snorm:{gl:36756,r:xh},r8uint:{gl:33330,rb:!0},r8sint:{gl:33329,rb:!0},rg8unorm:{gl:33323,rb:!0},rg8snorm:{gl:36757,r:xh},rg8uint:{gl:33336,rb:!0},rg8sint:{gl:33335,rb:!0},r16uint:{gl:33332,rb:!0},r16sint:{gl:33331,rb:!0},r16float:{gl:33325,rb:!0,r:wh},r16unorm:{gl:33322,rb:!0,r:bh},r16snorm:{gl:36760,r:vh},"rgba4unorm-webgl":{gl:32854,rb:!0},"rgb565unorm-webgl":{gl:36194,rb:!0},"rgb5a1unorm-webgl":{gl:32855,rb:!0},"rgb8unorm-webgl":{gl:32849},"rgb8snorm-webgl":{gl:36758},rgba8unorm:{gl:32856},"rgba8unorm-srgb":{gl:35907},rgba8snorm:{gl:36759,r:xh},rgba8uint:{gl:36220},rgba8sint:{gl:36238},bgra8unorm:{},"bgra8unorm-srgb":{},rg16uint:{gl:33338},rg16sint:{gl:33337},rg16float:{gl:33327,rb:!0,r:wh},rg16unorm:{gl:33324,r:bh},rg16snorm:{gl:36761,r:vh},r32uint:{gl:33334,rb:!0},r32sint:{gl:33333,rb:!0},r32float:{gl:33326,r:nc},rgb9e5ufloat:{gl:35901,r:XM},rg11b10ufloat:{gl:35898,rb:!0},rgb10a2unorm:{gl:32857,rb:!0},rgb10a2uint:{gl:36975,rb:!0},"rgb16unorm-webgl":{gl:32852,r:!1},"rgb16snorm-webgl":{gl:36762,r:!1},rg32uint:{gl:33340,rb:!0},rg32sint:{gl:33339,rb:!0},rg32float:{gl:33328,rb:!0,r:nc},rgba16uint:{gl:36214,rb:!0},rgba16sint:{gl:36232,rb:!0},rgba16float:{gl:34842,r:wh},rgba16unorm:{gl:32859,rb:!0,r:bh},rgba16snorm:{gl:36763,r:vh},"rgb32float-webgl":{gl:34837,x:b0,r:nc,dataFormat:6407,types:[5126]},rgba32uint:{gl:36208,rb:!0},rgba32sint:{gl:36226,rb:!0},rgba32float:{gl:34836,rb:!0,r:nc},stencil8:{gl:36168,rb:!0},depth16unorm:{gl:33189,dataFormat:6402,types:[5123],rb:!0},depth24plus:{gl:33190,dataFormat:6402,types:[5125]},depth32float:{gl:36012,dataFormat:6402,types:[5126],rb:!0},"depth24plus-stencil8":{gl:35056,rb:!0,depthTexture:!0,dataFormat:34041,types:[34042]},"depth32float-stencil8":{gl:36013,dataFormat:34041,types:[36269],rb:!0},"bc1-rgb-unorm-webgl":{gl:33776,x:Eo},"bc1-rgb-unorm-srgb-webgl":{gl:35916,x:Po},"bc1-rgba-unorm":{gl:33777,x:Eo},"bc1-rgba-unorm-srgb":{gl:35916,x:Po},"bc2-rgba-unorm":{gl:33778,x:Eo},"bc2-rgba-unorm-srgb":{gl:35918,x:Po},"bc3-rgba-unorm":{gl:33779,x:Eo},"bc3-rgba-unorm-srgb":{gl:35919,x:Po},"bc4-r-unorm":{gl:36283,x:qi},"bc4-r-snorm":{gl:36284,x:qi},"bc5-rg-unorm":{gl:36285,x:qi},"bc5-rg-snorm":{gl:36286,x:qi},"bc6h-rgb-ufloat":{gl:36495,x:Zi},"bc6h-rgb-float":{gl:36494,x:Zi},"bc7-rgba-unorm":{gl:36492,x:Zi},"bc7-rgba-unorm-srgb":{gl:36493,x:Zi},"etc2-rgb8unorm":{gl:37492},"etc2-rgb8unorm-srgb":{gl:37494},"etc2-rgb8a1unorm":{gl:37496},"etc2-rgb8a1unorm-srgb":{gl:37497},"etc2-rgba8unorm":{gl:37493},"etc2-rgba8unorm-srgb":{gl:37495},"eac-r11unorm":{gl:37488},"eac-r11snorm":{gl:37489},"eac-rg11unorm":{gl:37490},"eac-rg11snorm":{gl:37491},"astc-4x4-unorm":{gl:37808},"astc-4x4-unorm-srgb":{gl:37840},"astc-5x4-unorm":{gl:37809},"astc-5x4-unorm-srgb":{gl:37841},"astc-5x5-unorm":{gl:37810},"astc-5x5-unorm-srgb":{gl:37842},"astc-6x5-unorm":{gl:37811},"astc-6x5-unorm-srgb":{gl:37843},"astc-6x6-unorm":{gl:37812},"astc-6x6-unorm-srgb":{gl:37844},"astc-8x5-unorm":{gl:37813},"astc-8x5-unorm-srgb":{gl:37845},"astc-8x6-unorm":{gl:37814},"astc-8x6-unorm-srgb":{gl:37846},"astc-8x8-unorm":{gl:37815},"astc-8x8-unorm-srgb":{gl:37847},"astc-10x5-unorm":{gl:37816},"astc-10x5-unorm-srgb":{gl:37848},"astc-10x6-unorm":{gl:37817},"astc-10x6-unorm-srgb":{gl:37849},"astc-10x8-unorm":{gl:37818},"astc-10x8-unorm-srgb":{gl:37850},"astc-10x10-unorm":{gl:37819},"astc-10x10-unorm-srgb":{gl:37851},"astc-12x10-unorm":{gl:37820},"astc-12x10-unorm-srgb":{gl:37852},"astc-12x12-unorm":{gl:37821},"astc-12x12-unorm-srgb":{gl:37853},"pvrtc-rgb4unorm-webgl":{gl:35840},"pvrtc-rgba4unorm-webgl":{gl:35842},"pvrtc-rgb2unorm-webgl":{gl:35841},"pvrtc-rgba2unorm-webgl":{gl:35843},"etc1-rbg-unorm-webgl":{gl:36196},"atc-rgb-unorm-webgl":{gl:35986},"atc-rgba-unorm-webgl":{gl:35986},"atc-rgbai-unorm-webgl":{gl:34798}}});var S0,Ph;var T0=b(()=>{O();Xi();S0={"depth-clip-control":"EXT_depth_clamp","timestamp-query":"EXT_disjoint_timer_query_webgl2","compilation-status-async-webgl":"KHR_parallel_shader_compile","html-in-canvas":(e)=>Of()&&typeof e.texElementImage2D==="function","polygon-mode-webgl":"WEBGL_polygon_mode","provoking-vertex-webgl":"WEBGL_provoking_vertex","shader-clip-cull-distance-webgl":"WEBGL_clip_cull_distance","shader-noperspective-interpolation-webgl":"NV_shader_noperspective_interpolation","shader-conservative-depth-webgl":"EXT_conservative_depth"};Ph=class Ph extends ws{gl;extensions;testedFeatures=new Set;constructor(e,t,r){super([],r);this.gl=e,this.extensions=t,at(e,"EXT_color_buffer_float",t)}*[Symbol.iterator](){let e=this.getFeatures();for(let t of e)if(this.has(t))yield t;return[]}has(e){if(this.disabledFeatures?.[e])return!1;if(!this.testedFeatures.has(e)){if(this.testedFeatures.add(e),v0(e)&&Eh(this.gl,e,this.extensions))this.features.add(e);if(this.getWebGLFeature(e))this.features.add(e)}return this.features.has(e)}initializeFeatures(){let e=this.getFeatures().filter((t)=>t!=="polygon-mode-webgl");for(let t of e)this.has(t)}getFeatures(){return[...Object.keys(S0),...Object.keys(oc)]}getWebGLFeature(e){let t=S0[e];return typeof t==="string"?Boolean(at(this.gl,t,this.extensions)):typeof t==="function"?t(this.gl):Boolean(t)}}});var Sh;var L0=b(()=>{O();Sh=class Sh extends vs{get maxTextureDimension1D(){return 0}get maxTextureDimension2D(){return this.getParameter(3379)}get maxTextureDimension3D(){return this.getParameter(32883)}get maxTextureArrayLayers(){return this.getParameter(35071)}get maxBindGroups(){return 0}get maxBindGroupsPlusVertexBuffers(){return 0}get maxBindingsPerBindGroup(){return 0}get maxDynamicUniformBuffersPerPipelineLayout(){return 0}get maxDynamicStorageBuffersPerPipelineLayout(){return 0}get maxSampledTexturesPerShaderStage(){return this.getParameter(35660)}get maxSamplersPerShaderStage(){return this.getParameter(35661)}get maxStorageBuffersPerShaderStage(){return 0}get maxStorageBuffersInVertexStage(){return 0}get maxStorageBuffersInFragmentStage(){return 0}get maxStorageTexturesPerShaderStage(){return 0}get maxStorageTexturesInVertexStage(){return 0}get maxStorageTexturesInFragmentStage(){return 0}get maxUniformBuffersPerShaderStage(){return this.getParameter(35375)}get maxUniformBufferBindingSize(){return this.getParameter(35376)}get maxStorageBufferBindingSize(){return 0}get maxBufferSize(){return Number.MAX_SAFE_INTEGER}get minUniformBufferOffsetAlignment(){return this.getParameter(35380)}get minStorageBufferOffsetAlignment(){return 0}get maxVertexBuffers(){return 16}get maxVertexAttributes(){return this.getParameter(34921)}get maxVertexBufferArrayStride(){return 2048}get maxInterStageShaderVariables(){return this.getParameter(35659)}get maxColorAttachments(){return this.getParameter(36063)}get maxColorAttachmentBytesPerSample(){return 0}get maxComputeWorkgroupStorageSize(){return 0}get maxComputeInvocationsPerWorkgroup(){return 0}get maxComputeWorkgroupSizeX(){return 0}get maxComputeWorkgroupSizeY(){return 0}get maxComputeWorkgroupSizeZ(){return 0}get maxComputeWorkgroupsPerDimension(){return 0}gl;limits={};constructor(e){super();this.gl=e}getParameter(e){if(this.limits[e]===void 0)this.limits[e]=this.gl.getParameter(e);return this.limits[e]||0}}});function eI(e){return e<34069?e+34069:e}function tI(e){switch(e){case 36053:return"success";case 36054:return"Mismatched attachments";case 36055:return"No attachments";case 36057:return"Height/width mismatch";case 36061:return"Unsupported or split attachments";case 36182:return"Samples mismatch";default:return`${e}`}}var Gt;var cc=b(()=>{O();Xi();Gt=class Gt extends Cr{device;gl;handle;colorAttachments=[];depthStencilAttachment=null;constructor(e,t){super(e,t);let r=t.handle,i=r===null;if(this.device=e,this.gl=e.gl,this.handle=r||i?r:this.gl.createFramebuffer(),!i){if(e._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),!t.handle)this.autoCreateAttachmentTextures(),this.updateAttachments()}}destroy(){if(super.destroy(),!this.destroyed&&this.handle!==null&&!this.props.handle)this.gl.deleteFramebuffer(this.handle)}updateAttachments(){let e=this.gl.bindFramebuffer(36160,this.handle);for(let t=0;t<this.colorAttachments.length;++t){let r=this.colorAttachments[t];if(r){let i=36064+t;this._attachTextureView(i,r)}}if(this.depthStencilAttachment){let t=P0(this.depthStencilAttachment.props.format);this._attachTextureView(t,this.depthStencilAttachment)}if(this.device.props.debug){let t=this.gl.checkFramebufferStatus(36160);if(t!==36053)throw Error(`Framebuffer ${tI(t)}`)}this.gl.bindFramebuffer(36160,e)}_attachTextureView(e,t){let{gl:r}=this.device,{texture:i}=t,n=t.props.baseMipLevel,o=t.props.baseArrayLayer;switch(r.bindTexture(i.glTarget,i.handle),i.glTarget){case 35866:case 32879:r.framebufferTextureLayer(36160,e,i.handle,n,o);break;case 34067:let s=eI(o);r.framebufferTexture2D(36160,e,s,i.handle,n);break;case 3553:r.framebufferTexture2D(36160,e,3553,i.handle,n);break;default:throw Error("Illegal texture type")}r.bindTexture(i.glTarget,null)}resizeAttachments(e,t){if(this.handle===null){this.width=e,this.height=t;return}super.resizeAttachments(e,t)}}});var Th;var A0=b(()=>{O();cc();Th=class Th extends Es{device;handle=null;_framebuffer=null;get[Symbol.toStringTag](){return"WebGLCanvasContext"}constructor(e,t){super(t);this.device=e,this._setAutoCreatedCanvasId(`${this.device.id}-canvas`),this._configureDevice()}_configureDevice(){if(this.drawingBufferWidth!==this._framebuffer?.width||this.drawingBufferHeight!==this._framebuffer?.height)this._framebuffer?.resize([this.drawingBufferWidth,this.drawingBufferHeight])}_getCurrentFramebuffer(){return this._framebuffer||=new Gt(this.device,{id:"canvas-context-framebuffer",handle:null,width:this.drawingBufferWidth,height:this.drawingBufferHeight}),this._framebuffer}}});var Lh;var C0=b(()=>{O();Lh=class Lh extends Ps{device;handle=null;context2d;get[Symbol.toStringTag](){return"WebGLPresentationContext"}constructor(e,t={}){super(t);this.device=e;let r=`${this[Symbol.toStringTag]}(${this.id})`;if(!this.device.getDefaultCanvasContext().offscreenCanvas)throw Error(`${r}: WebGL PresentationContext requires the default CanvasContext canvas to be an OffscreenCanvas`);let n=this.canvas.getContext("2d");if(!n)throw Error(`${r}: Failed to create 2d presentation context`);this.context2d=n,this._setAutoCreatedCanvasId(`${this.device.id}-presentation-canvas`),this._configureDevice(),this._startObservers()}present(){this._resizeDrawingBufferIfNeeded(),this.device.submit();let e=this.device.getDefaultCanvasContext(),[t,r]=e.getDrawingBufferSize();if(this.drawingBufferWidth===0||this.drawingBufferHeight===0||t===0||r===0||e.canvas.width===0||e.canvas.height===0)return;if(t!==this.drawingBufferWidth||r!==this.drawingBufferHeight||e.canvas.width!==this.drawingBufferWidth||e.canvas.height!==this.drawingBufferHeight)throw Error(`${this[Symbol.toStringTag]}(${this.id}): Default canvas context size ${t}x${r} does not match presentation size ${this.drawingBufferWidth}x${this.drawingBufferHeight}`);this.context2d.clearRect(0,0,this.drawingBufferWidth,this.drawingBufferHeight),this.context2d.drawImage(e.canvas,0,0)}_configureDevice(){}_getCurrentFramebuffer(e){let t=this.device.getDefaultCanvasContext();return t.setDrawingBufferSize(this.drawingBufferWidth,this.drawingBufferHeight),t.getCurrentFramebuffer(e)}}});function M0(e="id"){Ah[e]=Ah[e]||1;let t=Ah[e]++;return`${e}-${t}`}var Ah;var I0=b(()=>{Ah={}});function rI(e){if(e&B.INDEX)return 34963;if(e&B.VERTEX)return 34962;if(e&B.UNIFORM)return 35345;return 34962}function iI(e){if(e&B.INDEX)return 35044;if(e&B.VERTEX)return 35044;if(e&B.UNIFORM)return 35048;return 35044}var Ct;var lc=b(()=>{O();Ct=class Ct extends B{device;gl;handle;glTarget;glUsage;glIndexType=5123;byteLength=0;bytesUsed=0;constructor(e,t={}){super(e,t);this.device=e,this.gl=this.device.gl;let r=typeof t==="object"?t.handle:void 0;if(this.handle=r||this.gl.createBuffer(),e._setWebGLDebugMetadata(this.handle,this,{spector:{...this.props,data:typeof this.props.data}}),this.glTarget=rI(this.props.usage),this.glUsage=iI(this.props.usage),this.glIndexType=this.props.indexType==="uint32"?5125:5123,t.data)this._initWithData(t.data,t.byteOffset,t.byteLength);else this._initWithByteLength(t.byteLength||0)}destroy(){if(!this.destroyed&&this.handle){if(this.removeStats(),!this.props.handle)this.trackDeallocatedMemory(),this.gl.deleteBuffer(this.handle);else this.trackDeallocatedReferencedMemory("Buffer");this.destroyed=!0,this.handle=null}}_initWithData(e,t=0,r=e.byteLength+t){let i=this.glTarget;if(this.gl.bindBuffer(i,this.handle),this.gl.bufferData(i,r,this.glUsage),this.gl.bufferSubData(i,t,e),this.gl.bindBuffer(i,null),this.bytesUsed=r,this.byteLength=r,this._setDebugData(e,t,r),!this.props.handle)this.trackAllocatedMemory(r);else this.trackReferencedMemory(r,"Buffer")}_initWithByteLength(e){let t=e;if(e===0)t=new Float32Array(0);let r=this.glTarget;if(this.gl.bindBuffer(r,this.handle),this.gl.bufferData(r,t,this.glUsage),this.gl.bindBuffer(r,null),this.bytesUsed=e,this.byteLength=e,this._setDebugData(null,0,e),!this.props.handle)this.trackAllocatedMemory(e);else this.trackReferencedMemory(e,"Buffer");return this}write(e,t=0){let r=ArrayBuffer.isView(e)?e:new Uint8Array(e),i=0,n=void 0,o=36663;this.gl.bindBuffer(36663,this.handle),this.gl.bufferSubData(36663,t,r),this.gl.bindBuffer(36663,null),this._setDebugData(e,t,e.byteLength)}async mapAndWriteAsync(e,t=0,r=this.byteLength-t){let i=new ArrayBuffer(r);await e(i,"copied"),this.write(i,t)}async readAsync(e=0,t){return this.readSyncWebGL(e,t)}async mapAndReadAsync(e,t=0,r){let i=await this.readAsync(t,r);return await e(i.buffer,"copied")}readSyncWebGL(e=0,t){t=t??this.byteLength-e;let r=new Uint8Array(t),i=0;return this.gl.bindBuffer(36662,this.handle),this.gl.getBufferSubData(36662,e,r,i,t),this.gl.bindBuffer(36662,null),this._setDebugData(r,e,t),r}}});function R0(e){let t=e.split(/\r?\n/),r=[];for(let i of t){if(i.length<=1)continue;let n=i.trim(),o=i.split(":"),s=o[0]?.trim();if(o.length===2){let[h,p]=o;if(!h||!p){r.push({message:n,type:fc(s||"info"),lineNum:0,linePos:0});continue}r.push({message:p.trim(),type:fc(h),lineNum:0,linePos:0});continue}let[a,c,l,...f]=o;if(!a||!c||!l){r.push({message:o.slice(1).join(":").trim()||n,type:fc(s||"info"),lineNum:0,linePos:0});continue}let u=parseInt(l,10);if(Number.isNaN(u))u=0;let d=parseInt(c,10);if(Number.isNaN(d))d=0;r.push({message:f.join(":").trim(),type:fc(a),lineNum:u,linePos:d})}return r}function fc(e){let t=["warning","error","info"],r=e.toLowerCase();return t.includes(r)?r:"info"}function nI(e){return e.split(/\r?\n/).find((t)=>t.trim())?.trim()}var Ch;var O0=b(()=>{O();Ch=class Ch extends Ar{device;handle;_compilationInfoLog="";constructor(e,t){super(e,t);this.device=e;let r=this.props.handle;switch(this.props.stage){case"vertex":this.handle=r||this.device.gl.createShader(35633);break;case"fragment":this.handle=r||this.device.gl.createShader(35632);break;default:throw Error(this.props.stage)}e._setWebGLDebugMetadata(this.handle,this,{spector:this.props});let i=this._compile(this.source);if(i&&typeof i.catch==="function")i.catch(()=>{this.compilationStatus="error"})}destroy(){if(this.handle)this.removeStats(),this.device.gl.deleteShader(this.handle),this.destroyed=!0,this.handle.destroyed=!0}get asyncCompilationStatus(){return this._waitForCompilationComplete().then(()=>(this._getCompilationStatus(),this.compilationStatus))}async getCompilationInfo(){return await this._waitForCompilationComplete(),this.getCompilationInfoSync()}getCompilationInfoSync(){let e=this._getCompilationInfoLog();return e?R0(e):[]}getTranslatedSource(){return this.device.getExtension("WEBGL_debug_shaders").WEBGL_debug_shaders?.getTranslatedShaderSource(this.handle)||null}_compile(e){e=e.startsWith("#version ")?e:`#version 300 es
${e}`;let{gl:t}=this.device;if(t.shaderSource(this.handle,e),t.compileShader(this.handle),!this.device.props.debug){this.compilationStatus="pending";return}if(!this.device.features.has("compilation-status-async-webgl")){if(this._getCompilationStatus(),this.debugShader(),this.compilationStatus==="error")throw Error(this._getCompilationErrorMessage(e));return}return E.once(1,"Shader compilation is asynchronous")(),this._waitForCompilationComplete().then(()=>{E.info(2,`Shader ${this.id} - async compilation complete: ${this.compilationStatus}`)(),this._getCompilationStatus(),this.debugShader()})}async _waitForCompilationComplete(){let e=async(i)=>await new Promise((n)=>setTimeout(n,i)),t=10;if(!this.device.features.has("compilation-status-async-webgl")){await e(10);return}let{gl:r}=this.device;for(;;){if(r.getShaderParameter(this.handle,37297))return;await e(10)}}_getCompilationStatus(){if(this.compilationStatus=this.device.gl.getShaderParameter(this.handle,35713)?"success":"error",this.compilationStatus==="error")this._getCompilationInfoLog()}_getCompilationErrorMessage(e){let t=`${this.props.stage} shader ${this.props.id}`,r=nI(this._getCompilationInfoLog()),i=this.getCompilationInfoSync(),n=i.find((l)=>l.type==="error"&&l.message.trim())||i.find((l)=>l.message.trim())||i.find((l)=>l.type==="error")||i[0];if(!n)return r?`GLSL compilation errors in ${t}: ${r}`:`GLSL compilation errors in ${t}: WebGL did not provide a shader compiler log`;let o=n.lineNum?e.split(/\r?\n/)[n.lineNum-1]?.trim():void 0,s=n.lineNum?` line ${n.lineNum}`:"",a=o?`
Source: ${o}`:"",c=n.message.trim()||r||"WebGL did not provide a shader compiler log";return`GLSL compilation errors in ${t}:${s}: ${c}${a}`}_getCompilationInfoLog(){let e=this.device.gl.getShaderInfoLog(this.handle)?.trim();if(e)this._compilationInfoLog=e;return this._compilationInfoLog}}});function k0(e,t,r,i){if(cI(t))return i(e);let n=e;n.pushState();try{return oI(e,t),st(n.gl,r),i(e)}finally{n.popState()}}function oI(e,t){let r=e,{gl:i}=r;if(t.cullMode)switch(t.cullMode){case"none":i.disable(2884);break;case"front":i.enable(2884),i.cullFace(1028);break;case"back":i.enable(2884),i.cullFace(1029);break}if(t.frontFace)i.frontFace(Xr("frontFace",t.frontFace,{ccw:2305,cw:2304}));if(t.unclippedDepth){if(e.features.has("depth-clip-control"))i.enable(34383)}if(t.depthBias!==void 0)i.enable(32823),i.polygonOffset(t.depthBias,t.depthBiasSlopeScale||0);if(t.provokingVertex){if(e.features.has("provoking-vertex-webgl")){let o=r.getExtension("WEBGL_provoking_vertex").WEBGL_provoking_vertex,s=Xr("provokingVertex",t.provokingVertex,{first:36429,last:36430});o?.provokingVertexWEBGL(s)}}if(t.polygonMode||t.polygonOffsetLine){if(e.features.has("polygon-mode-webgl")){if(t.polygonMode){let o=r.getExtension("WEBGL_polygon_mode").WEBGL_polygon_mode,s=Xr("polygonMode",t.polygonMode,{fill:6914,line:6913});o?.polygonModeWEBGL(1028,s),o?.polygonModeWEBGL(1029,s)}if(t.polygonOffsetLine)i.enable(10754)}}if(e.features.has("shader-clip-cull-distance-webgl")){if(t.clipDistance0)i.enable(12288);if(t.clipDistance1)i.enable(12289);if(t.clipDistance2)i.enable(12290);if(t.clipDistance3)i.enable(12291);if(t.clipDistance4)i.enable(12292);if(t.clipDistance5)i.enable(12293);if(t.clipDistance6)i.enable(12294);if(t.clipDistance7)i.enable(12295)}if(t.depthWriteEnabled!==void 0)i.depthMask(aI("depthWriteEnabled",t.depthWriteEnabled));if(t.depthCompare)t.depthCompare!=="always"?i.enable(2929):i.disable(2929),i.depthFunc(dc("depthCompare",t.depthCompare));if(t.clearDepth!==void 0)i.clearDepth(t.clearDepth);if(t.stencilWriteMask){let n=t.stencilWriteMask;i.stencilMaskSeparate(1028,n),i.stencilMaskSeparate(1029,n)}if(t.stencilReadMask)E.warn("stencilReadMask not supported under WebGL");if(t.stencilCompare){let n=t.stencilReadMask||4294967295,o=dc("depthCompare",t.stencilCompare);t.stencilCompare!=="always"?i.enable(2960):i.disable(2960),i.stencilFuncSeparate(1028,o,0,n),i.stencilFuncSeparate(1029,o,0,n)}if(t.stencilPassOperation&&t.stencilFailOperation&&t.stencilDepthFailOperation){let n=Mh("stencilPassOperation",t.stencilPassOperation),o=Mh("stencilFailOperation",t.stencilFailOperation),s=Mh("stencilDepthFailOperation",t.stencilDepthFailOperation);i.stencilOpSeparate(1028,o,s,n),i.stencilOpSeparate(1029,o,s,n)}switch(t.blend){case!0:i.enable(3042);break;case!1:i.disable(3042);break;default:}if(t.blendColorOperation||t.blendAlphaOperation){let n=B0("blendColorOperation",t.blendColorOperation||"add"),o=B0("blendAlphaOperation",t.blendAlphaOperation||"add");i.blendEquationSeparate(n,o);let s=uc("blendColorSrcFactor",t.blendColorSrcFactor||"one"),a=uc("blendColorDstFactor",t.blendColorDstFactor||"zero"),c=uc("blendAlphaSrcFactor",t.blendAlphaSrcFactor||"one"),l=uc("blendAlphaDstFactor",t.blendAlphaDstFactor||"zero");i.blendFuncSeparate(s,a,c,l)}}function dc(e,t){return Xr(e,t,{never:512,less:513,equal:514,"less-equal":515,greater:516,"not-equal":517,"greater-equal":518,always:519})}function Mh(e,t){return Xr(e,t,{keep:7680,zero:0,replace:7681,invert:5386,"increment-clamp":7682,"decrement-clamp":7683,"increment-wrap":34055,"decrement-wrap":34056})}function B0(e,t){return Xr(e,t,{add:32774,subtract:32778,"reverse-subtract":32779,min:32775,max:32776})}function uc(e,t,r="color"){return Xr(e,t,{one:1,zero:0,src:768,"one-minus-src":769,dst:774,"one-minus-dst":775,"src-alpha":770,"one-minus-src-alpha":771,"dst-alpha":772,"one-minus-dst-alpha":773,"src-alpha-saturated":776,constant:r==="color"?32769:32771,"one-minus-constant":r==="color"?32770:32772,src1:768,"one-minus-src1":769,"src1-alpha":770,"one-minus-src1-alpha":771})}function sI(e,t){return`Illegal parameter ${t} for ${e}`}function Xr(e,t,r){if(!(t in r))throw Error(sI(e,t));return r[t]}function aI(e,t){return t}function cI(e){let t=!0;for(let r in e){t=!1;break}return t}var Ih=b(()=>{O();Yi()});function hc(e){let t={};if(e.addressModeU)t[10242]=Rh(e.addressModeU);if(e.addressModeV)t[10243]=Rh(e.addressModeV);if(e.addressModeW)t[32882]=Rh(e.addressModeW);if(e.magFilter)t[10240]=Oh(e.magFilter);if(e.minFilter||e.mipmapFilter)t[10241]=lI(e.minFilter||"linear",e.mipmapFilter);if(e.lodMinClamp!==void 0)t[33082]=e.lodMinClamp;if(e.lodMaxClamp!==void 0)t[33083]=e.lodMaxClamp;if(e.type==="comparison-sampler")t[34892]=34894;if(e.compare)t[34893]=dc("compare",e.compare);if(e.maxAnisotropy)t[34046]=e.maxAnisotropy;return t}function Rh(e){switch(e){case"clamp-to-edge":return 33071;case"repeat":return 10497;case"mirror-repeat":return 33648}}function Oh(e){switch(e){case"nearest":return 9728;case"linear":return 9729}}function lI(e,t="none"){if(!t)return Oh(e);switch(t){case"none":return Oh(e);case"nearest":switch(e){case"nearest":return 9984;case"linear":return 9985}break;case"linear":switch(e){case"nearest":return 9986;case"linear":return 9987}}}var Bh=b(()=>{Ih()});var kh;var D0=b(()=>{O();Bh();kh=class kh extends Qt{device;handle;parameters;constructor(e,t){super(e,t);this.device=e,this.parameters=hc(t),this.handle=t.handle||this.device.gl.createSampler(),this._setSamplerParameters(this.parameters)}destroy(){if(this.handle)this.device.gl.deleteSampler(this.handle),this.handle=void 0}toString(){return`Sampler(${this.id},${JSON.stringify(this.props)})`}_setSamplerParameters(e){for(let[t,r]of Object.entries(e)){let i=Number(t);switch(i){case 33082:case 33083:this.device.gl.samplerParameterf(this.handle,i,r);break;default:this.device.gl.samplerParameteri(this.handle,i,r);break}}}}});function ct(e,t,r){if(fI(t))return r(e);let{nocatch:i=!0}=t,n=At.get(e);n.push(),st(e,t);let o;if(i)o=r(e),n.pop();else try{o=r(e)}finally{n.pop()}return o}function fI(e){for(let t in e)return!1;return!0}var pc=b(()=>{Yi();_h()});var $t;var Dh=b(()=>{O();$t=class $t extends Lr{device;gl;handle;texture;constructor(e,t){super(e,{...z.defaultProps,...t});this.device=e,this.gl=this.device.gl,this.handle=null,this.texture=t.texture}}});function gc(e){return uI[e]}var uI;var Nh=b(()=>{uI={[5124]:"sint32",[5125]:"uint32",[5122]:"sint16",[5123]:"uint16",[5120]:"sint8",[5121]:"uint8",[5126]:"float32",[5131]:"float16",[33635]:"uint16",[32819]:"uint16",[32820]:"uint16",[33640]:"uint32",[35899]:"uint32",[35902]:"uint32",[34042]:"uint32",[36269]:"uint32"}});function dI(e,t=0){if(!t)return e;return new e.constructor(e.buffer,e.byteOffset+t,(e.byteLength-t)/e.BYTES_PER_ELEMENT)}function hI(e,t){if(t%e.BYTES_PER_ELEMENT!==0)throw Error(`Texture byteOffset ${t} must align to typed array element size ${e.BYTES_PER_ELEMENT}`);return t/e.BYTES_PER_ELEMENT}function pI(e){switch(e){case"1d":break;case"2d":return 3553;case"3d":return 32879;case"cube":return 34067;case"2d-array":return 35866;case"cube-array":break}throw Error(e)}function So(e,t,r){return t==="cube"?34069+r:e}var Vt;var mc=b(()=>{O();Xi();Bh();pc();Dh();Nh();Vt=class Vt extends z{device;gl;handle;sampler=void 0;view;glTarget;glFormat;glType;glInternalFormat;compressed;_textureUnit=0;_framebuffer=null;_framebufferAttachmentKey=null;constructor(e,t){super(e,t,{byteAlignment:1});this.device=e,this.gl=this.device.gl;let r=ac(this.props.format);if(this.glTarget=pI(this.props.dimension),this.glInternalFormat=r.internalFormat,this.glFormat=r.format,this.glType=r.type,this.compressed=r.compressed,this.isHandleBorrowed&&this.props.handle===void 0)throw Error("Borrowed WebGL textures require a texture handle");if(this.handle=this.props.handle||this.gl.createTexture(),this.device._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),!this.isHandleBorrowed){this.gl.bindTexture(this.glTarget,this.handle);let{dimension:i,width:n,height:o,depth:s,mipLevels:a,glTarget:c,glInternalFormat:l}=this;if(!this.compressed)switch(i){case"2d":case"cube":this.gl.texStorage2D(c,a,l,n,o);break;case"2d-array":case"3d":this.gl.texStorage3D(c,a,l,n,o,s);break;default:throw Error(i)}this.gl.bindTexture(this.glTarget,null),this._initializeData(t.data)}if(this.ownsHandle)this.trackAllocatedMemory(this.getAllocatedByteLength(),"Texture");else this.trackReferencedMemory(this.getAllocatedByteLength(),"Texture");if(!this.isHandleBorrowed)this.setSampler(this.props.sampler);this.view=new $t(this.device,{...this.props,texture:this}),Object.seal(this)}destroy(){if(this.handle){if(this._framebuffer?.destroy(),this._framebuffer=null,this._framebufferAttachmentKey=null,this.removeStats(),this.ownsHandle)this.gl.deleteTexture(this.handle),this.trackDeallocatedMemory("Texture");else this.trackDeallocatedReferencedMemory("Texture");this.destroyed=!0}}createView(e){return new $t(this.device,{...e,texture:this})}clone(e){if(this.isHandleBorrowed&&e&&(e.width!==this.width||e.height!==this.height))throw Error(`Cannot resize borrowed read-only ${this}`);return super.clone(e)}setSampler(e={}){this._assertWritable("set sampler parameters on"),super.setSampler(e);let t=hc(this.sampler.props);this._setSamplerParameters(t)}copyExternalImage(e){this._assertWritable("copy external image data into");let t=this._normalizeCopyExternalImageOptions(e);if(t.sourceX||t.sourceY)throw Error("WebGL does not support sourceX/sourceY)");let{glFormat:r,glType:i}=this,{image:n,depth:o,mipLevel:s,x:a,y:c,z:l,width:f,height:u}=t,d=So(this.glTarget,this.dimension,l),h=t.flipY?{[37440]:!0}:{};return this.gl.bindTexture(this.glTarget,this.handle),ct(this.gl,h,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(d,s,a,c,f,u,r,i,n);break;case"2d-array":case"3d":this.gl.texSubImage3D(d,s,a,c,l,f,u,o,r,i,n);break;default:}}),this.gl.bindTexture(this.glTarget,null),{width:t.width,height:t.height}}copyElementImage(e){this._assertWritable("copy element image data into");let t=this._normalizeCopyElementImageOptions(e),{glFormat:r}=this,{element:i,depth:n,mipLevel:o,sourceX:s,sourceY:a,sourceWidth:c,sourceHeight:l,x:f,y:u,z:d,width:h,height:p}=t,g=So(this.glTarget,this.dimension,d),m=t.flipY?{[37440]:!0}:{},x=this.gl;if(n!==1||this.dimension!=="2d"&&this.dimension!=="cube")throw Error(`${this} copyElementImage only supports 2d and cube textures on WebGL`);if(o!==0||f!==0||u!==0)throw Error(`${this} copyElementImage only supports full base-level uploads on WebGL`);if(typeof x.texElementImage2D!=="function")throw Error(`${this} copyElementImage is not supported by this WebGL implementation`);return this.gl.bindTexture(this.glTarget,this.handle),ct(this.gl,m,()=>{x.texElementImage2D?.(g,r,i,{sx:s,sy:a,swidth:c??h,sheight:l??p,width:h,height:p})}),this.gl.bindTexture(this.glTarget,null),{width:t.width,height:t.height}}copyImageData(e){super.copyImageData(e)}readBuffer(e={},t){if(!t)throw Error(`${this} readBuffer requires a destination buffer`);let r=this._getSupportedColorReadOptions(e),i=e.byteOffset??0,n=this.computeMemoryLayout(r);if(t.byteLength<i+n.byteLength)throw Error(`${this} readBuffer target is too small (${t.byteLength} < ${i+n.byteLength})`);let o=t;this.gl.bindBuffer(35051,o.handle);try{this._readColorTextureLayers(r,n,(s)=>{this.gl.readPixels(r.x,r.y,r.width,r.height,this.glFormat,this.glType,i+s)})}finally{this.gl.bindBuffer(35051,null)}return t}async readDataAsync(e={}){throw Error(`${this} readDataAsync is deprecated; use readBuffer() with an explicit destination buffer or DynamicTexture.readAsync()`)}writeBuffer(e,t={}){this._assertWritable("write buffer data into");let r=this._normalizeTextureWriteOptions(t),{width:i,height:n,depthOrArrayLayers:o,mipLevel:s,byteOffset:a,x:c,y:l,z:f}=r,{glFormat:u,glType:d,compressed:h}=this,p=So(this.glTarget,this.dimension,f);if(h)throw Error("writeBuffer for compressed textures is not implemented in WebGL");let{bytesPerPixel:g}=this.device.getTextureFormatInfo(this.format),m=g?r.bytesPerRow/g:void 0,x={[3317]:this.byteAlignment,...m!==void 0?{[3314]:m}:{},[32878]:r.rowsPerImage};this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,e.handle),ct(this.gl,x,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(p,s,c,l,i,n,u,d,a);break;case"2d-array":case"3d":this.gl.texSubImage3D(p,s,c,l,f,i,n,o,u,d,a);break;default:}}),this.gl.bindBuffer(35052,null),this.gl.bindTexture(this.glTarget,null)}writeData(e,t={}){this._assertWritable("write data into");let r=this._normalizeTextureWriteOptions(t),i=ArrayBuffer.isView(e)?e:new Uint8Array(e),{width:n,height:o,depthOrArrayLayers:s,mipLevel:a,x:c,y:l,z:f,byteOffset:u}=r,{glFormat:d,glType:h,compressed:p}=this,g=So(this.glTarget,this.dimension,f),m;if(!p){let{bytesPerPixel:P}=this.device.getTextureFormatInfo(this.format);if(P)m=r.bytesPerRow/P}let x=!this.compressed?{[3317]:this.byteAlignment,...m!==void 0?{[3314]:m}:{},[32878]:r.rowsPerImage}:{},y=hI(i,u),_=p?dI(i,u):i,v=this._getMipLevelSize(a),w=c===0&&l===0&&f===0&&n===v.width&&o===v.height&&s===v.depthOrArrayLayers;this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,null),ct(this.gl,x,()=>{switch(this.dimension){case"2d":case"cube":if(p)if(w)this.gl.compressedTexImage2D(g,a,d,n,o,0,_);else this.gl.compressedTexSubImage2D(g,a,c,l,n,o,d,_);else this.gl.texSubImage2D(g,a,c,l,n,o,d,h,i,y);break;case"2d-array":case"3d":if(p)if(w)this.gl.compressedTexImage3D(g,a,d,n,o,s,0,_);else this.gl.compressedTexSubImage3D(g,a,c,l,f,n,o,s,d,_);else this.gl.texSubImage3D(g,a,c,l,f,n,o,s,d,h,i,y);break;default:}}),this.gl.bindTexture(this.glTarget,null)}_getRowByteAlignment(e,t){return 1}_getFramebuffer(){return this._framebuffer||=this.device.createFramebuffer({id:`framebuffer-for-${this.id}`,width:this.width,height:this.height,colorAttachments:[this]}),this._framebuffer}readDataSyncWebGL(e={}){let t=this._getSupportedColorReadOptions(e),r=this.computeMemoryLayout(t),i=gc(this.glType),n=Tr(i),o=new n(r.byteLength/n.BYTES_PER_ELEMENT);return this._readColorTextureLayers(t,r,(s)=>{let a=new n(o.buffer,o.byteOffset+s,r.bytesPerImage/n.BYTES_PER_ELEMENT);this.gl.readPixels(t.x,t.y,t.width,t.height,this.glFormat,this.glType,a)}),o.buffer}_readColorTextureLayers(e,t,r){let i=this._getFramebuffer(),n=t.bytesPerRow/t.bytesPerPixel,o={[3333]:this.byteAlignment,...n!==e.width?{[3330]:n}:{}},s=this.gl.getParameter(3074),a=this.gl.bindFramebuffer(36160,i.handle);try{this.gl.readBuffer(36064),ct(this.gl,o,()=>{for(let c=0;c<e.depthOrArrayLayers;c++)this._attachReadSubresource(i,e.mipLevel,e.z+c),r(c*t.bytesPerImage)})}finally{this.gl.bindFramebuffer(36160,a||null),this.gl.readBuffer(s)}}_attachReadSubresource(e,t,r){let i=`${t}:${r}`;if(this._framebufferAttachmentKey===i)return;switch(this.dimension){case"2d":this.gl.framebufferTexture2D(36160,36064,3553,this.handle,t);break;case"cube":this.gl.framebufferTexture2D(36160,36064,So(this.glTarget,this.dimension,r),this.handle,t);break;case"2d-array":case"3d":this.gl.framebufferTextureLayer(36160,36064,this.handle,t,r);break;default:throw Error(`${this} color readback does not support ${this.dimension} textures`)}if(this.device.props.debug){let n=Number(this.gl.checkFramebufferStatus(36160));if(n!==Number(36053))throw Error(`${e} incomplete for ${this} readback (${n})`)}this._framebufferAttachmentKey=i}generateMipmapsWebGL(e){if(this._assertWritable("generate mipmaps for"),!(this.device.isTextureFormatRenderable(this.props.format)&&this.device.isTextureFormatFilterable(this.props.format))){if(E.warn(`${this} is not renderable or filterable, may not be able to generate mipmaps`)(),!e?.force)return}try{this.gl.bindTexture(this.glTarget,this.handle),this.gl.generateMipmap(this.glTarget)}catch(r){E.warn(`Error generating mipmap for ${this}: ${r.message}`)()}finally{this.gl.bindTexture(this.glTarget,null)}}_setSamplerParameters(e){if(E.level>=2)E.log(2,`${this.id} sampler parameters`,this.device.getGLKeys(e))();this.gl.bindTexture(this.glTarget,this.handle);for(let[t,r]of Object.entries(e)){let i=Number(t),n=r;switch(i){case 33082:case 33083:this.gl.texParameterf(this.glTarget,i,n);break;case 10240:case 10241:this.gl.texParameteri(this.glTarget,i,n);break;case 10242:case 10243:case 32882:this.gl.texParameteri(this.glTarget,i,n);break;case 34046:if(this.device.features.has("texture-filterable-anisotropic-webgl"))this.gl.texParameteri(this.glTarget,i,n);break;case 34892:case 34893:this.gl.texParameteri(this.glTarget,i,n);break}}this.gl.bindTexture(this.glTarget,null)}_getActiveUnit(){return this.gl.getParameter(34016)-33984}_bind(e){let{gl:t}=this;if(e!==void 0)this._textureUnit=e,t.activeTexture(33984+e);return t.bindTexture(this.glTarget,this.handle),e}_unbind(e){let{gl:t}=this;if(e!==void 0)this._textureUnit=e,t.activeTexture(33984+e);return t.bindTexture(this.glTarget,null),e}_assertWritable(e){if(this.isHandleBorrowed)throw Error(`Cannot ${e} borrowed read-only ${this}`)}}});function N0(e,t,r,i){let n=e,o=i;if(o===!0)o=1;if(o===!1)o=0;let s=typeof o==="number"?[o]:o;switch(r){case 35678:case 35680:case 35679:case 35682:case 36289:case 36292:case 36293:case 36298:case 36299:case 36300:case 36303:case 36306:case 36307:case 36308:case 36311:if(typeof i!=="number")throw Error("samplers must be set to integers");return e.uniform1i(t,i);case 5126:return e.uniform1fv(t,s);case 35664:return e.uniform2fv(t,s);case 35665:return e.uniform3fv(t,s);case 35666:return e.uniform4fv(t,s);case 5124:return e.uniform1iv(t,s);case 35667:return e.uniform2iv(t,s);case 35668:return e.uniform3iv(t,s);case 35669:return e.uniform4iv(t,s);case 35670:return e.uniform1iv(t,s);case 35671:return e.uniform2iv(t,s);case 35672:return e.uniform3iv(t,s);case 35673:return e.uniform4iv(t,s);case 5125:return n.uniform1uiv(t,s,1);case 36294:return n.uniform2uiv(t,s,2);case 36295:return n.uniform3uiv(t,s,3);case 36296:return n.uniform4uiv(t,s,4);case 35674:return e.uniformMatrix2fv(t,!1,s);case 35675:return e.uniformMatrix3fv(t,!1,s);case 35676:return e.uniformMatrix4fv(t,!1,s);case 35685:return n.uniformMatrix2x3fv(t,!1,s);case 35686:return n.uniformMatrix2x4fv(t,!1,s);case 35687:return n.uniformMatrix3x2fv(t,!1,s);case 35688:return n.uniformMatrix3x4fv(t,!1,s);case 35689:return n.uniformMatrix4x2fv(t,!1,s);case 35690:return n.uniformMatrix4x3fv(t,!1,s)}throw Error("Illegal uniform")}var F0=()=>{};function z0(e){return mI[e]}function _c(e){return gI[e]}function yc(e){return Boolean(G0[e])}function U0(e){return G0[e]}var gI,G0,mI;var xc=b(()=>{gI={[5126]:"f32",[35664]:"vec2<f32>",[35665]:"vec3<f32>",[35666]:"vec4<f32>",[5124]:"i32",[35667]:"vec2<i32>",[35668]:"vec3<i32>",[35669]:"vec4<i32>",[5125]:"u32",[36294]:"vec2<u32>",[36295]:"vec3<u32>",[36296]:"vec4<u32>",[35670]:"f32",[35671]:"vec2<f32>",[35672]:"vec3<f32>",[35673]:"vec4<f32>",[35674]:"mat2x2<f32>",[35685]:"mat2x3<f32>",[35686]:"mat2x4<f32>",[35687]:"mat3x2<f32>",[35675]:"mat3x3<f32>",[35688]:"mat3x4<f32>",[35689]:"mat4x2<f32>",[35690]:"mat4x3<f32>",[35676]:"mat4x4<f32>"},G0={[35678]:{viewDimension:"2d",sampleType:"float"},[35680]:{viewDimension:"cube",sampleType:"float"},[35679]:{viewDimension:"3d",sampleType:"float"},[35682]:{viewDimension:"3d",sampleType:"depth"},[36289]:{viewDimension:"2d-array",sampleType:"float"},[36292]:{viewDimension:"2d-array",sampleType:"depth"},[36293]:{viewDimension:"cube",sampleType:"float"},[36298]:{viewDimension:"2d",sampleType:"sint"},[36299]:{viewDimension:"3d",sampleType:"sint"},[36300]:{viewDimension:"cube",sampleType:"sint"},[36303]:{viewDimension:"2d-array",sampleType:"uint"},[36306]:{viewDimension:"2d",sampleType:"uint"},[36307]:{viewDimension:"3d",sampleType:"uint"},[36308]:{viewDimension:"cube",sampleType:"uint"},[36311]:{viewDimension:"2d-array",sampleType:"uint"}},mI={uint8:5121,sint8:5120,unorm8:5121,snorm8:5120,uint16:5123,sint16:5122,unorm16:5123,snorm16:5122,uint32:5125,sint32:5124,float16:5131,float32:5126}});function V0(e,t,r={}){let i={attributes:[],bindings:[]};i.attributes=_I(e,t);let n=bI(e,t,r);for(let c of n){let l=c.uniforms.map((f)=>({name:f.name,format:f.format,byteOffset:f.byteOffset,byteStride:f.byteStride,arrayLength:f.arrayLength}));i.bindings.push({type:"uniform",name:c.name,group:0,location:c.location,visibility:(c.vertex?1:0)|(c.fragment?2:0),minBindingSize:c.byteLength,uniforms:l})}let o=xI(e,t),s=0;for(let c of o)if(yc(c.type)){let{viewDimension:l,sampleType:f}=U0(c.type);i.bindings.push({type:"texture",name:c.name,group:0,location:s,viewDimension:l,sampleType:f}),c.textureUnit=s,s+=1}if(o.length)i.uniforms=o;let a=yI(e,t);if(a?.length)i.varyings=a;return i}function _I(e,t){let r=[],i=e.getProgramParameter(t,35721);for(let n=0;n<i;n++){let o=e.getActiveAttrib(t,n);if(!o)throw Error("activeInfo");let{name:s,type:a}=o,c=e.getAttribLocation(t,s);if(c>=0){let l=_c(a),f=/instance/i.test(s)?"instance":"vertex";r.push({name:s,location:c,stepMode:f,type:l})}}return r.sort((n,o)=>n.location-o.location),r}function yI(e,t){let r=[],i=e.getProgramParameter(t,35971);for(let n=0;n<i;n++){let o=e.getTransformFeedbackVarying(t,n);if(!o)throw Error("activeInfo");let{name:s,type:a,size:c}=o,l=_c(a),{type:f,components:u}=pi(l);r.push({location:n,name:s,type:f,size:c*u})}return r.sort((n,o)=>n.location-o.location),r}function xI(e,t){let r=[],i=e.getProgramParameter(t,35718);for(let n=0;n<i;n++){let o=e.getActiveUniform(t,n);if(!o)throw Error("activeInfo");let{name:s,size:a,type:c}=o,{name:l,isArray:f}=LI(s),u=e.getUniformLocation(t,l),d={location:u,name:l,size:a,type:c,isArray:f};if(r.push(d),d.size>1)for(let h=0;h<d.size;h++){let p=`${l}[${h}]`;u=e.getUniformLocation(t,p);let g={...d,name:p,location:u};r.push(g)}}return r}function bI(e,t,r){let i=[],n=wI(e,t,r);for(let[s,a]of n){i.push(a);try{let c=$0(e,t,s,a.name);vI(c,a)}catch(c){let l=c instanceof Error?c.message:String(c);E.once(0,`WebGL uniform block reflection failed for "${a.name}"; using supplied std140 metadata. ${l}`)()}}let o=e.getProgramParameter(t,35382);if(!Number.isInteger(o)||o<0)throw Error(`Failed to reflect WebGL uniform blocks: ACTIVE_UNIFORM_BLOCKS returned ${String(o)}`);for(let s=0;s<o;s++)if(!n.has(s))i.push($0(e,t,s));return i.sort((s,a)=>s.location-a.location),i}function vI(e,t){for(let r of e.uniforms){let i=t.uniforms.find((n)=>r.name===n.name||r.name.endsWith(`.${n.name}`));if(!i)throw Error(`Failed to validate WebGL uniform block "${t.name}": reflected unexpected member "${r.name}"`);if(r.format!==i.format||r.arrayLength!==i.arrayLength||r.byteOffset!==i.byteOffset||r.byteStride!==i.byteStride)throw Error(`Failed to validate WebGL uniform block "${t.name}": reflected layout for "${r.name}" does not match supplied std140 metadata`)}}function wI(e,t,r){let i=new Map;for(let o of r.uniformBlockLayouts||[])i.set(o.name,PI(o));for(let o of r.shaderLayout?.bindings||[])if(TI(o))i.set(o.name,o);let n=new Map;for(let o of i.values()){let s=EI(e,t,o.name);if(!s)continue;let{blockIndex:a,blockName:c}=s;if(n.has(a))throw Error(`Multiple supplied uniform block layouts resolve to active WebGL block "${c}"`);n.set(a,{name:c,location:a,byteLength:o.minBindingSize,vertex:Boolean(o.visibility&&o.visibility&1),fragment:Boolean(o.visibility&&o.visibility&2),uniformCount:o.uniforms.length,uniforms:o.uniforms.map((l)=>({...l}))})}return n}function EI(e,t,r){let i=r.endsWith("Uniforms")?[r,r.slice(0,-8)]:[r,`${r}Uniforms`];for(let n of i){let o=e.getUniformBlockIndex(t,n);if(o!==4294967295){if(!Number.isInteger(o)||o<0)throw Error(`Failed to resolve WebGL uniform block "${n}": getUniformBlockIndex returned ${String(o)}`);return{blockIndex:o,blockName:n}}}return null}function $0(e,t,r,i){let n=i||e.getActiveUniformBlockName(t,r);if(!n)throw Error(`Failed to reflect WebGL uniform block at index ${r}: missing block name`);let o=(_,v)=>{let w=e.getActiveUniformBlockParameter(t,r,_);if(w===null||w===void 0)throw Error(`Failed to reflect WebGL uniform block "${n}": ${v} returned null`);return w},s=Kr(o(35391,"UNIFORM_BLOCK_BINDING"),n,"UNIFORM_BLOCK_BINDING",0),a=Kr(o(35392,"UNIFORM_BLOCK_DATA_SIZE"),n,"UNIFORM_BLOCK_DATA_SIZE",0),c=Kr(o(35394,"UNIFORM_BLOCK_ACTIVE_UNIFORMS"),n,"UNIFORM_BLOCK_ACTIVE_UNIFORMS",0),l=W0(o(35395,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES"),n,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES",c),f=To(e,t,l,35383,"UNIFORM_TYPE",n,c),u=To(e,t,l,35384,"UNIFORM_SIZE",n,c),d=To(e,t,l,35386,"UNIFORM_BLOCK_INDEX",n,c),h=To(e,t,l,35387,"UNIFORM_OFFSET",n,c),p=To(e,t,l,35388,"UNIFORM_ARRAY_STRIDE",n,c),g=[];for(let _=0;_<c;_++){if(d[_]!==r)throw Error(`Failed to reflect WebGL uniform block "${n}": active uniform index ${l[_]} belongs to block ${d[_]}, expected ${r}`);let v=l[_],w=e.getActiveUniform(t,v);if(!w)throw Error(`Failed to reflect WebGL uniform block "${n}": getActiveUniform(${v}) returned null`);let P=Kr(f[_],n,`UNIFORM_TYPE[${_}]`,1),L=Kr(u[_],n,`UNIFORM_SIZE[${_}]`,1),S=Kr(h[_],n,`UNIFORM_OFFSET[${_}]`,0),C=Kr(p[_],n,`UNIFORM_ARRAY_STRIDE[${_}]`,0);if(w.type!==P||w.size!==L)throw Error(`Failed to reflect WebGL uniform block "${n}": getActiveUniform(${v}) disagrees with getActiveUniforms`);g.push({name:w.name,format:_c(P),arrayLength:L,byteOffset:S,byteStride:C})}let m={name:n,location:s,byteLength:a,vertex:Boolean(o(35396,"UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER")),fragment:Boolean(o(35398,"UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER")),uniformCount:c,uniforms:g},x=new Set(m.uniforms.map((_)=>_.name.split(".")[0]).filter((_)=>Boolean(_))),y=m.name.replace(/Uniforms$/,"");if(x.size===1&&!x.has(m.name)&&!x.has(y)){let[_]=x;E.warn(`Uniform block "${m.name}" uses GLSL instance "${_}". luma.gl binds uniform buffers by block name ("${m.name}") and alias ("${y}"). Prefer matching the instance name to one of those to avoid confusing silent mismatches.`)()}return m}function To(e,t,r,i,n,o,s){let a=e.getActiveUniforms(t,r,i);if(a===null)throw Error(`Failed to reflect WebGL uniform block "${o}": ${n} returned null`);return W0(a,o,n,s)}function W0(e,t,r,i){if(!Array.isArray(e)&&!ArrayBuffer.isView(e))throw Error(`Failed to reflect WebGL uniform block "${t}": ${r} returned a non-array value`);let n=Array.from(e);if(n.length!==i||n.some((o)=>!Number.isInteger(o)))throw Error(`Failed to reflect WebGL uniform block "${t}": ${r} returned ${n.length} invalid values, expected ${i}`);return n}function Kr(e,t,r,i){if(!Number.isInteger(e)||e<i)throw Error(`Failed to reflect WebGL uniform block "${t}": ${r} returned ${String(e)}`);return e}function PI(e){let t=Rr(e.uniformTypes,{layout:"std140"}),r=SI(e.uniformTypes,t.fields);return{type:"uniform",name:e.name,group:0,location:0,minBindingSize:t.byteLength,uniforms:r}}function SI(e,t){let r=[],i=(o,s)=>{if(typeof s==="string"){let a=t[o];if(!a)throw Error(`Missing std140 layout field ${o}`);r.push({name:o,format:a.shaderType,arrayLength:1,byteOffset:a.offset*4,byteStride:0});return}if(Array.isArray(s)){n(o,s[0],s[1]);return}for(let[a,c]of Object.entries(s))i(`${o}.${a}`,c)},n=(o,s,a)=>{if(typeof s==="string"){let c=t[`${o}[0]`],l=a>1?t[`${o}[1]`]:void 0;if(!c)throw Error(`Missing std140 array layout field ${o}[0]`);r.push({name:`${o}[0]`,format:c.shaderType,arrayLength:a,byteOffset:c.offset*4,byteStride:l?(l.offset-c.offset)*4:0});return}if(Array.isArray(s))throw Error(`Nested uniform arrays are not supported for ${o}`);for(let[c,l]of Object.entries(s)){if(typeof l!=="string")throw Error(`Composite uniform array members are not supported for ${o}`);let f=`${o}[0].${c}`,u=`${o}[1].${c}`,d=t[f],h=a>1?t[u]:void 0;if(!d)throw Error(`Missing std140 array layout field ${f}`);r.push({name:f,format:d.shaderType,arrayLength:a,byteOffset:d.offset*4,byteStride:h?(h.offset-d.offset)*4:0})}};for(let[o,s]of Object.entries(e))i(o,s);return r}function TI(e){return e.type==="uniform"&&Number.isInteger(e.minBindingSize)&&e.minBindingSize>=0&&Array.isArray(e.uniforms)&&e.uniforms.every((t)=>typeof t.name==="string"&&typeof t.format==="string"&&Number.isInteger(t.arrayLength)&&t.arrayLength>0&&Number.isInteger(t.byteOffset)&&t.byteOffset>=0&&Number.isInteger(t.byteStride)&&t.byteStride>=0)}function LI(e){if(e[e.length-1]!=="]")return{name:e,length:1,isArray:!1};let r=/([^[]*)(\[[0-9]+\])?/.exec(e);return{name:Kt(r?.[1],`Failed to parse GLSL uniform name ${e}`),length:r?.[2]?1:0,isArray:Boolean(r?.[2])}}var j0=b(()=>{O();xc()});function AI(e,t){let r={...e,attributes:e.attributes.map((i)=>({...i})),bindings:e.bindings.map((i)=>({...i}))};for(let i of t?.attributes||[]){let n=r.attributes.find((o)=>o.name===i.name);if(!n)E.warn(`shader layout attribute ${i.name} not present in shader`);else n.type=i.type||n.type,n.stepMode=i.stepMode||n.stepMode}for(let i of t?.bindings||[]){let n=Y0(r,i.name);if(!n){E.warn(`shader layout binding ${i.name} not present in shader`);continue}Object.assign(n,i)}return r}function Y0(e,t){return e.bindings.find((r)=>r.name===t||r.name===`${t}Uniforms`||`${r.name}Uniforms`===t)}function H0(e,t){return e[t]||e[`${t}Uniforms`]||e[t.replace(/Uniforms$/,"")]}var Fh;var q0=b(()=>{O();F0();lc();cc();mc();Dh();j0();Fh=class Fh extends He{device;handle;vs;fs;introspectedLayout;bindings={};uniforms={};varyings=null;_uniformCount=0;_uniformSetters={};get[Symbol.toStringTag](){return"WEBGLRenderPipeline"}constructor(e,t){super(e,t);this.device=e;let r=this.sharedRenderPipeline||this.device._createSharedRenderPipelineWebGL(t);this.sharedRenderPipeline=r,this.handle=r.handle,this.vs=r.vs,this.fs=r.fs,this.linkStatus=r.linkStatus,this.introspectedLayout=V0(this.device.gl,this.handle,{uniformBlockLayouts:t._uniformBlockLayouts,shaderLayout:t.shaderLayout}),this.device._setWebGLDebugMetadata(this.handle,this,{spector:{id:this.props.id}}),this.shaderLayout=t.shaderLayout?AI(this.introspectedLayout,t.shaderLayout):this.introspectedLayout}destroy(){if(this.destroyed)return;if(this.sharedRenderPipeline&&!this.props._sharedRenderPipeline)this.sharedRenderPipeline.destroy();this.destroyResource()}setBindings(e,t){let r=_i(Or(this.shaderLayout,e));for(let[i,n]of Object.entries(r)){let o=Y0(this.shaderLayout,i);if(!o){let s=this.shaderLayout.bindings.map((a)=>`"${a.name}"`).join(", ");if(!t?.disableWarnings)E.warn(`No binding "${i}" in render pipeline "${this.id}", expected one of ${s}`,n)()}else{if(!n)E.warn(`Unsetting binding "${i}" in render pipeline "${this.id}"`)();switch(o.type){case"uniform":if(!(n instanceof Ct)&&!(n.buffer instanceof Ct))throw Error("buffer value");break;case"texture":if(!(n instanceof $t||n instanceof Vt||n instanceof Gt))throw Error(`${this} Bad texture binding for ${i}`);break;case"sampler":E.warn(`Ignoring sampler ${i}`)();break;default:throw Error(o.type)}this.bindings[i]=n}}}draw(e){let t=e.renderPass,r=e.bindGroups?_i(e.bindGroups):e.bindings||this.bindings;return t.setPipeline(this),t.setBindings(r),t.setVertexArray(e.vertexArray),t.draw({parameters:e.parameters,topology:e.topology,isInstanced:e.isInstanced,vertexCount:e.vertexCount,indexCount:e.indexCount,instanceCount:e.instanceCount,firstVertex:e.firstVertex,firstIndex:e.firstIndex,firstInstance:e.firstInstance,baseVertex:e.baseVertex,transformFeedback:e.transformFeedback,uniforms:e.uniforms})}_areTexturesRenderable(e){let t=!0;for(let r of this.shaderLayout.bindings)if(!H0(e,r.name))E.warn(`Binding ${r.name} not found in ${this.id}`)(),t=!1;return t}_applyBindings(e,t){if(this._syncLinkStatus(),this.linkStatus!=="success")return;let{gl:r}=this.device;r.useProgram(this.handle);let i=0,n=0;for(let o of this.shaderLayout.bindings){let s=H0(e,o.name);if(!s)throw Error(`No value for binding ${o.name} in ${this.id}`);switch(o.type){case"uniform":let{name:a}=o,c=r.getUniformBlockIndex(this.handle,a);if(c===4294967295)throw Error(`Invalid uniform block name ${a}`);if(r.uniformBlockBinding(this.handle,c,n),s instanceof Ct)r.bindBufferBase(35345,n,s.handle);else{let f=s;r.bindBufferRange(35345,n,f.buffer.handle,f.offset||0,f.size||f.buffer.byteLength-(f.offset||0))}n+=1;break;case"texture":if(!(s instanceof $t||s instanceof Vt||s instanceof Gt))throw Error("texture");let l;if(s instanceof $t)l=s.texture;else if(s instanceof Vt)l=s;else if(s instanceof Gt&&s.colorAttachments[0]instanceof $t)E.warn("Passing framebuffer in texture binding may be deprecated. Use fbo.colorAttachments[0] instead")(),l=s.colorAttachments[0].texture;else throw Error("No texture");r.activeTexture(33984+i),r.bindTexture(l.glTarget,l.handle),i+=1;break;case"sampler":break;case"storage":case"read-only-storage":throw Error(`binding type '${o.type}' not supported in WebGL`)}}}_applyUniforms(e){for(let t of this.shaderLayout.uniforms||[]){let{name:r,location:i,type:n,textureUnit:o}=t,s=e[r]??o;if(s!==void 0)N0(this.device.gl,i,n,s)}}_syncLinkStatus(){this.linkStatus=this.sharedRenderPipeline.linkStatus}}});var Z0=4,zh;var X0=b(()=>{O();xc();zh=class zh extends Ss{device;handle;vs;fs;linkStatus="pending";constructor(e,t){super(e,t);if(this.device=e,this.handle=t.handle||this.device.gl.createProgram(),this.vs=t.vs,this.fs=t.fs,t.varyings&&t.varyings.length>0)this.device.gl.transformFeedbackVaryings(this.handle,t.varyings,t.bufferMode||35981);this._linkShaders()}destroy(){if(this.destroyed)return;this.device.gl.useProgram(null),this.device.gl.deleteProgram(this.handle),this.handle.destroyed=!0,this.destroyResource()}async _linkShaders(){let{gl:e}=this.device;if(e.attachShader(this.handle,this.vs.handle),e.attachShader(this.handle,this.fs.handle),E.time(Z0,`linkProgram for ${this.id}`)(),e.linkProgram(this.handle),E.timeEnd(Z0,`linkProgram for ${this.id}`)(),!this.device.features.has("compilation-status-async-webgl")){let r=this._getLinkStatus();this._reportLinkStatus(r);return}E.once(1,"RenderPipeline linking is asynchronous")(),await this._waitForLinkComplete(),E.info(2,`RenderPipeline ${this.id} - async linking complete: ${this.linkStatus}`)();let t=this._getLinkStatus();this._reportLinkStatus(t)}async _reportLinkStatus(e){switch(e){case"success":return;default:let t=e==="link-error"?"Link error":"Validation error";switch(this.vs.compilationStatus){case"error":throw this.vs.debugShader(),Error(`${this} ${t} during compilation of ${this.vs}`);case"pending":await this.vs.asyncCompilationStatus,this.vs.debugShader();break;case"success":break}switch(this.fs?.compilationStatus){case"error":throw this.fs.debugShader(),Error(`${this} ${t} during compilation of ${this.fs}`);case"pending":await this.fs.asyncCompilationStatus,this.fs.debugShader();break;case"success":break}let r=this.device.gl.getProgramInfoLog(this.handle);this.device.reportError(Error(`${t} during ${e}: ${r}`),this)(),this.device.debug()}}_getLinkStatus(){let{gl:e}=this.device;if(!e.getProgramParameter(this.handle,35714))return this.linkStatus="error","link-error";if(this._initializeSamplerUniforms(),e.validateProgram(this.handle),!e.getProgramParameter(this.handle,35715))return this.linkStatus="error","validation-error";return this.linkStatus="success","success"}_initializeSamplerUniforms(){let{gl:e}=this.device;e.useProgram(this.handle);let t=0,r=e.getProgramParameter(this.handle,35718);for(let i=0;i<r;i++){let n=e.getActiveUniform(this.handle,i);if(n&&yc(n.type)){let o=n.name.endsWith("[0]"),s=o?n.name.slice(0,-3):n.name,a=e.getUniformLocation(this.handle,s);if(a!==null)t=this._assignSamplerUniform(a,n,o,t)}}}_assignSamplerUniform(e,t,r,i){let{gl:n}=this.device;if(r&&t.size>1){let o=Int32Array.from({length:t.size},(s,a)=>i+a);return n.uniform1iv(e,o),i+t.size}return n.uniform1i(e,i),i+1}async _waitForLinkComplete(){let e=async(i)=>await new Promise((n)=>setTimeout(n,i)),t=10;if(!this.device.features.has("compilation-status-async-webgl")){await e(10);return}let{gl:r}=this.device;for(;;){if(r.getProgramParameter(this.handle,37297))return;await e(10)}}}});function CI(e,t){let{sourceBuffer:r,destinationBuffer:i}=t;e.gl.bindBuffer(36662,r.handle),e.gl.bindBuffer(36663,i.handle),e.gl.copyBufferSubData(36662,36663,t.sourceOffset??0,t.destinationOffset??0,t.size),e.gl.bindBuffer(36662,null),e.gl.bindBuffer(36663,null)}function MI(e,t){let{sourceBuffer:r,byteOffset:i=0,destinationTexture:n,mipLevel:o=0,origin:s=[0,0,0],aspect:a="all",bytesPerRow:c,rowsPerImage:l,size:f}=t;if(a!=="all")throw Error("copyBufferToTexture aspect is not supported in WebGL");n.writeBuffer(r,{byteOffset:i,bytesPerRow:c,rowsPerImage:l,mipLevel:o,x:s[0]??0,y:s[1]??0,z:s[2]??0,width:f[0],height:f[1],depthOrArrayLayers:f[2]})}function II(e,t){let{sourceTexture:r,mipLevel:i=0,aspect:n="all",width:o=t.sourceTexture.width,height:s=t.sourceTexture.height,depthOrArrayLayers:a,origin:c=[0,0,0],destinationBuffer:l,byteOffset:f=0,bytesPerRow:u,rowsPerImage:d}=t;if(r instanceof z){r.readBuffer({x:c[0]??0,y:c[1]??0,z:c[2]??0,width:o,height:s,depthOrArrayLayers:a,mipLevel:i,aspect:n,byteOffset:f},l);return}if(n!=="all")throw Error("aspect not supported in WebGL");if(i!==0||a!==void 0||u||d)throw Error("not implemented");let{framebuffer:h,destroyFramebuffer:p}=K0(r),g;try{let m=l,x=o||h.width,y=s||h.height,_=Kt(h.colorAttachments[0]),v=ac(_.texture.props.format),{format:w,type:P}=v;e.gl.bindBuffer(35051,m.handle),g=e.gl.bindFramebuffer(36160,h.handle),e.gl.readPixels(c[0],c[1],x,y,w,P,f)}finally{if(e.gl.bindBuffer(35051,null),g!==void 0)e.gl.bindFramebuffer(36160,g);if(p)h.destroy()}}function RI(e,t){let{sourceTexture:r,destinationMipLevel:i=0,origin:n=[0,0],destinationOrigin:o=[0,0,0],destinationTexture:s}=t,{width:a=t.destinationTexture.width,height:c=t.destinationTexture.height}=t,{framebuffer:l,destroyFramebuffer:f}=K0(r),[u=0,d=0]=n,[h,p,g]=o,m=e.gl.bindFramebuffer(36160,l.handle),x,y;if(s instanceof Vt)x=s,a=Number.isFinite(a)?a:x.width,c=Number.isFinite(c)?c:x.height,x._bind(0),y=x.glTarget;else throw Error("invalid destination");switch(y){case 3553:case 34067:e.gl.copyTexSubImage2D(y,i,h,p,u,d,a,c);break;case 35866:case 32879:e.gl.copyTexSubImage3D(y,i,h,p,g,u,d,a,c);break;default:}if(x)x._unbind();if(e.gl.bindFramebuffer(36160,m),f)l.destroy()}function K0(e){if(e instanceof z){let{width:t,height:r,id:i}=e;return{framebuffer:e.device.createFramebuffer({id:`framebuffer-for-${i}`,width:t,height:r,colorAttachments:[e]}),destroyFramebuffer:!0}}return{framebuffer:e,destroyFramebuffer:!1}}var Uh;var Q0=b(()=>{O();Xi();mc();Uh=class Uh extends Pn{device;handle=null;commands=[];constructor(e,t={}){super(e,t);this.device=e}_executeCommands(e=this.commands){for(let t of e)switch(t.name){case"copy-buffer-to-buffer":CI(this.device,t.options);break;case"copy-buffer-to-texture":MI(this.device,t.options);break;case"copy-texture-to-buffer":II(this.device,t.options);break;case"copy-texture-to-texture":RI(this.device,t.options);break;default:throw Error(t.name)}}}});function J0(e){switch(e){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 3;case"triangle-list":return 4;case"triangle-strip":return 5;default:throw Error(e)}}function ev(e){switch(e){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 1;case"triangle-list":return 4;case"triangle-strip":return 4;default:throw Error(e)}}var Gh=()=>{};var OI,$h;var tv=b(()=>{O();pc();Yi();Gh();Ih();OI=[1,2,4,8];$h=class $h extends Ot{device;handle=null;glParameters={};pipeline=null;bindings={};bindingsPipeline=null;vertexArray=null;constructor(e,t){super(e,t);this.device=e;let r=this.props.framebuffer,i=!r||r.handle===null;if(i)e.getDefaultCanvasContext()._resizeDrawingBufferIfNeeded();let n;if(!t?.parameters?.viewport)if(!i&&r){let{width:o,height:s}=r;n=[0,0,o,s]}else{let[o,s]=e.getDefaultCanvasContext().getDrawingBufferSize();n=[0,0,o,s]}if(this.device.pushState(),this.setParameters({viewport:n,...this.props.parameters}),!i&&r?.colorAttachments.length){let o=r.colorAttachments.map((s,a)=>36064+a);this.device.gl.drawBuffers(o)}else if(i)this.device.gl.drawBuffers([1029]);if(this.clear(),this.props.timestampQuerySet&&this.props.beginTimestampIndex!==void 0)this.props.timestampQuerySet.writeTimestamp(this.props.beginTimestampIndex)}end(){if(this.destroyed)return;if(this.props.timestampQuerySet&&this.props.endTimestampIndex!==void 0)this.props.timestampQuerySet.writeTimestamp(this.props.endTimestampIndex);this.device.popState(),this.destroy()}pushDebugGroup(e){}popDebugGroup(){}insertDebugMarker(e){}executeBundles(e){throw Error("Render bundles are only supported in WebGPU")}setParameters(e={}){let t={...this.glParameters};if(t.framebuffer=this.props.framebuffer||null,this.props.depthReadOnly)t.depthMask=!this.props.depthReadOnly;if(t.stencilMask=this.props.stencilReadOnly?0:1,t[35977]=this.props.discard,e.viewport)if(e.viewport.length>=6)t.viewport=e.viewport.slice(0,4),t.depthRange=[e.viewport[4],e.viewport[5]];else t.viewport=e.viewport;if(e.scissorRect)t.scissorTest=!0,t.scissor=e.scissorRect;if(e.blendConstant)t.blendColor=e.blendConstant;if(e.stencilReference!==void 0)t[2967]=e.stencilReference,t[36003]=e.stencilReference;if("colorMask"in e)t.colorMask=OI.map((r)=>Boolean(r&e.colorMask));this.glParameters=t,st(this.device.gl,t)}setPipeline(e){this.pipeline=e}setBindings(e,t){if(!this.pipeline)throw Error("RenderPass.setPipeline() must be called before setBindings()");this.bindings=_i(Or(this.pipeline.shaderLayout,e)),this.bindingsPipeline=this.pipeline}setVertexArray(e){this.vertexArray=e}draw(e){let t=this.pipeline,r=this.vertexArray;if(!t)throw Error("RenderPass.setPipeline() must be called before draw()");if(!r)throw Error("RenderPass.setVertexArray() must be called before draw()");if(t.shaderLayout.bindings.length>0&&this.bindingsPipeline!==t)throw Error("RenderPass.setBindings() must be called after setPipeline() before draw()");t._syncLinkStatus();let{parameters:i=t.props.parameters,topology:n=t.props.topology,vertexCount:o,indexCount:s,instanceCount:a,isInstanced:c=!1,firstVertex:l=0,transformFeedback:f,uniforms:u=t.uniforms}=e,d=J0(n),h=Boolean(r.indexBuffer),p=r.indexBuffer?.glIndexType,g=s??o??0;if(t.linkStatus!=="success")return E.info(2,`RenderPipeline:${t.id}.draw() aborted - waiting for shader linking`)(),!1;if(!t._areTexturesRenderable(this.bindings))return E.info(2,`RenderPipeline:${t.id}.draw() aborted - textures not yet loaded`)(),!1;this.device.gl.useProgram(t.handle),r.bindBeforeRender(this);let m=f;if(m)m.begin(t.props.topology);return t._applyBindings(this.bindings,{disableWarnings:t.props.disableWarnings}),t._applyUniforms(u),k0(this.device,i,this.glParameters,()=>{if(h&&c)this.device.gl.drawElementsInstanced(d,g,p,l,a||0);else if(h)this.device.gl.drawElements(d,g,p,l);else if(c)this.device.gl.drawArraysInstanced(d,l,o||0,a||0);else this.device.gl.drawArrays(d,l,o||0);if(m)m.end()}),r.unbindAfterRender(this),!0}drawIndirect(e,t=0){throw Error("Indirect drawing is only supported in WebGPU")}drawIndexedIndirect(e,t=0){throw Error("Indirect drawing is only supported in WebGPU")}beginOcclusionQuery(e){this.props.occlusionQuerySet?.beginOcclusionQuery()}endOcclusionQuery(){this.props.occlusionQuerySet?.endOcclusionQuery()}clear(){let e={...this.glParameters},t=0;if(this.props.clearColors)this.props.clearColors.forEach((r,i)=>{if(r)this.clearColorBuffer(i,r)});if(this.props.clearColor!==!1&&this.props.clearColors===void 0)t|=16384,e.clearColor=this.props.clearColor;if(this.props.clearDepth!==!1)t|=256,e.clearDepth=this.props.clearDepth;if(this.props.clearStencil!==!1)t|=1024,e.clearStencil=this.props.clearStencil;if(t!==0)ct(this.device.gl,e,()=>{this.device.gl.clear(t)})}clearColorBuffer(e=0,t=[0,0,0,0]){ct(this.device.gl,{framebuffer:this.props.framebuffer},()=>{switch(t.constructor){case Int8Array:case Int16Array:case Int32Array:this.device.gl.clearBufferiv(6144,e,t);break;case Uint8Array:case Uint8ClampedArray:case Uint16Array:case Uint32Array:this.device.gl.clearBufferuiv(6144,e,t);break;case Float32Array:this.device.gl.clearBufferfv(6144,e,t);break;default:throw Error("clearColorBuffer: color must be typed array")}})}}});var bc;var rv=b(()=>{O();Q0();tv();bc=class bc extends En{device;handle=null;commandBuffer;constructor(e,t){super(e,t);this.device=e,this.commandBuffer=new Uh(e,{id:this.id,userData:this.userData})}destroy(){this.destroyResource()}finish(){return this.destroy(),this.commandBuffer}beginRenderPass(e={}){return new $h(this.device,this._applyTimeProfilingToPassProps(e))}beginComputePass(e={}){throw Error("ComputePass not supported in WebGL")}copyBufferToBuffer(e){this.commandBuffer.commands.push({name:"copy-buffer-to-buffer",options:e})}copyBufferToTexture(e){this.commandBuffer.commands.push({name:"copy-buffer-to-texture",options:e})}copyTextureToBuffer(e){this.commandBuffer.commands.push({name:"copy-texture-to-buffer",options:e})}copyTextureToTexture(e){this.commandBuffer.commands.push({name:"copy-texture-to-texture",options:e})}pushDebugGroup(e){}popDebugGroup(){}insertDebugMarker(e){}resolveQuerySet(e,t,r){throw Error("resolveQuerySet is not supported in WebGL")}writeTimestamp(e,t){e.writeTimestamp(t)}}});function iv(e){let{target:t,source:r,start:i=0,count:n=1}=e,o=r.length,s=n*o,a=0;for(let c=i;a<o;a++)t[c++]=r[a]??0;while(a<s)if(a<s-a)t.copyWithin(i+a,i,i+a),a*=2;else t.copyWithin(i+a,i,i+s-a),a=s;return e.target}function BI(e){if(Array.isArray(e))return new Float32Array(e);return e}function kI(e,t){if(!e||!t||e.length!==t.length||e.constructor!==t.constructor)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}var vc;var nv=b(()=>{O();br();yh();vc=class vc extends Sn{get[Symbol.toStringTag](){return"VertexArray"}device;handle;attributeInfosByLocation;buffer=null;bufferValue=null;static isConstantAttributeZeroSupported(e){return Ql()==="Chrome"}constructor(e,t){super(e,t);this.device=e,this.handle=this.device.gl.createVertexArray(),this.attributeInfosByLocation=Array(this.maxVertexAttributes).fill(null);for(let r of Object.values(In(t.shaderLayout,t.bufferLayout)))this.attributeInfosByLocation[r.location]=r}destroy(){if(super.destroy(),this.buffer)this.buffer?.destroy();if(this.handle)this.device.gl.deleteVertexArray(this.handle),this.handle=void 0}setIndexBuffer(e){let t=e;if(t&&t.glTarget!==34963)throw Error("Use .setBuffer()");this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34963,t?t.handle:null),this.indexBuffer=t,this.device.gl.bindVertexArray(null)}setBuffer(e,t){let r=t;if(r.glTarget===34963)throw Error("Use .setIndexBuffer()");let{size:i,type:n,stride:o,offset:s,normalized:a,integer:c,divisor:l}=this._getAccessor(e);if(this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34962,r.handle),c)this.device.gl.vertexAttribIPointer(e,i,n,o,s);else this.device.gl.vertexAttribPointer(e,i,n,a,o,s);this.device.gl.bindBuffer(34962,null),this.device.gl.enableVertexAttribArray(e),this.device.gl.vertexAttribDivisor(e,l||0),this.attributes[e]=r,this.device.gl.bindVertexArray(null)}setConstantWebGL(e,t){this._enable(e,!1),this.attributes[e]=t}bindBeforeRender(){this.device.gl.bindVertexArray(this.handle),this._applyConstantAttributes()}unbindAfterRender(){this.device.gl.bindVertexArray(null)}_applyConstantAttributes(){for(let e=0;e<this.maxVertexAttributes;++e){let t=this.attributes[e];if(ArrayBuffer.isView(t))this.device.setConstantAttributeWebGL(e,t)}}_getAccessor(e){let t=this.attributeInfosByLocation[e];if(!t)throw Error(`Unknown attribute location ${e}`);let r=ic(t.bufferDataType);return{size:t.bufferComponents,type:r,stride:t.byteStride,offset:t.byteOffset,normalized:t.normalized,integer:t.integer,divisor:t.stepMode==="instance"?1:0}}_enable(e,t=!0){let i=vc.isConstantAttributeZeroSupported(this.device)||e!==0;if(t||i){if(e=Number(e),this.device.gl.bindVertexArray(this.handle),t)this.device.gl.enableVertexAttribArray(e);else this.device.gl.disableVertexAttribArray(e);this.device.gl.bindVertexArray(null)}}getConstantBuffer(e,t){let r=BI(t),i=r.byteLength*e,n=r.length*e;if(this.buffer&&i!==this.buffer.byteLength)throw Error(`Buffer size is immutable, byte length ${i} !== ${this.buffer.byteLength}.`);let o=!this.buffer;if(this.buffer=this.buffer||this.device.createBuffer({byteLength:i}),o||=!kI(r,this.bufferValue),o){let s=Hf(t.constructor,n);iv({target:s,source:r,start:0,count:n}),this.buffer.write(s),this.bufferValue=t}return this.buffer}}});function ov(e){if(typeof e==="number")return Number.isInteger(e);return/^\d+$/.test(e)}var Vh;var sv=b(()=>{O();wc();Gh();Vh=class Vh extends Tn{device;gl;handle;layout;buffers={};unusedBuffers={};bindOnUse=!0;_bound=!1;constructor(e,t){super(e,t);if(this.device=e,this.gl=e.gl,this.handle=this.props.handle||this.gl.createTransformFeedback(),this.layout=this.props.layout,t.buffers)this.setBuffers(t.buffers);Object.seal(this)}destroy(){this.gl.deleteTransformFeedback(this.handle),super.destroy()}begin(e="point-list"){if(this.gl.bindTransformFeedback(36386,this.handle),this.bindOnUse)this._bindBuffers();this.gl.beginTransformFeedback(ev(e))}end(){if(this.gl.endTransformFeedback(),this.bindOnUse)this._unbindBuffers();this.gl.bindTransformFeedback(36386,null)}setBuffers(e){this.buffers={},this.unusedBuffers={},this.bind(()=>{for(let[t,r]of Object.entries(e))this.setBuffer(t,r)})}setBuffer(e,t){let r=this._getVaryingIndex(e),{buffer:i,byteLength:n,byteOffset:o}=this._getBufferRange(t);if(r<0){this.unusedBuffers[e]=i,E.warn(`${this.id} unusedBuffers varying buffer ${e}`)();return}if(this.buffers[r]={buffer:i,byteLength:n,byteOffset:o},!this.bindOnUse)this._bindBuffer(r,i,o,n)}getBuffer(e){if(ov(e))return this.buffers[e]||null;let t=this._getVaryingIndex(e);return this.buffers[t]??null}bind(e=this.handle){if(typeof e!=="function")return this.gl.bindTransformFeedback(36386,e),this;let t;if(!this._bound)this.gl.bindTransformFeedback(36386,this.handle),this._bound=!0,t=e(),this._bound=!1,this.gl.bindTransformFeedback(36386,null);else t=e();return t}unbind(){this.bind(null)}_getBufferRange(e){if(e instanceof Ct)return{buffer:e,byteOffset:0,byteLength:e.byteLength};let{buffer:t,byteOffset:r=0,byteLength:i=e.buffer.byteLength}=e;return{buffer:t,byteOffset:r,byteLength:i}}_getVaryingIndex(e){if(ov(e))return Number(e);for(let t of this.layout.varyings||[])if(e===t.name)return t.location;return-1}_bindBuffers(){for(let[e,t]of Object.entries(this.buffers)){let{buffer:r,byteLength:i,byteOffset:n}=this._getBufferRange(t);this._bindBuffer(Number(e),r,n,i)}}_unbindBuffers(){for(let e in this.buffers)this.gl.bindBufferBase(35982,Number(e),null)}_bindBuffer(e,t,r=0,i){let n=t&&t.handle;if(!n||i===void 0)this.gl.bindBufferBase(35982,e,n);else this.gl.bindBufferRange(35982,e,n,r,i)}}});var Wh;var av=b(()=>{O();Wh=class Wh extends Ln{device;handle;_timestampPairs=[];_pendingReads=new Set;_occlusionQuery=null;_occlusionActive=!1;get[Symbol.toStringTag](){return"QuerySet"}constructor(e,t){super(e,t);if(this.device=e,t.type==="timestamp"){if(t.count<2)throw Error("Timestamp QuerySet requires at least two query slots");this._timestampPairs=Array(Math.ceil(t.count/2)).fill(null).map(()=>({activeQuery:null,completedQueries:[]})),this.handle=null}else{if(t.count>1)throw Error("WebGL occlusion QuerySet can only have one value");let r=this.device.gl.createQuery();if(!r)throw Error("WebGL query not supported");this.handle=r}Object.seal(this)}destroy(){if(this.destroyed)return;if(this.handle)this.device.gl.deleteQuery(this.handle);for(let e of this._timestampPairs){if(e.activeQuery)this._cancelPendingQuery(e.activeQuery),this.device.gl.deleteQuery(e.activeQuery.handle);for(let t of e.completedQueries)this._cancelPendingQuery(t),this.device.gl.deleteQuery(t.handle)}if(this._occlusionQuery)this._cancelPendingQuery(this._occlusionQuery),this.device.gl.deleteQuery(this._occlusionQuery.handle);for(let e of Array.from(this._pendingReads))this._cancelPendingQuery(e);this.destroyResource()}isResultAvailable(e){if(this.props.type==="timestamp"){if(e===void 0)return this._timestampPairs.some((t,r)=>this._isTimestampPairAvailable(r));return this._isTimestampPairAvailable(this._getTimestampPairIndex(e))}if(!this._occlusionQuery)return!1;return this._pollQueryAvailability(this._occlusionQuery)}async readResults(e){let t=e?.firstQuery||0,r=e?.queryCount||this.props.count-t;if(this._validateRange(t,r),this.props.type==="timestamp"){let i=Array(r).fill(0n),n=Math.floor(t/2),o=Math.floor((t+r-1)/2);for(let s=n;s<=o;s++){let a=await this._consumeTimestampPairResult(s),c=s*2,l=c+1;if(c>=t&&c<t+r)i[c-t]=0n;if(l>=t&&l<t+r)i[l-t]=a}return i}if(!this._occlusionQuery)throw Error("Occlusion query has not been started");return[await this._consumeQueryResult(this._occlusionQuery)]}async readTimestampDuration(e,t){if(this.props.type!=="timestamp")throw Error("Timestamp durations require a timestamp QuerySet");if(e<0||t>=this.props.count||t<=e)throw Error("Timestamp duration range is out of bounds");if(e%2!==0||t!==e+1)throw Error("WebGL timestamp durations require adjacent even/odd query indices");let r=await this._consumeTimestampPairResult(this._getTimestampPairIndex(e));return Number(r)/1e6}beginOcclusionQuery(){if(this.props.type!=="occlusion")throw Error("Occlusion queries require an occlusion QuerySet");if(!this.handle)throw Error("WebGL occlusion query is not available");if(this._occlusionActive)throw Error("Occlusion query is already active");this.device.gl.beginQuery(35887,this.handle),this._occlusionQuery={handle:this.handle,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null},this._occlusionActive=!0}endOcclusionQuery(){if(!this._occlusionActive)throw Error("Occlusion query is not active");this.device.gl.endQuery(35887),this._occlusionActive=!1}writeTimestamp(e){if(this.props.type!=="timestamp")throw Error("Timestamp writes require a timestamp QuerySet");let t=this._getTimestampPairIndex(e),r=this._timestampPairs[t];if(e%2===0){if(r.activeQuery)throw Error("Timestamp query pair is already active");let i=this.device.gl.createQuery();if(!i)throw Error("WebGL query not supported");let n={handle:i,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null};this.device.gl.beginQuery(35007,i),r.activeQuery=n;return}if(!r.activeQuery)throw Error("Timestamp query pair was ended before it was started");this.device.gl.endQuery(35007),r.completedQueries.push(r.activeQuery),r.activeQuery=null}_validateRange(e,t){if(e<0||t<0||e+t>this.props.count)throw Error("Query read range is out of bounds")}_getTimestampPairIndex(e){if(e<0||e>=this.props.count)throw Error("Query index is out of bounds");return Math.floor(e/2)}_isTimestampPairAvailable(e){let t=this._timestampPairs[e];if(!t||t.completedQueries.length===0)return!1;return this._pollQueryAvailability(t.completedQueries[0])}_pollQueryAvailability(e){if(e.cancelled||this.destroyed)return e.result=0n,!0;if(e.result!==null||e.disjoint)return!0;if(!this.device.gl.getQueryParameter(e.handle,34919))return!1;let r=Boolean(this.device.gl.getParameter(36795));return e.disjoint=r,e.result=r?0n:BigInt(this.device.gl.getQueryParameter(e.handle,34918)),!0}async _consumeTimestampPairResult(e){let t=this._timestampPairs[e];if(!t||t.completedQueries.length===0)throw Error("Timestamp query pair has no completed result");let r=t.completedQueries.shift();try{return await this._consumeQueryResult(r)}finally{this.device.gl.deleteQuery(r.handle)}}_consumeQueryResult(e){if(e.promise)return e.promise;return this._pendingReads.add(e),e.promise=new Promise((t,r)=>{e.resolve=t,e.reject=r;let i=()=>{if(e.pollRequestId=null,e.cancelled||this.destroyed){this._pendingReads.delete(e),e.promise=null,e.resolve=null,e.reject=null,t(0n);return}if(!this._pollQueryAvailability(e)){e.pollRequestId=this._requestAnimationFrame(i);return}if(this._pendingReads.delete(e),e.promise=null,e.resolve=null,e.reject=null,e.disjoint)r(Error("GPU timestamp query was invalidated by a disjoint event"));else t(e.result||0n)};i()}),e.promise}_cancelPendingQuery(e){if(this._pendingReads.delete(e),e.cancelled=!0,e.pollRequestId!==null)this._cancelAnimationFrame(e.pollRequestId),e.pollRequestId=null;if(e.resolve){let t=e.resolve;e.promise=null,e.resolve=null,e.reject=null,t(0n)}}_requestAnimationFrame(e){return requestAnimationFrame(e)}_cancelAnimationFrame(e){cancelAnimationFrame(e)}}});var jh;var cv=b(()=>{O();jh=class jh extends An{device;gl;handle;signaled;_signaled=!1;constructor(e,t={}){super(e,{});this.device=e,this.gl=e.gl;let r=this.props.handle||this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!r)throw Error("Failed to create WebGL fence");this.handle=r,this.signaled=new Promise((i)=>{let n=()=>{let o=this.gl.clientWaitSync(this.handle,0,0);if(o===this.gl.ALREADY_SIGNALED||o===this.gl.CONDITION_SATISFIED)this._signaled=!0,i();else setTimeout(n,1)};n()})}isSignaled(){if(this._signaled)return!0;let e=this.gl.getSyncParameter(this.handle,this.gl.SYNC_STATUS);return this._signaled=e===this.gl.SIGNALED,this._signaled}destroy(){if(!this.destroyed)this.gl.deleteSync(this.handle)}}});function Hh(e){switch(e){case 6406:case 33326:case 6403:case 36244:return 1;case 33339:case 33340:case 33328:case 33320:case 33319:return 2;case 6407:case 36248:case 34837:return 3;case 6408:case 36249:case 34836:return 4;default:return 0}}function lv(e){switch(e){case 5121:return 1;case 33635:case 32819:case 32820:return 2;case 5126:return 4;default:return 0}}var fv=()=>{};function uv(e,t){let{sourceX:r=0,sourceY:i=0,sourceAttachment:n=0}=t||{},{target:o=null,sourceWidth:s,sourceHeight:a,sourceDepth:c,sourceFormat:l,sourceType:f}=t||{},{framebuffer:u,deleteFramebuffer:d}=hv(e),{gl:h,handle:p}=u;s||=u.width,a||=u.height;let g=u.colorAttachments[n]?.texture;if(!g)throw Error(`Invalid framebuffer attachment ${n}`);c=g?.depth||1,l||=g?.glFormat||6408,f||=g?.glType||5121,o=NI(o,f,l,s,a,c);let m=ae.getDataType(o);f=f||z0(m);let x=h.bindFramebuffer(36160,p);if(h.readBuffer(36064+n),h.readPixels(r,i,s,a,l,f,o),h.readBuffer(36064),h.bindFramebuffer(36160,x||null),d)u.destroy();return o}function dv(e,t){let{target:r,sourceX:i=0,sourceY:n=0,sourceFormat:o=6408,targetByteOffset:s=0}=t||{},{sourceWidth:a,sourceHeight:c,sourceType:l}=t||{},{framebuffer:f,deleteFramebuffer:u}=hv(e);a=a||f.width,c=c||f.height;let d=f;l=l||5121;let h=r;if(!h){let g=Hh(o),m=lv(l),x=s+a*c*g*m;h=d.device.createBuffer({byteLength:x})}let p=e.device.createCommandEncoder();if(p.copyTextureToBuffer({sourceTexture:e,width:a,height:c,origin:[i,n],destinationBuffer:h,byteOffset:s}),p.destroy(),u)f.destroy();return h}function hv(e){if(!(e instanceof Cr))return{framebuffer:DI(e),deleteFramebuffer:!0};return{framebuffer:e,deleteFramebuffer:!1}}function DI(e,t){let{device:r,width:i,height:n,id:o}=e;return r.createFramebuffer({...t,id:`framebuffer-for-${o}`,width:i,height:n,colorAttachments:[e]})}function NI(e,t,r,i,n,o){if(e)return e;t||=5121;let s=gc(t),a=ae.getTypedArrayConstructor(s),c=Hh(r);return new a(i*n*c)}var pv=b(()=>{O();xc();fv();Nh()});function gv(e){let t=new Map;for(let r in e){let i=e[r];if(r<"a"){let n=t.get(i);t.set(i,n?`${n}, GL.${r}`:`GL.${r}`)}}return t}function FI(e,t,r){switch(r.length){case 1:e.gl.vertexAttrib1fv(t,r);break;case 2:e.gl.vertexAttrib2fv(t,r);break;case 3:e.gl.vertexAttrib3fv(t,r);break;case 4:e.gl.vertexAttrib4fv(t,r);break;default:}}function zI(e,t,r){e.gl.vertexAttribI4iv(t,r)}function UI(e,t,r){e.gl.vertexAttribI4uiv(t,r)}function GI(e,t){if(!e||!t||e.length!==t.length||e.constructor!==t.constructor)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}var Be;var Ec=b(()=>{O();_h();g0();y0();T0();L0();A0();C0();dh();Xi();I0();lc();O0();D0();mc();cc();q0();X0();rv();nv();sv();av();cv();pv();Yi();pc();Be=class Be extends Rt{static getDeviceFromContext(e){if(!e)return null;return e.luma?.device??null}type="webgl";handle;features;limits;info;canvasContext;preferredColorFormat="rgba8unorm";preferredDepthFormat="depth24plus";commandEncoder;lost;_resolveContextLost;_isLost=!1;gl;_glKeyByValue=null;_constants;extensions;_polyfilled=!1;spectorJS;get[Symbol.toStringTag](){return"WebGLDevice"}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}isVertexFormatSupported(e){switch(e){case"unorm8x4-bgra":return!1;default:return!0}}constructor(e){super({...e,id:e.id||M0("webgl-device")});let t=Rt._getCanvasContextProps(e);if(!t)throw Error("WebGLDevice requires props.createCanvasContext to be set");let r=t.canvas?.gl??null,i=Be.getDeviceFromContext(r);if(i)throw Error(`WebGL context already attached to device ${i.id}`);this.canvasContext=new Th(this,t),this.lost=new Promise((l)=>{this._resolveContextLost=l});let n={...e.webgl};if(t.alphaMode==="premultiplied")n.premultipliedAlpha=!0;if(e.powerPreference!==void 0)n.powerPreference=e.powerPreference;if(e.failIfMajorPerformanceCaveat!==void 0)n.failIfMajorPerformanceCaveat=e.failIfMajorPerformanceCaveat;let s=this.props._handle||p0(this.canvasContext.canvas,{onContextLost:(l)=>this._resolveContextLost?.({reason:"destroyed",message:"Entered sleep mode, or too many apps or browser tabs are using the GPU."}),onContextRestored:(l)=>{console.log("WebGL context restored")}},n);if(!s)throw Error("WebGL context creation failed");if(i=Be.getDeviceFromContext(s),i){if(e._reuseDevices)return E.log(1,`Not creating a new Device, instead returning a reference to Device ${i.id} already attached to WebGL context`,i)(),this.canvasContext.destroy(),i._reused=!0,i;throw Error(`WebGL context already attached to device ${i.id}`)}this.handle=s,this.gl=s,this.spectorJS=n0({...this.props,gl:this.handle});let a=wo(this.handle);if(a.device=this,!a.extensions)a.extensions={};if(this.extensions=a.extensions,this.info=m0(this.gl,this.extensions),this.limits=new Sh(this.gl),this.features=new Ph(this.gl,this.extensions,this.props._disabledFeatures),this.props._initializeFeatures)this.features.initializeFeatures();if(new At(this.gl,{log:(...l)=>E.log(1,...l)()}).trackState(this.gl,{copyState:!1}),e.debug||e.debugWebGL)this.gl=r0(this.gl,{debugWebGL:!0,traceWebGL:e.debugWebGL}),E.warn("WebGL debug mode activated. Performance reduced.")();if(e.debugWebGL)E.level=Math.max(E.level,1);this.commandEncoder=new bc(this,{id:`${this}-command-encoder`}),this.canvasContext._startObservers()}destroy(){if(!this.props._reuseDevices&&!this._reused){this._isLost=!0,this.commandEncoder?.destroy();let e=wo(this.handle);e.device=null}}get isLost(){return this._isLost||this.gl.isContextLost()}createCanvasContext(e){throw Error("WebGL only supports a single canvas")}createPresentationContext(e){return new Lh(this,e||{})}createBuffer(e){let t=this._normalizeBufferProps(e);return new Ct(this,t)}createTexture(e){return new Vt(this,e)}createExternalTexture(e){throw Error("ExternalTexture is not available on WebGL")}createSampler(e){return new kh(this,e)}createShader(e){return new Ch(this,e)}createFramebuffer(e){return new Gt(this,e)}createVertexArray(e){return new vc(this,e)}createTransformFeedback(e){return new Vh(this,e)}createQuerySet(e){return new Wh(this,e)}createFence(){return new jh(this)}createRenderPipeline(e){return new Fh(this,e)}_createSharedRenderPipelineWebGL(e){return new zh(this,e)}createComputePipeline(e){throw Error("ComputePipeline not supported in WebGL")}createRenderBundleEncoder(e){throw Error("Render bundles are only supported in WebGPU")}createCommandEncoder(e={}){return new bc(this,e)}submit(e){let t=null;if(!e)({submittedCommandEncoder:t,commandBuffer:e}=this._finalizeDefaultCommandEncoderForSubmit());try{if(e._executeCommands(),t)t.resolveTimeProfilingQuerySet().then(()=>{this.commandEncoder._gpuTimeMs=t._gpuTimeMs}).catch(()=>{})}finally{e.destroy()}}writeBufferViaCommandEncoder(e,t,r,i=0){t.write(r,i)}_finalizeDefaultCommandEncoderForSubmit(){let e=this.commandEncoder,t=e.finish();return this.commandEncoder.destroy(),this.commandEncoder=this.createCommandEncoder({id:e.props.id,timeProfilingQuerySet:e.getTimeProfilingQuerySet()}),{submittedCommandEncoder:e,commandBuffer:t}}readPixelsToArrayWebGL(e,t){return uv(e,t)}readPixelsToBufferWebGL(e,t){return dv(e,t)}setParametersWebGL(e){st(this.gl,e)}getParametersWebGL(e){return rc(this.gl,e)}withParametersWebGL(e,t){return ct(this.gl,e,t)}resetWebGL(){E.warn("WebGLDevice.resetWebGL is deprecated, use only for debugging")(),f0(this.gl)}_getDeviceSpecificTextureFormatCapabilities(e){return E0(this.gl,e,this.extensions)}loseDevice(){let e=!1,r=this.getExtension("WEBGL_lose_context").WEBGL_lose_context;if(r)e=!0,r.loseContext();return this._resolveContextLost?.({reason:"destroyed",message:"Application triggered context loss"}),e}pushState(){At.get(this.gl).push()}popState(){At.get(this.gl).pop()}getGLKey(e,t){let r=this._getGLKeyByValue().get(Number(e));if(r)return r;return t?.emptyIfUnknown?"":String(e)}getGLKeys(e){let t={emptyIfUnknown:!0};return Object.entries(e).reduce((r,[i,n])=>(r[`${i}:${this.getGLKey(i,t)}`]=`${n}:${this.getGLKey(n,t)}`,r),{})}_getGLKeyByValue(){return this._glKeyByValue??=gv(this.gl),this._glKeyByValue}setConstantAttributeWebGL(e,t){let r=this.limits.maxVertexAttributes;this._constants=this._constants||Array(r).fill(null);let i=this._constants[e];if(i&&GI(i,t))E.info(1,`setConstantAttributeWebGL(${e}) could have been skipped, value unchanged`)();switch(this._constants[e]=t,t.constructor){case Float32Array:FI(this,e,t);break;case Int32Array:zI(this,e,t);break;case Uint32Array:UI(this,e,t);break;default:throw Error("constant")}}getExtension(e){return at(this.gl,e,this.extensions),this.extensions}_setWebGLDebugMetadata(e,t,r){e.luma=t;let i={props:r.spector,id:r.spector.id};e.__SPECTOR_Metadata=i}}});function $I(e){if(typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext)return!0;return Boolean(e&&typeof e.createVertexArray==="function")}function mv(e){return{...e,debug:e.debug??Rt.defaultProps.debug,debugWebGL:e.debugWebGL??Rt.defaultProps.debugWebGL,debugSpectorJS:e.debugSpectorJS??Boolean(E.get("debug-spectorjs"))}}async function _v(e){let t=[];if(e.debugWebGL||e.debug)t.push(t0());if(e.debugSpectorJS)t.push(i0(e));let r=await Promise.allSettled(t);for(let i of r)if(i.status==="rejected")E.error(`Failed to initialize debug libraries ${i.reason}`)()}var Lo=1,yv,Ao;var xv=b(()=>{O();Jb();dh();yv=class yv extends ps{type="webgl";enforceWebGL2(e){Qb(e)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(e){if(typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext)return!0;if(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext)E.warn("WebGL1 is not supported",e)();return!1}async attach(e,t={}){await Promise.resolve().then(() => Ec());if(e instanceof Be)return e;let i=Be.getDeviceFromContext(e);if(i)return i;if(!$I(e))throw Error("Invalid WebGL2RenderingContext");t=mv(t),await _v(t);let n=t.createCanvasContext===!0?{}:t.createCanvasContext;return new Be({...t,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...n}})}async create(e={}){await Promise.resolve().then(() => Ec());e=mv(e),await _v(e);try{let r=new Be(e);E.groupCollapsed(Lo,`WebGLDevice ${r.id} created`)();let i=`${r._reused?"Reusing":"Created"} device with WebGL2 ${r.props.debug?"debug ":""}context: ${r.info.vendor}, ${r.info.renderer} for canvas: ${r.canvasContext.id}`;return E.probe(Lo,i)(),E.table(Lo,r.info)(),r}finally{E.groupEnd(Lo)(),E.info(Lo,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}};Ao=new yv});var wc=b(()=>{xv();Ec();lc()});class hr{buffer;format;length;byteOffset;byteStride;constructor(e){let t=q.getVertexFormatInfo(e.format).byteLength,r=e.byteOffset??0,i=e.byteStride??t;if(qh(e.length,"GPUDataView length"),qh(r,"GPUDataView byteOffset"),qh(i,"GPUDataView byteStride"),i<t)throw Error(`GPUDataView byteStride ${i} is smaller than ${e.format} byte length ${t}`);let n=e.length===0?0:(e.length-1)*i+t,o=r+n;if(!Number.isSafeInteger(n)||!Number.isSafeInteger(o))throw Error("GPUDataView byte range must use safe integers");if(o>e.buffer.byteLength)throw Error("GPUDataView exceeds its backing buffer byte length");this.buffer=e.buffer,this.format=e.format,this.length=e.length,this.byteOffset=r,this.byteStride=i}get elementByteLength(){return q.getVertexFormatInfo(this.format).byteLength}get byteLength(){return this.length===0?0:(this.length-1)*this.byteStride+this.elementByteLength}}function qh(e,t){if(!Number.isSafeInteger(e)||e<0)throw Error(`${t} must be a non-negative safe integer`)}var Zh=b(()=>{O()});function Mc(e){return Boolean(e&&typeof e==="object"&&e.type==="struct")}function Mv(e,t){let r=Object.entries(e);if(r.length===0)throw Error("GPUData struct format must declare at least one field");return t==="packed"?YI(r):qI(r)}function YI(e){let t=[],r=0,i=0;for(let[n,o]of e){let s=q.getVertexFormatInfo(o);if(s.webglOnly)throw Error(`Packed GPUData struct field "${n}" uses WebGL-only format ${o}`);r=Cv(r,Math.min(4,s.byteLength)),t.push([n,Object.freeze({format:o,byteOffset:r,byteLength:s.byteLength})]),r+=s.byteLength,i+=s.components}return Object.freeze({type:"struct",layout:"packed",fields:Object.freeze(Object.fromEntries(t)),components:i,byteStride:Cv(r,4),rowByteLength:r})}function qI(e){let t=Object.fromEntries(e.map(([s,a])=>[s,ZI(a)])),r=Rr(t,{layout:"wgsl-storage"}),i=[],n=0,o=0;for(let[s,a]of e){let c=q.getVertexFormatInfo(a),l=r.fields[s].offset*4;i.push([s,Object.freeze({format:a,byteOffset:l,byteLength:c.byteLength})]),n=Math.max(n,l+c.byteLength),o+=c.components}return Object.freeze({type:"struct",layout:"wgsl-storage",fields:Object.freeze(Object.fromEntries(i)),components:o,byteStride:r.byteLength,rowByteLength:n})}function ZI(e){let t=q.getVertexFormatInfo(e);switch(t.type){case"float32":return Cc("f32",t.components);case"sint32":return Cc("i32",t.components);case"uint32":return Cc("u32",t.components);default:{let r=Math.ceil(t.byteLength/4);return Cc("u32",r)}}}function Cc(e,t){return t===1?e:`vec${t}<${e}>`}function Cv(e,t){return Math.ceil(e/t)*t}var Iv=b(()=>{O()});function Ic(e){return Rv.test(e)}function Rc(e){return Ov.test(e)}function Bv(e){let t=Rv.exec(e),r=Ov.exec(e),i=t?.[1]??r?.[1]??e;try{q.getVertexFormatInfo(i)}catch{throw Error(`Unsupported GPUVector format ${e}`)}return i}function jt(e){let t=Bv(e),r=Ic(e),i=Rc(e),n=q.getVertexFormatInfo(t),{type:o,normalized:s}=n,a=XI(o,s);return{format:e,elementFormat:t,vertexList:r,valueList:i,type:o,signedDataType:KI(t,o),primitiveType:a,components:n.components,byteLength:n.byteLength,integer:n.integer,signed:n.signed,normalized:s,...n.webglOnly?{webglOnly:!0}:{}}}function XI(e,t){if(t)return"f32";switch(e){case"float32":return"f32";case"float16":return"f16";case"uint8":case"uint16":case"uint32":return"u32";case"sint8":case"sint16":case"sint32":return"i32";default:throw Error(`Unsupported GPUVector component type ${e}`)}}function KI(e,t){if(e==="unorm10-10-10-2")return"uint32";switch(t){case"unorm8":return"uint8";case"snorm8":return"sint8";case"unorm16":return"uint16";case"snorm16":return"sint16";default:return t}}var Rv,Ov;var Oc=b(()=>{O();Rv=/^vertex-list<([^<>]+)>$/,Ov=/^value-list<([^<>]+)>$/});class kv{buffer;ownsDataBuffer;constructor(e,t){this.buffer=e,this.ownsDataBuffer=t}get ownsBuffer(){return this.ownsDataBuffer}transferBufferOwnership(e){if(e.buffer!==this.buffer)throw Error("GPUData ownership can only be transferred to the same buffer");e.ownsDataBuffer=this.ownsDataBuffer,this.ownsDataBuffer=!1}destroy(){if(this.ownsDataBuffer)this.buffer.destroy(),this.ownsDataBuffer=!1}}var Dv,Qi;var Xh=b(()=>{Zh();Iv();Oc();Dv=class Dv extends kv{dataType;format;length;valueLength;stride;byteOffset;byteStride;rowByteLength;readbackMetadata;valueOffsets;nullBitmap;valueByteLength;constructor(e){let{buffer:t,format:r,length:i,valueLength:n,stride:o,byteOffset:s=0,byteStride:a,rowByteLength:c,ownsBuffer:l=!1,readbackMetadata:f,valueOffsets:u,nullBitmap:d,valueByteLength:h,dataType:p}=e;super(t,l);let g;if(!r)g=void 0;else if(typeof r==="string")g=r;else g=Mv(r,e.layout??"wgsl-storage");let m=Mc(g)?g:void 0,x=typeof g==="string"?jt(g):void 0;if(this.dataType=p,this.format=g,this.length=i,this.valueLength=n??i,this.stride=o??x?.components??m?.components??a??c??1,this.byteOffset=s,this.rowByteLength=c??m?.rowByteLength??x?.byteLength??a??this.stride,this.byteStride=a??m?.byteStride??this.rowByteLength,m){if(this.rowByteLength<m.rowByteLength)throw Error(`GPUData rowByteLength ${this.rowByteLength} is smaller than struct format row byte length ${m.rowByteLength}`);if(this.byteStride<Math.max(m.byteStride,this.rowByteLength))throw Error(`GPUData byteStride ${this.byteStride} is smaller than its struct row layout`)}this.readbackMetadata=f,this.valueOffsets=u,this.nullBitmap=d,this.valueByteLength=h}getChild(e){if(!Mc(this.format))return null;let t=this.format.fields[e];if(!t)return null;return new hr({buffer:this.buffer,format:t.format,length:this.length,byteOffset:this.byteOffset+t.byteOffset,byteStride:this.byteStride})}getChildAt(e){if(!Mc(this.format))return null;let t=Object.values(this.format.fields)[e];if(!t)return null;return new hr({buffer:this.buffer,format:t.format,length:this.length,byteOffset:this.byteOffset+t.byteOffset,byteStride:this.byteStride})}};Qi=Dv});class Ht{name;dataType;format;length;valueLength;stride;byteOffset;byteStride;rowByteLength;bufferLayout;data=[];device;bufferProps;isAppendable=!1;ownsDataChunks=!0;ownedVectors=[];appendableByteLength=0;constructor(e){switch(e.type){case"buffer":{let{name:t,buffer:r,format:i,length:n,valueLength:o=n,byteOffset:s=0,ownsBuffer:a=!1}=e,{stride:c,byteStride:l,rowByteLength:f}=Nv(e);this.name=t,this.dataType=e.dataType,this.format=i,this.length=n,this.valueLength=o,this.stride=c,this.byteOffset=s,this.byteStride=l,this.rowByteLength=f,this.data.push(new Qi({buffer:r,format:i,length:n,valueLength:o,stride:c,byteOffset:s,byteStride:l,rowByteLength:f,ownsBuffer:a,dataType:e.dataType}));return}case"interleaved":{let{name:t,buffer:r,format:i,length:n,valueLength:o=n,byteOffset:s=0,byteStride:a,attributes:c,ownsBuffer:l=!1}=e;this.name=t,this.dataType=e.dataType,this.format=i,this.length=n,this.valueLength=o,this.stride=a,this.byteOffset=s,this.byteStride=a,this.rowByteLength=a,this.bufferLayout={name:t,byteStride:a,attributes:c},this.data.push(new Qi({buffer:r,format:i,length:n,valueLength:o,stride:a,byteOffset:s,byteStride:a,rowByteLength:a,ownsBuffer:l,dataType:e.dataType}));return}case"data":{let t=e.format??QI(e.data),r=t?jt(t):void 0,{name:i,data:n,stride:o=n[0]?.stride??r?.components??1,valueLength:s=n.reduce((u,d)=>u+d.valueLength,0),byteStride:a=n[0]?.byteStride??r?.byteLength,rowByteLength:c=n[0]?.rowByteLength??r?.byteLength,bufferLayout:l,ownsData:f=!1}=e;if(a===void 0||c===void 0)throw Error("GPUVector requires format or explicit byte layout metadata");if(t)JI(n,t);this.name=i,this.dataType=e.dataType,this.format=t,this.length=n.reduce((u,d)=>u+d.length,0),this.valueLength=s,this.stride=o,this.byteOffset=n.length===1?n[0].byteOffset:0,this.byteStride=a,this.rowByteLength=c,this.bufferLayout=l,this.ownsDataChunks=f,this.data.push(...n);return}case"appendable":{let{name:t,device:r,format:i,valueLength:n=0,bufferProps:o}=e,{stride:s,byteStride:a,rowByteLength:c}=Nv(e);this.name=t,this.dataType=e.dataType,this.format=i,this.length=0,this.valueLength=n,this.stride=s,this.byteOffset=0,this.byteStride=a,this.rowByteLength=c,this.device=r,this.bufferProps=o,this.isAppendable=!0;return}}}get ownsBuffer(){return this.ownsDataChunks&&this.data.some((e)=>e.ownsBuffer)||this.ownedVectors.some((e)=>e.ownsBuffer)}get capacityRows(){return this.isAppendable?this.length:void 0}get appendedByteLength(){return this.appendableByteLength}addData(e){if(this.format&&e.format!==this.format)throw Error("GPUVector.addData() requires matching formats");if(e.byteStride!==this.byteStride)throw Error("GPUVector.addData() requires matching byteStride");if(e.rowByteLength!==this.rowByteLength)throw Error("GPUVector.addData() requires matching rowByteLength");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this}appendDataChunk(e,t=this.appendableByteLength+e.buffer.byteLength){if(!this.isAppendable)throw Error("GPUVector.appendDataChunk() requires appendable vector storage");if(this.format&&e.format!==this.format)throw Error("GPUVector.appendDataChunk() requires matching formats");if(e.byteStride!==this.byteStride||e.rowByteLength!==this.rowByteLength)throw Error("GPUVector.appendDataChunk() requires matching byte layout metadata");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this.appendableByteLength=t,this}resetLastBatch(){if(!this.isAppendable)throw Error("GPUVector.resetLastBatch() requires appendable vector storage");for(let e of this.data.splice(0))e.destroy();return this.length=0,this.valueLength=0,this.appendableByteLength=0,this}retainOwnedVectors(e){return this.ownedVectors.push(...e),this}transferBufferOwnership(e){let t=this.data[0],r=e.data[0];if(!t||!r||t.buffer!==r.buffer)throw Error("GPUVector ownership can only be transferred to the same buffer");t.transferBufferOwnership(r)}destroy(){if(this.ownsDataChunks)for(let e of this.data)e.destroy();for(let e of this.ownedVectors.splice(0))e.destroy()}}function Nv(e){let t=e.format?jt(e.format):void 0,r=e.rowByteLength??e.byteStride??t?.byteLength;if(r===void 0)throw Error("GPUVector requires format or explicit rowByteLength");return{stride:e.stride??t?.components??1,byteStride:e.byteStride??r,rowByteLength:r}}function QI(e){return e[0]?.format}function JI(e,t){if(e.find((i)=>i.format!==t))throw Error("GPUVector data chunks must share the declared format")}var Fv=b(()=>{Xh();Oc()});var Kh=b(()=>{Xh();Zh();Fv();Oc()});class zv{poolSize=20;bufferPools;constructor(){this.bufferPools=new Map}createOrReuse(e,t){if(t>e.limits.maxBufferSize)throw Error(`Buffer pool cannot allocate ${t} bytes: device.limits.maxBufferSize is ${e.limits.maxBufferSize}`);let r=this.bufferPools.get(e),i=r?r.findIndex((o)=>o.byteLength>=t):-1;if(i<0)return e.createBuffer({usage:B.VERTEX|B.STORAGE|B.COPY_DST|B.COPY_SRC,byteLength:t});let[n]=r.splice(i,1);return n}recycle(e){let t=e.device;if(!this.bufferPools.has(t))this.bufferPools.set(t,[]);let r=this.bufferPools.get(t),i=r.findIndex((n)=>n.byteLength>e.byteLength);if(i<0)r.push(e);else r.splice(i,0,e);this.purge()}purge(){for(let[e,t]of this.bufferPools){let r=e.isLost?0:this.poolSize;while(t.length>r)t.shift().destroy();if(t.length===0)this.bufferPools.delete(e)}}}var Pe;var Io=b(()=>{O();Pe=new zv});class G{static get bufferPoolSize(){return Pe.poolSize}static set bufferPoolSize(e){if(!Number.isSafeInteger(e)||e<0)throw Error("GPUDataEvaluator.bufferPoolSize must be a non-negative safe integer");Pe.poolSize=e,Pe.purge()}type;size;get offset(){return this._offset}get stride(){return this._stride}normalized;isConstant;length;get byteLength(){return this._byteLength}ValueType;source=null;format;_id;_destroyed=!1;_value;_offset;_stride;_byteLength;_gpuVector;_bufferOwnership="owned";_targetBuffer;static fromArray(e,{type:t,size:r=1,offset:i=0,stride:n=0,normalized:o=!1}){let s=t,a;if(Array.isArray(e))s=s||"float32",a=new(Sr(s))(e);else if(e instanceof Float64Array)s="uint32",r*=2,i*=2,n*=2,a=new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4);else s=s||ms(e),a=e;let c=`<${s} * ${r}>`;return new G({id:c,type:s,size:r,offset:i,stride:n,normalized:o,value:a})}static fromConstant(e,t="float32"){let r=Sr(t),i;if(!Array.isArray(e))i=String(e),e=[e];else i=`[${e.join(",")}]`;return new G({id:i,isConstant:!0,type:t,size:e.length,value:new r(e)})}static fromGPUData(e,t={}){tR(e);let r=new hr({buffer:e.buffer,format:e.format,length:e.length,byteOffset:e.byteOffset,byteStride:e.byteStride});return new G({...Uv(r),id:t.id,gpuData:e})}static fromGPUDataView(e,t={}){return new G({...Uv(e),id:t.id,buffer:e.buffer})}constructor(e){let{id:t,value:r,buffer:i,gpuData:n,format:o,source:s=null,isConstant:a=!1}=e;if(!s&&!r&&!i&&!n)throw Error("GPUDataEvaluator must have a value source");let{type:c,size:l,offset:f,stride:u,normalized:d,length:h}=e;if(s instanceof G)c=c??s.type,l=l??s.size,f=f??s.offset,u=u??s.stride,d=d??s.normalized,h=h??s.length;else l=l??1,f=f??0,d=d??!1,h=a?1:h;if(!c)throw Error("GPUDataEvaluator: type not defined");if(this._id=t,this.type=c,this.size=l,this.ValueType=Sr(this.type),this._offset=f,this._stride=u||this.ValueType.BYTES_PER_ELEMENT*l,this.normalized=d,this.source=s,this.format=o,h===void 0)if(a)h=1;else{if(!r)throw Error("GPUDataEvaluator: length not defined");h=Math.ceil(r.byteLength/this.stride)}this.isConstant=a,this.length=h;let p=this.ValueType.BYTES_PER_ELEMENT*this.size;if(this._byteLength=h===0?0:(h-1)*this.stride+p,this._value=r,this._bufferOwnership=s instanceof G||i||n?"borrowed":"owned",n)this._gpuVector=new Ht({type:"data",name:this._id??"data",format:n.format,data:[n],stride:n.stride,byteStride:n.byteStride,rowByteLength:n.rowByteLength});else if(i)this._gpuVector=this.createGPUVectorView({buffer:i,name:this._id,format:this.format})}get value(){return this._value||(this.source instanceof G?this.source.value:void 0)}get evaluated(){return Boolean(this._gpuVector)}get id(){return this._id}get gpuVector(){if(!this._gpuVector)throw Error(`${this} not evaluated`);return this._gpuVector}get buffer(){return Bc(this.gpuVector)}setTargetBuffer({buffer:e,byteOffset:t=0,byteStride:r=this.stride}){if(this._destroyed)throw Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)throw Error(`GPUDataEvaluator ${this} already evaluated`);if(!this.source||this.source instanceof G)throw Error("GPUDataEvaluator target buffers require a deferred operation source");this._targetBuffer={buffer:e,byteOffset:t,byteStride:r}}async evaluate(e,t={}){if(this._destroyed)throw Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let r;if(this.source instanceof G){let i=await this.source.evaluate(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:Bc(i)}),this._gpuVector}if(r=this._getEvaluationBuffer(e),this._value)r.write(this._value);else{let i=await this.source.execute(e,r);if(!i.success)throw i.error||Error(`${this.source} evaluation failed`);if(i.value)this._value=i.value}return this._gpuVector=this.createGPUVectorView({...t,buffer:r}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let r;if(this.source instanceof G){let i=this.source.evaluateSync(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:Bc(i)}),this._gpuVector}if(r=this._getEvaluationBuffer(e),this._value)r.write(this._value);else{let i=this.source.executeSync(e,r);if(!i.success)throw i.error||Error(`${this.source} evaluation failed`);if(i.value)this._value=i.value}return this._gpuVector=this.createGPUVectorView({...t,buffer:r}),this._gpuVector}createGPUVectorView(e){let t=e.name??this._id??"vector",r=e.format??this.format??nR(this.type,this.size,this.normalized);if(e.interleaved){let i=typeof e.interleaved==="object"&&e.interleaved.attributes?e.interleaved.attributes:iR(this);return new Ht({type:"interleaved",name:t,buffer:e.buffer,format:e.format??this.format,length:this.length,byteOffset:this.offset,byteStride:this.stride,attributes:i,ownsBuffer:!1})}return new Ht({type:"buffer",name:t,buffer:e.buffer,format:r,length:this.length,stride:this.size,byteOffset:this.offset,byteStride:this.stride,rowByteLength:this.ValueType.BYTES_PER_ELEMENT*this.size,ownsBuffer:!1})}_getEvaluationBuffer(e){let t=this._targetBuffer;if(!t)return Pe.createOrReuse(e,this.byteLength);if(t.buffer.device!==e)throw Error("GPUDataEvaluator target buffer belongs to a different device");let r=this.ValueType.BYTES_PER_ELEMENT*this.size,i=this.length===0?0:(this.length-1)*t.byteStride+r;if(t.byteOffset+i>t.buffer.byteLength)throw Error("GPUDataEvaluator target buffer is too small for the output layout");return this._offset=t.byteOffset,this._stride=t.byteStride,this._byteLength=i,this._bufferOwnership="borrowed",this._targetBuffer=void 0,t.buffer}async readValue(e=0,t){let{ValueType:r}=this,{size:i,offset:n,stride:o,length:s}=this,a=r.BYTES_PER_ELEMENT*i;if(t=t??s,e=Math.max(0,Math.min(s,e)),t=Math.max(e,Math.min(s,t)),this._value)return eR(this,this._value,e,t);let c=t-e;if(c===0)return new r(0);let l=n+e*o,f=o===a?c*a:(c-1)*o+a,u=await this.buffer.readAsync(l,f),d=new r(u.buffer,u.byteOffset,u.byteLength/r.BYTES_PER_ELEMENT);if(o===a)return d;let h=new Uint8Array(a*c);for(let p=0;p<c;p++){let g=p*o;h.set(u.subarray(g,g+a),p*a)}return new r(h.buffer)}async ensureCPUValue(){let e=this.value;if(e)return e;let t=await this.buffer.readAsync(0,this.offset+this.byteLength);if(t.byteLength%this.ValueType.BYTES_PER_ELEMENT!==0)throw Error(`${this} backing buffer byte length is not aligned to its scalar type`);let r=t.slice();return this._value=new this.ValueType(r.buffer,r.byteOffset,r.byteLength/this.ValueType.BYTES_PER_ELEMENT),this._value}ensureCPUValueSync(){let e=this.value;if(e)return e;throw Error(`${this} CPU value is not available for synchronous evaluation`)}toString(){return this._id??this.source?.toString()??this.constructor.name}destroy(){if(this._gpuVector){if(this._bufferOwnership==="owned")Pe.recycle(Bc(this._gpuVector));this._gpuVector=void 0}this._targetBuffer=void 0,this._destroyed=!0}}function eR(e,t,r,i){let{ValueType:n,size:o,offset:s,stride:a}=e,c=a/n.BYTES_PER_ELEMENT,l=s/n.BYTES_PER_ELEMENT,f=i-r;if(c===o){let d=l+r*c;return t.subarray(d,d+f*o)}let u=new n(f*o);for(let d=0;d<f;d++){let h=l+(r+d)*c;u.set(t.subarray(h,h+o),d*o)}return u}function kc(e){if(e instanceof G)return e;if(typeof e==="number"||Array.isArray(e))return G.fromConstant(e);if(e instanceof Qi)return G.fromGPUData(e);if(e instanceof hr)return G.fromGPUDataView(e);throw Error("getGPUDataEvaluator() requires GPUDataEvaluator, GPUData, GPUDataView, number, or number[]")}function tR(e){if(!e.format)throw Error("GPUDataEvaluator.fromGPUData() requires GPUData format metadata");if(Ic(e.format)||Rc(e.format))throw Error("GPUDataEvaluator.fromGPUData() does not support variable-length input");let r=jt(e.format).byteLength;if(e.rowByteLength!==r)throw Error(`GPUDataEvaluator.fromGPUData() requires rowByteLength ${r} for GPUData`)}function Uv(e){let t=jt(e.format),r=Sr(t.signedDataType),i=r.BYTES_PER_ELEMENT*t.components;if(t.byteLength!==i)throw Error(`GPUDataEvaluator does not support packed vertex format ${e.format}: ${t.byteLength} physical bytes cannot expose ${t.components} ${t.signedDataType} components`);if(e.byteOffset%r.BYTES_PER_ELEMENT!==0||e.byteStride%r.BYTES_PER_ELEMENT!==0)throw Error(`GPUDataEvaluator requires ${e.format} offset and stride aligned to ${r.BYTES_PER_ELEMENT} bytes`);return{type:t.signedDataType,size:t.components,offset:e.byteOffset,stride:e.byteStride,normalized:t.normalized,length:e.length,format:e.format}}function Bc(e){let t=rR(e).buffer;return t instanceof we?t.buffer:t}function rR(e){let[t,...r]=e.data;if(!t||r.length>0)throw Error(`GPUDataEvaluator requires exactly one GPUData chunk for "${e.name}"`);return t}function iR(e){let t=[];return Gv(e,t,{byteOffset:0}),t}function Gv(e,t,r){let i=e.source;if(i&&!(i instanceof G)&&i.name==="interleave"){for(let n of Object.values(i.inputs))if(n instanceof G)Gv(n,t,r);return}t.push({attribute:e.id??e.toString(),format:$v(e.type,e.size,e.normalized),byteOffset:r.byteOffset}),r.byteOffset+=e.ValueType.BYTES_PER_ELEMENT*e.size}function $v(e,t,r=!1){if(t<1||t>4)throw Error(`Cannot synthesize a GPUVector vertex format with ${t} components`);let i=e;if(r)switch(e){case"uint8":i="unorm8";break;case"sint8":i="snorm8";break;case"uint16":i="unorm16";break;case"sint16":i="snorm16";break;case"float32":i="float32";break;default:throw Error(`Unsupported normalized vertex format for ${e}`)}if((i==="uint8"||i==="sint8"||i==="uint16"||i==="sint16"||i==="unorm8"||i==="snorm8"||i==="unorm16"||i==="snorm16")&&t===3)return`${i}x3-webgl`;return`${i}${t===1?"":`x${t}`}`}function nR(e,t,r=!1){return t>=1&&t<=4?$v(e,t,r):void 0}var Yt=b(()=>{O();H();Kh();Io()});var Ji;var Dc=b(()=>{Ji={add:{arity:2,symbol:"arithmetic_add"},subtract:{arity:2,symbol:"arithmetic_subtract"},multiply:{arity:2,symbol:"arithmetic_multiply"},divide:{arity:2,symbol:"arithmetic_divide"},pow:{arity:2,symbol:"pow"},sqrt:{arity:1,symbol:"sqrt"},abs:{arity:1,symbol:"abs"},sin:{arity:1,symbol:"sin"},cos:{arity:1,symbol:"cos"},tan:{arity:1,symbol:"arithmetic_tan"},exp:{arity:1,symbol:"exp"},log:{arity:1,symbol:"log"}}});function rw(e,{operations:t,inputs:r}){switch(e.kind){case"input":if(!(e.name in r))throw Error(`Unknown expression input '${e.name}'`);return;case"literal":if(Array.isArray(e.value)){for(let i of e.value)if(!Number.isFinite(i))throw Error(`Expression literal array must contain only finite values, got ${i}`)}else if(!Number.isFinite(e.value))throw Error(`Expression literal must be finite, got ${e.value}`);return;case"call":{let i=t[e.op];if(!i)throw Error(`Unknown expression op '${e.op}'`);if(e.args.length!==i.arity)throw Error(`Expression op '${e.op}' expects ${i.arity} args, got ${e.args.length}`);for(let n of e.args)rw(n,{operations:t,inputs:r});return}default:throw Error(`Unsupported expression node ${e.kind}`)}}function Nc(e,t){return rw(e,t),iw(e,t)}function iw(e,t){switch(e.kind){case"input":{let r=t.inputs[e.name];if(t.laneIndex<r.size)return t.formatInput(e.name);return t.formatOutOfBoundsInput(e.name)}case"literal":return t.formatLiteral(e.value);case"call":{let r=t.operations[e.op],i=e.args.map((n)=>iw(n,t));return t.formatCall(r.symbol,i)}default:throw Error(`Unsupported expression node ${e.kind}`)}}function me(e,t,r=!1){if(r)return t===1?"float":`vec${t}`;switch(e){case"uint8":case"uint16":case"uint32":return t===1?"uint":`uvec${t}`;case"sint8":case"sint16":case"sint32":return t===1?"int":`ivec${t}`;default:return t===1?"float":`vec${t}`}}function Fc(e,t,r=!1){let i;if(r)switch(e){case"uint8":i="unorm8";break;case"sint8":i="snorm8";break;case"uint16":i="unorm16";break;case"sint16":i="snorm16";break;case"float32":i="float32";break;default:throw Error(`Unsupported normalized vertex format for ${e}`)}else i=e;if(t===1)return i;if(t===3&&!i.startsWith("float32")&&!i.endsWith("32"))return`${i}x3-webgl`;return`${i}x${t}`}function pr(e){switch(e[0]){case"u":return"0u";case"s":return"0";default:return"0."}}function nw(e,t){switch(e){case"uint8":case"uint16":case"uint32":return`${Math.trunc(t)}u`;case"sint8":case"sint16":case"sint32":return`${Math.trunc(t)}`;default:return Number.isInteger(t)?`${t}.0`:`${t}`}}function ow(e){switch(e){case"uint8":return"r8uint";case"sint8":return"r8sint";case"uint16":return"r16uint";case"sint16":return"r16sint";case"uint32":return"r32uint";case"sint32":return"r32sint";case"float32":return"r32float";default:throw Error(`Unsupported WebGL gather texture format for ${e}`)}}function zc(e){return e}function sw(e){switch(e){case"uint32":return"usampler2D";case"sint32":return"isampler2D";case"float32":return"sampler2D";default:throw Error(`Unsupported WebGL gather sampler type for ${e}`)}}function _e({module:e,elementWise:t=!1,expression:r,inputs:i,output:n,operationType:o=n.type,outputBuffer:s}){let a=s.device,c=Qr("result",n.type,n.size,n.normalized),l=[e,c],f=[],u={},d=me(n.type,1,n.normalized),h=me(o,1,n.normalized),p="",g=null,m={TYPE:h,RESULT_LEN:n.size.toString()},x=dR(i);for(let[w,P]of x){if(l.push(tp(w,P.type,P.size,P.normalized,o)),f.push(rp(w,P)),P instanceof G)u[w]=P.buffer;else g=g||Pe.createOrReuse(a,s.byteLength),u[w]=g;p+=`TYPE ${w}[${P.size}]; get_${w}(${w});
`,m[`${w.toUpperCase()}_LEN`]=P.size.toString()}let y="";if(r)for(let w=0;w<n.size;w++)y+=`result[${w}]=${r(w)};
`;else if(t)for(let w=0;w<n.size;w++){let P=pr(h),L=x.map(([S,C])=>{if(w<C.size)return`${S}[${w}]`;return P});y+=`result[${w}]=${e.name}(${L.join(", ")});
`}else y=`${e.name}(${x.map(([w])=>w).join(", ")}, result);`;let _=`#version 300 es

void main() {
${p}
${d} result[${n.size}];
${y}
set_result(result);
}
  `,v=new ue(a,{vs:_,shaderAssembler:uR,defines:m,modules:l,bufferLayout:f,vertexCount:1,instanceCount:n.length,attributes:u,feedbackBufferMode:"interleaved",outputs:c.varyings});if(a.statsManager.getStats(lR).get(fR).incrementCount(),v.run({inputBuffers:u,outputBuffers:{[c.varyings[0]]:n.offset===0?s:{buffer:s,byteOffset:n.offset,byteLength:n.byteLength}}}),g)Pe.recycle(g)}function dR(e){return Array.isArray(e)?e.map((t,r)=>[`x${r}`,t]):Object.entries(e)}function tp(e,t,r,i=!1,n=t){let o="",s="";for(let c=0;c<r;c+=4){let l=Math.min(r-c,4),f=me(t,l,i);o+=`in ${f} a${e}_${c};
`;for(let u=0;u<l;u++){let d=`a${e}_${c}`;if(l>1)d=`${d}[${u}]`;if(i||t!==n)d=`TYPE(${d})`;s+=`v[${c+u}]=${d};
`}}let a=`
${o}
void get_${e}(out TYPE v[${r}]) {
  ${s}
}
`;return{name:e,vs:a}}function rp(e,t){let r={name:e,stepMode:t.isConstant?"vertex":"instance",byteStride:t.stride,attributes:[]};for(let i=0;i<t.size;i+=4){let n=Math.min(t.size-i,4);r.attributes.push({attribute:`a${e}_${i}`,format:Fc(t.type,n,t.normalized),byteOffset:t.offset+t.ValueType.BYTES_PER_ELEMENT*i})}return r}function Qr(e,t,r,i=!1){let n=[],o=me(t,1,i),s="",a="";for(let c=0;c<r;c+=4){let l=Math.min(r-c,4),f=me(t,l,i);n.push(`${e}_${c}`),s+=`flat out ${f} ${e}_${c};
`;let u=Array.from({length:l},(d,h)=>c+h);a+=`${e}_${c} = ${f}(${u.map((d)=>`v[${d}]`).join(",")});
`}return{name:e,varyings:n,vs:`
${s}
void set_${e}(in ${o} v[${r}]) {
  ${a}
}
`}}var lR="GPGPU Operation Counts",fR="Transform Runs",uR;var We=b(()=>{H();Ae();Yt();Io();uR=new jn});var hR=`TYPE arithmetic_add(TYPE x, TYPE y) {
  return x + y;
}

TYPE arithmetic_subtract(TYPE x, TYPE y) {
  return x - y;
}

TYPE arithmetic_multiply(TYPE x, TYPE y) {
  return x * y;
}

TYPE arithmetic_divide(TYPE x, TYPE y) {
  return x / y;
}

float arithmetic_tan(float x) {
  return tan_fp32(x);
}
`,Uc=({inputs:e,output:t,target:r})=>{let i=t.type,n=me(i,1,t.normalized),o=pr(n),s=e.namedInputs;return _e({module:{name:"arithmetic",dependencies:[Gr],vs:hR},inputs:s,output:t,operationType:i,outputBuffer:r,expression:(a)=>Nc(e.expression,{operations:Ji,inputs:s,laneIndex:a,formatInput:(c)=>`${c}[${a}]`,formatOutOfBoundsInput:(c)=>s[c].size===1?`${c}[0]`:o,formatLiteral:(c)=>{let l=Array.isArray(c)?c[a]??0:c;return`${n}(${nw(i,l)})`},formatCall:(c,l)=>`${c}(${l.join(", ")})`})}),{success:!0}};var ip=b(()=>{Ae();Dc();We()});var pR="GPGPU Operation Counts",gR="Transform Runs",cw=({inputs:e,output:t,target:r})=>{let{sourceValues:i}=e,n=r.device;if(i.length===0){let u=new t.ValueType(t.length*t.size);return r.write(u),{success:!0,value:u}}if(i.isConstant){let u=i.value,d=new t.ValueType(t.length*t.size);for(let h=0;h<t.length;h++){let p=u[h];d[h*2]=p,d[h*2+1]=p}return r.write(d),{success:!0,value:d}}let o=n.createTexture({width:1,height:t.length,format:"rg32float",usage:z.RENDER|z.COPY_SRC|z.COPY_DST}),s=n.createFramebuffer({colorAttachments:[o]}),l=new X(n,{vs:`#version 300 es

flat out float extent_value;

void main() {
  float sourceValues[SOURCE_VALUES_LEN];
  get_sourceValues(sourceValues);
  extent_value = sourceValues[gl_VertexID];

  float y = (float(gl_VertexID) + 0.5) / float(CHANNEL_COUNT) * 2.0 - 1.0;
  gl_Position = vec4(0.0, y, 0.0, 1.0);
  gl_PointSize = 1.0;
}
  `,fs:`#version 300 es

precision highp float;

flat in float extent_value;
out vec2 fragColor;

void main() {
  fragColor = vec2(-extent_value, extent_value);
}
  `,topology:"point-list",parameters:{depthCompare:"always",blend:!0,blendColorSrcFactor:"one",blendColorDstFactor:"one",blendColorOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",blendAlphaOperation:"max"},modules:[tp("sourceValues",i.type,i.size,i.normalized)],defines:{TYPE:"float",SOURCE_VALUES_LEN:i.size.toString(),CHANNEL_COUNT:t.length.toString()},attributes:{sourceValues:i.buffer},bufferLayout:[rp("sourceValues",i)],instanceCount:i.length,vertexCount:t.length,disableWarnings:!0}),f=Pe.createOrReuse(n,t.byteLength);try{let u=n.beginRenderPass({framebuffer:s,parameters:{viewport:[0,0,1,t.length]},clearColor:[-aw,-aw,0,0],clearDepth:!1,clearStencil:!1});n.statsManager.getStats(pR).get(gR).incrementCount(),l.draw(u),u.end();let d=n.createCommandEncoder();return d.copyTextureToBuffer({sourceTexture:o,width:1,height:t.length,destinationBuffer:f,byteOffset:0,bytesPerRow:8}),n.submit(d.finish()),Uc({device:n,inputs:{expression:{kind:"call",op:"multiply",args:[{kind:"input",name:"x"},{kind:"literal",value:[-1,1]}]},namedInputs:{x:new G({buffer:f,size:2,type:"float32",length:t.length})}},output:t,target:r})}finally{l.destroy(),Pe.recycle(f),s.destroy(),o.destroy()}},aw=300000000000000000000000000000000000000;var lw=b(()=>{O();H();Yt();Io();ip();We()});function mR(e,t){let r=t.reduce((i,[,n])=>i+Math.ceil(n.size/4),0);if(r>e)throw Error(`interleave() requires ${r} vertex attributes, exceeding device limit ${e}`)}function _R(e,t){if(t.size>e)throw Error(`interleave() output size ${t.size} exceeds device inter-stage component limit ${e}`)}var fw=({inputs:e,output:t,target:r})=>{let i=e.map((c,l)=>[`x${l}`,c]);mR(r.device.limits.maxVertexAttributes,i),_R(r.device.limits.maxInterStageShaderVariables,t);let n=i.map(([c,l])=>`in TYPE ${c}[${l.size}]`).join(", "),o=0,s=i.map(([c,l])=>{let f=Array.from({length:l.size},(u,d)=>`  result[${o+d}] = ${c}[${d}];`).join(`
`);return o+=l.size,f}).join(`
`),a=`void interleave(${n}, out TYPE result[RESULT_LEN]) {
${s}
}
`;return _e({module:{name:"interleave",vs:a},inputs:e,output:t,outputBuffer:r}),{success:!0}};var uw=b(()=>{We()});function yR(){let e=new Uint16Array([255]);return new Uint8Array(e.buffer)[0]>0}var xR,dw=({inputs:e,output:t,target:r})=>(_e({module:{name:"fround",vs:xR},inputs:e,output:t,operationType:"uint32",outputBuffer:r}),{success:!0});var hw=b(()=>{We();xR=`#define LE ${yR()?1:0}
const uint F32_NAN = 0xffffffffu;
const uint F32_INF = 0x7f800000u;

// Find first set bit using binary search
// https://en.wikipedia.org/wiki/Find_first_set#CLZ
int countLeadingZeros(uint a) {
  if (a == 0u) return 32;
  int n = 0;
  if ((a & 0xffff0000u) == 0u) { n += 16; a = a << 16; }
  if ((a & 0xff000000u) == 0u) { n += 8;  a = a << 8;  }
  if ((a & 0xf0000000u) == 0u) { n += 4;  a = a << 4;  }
  if ((a & 0xc0000000u) == 0u) { n += 2;  a = a << 2;  }
  if ((a & 0x80000000u) == 0u) return n + 1;
  return n;
}

uint roundShiftRight(uint value, int shift) {
  if (shift <= 0) {
    return value << (-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  uint truncated = value >> shift;
  uint halfShift = 1u << (shift - 1);
  uint remainder = value & ((1u << shift) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

uint makeFloat_(uint sign, int exponent, uint mantissa) {
  return (sign << 31) | (uint(exponent + 127) << 23) | (mantissa & 0x7fffffu);
}

/**
 * Assemble a float32 in bit representation according to IEEE 754
 * https://en.wikipedia.org/wiki/Single-precision_floating-point_format
 */
uint makeFloat(uint sign, int exponent, uint significand) {
  if (significand == 0u) {
    return sign << 31;
  }

  // Remove any extra leading zeros for better precision
  int lead_zeros = countLeadingZeros(significand);
  // Significand is encoded as 1.fraction
  int normalizedExponent = exponent + 31 - lead_zeros;

  if (normalizedExponent > 127) {
    return (sign << 31) | F32_INF;
  }

  uint mantissa;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - lead_zeros);
    if (mantissa >= 0x1000000u) {
      mantissa >>= 1;
      normalizedExponent++;
      if (normalizedExponent > 127) {
        return (sign << 31) | F32_INF;
      }
    }
    return makeFloat_(sign, normalizedExponent, mantissa);
  }

  int subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31) | (1u << 23);
  }
  return (sign << 31) | mantissa;
}

/**
 * Parse 8-byte memory as a float64 number according to IEEE 754
 * https://en.wikipedia.org/wiki/Double-precision_floating-point_format
 * Returns 8-byte memory as 2 float32 numbers, consisting of
 * high part: fround(d)
 * low part: d - fround(d)
 */
uvec2 parseAsDouble(uvec2 d) {
  #if LE
  d = d.yx; // to big endian
  #endif

  uint sign = (d[0] >> 31) & 1u; // first bit
  uint exponentBits = (d[0] >> 20) & 0x7ffu;
  int exponent = int(exponentBits) - 1023; // next 11 bits
  uint fractionHigh = d[0] & 0xfffffu;
  uint fractionLow = d[1];

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return uvec2((sign << 31) | F32_INF, F32_NAN);
    }
    return uvec2(F32_NAN);
  }
  
  if (exponentBits == 0u) {
    // All float64 subnormals are too small to survive a float32 split.
    return uvec2(sign << 31);
  }

  if (exponent > 127) {
    return uvec2((sign << 31) | F32_INF, ((1u - sign) << 31) | F32_INF);
  }

  uint hi_part;
  uint low_part;

  // float64 significand has 52 bits
  // float32 significand has 23 bits
  // The significand of the high part is the significand of the double, trimmed
  uint f_hi = 0x800000u | (fractionHigh << 3) | (fractionLow >> 29);
  uint f_low = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    // For tiny normals, the top 24 significand bits still contribute to the float32
    // high part, but they land in the float32 subnormal range.
    hi_part = makeFloat(sign, exponent - 23, f_hi);

    // The residual keeps the remaining 29 significand bits at the original double scale.
    low_part = makeFloat(sign, exponent - 52, f_low);
    return uvec2(hi_part, low_part);
  }

  bool roundUp = f_low > 0x10000000u || (f_low == 0x10000000u && (f_hi & 1u) == 1u);

  uint f_rounded = f_hi + (roundUp ? 1u : 0u);
  int exponent_hi = exponent;
  if (f_rounded == 0x1000000u) {
    f_rounded = 0x800000u;
    exponent_hi++;
  }

  if (exponent_hi > 127) {
    // Overflows float32 limit
    hi_part = (sign << 31) | F32_INF;
    low_part = ((1u - sign) << 31) | F32_INF;
    return uvec2(hi_part, low_part);
  }
  
  hi_part = makeFloat_(sign, exponent_hi, f_rounded);

  int remainder = int(f_low);
  uint sign_low = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    sign_low = 1u - sign;
    remainder = -remainder;
  }
  low_part = makeFloat(sign_low, exponent - 52, uint(remainder));

  return uvec2(hi_part, low_part);
}

void fround(in uint x[X_LEN], out float result[X_LEN]) {
  int n = X_LEN / 2;
  for (int i = 0; i < n; i++) {
    uvec2 f = parseAsDouble(uvec2(x[i * 2], x[i * 2 + 1]));
    result[i] = uintBitsToFloat(f.x);
    result[i + n] = uintBitsToFloat(f.y);
  }
}
`});function Gc(e,t,r){let i=sw(r),n=me(t,1),o=Array.from({length:e.size},(s,a)=>`  v[${a}] = ${n}(texelFetch(source_values_texture, ivec2(${a}, rowIndex), 0).r);`).join(`
`);return{name:"source_values_texture",vs:`
uniform highp ${i} source_values_texture;
void read_source_values(int rowIndex, out TYPE v[${e.size}]) {
${o}
}
`}}function $c(e,t,r){let i=r.createTexture({width:Math.max(e.size,1),height:e.length,format:ow(t),usage:z.SAMPLE|z.COPY_DST});if(e.length===0)return i;let n=r.createCommandEncoder();return n.copyBufferToTexture({sourceBuffer:e.buffer,destinationTexture:i,byteOffset:e.offset,bytesPerRow:e.stride,rowsPerImage:e.length,size:[e.size,e.length,1]}),r.submit(n.finish()),i}var np=b(()=>{O()});function bR(e,t){let r=me(e.type,1),i="aids_0";if(e.type!==ER(t))i=`${t}(${i})`;return{name:"ids",vs:`
in ${r} aids_0;
void get_ids(out INDEX_TYPE v[1]) {
  v[0] = ${i};
}
`}}function vR(e){return{name:"ids",stepMode:e.isConstant?"vertex":"instance",byteStride:e.stride,attributes:[{attribute:"aids_0",format:Fc(e.type,1,e.normalized),byteOffset:e.offset}]}}function wR(e){return{name:"gather",vs:`
void zero_result(out TYPE result[RESULT_LEN]) {
  for (int i = 0; i < RESULT_LEN; i++) {
    result[i] = ${pr(e)};
  }
}

void gather(in INDEX_TYPE ids[1], out TYPE result[RESULT_LEN]) {
  int sourceIndex = int(ids[0]);
  if (sourceIndex < 0 || sourceIndex >= SOURCE_VALUES_ROWS) {
    zero_result(result);
    return;
  }
  read_source_values(sourceIndex, result);
}
`}}function ER(e){switch(e){case"uint":return"uint32";case"int":return"sint32";default:return"float32"}}var pw=async({inputs:e,output:t,target:r})=>{let{ids:i,sourceValues:n}=e,o=r.device,s=Qr("result",t.type,t.size),a=me(i.type,1),c=me(t.type,1),l=zc(t.type),f=$c(n,l,o),u=`#version 300 es

void main() {
  INDEX_TYPE ids[1];
  get_ids(ids);
  TYPE result[${t.size}];
  gather(ids, result);
  set_result(result);
}
  `,d=new ue(o,{vs:u,defines:{INDEX_TYPE:a,TYPE:c,RESULT_LEN:t.size.toString(),SOURCE_VALUES_ROWS:n.length.toString()},modules:[bR(i,a),Gc(n,t.type,l),wR(t.type),s],bindings:{source_values_texture:f},bufferLayout:[vR(i)],vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:s.varyings});try{return d.run({inputBuffers:{ids:i.buffer},outputBuffers:{[s.varyings[0]]:r}}),{success:!0}}finally{d.destroy(),f.destroy()}};var gw=b(()=>{H();We();np()});var PR=`void row_dot(in TYPE x[X_LEN], in TYPE y[Y_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(y[i]);
  }
  result[0] = sum;
}
`,mw=({inputs:e,output:t,target:r})=>(_e({module:{name:"row_dot",vs:PR},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});var _w=b(()=>{We()});var SR=`void equalAll(in TYPE x[X_LEN], in TYPE y[Y_LEN], out uint result[1]) {
  uint allEqual = uint(1);
  for (int i = 0; i < X_LEN; i++) {
    if (x[i] != y[i]) {
      allEqual = uint(0);
      break;
    }
  }
  result[0] = allEqual;
}
`,yw=({inputs:e,output:t,target:r})=>(_e({module:{name:"equalAll",vs:SR},inputs:e,output:t,operationType:t.type==="uint32"?e.x.type:t.type,outputBuffer:r}),{success:!0});var xw=b(()=>{We()});var TR=`void row_length(in TYPE x[X_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(x[i]);
  }
  result[0] = sqrt(sum);
}
`,bw=({inputs:e,output:t,target:r})=>(_e({module:{name:"row_length",vs:TR},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});var vw=b(()=>{We()});function LR(){return{name:"segmentedMap",vs:`
uint read_segment_start(int segmentIndex) {
  TYPE value[1];
  read_source_values(segmentIndex, value);
  return uint(value[0]);
}

void segmentedMap(out TYPE result[RESULT_LEN]) {
  uint vertexIndex = uint(gl_InstanceID);
  int low = 0;
  int high = SEGMENTS_LENGTH;

  while (low < high) {
    int mid = low + (high - low) / 2;
    uint midStart = read_segment_start(mid);
    if (midStart <= vertexIndex) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  uint segmentIndex = uint(max(low - 1, 0));
  uint segmentStart = read_segment_start(int(segmentIndex));
  result[0] = segmentIndex;
  result[1] = vertexIndex - segmentStart;
}
`}}var ww=async({inputs:e,output:t,target:r})=>{let{segments:i}=e,n=r.device,o=Qr("result",t.type,t.size),s=zc(i.type),a=$c(i,s,n),c=new ue(n,{vs:`#version 300 es

void main() {
  TYPE result[RESULT_LEN];
  segmentedMap(result);
  set_result(result);
}
`,defines:{TYPE:"uint",RESULT_LEN:t.size.toString(),SEGMENTS_LENGTH:i.length.toString()},modules:[Gc(i,t.type,s),LR(),o],bindings:{source_values_texture:a},vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:o.varyings});try{return c.run({outputBuffers:{[o.varyings[0]]:r}}),{success:!0}}finally{c.destroy(),a.destroy()}};var Ew=b(()=>{H();np();We()});function op(e,t,r,i){if(r<t.size)return`${e}[${r}]`;return t.size===1?`${e}[0]`:i}var Pw=async({inputs:e,output:t,target:r})=>{let i=me(t.type,1,t.normalized),n=pr(i);return _e({module:{name:"select",vs:""},inputs:e,output:t,operationType:t.type,outputBuffer:r,expression:(o)=>{let s=op("condition",e.condition,o,n),a=op("whenTrue",e.whenTrue,o,n),c=op("whenFalse",e.whenFalse,o,n);return`(${s} != ${n} ? ${a} : ${c})`}}),{success:!0}};var Sw=b(()=>{We()});var Tw=({inputs:e,output:t,target:r})=>{let i=Qr("result",t.type,t.size),n=new ue(r.device,{vs:`#version 300 es

void main() {
  int result[1];
  result[0] = START + gl_InstanceID * STEP;
  set_result(result);
}
`,defines:{START:e.start.toString(),STEP:e.step.toString()},modules:[i],vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:i.varyings});try{return n.run({outputBuffers:{[i.varyings[0]]:r}}),{success:!0}}finally{n.destroy()}};var Lw=b(()=>{H();We()});var Aw=({inputs:e,output:t,target:r})=>{let{columns:i}=e;return _e({module:{name:"swizzle",vs:"// swizzle expression handled inline"},expression:(n)=>`x[${i[n]}]`,inputs:{x:e.x},output:t,outputBuffer:r}),{success:!0}};var Cw=b(()=>{We()});var Mw={};Zl(Mw,{arithmetic:()=>Uc,dot:()=>mw,equalAll:()=>yw,extent:()=>cw,fround:()=>dw,gather:()=>pw,interleave:()=>fw,length:()=>bw,segmentedMap:()=>ww,select:()=>Pw,sequence:()=>Tw,swizzle:()=>Aw});var Iw=b(()=>{ip();lw();uw();hw();gw();_w();xw();vw();Ew();Sw();Lw();Cw()});function Mt(e,t){let r=AR(t),i=Math.max(1,Math.ceil(e)),n=Math.min(i,r),o=Math.min(Math.ceil(i/n),r),s=Math.ceil(i/n/o);if(s>r)throw Error(`WebGPU dispatch requires ${i} workgroups, exceeding the 3D dispatch limit of ${r} per dimension`);return{x:n,y:o,z:s}}function sp(e,t="workgroupId"){return`((${t}.z * ${e.y}u + ${t}.y) * ${e.x}u + ${t}.x)`}function gr(e,t,r="workgroupId",i="localId"){return`(${sp(e,r)} * ${t}u + ${i}.x)`}function AR(e){if(Number.isFinite(e)&&e>0)return Math.floor(e);return 65535}function mr(e,t){switch(e){case"u32":return`${t}u`;case"f32":return Number.isInteger(t)?`${t}.0`:`${t}`;default:return`${t}`}}function Rw(e,t){switch(e){case"uint32":return mr("u32",Math.trunc(t));case"sint32":return`${Math.trunc(t)}`;case"float32":return mr("f32",t);default:throw Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}function _r(e){switch(e){case"uint32":return"0u";case"sint32":return"0";case"float32":return"0.0";default:throw Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}function Y(e){switch(e){case"uint32":return"u32";case"sint32":return"i32";case"float32":return"f32";default:throw Error(`WebGPU operations only support 32-bit storage types, got ${e}`)}}function ye({module:e,elementWise:t=!1,expression:r,inputs:i,output:n,operationType:o=n.type,outputBuffer:s}){if(!e.source)throw Error(`WebGPU computation ${e.name} requires WGSL source`);let a=NR(i),c=a.map(([y,_])=>({name:y,input:_})),l=c.filter(({input:y})=>!y.isConstant).map((y,_)=>({...y,index:_})),f=Y(o),u=Y(n.type),d={TYPE:f,RESULT_LEN:n.size.toString()},h=Mt(Math.ceil(n.length/ap),s.device.limits.maxComputeWorkgroupsPerDimension);for(let[y,_]of a)d[`${y.toUpperCase()}_LEN`]=_.size.toString();let p=`
${zR(e.source,d)}
${l.map(({name:y,input:_,index:v})=>RR(y,_,v)).join(`
`)}
${c.map(({name:y,input:_})=>OR(y,_,o)).join(`
`)}
${BR(n,l.length)}
${kR(n)}

@compute @workgroup_size(${ap}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${gr(h,ap)};
  if (rowIndex >= ${n.length}u) {
    return;
  }

${c.map(({name:y})=>`  let ${y} = read_${y}(rowIndex);`).join(`
`)}
  var result: array<${u}, ${n.size}>;
${DR(e.name,a,n,t,r)}
  write_result(rowIndex, result);
}
`,g=new Fe(s.device,{source:p,modules:e.dependencies,shaderAssembler:IR,shaderLayout:{bindings:[...l.map(({name:y},_)=>({name:y,type:"storage",group:0,location:_})),{name:"result",type:"storage",group:0,location:l.length}]}}),m=Object.fromEntries(l.map(({name:y,input:_})=>[y,_.buffer]));m.result=s,g.setBindings(m);let x=s.device.beginComputePass({});s.device.statsManager.getStats(CR).get(MR).incrementCount(),g.dispatch(x,h.x,h.y,h.z),x.end(),s.device.submit(),g.destroy()}function RR(e,t,r){if(t.isConstant)return"";let i=Y(t.type);return`@group(0) @binding(${r}) var<storage, read> ${e}: array<${i}>;`}function OR(e,t,r){let i=Y(r),n=t.type===r?"":i,o=t.stride/t.ValueType.BYTES_PER_ELEMENT,s=t.offset/t.ValueType.BYTES_PER_ELEMENT;if(t.isConstant)return`fn read_${e}(_rowIndex: u32) -> array<${i}, ${t.size}> {
  return array<${i}, ${t.size}>(${FR(t,n)});
}`;return`fn read_${e}(rowIndex: u32) -> array<${i}, ${t.size}> {
  var value: array<${i}, ${t.size}>;
  let rowOffset = ${s}u + rowIndex * ${o}u;
${Array.from({length:t.size},(a,c)=>n?`  value[${c}] = ${n}(${e}[rowOffset + ${c}u]);`:`  value[${c}] = ${e}[rowOffset + ${c}u];`).join(`
`)}
  return value;
}`}function BR(e,t){let r=Y(e.type);return`@group(0) @binding(${t}) var<storage, read_write> result: array<${r}>;`}function kR(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,r=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${Y(e.type)}, ${e.size}>) {
  let rowOffset = ${r}u + rowIndex * ${t}u;
${Array.from({length:e.size},(n,o)=>`  result[rowOffset + ${o}u] = value[${o}];`).join(`
`)}
}`}function DR(e,t,r,i,n){let o="";if(n)for(let s=0;s<r.size;s++)o+=`  result[${s}] = ${n(s)};
`;else if(i){let s=_r(r.type),a=Y(r.type);for(let c=0;c<r.size;c++){let l=t.map(([f,u])=>{if(c<u.size){if(Y(u.type)===a)return`${f}[${c}]`;return`${a}(${f}[${c}])`}return s});o+=`  result[${c}] = ${e}(${l.join(", ")});
`}}else o+=`result = ${e}(${t.map(([s])=>s).join(", ")});`;return o.trimEnd()}function NR(e){return Array.isArray(e)?e.map((t,r)=>[`x${r}`,t]):Object.entries(e)}function FR(e,t){let r=e.value;if(!r)throw Error(`Constant input ${e} is missing CPU values`);return Array.from({length:e.size},(i,n)=>mr(t,r[n]??0)).join(", ")}function zR(e,t){for(let r in t)e=e.replaceAll(`{${r}}`,t[r]);return e}var ap=64,CR="GPGPU Operation Counts",MR="Computation Runs",IR;var qt=b(()=>{H();Ae();IR=new Dt});var UR=`fn arithmetic_add(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x + y;
}

fn arithmetic_subtract(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x - y;
}

fn arithmetic_multiply(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x * y;
}

fn arithmetic_divide(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x / y;
}

fn arithmetic_tan(x: f32) -> f32 {
  return tan_fp32(x);
}
`,Ow=({inputs:e,output:t,target:r})=>{let i=t.type,n=Y(i),o=_r(i),s=e.namedInputs;return ye({module:{name:"arithmetic",source:UR,dependencies:[Gr]},inputs:s,output:t,operationType:i,outputBuffer:r,expression:(a)=>Nc(e.expression,{operations:Ji,inputs:s,laneIndex:a,formatInput:(c)=>`${c}[${a}]`,formatOutOfBoundsInput:(c)=>s[c].size===1?`${c}[0]`:o,formatLiteral:(c)=>{let l=Array.isArray(c)?c[a]??0:c;return`${n}(${Rw(i,l)})`},formatCall:(c,l)=>`${c}(${l.join(", ")})`})}),{success:!0}};var Bw=b(()=>{Ae();Dc();qt()});var GR=`fn row_dot(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(y[i]);
  }
  return array<f32, 1>(sum);
}
`,kw=({inputs:e,output:t,target:r})=>(ye({module:{name:"row_dot",source:GR},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});var Dw=b(()=>{qt()});var $R=`fn equalAll(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<u32, 1> {
  var allEqual = 1u;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    if (x[i] != y[i]) {
      allEqual = 0u;
      break;
    }
  }
  return array<u32, 1>(allEqual);
}
`,Nw=({inputs:e,output:t,target:r})=>(ye({module:{name:"equalAll",source:$R},inputs:e,output:t,operationType:e.x.type,outputBuffer:r}),{success:!0});var Fw=b(()=>{qt()});function tn(e,t,r){let i=Y(t.type);return`@group(0) @binding(${r}) var<storage, read> ${e}: array<${i}>;`}function cp(e,t,r,i=e){let n=Y(r);if(t.isConstant){let l=t.value;if(!l)throw Error(`Constant input ${t} is missing CPU values`);return`fn read_${i}(_sourceIndex: u32) -> array<${n}, ${t.size}> {
  return array<${n}, ${t.size}>(${Array.from({length:t.size},(f,u)=>mr(n,l[u]??0)).join(", ")});
}`}let o=t.stride/t.ValueType.BYTES_PER_ELEMENT,s=t.offset/t.ValueType.BYTES_PER_ELEMENT,c=Y(t.type)===n?"":`${n}`;return`fn read_${i}(sourceIndex: u32) -> array<${n}, ${t.size}> {
  var value: array<${n}, ${t.size}>;
  let rowOffset = ${s}u + sourceIndex * ${o}u;
${Array.from({length:t.size},(l,f)=>c?`  value[${f}] = ${c}(${e}[rowOffset + ${f}u]);`:`  value[${f}] = ${e}[rowOffset + ${f}u];`).join(`
`)}
  return value;
}`}function Vc(e,t){return cp("sourceValues",e,t,"source_values")}function rn(e,t){let r=Y(e.type);return`@group(0) @binding(${t}) var<storage, read_write> result: array<${r}>;`}function nn(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,r=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${Y(e.type)}, ${e.size}>) {
  let rowOffset = ${r}u + rowIndex * ${t}u;
${Array.from({length:e.size},(n,o)=>`  result[rowOffset + ${o}u] = value[${o}];`).join(`
`)}
}`}function zw(e,t){let r=_r(e);return`fn zero_result() -> array<${Y(e)}, ${t}> {
  var result: array<${Y(e)}, ${t}>;
${Array.from({length:t},(i,n)=>`  result[${n}] = ${r};`).join(`
`)}
  return result;
}`}var Se=64;var Wc=()=>{};function VR({input:e,inputMode:t,inputGroupCount:r,channelCount:i,outputType:n,outputBuffer:o,outputLength:s,outputStride:a,outputOffset:c}){let l=Y(n),f=Mt(s,o.device.limits.maxComputeWorkgroupsPerDimension),u=new G({buffer:o,type:n,size:2,length:s,stride:a,offset:c}),d=`
${e.isConstant?"":tn("sourceValues",e,0)}
${Vc(e,n)}
${rn(u,e.isConstant?0:1)}
${nn(u)}
${WR(t,n,i,r)}

var<workgroup> sharedMin: array<${l}, ${Se}>;
var<workgroup> sharedMax: array<${l}, ${Se}>;

@compute @workgroup_size(${Se}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let outputRowIndex = ${sp(f)};
  if (outputRowIndex >= ${s}u) {
    return;
  }

  let channelIndex = outputRowIndex % ${i}u;
  let outputGroupIndex = outputRowIndex / ${i}u;
  let inputGroupIndex = outputGroupIndex * ${Se}u + localId.x;

  let result = extent_pass(channelIndex, inputGroupIndex);
  sharedMin[localId.x] = result[0];
  sharedMax[localId.x] = result[1];
  workgroupBarrier();

  var stride = ${Math.floor(Se/2)}u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (localId.x < stride) {
      let compareIndex = localId.x + stride;
      if (sharedMin[compareIndex] < sharedMin[localId.x]) {
        sharedMin[localId.x] = sharedMin[compareIndex];
      }
      if (sharedMax[compareIndex] > sharedMax[localId.x]) {
        sharedMax[localId.x] = sharedMax[compareIndex];
      }
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (localId.x == 0u) {
    write_result(outputRowIndex, array<${l}, 2>(sharedMin[0], sharedMax[0]));
  }
}
`,h=new Fe(o.device,{source:d,shaderLayout:{bindings:[...e.isConstant?[]:[{name:"sourceValues",type:"storage",group:0,location:0}],{name:"result",type:"storage",group:0,location:e.isConstant?0:1}]}}),p={result:o};if(!e.isConstant)p.sourceValues=e.buffer;h.setBindings(p);let g=o.device.beginComputePass({});h.dispatch(g,f.x,f.y,f.z),g.end(),o.device.submit(),h.destroy()}function WR(e,t,r,i){let n=Y(t),[o,s]=jR(t);if(e==="raw")return`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${n}, 2> {
  var result: array<${n}, 2>;
  result[0] = ${o};
  result[1] = ${s};

  if (inputGroupIndex < ${i}u) {
    let value = read_source_values(inputGroupIndex);
    result[0] = value[channelIndex];
    result[1] = value[channelIndex];
  }

  return result;
}`;return`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${n}, 2> {
  var result: array<${n}, 2>;
  result[0] = ${o};
  result[1] = ${s};

  if (inputGroupIndex < ${i}u) {
    let rowIndex = inputGroupIndex * ${r}u + channelIndex;
    let value = read_source_values(rowIndex);
    result[0] = value[0];
    result[1] = value[1];
  }

  return result;
}`}function jR(e){switch(e){case"uint32":return["0xffffffffu","0u"];case"sint32":return["2147483647","-2147483648"];case"float32":return["3.402823e38","-3.402823e38"];default:throw Error(`Unsupported WebGPU extent type for ${e}`)}}var Uw=({inputs:e,output:t,target:r})=>{let{sourceValues:i}=e;if(i.length===0){let c=new t.ValueType(t.length*t.size);return r.write(c),{success:!0,value:c}}if(i.isConstant){let c=i.value;if(!c)throw Error(`Constant input ${i} is missing CPU values`);let l=new t.ValueType(t.length*t.size);for(let f=0;f<t.length;f++){let u=c[f];l[f*2]=u,l[f*2+1]=u}return r.write(l),{success:!0,value:l}}let n=[],o=i,s="raw",a=i.length;try{while(!0){let c=Math.ceil(a/Se),l=t.length*c,f=c===1?r:Pe.createOrReuse(r.device,l*t.stride);if(c>1)n.push(f);if(VR({input:o,inputMode:s,inputGroupCount:a,channelCount:t.length,outputType:t.type,outputBuffer:f,outputLength:l,outputStride:t.stride,outputOffset:t.offset}),c===1)break;o=new G({buffer:f,type:t.type,size:2,length:l}),s="partial",a=c}return{success:!0}}finally{for(let c of n)Pe.recycle(c)}};var Gw=b(()=>{H();Yt();Io();Wc()});function HR(){let e=new Uint16Array([255]);return new Uint8Array(e.buffer)[0]>0}var YR,$w=({inputs:e,output:t,target:r})=>(ye({module:{name:"fround",source:YR},inputs:e,output:t,operationType:"uint32",outputBuffer:r}),{success:!0});var Vw=b(()=>{qt();YR=`const LE: bool = ${HR()?"true":"false"};
const F32_NAN: u32 = 0xffffffffu;
const F32_INF: u32 = 0x7f800000u;

fn roundShiftRight(value: u32, shift: i32) -> u32 {
  if (shift <= 0) {
    return value << u32(-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  let shiftU32 = u32(shift);
  let truncated = value >> shiftU32;
  let halfShift = 1u << u32(shift - 1);
  let remainder = value & ((1u << shiftU32) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

fn makeFloatImmediate(sign: u32, exponent: i32, mantissa: u32) -> u32 {
  return (sign << 31u) | (u32(exponent + 127) << 23u) | (mantissa & 0x7fffffu);
}

fn makeFloat(sign: u32, exponent: i32, significand: u32) -> u32 {
  if (significand == 0u) {
    return sign << 31u;
  }

  let leadingZeros = i32(countLeadingZeros(significand));
  var normalizedExponent = exponent + 31 - leadingZeros;

  if (normalizedExponent > 127) {
    return (sign << 31u) | F32_INF;
  }

  var mantissa: u32;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - leadingZeros);
    if (mantissa >= 0x1000000u) {
      mantissa = mantissa >> 1u;
      normalizedExponent += 1;
      if (normalizedExponent > 127) {
        return (sign << 31u) | F32_INF;
      }
    }
    return makeFloatImmediate(sign, normalizedExponent, mantissa);
  }

  let subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31u) | (1u << 23u);
  }
  return (sign << 31u) | mantissa;
}

fn parseAsDouble(words: vec2<u32>) -> vec2<u32> {
  var d = words;
  if (LE) {
    d = d.yx;
  }

  let sign = (d.x >> 31u) & 1u;
  let exponentBits = (d.x >> 20u) & 0x7ffu;
  let exponent = i32(exponentBits) - 1023;
  let fractionHigh = d.x & 0xfffffu;
  let fractionLow = d.y;

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return vec2<u32>((sign << 31u) | F32_INF, F32_NAN);
    }
    return vec2<u32>(F32_NAN);
  }

  if (exponentBits == 0u) {
    return vec2<u32>(sign << 31u);
  }

  if (exponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highSignificand = 0x800000u | (fractionHigh << 3u) | (fractionLow >> 29u);
  let lowSignificand = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    let highPart = makeFloat(sign, exponent - 23, highSignificand);
    let lowPart = makeFloat(sign, exponent - 52, lowSignificand);
    return vec2<u32>(highPart, lowPart);
  }

  let roundUp = lowSignificand > 0x10000000u ||
    (lowSignificand == 0x10000000u && (highSignificand & 1u) == 1u);

  var roundedSignificand = highSignificand + select(0u, 1u, roundUp);
  var highExponent = exponent;
  if (roundedSignificand == 0x1000000u) {
    roundedSignificand = 0x800000u;
    highExponent += 1;
  }

  if (highExponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highPart = makeFloatImmediate(sign, highExponent, roundedSignificand);

  var remainder = i32(lowSignificand);
  var lowSign = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    lowSign = 1u - sign;
    remainder = -remainder;
  }

  let lowPart = makeFloat(lowSign, exponent - 52, u32(remainder));
  return vec2<u32>(highPart, lowPart);
}

fn fround(x: array<u32, {X_LEN}>) -> array<f32, {RESULT_LEN}> {
  var result: array<f32, {RESULT_LEN}>;
  let n = {X_LEN}u / 2u;
  for (var i = 0u; i < n; i = i + 1u) {
    let parts = parseAsDouble(vec2<u32>(x[i * 2u], x[i * 2u + 1u]));
    result[i] = bitcast<f32>(parts.x);
    result[i + n] = bitcast<f32>(parts.y);
  }
  return result;
}
`});function qR(e,t){if(e.isConstant){let n=e.value;if(!n)throw Error(`Constant input ${e} is missing CPU values`);return`fn read_ids(_rowIndex: u32) -> ${t} {
  return ${mr(t,n[0]??0)};
}`}let r=e.stride/e.ValueType.BYTES_PER_ELEMENT,i=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn read_ids(rowIndex: u32) -> ${t} {
  let rowOffset = ${i}u + rowIndex * ${r}u;
  return ids[rowOffset];
}`}function ZR(e,t,r,i){let n=Y(e),o=Y(t);return`fn gather(idsValue: ${n}) -> array<${o}, ${r}> {
  let sourceIndex = ${n==="u32"?"i32(idsValue)":n==="i32"?"idsValue":"i32(idsValue)"};
  if (sourceIndex < 0 || sourceIndex >= ${i}) {
    return zero_result();
  }
  return read_source_values(u32(sourceIndex));
}`}var Ww=async({inputs:e,output:t,target:r})=>{let{ids:i,sourceValues:n}=e,o=Y(i.type),s=[];if(!i.isConstant)s.push({name:"ids",input:i,index:s.length});if(!n.isConstant)s.push({name:"sourceValues",input:n,index:s.length});let a=Mt(Math.ceil(t.length/Se),r.device.limits.maxComputeWorkgroupsPerDimension),c=`
${s.map(({name:d,input:h,index:p})=>tn(d,h,p)).join(`
`)}
${qR(i,o)}
${Vc(n,t.type)}
${rn(t,s.length)}
${nn(t)}
${zw(t.type,t.size)}
${ZR(i.type,t.type,t.size,n.length)}

@compute @workgroup_size(${Se}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${gr(a,Se)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let idsValue = read_ids(rowIndex);
  let result = gather(idsValue);
  write_result(rowIndex, result);
}
`,l=new Fe(r.device,{source:c,shaderLayout:{bindings:[...s.map(({name:d,index:h})=>({name:d,type:"storage",group:0,location:h})),{name:"result",type:"storage",group:0,location:s.length}]}}),f={};if(!i.isConstant)f.ids=i.buffer;if(!n.isConstant)f.sourceValues=n.buffer;f.result=r,l.setBindings(f);let u=r.device.beginComputePass({});return l.dispatch(u,a.x,a.y,a.z),u.end(),r.device.submit(),l.destroy(),{success:!0}};var jw=b(()=>{H();Wc()});function XR(e){return`fn segmented_map(vertexIndex: u32) -> array<u32, 2> {
  var low = 0i;
  var high = ${e}i;
  while (low < high) {
    let mid = low + (high - low) / 2i;
    let midStart = read_segments(u32(mid))[0];
    if (midStart <= vertexIndex) {
      low = mid + 1i;
    } else {
      high = mid;
    }
  }

  let segmentIndex = u32(max(low - 1i, 0i));
  let segmentStart = read_segments(segmentIndex)[0];
  return array<u32, 2>(segmentIndex, vertexIndex - segmentStart);
}`}var Hw=async({inputs:e,output:t,target:r})=>{let{segments:i}=e,n=i.isConstant?[]:[{name:"segments",input:i,index:0}],o=Mt(Math.ceil(t.length/Se),r.device.limits.maxComputeWorkgroupsPerDimension),s=`
${n.map(({name:f,input:u,index:d})=>tn(f,u,d)).join(`
`)}
${cp("segments",i,"uint32")}
${rn(t,n.length)}
${nn(t)}
${XR(i.length)}

@compute @workgroup_size(${Se}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${gr(o,Se)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let result = segmented_map(rowIndex);
  write_result(rowIndex, result);
}
`,a=new Fe(r.device,{source:s,shaderLayout:{bindings:[...n.map(({name:f,index:u})=>({name:f,type:"storage",group:0,location:u})),{name:"result",type:"storage",group:0,location:n.length}]}}),c=Object.fromEntries(n.map(({name:f,input:u})=>[f,u.buffer]));c.result=r,a.setBindings(c);let l=r.device.beginComputePass({});return a.dispatch(l,o.x,o.y,o.z),l.end(),r.device.submit(),a.destroy(),{success:!0}};var Yw=b(()=>{H();Wc()});function KR(e,t){let i=t.filter(([,n])=>!n.isConstant).length+1;if(i>e.maxStorageBuffersPerShaderStage)throw Error(`interleave() requires ${i} storage buffers, exceeding device limit ${e.maxStorageBuffersPerShaderStage}`);if(i>e.maxBindingsPerBindGroup)throw Error(`interleave() requires ${i} bindings, exceeding bind group limit ${e.maxBindingsPerBindGroup}`)}var jc=({inputs:e,output:t,target:r})=>{let i=e.map((c,l)=>[`x${l}`,c]);KR(r.device.limits,i);let n=i.map(([c,l])=>`${c}: array<{TYPE}, ${l.size}>`).join(", "),o=0,s=i.map(([c,l])=>{let f=Array.from({length:l.size},(u,d)=>`  out[${o+d}] = ${c}[${d}];`).join(`
`);return o+=l.size,f}).join(`
`),a=`fn interleave(${n}) -> array<{TYPE}, {RESULT_LEN}> {
  var out: array<{TYPE}, {RESULT_LEN}>;
${s}
  return out;
}
`;return ye({module:{name:"interleave",source:a},inputs:e,output:t,outputBuffer:r}),{success:!0}};var qw=b(()=>{qt()});var QR=`fn row_length(x: array<{TYPE}, {X_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(x[i]);
  }
  return array<f32, 1>(sqrt(sum));
}
`,Zw=({inputs:e,output:t,target:r})=>(ye({module:{name:"row_length",source:QR},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});var Xw=b(()=>{qt()});function lp(e,t,r,i){if(r<t.size)return`${e}[${r}]`;return t.size===1?`${e}[0]`:i}var Kw=async({inputs:e,output:t,target:r})=>{let i=_r(t.type);return ye({module:{name:"select",source:`// inline expression select
`},inputs:e,output:t,operationType:t.type,outputBuffer:r,expression:(n)=>{let o=lp("condition",e.condition,n,i),s=lp("whenTrue",e.whenTrue,n,i);return`select(${lp("whenFalse",e.whenFalse,n,i)}, ${s}, ${o} != ${i})`}}),{success:!0}};var Qw=b(()=>{qt()});var fp=64,Jw=({inputs:e,output:t,target:r})=>{let i=Mt(Math.ceil(t.length/fp),r.device.limits.maxComputeWorkgroupsPerDimension),n=`@group(0) @binding(0) var<storage, read_write> result: array<i32>;

@compute @workgroup_size(${fp}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${gr(i,fp)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let rowOffset = ${t.offset/t.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${t.stride/t.ValueType.BYTES_PER_ELEMENT}u;
  result[rowOffset] = ${e.start} + i32(rowIndex) * ${e.step};
}
`,o=new Fe(r.device,{source:n,shaderLayout:{bindings:[{name:"result",type:"storage",group:0,location:0}]}});o.setBindings({result:r});let s=r.device.beginComputePass({});return o.dispatch(s,i.x,i.y,i.z),s.end(),r.device.submit(),o.destroy(),{success:!0}};var eE=b(()=>{H()});var tE=({inputs:e,output:t,target:r})=>{let{columns:i}=e;return ye({module:{name:"swizzle",source:"// swizzle expression handled inline"},expression:(n)=>`x[${i[n]}]`,inputs:{x:e.x},output:t,outputBuffer:r}),{success:!0}};var rE=b(()=>{qt()});var iE={};Zl(iE,{arithmetic:()=>Ow,dot:()=>kw,equalAll:()=>Nw,extent:()=>Uw,fround:()=>$w,gather:()=>Ww,interleave:()=>jc,length:()=>Zw,segmentedMap:()=>Hw,select:()=>Kw,sequence:()=>Jw,swizzle:()=>tE});var up=b(()=>{Bw();Dw();Fw();Gw();Vw();jw();Yw();qw();Xw();Qw();eE();rE()});var jP=v2(function(Tme,Np){Np.exports=Bl;Np.exports.default=Bl;function Bl(e,t,r){r=r||2;var i=t&&t.length,n=i?t[0]*r:e.length,o=$P(e,0,n,r,!0),s=[];if(!o||o.next===o.prev)return s;var a,c,l,f,u,d,h;if(i)o=QB(e,t,o,r);if(e.length>80*r){a=l=e[0],c=f=e[1];for(var p=r;p<n;p+=r){if(u=e[p],d=e[p+1],u<a)a=u;if(d<c)c=d;if(u>l)l=u;if(d>f)f=d}h=Math.max(l-a,f-c),h=h!==0?32767/h:0}return jo(o,s,r,a,c,h,0),s}function $P(e,t,r,i,n){var o,s;if(n===Dp(e,t,r,i)>0)for(o=t;o<r;o+=i)s=GP(o,e[o],e[o+1],s);else for(o=r-i;o>=t;o-=i)s=GP(o,e[o],e[o+1],s);if(s&&kl(s,s.next))Yo(s),s=s.next;return s}function ri(e,t){if(!e)return e;if(!t)t=e;var r=e,i;do if(i=!1,!r.steiner&&(kl(r,r.next)||K(r.prev,r,r.next)===0)){if(Yo(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function jo(e,t,r,i,n,o,s){if(!e)return;if(!s&&o)i4(e,i,n,o);var a=e,c,l;while(e.prev!==e.next){if(c=e.prev,l=e.next,o?ZB(e,i,n,o):qB(e)){t.push(c.i/r|0),t.push(e.i/r|0),t.push(l.i/r|0),Yo(e),e=l.next,a=l.next;continue}if(e=l,e===a){if(!s)jo(ri(e),t,r,i,n,o,1);else if(s===1)e=XB(ri(e),t,r),jo(e,t,r,i,n,o,2);else if(s===2)KB(e,t,r,i,n,o);break}}}function qB(e){var t=e.prev,r=e,i=e.next;if(K(t,r,i)>=0)return!1;var n=t.x,o=r.x,s=i.x,a=t.y,c=r.y,l=i.y,f=n<o?n<s?n:s:o<s?o:s,u=a<c?a<l?a:l:c<l?c:l,d=n>o?n>s?n:s:o>s?o:s,h=a>c?a>l?a:l:c>l?c:l,p=i.next;while(p!==t){if(p.x>=f&&p.x<=d&&p.y>=u&&p.y<=h&&an(n,a,o,c,s,l,p.x,p.y)&&K(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ZB(e,t,r,i){var n=e.prev,o=e,s=e.next;if(K(n,o,s)>=0)return!1;var a=n.x,c=o.x,l=s.x,f=n.y,u=o.y,d=s.y,h=a<c?a<l?a:l:c<l?c:l,p=f<u?f<d?f:d:u<d?u:d,g=a>c?a>l?a:l:c>l?c:l,m=f>u?f>d?f:d:u>d?u:d,x=Bp(h,p,t,r,i),y=Bp(g,m,t,r,i),{prevZ:_,nextZ:v}=e;while(_&&_.z>=x&&v&&v.z<=y){if(_.x>=h&&_.x<=g&&_.y>=p&&_.y<=m&&_!==n&&_!==s&&an(a,f,c,u,l,d,_.x,_.y)&&K(_.prev,_,_.next)>=0)return!1;if(_=_.prevZ,v.x>=h&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==s&&an(a,f,c,u,l,d,v.x,v.y)&&K(v.prev,v,v.next)>=0)return!1;v=v.nextZ}while(_&&_.z>=x){if(_.x>=h&&_.x<=g&&_.y>=p&&_.y<=m&&_!==n&&_!==s&&an(a,f,c,u,l,d,_.x,_.y)&&K(_.prev,_,_.next)>=0)return!1;_=_.prevZ}while(v&&v.z<=y){if(v.x>=h&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==s&&an(a,f,c,u,l,d,v.x,v.y)&&K(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function XB(e,t,r){var i=e;do{var n=i.prev,o=i.next.next;if(!kl(n,o)&&VP(n,i,i.next,o)&&Ho(n,o)&&Ho(o,n))t.push(n.i/r|0),t.push(i.i/r|0),t.push(o.i/r|0),Yo(i),Yo(i.next),i=e=o;i=i.next}while(i!==e);return ri(i)}function KB(e,t,r,i,n,o){var s=e;do{var a=s.next.next;while(a!==s.prev){if(s.i!==a.i&&s4(s,a)){var c=WP(s,a);s=ri(s,s.next),c=ri(c,c.next),jo(s,t,r,i,n,o,0),jo(c,t,r,i,n,o,0);return}a=a.next}s=s.next}while(s!==e)}function QB(e,t,r,i){var n=[],o,s,a,c,l;for(o=0,s=t.length;o<s;o++){if(a=t[o]*i,c=o<s-1?t[o+1]*i:e.length,l=$P(e,a,c,i,!1),l===l.next)l.steiner=!0;n.push(o4(l))}n.sort(JB);for(o=0;o<n.length;o++)r=e4(n[o],r);return r}function JB(e,t){return e.x-t.x}function e4(e,t){var r=t4(e,t);if(!r)return t;var i=WP(r,e);return ri(i,i.next),ri(r,r.next)}function t4(e,t){var r=t,{x:i,y:n}=e,o=-1/0,s;do{if(n<=r.y&&n>=r.next.y&&r.next.y!==r.y){var a=r.x+(n-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(a<=i&&a>o){if(o=a,s=r.x<r.next.x?r:r.next,a===i)return s}}r=r.next}while(r!==t);if(!s)return null;var c=s,l=s.x,f=s.y,u=1/0,d;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&an(n<f?i:o,n,l,f,n<f?o:i,n,r.x,r.y)){if(d=Math.abs(n-r.y)/(i-r.x),Ho(r,e)&&(d<u||d===u&&(r.x>s.x||r.x===s.x&&r4(s,r))))s=r,u=d}r=r.next}while(r!==c);return s}function r4(e,t){return K(e.prev,e,t.prev)<0&&K(t.next,e,e.next)<0}function i4(e,t,r,i){var n=e;do{if(n.z===0)n.z=Bp(n.x,n.y,t,r,i);n.prevZ=n.prev,n.nextZ=n.next,n=n.next}while(n!==e);n.prevZ.nextZ=null,n.prevZ=null,n4(n)}function n4(e){var t,r,i,n,o,s,a,c,l=1;do{r=e,e=null,o=null,s=0;while(r){s++,i=r,a=0;for(t=0;t<l;t++)if(a++,i=i.nextZ,!i)break;c=l;while(a>0||c>0&&i){if(a!==0&&(c===0||!i||r.z<=i.z))n=r,r=r.nextZ,a--;else n=i,i=i.nextZ,c--;if(o)o.nextZ=n;else e=n;n.prevZ=o,o=n}r=i}o.nextZ=null,l*=2}while(s>1);return e}function Bp(e,t,r,i,n){return e=(e-r)*n|0,t=(t-i)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function o4(e){var t=e,r=e;do{if(t.x<r.x||t.x===r.x&&t.y<r.y)r=t;t=t.next}while(t!==e);return r}function an(e,t,r,i,n,o,s,a){return(n-s)*(t-a)>=(e-s)*(o-a)&&(e-s)*(i-a)>=(r-s)*(t-a)&&(r-s)*(o-a)>=(n-s)*(i-a)}function s4(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!a4(e,t)&&(Ho(e,t)&&Ho(t,e)&&c4(e,t)&&(K(e.prev,e,t.prev)||K(e,t.prev,t))||kl(e,t)&&K(e.prev,e,e.next)>0&&K(t.prev,t,t.next)>0)}function K(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function kl(e,t){return e.x===t.x&&e.y===t.y}function VP(e,t,r,i){var n=Ol(K(e,t,r)),o=Ol(K(e,t,i)),s=Ol(K(r,i,e)),a=Ol(K(r,i,t));if(n!==o&&s!==a)return!0;if(n===0&&Rl(e,r,t))return!0;if(o===0&&Rl(e,i,t))return!0;if(s===0&&Rl(r,e,i))return!0;if(a===0&&Rl(r,t,i))return!0;return!1}function Rl(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Ol(e){return e>0?1:e<0?-1:0}function a4(e,t){var r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&VP(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Ho(e,t){return K(e.prev,e,e.next)<0?K(e,t,e.next)>=0&&K(e,e.prev,t)>=0:K(e,t,e.prev)<0||K(e,e.next,t)<0}function c4(e,t){var r=e,i=!1,n=(e.x+t.x)/2,o=(e.y+t.y)/2;do{if(r.y>o!==r.next.y>o&&r.next.y!==r.y&&n<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x)i=!i;r=r.next}while(r!==e);return i}function WP(e,t){var r=new kp(e.i,e.x,e.y),i=new kp(t.i,t.x,t.y),n=e.next,o=t.prev;return e.next=t,t.prev=e,r.next=n,n.prev=r,i.next=r,r.prev=i,o.next=i,i.prev=o,i}function GP(e,t,r,i){var n=new kp(e,t,r);if(!i)n.prev=n,n.next=n;else n.next=i.next,n.prev=i,i.next.prev=n,i.next=n;return n}function Yo(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function kp(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}Bl.deviation=function(e,t,r,i){var n=t&&t.length,o=n?t[0]*r:e.length,s=Math.abs(Dp(e,0,o,r));if(n)for(var a=0,c=t.length;a<c;a++){var l=t[a]*r,f=a<c-1?t[a+1]*r:e.length;s-=Math.abs(Dp(e,l,f,r))}var u=0;for(a=0;a<i.length;a+=3){var d=i[a]*r,h=i[a+1]*r,p=i[a+2]*r;u+=Math.abs((e[d]-e[p])*(e[h+1]-e[d+1])-(e[d]-e[h])*(e[p+1]-e[d+1]))}return s===0&&u===0?0:Math.abs((u-s)/s)};function Dp(e,t,r,i){var n=0;for(var o=t,s=r-i;o<r;o+=i)n+=(e[s]-e[o])*(e[o+1]+e[s+1]),s=o;return n}Bl.flatten=function(e){var t=e[0][0].length,r={vertices:[],holes:[],dimensions:t},i=0;for(var n=0;n<e.length;n++){for(var o=0;o<e[n].length;o++)for(var s=0;s<t;s++)r.vertices.push(e[n][o][s]);if(n>0)i+=e[n-1].length,r.holes.push(i)}return r}});var ep={};Zl(ep,{arithmetic:()=>Vv,dot:()=>Zv,equalAll:()=>Xv,extent:()=>jv,fround:()=>Hv,gather:()=>Yv,interleave:()=>qv,length:()=>Kv,segmentedMap:()=>Qv,select:()=>Jv,sequence:()=>ew,swizzle:()=>tw});un();var I2=new Le({id:"deck"}),I=I2;var Jp=25,k;(function(e){e[e.Start=1]="Start",e[e.Move=2]="Move",e[e.End=4]="End",e[e.Cancel=8]="Cancel"})(k||(k={}));var Z;(function(e){e[e.None=0]="None",e[e.Left=1]="Left",e[e.Right=2]="Right",e[e.Up=4]="Up",e[e.Down=8]="Down",e[e.Horizontal=3]="Horizontal",e[e.Vertical=12]="Vertical",e[e.All=15]="All"})(Z||(Z={}));var A;(function(e){e[e.Possible=1]="Possible",e[e.Began=2]="Began",e[e.Changed=4]="Changed",e[e.Ended=8]="Ended",e[e.Recognized=8]="Recognized",e[e.Cancelled=16]="Cancelled",e[e.Failed=32]="Failed"})(A||(A={}));var eg="compute",cf="auto",wr="manipulation",Er="none",dn="pan-x",hn="pan-y";function lf(e){if(e.includes(Er))return Er;let t=e.includes(dn),r=e.includes(hn);if(t&&r)return Er;if(t||r)return t?dn:hn;if(e.includes(wr))return wr;return cf}class ts{constructor(e,t){this.actions="",this.manager=e,this.set(t)}set(e){if(e===eg)e=this.compute();if(this.manager.element)this.manager.element.style.touchAction=e,this.actions=e}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(let t of this.manager.recognizers)if(t.options.enable)e=e.concat(t.getTouchAction());return lf(e.join(" "))}}function oi(e){return e.trim().split(/\s+/g)}function rs(e,t,r){if(!e)return;for(let i of oi(t))e.addEventListener(i,r,!1)}function is(e,t,r){if(!e)return;for(let i of oi(t))e.removeEventListener(i,r,!1)}function ff(e){return(e.ownerDocument||e).defaultView}function uf(e,t){let r=e;while(r){if(r===t)return!0;r=r.parentNode}return!1}function ns(e){let t=e.length;if(t===1)return{x:Math.round(e[0].clientX),y:Math.round(e[0].clientY)};let r=0,i=0,n=0;while(n<t)r+=e[n].clientX,i+=e[n].clientY,n++;return{x:Math.round(r/t),y:Math.round(i/t)}}function df(e){let t=[],r=0;while(r<e.pointers.length)t[r]={clientX:Math.round(e.pointers[r].clientX),clientY:Math.round(e.pointers[r].clientY)},r++;return{timeStamp:Date.now(),pointers:t,center:ns(t),deltaX:e.deltaX,deltaY:e.deltaY}}function si(e,t){let r=t.x-e.x,i=t.y-e.y;return Math.sqrt(r*r+i*i)}function pn(e,t){let r=t.clientX-e.clientX,i=t.clientY-e.clientY;return Math.sqrt(r*r+i*i)}function tg(e,t){let r=t.x-e.x,i=t.y-e.y;return Math.atan2(i,r)*180/Math.PI}function hf(e,t){let r=t.clientX-e.clientX,i=t.clientY-e.clientY;return Math.atan2(i,r)*180/Math.PI}function ai(e,t){if(e===t)return Z.None;if(Math.abs(e)>=Math.abs(t))return e<0?Z.Left:Z.Right;return t<0?Z.Up:Z.Down}function rg(e,t){let r=t.center,{offsetDelta:i,prevDelta:n,prevInput:o}=e;if(t.eventType===k.Start||o?.eventType===k.End)n=e.prevDelta={x:o?.deltaX||0,y:o?.deltaY||0},i=e.offsetDelta={x:r.x,y:r.y};return{deltaX:n.x+(r.x-i.x),deltaY:n.y+(r.y-i.y)}}function os(e,t,r){return{x:t/e||0,y:r/e||0}}function ig(e,t){return pn(t[0],t[1])/pn(e[0],e[1])}function ng(e,t){return hf(t[1],t[0])-hf(e[1],e[0])}function og(e,t){let r=e.lastInterval||t,i=t.timeStamp-r.timeStamp,n,o,s,a;if(t.eventType!==k.Cancel&&(i>Jp||r.velocity===void 0)){let c=t.deltaX-r.deltaX,l=t.deltaY-r.deltaY,f=os(i,c,l);o=f.x,s=f.y,n=Math.abs(f.x)>Math.abs(f.y)?f.x:f.y,a=ai(c,l),e.lastInterval=t}else n=r.velocity,o=r.velocityX,s=r.velocityY,a=r.direction;t.velocity=n,t.velocityX=o,t.velocityY=s,t.direction=a}function pf(e,t){return"pointerId"in e?e.pointerId:t}function sg(e,t){e.movementOrigin=new Map(t.map((r,i)=>[pf(r,i),{clientX:r.clientX,clientY:r.clientY}])),e.firstMovementTime=void 0}function R2(e,t){let r=t.pointers.map(pf);if(!(e.movementOrigin?.size===r.length&&r.every((n)=>e.movementOrigin.has(n))))sg(e,t.pointers);if(t.distancePerPointer=t.pointers.map((n,o)=>pn(e.movementOrigin.get(r[o]),n)),t.eventType&k.Move&&t.distancePerPointer.some((n)=>n>0))e.firstMovementTime??(e.firstMovementTime=t.timeStamp);if(t.movementDeltaTime=e.firstMovementTime===void 0?0:t.timeStamp-e.firstMovementTime,t.eventType&(k.End|k.Cancel)){let n=t.changedPointers.map((o)=>pf(o,t.pointers.indexOf(o)));sg(e,t.pointers.filter((o,s)=>!n.includes(r[s])))}}function ag(e,t){let{session:r}=e,{pointers:i}=t,{length:n}=i;if(!r.firstInput)r.firstInput=df(t);if(n>1&&!r.firstMultiple)r.firstMultiple=df(t);else if(n===1)r.firstMultiple=!1;let{firstInput:o,firstMultiple:s}=r,a=s?s.center:o.center,c=t.center=ns(i);t.timeStamp=Date.now(),t.deltaTime=t.timeStamp-o.timeStamp,R2(r,t),t.angle=tg(a,c),t.distance=si(a,c);let{deltaX:l,deltaY:f}=rg(r,t);t.deltaX=l,t.deltaY=f,t.offsetDirection=ai(t.deltaX,t.deltaY);let u=os(t.deltaTime,t.deltaX,t.deltaY);t.overallVelocityX=u.x,t.overallVelocityY=u.y,t.overallVelocity=Math.abs(u.x)>Math.abs(u.y)?u.x:u.y,t.scale=s?ig(s.pointers,i):1,t.rotation=s?ng(s.pointers,i):0,t.maxPointers=!r.prevInput?t.pointers.length:t.pointers.length>r.prevInput.maxPointers?t.pointers.length:r.prevInput.maxPointers;let d=e.element;if(uf(t.srcEvent.target,d))d=t.srcEvent.target;return t.target=d,og(r,t),t}function cg(e,t,r){let i=r.pointers.length,n=r.changedPointers.length,o=t&k.Start&&i-n===0,s=t&(k.End|k.Cancel)&&i-n===0;if(r.isFirst=Boolean(o),r.isFinal=Boolean(s),o)e.session={};r.eventType=t;let a=ag(e,r);e.emit("hammer.input",a),e.recognize(a),e.session.prevInput=a}class ss{constructor(e){this.evEl="",this.evWin="",this.evTarget="",this.domHandler=(t)=>{if(this.manager.options.enable)this.handler(t)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){cg(this.manager,e,t)}init(){rs(this.element,this.evEl,this.domHandler),rs(this.target,this.evTarget,this.domHandler),rs(ff(this.element),this.evWin,this.domHandler)}destroy(){is(this.element,this.evEl,this.domHandler),is(this.target,this.evTarget,this.domHandler),is(ff(this.element),this.evWin,this.domHandler)}}var O2={pointerdown:k.Start,pointermove:k.Move,pointerup:k.End,pointercancel:k.Cancel,pointerout:k.Cancel},B2="pointerdown",k2="pointermove pointerup pointercancel";class as extends ss{constructor(e){super(e);this.evEl=B2,this.evWin=k2,this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){let{store:t}=this,r=!1,i=O2[e.type],n=e.pointerType,o=n==="touch",s=t.findIndex((a)=>a.pointerId===e.pointerId);if(i&k.Start&&(e.buttons||o)){if(s<0)t.push(e),s=t.length-1}else if(i&(k.End|k.Cancel))r=!0;if(s<0)return;if(t[s]=e,this.callback(i,{pointers:t,changedPointers:[e],eventType:i,pointerType:n,srcEvent:e}),r)t.splice(s,1)}}var D2=["","webkit","Moz","MS","ms","o"];function lg(e,t){let r=t[0].toUpperCase()+t.slice(1);for(let i of D2){let n=i?i+r:t;if(n in e)return n}return}var N2=1,fg=2,ug={touchAction:"compute",enable:!0,inputTarget:null,cssProps:{userSelect:"none",userDrag:"none",touchCallout:"none",tapHighlightColor:"rgba(0,0,0,0)"}};class cs{constructor(e,t){this.options={...ug,...t,cssProps:{...ug.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new as(this),this.touchAction=new ts(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){if(Object.assign(this.options,e),e.touchAction)this.touchAction.update();if(e.inputTarget)this.input.destroy(),this.input.target=e.inputTarget,this.input.init();return this}stop(e){this.session.stopped=e?fg:N2}recognize(e){let{session:t}=this;if(t.stopped)return;if(this.session.prevented)e.srcEvent.preventDefault();let r,{recognizers:i}=this,{curRecognizer:n}=t;if(!n||n&&n.state&A.Recognized)n=t.curRecognizer=null;let o=0;while(o<i.length){if(r=i[o],t.stopped!==fg&&(!n||r===n||r.canRecognizeWith(n)))r.recognize(e);else r.reset();if(!n&&r.state&(A.Began|A.Changed|A.Ended))n=t.curRecognizer=r;o++}}get(e){let{recognizers:t}=this;for(let r=0;r<t.length;r++)if(t[r].options.event===e)return t[r];return null}add(e){if(Array.isArray(e)){for(let r of e)this.add(r);return this}let t=this.get(e.options.event);if(t)this.remove(t);return this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(let r of e)this.remove(r);return this}let t=typeof e==="string"?this.get(e):e;if(t){let{recognizers:r}=this,i=r.indexOf(t);if(i!==-1)r.splice(i,1),this.touchAction.update()}return this}on(e,t){if(!e||!t)return;let{handlers:r}=this;for(let i of oi(e))r[i]=r[i]||[],r[i].push(t)}off(e,t){if(!e)return;let{handlers:r}=this;for(let i of oi(e))if(!t)delete r[i];else if(r[i])r[i].splice(r[i].indexOf(t),1)}emit(e,t){let r=this.handlers[e]&&this.handlers[e].slice();if(!r||!r.length)return;let i=t;i.type=e,i.preventDefault=function(){t.srcEvent.preventDefault()};let n=0;while(n<r.length)r[n](i),n++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){let{element:t}=this;if(!t)return;for(let[r,i]of Object.entries(this.options.cssProps)){let n=lg(t.style,r);if(e)this.oldCssProps[n]=t.style[n],t.style[n]=i;else t.style[n]=this.oldCssProps[n]||""}if(!e)this.oldCssProps={}}}var F2=1;function dg(){return F2++}function gf(e){if(e&A.Cancelled)return"cancel";else if(e&A.Ended)return"end";else if(e&A.Changed)return"move";else if(e&A.Began)return"start";return""}class ut{constructor(e){this.options=e,this.id=dg(),this.state=A.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){if(Array.isArray(e)){for(let i of e)this.recognizeWith(i);return this}let t;if(typeof e==="string"){if(t=this.manager.get(e),!t)throw Error(`Cannot find recognizer ${e}`)}else t=e;let{simultaneous:r}=this;if(!r[t.id])r[t.id]=t,t.recognizeWith(this);return this}dropRecognizeWith(e){if(Array.isArray(e)){for(let r of e)this.dropRecognizeWith(r);return this}let t;if(typeof e==="string")t=this.manager.get(e);else t=e;if(t)delete this.simultaneous[t.id];return this}requireFailure(e){if(Array.isArray(e)){for(let i of e)this.requireFailure(i);return this}let t;if(typeof e==="string"){if(t=this.manager.get(e),!t)throw Error(`Cannot find recognizer ${e}`)}else t=e;let{requireFail:r}=this;if(r.indexOf(t)===-1)r.push(t),t.requireFailure(this);return this}dropRequireFailure(e){if(Array.isArray(e)){for(let r of e)this.dropRequireFailure(r);return this}let t;if(typeof e==="string")t=this.manager.get(e);else t=e;if(t){let r=this.requireFail.indexOf(t);if(r>-1)this.requireFail.splice(r,1)}return this}hasRequireFailures(){return Boolean(this.requireFail.find((e)=>e.options.enable))}canRecognizeWith(e){return Boolean(this.simultaneous[e.id])}emit(e){if(!e)return;let{state:t}=this;if(t<A.Ended)this.manager.emit(this.options.event+gf(t),e);if(this.manager.emit(this.options.event,e),e.additionalEvent)this.manager.emit(e.additionalEvent,e);if(t>=A.Ended)this.manager.emit(this.options.event+gf(t),e)}tryEmit(e){if(this.canEmit())this.emit(e);else this.state=A.Failed}canEmit(){let e=0;while(e<this.requireFail.length){if(!(this.requireFail[e].state&(A.Failed|A.Possible)))return!1;e++}return!0}recognize(e){let t={...e};if(!this.options.enable){this.reset(),this.state=A.Failed;return}if(this.state&(A.Recognized|A.Cancelled|A.Failed))this.state=A.Possible;if(this.state=this.process(t),this.state&(A.Began|A.Changed|A.Ended|A.Cancelled))this.tryEmit(t)}getEventNames(){return[this.options.event]}reset(){}}function z2(e){return Math.abs(((e+180)%360+360)%360-180)}function U2(e,t){return(t.distance===void 0||e.distance>=t.distance)&&(t.distancePerPointer===void 0||e.distancePerPointer.length>0&&e.distancePerPointer.every((r)=>r>=t.distancePerPointer))&&(t.movementDeltaTime===void 0||e.movementDeltaTime>=t.movementDeltaTime)&&(t.rotation===void 0||z2(e.rotation)>=t.rotation)&&(t.scale===void 0||Math.abs(e.scale-1)>=t.scale)}class ci extends ut{attrTest(e){let t=this.options.pointers;return t===0||e.pointers.length===t}coherentTest(e){let t=this.options.coherent;return!t?.length||t.some((r)=>U2(e,r))}process(e){let{state:t}=this,{eventType:r}=e,i=t&(A.Began|A.Changed),n=this.attrTest(e);if(i&&(r&k.Cancel||!n))return t|A.Cancelled;else if(i||n){if(r&k.End)return t|A.Ended;else if(!(t&A.Began))return A.Began;return t|A.Changed}return A.Failed}}var G2=["","start","move","end","cancel"];class gn extends ut{constructor(e={}){super({enable:!0,event:"doubleclickdrag",pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e});this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[wr]}getEventNames(){return G2.map((e)=>this.options.event+e)}process(e){let{options:t}=this;if(e.pointers.length!==t.pointers)return this.reset(),A.Failed;if(e.eventType&k.Start)return this._handleStart(e);if(e.eventType&k.Move)return this._handleMove(e);if(e.eventType&k.Cancel)return this._handleEnd(e,!0);if(e.eventType&k.End)return this._handleEnd(e,!1);return A.Failed}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){if(!e)return;if(this.state===A.Began){if(!this._drag?.active||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e);return}if(this.state===A.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e);return}if(this.state===A.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1;return}if(this.state===A.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}_handleStart(e){let t=this._getPointerId(e);if(this._lastTap&&this._isTapMatch(e,this._lastTap))return this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,A.Began;return this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,A.Failed}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return A.Failed;let t=this._drag.startCenter.y-e.center.y;if(!this._drag.active&&Math.abs(t)<this.options.dragThreshold)return A.Began;return this._drag.active=!0,e.scale=Math.pow(2,t/this.options.pixelsPerScale),this._emittedStart?A.Changed:A.Began}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){let{active:r,startCenter:i}=this._drag;if(this._drag=null,this._tapStart=null,this._lastTap=null,!r)return this._emittedStart=!1,A.Failed;let n=i.y-e.center.y;return e.scale=Math.pow(2,n/this.options.pixelsPerScale),t?A.Cancelled:A.Ended}if(!this._tapStart||!this._isSamePointer(e,this._tapStart.pointerId)){if(t)this.reset();return A.Failed}if(this._isValidTap(e))this._lastTap={center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId};else this._lastTap=null;return this._tapStart=null,A.Failed}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&si(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return"pointerId"in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return t===null||this._getPointerId(e)===t}}class li extends ut{constructor(e={}){super({enable:!0,event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e});this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[wr]}process(e){let{options:t}=this,r=e.pointers.length===t.pointers,i=e.distance<t.threshold,n=e.deltaTime<t.time;if(this.reset(),e.eventType&k.Start&&this.count===0)return this.failTimeout();if(i&&n&&r){if(e.eventType!==k.End)return this.failTimeout();let o=this.pTime?e.timeStamp-this.pTime<t.interval:!0,s=!this.pCenter||si(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,!s||!o)this.count=1;else this.count+=1;if(this._input=e,this.count%t.taps===0){if(!this.hasRequireFailures())return A.Recognized;return this._timer=setTimeout(()=>{this.state=A.Recognized,this.tryEmit(this._input)},t.interval),A.Began}}return A.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=A.Failed},this.options.interval),A.Failed}reset(){clearTimeout(this._timer)}emit(e){if(this.state===A.Recognized)e.tapCount=this.count,this.manager.emit(this.options.event,e)}}class mn extends ci{constructor(){super(...arguments);this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=(e)=>{if(e.device==="trackpad")this.handleTrackpadEvent(e)}}set(e){let{wheelSession:t,...r}=e;if(t&&t!==this.wheelSession)this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=null,this.wheelSession=t;return super.set(r),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){let{srcEvent:r}=e,i=t.deltaX??e.deltaX,n=t.deltaY??e.deltaY,o=ai(i,n),s=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY),a=r;return{pointers:[a,a],changedPointers:[a,a],pointerType:"trackpad",srcEvent:a,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:i,deltaY:n,angle:Math.atan2(n,i)*180/Math.PI,distance:Math.sqrt(i*i+n*n),distancePerPointer:[s,s],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:o,offsetDirection:o,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:r.target||this.manager.element,additionalEvent:"",...t}}updateWheelSessionSubscription(){let e=Boolean(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);if(e&&!this.wheelSessionUnsubscribe)this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent);else if(!e&&this.wheelSessionUnsubscribe)this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null}}var $2=["","start","move","end","cancel","up","down","left","right"];class Pr extends mn{constructor(e={}){super({enable:!0,pointers:1,event:"pan",threshold:10,direction:Z.All,trackpad:!1,coherent:[],...e});this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){let{options:{direction:e}}=this,t=[];if(e&Z.Horizontal)t.push(hn);if(e&Z.Vertical)t.push(dn);return t}getEventNames(){return $2.map((e)=>this.options.event+e)}directionTest(e){let{options:t}=this,r=!0,{distance:i}=e,{direction:n}=e,{deltaX:o,deltaY:s}=e;if(!(n&t.direction))if(t.direction&Z.Horizontal)n=o===0?Z.None:o<0?Z.Left:Z.Right,r=o!==this.pX,i=Math.abs(e.deltaX);else n=s===0?Z.None:s<0?Z.Up:Z.Down,r=s!==this.pY,i=Math.abs(e.deltaY);return e.direction=n,r&&i>t.threshold&&Boolean(n&t.direction)}attrTest(e){let t=Boolean(this.state&A.Began),r=!(this.options.coherent?.length&&e.eventType&(k.End|k.Cancel));return super.attrTest(e)&&(t||r&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;let t=Z[e.direction].toLowerCase();if(t)e.additionalEvent=this.options.event+t;super.emit(e)}handleTrackpadEvent(e){if(e.isFirst){if(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(A.Recognized|A.Cancelled|A.Failed))this.state=A.Possible}if(!this.trackpadGesture)return;if(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal)this.trackpadGesture=!1}}var V2=["","start","move","end","cancel","in","out"];class _n extends mn{constructor(e={}){super({enable:!0,event:"pinch",threshold:0,pointers:2,trackpad:!1,coherent:[],...e});this.trackpadGesture=!1}getTouchAction(){return[Er]}getEventNames(){return V2.map((e)=>this.options.event+e)}attrTest(e){let t=Boolean(this.options.coherent?.length),r=Boolean(this.state&A.Began),i=!(t&&e.eventType&(k.End|k.Cancel));return super.attrTest(e)&&(r||i&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(e.scale!==1){let t=e.scale<1?"in":"out";e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){if(e.isFirst){if(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(A.Recognized|A.Cancelled|A.Failed))this.state=A.Possible}if(!this.trackpadGesture)return;if(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal)this.trackpadGesture=!1}}class It{constructor(e,t,r){this.element=e,this.callback=t,this.options=r}listen(e,t){if(t)this.element.addEventListener(e,this.handleEvent,{passive:!1});else this.element.removeEventListener(e,this.handleEvent)}}var hg=typeof navigator<"u"&&navigator.userAgent?navigator.userAgent.toLowerCase():"";var Y2=hg.indexOf("firefox")!==-1,q2=40,Z2=0.25;class mf extends It{constructor(e,t,r){r.enable=r.enable??!1;super(e,t,r);if(this.handleEvent=(i)=>{if(!this.options.enable)return;let n=i.deltaY;if(globalThis.WheelEvent){if(Y2&&i.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL)n/=globalThis.devicePixelRatio;if(i.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE)n*=q2}if(i.shiftKey&&n)n=n*Z2;this.callback({type:"wheel",center:{x:i.clientX,y:i.clientY},delta:-n,device:this.options.wheelSession?.device??"unknown",srcEvent:i,pointerType:"mouse",target:i.target})},r.enable)this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{}),this.listen("wheel",!0)}destroy(){this.listen("wheel",!1),this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){if(e==="wheel"&&this.options.enable!==t){if(this.options.enable=t,t&&!this.wheelSessionUnsubscribe)this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{});if(this.listen("wheel",t),!t)this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}}}var X2=4.000244140625,pg=40,K2=0,Q2=1,J2=40,gg=40,eS=120,tS={classificationDelay:32,endDelay:80};class yf{constructor(e,t={}){this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=(r)=>{if(!this.hasSubscribers)return"unknown";let i=iS(r,this.pressedControlKeys.size>0),n=this.session;if(n&&i.timeStamp-n.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return"unknown";n=null}if(n)this.scheduleEnd(),this.addSample(n,i);else n=this.startPendingSession(i),this.scheduleEnd();let{device:o}=n;if(o==="unknown"){if(o=_f(n.samples,!1),o!=="unknown")this.begin(n,o)}return o},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!=="unknown")return;let r=this.session,i=_f(r.samples,!0);this.begin(r,i==="unknown"?"mouse":i)},this.end=()=>{if(!this.session)return;if(this.session.device==="unknown"){let i=this.session,n=_f(i.samples,!0);this.begin(i,n==="unknown"?"mouse":n)}if(!this.session)return;let r=this.session;this.emit(k.End,r.lastEvent),this.reset()},this.handleKeyDown=(r)=>{if(r.key==="Control")this.pressedControlKeys.add(r.code||r.key)},this.handleKeyUp=(r)=>{if(r.key==="Control")if(r.code)this.pressedControlKeys.delete(r.code);else this.pressedControlKeys.clear()},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...tS,...t},this.element?.addEventListener("wheel",this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){return this.session?.device??"unknown"}on(e){let t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{if(this.subscriptions.get(e)===t)this.off(e)}}off(e){if(this.subscriptions.delete(e),this.updateControlKeyEventListeners(),!this.hasSubscribers)this.reset()}cancel(){let e=this.session;if(e&&e.device!=="unknown")this.emit(k.Cancel,e.lastEvent);this.reset()}destroy(){this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),this.element?.removeEventListener("wheel",this.handleEvent)}startPendingSession(e){let t={samples:[e],device:"unknown",firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,e.device!=="unknown"){let r=e.samples[e.samples.length-2],i=t.timeStamp-r.timeStamp;e.velocityX=i>0?t.deltaX/i:0,e.velocityY=i>0?t.deltaY/i:0,this.emit(k.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(k.Start,e.samples[0].event);let r=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=r>0?e.totalDeltaX/r:0,e.velocityY=r>0?e.totalDeltaY/r:0,this.emit(k.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,r){let i=this.session;if(!i||i.device==="unknown")return;let n=e===k.Start,o=e===k.End||e===k.Cancel,s=n?i.firstTimeStamp:i.lastTimeStamp,a=n?0:Math.max(0,s-i.firstTimeStamp),c=n?0:i.totalDeltaX,l=n?0:i.totalDeltaY,f=a>0?c/a:0,u=a>0?l/a:0,d=n?0:r?.velocityX??i.velocityX,h=n?0:r?.velocityY??i.velocityY,p={eventType:e,device:i.device,srcEvent:t,timeStamp:s,center:{x:t.clientX,y:t.clientY},deltaX:c,deltaY:l,deltaTime:a,velocity:Math.abs(d)>Math.abs(h)?d:h,velocityX:d,velocityY:h,overallVelocity:Math.abs(f)>Math.abs(u)?f:u,overallVelocityX:f,overallVelocityY:u,isFirst:n,isFinal:o};for(let{listener:g}of[...this.subscriptions.values()])g(p)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){if(this.classificationTimer!==null)globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null}clearEndTimer(){if(this.endTimer!==null)globalThis.clearTimeout(this.endTimer),this.endTimer=null}updateControlKeyEventListeners(){let e=this.hasSubscribers,t=rS();if(!t||e===this.listeningForControlKeys)return;if(this.listeningForControlKeys=e,e)t.addEventListener("keydown",this.handleKeyDown,!0),t.addEventListener("keyup",this.handleKeyUp,!0),t.addEventListener("blur",this.handleWindowBlur);else t.removeEventListener("keydown",this.handleKeyDown,!0),t.removeEventListener("keyup",this.handleKeyUp,!0),t.removeEventListener("blur",this.handleWindowBlur),this.pressedControlKeys.clear()}}function rS(){if(typeof window<"u")return window;return globalThis.document?.defaultView}function iS(e,t){let{deltaX:r,deltaY:i}=e;if(e.deltaMode===Q2)r*=pg,i*=pg;return{event:e,timeStamp:e.timeStamp,deltaX:r,deltaY:i,isControlKeyDown:t}}function _f(e,t){if(e.some(({event:r,isControlKeyDown:i})=>r.ctrlKey&&!i))return"trackpad";if(e.some(({event:r})=>r.deltaMode!==K2))return"mouse";if(e.some(nS))return"mouse";if(e.every(({event:r})=>{let i=r.wheelDelta;return i!==void 0&&Math.abs(i)%40===0}))return"mouse";if(e.some(({deltaX:r})=>r!==0))return"trackpad";if(e.length>1&&oS(e))return"trackpad";return t?"mouse":"unknown"}function nS({event:e,deltaX:t,deltaY:r}){if(t!==0||r===0)return!1;let i=Math.abs(r/X2);if(Number.isInteger(i))return!0;let n=e.wheelDelta;return typeof n==="number"&&n!==0&&n%eS===0}function oS(e){for(let t=0;t<e.length;t++){let r=e[t];if(Math.abs(r.deltaX)>gg||Math.abs(r.deltaY)>gg)return!1;if(t>0&&r.timeStamp-e[t-1].timeStamp>J2)return!1}return!0}var mg=["mousedown","mousemove","mouseup","mouseover","mouseout","mouseenter","mouseleave"];class xf extends It{constructor(e,t,r){super(e,t,{enable:!0,...r});this.handleEvent=(n)=>{this.handleOverEvent(n),this.handleOutEvent(n),this.handleEnterEvent(n),this.handleLeaveEvent(n),this.handleMoveEvent(n)},this.pressed=!1;let{enable:i=!1}=this.options;if(this.enableMoveEvent=i,this.enableLeaveEvent=i,this.enableEnterEvent=i,this.enableOutEvent=i,this.enableOverEvent=i,i)mg.forEach((n)=>this.listen(n,!0))}destroy(){mg.forEach((e)=>this.listen(e,!1))}enableEventType(e,t){switch(e){case"pointermove":if(this.enableMoveEvent!==t)this.enableMoveEvent=t,this.listen("mousedown",t),this.listen("mousemove",t),this.listen("mouseup",t);break;case"pointerover":if(this.enableOverEvent!==t)this.enableOverEvent=t,this.listen("mouseover",t);break;case"pointerout":if(this.enableOutEvent!==t)this.enableOutEvent=t,this.listen("mouseout",t);break;case"pointerenter":if(this.enableEnterEvent!==t)this.enableEnterEvent=t,this.listen("mouseenter",t);break;case"pointerleave":if(this.enableLeaveEvent!==t)this.enableLeaveEvent=t,this.listen("mouseleave",t);break;default:}}handleOverEvent(e){if(this.enableOverEvent&&e.type==="mouseover")this._emit("pointerover",e)}handleOutEvent(e){if(this.enableOutEvent&&e.type==="mouseout")this._emit("pointerout",e)}handleEnterEvent(e){if(this.enableEnterEvent&&e.type==="mouseenter")this._emit("pointerenter",e)}handleLeaveEvent(e){if(this.enableLeaveEvent&&e.type==="mouseleave")this._emit("pointerleave",e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case"mousedown":if(e.button>=0)this.pressed=!0;break;case"mousemove":if(e.buttons===0)this.pressed=!1;if(!this.pressed)this._emit("pointermove",e);break;case"mouseup":this.pressed=!1;break;default:}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:"mouse",target:t.target})}}var _g=["keydown","keyup"];class bf extends It{constructor(e,t,r){super(e,t,{enable:!0,tabIndex:0,...r});this.handleEvent=(n)=>{let o=n.target||n.srcElement;if(o.tagName==="INPUT"&&o.type==="text"||o.tagName==="TEXTAREA")return;if(this.enableDownEvent&&n.type==="keydown")this.callback({type:"keydown",srcEvent:n,key:n.key,target:n.target});if(this.enableUpEvent&&n.type==="keyup")this.callback({type:"keyup",srcEvent:n,key:n.key,target:n.target})};let{enable:i=!1}=this.options;if(this.enableDownEvent=i,this.enableUpEvent=i,e.tabIndex=this.options.tabIndex,e.style.outline="none",i)_g.forEach((n)=>this.listen(n,!0))}destroy(){_g.forEach((e)=>this.listen(e,!1))}enableEventType(e,t){if(e==="keydown"&&this.enableDownEvent!==t)this.enableDownEvent=t,this.listen(e,t);if(e==="keyup"&&this.enableUpEvent!==t)this.enableUpEvent=t,this.listen(e,t)}}class vf extends It{constructor(e,t,r){r.enable=r.enable??!1;super(e,t,r);if(this.handleEvent=(i)=>{if(!this.options.enable)return;this.callback({type:"contextmenu",center:{x:i.clientX,y:i.clientY},srcEvent:i,pointerType:"mouse",target:i.target})},r.enable)this.listen("contextmenu",!0)}destroy(){this.listen("contextmenu",!1)}enableEventType(e,t){if(e==="contextmenu"&&this.options.enable!==t)this.options.enable=t,this.listen("contextmenu",t)}}var sS={pointerdown:1,pointermove:2,pointerup:4,mousedown:1,mousemove:2,mouseup:4};function yg(e){let t=sS[e.srcEvent.type];if(!t)return null;let{buttons:r,button:i}=e.srcEvent,n=!1,o=!1,s=!1;if(t===2)n=Boolean(r&1),o=Boolean(r&4),s=Boolean(r&2);else n=i===0,o=i===1,s=i===2;return{leftButton:n,middleButton:o,rightButton:s}}function xg(e,t){let r=e.center;if(!r)return null;let i=t.getBoundingClientRect(),n=i.width/t.offsetWidth||1,o=i.height/t.offsetHeight||1,s={x:(r.x-i.left-t.clientLeft)/n,y:(r.y-i.top-t.clientTop)/o};return{center:r,offsetCenter:s}}var aS={srcElement:"root",priority:0};class wf{constructor(e,t){this.handleEvent=(r)=>{if(this.isEmpty())return;let i=this._normalizeEvent(r),n=r.srcEvent.target;while(n&&n!==i.rootElement){if(this._emit(i,n),i.handled)return;n=n.parentNode}this._emit(i,"root")},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,r,i=!1,n=!1){let{handlers:o,handlersByElement:s}=this,a={...aS,...r},c=s.get(a.srcElement);if(!c)c=[],s.set(a.srcElement,c);let l={type:e,handler:t,srcElement:a.srcElement,priority:a.priority};if(i)l.once=!0;if(n)l.passive=!0;o.push(l),this._active=this._active||!l.passive;let f=c.length-1;while(f>=0){if(c[f].priority>=l.priority)break;f--}c.splice(f+1,0,l)}remove(e,t){let{handlers:r,handlersByElement:i}=this;for(let n=r.length-1;n>=0;n--){let o=r[n];if(o.type===e&&o.handler===t){r.splice(n,1);let s=i.get(o.srcElement);if(s.splice(s.indexOf(o),1),s.length===0)i.delete(o.srcElement)}}this._active=r.some((n)=>!n.passive)}_emit(e,t){let r=this.handlersByElement.get(t);if(r){let i=!1,n=()=>{e.handled=!0},o=()=>{e.handled=!0,i=!0},s=[];for(let a=0;a<r.length;a++){let{type:c,handler:l,once:f}=r[a];if(l({...e,type:c,stopPropagation:n,stopImmediatePropagation:o}),f)s.push(r[a]);if(i)break}for(let a=0;a<s.length;a++){let{type:c,handler:l}=s[a];this.remove(c,l)}}}_normalizeEvent(e){let t=this.eventManager.getElement();return{...e,...yg(e),...xg(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}}function cS(e){if("recognizer"in e)return e;let t,r=Array.isArray(e)?[...e]:[e];if(typeof r[0]==="function"){let i=r.shift(),n=r.shift()||{};t=new i(n)}else t=r.shift();return{recognizer:t,recognizeWith:typeof r[0]==="string"?[r[0]]:r[0],requireFailure:typeof r[1]==="string"?[r[1]]:r[1]}}class ls{constructor(e=null,t={}){if(this._onBasicInput=(r)=>{this.manager.emit(r.srcEvent.type,r)},this._onOtherEvent=(r)=>{this.manager.emit(r.type,r)},this.options={recognizers:[],events:{},touchAction:"compute",tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new yf(e),!e)return;this.manager=new cs(e,this.options);for(let r of this.options.recognizers){let{recognizer:i,recognizeWith:n,requireFailure:o}=cS(r);if(this.manager.add(i),n)i.recognizeWith(n);if(o)i.requireFailure(o)}this.manager.on("hammer.input",this._onBasicInput),this.wheelInput=new mf(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new xf(e,this._onOtherEvent,{enable:!1}),this.keyInput=new bf(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new vf(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}getElement(){return this.element}destroy(){if(!this.element){this.wheelSession.destroy();return}this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()}on(e,t,r){this._addEventHandler(e,t,r,!1)}once(e,t,r){this._addEventHandler(e,t,r,!0)}watch(e,t,r){this._addEventHandler(e,t,r,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){this.manager?.emit(e.type,e)}_toggleRecognizer(e,t){let{manager:r}=this;if(!r)return;let i=r.get(e);if(i)i.set({enable:t,wheelSession:this.wheelSession}),r.touchAction.update();this.wheelInput?.enableEventType(e,t),this.moveInput?.enableEventType(e,t),this.keyInput?.enableEventType(e,t),this.contextmenuInput?.enableEventType(e,t)}_addEventHandler(e,t,r,i,n){if(typeof e!=="string"){r=t;for(let[c,l]of Object.entries(e))this._addEventHandler(c,l,r,i,n);return}let{manager:o,events:s}=this;if(!o)return;let a=s.get(e);if(!a){let c=this._getRecognizerName(e)||e;if(a=new wf(this,c),s.set(e,a),o)o.on(e,a.handleEvent)}if(a.add(e,t,r,i,n),!a.isEmpty())this._toggleRecognizer(a.recognizerName,!0)}_removeEventHandler(e,t){if(typeof e!=="string"){for(let[n,o]of Object.entries(e))this._removeEventHandler(n,o);return}let{events:r}=this,i=r.get(e);if(!i)return;if(i.remove(e,t),i.isEmpty()){let{recognizerName:n}=i,o=!1;for(let s of r.values())if(s.recognizerName===n&&!s.isEmpty()){o=!0;break}if(!o)this._toggleRecognizer(n,!1)}}_getRecognizerName(e){return this.manager.recognizers.find((t)=>t.getEventNames().includes(e))?.options.event}}var Ef={DEFAULT:"default",LNGLAT:"lnglat",METER_OFFSETS:"meter-offsets",LNGLAT_OFFSETS:"lnglat-offsets",CARTESIAN:"cartesian"};Object.defineProperty(Ef,"IDENTITY",{get:()=>(I.deprecated("COORDINATE_SYSTEM.IDENTITY","COORDINATE_SYSTEM.CARTESIAN")(),Ef.CARTESIAN)});var ie={WEB_MERCATOR:1,GLOBE:2,WEB_MERCATOR_AUTO_OFFSET:4,IDENTITY:0},ne={common:0,meters:1,pixels:2},fi={click:"onClick",dblclick:"onClick",panstart:"onDragStart",panmove:"onDrag",panend:"onDragEnd"},Pf={multipan:[Pr,{threshold:10,pointers:2,trackpad:!0}],pinch:[_n,{trackpad:!0},null,["multipan"]],pan:[Pr,{threshold:1},["pinch"],["multipan"]],dblclick:[li,{event:"dblclick",taps:2,enable:!1}],dblclickdrag:[gn,{event:"dblclickdrag",enable:!1},["dblclick"],null],click:[li,{event:"click"},["dblclickdrag"],["dblclick","dblclickdrag"]]};H();Ae();var ad={name:"layer",source:`struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,vs:`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,fs:`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,getUniforms:(e)=>({opacity:Math.pow(e.opacity,0.45454545454545453)}),uniformTypes:{opacity:"f32"}};var Ce={name:"color",dependencies:[],source:`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,getUniforms:(e)=>({})};var ca={name:"geometry",source:`const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,vs:`#define SMOOTH_EDGE_RADIUS 0.5

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,fs:`#define SMOOTH_EDGE_RADIUS 0.5

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`};Ae();ge();function DL(e,t){if(e===t)return!0;if(Array.isArray(e)){let r=e.length;if(!t||t.length!==r)return!1;for(let i=0;i<r;i++)if(e[i]!==t[i])return!1;return!0}return!1}function _t(e){let t={},r;return(i)=>{for(let n in i)if(!DL(i[n],t[n])){r=e(i),t=i;break}return r}}var sx=[0,0,0,0],NL=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],ax=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],FL=[0,0,0],cx=[0,0,0],zL={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function Vr(e){let t=zL[e];if(t===void 0)throw Error(`Invalid coordinateSystem: ${e}`);return t}var UL=_t($L);function cd(e,t,r=cx){if(r.length<3)r=[r[0],r[1],0];let i=r,n,o=!0;if(t==="lnglat-offsets"||t==="meter-offsets")n=r;else n=e.isGeospatial?[Math.fround(e.longitude),Math.fround(e.latitude),0]:null;switch(e.projectionMode){case ie.WEB_MERCATOR:if(t==="lnglat"||t==="cartesian")n=[0,0,0],o=!1;break;case ie.WEB_MERCATOR_AUTO_OFFSET:if(t==="lnglat")i=n;else if(t==="cartesian")i=[Math.fround(e.center[0]),Math.fround(e.center[1]),0],n=e.unprojectPosition(i),i[0]-=r[0],i[1]-=r[1],i[2]-=r[2];break;case ie.IDENTITY:i=e.position.map(Math.fround),i[2]=i[2]||0;break;case ie.GLOBE:o=!1,n=null;break;default:o=!1}return{geospatialOrigin:n,shaderCoordinateOrigin:i,offsetMode:o}}function GL(e,t,r){let{viewMatrixUncentered:i,projectionMatrix:n}=e,{viewMatrix:o,viewProjectionMatrix:s}=e,a=sx,c=sx,l=e.cameraPosition,{geospatialOrigin:f,shaderCoordinateOrigin:u,offsetMode:d}=cd(e,t,r);if(d)c=e.projectPosition(f||u),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,a=Ei([],c,s),o=i||o,s=tr([],n,o),s=tr([],s,NL);return{viewMatrix:o,viewProjectionMatrix:s,projectionCenter:a,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:u,geospatialOrigin:f}}function lx({viewport:e,devicePixelRatio:t=1,modelMatrix:r=null,coordinateSystem:i="default",coordinateOrigin:n=cx,autoWrapLongitude:o=!1}){if(i==="default")i=e.isGeospatial?"lnglat":"cartesian";let s=UL({viewport:e,devicePixelRatio:t,coordinateSystem:i,coordinateOrigin:n});return s.wrapLongitude=o,s.modelMatrix=r||ax,s}function $L({viewport:e,devicePixelRatio:t,coordinateSystem:r,coordinateOrigin:i}){let{projectionCenter:n,viewProjectionMatrix:o,originCommon:s,cameraPosCommon:a,shaderCoordinateOrigin:c,geospatialOrigin:l}=GL(e,r,i),f=e.getDistanceScales(),u=[e.width*t,e.height*t],d=Ei([],[0,0,-e.focalDistance,1],e.projectionMatrix)[3]||1,h={coordinateSystem:Vr(r),projectionMode:e.projectionMode,coordinateOrigin:c,commonOrigin:s.slice(0,3),center:n,pseudoMeters:Boolean(e._pseudoMeters),viewportSize:u,devicePixelRatio:t,focalDistance:d,commonUnitsPerMeter:f.unitsPerMeter,commonUnitsPerWorldUnit:f.unitsPerMeter,commonUnitsPerWorldUnit2:FL,scale:e.scale,wrapLongitude:!1,viewProjectionMatrix:o,modelMatrix:ax,cameraPosition:a};if(l){let p=e.getDistanceScales(l);switch(r){case"meter-offsets":h.commonUnitsPerWorldUnit=p.unitsPerMeter,h.commonUnitsPerWorldUnit2=p.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":if(!e._pseudoMeters)h.commonUnitsPerMeter=p.unitsPerMeter;h.commonUnitsPerWorldUnit=p.unitsPerDegree,h.commonUnitsPerWorldUnit2=p.unitsPerDegree2;break;case"cartesian":h.commonUnitsPerWorldUnit=[1,1,p.unitsPerMeter[2]],h.commonUnitsPerWorldUnit2=[0,0,p.unitsPerMeter2[2]];break;default:break}}if(e.projectionMode===ie.GLOBE&&r==="meter-offsets"){let m=i[0]*Math.PI/180,x=i[1]*Math.PI/180,y=Math.cos(x),_=((i[2]||0)/6370972+1)*256;h.commonOrigin=[Math.sin(m)*y*_,-Math.cos(m)*y*_,Math.sin(x)*_]}return h}var VL=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],WL=VL.map((e)=>`const COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")}: i32 = ${Vr(e)};`).join(""),jL=Object.keys(ie).map((e)=>`const PROJECTION_MODE_${e}: i32 = ${ie[e]};`).join(""),HL=Object.keys(ne).map((e)=>`const UNIT_${e.toUpperCase()}: i32 = ${ne[e]};`).join(""),YL=`${WL}
${jL}
${HL}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,fx=`${YL}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}
`;var qL=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],ZL=qL.map((e)=>`const int COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")} = ${Vr(e)};`).join(""),XL=Object.keys(ie).map((e)=>`const int PROJECTION_MODE_${e} = ${ie[e]};`).join(""),KL=Object.keys(ne).map((e)=>`const int UNIT_${e.toUpperCase()} = ${ne[e]};`).join(""),ux=`${ZL}
${XL}
${KL}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
`;var QL={};function JL(e=QL){if("viewport"in e)return lx(e);return{}}var Ft={name:"project",dependencies:[Gr,ca],source:fx,vs:ux,getUniforms:JL,uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}};var eA=`// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,tA=`vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`,Me={name:"project32",dependencies:[Ft],source:eA,vs:tA};ge();ge();function ld(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function ir(e,t){let r=Ei([],t,e);return c_(r,r,1/r[3]),r}function Qn(e,t,r){return e<t?t:e>r?r:e}function rA(e){return Math.log(e)*Math.LOG2E}var Jn=Math.log2||rA;ge();function tt(e,t){if(!e)throw Error(t||"@math.gl/web-mercator: assertion failed.")}var rt=Math.PI,dx=rt/4,Ye=rt/180,fd=180/rt,Oi=512,la=40030000,Bi=85.051129,hx=1.5;function ud(e){return Jn(e)}function qe(e){let[t,r]=e;tt(Number.isFinite(t)),tt(Number.isFinite(r)&&r>=-90&&r<=90,"invalid latitude");let i=t*Ye,n=r*Ye,o=Oi*(i+rt)/(2*rt),s=Oi*(rt+Math.log(Math.tan(dx+n*0.5)))/(2*rt);return[o,s]}function ze(e){let[t,r]=e,i=t/Oi*(2*rt)-rt,n=2*(Math.atan(Math.exp(r/Oi*(2*rt)-rt))-dx);return[i*fd,n*fd]}function dd(e){let{latitude:t}=e;tt(Number.isFinite(t));let r=Math.cos(t*Ye);return ud(la*r)-9}function eo(e){let t=Math.cos(e*Ye);return Oi/la/t}function ki(e){let{latitude:t,longitude:r,highPrecision:i=!1}=e;tt(Number.isFinite(t)&&Number.isFinite(r));let n=Oi,o=Math.cos(t*Ye),s=n/360,a=s/o,c=n/la/o,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[s,a,c],degreesPerUnit:[1/s,1/a,1/c]};if(i){let f=Ye*Math.tan(t*Ye)/o,u=s*f/2,d=n/la*f,h=d/a*c;l.unitsPerDegree2=[0,u,d],l.unitsPerMeter2=[h,0,h]}return l}function to(e,t){let[r,i,n]=e,[o,s,a]=t,{unitsPerMeter:c,unitsPerMeter2:l}=ki({longitude:r,latitude:i,highPrecision:!0}),f=qe(e);f[0]+=o*(c[0]+l[0]*s),f[1]+=s*(c[1]+l[1]*s);let u=ze(f),d=(n||0)+(a||0);return Number.isFinite(n)||Number.isFinite(a)?[u[0],u[1],d]:u}function fa(e){let{height:t,pitch:r,bearing:i,altitude:n,scale:o,center:s}=e,a=ld();kn(a,a,[0,0,-n]),lu(a,a,-r*Ye),fu(a,a,i*Ye);let c=o/t;if(zs(a,a,[c,c,c]),s)kn(a,a,F3([],s));return a}function hd(e){let{width:t,height:r,altitude:i,pitch:n=0,offset:o,center:s,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=e,{fovy:f=Wr(hx)}=e;if(i!==void 0)f=Wr(i);let u=f*Ye,d=n*Ye,h=ro(f),p=h;if(s)p+=s[2]*a/Math.cos(d)/r;let g=u*(0.5+(o?o[1]:0)/r),m=Math.sin(g)*p/Math.sin(Qn(Math.PI/2-d-g,0.01,Math.PI-0.01)),x=Math.sin(d)*m+p,y=p*10,_=Math.min(x*l,y);return{fov:u,aspect:t/r,focalDistance:h,near:c,far:_}}function Wr(e){return 2*Math.atan(0.5/e)*fd}function ro(e){return 0.5/Math.tan(0.5*e*Ye)}function nr(e,t){let[r,i,n=0]=e;return tt(Number.isFinite(r)&&Number.isFinite(i)&&Number.isFinite(n)),ir(t,[r,i,n,1])}function or(e,t,r=0){let[i,n,o]=e;if(tt(Number.isFinite(i)&&Number.isFinite(n),"invalid pixel coordinate"),Number.isFinite(o))return ir(t,[i,n,o,1]);let s=ir(t,[i,n,0,1]),a=ir(t,[i,n,1,1]),c=s[2],l=a[2],f=c===l?0:((r||0)-c)/(l-c);return Nm([],s,a,f)}function ua(e){let{width:t,height:r,bounds:i,minExtent:n=0,maxZoom:o=24,offset:s=[0,0]}=e,[[a,c],[l,f]]=i,u=iA(e.padding),d=qe([a,Qn(f,-Bi,Bi)]),h=qe([l,Qn(c,-Bi,Bi)]),p=[Math.max(Math.abs(h[0]-d[0]),n),Math.max(Math.abs(h[1]-d[1]),n)],g=[t-u.left-u.right-Math.abs(s[0])*2,r-u.top-u.bottom-Math.abs(s[1])*2];tt(g[0]>0&&g[1]>0);let m=g[0]/p[0],x=g[1]/p[1],y=(u.right-u.left)/2/m,_=(u.top-u.bottom)/2/x,v=[(h[0]+d[0])/2+y,(h[1]+d[1])/2+_],w=ze(v),P=Math.min(o,Jn(Math.abs(Math.min(m,x))));return tt(Number.isFinite(P)),{longitude:w[0],latitude:w[1],zoom:P}}function iA(e=0){if(typeof e==="number")return{top:e,bottom:e,left:e,right:e};return tt(Number.isFinite(e.top)&&Number.isFinite(e.bottom)&&Number.isFinite(e.left)&&Number.isFinite(e.right)),e}ge();var px=Math.PI/180;function da(e,t=0){let{width:r,height:i,unproject:n}=e,o={targetZ:t},s=n([0,i],o),a=n([r,i],o),c,l,f=e.fovy?0.5*e.fovy*px:Math.atan(0.5/e.altitude),u=(90-e.pitch)*px;if(f>u-0.01)c=gx(e,0,t),l=gx(e,r,t);else c=n([0,0],o),l=n([r,0],o);return[s,a,l,c]}function gx(e,t,r){let{pixelUnprojectionMatrix:i}=e,n=ir(i,[t,0,1,1]),o=ir(i,[t,e.height,1,1]),a=(r*e.distanceScales.unitsPerMeter[2]-n[2])/(o[2]-n[2]),c=Nm([],n,o,a),l=ze(c);return l.push(r),l}var _x=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,sA=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,aA=`
${_x}
${sA}
`,cA=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,lA=`
${_x}
${cA}
`,fA=_t(gA),uA=_t(mA),dA=[0,0,0,1],hA=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0];function pA(e,t){let[r,i,n]=e,o=or([r,i,n],t);if(Number.isFinite(n))return o;return[o[0],o[1],0]}function gA({viewport:e,center:t}){return new pe(e.viewProjectionMatrix).invert().transform(t)}function mA({viewport:e,shadowMatrices:t}){let r=[],i=e.pixelUnprojectionMatrix,n=e.isGeospatial?void 0:1,o=[[0,0,n],[e.width,0,n],[0,e.height,n],[e.width,e.height,n],[0,0,-1],[e.width,0,-1],[0,e.height,-1],[e.width,e.height,-1]].map((s)=>pA(s,i));for(let s of t){let a=s.clone().translate(new he(e.center).negate()),c=o.map((f)=>a.transform(f)),l=new pe().ortho({left:Math.min(...c.map((f)=>f[0])),right:Math.max(...c.map((f)=>f[0])),bottom:Math.min(...c.map((f)=>f[1])),top:Math.max(...c.map((f)=>f[1])),near:Math.min(...c.map((f)=>-f[2])),far:Math.max(...c.map((f)=>-f[2]))});r.push(l.multiplyRight(s))}return r}function _A(e){let{shadowEnabled:t=!0,project:r}=e;if(!t||!r||!e.shadowMatrices||!e.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};let i=Ft.getUniforms(r),n=fA({viewport:r.viewport,center:i.center}),o=[],s=uA({shadowMatrices:e.shadowMatrices,viewport:r.viewport}).slice();for(let c=0;c<e.shadowMatrices.length;c++){let l=s[c],f=l.clone().translate(new he(r.viewport.center).negate());if(i.coordinateSystem===Vr("lnglat")&&i.projectionMode===ie.WEB_MERCATOR)s[c]=f,o[c]=n;else s[c]=l.clone().multiplyRight(hA),o[c]=f.transform(n)}let a={drawShadowMap:Boolean(e.drawToShadowMap),useShadowMap:e.shadowMaps?e.shadowMaps.length>0:!1,color:e.shadowColor||dA,lightId:e.shadowLightId||0,lightCount:e.shadowMatrices.length,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};for(let c=0;c<s.length;c++)a[`viewProjectionMatrix${c}`]=s[c],a[`projectCenter${c}`]=o[c];for(let c=0;c<2;c++)a[`shadow_uShadowMap${c}`]=e.shadowMaps&&e.shadowMaps[c]||e.dummyShadowMap;return a}var ha={name:"shadow",dependencies:[Ft],vs:aA,fs:lA,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:_A,uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}};Ae();var pa=10,io=16777215;function xx(e,t){if(e.length===pa)I.warn(`pickMultipleObjects can only exclude ${pa} previously picked objects for layers without picking buffers`)();else e.push(t)}var yA=`  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function yx(e){return e.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
${yA}} picking;`)}function pd(e,t){return[e[t]||0,e[t+1]||0,e[t+2]||0,e[t+3]||0]}var xA=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${io}.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < ${pa}; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,bA=`struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= ${io}u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < ${pa}; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,Ie={...rr,vs:`${yx(rr.vs)}
${xA}`,fs:yx(rr.fs),source:bA,uniformTypes:{...rr.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...rr.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(e,t){let r=rr.getUniforms(e,t),i=e.disabledPickingIndices||[];return r.disabledPickingIndexCount=i.length,r.disabledPickingIndices0=pd(i,0),r.disabledPickingIndices1=pd(i,4),r.disabledPickingIndices2=pd(i,8),r},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}};var wA=[ca],EA=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],PA=[];function bx(e){let t=fe.getDefaultShaderAssembler(e);for(let i of wA)t.addDefaultModule(i);t._hookFunctions.length=0;let r=e==="glsl"?EA:PA;for(let i of r)t.addShaderHook(i);return t}var sr={NO_STATE:"Awaiting state",MATCHED:"Matched. State transferred from previous layer",INITIALIZED:"Initialized",AWAITING_GC:"Discarded. Awaiting garbage collection",AWAITING_FINALIZATION:"No longer matched. Awaiting garbage collection",FINALIZED:"Finalized! Awaiting garbage collection"},jr=Symbol.for("component"),Ue=Symbol.for("propTypes"),ga=Symbol.for("deprecatedProps"),zt=Symbol.for("asyncPropDefaults"),yt=Symbol.for("asyncPropOriginal"),it=Symbol.for("asyncPropResolved");var ar={attributeUpdateStart:-1,attributeManagerUpdateStart:-1,attributeUpdateMessages:[]};var vx=(e)=>({"layer.changeFlag":(t,r,i)=>{e.log(3,`${t.id} ${r}: `,i[r])()},"layer.initialize":(t)=>{e.log(1,`Initializing ${t}`)()},"layer.update":(t,r)=>{if(r){let i=t.getChangeFlags();e.log(2,`Updating ${t} because: ${Object.keys(i).filter((n)=>i[n]).join(", ")}`)()}else e.log(4,`${t} does not need update`)()},"layer.matched":(t,r)=>{if(r)e.log(4,`Matched ${t}, state transfered`)()},"layer.finalize":(t)=>{e.log(1,`Finalizing ${t}`)()},"compositeLayer.renderLayers":(t,r,i)=>{if(r)e.log(2,`Composite layer rendered new subLayers ${t}`,i)();else e.log(4,`Composite layer reused subLayers ${t}`,i)()},"layerManager.setLayers":(t,r,i)=>{if(r)e.log(2,`Updating ${i.length} deck layers`)()},"layerManager.activateViewport":(t,r)=>{e.log(3,"Viewport changed",r)()},"attributeManager.invalidate":(t,r,i)=>{e.log(1,i?`invalidated attributes ${i} (${r}) for ${t.id}`:`invalidated all attributes for ${t.id}`)()},"attributeManager.updateStart":(t)=>{ar.attributeUpdateMessages.length=0,ar.attributeManagerUpdateStart=Date.now()},"attributeManager.updateEnd":(t,r)=>{let i=Math.round(Date.now()-ar.attributeManagerUpdateStart);e.groupCollapsed(2,`Updated attributes for ${r} instances in ${t.id} in ${i}ms`)();for(let n of ar.attributeUpdateMessages)e.log(3,n)();e.groupEnd(2)()},"attribute.updateStart":(t)=>{ar.attributeUpdateStart=Date.now()},"attribute.allocate":(t,r)=>{let i=`${t.id} allocated ${r}`;ar.attributeUpdateMessages.push(i)},"attribute.updateEnd":(t,r)=>{let i=Math.round(Date.now()-ar.attributeUpdateStart),n=`${t.id} updated ${r} in ${i}ms`;ar.attributeUpdateMessages.push(n)},"deckRenderer.renderLayers":(t,r,i)=>{let{pass:n,redrawReason:o}=i;for(let s of r){let{totalCount:a,visibleCount:c,compositeCount:l,pickableCount:f}=s,d=a-l-c;e.log(2,`RENDER #${t.renderCount}   ${c} (of ${a} layers) to ${n} because ${o}   (${d} hidden, ${l} composite ${f} pickable)`)()}}});var ma={};ma=vx(I);function wx(e){ma=e}function Q(e,t,r,i){if(I.level>0&&ma[e])ma[e].call(null,t,r,i)}function Di(e,t=()=>!0){if(!Array.isArray(e))return t(e)?[e]:[];return Ex(e,t,[])}function Ex(e,t,r){let i=-1;while(++i<e.length){let n=e[i];if(Array.isArray(n))Ex(n,t,r);else if(t(n))r.push(n)}return r}function Px({target:e,source:t,start:r=0,count:i=1}){let n=t.length,o=i*n,s=0;for(let a=r;s<n;s++)e[a++]=t[s];while(s<o)if(s<o-s)e.copyWithin(r+s,r,r+s),s*=2;else e.copyWithin(r+s,r,r+o-s),s=o;return e}xn();function _a(e,t){if(!e)throw Error(t||"loader assertion failed.")}var xt={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},SA=xt.self||xt.window||xt.global||{},TA=xt.window||xt.self||xt.global||{},LA=xt.global||xt.self||xt.window||{},AA=xt.document||{};var no=Boolean(typeof process!=="object"||String(process)!=="[object process]"||!0);var Sx=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version),CA=Sx&&parseFloat(Sx[1])||0;un();var gd="4.4.5",MA=gd[0]>="0"&&gd[0]<="9"?`v${gd}`:"";function IA(){let e=new Le({id:"loaders.gl"});return globalThis.loaders||={},globalThis.loaders.log=e,globalThis.loaders.version=MA,globalThis.probe||={},globalThis.probe.loaders=e,e}var md=IA();var RA=(e)=>typeof e==="boolean",bt=(e)=>typeof e==="function",vt=(e)=>e!==null&&typeof e==="object",ya=(e)=>vt(e)&&e.constructor==={}.constructor;var _d=(e)=>typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer,Ni=(e)=>vt(e)&&typeof e.byteLength==="number"&&typeof e.slice==="function";var yd=(e)=>Boolean(e)&&bt(e[Symbol.iterator]),xd=(e)=>Boolean(e)&&bt(e[Symbol.asyncIterator]);var Ge=(e)=>typeof Response<"u"&&e instanceof Response||vt(e)&&bt(e.arrayBuffer)&&bt(e.text)&&bt(e.json);var $e=(e)=>typeof Blob<"u"&&e instanceof Blob;var Tx=(e)=>typeof ReadableStream<"u"&&e instanceof ReadableStream||vt(e)&&bt(e.tee)&&bt(e.cancel)&&bt(e.getReader);var Lx=(e)=>vt(e)&&bt(e.read)&&bt(e.pipe)&&RA(e.readable),oo=(e)=>Tx(e)||Lx(e);function bd(e,t){return Ax(e||{},t)}function Ax(e,t,r=0){if(r>3)return t;let i={...e};for(let[n,o]of Object.entries(t))if(o&&typeof o==="object"&&!Array.isArray(o))i[n]=Ax(i[n]||{},t[n],r+1);else i[n]=t[n];return i}var Cx="latest";function OA(){if(!globalThis._loadersgl_?.version)globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.4.5";return globalThis._loadersgl_.version}var Mx=OA();function Ee(e,t){if(!e)throw Error(t||"loaders.gl assertion failed.")}var wt={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},kH=wt.self||wt.window||wt.global||{},DH=wt.window||wt.self||wt.global||{},NH=wt.global||wt.self||wt.window||{},FH=wt.document||{};var Ze=typeof process!=="object"||String(process)!=="[object process]"||!0;var Rx=typeof window<"u"&&typeof window.orientation<"u",Ix=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version),zH=Ix&&parseFloat(Ix[1])||0;class xa{name;workerThread;isRunning=!0;result;_resolve=()=>{};_reject=()=>{};constructor(e,t){this.name=e,this.workerThread=t,this.result=new Promise((r,i)=>{this._resolve=r,this._reject=i})}postMessage(e,t){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:t})}done(e){Ee(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){Ee(this.isRunning),this.isRunning=!1,this._reject(e)}}class so{terminate(){}}var vd=new Map;function Ox(e){Ee(e.source&&!e.url||!e.source&&e.url);let t=vd.get(e.source||e.url);if(!t){if(e.url)t=BA(e.url),vd.set(e.url,t);if(e.source)t=Bx(e.source),vd.set(e.source,t)}return Ee(t),t}function BA(e){if(!e.startsWith("http"))return e;let t=kA(e);return Bx(t)}function Bx(e){let t=new Blob([e],{type:"application/javascript"});return URL.createObjectURL(t)}function kA(e){return`try {
  importScripts('${e}');
} catch (error) {
  console.error(error);
  throw error;
}`}function wd(e,t=!0,r){let i=r||new Set;if(!e);else if(kx(e))i.add(e);else if(kx(e.buffer))i.add(e.buffer);else if(ArrayBuffer.isView(e));else if(t&&typeof e==="object")for(let n in e)wd(e[n],t,i);return r===void 0?Array.from(i):[]}function kx(e){if(!e)return!1;if(e instanceof ArrayBuffer)return!0;if(typeof MessagePort<"u"&&e instanceof MessagePort)return!0;if(typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return!0;if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)return!0;return!1}var Ed=()=>{};class Hr{name;source;url;terminated=!1;worker;onMessage;onError;_loadableURL="";static isSupported(){return typeof Worker<"u"&&Ze||typeof so<"u"&&!Ze}constructor(e){let{name:t,source:r,url:i}=e;Ee(r||i),this.name=t,this.source=r,this.url=i,this.onMessage=Ed,this.onError=(n)=>console.log(n),this.worker=Ze?this._createBrowserWorker():this._createNodeWorker()}destroy(){this.onMessage=Ed,this.onError=Ed,this.worker.terminate(),this.terminated=!0}get isRunning(){return Boolean(this.onMessage)}postMessage(e,t){t=t||wd(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t="Failed to load ";if(t+=`worker ${this.name} from ${this.url}. `,e.message)t+=`${e.message} in `;if(e.lineno)t+=`:${e.lineno}:${e.colno}`;return Error(t)}_createBrowserWorker(){this._loadableURL=Ox({source:this.source,url:this.url});let e=new Worker(this._loadableURL,{name:this.name});return e.onmessage=(t)=>{if(!t.data)this.onError(Error("No data received"));else this.onMessage(t.data)},e.onerror=(t)=>{this.onError(this._getErrorFromErrorEvent(t)),this.terminated=!0},e.onmessageerror=(t)=>console.error(t),e}_createNodeWorker(){let e;if(this.url){let r=this.url.includes(":/")||this.url.startsWith("/")?this.url:`./${this.url}`,i=this.url.endsWith(".ts")||this.url.endsWith(".mjs")?"module":"commonjs";e=new so(r,{eval:!1,type:i})}else if(this.source)e=new so(this.source,{eval:!0});else throw Error("no worker");return e.on("message",(t)=>{this.onMessage(t)}),e.on("error",(t)=>{this.onError(t)}),e.on("exit",(t)=>{}),e}}class ba{name="unnamed";source;url;maxConcurrency=1;maxMobileConcurrency=1;onDebug=()=>{};reuseWorkers=!0;props={};jobQueue=[];idleQueue=[];count=0;isDestroyed=!1;static isSupported(){return Hr.isSupported()}constructor(e){this.source=e.source,this.url=e.url,this.setProps(e)}destroy(){this.idleQueue.forEach((e)=>e.destroy()),this.isDestroyed=!0}setProps(e){if(this.props={...this.props,...e},e.name!==void 0)this.name=e.name;if(e.maxConcurrency!==void 0)this.maxConcurrency=e.maxConcurrency;if(e.maxMobileConcurrency!==void 0)this.maxMobileConcurrency=e.maxMobileConcurrency;if(e.reuseWorkers!==void 0)this.reuseWorkers=e.reuseWorkers;if(e.onDebug!==void 0)this.onDebug=e.onDebug}async startJob(e,t=(i,n,o)=>i.done(o),r=(i,n)=>i.error(n)){let i=new Promise((n)=>(this.jobQueue.push({name:e,onMessage:t,onError:r,onStart:n}),this));return this._startQueuedJob(),await i}async _startQueuedJob(){if(!this.jobQueue.length)return;let e=this._getAvailableWorker();if(!e)return;let t=this.jobQueue.shift();if(t){this.onDebug({message:"Starting job",name:t.name,workerThread:e,backlog:this.jobQueue.length});let r=new xa(t.name,e);e.onMessage=(i)=>t.onMessage(r,i.type,i.payload),e.onError=(i)=>t.onError(r,i),t.onStart(r);try{await r.result}catch(i){console.error(`Worker exception: ${i}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){if(!Ze||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency())e.destroy(),this.count--;else this.idleQueue.push(e);if(!this.isDestroyed)this._startQueuedJob()}_getAvailableWorker(){if(this.idleQueue.length>0)return this.idleQueue.shift()||null;if(this.count<this._getMaxConcurrency()){this.count++;let e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;return new Hr({name:e,source:this.source,url:this.url})}return null}_getMaxConcurrency(){return Rx?this.maxMobileConcurrency:this.maxConcurrency}}var DA={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}};class nt{props;workerPools=new Map;static _workerFarm;static isSupported(){return Hr.isSupported()}static getWorkerFarm(e={}){return nt._workerFarm=nt._workerFarm||new nt({}),nt._workerFarm.setProps(e),nt._workerFarm}constructor(e){this.props={...DA},this.setProps(e),this.workerPools=new Map}destroy(){for(let e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){this.props={...this.props,...e};for(let t of this.workerPools.values())t.setProps(this._getWorkerPoolProps())}getWorkerPool(e){let{name:t,source:r,url:i}=e,n=this.workerPools.get(t);if(!n)n=new ba({name:t,source:r,url:i}),n.setProps(this._getWorkerPoolProps()),this.workerPools.set(t,n);return n}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}}function Pd(e,t={}){let r=t[e.id]||{},i=Ze?`${e.id}-worker.js`:`${e.id}-worker-node.js`,n=r.workerUrl;if(!n&&e.id==="compression")n=t.workerUrl;if((t._workerType||t?.core?._workerType)==="test")if(Ze)n=`modules/${e.module}/dist/${i}`;else n=`modules/${e.module}/src/workers/${e.id}-worker-node.ts`;if(!n){let s=e.version;if(s==="latest")s=Cx;let a=s?`@${s}`:"";n=`https://unpkg.com/@loaders.gl/${e.module}${a}/dist/${i}`}return Ee(n),n}function Sd(e,t=Mx){Ee(e,"no worker provided");let r=e.version;if(!t||!r)return!1;return!0}function Td(e,t){if(!nt.isSupported())return!1;let r=t?._nodeWorkers??t?.core?._nodeWorkers;if(!Ze&&!r)return!1;let i=t?.worker??t?.core?.worker;return Boolean(e.worker&&i)}async function Ld(e,t,r,i,n){let o=e.id,s=Pd(e,r),c=nt.getWorkerFarm(r?.core).getWorkerPool({name:o,url:s});r=JSON.parse(JSON.stringify(r)),i=JSON.parse(JSON.stringify(i||{}));let l=await c.startJob("process-on-worker",NA.bind(null,n));return l.postMessage("process",{input:t,options:r,context:i}),await(await l.result).result}async function NA(e,t,r,i){switch(r){case"done":t.done(i);break;case"error":t.error(Error(i.error));break;case"process":let{id:n,input:o,options:s}=i;try{let a=await e(o,s);t.postMessage("done",{id:n,result:a})}catch(a){let c=a instanceof Error?a.message:"unknown error";t.postMessage("error",{id:n,error:c})}break;default:console.warn(`parse-with-worker unknown message ${r}`)}}function Ad(e,t,r){if(r=r||e.byteLength,e.byteLength<r||t.byteLength<r)return!1;let i=new Uint8Array(e),n=new Uint8Array(t);for(let o=0;o<i.length;++o)if(i[o]!==n[o])return!1;return!0}function Cd(...e){return Dx(e)}function Dx(e){let t=e.map((o)=>o instanceof ArrayBuffer?new Uint8Array(o):o),r=t.reduce((o,s)=>o+s.byteLength,0),i=new Uint8Array(r),n=0;for(let o of t)i.set(o,n),n+=o.byteLength;return i.buffer}async function Md(e){let t=[];for await(let r of e)t.push(FA(r));return Cd(...t)}function FA(e){if(e instanceof ArrayBuffer)return e;if(ArrayBuffer.isView(e)){let{buffer:t,byteOffset:r,byteLength:i}=e;return Nx(t,r,i)}return Nx(e)}function Nx(e,t=0,r=e.byteLength-t){let i=new Uint8Array(e,t,r),n=new Uint8Array(i.length);return n.set(i),n.buffer}var zA="",Fx={};function Id(e){for(let t in Fx)if(e.startsWith(t)){let r=Fx[t];e=e.replace(t,r)}if(!e.startsWith("http://")&&!e.startsWith("https://"))e=`${zA}${e}`;return e}function zx(e){return e}function wa(e){return e&&typeof e==="object"&&e.isBuffer}function Fi(e){if(wa(e))return zx(e);if(e instanceof ArrayBuffer)return e;if(_d(e))return va(e);if(ArrayBuffer.isView(e)){let t=e.buffer;if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return t;return t.slice(e.byteOffset,e.byteOffset+e.byteLength)}if(typeof e==="string"){let t=e;return new TextEncoder().encode(t).buffer}if(e&&typeof e==="object"&&e._toArrayBuffer)return e._toArrayBuffer();throw Error("toArrayBuffer")}function ao(e){if(e instanceof ArrayBuffer)return e;if(_d(e))return va(e);let{buffer:t,byteOffset:r,byteLength:i}=e;if(t instanceof ArrayBuffer&&r===0&&i===t.byteLength)return t;return va(t,r,i)}function va(e,t=0,r=e.byteLength-t){let i=new Uint8Array(e,t,r),n=new Uint8Array(i.length);return n.set(i),n.buffer}function Rd(e){if(ArrayBuffer.isView(e))return e;return new Uint8Array(e)}function Ux(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(t+1):e}function Gx(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(0,t):""}function co(e){if(!e)return!1;if(Array.isArray(e))e=e[0];return Array.isArray(e?.extensions)}function lo(e){_a(e,"null loader"),_a(co(e),"invalid loader");let t;if(Array.isArray(e))t=e[1],e=e[0],e={...e,options:{...e.options,...t}};if(e?.parseTextSync||e?.parseText)e.text=!0;if(!e.text)e.binary=!0;return e}un();var fo=new Le({id:"loaders.gl"});class Od{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}class Bd{console;constructor(){this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}}var Pa={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new Bd,useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:no,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},$x={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"};var Vx=/\?.*/;function Wx(e){let t=e.match(Vx);return t&&t[0]}function cr(e){return e.replace(Vx,"")}function jx(e){if(e.length<50)return e;let t=e.slice(e.length-15);return`${e.substr(0,32)}...${t}`}var kd=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function Dd(){globalThis.loaders=globalThis.loaders||{};let{loaders:e}=globalThis;if(!e._state)e._state={};return e._state}function Nd(){let e=Dd();return e.globalOptions=e.globalOptions||{...Pa,core:{...Pa.core}},Ut(e.globalOptions)}function qx(e,t,r,i){return r=r||[],r=Array.isArray(r)?r:[r],VA(e,r),Ut(jA(t,e,i))}function Ut(e){let t=YA(e);Zx(t);for(let r of kd)if(t.core&&t.core[r]!==void 0)delete t[r];if(t.core&&t.core._workerType!==void 0)delete t._worker;return t}function VA(e,t){Hx(e,null,Pa,$x,t);for(let r of t){let i=e&&e[r.id]||{},n=r.options&&r.options[r.id]||{},o=r.deprecatedOptions&&r.deprecatedOptions[r.id]||{};Hx(i,r.id,n,o,t)}}function Hx(e,t,r,i,n){let o=t||"Top level",s=t?`${t}.`:"";for(let a in e){let c=!t&&vt(e[a]),l=a==="baseUri"&&!t,f=a==="workerUrl"&&t;if(!(a in r)&&!l&&!f){if(a in i){if(fo.level>0)fo.warn(`${o} loader option '${s}${a}' no longer supported, use '${i[a]}'`)()}else if(!c){if(fo.level>0){let u=WA(a,n);fo.warn(`${o} loader option '${s}${a}' not recognized. ${u}`)()}}}}}function WA(e,t){let r=e.toLowerCase(),i="";for(let n of t)for(let o in n.options){if(e===o)return`Did you mean '${n.id}.${o}'?`;let s=o.toLowerCase();if(r.startsWith(s)||s.startsWith(r))i=i||`Did you mean '${n.id}.${o}'?`}return i}function jA(e,t,r){let i=e.options||{},n={...i};if(i.core)n.core={...i.core};if(Zx(n),n.core?.log===null)n.core={...n.core,log:new Od};Yx(n,Ut(Nd()));let o=Ut(t);return Yx(n,o),HA(n,r),qA(n),n}function Yx(e,t){for(let r in t)if(r in t){let i=t[r];if(ya(i)&&ya(e[r]))e[r]={...e[r],...t[r]};else e[r]=t[r]}}function HA(e,t){if(!t)return;if(e.core?.baseUrl===void 0)e.core||={},e.core.baseUrl=Gx(cr(t))}function YA(e){let t={...e};if(e.core)t.core={...e.core};return t}function Zx(e){if(e.baseUri!==void 0){if(e.core||={},e.core.baseUrl===void 0)e.core.baseUrl=e.baseUri}for(let r of kd)if(e[r]!==void 0){let n=e.core=e.core||{};if(n[r]===void 0)n[r]=e[r]}let t=e._worker;if(t!==void 0){if(e.core||={},e.core._workerType===void 0)e.core._workerType=t}}function qA(e){let t=e.core;if(!t)return;for(let r of kd)if(t[r]!==void 0)e[r]=t[r]}var Xx=()=>{let e=Dd();return e.loaderRegistry=e.loaderRegistry||[],e.loaderRegistry};function Fd(e){let t=Xx();e=Array.isArray(e)?e:[e];for(let r of e){let i=lo(r);if(!t.find((n)=>i===n))t.unshift(i)}}function Kx(){return Xx()}class zd extends Error{constructor(e,t){super(e);this.reason=t.reason,this.url=t.url,this.response=t.response}reason;url;response}var ZA=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,XA=/^([-\w.]+\/[-\w.+]+)/;function Ud(e,t){if(e.toLowerCase()===t.toLowerCase())return!0;return!1}function Qx(e){let t=XA.exec(e);if(t)return t[1];return e}function Gd(e){let t=ZA.exec(e);if(t)return t[1];return""}function Yr(e){if(Ge(e))return e.url;if($e(e))return("name"in e?e.name:"")||"";if(typeof e==="string")return e;return""}function zi(e){if(Ge(e)){let t=e.headers.get("content-type")||"",r=cr(e.url);return Qx(t)||Gd(r)}if($e(e))return e.type||"";if(typeof e==="string")return Gd(e);return""}function Jx(e){if(Ge(e))return e.headers["content-length"]||-1;if($e(e))return e.size;if(typeof e==="string")return e.length;if(e instanceof ArrayBuffer)return e.byteLength;if(ArrayBuffer.isView(e))return e.byteLength;return-1}async function Sa(e){if(Ge(e))return e;let t={},r=Jx(e);if(r>=0)t["content-length"]=String(r);let i=Yr(e),n=zi(e);if(n)t["content-type"]=n;let o=await QA(e);if(o)t["x-first-bytes"]=o;if(typeof e==="string")e=new TextEncoder().encode(e);let s=new Response(e,{headers:t});return Object.defineProperty(s,"url",{value:i}),s}async function eb(e){if(!e.ok)throw await KA(e)}async function KA(e){let t=jx(e.url),r=`Failed to fetch resource (${e.status}) ${e.statusText}: ${t}`;r=r.length>100?`${r.slice(0,100)}...`:r;let i={reason:e.statusText,url:e.url,response:e};try{let n=e.headers.get("Content-Type");i.reason=!e.bodyUsed&&n?.includes("application/json")?await e.json():await e.text()}catch(n){}return new zd(r,i)}async function QA(e){if(typeof e==="string")return`data:,${e.slice(0,5)}`;if(e instanceof Blob){let r=e.slice(0,5);return await new Promise((i)=>{let n=new FileReader;n.onload=(o)=>i(o?.target?.result),n.readAsDataURL(r)})}if(e instanceof ArrayBuffer){let r=e.slice(0,5);return`data:base64,${JA(r)}`}return null}function JA(e){let t="",r=new Uint8Array(e);for(let i=0;i<r.byteLength;i++)t+=String.fromCharCode(r[i]);return btoa(t)}function eC(e){return!tC(e)&&!rC(e)}function tC(e){return e.startsWith("http:")||e.startsWith("https:")}function rC(e){return e.startsWith("data:")}async function $d(e,t){if(typeof e==="string"){let r=Id(e);if(eC(r)){if(globalThis.loaders?.fetchNode)return globalThis.loaders?.fetchNode(r,t)}return await fetch(r,t)}return await Sa(e)}function Ta(e,t){let r=Nd(),i=e||r,n=i.fetch??i.core?.fetch;if(typeof n==="function")return n;if(vt(n))return(o)=>$d(o,n);if(t?.fetch)return t?.fetch;return $d}var iC=262144;function*tb(e,t){let r=t?.chunkSize||iC,i=0,n=new TextEncoder;while(i<e.length){let o=Math.min(e.length-i,r),s=e.slice(i,i+o);i+=o,yield ao(n.encode(s))}}function*rb(e,t={}){let{chunkSize:r=262144}=t,i=0;while(i<e.byteLength){let n=Math.min(e.byteLength-i,r),o=new ArrayBuffer(n),s=new Uint8Array(e,i,n);new Uint8Array(o).set(s),i+=n,yield o}}async function*ib(e,t){let r=t?.chunkSize||1048576,i=0;while(i<e.size){let n=i+r,o=await e.slice(i,n).arrayBuffer();i=n,yield o}}function Vd(e,t){return no?nC(e,t):oC(e,t)}async function*nC(e,t){let r=e.getReader(),i;try{while(!0){let n=i||r.read();if(t?._streamReadAhead)i=r.read();let{done:o,value:s}=await n;if(o)return;yield Fi(s)}}catch(n){r.releaseLock()}}async function*oC(e,t){for await(let r of e)yield Fi(r)}function nb(e,t){if(typeof e==="string")return tb(e,t);if(e instanceof ArrayBuffer)return rb(e,t);if($e(e))return ib(e,t);if(oo(e))return Vd(e,t);if(Ge(e)){let r=e.body;if(!r)throw Error("Readable stream not available on Response");return Vd(r,t)}throw Error("makeIterator")}var ob="Cannot convert supplied data type";function sC(e,t,r){if(t.text&&typeof e==="string")return e;if(wa(e))e=e.buffer;if(Ni(e)){let i=Rd(e);if(t.text&&!t.binary)return new TextDecoder("utf8").decode(i);return Fi(i)}throw Error(ob)}async function sb(e,t,r){if(typeof e==="string"||Ni(e))return sC(e,t,r);if($e(e))e=await Sa(e);if(Ge(e))return await eb(e),t.binary?await e.arrayBuffer():await e.text();if(oo(e))e=nb(e,r);if(yd(e)||xd(e))return Md(e);throw Error(ob)}function ab(e,t,r){if(r)return r;let i={fetch:Ta(t,e),...e};if(i.url){let n=cr(i.url);i.baseUrl=n,i.queryString=Wx(i.url),i.filename=Ux(n),i.baseUrl=Gx(n)}if(!Array.isArray(i.loaders))i.loaders=null;return i}function cb(e,t){if(e&&!Array.isArray(e))return e;let r;if(e)r=Array.isArray(e)?e:[e];if(t&&t.loaders){let i=Array.isArray(t.loaders)?t.loaders:[t.loaders];r=r?[...r,...i]:i}return r&&r.length?r:void 0}var aC=/\.([^.]+)$/;async function ub(e,t=[],r,i){if(!db(e))return null;let n=Ut(r||{});if(n.core||={},e instanceof Response&&lb(e)){let s=await e.clone().text(),a=La(s,t,{...n,core:{...n.core,nothrow:!0}},i);if(a)return a}let o=La(e,t,{...n,core:{...n.core,nothrow:!0}},i);if(o)return o;if($e(e))e=await e.slice(0,10).arrayBuffer(),o=La(e,t,n,i);if(!o&&e instanceof Response&&lb(e)){let s=await e.clone().text();o=La(s,t,n,i)}if(!o&&!n.core.nothrow)throw Error(hb(e));return o}function lb(e){let t=zi(e);return Boolean(t&&(t.startsWith("text/")||t==="application/json"||t.endsWith("+json")))}function La(e,t=[],r,i){if(!db(e))return null;let n=Ut(r||{});if(n.core||={},t&&!Array.isArray(t))return lo(t);let o=[];if(t)o=o.concat(t);if(!n.core.ignoreRegisteredLoaders)o.push(...Kx());lC(o);let s=cC(e,o,n,i);if(!s&&!n.core.nothrow)throw Error(hb(e));return s}function cC(e,t,r,i){let n=Yr(e),o=zi(e),s=cr(n)||i?.url,a=null,c="";if(r?.core?.mimeType)a=Wd(t,r?.core?.mimeType),c=`match forced by supplied MIME type ${r?.core?.mimeType}`;if(a=a||fC(t,s),c=c||(a?`matched url ${s}`:""),a=a||Wd(t,o),c=c||(a?`matched MIME type ${o}`:""),a=a||dC(t,e),c=c||(a?`matched initial data ${pb(e)}`:""),r?.core?.fallbackMimeType)a=a||Wd(t,r?.core?.fallbackMimeType),c=c||(a?`matched fallback MIME type ${o}`:"");if(c)md.log(1,`selectLoader selected ${a?.name}: ${c}.`);return a}function db(e){if(e instanceof Response){if(e.status===204)return!1}return!0}function hb(e){let t=Yr(e),r=zi(e),i="No valid loader found (";i+=t?`${Ux(t)}, `:"no url provided, ",i+=`MIME type: ${r?`"${r}"`:"not provided"}, `;let n=e?pb(e):"";return i+=n?` first bytes: "${n}"`:"first bytes: not available",i+=")",i}function lC(e){for(let t of e)lo(t)}function fC(e,t){let r=t&&aC.exec(t),i=r&&r[1];return i?uC(e,i):null}function uC(e,t){t=t.toLowerCase();for(let r of e)for(let i of r.extensions)if(i.toLowerCase()===t)return r;return null}function Wd(e,t){for(let r of e){if(r.mimeTypes?.some((i)=>Ud(t,i)))return r;if(Ud(t,`application/x.${r.id}`))return r}return null}function dC(e,t){if(!t)return null;for(let r of e)if(typeof t==="string"){if(hC(t,r))return r}else if(ArrayBuffer.isView(t)){if(fb(t.buffer,t.byteOffset,r))return r}else if(t instanceof ArrayBuffer){if(fb(t,0,r))return r}return null}function hC(e,t){if(t.testText)return t.testText(e);return(Array.isArray(t.tests)?t.tests:[t.tests]).some((i)=>e.startsWith(i))}function fb(e,t,r){return(Array.isArray(r.tests)?r.tests:[r.tests]).some((n)=>pC(e,t,r,n))}function pC(e,t,r,i){if(Ni(i))return Ad(i,e,i.byteLength);switch(typeof i){case"function":return i(ao(e));case"string":let n=jd(e,t,i.length);return i===n;default:return!1}}function pb(e,t=5){if(typeof e==="string")return e.slice(0,t);else if(ArrayBuffer.isView(e))return jd(e.buffer,e.byteOffset,t);else if(e instanceof ArrayBuffer)return jd(e,0,t);return""}function jd(e,t,r){if(e.byteLength<t+r)return"";let i=new DataView(e),n="";for(let o=0;o<r;o++)n+=String.fromCharCode(i.getUint8(t+o));return n}async function uo(e,t,r,i){if(t&&!Array.isArray(t)&&!co(t))i=void 0,r=t,t=void 0;e=await e,r=r||{};let n=Yr(e),s=cb(t,i),a=await ub(e,s,r);if(!a)return null;let c=qx(r,a,s,n);return i=ab({url:n,_parse:uo,loaders:s},c,i||null),await gC(a,e,c,i)}async function gC(e,t,r,i){if(Sd(e),r=bd(e.options,r),Ge(t)){let{ok:o,redirected:s,status:a,statusText:c,type:l,url:f}=t,u=Object.fromEntries(t.headers.entries());i.response={headers:u,ok:o,redirected:s,status:a,statusText:c,type:l,url:f}}t=await sb(t,e,r);let n=e;if(n.parseTextSync&&typeof t==="string")return n.parseTextSync(t,r,i);if(Td(e,r))return await Ld(e,t,r,i,uo);if(n.parseText&&typeof t==="string")return await n.parseText(t,r,i);if(n.parse)return await n.parse(t,r,i);throw Ee(!n.parseSync),Error(`${e.id} loader - no parser found and worker is disabled`)}async function lr(e,t,r,i){let n,o;if(!Array.isArray(t)&&!co(t))n=[],o=t,i=void 0;else n=t,o=r;let s=Ta(o),a=e;if(typeof e==="string")a=await s(e);if($e(e))a=await s(e);if(typeof e==="string"){if(!Ut(o||{}).core?.baseUrl)o={...o,core:{...o?.core,baseUrl:e}}}return Array.isArray(n)?await uo(a,n,o):await uo(a,n,o)}class Aa{constructor(e,t,r){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=r,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;let r=++this._loadCount,i=e;if(typeof e==="string")i=lr(e);if(i instanceof Promise)this.isLoaded=!1,this._loader=i.then((n)=>{if(this._loadCount===r)this.isLoaded=!0,this._error=void 0,this._content=n}).catch((n)=>{if(this._loadCount===r)this.isLoaded=!0,this._error=n||!0});else this.isLoaded=!0,this._error=void 0,this._content=e;for(let n of this._subscribers)n.onChange(this.getData())}}class Ca{constructor(e){this.protocol=e.protocol||"resource://",this._context={device:e.device,gl:e.device?.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){if(e.startsWith(this.protocol))return!0;return e in this._resources}add({resourceId:e,data:t,forceUpdate:r=!1,persistent:i=!0}){let n=this._resources[e];if(n)n.setData(t,r);else n=new Aa(e,t,this._context),this._resources[e]=n;n.persistent=i}remove(e){let t=this._resources[e];if(t)t.delete(),delete this._resources[e]}unsubscribe({consumerId:e}){let t=this._consumers[e];if(t){for(let r in t){let i=t[r],n=this._resources[i.resourceId];if(n)n.unsubscribe(i)}delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:r,requestId:i="default"}){let{_resources:n,protocol:o}=this;if(e.startsWith(o)){if(e=e.replace(o,""),!n[e])this.add({resourceId:e,data:null,persistent:!1})}let s=n[e];if(this._track(r,i,s,t),s)return s.getData();return}prune(){if(!this._pruneRequest)this._pruneRequest=setTimeout(()=>this._prune(),0)}finalize(){for(let e in this._resources)this._resources[e].delete()}_track(e,t,r,i){let n=this._consumers,o=n[e]=n[e]||{},s=o[t],a=s&&s.resourceId&&this._resources[s.resourceId];if(a)a.unsubscribe(s),this.prune();if(r){if(s)s.onChange=i,s.resourceId=r.id;else s={onChange:i,resourceId:r.id};o[t]=s,r.subscribe(s)}}_prune(){this._pruneRequest=null;for(let e of Object.keys(this._resources)){let t=this._resources[e];if(!t.persistent&&!t.inUse())t.delete(),delete this._resources[e]}}}class gb{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:r=1,type:i,padding:n=0,copy:o=!1,initialize:s=!1,maxCount:a}){let c=i||e&&e.constructor||Float32Array,l=t*r+n;if(ArrayBuffer.isView(e)){if(l<=e.length)return e;if(l*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new c(e.buffer,0,l)}let f=1/0;if(a)f=a*r+n;let u=this._allocate(c,l,s,f);if(e&&o)u.set(e);else if(!s)u.fill(0,0,4);return this._release(e),u}release(e){this._release(e)}_allocate(e,t,r,i){let n=Math.max(Math.ceil(t*this.opts.overAlloc),1);if(n>i)n=i;let o=this._pool,s=e.BYTES_PER_ELEMENT*n,a=o.findIndex((c)=>c.byteLength>=s);if(a>=0){let c=new e(o.splice(a,1)[0],0,n);if(r)c.fill(0);return c}return new e(n)}_release(e){if(!ArrayBuffer.isView(e))return;let t=this._pool,{buffer:r}=e,{byteLength:i}=r,n=t.findIndex((o)=>o.byteLength>=i);if(n<0)t.push(r);else if(n>0||t.length<this.opts.poolSize)t.splice(n,0,r);if(t.length>this.opts.poolSize)t.shift()}}var ot=new gb;ge();function Gi(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function Hd(e,t){let r=e%t;return r<0?t+r:r}function _b(e){return[e[12],e[13],e[14]]}function yb(e){return{left:Ui(e[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]),right:Ui(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]),bottom:Ui(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]),top:Ui(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]),near:Ui(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14]),far:Ui(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14])}}var mb=new he;function Ui(e,t,r,i){mb.set(e,t,r);let n=mb.len();return{distance:i/n,normal:new he(-e/n,-t/n,-r/n)}}function mC(e){return e-Math.fround(e)}var ho;function $i(e,t){let{size:r=1,startIndex:i=0}=t,n=t.endIndex!==void 0?t.endIndex:e.length,o=(n-i)/r;ho=ot.allocate(ho,o,{type:Float32Array,size:r*2});let s=i,a=0;while(s<n){for(let c=0;c<r;c++){let l=e[s++];ho[a+c]=l,ho[a+c+r]=mC(l)}a+=r*2}return ho.subarray(0,o*r*2)}function xb(e){let t=null,r=!1;for(let i of e){if(!i)continue;if(!t)t=i;else{if(!r)t=[[t[0][0],t[0][1]],[t[1][0],t[1][1]]],r=!0;t[0][0]=Math.min(t[0][0],i[0][0]),t[0][1]=Math.min(t[0][1],i[0][1]),t[1][0]=Math.max(t[1][0],i[1][0]),t[1][1]=Math.max(t[1][1],i[1][1])}}return t}ge();var _C=Math.PI/180,yC=Gi(),bb=[0,0,0],xC={unitsPerMeter:[1,1,1],metersPerUnit:[1,1,1]};function bC({width:e,height:t,orthographic:r,fovyRadians:i,focalDistance:n,padding:o,near:s,far:a}){let c=e/t,l=r?new pe().orthographic({fovy:i,aspect:c,focalDistance:n,near:s,far:a}):new pe().perspective({fovy:i,aspect:c,near:s,far:a});if(o){let{left:f=0,right:u=0,top:d=0,bottom:h=0}=o,p=ve((f+e-u)/2,0,e)-e/2,g=ve((d+t-h)/2,0,t)-t/2;l[8]-=p*2/e,l[9]+=g*2/t}return l}class Ma{constructor(e={}){this._frustumPlanes={},this.id=e.id||this.constructor.displayName||"viewport",this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding,this.distanceScales=e.distanceScales||xC,this.focalDistance=e.focalDistance||1,this.position=e.position||bb,this.modelMatrix=e.modelMatrix||null;let{longitude:t,latitude:r}=e;this.isGeospatial=Number.isFinite(r)&&Number.isFinite(t),this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return this.distanceScales.metersPerUnit[2]/this.scale}get projectionMode(){if(this.isGeospatial)return this.zoom<12?ie.WEB_MERCATOR:ie.WEB_MERCATOR_AUTO_OFFSET;return ie.IDENTITY}equals(e){if(!(e instanceof Ma))return!1;if(this===e)return!0;return e.width===this.width&&e.height===this.height&&e.scale===this.scale&&e.projectionMode===this.projectionMode&&e.resolution===this.resolution&&gt(e.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&gt(e.projectionMatrix,this.projectionMatrix)&&gt(e.viewMatrix,this.viewMatrix)}project(e,{topLeft:t=!0}={}){let r=this.projectPosition(e),i=nr(r,this.pixelProjectionMatrix),[n,o]=i,s=t?o:this.height-o;return e.length===2?[n,s]:[n,s,i[2]]}unproject(e,{topLeft:t=!0,targetZ:r}={}){let[i,n,o]=e,s=t?n:this.height-n,a=r&&r*this.distanceScales.unitsPerMeter[2],c=or([i,s,o],this.pixelUnprojectionMatrix,a),[l,f,u]=this.unprojectPosition(c);if(Number.isFinite(o))return[l,f,u];return Number.isFinite(r)?[l,f,r]:[l,f]}projectPosition(e){let[t,r]=this.projectFlat(e),i=(e[2]||0)*this.distanceScales.unitsPerMeter[2];return[t,r,i]}unprojectPosition(e){let[t,r]=this.unprojectFlat(e),i=(e[2]||0)*this.distanceScales.metersPerUnit[2];return[t,r,i]}projectFlat(e){if(this.isGeospatial){let t=qe(e);return t[1]=ve(t[1],-318,830),t}return e}unprojectFlat(e){if(this.isGeospatial)return ze(e);return e}getBounds(e={}){let t={targetZ:e.z||0},r=this.unproject([0,0],t),i=this.unproject([this.width,0],t),n=this.unproject([0,this.height],t),o=this.unproject([this.width,this.height],t);return[Math.min(r[0],i[0],n[0],o[0]),Math.min(r[1],i[1],n[1],o[1]),Math.max(r[0],i[0],n[0],o[0]),Math.max(r[1],i[1],n[1],o[1])]}getDistanceScales(e){if(e&&this.isGeospatial)return ki({longitude:e[0],latitude:e[1],highPrecision:!0});return this.distanceScales}containsPixel({x:e,y:t,width:r=1,height:i=1}){return e<this.x+this.width&&this.x<e+r&&t<this.y+this.height&&this.y<t+i}getFrustumPlanes(){if(this._frustumPlanes.near)return this._frustumPlanes;return Object.assign(this._frustumPlanes,yb(this.viewProjectionMatrix)),this._frustumPlanes}panByPosition(e,t,r){return null}_initProps(e){let{longitude:t,latitude:r}=e;if(this.isGeospatial){if(!Number.isFinite(e.zoom))this.zoom=dd({latitude:r})+Math.log2(this.focalDistance);this.distanceScales=e.distanceScales||ki({latitude:r,longitude:t})}let i=Math.pow(2,this.zoom);this.scale=i;let{position:n,modelMatrix:o}=e,s=bb;if(n)s=o?new pe(o).transformAsVector(n,[]):n;if(this.isGeospatial){let a=this.projectPosition([t,r,0]);this.center=new he(s).scale(this.distanceScales.unitsPerMeter).add(a)}else this.center=this.projectPosition(s)}_initMatrices(e){let{viewMatrix:t=yC,projectionMatrix:r=null,orthographic:i=!1,fovyRadians:n,fovy:o=75,near:s=0.1,far:a=1000,padding:c=null,focalDistance:l=1}=e;this.viewMatrixUncentered=t,this.viewMatrix=new pe().multiplyRight(t).translate(new he(this.center).negate()),this.projectionMatrix=r||bC({width:this.width,height:this.height,orthographic:i,fovyRadians:n||o*_C,focalDistance:l,padding:c,near:s,far:a});let f=Gi();tr(f,f,this.projectionMatrix),tr(f,f,this.viewMatrix),this.viewProjectionMatrix=f,this.viewMatrixInverse=Fs([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=_b(this.viewMatrixInverse);let u=Gi(),d=Gi();if(zs(u,u,[this.width/2,-this.height/2,1]),kn(u,u,[1,-1,0]),tr(d,u,this.viewProjectionMatrix),this.pixelProjectionMatrix=d,this.pixelUnprojectionMatrix=Fs(Gi(),this.pixelProjectionMatrix),!this.pixelUnprojectionMatrix)I.warn("Pixel project matrix not invertible")()}}Ma.displayName="Viewport";var Ia=Ma;var vC="layerManager.setLayers",wC="layerManager.activateViewport";class Ra{constructor(e,t){this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=(s)=>{if(Q(wC,this,s),s)this.context.viewport=s};let{deck:r,stats:i,viewport:n,timeline:o}=t||{};this.layers=[],this.resourceManager=new Ca({device:e,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:e,gl:e?.gl,deck:r,shaderAssembler:bx(e?.info?.shadingLanguage||"glsl"),defaultShaderModules:[ad],renderPass:void 0,stats:i||new Je({id:"deck.gl"}),viewport:n||new Ia({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:o||new Pi,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.resourceManager.finalize();for(let e of this.layers)this._finalizeLayer(e)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;if(e.clearRedrawFlags)this._needsRedraw=!1;for(let r of this.layers){let i=r.getNeedsRedraw(e);t=t||i}return t}needsUpdate(){if(this._nextLayers&&this._nextLayers!==this._lastRenderedLayers)return"layers changed";if(this._defaultShaderModulesChanged)return"shader modules changed";return this._needsUpdate}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter((t)=>e.find((r)=>t.id.indexOf(r)===0)):this.layers}setProps(e){if("debug"in e)this._debug=e.debug;if("userData"in e)this.context.userData=e.userData;if("layers"in e)this._nextLayers=e.layers;if("onError"in e)this.context.onError=e.onError}setLayers(e,t){Q(vC,this,t,e),this._lastRenderedLayers=e;let r=Di(e,Boolean);for(let i of r)i.context=this.context;this._updateLayers(this.layers,r)}updateLayers(){let e=this.needsUpdate();if(e)this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e);this._nextLayers=null}addDefaultShaderModule(e){let{defaultShaderModules:t}=this.context;if(!t.find((r)=>r.name===e.name))t.push(e),this._defaultShaderModulesChanged=!0}removeDefaultShaderModule(e){let{defaultShaderModules:t}=this.context,r=t.findIndex((i)=>i.name===e.name);if(r>=0)t.splice(r,1),this._defaultShaderModulesChanged=!0}_handleError(e,t,r){r.raiseError(t,`${e} of ${r}`)}_updateLayers(e,t){let r={};for(let o of e)if(r[o.id])I.warn(`Multiple old layers with same id ${o.id}`)();else r[o.id]=o;if(this._defaultShaderModulesChanged){for(let o of e)o.setNeedsUpdate(),o.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let i=[];this._updateSublayersRecursively(t,r,i),this._finalizeOldLayers(r);let n=!1;for(let o of i)if(o.hasUniformTransition()){n=`Uniform transition in ${o}`;break}this._needsUpdate=n,this.layers=i}_updateSublayersRecursively(e,t,r){for(let i of e){i.context=this.context;let n=t[i.id];if(n===null)I.warn(`Multiple new layers with same id ${i.id}`)();t[i.id]=null;let o=null;try{if(this._debug&&n!==i)i.validateProps();if(!n)this._initializeLayer(i);else this._transferLayerState(n,i),this._updateLayer(i);r.push(i),o=i.isComposite?i.getSubLayers():null}catch(s){this._handleError("matching",s,i)}if(o)this._updateSublayersRecursively(o,t,r)}}_finalizeOldLayers(e){for(let t in e){let r=e[t];if(r)this._finalizeLayer(r)}}_initializeLayer(e){try{e._initialize(),e.lifecycle=sr.INITIALIZED}catch(t){this._handleError("initialization",t,e)}}_transferLayerState(e,t){if(t._transferState(e),t.lifecycle=sr.MATCHED,t!==e)e.lifecycle=sr.AWAITING_GC}_updateLayer(e){try{e._update()}catch(t){this._handleError("update",t,e)}}_finalizeLayer(e){this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle=sr.AWAITING_FINALIZATION;try{e._finalize(),e.lifecycle=sr.FINALIZED}catch(t){this._handleError("finalization",t,e)}}}function J(e,t,r){if(e===t)return!0;if(!r||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!J(e[i],t[i],r-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof e==="object"&&typeof t==="object"){let i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(let o of i){if(!t.hasOwnProperty(o))return!1;if(!J(e[o],t[o],r-1))return!1}return!0}return!1}var fr="default-canvas";class Oa{constructor(e){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(let e in this.controllers){let t=this.controllers[e];if(t)t.finalize()}this.controllers={}}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;if(e.clearRedrawFlags)this._needsRedraw=!1;return t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(let e in this.controllers){let t=this.controllers[e];if(t)t.updateTransition()}}getViewports(e){if(e)return this._viewports.filter((t)=>{let r=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,i=!("x"in e)||t.containsPixel(e);return r&&i});return this._viewports}getViews(){let e={};return this.views.forEach((t)=>{e[t.id]=t}),e}getView(e){return this.views.find((t)=>t.id===e)}getViewState(e){let t=typeof e==="string"?this.getView(e):e,r=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(r):r}getViewport(e){return this._viewportMap[e]}getCanvasId(e){let t=typeof e==="string"?this.getView(e):e;return t?this._viewEventManagers[t.id]?.canvasId||this._getCanvasIdFromView(t):void 0}unproject(e,t){let r=this.getViewports(),i={x:e[0],y:e[1]};for(let n=r.length-1;n>=0;--n){let o=r[n];if(o.containsPixel(i)){let s=e.slice();return s[0]-=o.x,s[1]-=o.y,o.unproject(s,t)}}return null}setProps(e){if(e.views)this._setViews(e.views);if(e.viewState)this._setViewState(e.viewState);if("width"in e||"height"in e)this._setSize(e.width,e.height);if("pickPosition"in e)this._pickPosition=e.pickPosition;if("eventManagers"in e)this._setEventManagers(e.eventManagers||{});if(!this._isUpdating)this._update()}_update(){if(this._isUpdating=!0,this._needsUpdate)this._needsUpdate=!1,this._rebuildViewports();if(this._needsUpdate)this._needsUpdate=!1,this._rebuildViewports();this._isUpdating=!1}_setSize(e,t){if(e!==this.width||t!==this.height)this.width=e,this.height=t,this.setNeedsUpdate("Size changed")}_setViews(e){if(e=Di(e,Boolean),this._diffViews(e,this.views))this.setNeedsUpdate("views changed");this.views=e}_setViewState(e){if(e){if(!J(e,this.viewState,3))this.setNeedsUpdate("viewState changed");this.viewState=e}else I.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){if(this._eventManagers!==e)this._eventManagers=e,this.setNeedsUpdate("eventManagers changed")}_getCanvasIdFromView(e){return e.props.canvasId||this._getCanvasContext?.(e.id)?.id||fr}_getCanvasDimensions(e){let t=this._getCanvasContext?.(e.id),[r,i]=t?.getCSSSize()||[this.width,this.height];return{width:r,height:i}}_getViewEventManager(e){let t=this.getCanvasId(e)||fr;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){let e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,r){if(e&&(t?.canvasId!==r.canvasId||t?.eventManager!==r.eventManager))return e.finalize(),null;return e}_createController(e,t){return new t.type({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:(n)=>this.getView(e.id)?.makeViewport({viewState:n,...this._getCanvasDimensions(e)}),pickPosition:(n,o)=>this._pickPosition?.(n,o,e.id)})}_updateController(e,t,r,i){let n=e.controller;if(n&&r){let o={...t,...n,id:e.id,x:r.x,y:r.y,width:r.width,height:r.height};if(!i||i.constructor!==n.type)i=this._createController(e,o);if(i)i.setProps(o);return i}return null}_rebuildViewports(){let{views:e}=this,{oldControllers:t,oldViewEventManagers:r}=this._startViewportRebuild(),i=!1;for(let n=e.length;n--;){let o=e[n],{width:s,height:a}=this._getCanvasDimensions(o),c=this._getViewEventManager(o);this._viewEventManagers[o.id]=c;let l=this.getViewState(o),f=o.makeViewport({viewState:l,width:s,height:a}),u=this._getReusableController(t[o.id],r[o.id],c),d=Boolean(o.controller);if(d&&!u)i=!0;if((i||!d)&&u)u.finalize(),u=null;if(this.controllers[o.id]=this._updateController(o,l,f,u),f)this._viewports.unshift(f)}for(let n in t){let o=t[n];if(o&&!this.controllers[n])o.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach((e)=>{if(e.id)this._viewportMap[e.id]=this._viewportMap[e.id]||e})}_diffViews(e,t){if(e.length!==t.length)return!0;return e.some((r,i)=>!e[i].equals(t[i]))}}var EC=/^(?:\d+\.?\d*|\.\d+)$/;function Re(e){switch(typeof e){case"number":if(!Number.isFinite(e))throw Error(`Could not parse position string ${e}`);return{type:"literal",value:e};case"string":try{let t=PC(e);return new Eb(t).parseExpression()}catch(t){let r=t instanceof Error?t.message:String(t);throw Error(`Could not parse position string ${e}: ${r}`)}default:throw Error(`Could not parse position string ${e}`)}}function Yd(e,t){switch(e.type){case"literal":return e.value;case"percentage":return Math.round(e.value*t);case"binary":let r=Yd(e.left,t),i=Yd(e.right,t);return e.operator==="+"?r+i:r-i;default:throw Error("Unknown layout expression type")}}function Oe(e,t){return Yd(e,t)}function PC(e){let t=[],r=0;while(r<e.length){let i=e[r];if(/\s/.test(i)){r++;continue}if(i==="+"||i==="-"||i==="("||i===")"||i==="%"){t.push({type:"symbol",value:i}),r++;continue}if(vb(i)||i==="."){let n=r,o=i===".";r++;while(r<e.length){let a=e[r];if(vb(a)){r++;continue}if(a==="."&&!o){o=!0,r++;continue}break}let s=e.slice(n,r);if(!EC.test(s))throw Error("Invalid number token");t.push({type:"number",value:parseFloat(s)});continue}if(wb(i)){let n=r;while(r<e.length&&wb(e[r]))r++;let o=e.slice(n,r).toLowerCase();t.push({type:"word",value:o});continue}throw Error("Invalid token in position string")}return t}class Eb{constructor(e){this.index=0,this.tokens=e}parseExpression(){let e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw Error("Unexpected token at end of expression");return e}parseBinaryExpression(){let e=this.parseFactor(),t=this.peek();while(SC(t)){this.index++;let r=this.parseFactor();e={type:"binary",operator:t.value,left:e,right:r},t=this.peek()}return e}parseFactor(){let e=this.peek();if(!e)throw Error("Unexpected end of expression");if(e.type==="symbol"&&e.value==="+")return this.index++,this.parseFactor();if(e.type==="symbol"&&e.value==="-"){this.index++;let t=this.parseFactor();return{type:"binary",operator:"-",left:{type:"literal",value:0},right:t}}if(e.type==="symbol"&&e.value==="("){this.index++;let t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw Error("Missing closing parenthesis");return t}if(e.type==="word"&&e.value==="calc"){if(this.index++,!this.consumeSymbol("("))throw Error("Missing opening parenthesis after calc");let t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw Error("Missing closing parenthesis");return t}if(e.type==="number"){this.index++;let t=e.value,r=this.peek();if(r&&r.type==="symbol"&&r.value==="%")return this.index++,{type:"percentage",value:t/100};if(r&&r.type==="word"&&r.value==="px")return this.index++,{type:"literal",value:t};return{type:"literal",value:t}}throw Error("Unexpected token in expression")}consumeSymbol(e){let t=this.peek();if(t&&t.type==="symbol"&&t.value===e)return this.index++,!0;return!1}peek(){return this.tokens[this.index]||null}}function vb(e){return e>="0"&&e<="9"}function wb(e){return e>="a"&&e<="z"||e>="A"&&e<="Z"}function SC(e){return Boolean(e&&e.type==="symbol"&&(e.value==="+"||e.value==="-"))}function Pb(e,t){let r={...e};for(let i in t){if(i==="id")continue;if(Array.isArray(r[i])&&Array.isArray(t[i]))r[i]=TC(r[i],t[i]);else r[i]=t[i]}return r}function TC(e,t){e=e.slice();for(let r=0;r<t.length;r++){let i=t[r];if(Number.isFinite(i))e[r]=i}return e}class Ba{constructor(e){let{id:t,x:r=0,y:i=0,width:n="100%",height:o="100%",padding:s=null}=e;this.id=t||this.constructor.displayName||"view",this.props={...e,id:this.id},this._x=Re(r),this._y=Re(i),this._width=Re(n),this._height=Re(o),this._padding=s&&{left:Re(s.left||0),right:Re(s.right||0),top:Re(s.top||0),bottom:Re(s.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}equals(e){if(this===e)return!0;return this.constructor===e.constructor&&J(this.props,e.props,2)}clone(e){return new this.constructor({...this.props,...e})}makeViewport({width:e,height:t,viewState:r}){r=this.filterViewState(r);let i=this.getDimensions({width:e,height:t});if(!i.height||!i.width)return null;return new(this.getViewportType(r))({...r,...this.props,...i})}getViewStateId(){let{viewState:e}=this.props;if(typeof e==="string")return e;return e?.id||this.id}filterViewState(e){if(this.props.viewState&&typeof this.props.viewState==="object"){if(!this.props.viewState.id)return this.props.viewState;return Pb(e,this.props.viewState)}return e}getDimensions({width:e,height:t}){let r={x:Oe(this._x,e),y:Oe(this._y,t),width:Oe(this._width,e),height:Oe(this._height,t)};if(this._padding)r.padding={left:Oe(this._padding.left,e),top:Oe(this._padding.top,t),right:Oe(this._padding.right,e),bottom:Oe(this._padding.bottom,t)};return r}get controller(){let e=this.props.controller;if(!e)return null;if(e===!0)return{type:this.ControllerType};if(typeof e==="function")return{type:e};return{type:this.ControllerType,...e}}}ge();class Vi extends Ia{constructor(e={}){let{latitude:t=0,longitude:r=0,zoom:i=0,pitch:n=0,bearing:o=0,nearZMultiplier:s=0.1,farZMultiplier:a=1.01,nearZ:c,farZ:l,orthographic:f=!1,projectionMatrix:u,repeat:d=!1,worldOffset:h=0,position:p,padding:g,legacyMeterSizes:m=!1}=e,{width:x,height:y,altitude:_=1.5}=e,v=Math.pow(2,i);x=x||1,y=y||1;let w,P=null;if(u)_=u[5]/2,w=Wr(_);else{if(e.fovy)w=e.fovy,_=ro(w);else w=Wr(_);let S;if(g){let{top:C=0,bottom:R=0}=g;S=[0,ve((C+y-R)/2,0,y)-y/2]}if(P=hd({width:x,height:y,scale:v,center:p&&[0,0,p[2]*eo(t)],offset:S,pitch:n,fovy:w,nearZMultiplier:s,farZMultiplier:a}),Number.isFinite(c))P.near=c;if(Number.isFinite(l))P.far=l}let L=fa({height:y,pitch:n,bearing:o,scale:v,altitude:_});if(h)L=new pe().translate([512*h,0,0]).multiplyLeft(L);super({...e,width:x,height:y,viewMatrix:L,longitude:r,latitude:t,zoom:i,...P,fovy:w,focalDistance:_});this.latitude=t,this.longitude=r,this.zoom=i,this.pitch=n,this.bearing=o,this.altitude=_,this.fovy=w,this.orthographic=f,this._subViewports=d?[]:null,this._pseudoMeters=m,Object.freeze(this)}get subViewports(){if(this._subViewports&&!this._subViewports.length){let e=this.getBounds(),t=Math.floor((e[0]+180)/360),r=Math.ceil((e[2]-180)/360);for(let i=t;i<=r;i++){let n=i?new Vi({...this,worldOffset:i}):this;this._subViewports.push(n)}}return this._subViewports}equals(e){return e instanceof Vi&&e._pseudoMeters===this._pseudoMeters&&super.equals(e)}projectPosition(e){if(this._pseudoMeters)return super.projectPosition(e);let[t,r]=this.projectFlat(e),i=(e[2]||0)*eo(e[1]);return[t,r,i]}unprojectPosition(e){if(this._pseudoMeters)return super.unprojectPosition(e);let[t,r]=this.unprojectFlat(e),i=(e[2]||0)/eo(r);return[t,r,i]}addMetersToLngLat(e,t){return to(e,t)}panByPosition(e,t,r){let i=or(t,this.pixelUnprojectionMatrix),n=this.projectFlat(e),o=Dm([],n,B3([],i)),s=Dm([],this.center,o),[a,c]=this.unprojectFlat(s);return{longitude:a,latitude:c}}panByPosition3D(e,t){let r=e[2]||0,i=k3([],e,this.unproject(t,{targetZ:r}));return{longitude:this.longitude+i[0],latitude:this.latitude+i[1]}}getBounds(e={}){let t=da(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(e,t={}){let{width:r,height:i}=this,{longitude:n,latitude:o,zoom:s}=ua({width:r,height:i,bounds:e,...t});return new Vi({width:r,height:i,longitude:n,latitude:o,zoom:s})}}Vi.displayName="WebMercatorViewport";var ur=Vi;ge();class Et{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){this.cancel(),this.settings=e,this._inProgress=!0,this.settings.onStart?.(this)}end(){if(this._inProgress)this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,this.settings.onEnd?.(this)}cancel(){if(this._inProgress)this.settings.onInterrupt?.(this),this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1}update(){if(!this._inProgress)return!1;if(this._handle===null){let{_timeline:e,settings:t}=this;this._handle=e.addChannel({delay:e.getTime(),duration:t.duration})}if(this.time=this._timeline.getTime(this._handle),this._onUpdate(),this.settings.onUpdate?.(this),this._timeline.isFinished(this._handle))this.end();return!0}_onUpdate(){}}var Sb=()=>{},Tb={mode:"preserve"},LC={mode:"hard"},qd={BREAK:1,SNAP_TO_END:2,IGNORE:3},AC=(e)=>e,CC=qd.BREAK;class ka{constructor(e){this._onTransitionUpdate=(t)=>{let{time:r,settings:{interpolator:i,startProps:n,endProps:o,duration:s,easing:a}}=t,c=a(r/s),l=i.interpolateProps(n,o,c);this.propsInTransition=this.getControllerState({...this.props,...l},Tb).getViewportProps(),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new Et(e.timeline),this.onViewStateChange=e.onViewStateChange||Sb,this.onStateChange=e.onStateChange||Sb}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}processViewStateChange(e){let t=!1,r=this.props;if(this.props=e,!r||this._shouldIgnoreViewportChange(r,e))return!1;if(this._isTransitionEnabled(e)){let i=r;if(this.transition.inProgress){let{interruption:n,endProps:o}=this.transition.settings;i={...r,...n===qd.SNAP_TO_END?o:this.propsInTransition||r}}this._triggerTransition(i,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){let{transitionDuration:t,transitionInterpolator:r}=e;return(t>0||t==="auto")&&Boolean(r)}_isUpdateDueToCurrentTransition(e){if(this.transition.inProgress&&this.propsInTransition)return this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition);return!1}_shouldIgnoreViewportChange(e,t){if(this.transition.inProgress)return this.transition.settings.interruption===qd.IGNORE||this._isUpdateDueToCurrentTransition(t);if(this._isTransitionEnabled(t))return t.transitionInterpolator.arePropsEqual(e,t);return!0}_triggerTransition(e,t){let r=this.getControllerState(e,Tb),i=this.getControllerState(t,LC).shortestPathFrom(r),n=t.transitionInterpolator,o=n.getDuration?n.getDuration(e,t):t.transitionDuration;if(o===0)return;let s=n.initializeProps(e,i);this.propsInTransition={};let a={duration:o,easing:t.transitionEasing||AC,interpolator:n,interruption:t.transitionInterruption||CC,startProps:s.start,endProps:s.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(a),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return(t)=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e?.(t)}}}ge();function V(e,t){if(!e)throw Error(t||"deck.gl: assertion failed.")}class Da{constructor(e){let{compare:t,extract:r,required:i}=e;this._propsToCompare=t,this._propsToExtract=r||t,this._requiredProps=i}arePropsEqual(e,t){for(let r of this._propsToCompare)if(!(r in e)||!(r in t)||!gt(e[r],t[r]))return!1;return!0}initializeProps(e,t){let r={},i={};for(let n of this._propsToExtract)if(n in e||n in t)r[n]=e[n],i[n]=t[n];return this._checkRequiredProps(r),this._checkRequiredProps(i),{start:r,end:i}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){if(!this._requiredProps)return;this._requiredProps.forEach((t)=>{let r=e[t];V(Number.isFinite(r)||Array.isArray(r),`${t} is required for transition`)})}}ge();var MC=["longitude","latitude","zoom","bearing","pitch"],IC=["longitude","latitude","zoom"];class Wi extends Da{constructor(e={}){let t=Array.isArray(e)?e:e.transitionProps,r=Array.isArray(e)?{}:e;r.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:MC,required:IC};super(r.transitionProps);this.opts=r}initializeProps(e,t){let r=super.initializeProps(e,t),{makeViewport:i,around:n}=this.opts;if(i&&n){let o=i(e),s=i(t),a=o.unproject(n);r.start.around=n,Object.assign(r.end,{around:s.project(a),aroundPosition:a,width:t.width,height:t.height})}return r}interpolateProps(e,t,r){let i={};for(let n of this._propsToExtract)i[n]=kr(e[n]||0,t[n]||0,r);if(t.aroundPosition&&this.opts.makeViewport){let n=this.opts.makeViewport({...t,...i});Object.assign(i,n.panByPosition(t.aroundPosition,kr(e.around,t.around,r)))}return i}}var Pt={transitionDuration:0},RC=300,OC=300,Zd=(e)=>1-(1-e)*(1-e),BC=(e)=>e===1?1:1-Math.pow(2,-10*e),qr={WHEEL:["wheel"],PAN:["panstart","panmove","panend"],PINCH:["pinchstart","pinchmove","pinchend"],MULTI_PAN:["multipanstart","multipanmove","multipanend"],DOUBLE_CLICK:["dblclick"],DOUBLE_CLICK_DRAG:["dblclickdragstart","dblclickdragmove","dblclickdragend","dblclickdragcancel"],KEYBOARD:["keydown"]},Zr={};class Na{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode="rotate",this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround="pointer",this.keyboard=!0,this.transitionManager=new ka({...e,getControllerState:(t,r)=>new this.ControllerState({...t,constraintContext:r,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){if(this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props)this.setProps(this.props)}finalize(){for(let e in this._events)if(this._events[e])this.eventManager?.off(e,this.handleEvent);this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;let t=this._eventStartBlocked;switch(e.type){case"panstart":return t?!1:this._onPanStart(e);case"panmove":return this._onPan(e);case"panend":return this._onPanEnd(e);case"pinchstart":return t||!this._isTrackpadGestureAllowed(e)?!1:this._onPinchStart(e);case"pinchmove":return this._isTrackpadGestureAllowed(e)?this._onPinch(e):!1;case"pinchend":return this._isTrackpadGestureAllowed(e)?this._onPinchEnd(e):!1;case"multipanstart":return t?!1:this._onMultiPanStart(e);case"multipanmove":return this._onMultiPan(e);case"multipanend":return this._onMultiPanEnd(e);case"dblclick":return this._onDoubleClick(e);case"dblclickdragstart":return t?!1:this._onDoubleClickDragStart(e);case"dblclickdragmove":return this._onDoubleClickDrag(e);case"dblclickdragend":case"dblclickdragcancel":return this._onDoubleClickDragEnd(e);case"wheel":return this._onWheel(e);case"keydown":return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){let{x:t,y:r}=this.props,{offsetCenter:i}=e;return[i.x-t,i.y-r]}getZoomPosition(e){if(this.zoomAround==="pointer")return e;let t=this.makeViewport(this.controllerState.getViewportProps()),[r,i]=nr(t.center,t.pixelProjectionMatrix);return[r,i]}isPointInBounds(e,t){let{width:r,height:i}=this.props;if(t&&t.handled)return!1;let n=e[0]>=0&&e[0]<=r&&e[1]>=0&&e[1]<=i;if(n&&t)t.stopPropagation();return n}isFunctionKeyPressed(e){let{srcEvent:t}=e;return Boolean(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){let t=setTimeout(()=>{if(this._eventStartBlocked===t)this._eventStartBlocked=null},e);this._eventStartBlocked=t}setProps(e){if(e.maxBoundsPadding===void 0)e.maxBoundsPadding=null;if(e.dragMode)this.dragMode=e.dragMode;let t=this.props;if(this.props=e,!("transitionInterpolator"in e))e.transitionInterpolator=this._getTransitionProps().transitionInterpolator;this.transitionManager.processViewStateChange(e);let{inertia:r}=e;this.inertia=Number.isFinite(r)?r:r===!0?RC:0;let{scrollZoom:i=!0,dragPan:n=!0,dragRotate:o=!0,doubleClickZoom:s=!0,doubleClickDragZoom:a=!1,touchZoom:c=!0,touchRotate:l=!1,multiTouchDrag:f=l?"rotate":null,trackpadGesture:u=!1,zoomAround:d="pointer",keyboard:h=!0}=e,p=Boolean(this.onViewStateChange);if(this.toggleEvents(qr.WHEEL,p&&i),this.toggleEvents(qr.PAN,p),this.toggleEvents(qr.PINCH,p&&(c||f==="rotate")),this.toggleEvents(qr.MULTI_PAN,p&&Boolean(f)),this.toggleEvents(qr.DOUBLE_CLICK,p&&s),this.toggleEvents(qr.DOUBLE_CLICK_DRAG,p&&a),this.toggleEvents(qr.KEYBOARD,p&&h),this.scrollZoom=i,this.dragPan=n,this.dragRotate=o,this.doubleClickZoom=s,this.doubleClickDragZoom=a,this.touchZoom=c,this.touchRotate=f==="rotate",this.multiTouchDrag=f,this.trackpadGesture=u,this.zoomAround=d,this.keyboard=h,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){let m=new this.ControllerState({...e,makeViewport:this.makeViewport}),x=m.getViewportProps();if(Object.keys(x).some((_)=>!J(x[_],e[_],1)))this.updateViewport(m)}}updateTransition(){this.transitionManager.updateTransition()}toggleEvents(e,t){if(this.eventManager)e.forEach((r)=>{if(this._events[r]!==t)if(this._events[r]=t,t)this.eventManager.on(r,this.handleEvent);else this.eventManager.off(r,this.handleEvent)})}updateViewport(e,t=null,r={}){let i={...e.getViewportProps(),...t},n=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(r),n){let o=this.controllerState&&this.controllerState.getViewportProps();if(this.onViewStateChange)this.onViewStateChange({viewState:i,interactionState:this._interactionState,oldViewState:o,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){if(!this.props.rubberBand)return{mode:"hard"};return{mode:t==="update"?"elastic":t==="end"?"rebound":"hard"}}_getReboundTransition(e,t){if(e.mode!=="rebound")return null;let r=t.getViewportProps();return Object.keys(r).some((n)=>!J(this.props[n],r[n],1))?{...this._getTransitionProps(),transitionDuration:OC,transitionEasing:BC}:null}_onPanStart(e){let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let r=this.isFunctionKeyPressed(e)||e.rightButton||!1;if(this.invertPan||this.dragMode==="pan")r=!r;let i=r?"pan":"rotate",n=this._getConstraintContext(i,"start"),o=r?this.controllerState.panStart({pos:t},n):this.controllerState.rotateStart({pos:t},n);return this._panMove=r,this.updateViewport(o,Pt,{isDragging:!0}),!0}_onPan(e){if(!this.isDragging())return!1;return this._panMove?this._onPanMove(e):this._onPanRotate(e)}_onPanEnd(e){if(!this.isDragging())return!1;return this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e)}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),r=this.controllerState.pan({pos:t},this._getConstraintContext("pan","update"));return this.updateViewport(r,Pt,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&e.velocity){let r=this.getCenter(e),i=[r[0]+e.velocityX*t/2,r[1]+e.velocityY*t/2],n=this.controllerState.pan({pos:i}).panEnd();this.updateViewport(n,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Zd},{isDragging:!1,isPanning:!0})}else{let r=this.controllerState,i=this._getConstraintContext("pan","end"),n=r.panEnd(i),o=this._getReboundTransition(i,n);this.updateViewport(n,o,{isDragging:!1,isPanning:Boolean(o)})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;let t=this.getCenter(e),r=this.controllerState.rotate({pos:t},this._getConstraintContext("rotate","update"));return this.updateViewport(r,Pt,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){let{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){let r=this.getCenter(e),i=[r[0]+e.velocityX*t/2,r[1]+e.velocityY*t/2],n=this.controllerState.rotate({pos:i}).rotateEnd();this.updateViewport(n,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Zd},{isDragging:!1,isRotating:!0})}else{let r=this.controllerState,i=this._getConstraintContext("rotate","end"),n=r.rotateEnd(i),o=this._getReboundTransition(i,n);this.updateViewport(n,o,{isDragging:!1,isRotating:Boolean(o)})}return!0}_onWheel(e){if(!this.scrollZoom)return!1;if(this.trackpadGesture&&e.device!=="mouse")return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();let{speed:r=0.01,smooth:i=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:n}=e,o=2/(1+Math.exp(-Math.abs(n*r)));if(n<0&&o!==0)o=1/o;let s=this.getZoomPosition(t),a=i?{...this._getTransitionProps({around:s}),transitionDuration:250}:Pt,c=this.controllerState.zoom({pos:s,scale:o});if(this.updateViewport(c,a,{isZooming:!0,isPanning:!0}),!i)this._setInteractionState({isZooming:!1,isPanning:!1});return!0}_onMultiPanStart(e){let{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;let r=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;let i=e.pointerType==="trackpad",n={x:r.x-(i?0:e.deltaX),y:r.y-(i?0:e.deltaY)},o={...e,offsetCenter:n},s=this.getCenter(o),a=t==="pan"?this.controllerState.panStart({pos:s},this._getConstraintContext("pan","start")):this.controllerState.rotateStart({pos:s},this._getConstraintContext("rotate","start"));return this._multiPanMode=t,this._multiPanStartCenter=n,this.updateViewport(a,Pt,{isDragging:!0}),!0}_onMultiPan(e){let{mode:t,event:r}=this._getMultiPanEvent(e);if(!t||!r||!this.isDragging())return!1;return t==="pan"?this._onPanMove(r):this._onPanRotate(r)}_onMultiPanEnd(e){let{mode:t,event:r}=this._getMultiPanEvent(e);if(!t||!r||!this.isDragging())return this._resetMultiPan(),!1;let i=t==="pan"?this._onPanMoveEnd(r):this._onPanRotateEnd(r);return this._resetMultiPan(),i}_isTrackpadGestureAllowed(e){return e.pointerType!=="trackpad"||this.trackpadGesture}_isMultiPanEventAllowed(e,t){if(e.pointerType==="trackpad")return this.trackpadGesture&&(t==="pan"?this.dragPan:this.dragRotate);return e.pointerType==="touch"&&(t==="pan"?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){let t=this._multiPanMode,r=this._multiPanStartCenter;if(!t||!r)return{mode:null,event:null};return{mode:t,event:{...e,offsetCenter:{x:r.x+e.deltaX,y:r.y+e.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let r=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext("zoom","start")).rotateStart({pos:t},this._getConstraintContext("rotate","start"));return Zr._startPinchRotation=e.rotation,Zr._lastPinchEvent=e,this.updateViewport(r,Pt,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate)return!1;if(!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){let{scale:r}=e,i=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(i),scale:r},this._getConstraintContext("zoom","update"))}if(this.touchRotate){let{rotation:r}=e;t=t.rotate({deltaAngleX:Zr._startPinchRotation-r},this._getConstraintContext("rotate","update"))}return this.updateViewport(t,Pt,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),Zr._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;let{inertia:t}=this,{_lastPinchEvent:r}=Zr;if(this.touchZoom&&t&&r&&e.scale!==r.scale){let i=this.getCenter(e),n=this.getZoomPosition(i),o=this.controllerState.rotateEnd(),s=Math.log2(e.scale),a=(s-Math.log2(r.scale))/(e.deltaTime-r.deltaTime),c=Math.pow(2,s+a*t/2);o=o.zoom({pos:n,scale:c}).zoomEnd(),this.updateViewport(o,{...this._getTransitionProps({around:n}),transitionDuration:t,transitionEasing:Zd},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{let i=this.controllerState,n=this._getConstraintContext("zoom","end"),o=this._getConstraintContext("rotate","end"),s=i.zoomEnd(n).rotateEnd(o),a=this._getReboundTransition(this.touchZoom?n:o,s);this.updateViewport(s,a,{isDragging:!1,isPanning:Boolean(a)&&this.touchZoom,isZooming:Boolean(a)&&this.touchZoom,isRotating:Boolean(a)&&this.touchRotate})}return Zr._startPinchRotation=null,Zr._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom)return!1;if(Date.now()<this._suppressDoubleClickUntil)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let r=this.isFunctionKeyPressed(e),i=this.getZoomPosition(t),n=this.controllerState.zoom({pos:i,scale:r?0.5:2});return this.updateViewport(n,this._getTransitionProps({around:i}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let r=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext("zoom","start"));if(e.scale!==1)r=r.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(r,Pt,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){let t=this._doubleClickDragAnchor;if(!t)return!1;let r=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(r,Pt,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;let r=this.controllerState,i=this._getConstraintContext("zoom","end"),n=r.zoomEnd(i),o=this._getReboundTransition(i,n);return this.updateViewport(n,o,{isDragging:!1,isPanning:Boolean(o),isZooming:Boolean(o)}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){if(!this.keyboard)return!1;let t=this.isFunctionKeyPressed(e),{zoomSpeed:r,moveSpeed:i,rotateSpeedX:n,rotateSpeedY:o}=this.keyboard===!0?{}:this.keyboard,{controllerState:s}=this,a,c={};switch(e.srcEvent.code){case"Minus":a=t?s.zoomOut(r).zoomOut(r):s.zoomOut(r),c.isZooming=!0;break;case"Equal":a=t?s.zoomIn(r).zoomIn(r):s.zoomIn(r),c.isZooming=!0;break;case"ArrowLeft":if(t)a=s.rotateLeft(n),c.isRotating=!0;else a=s.moveLeft(i),c.isPanning=!0;break;case"ArrowRight":if(t)a=s.rotateRight(n),c.isRotating=!0;else a=s.moveRight(i),c.isPanning=!0;break;case"ArrowUp":if(t)a=s.rotateUp(o),c.isRotating=!0;else a=s.moveUp(i),c.isPanning=!0;break;case"ArrowDown":if(t)a=s.rotateDown(o),c.isRotating=!0;else a=s.moveDown(i),c.isPanning=!0;break;default:return!1}return this.updateViewport(a,this._getTransitionProps(),c),!0}_getTransitionProps(e){let{transition:t}=this;if(!t||!t.transitionInterpolator)return Pt;return e?{...t,transitionInterpolator:new Wi({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t}}var ji=Symbol("constraintAround");class Fa{constructor(e,t,r,i){this.makeViewport=r,this._viewportProps=this.applyConstraints(e,i),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}}function za(e,t,r){let i=e-t;return i&&Number.isFinite(i)?t+i*r/(r+Math.abs(i)):t}function Xd(e,t,r){let i=Oe(Re(r?.left??0),e),n=Oe(Re(r?.right??0),e),o=Oe(Re(r?.top??0),t),s=Oe(Re(r?.bottom??0),t);return{x:i,y:o,width:e-i-n,height:t-o-s}}function Lb(e,t,r){let[i,n]=e.project(t);return i=Number.isFinite(i)?i:e.width/2,n=Number.isFinite(n)?n:e.height/2,{left:i-r.x,right:r.x+r.width-i,top:n-r.y,bottom:r.y+r.height-n}}var Ab=5,kC=1.2,Cb=512,Mb=[[-1/0,-90],[1/0,90]],DC=1;function po([e,t]){if(Math.abs(t)>90)t=Math.sign(t)*90;if(Number.isFinite(e)){let[i,n]=qe([e,t]);return[i,ve(n,0,Cb)]}let[,r]=qe([0,t]);return[e,ve(r,0,Cb)]}class Ib extends Fa{constructor(e){let{width:t,height:r,latitude:i,longitude:n,zoom:o,bearing:s=0,pitch:a=0,altitude:c=1.5,position:l=[0,0,0],maxZoom:f=20,minZoom:u=0,maxPitch:d=60,minPitch:h=0,startPanLngLat:p,startZoomLngLat:g,startRotatePos:m,startRotateLngLat:x,startBearing:y,startPitch:_,startZoom:v,normalize:w=!0,rubberBand:P=!1}=e,{[ji]:L}=e;V(Number.isFinite(n)),V(Number.isFinite(i)),V(Number.isFinite(o));let S=e.maxBounds||(w?Mb:null),C=e.maxBoundsPadding||null;super({width:t,height:r,latitude:i,longitude:n,zoom:o,bearing:s,pitch:a,altitude:c,maxZoom:f,minZoom:u,maxPitch:d,minPitch:h,normalize:w,position:l,maxBounds:S,maxBoundsPadding:C,rubberBand:P,...{[ji]:L}},{startPanLngLat:p,startZoomLngLat:g,startRotatePos:m,startRotateLngLat:x,startBearing:y,startPitch:_,startZoom:v},e.makeViewport,e.constraintContext);this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},r){let i=this.getState().startPanLngLat||this._unproject(t);if(!i)return this;let o=this.makeViewport(this.getViewportProps()).panByPosition(i,e);return this._getUpdatedState(o,r)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){let t=this.getAltitude?.(e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:t!==void 0?this._unproject3D(e,t):void 0,startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:r=0}){let{startRotatePos:i,startRotateLngLat:n,startBearing:o,startPitch:s}=this.getState();if(!i||o===void 0||s===void 0)return this;let a;if(e)a=this._getNewRotation(e,i,s,o);else a={bearing:o+t,pitch:s+r};if(n){let c=this.makeViewport({...this.getViewportProps(),...a}),l="panByPosition3D"in c?"panByPosition3D":"panByPosition";return this._getUpdatedState({...a,...c[l](n,i)})}return this._getUpdatedState(a)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:r},i){let{startZoom:n,startZoomLngLat:o}=this.getState();if(!o)n=this.getViewportProps().zoom,o=this._unproject(t)||this._unproject(e);if(!o)return this;return this._getUpdatedState({zoom:n+Math.log2(r),[ji]:{position:o,screenPosition:e}},i)}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){let t=e.getViewportProps(),r={...this.getViewportProps()},{bearing:i,longitude:n}=r;if(Math.abs(i-t.bearing)>180)r.bearing=i<0?i+360:i-360;if(Math.abs(n-t.longitude)>180)r.longitude=n<0?n+360:n-360;return r}applyConstraints(e,t){let r=e,i=r[ji];delete r[ji];let{maxPitch:n,minPitch:o,pitch:s,bearing:a,normalize:c,maxBounds:l,rubberBand:f}=e;if(c){if(a<-180||a>180)e.bearing=Hd(a+180,360)-180}e.pitch=ve(s,o,n);let u=this._constrainZoom(e.zoom,e),d=f&&t?.mode==="elastic";if(e.zoom=t?.mode==="preserve"?e.zoom:d?za(e.zoom,u,DC):u,i){let h=this.makeViewport(e);Object.assign(e,h.panByPosition(i.position,i.screenPosition))}if(c&&(e.longitude<-180||e.longitude>180))e.longitude=Hd(e.longitude+180,360)-180;if(l){let h=Xd(e.width,e.height,e.maxBoundsPadding),p=this.makeViewport({...e,bearing:0,pitch:0}),g=Lb(p,[e.longitude,e.latitude],h),m=po(l[0]),x=po(l[1]),y=2**e.zoom,_=[m[0]+g.left/y,m[1]+g.bottom/y],v=[x[0]-g.right/y,x[1]-g.top/y],w=po([e.longitude,e.latitude]),P=[ve(w[0],_[0],v[0]),ve(w[1],_[1],v[1])],L=w.slice();if(h.width>=0)L[0]=t?.mode==="preserve"?w[0]:d?za(w[0],P[0],h.width/2/y):P[0];if(h.height>=0)L[1]=t?.mode==="preserve"?w[1]:d?za(w[1],P[1],h.height/2/y):P[1];if(L[0]!==w[0]||L[1]!==w[1]){let[S,C]=ze(L);if(L[0]!==w[0])e.longitude=S;if(L[1]!==w[1])e.latitude=C}}return e}_constrainZoom(e,t){t||(t=this.getViewportProps());let{maxZoom:r,maxBounds:i}=t,n=i!==null&&t.width>0&&t.height>0,{minZoom:o}=t;if(n){let s=Xd(t.width,t.height,t.maxBoundsPadding),a=po(i[0]),c=po(i[1]),l=c[0]-a[0],f=c[1]-a[1];if(s.width>0&&Number.isFinite(l)&&l>0)o=Math.max(o,Math.log2(s.width/l));if(s.height>0&&Number.isFinite(f)&&f>0)o=Math.max(o,Math.log2(s.height/f));if(o>r)o=r}return ve(e,o,r)}_zoomFromCenter(e,t){let{width:r,height:i}=this.getViewportProps();return this.zoom({pos:[r/2,i/2],scale:e},t)}_panFromCenter(e,t){let{width:r,height:i}=this.getViewportProps();return this.pan({startPos:[r/2,i/2],pos:[r/2+e[0],i/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){let t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,r,i){let n=e[0]-t[0],o=e[1]-t[1],s=e[1],a=t[1],{width:c,height:l}=this.getViewportProps(),f=n/c,u=0;if(o>0){if(Math.abs(l-a)>Ab)u=o/(a-l)*kC}else if(o<0){if(a>Ab)u=1-s/a}u=ve(u,-1,1);let{minPitch:d,maxPitch:h}=this.getViewportProps(),p=i+180*f,g=r;if(u>0)g=r+u*(h-r);else if(u<0)g=r-u*(d-r);return{pitch:g,bearing:p}}}class Ua extends Na{constructor(){super(...arguments);this.ControllerState=Ib,this.transition={transitionDuration:300,transitionInterpolator:new Wi({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch","position"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this.rotationPivot="center",this._getAltitude=(e)=>{if(this.rotationPivot==="2d")return 0;else if(this.rotationPivot==="3d"){if(this.pickPosition){let{x:t,y:r}=this.props,i=this.pickPosition(t+e[0],r+e[1]);if(i&&i.coordinate&&i.coordinate.length>=3)return i.coordinate[2]}}return}}setProps(e){if("rotationPivot"in e)this.rotationPivot=e.rotationPivot||"center";e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(e.normalize===!1?null:Mb),super.setProps(e)}updateViewport(e,t=null,r={}){let i=e.getState();if(r.isDragging&&i.startRotateLngLat)r={...r,rotationPivotPosition:i.startRotateLngLat};else if(r.isDragging===!1)r={...r,rotationPivotPosition:void 0};super.updateViewport(e,t,r)}}class Kd extends Ba{constructor(e={}){super(e)}getViewportType(){return ur}get ControllerType(){return Ua}}Kd.displayName="MapView";var Rb=Kd;var NC=[255,255,255];var FC=0;class Qd{constructor(e={}){this.type="ambient";let{color:t=NC}=e,{intensity:r=1}=e;this.id=e.id||`ambient-${FC++}`,this.color=t,this.intensity=r}}ge();var zC=[255,255,255],UC=1,GC=[0,0,-1],$C=0;class Ga{constructor(e={}){this.type="directional";let{color:t=zC}=e,{intensity:r=UC}=e,{direction:i=GC}=e,{_shadow:n=!1}=e;this.id=e.id||`directional-${$C++}`,this.color=t,this.intensity=r,this.type="directional",this.direction=new he(i).normalize().toArray(),this.shadow=n}getProjectedLight(e){return this}}ge();class $a{constructor(e,t={id:"pass"}){let{id:r}=t;this.id=r,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}}var VC={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"};class dr extends $a{constructor(){super(...arguments);this._lastRenderIndex=-1}render(e){this._render(e)}_render(e){let{canvasContext:t=this.device.canvasContext}=e,r=e.target??t.getCurrentFramebuffer(),[i,n]=t.getDrawingBufferSize(),o=e.clearCanvas??!0,s=e.clearColor??(o?[0,0,0,0]:!1),a=o?1:!1,c=o?0:!1,l=e.colorMask??15,f={viewport:[0,0,i,n]};if(e.colorMask)f.colorMask=l;if(e.scissorRect)f.scissorRect=e.scissorRect;let{shaderModuleProps:u,viewports:d,views:h,onViewportActive:p,clearStack:g=!0}=e,m=e.pass||"unknown",x=this.device.type==="webgpu";if(g)this._lastRenderIndex=-1;let y=[];if(!d.length)return this.device.beginRenderPass({framebuffer:r,parameters:f,clearColor:s,clearDepth:a,clearStencil:c}).end(),this.device.submit(),y;try{for(let _ of d){p?.(_);let v=this._getDrawLayerParams(_,e),w=h&&h[_.id],P=_.subViewports||[_],L=x?P.map((S)=>[S]):[P];for(let S of L){let C=this.device.beginRenderPass({framebuffer:r,parameters:f,clearColor:s,clearDepth:a,clearStencil:c});try{for(let R of S){let N=this._drawLayersInViewport(C,{target:r,canvasContext:t,shaderModuleProps:u,viewport:R,view:w,pass:m,layers:e.layers,isPicking:e.isPicking},v);y.push(N)}}finally{if(C.end(),x)this.device.submit()}s=!1,a=!1,c=!1}}return y}finally{if(!x)this.device.submit()}}_getDrawLayerParams(e,{layers:t,pass:r,isPicking:i=!1,layerFilter:n,cullRect:o,views:s,effects:a,canvasContext:c=this.device.canvasContext,shaderModuleProps:l},f=!1){let u=[],d=Bb(this._lastRenderIndex+1),h={layer:t[0],viewport:e,isPicking:i,renderPass:r,cullRect:o},p={};for(let g=0;g<t.length;g++){let m=t[g],x=this._shouldDrawLayer(m,h,n,p),y={shouldDrawLayer:x};if(x&&!f){y.shouldDrawLayer=!0,y.layerRenderIndex=d(m,x),y.shaderModuleProps=this._getShaderModuleProps(m,a,r,c,l);let _=m.context.device.type==="webgpu"?VC:null;y.layerParameters={..._,...m.context.deck?.props.parameters,...s?.[e.id]?.props.parameters,...this.getLayerParameters(m,g,e)}}u[g]=y}return u}_drawLayersInViewport(e,{layers:t,shaderModuleProps:r,pass:i,target:n,canvasContext:o,viewport:s,view:a,isPicking:c},l){let f=WC(this.device,{canvasContext:o,shaderModuleProps:r,target:n,viewport:s});if(a){let{clear:d,clearColor:h,clearDepth:p,clearStencil:g}=a.props;if(d){let m=[0,0,0,0],x=1,y=0;if(Array.isArray(h)&&!c)m=[...h.slice(0,3),h[3]||255].map((v)=>v/255);else if(h===!1)m=!1;if(p!==void 0)x=p;if(g!==void 0)y=g;this.device.beginRenderPass({framebuffer:n,parameters:{viewport:f,scissorRect:f},clearColor:m,clearDepth:x,clearStencil:y}).end()}}let u={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:f});for(let d=0;d<t.length;d++){let h=t[d],p=l[d],{shouldDrawLayer:g}=p;if(g&&h.props.pickable)u.pickableCount++;if(h.isComposite)u.compositeCount++;if(h.isDrawable&&p.shouldDrawLayer){let{layerRenderIndex:m,shaderModuleProps:x,layerParameters:y}=p;if(u.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,m),x.project)x.project.viewport=s;h.context.renderPass=e;try{h._drawLayer({renderPass:e,shaderModuleProps:x,uniforms:{layerIndex:m},parameters:y})}catch(_){h.raiseError(_,`drawing ${h} to ${i}`)}}}return u}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,r){return null}getLayerParameters(e,t,r){return e.props.parameters}_shouldDrawLayer(e,t,r,i){if(!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let o=e.parent;while(o){if(!o.props.visible||!o.filterSubLayer(t))return!1;t.layer=o,o=o.parent}if(r){let s=t.layer.id;if(!(s in i))i[s]=r(t);if(!i[s])return!1}return e.activateViewport(t.viewport),!0}_getShaderModuleProps(e,t,r,i,n){let o=i.cssToDeviceRatio(),s=e.internalState?.propsInTransition||e.props,a={layer:s,picking:{isActive:!1},project:{viewport:e.context.viewport,devicePixelRatio:o,modelMatrix:s.modelMatrix,coordinateSystem:s.coordinateSystem,coordinateOrigin:s.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(let c of t)Ob(a,c.getShaderModuleProps?.(e,a));for(let c of e.context.defaultShaderModules)if(!(c.name in a))a[c.name]={};return Ob(a,this.getShaderModuleProps(e,t,a),n)}}function Bb(e=0,t={}){let r={},i=(n,o)=>{let s=n.props._offset,a=n.id,c=n.parent&&n.parent.id,l;if(c&&!(c in t))i(n.parent,!1);if(c in r){let f=r[c]=r[c]||Bb(t[c],t);l=f(n,o),r[a]=f}else if(Number.isFinite(s))l=s+(t[c]||0),r[a]=null;else l=e;if(o&&l>=e)e=l+1;return t[a]=l,l};return i}function WC(e,{canvasContext:t=e.canvasContext,shaderModuleProps:r,target:i,viewport:n}){let o=r?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,s]=t.getDrawingBufferSize(),a=i?i.height:s,c=n;return[c.x*o,a-(c.y+c.height)*o,c.width*o,c.height*o]}function Ob(e,...t){for(let r of t)if(r)for(let i in r)if(e[i])Object.assign(e[i],r[i]);else e[i]=r[i];return e}class Va extends dr{constructor(e,t){super(e,t);let r=e.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),i=e.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=e.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[r],depthStencilAttachment:i})}delete(){if(this.fbo)this.fbo.destroy(),this.fbo=null}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(e){let t=this.fbo,r=this.device.canvasContext.cssToDeviceRatio(),i=e.viewports[0],n=i.width*r,o=i.height*r,s=[1,1,1,1];if(n!==t.width||o!==t.height)t.resize({width:n,height:o});super.render({...e,clearColor:s,target:t,pass:"shadow"})}getLayerParameters(e,t,r){return{...e.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal"}}shouldDrawLayer(e){return e.props.shadowEnabled!==!1}getShaderModuleProps(e,t,r){return{shadow:{project:r.project,drawToShadowMap:!0}}}}var jC={color:[255,255,255],intensity:1},kb=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:0.9,direction:[1,-8,-2.5]}],HC=[0,0,0,0.7843137254901961];class go{constructor(e={}){this.id="lighting-effect",this.shadowColor=HC,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(e)}setup(e){this.context=e;let{device:t,deck:r}=e;if(this.shadow&&!this.dummyShadowMap)this._createShadowPasses(t),r._addDefaultShaderModule(ha),this.dummyShadowMap=t.createTexture({width:1,height:1})}setProps(e){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(let t in e){let r=e[t];switch(r.type){case"ambient":this.ambientLight=r;break;case"directional":this.directionalLights.push(r);break;case"point":this.pointLights.push(r);break;default:}}if(this._applyDefaultLights(),this.shadow=this.directionalLights.some((t)=>t.shadow),this.context)this.setup(this.context);this.props=e}preRender({layers:e,layerFilter:t,viewports:r,onViewportActive:i,views:n}){if(!this.shadow)return;this.shadowMatrices=this._calculateMatrices();for(let o=0;o<this.shadowPasses.length;o++)this.shadowPasses[o].render({layers:e,layerFilter:t,viewports:r,onViewportActive:i,views:n,shaderModuleProps:{shadow:{shadowLightId:o,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}getShaderModuleProps(e,t){let r=this.shadow?{project:t.project,shadowMaps:this.shadowPasses.map((o)=>o.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},i={enabled:!0,lights:this._getLights(e)},n=e.props.material;return{shadow:r,lighting:i,phongMaterial:n,gouraudMaterial:n}}cleanup(e){for(let t of this.shadowPasses)t.delete();if(this.shadowPasses.length=0,this.dummyShadowMap)this.dummyShadowMap.destroy(),this.dummyShadowMap=null,e.deck._removeDefaultShaderModule(ha)}_calculateMatrices(){let e=[];for(let t of this.directionalLights){let r=new pe().lookAt({eye:new he(t.direction).negate()});e.push(r)}return e}_createShadowPasses(e){for(let t=0;t<this.directionalLights.length;t++){let r=new Va(e);this.shadowPasses[t]=r}}_applyDefaultLights(){let{ambientLight:e,pointLights:t,directionalLights:r}=this;if(!e&&t.length===0&&r.length===0)this.ambientLight=new Qd(jC),this.directionalLights.push(new Ga(kb[0]),new Ga(kb[1]))}_getLights(e){let t=[];if(this.ambientLight)t.push(this.ambientLight);for(let r of this.pointLights)t.push(r.getProjectedLight({layer:e}));for(let r of this.directionalLights)t.push(r.getProjectedLight({layer:e}));return t}}var YC=new go;function qC(e,t){let r=e.order??1/0,i=t.order??1/0;return r-i}class Wa{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(e){let t=this._defaultEffects;if(!t.find((r)=>r.id===e.id)){let r=t.findIndex((i)=>qC(i,e)>0);if(r<0)t.push(e);else t.splice(r,0,e);e.setup(this._context),this._setEffects(this.effects)}}setProps(e){if("effects"in e){if(!J(e.effects,this.effects,1))this._setEffects(e.effects)}}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;if(e.clearRedrawFlags)this._needsRedraw=!1;return t}getEffects(){return this._resolvedEffects}_setEffects(e){let t={};for(let i of this.effects)t[i.id]=i;let r=[];for(let i of e){let n=t[i.id],o=i;if(n&&n!==i)if(n.setProps)n.setProps(i.props),o=n;else n.cleanup(this._context);else if(!n)i.setup(this._context);r.push(o),delete t[i.id]}for(let i in t)t[i].cleanup(this._context);if(this.effects=r,this._resolvedEffects=r.concat(this._defaultEffects),!e.some((i)=>i instanceof go))this._resolvedEffects.push(YC);this._needsRedraw="effects changed"}finalize(){for(let e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}}class ja extends dr{shouldDrawLayer(e){let{operation:t}=e.props;return t.includes("draw")||t.includes("terrain")}render(e){return this._render(e)}}var ZC={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"};class Hi extends dr{constructor(){super(...arguments);this._colorEncoderState=null}render(e){if("pickingFBO"in e)return this._drawPickingBuffer(e);return{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:r,viewports:i,onViewportActive:n,pickingFBO:o,deviceRect:{x:s,y:a,width:c,height:l},cullRect:f,effects:u,pass:d="picking",pickZ:h,canvasContext:p,shaderModuleProps:g,clearColor:m}){this.pickZ=h;let x=this._resetColorEncoder(h),y=[s,a,c,l],_=super._render({target:o,layers:e,layerFilter:t,views:r,viewports:i,onViewportActive:n,cullRect:f,effects:u?.filter((w)=>w.useInPicking),pass:d,canvasContext:p,isPicking:!0,shaderModuleProps:g,clearColor:m??[0,0,0,0],colorMask:15,scissorRect:y});return this._colorEncoderState=null,{decodePickingColor:x&&XC.bind(null,x),stats:_}}shouldDrawLayer(e){let{pickable:t,operation:r}=e.props;return t&&r.includes("draw")||r.includes("terrain")||r.includes("mask")}getShaderModuleProps(e,t,r){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:e.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,r){let i={...e.props.parameters},{pickable:n,operation:o}=e.props;if(!this._colorEncoderState)i.blend=!1;else if(n&&o.includes("draw")){if(Object.assign(i,ZC),i.blend=!0,this.device.type==="webgpu")i.blendConstant=Db(this._colorEncoderState,e,r);else i.blendColor=Db(this._colorEncoderState,e,r);if(o.includes("terrain")&&e.state?._hasPickingCover)i.blendAlphaSrcFactor="one"}else if(o.includes("terrain"))i.blend=!1;return i}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}}function Db(e,t,r){let{byLayer:i,byAlpha:n}=e,o,s=i.get(t);if(s)s.viewports.push(r),o=s.a;else if(o=i.size+1,o<=255)s={a:o,layer:t,viewports:[r]},i.set(t,s),n[o]=s;else I.warn("Too many pickable layers, only picking the first 255")(),o=0;return[0,0,0,o/255]}function XC(e,t){let r=e.byAlpha[t[3]];return r&&{pickedLayer:r.layer,pickedViewports:r.viewports,pickedObjectIndex:r.layer.decodePickingColor(t)}}var KC="deckRenderer.renderLayers";class Ha{constructor(e,t={}){this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new ja(e),this.pickLayersPass=new Hi(e),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){if(this.layerFilter!==e.layerFilter)this.layerFilter=e.layerFilter,this._needsRedraw="layerFilter changed";if(this.drawPickingColors!==e.drawPickingColors)this.drawPickingColors=e.drawPickingColors,this._needsRedraw="drawPickingColors changed"}renderLayers(e){let t=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,r={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...e};if(!e.viewports.length){let s=t.render(r),a="stats"in s?s.stats:s;this._updateStats(a);return}if(r.effects)this._preRender(r.effects,r);let i=this.lastPostProcessEffect?this.renderBuffers[0]:r.target;if(this.lastPostProcessEffect)r.clearColor=[0,0,0,0],r.clearCanvas=!0;let n=t.render({...r,target:i}),o="stats"in n?n.stats:n;if(r.effects){if(this.lastPostProcessEffect)r.clearCanvas=e.clearCanvas===void 0?!0:e.clearCanvas;this._postRender(r.effects,r)}this.renderCount++,Q(KC,this,o,e),this._updateStats(o)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;if(e.clearRedrawFlags)this._needsRedraw=!1;return t}finalize(){let{renderBuffers:e}=this;for(let t of e)t.delete();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:r}of e)t+=r;this.stats.get("Layers rendered").addCount(t)}_preRender(e,t){this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{};for(let r of e)if(t.preRenderStats[r.id]=r.preRender(t),r.postRender)this.lastPostProcessEffect=r.id;if(this.lastPostProcessEffect)this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){let{renderBuffers:t}=this,r=e.getDrawingBufferSize(),[i,n]=r;if(t.length===0)[0,1].map((o)=>{let s=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:i,height:n});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${o}`,colorAttachments:[s]}))});for(let o of t)o.resize(r)}_postRender(e,t){let{renderBuffers:r}=this,i=t.target??t.canvasContext?.getCurrentFramebuffer()??t.target,n={...t,inputBuffer:r[0],swapBuffer:r[1]};for(let o of e)if(o.postRender){n.target=o.id===this.lastPostProcessEffect?i:void 0;let s=o.postRender(n);n.inputBuffer=s,n.swapBuffer=s===r[0]?r[1]:r[0]}}}O();var QC={pickedColor:null,pickedObjectIndex:-1};function Jd({pickedColors:e,decodePickingColor:t,deviceX:r,deviceY:i,deviceRadius:n,deviceRect:o}){let{x:s,y:a,width:c,height:l}=o,f=n*n,u=-1,d=0;for(let h=0;h<l;h++){let p=h+a-i,g=p*p;if(g>f)d+=4*c;else for(let m=0;m<c;m++){if(e[d+3]-1>=0){let y=m+s-r,_=y*y+g;if(_<=f)f=_,u=d}d+=4}}if(u>=0){let h=e.slice(u,u+4),p=t(h);if(p){let g=Math.floor(u/4/c),m=u/4-g*c;return{...p,pickedColor:h,pickedX:s+m,pickedY:a+g}}I.error("Picked non-existent layer. Is picking buffer corrupt?")()}return QC}function eh({pickedColors:e,decodePickingColor:t}){let r=new Map;if(e){for(let i=0;i<e.length;i+=4)if(e[i+3]-1>=0){let o=e.slice(i,i+4),s=o.join(",");if(!r.has(s)){let a=t(o);if(a)r.set(s,{...a,color:o});else I.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(r.values())}function Ya({pickInfo:e,viewports:t,pixelRatio:r,x:i,y:n,z:o}){let s=t[0];if(t.length>1)s=JC(e?.pickedViewports||t,{x:i,y:n});let a;if(s){let c=[i-s.x,n-s.y];if(o!==void 0)c[2]=o;a=s.unproject(c)}return{color:null,layer:null,viewport:s,index:-1,picked:!1,x:i,y:n,pixel:[i,n],coordinate:a,devicePixel:e&&"pickedX"in e?[e.pickedX,e.pickedY]:void 0,pixelRatio:r}}function th(e){let{pickInfo:t,lastPickedInfo:r,mode:i,layers:n}=e,{pickedColor:o,pickedLayer:s,pickedObjectIndex:a}=t,c=s?[s]:[];if(i==="hover"){let{index:u,layerId:d}=r,h=s?s.props.id:null;if(h!==d||a!==u){if(h!==d){let p=n.find((g)=>g.props.id===d);if(p)c.unshift(p)}r.layerId=h,r.index=a,r.info=null}}let l=Ya(e),f=new Map;return f.set(null,l),c.forEach((u)=>{let d={...l};if(u===s)d.color=o,d.index=a,d.picked=!0;d=qa({layer:u,info:d,mode:i});let h=d.layer;if(u===s&&i==="hover")r.info=d;if(f.set(h.id,d),i==="hover")h.updateAutoHighlight(d)}),f}function qa({layer:e,info:t,mode:r}){while(e&&t){let i=t.layer||null;t.sourceLayer=i,t.layer=e,t=e.getPickingInfo({info:t,mode:r,sourceLayer:i}),e=e.parent}return t}function JC(e,t){for(let r=e.length-1;r>=0;r--){let i=e[r];if(i.containsPixel(t))return i}return e[0]}class Za{constructor(e,t={}){this._pickable=!0,this.device=e,this.stats=t.stats,this.pickLayersPass=new Hi(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){if("layerFilter"in e)this.layerFilter=e.layerFilter;if("_pickable"in e)this._pickable=e._pickable}finalize(){if(this.pickingFBO)this.pickingFBO.destroy();if(this.depthFBO)this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:r,viewports:i},n=this.lastPickedInfo.info){let o=n&&n.layer&&n.layer.id,s=n&&n.viewport&&n.viewport.id,a=o?r.find((u)=>u.id===o):null,c=s&&i.find((u)=>u.id===s)||i[0],l=c&&c.unproject([e-c.x,t-c.y]);return{...n,...{x:e,y:t,viewport:c,coordinate:l,layer:a}}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let i=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:z.RENDER_ATTACHMENT|z.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[i],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){let n=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:z.RENDER_ATTACHMENT|z.COPY_SRC}),o=this.device.createFramebuffer({colorAttachments:[n],depthStencilAttachment:"depth16unorm"});this.depthFBO=o}}let[t,r]=e.getDrawingBufferSize();this.pickingFBO?.resize({width:t,height:r}),this.depthFBO?.resize({width:t,height:r})}_getPickable(e){if(this._pickable===!1)return null;let t=e.filter((r)=>this.pickLayersPass.shouldDrawLayer(r)&&!r.isComposite);return t.length?t:null}async _pickClosestObjectAsync({layers:e,views:t,viewports:r,x:i,y:n,radius:o=0,depth:s=1,mode:a="query",unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:u}){let d=l.cssToDeviceRatio(),h=this._getPickable(e);if(!h||r.length===0)return{result:[],emptyInfo:Ya({viewports:r,x:i,y:n,pixelRatio:d})};this._resizeBuffer(l);let p=l.cssToDevicePixels([i,n],!0),g=[p.x+Math.floor(p.width/2),p.y+Math.floor(p.height/2)],m=Math.round(o*d),{width:x,height:y}=this.pickingFBO,_=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:m,deviceWidth:x,deviceHeight:y}),v={x:i-o,y:n-o,width:o*2+1,height:o*2+1},w,P=[],L=new Set;for(let S=0;S<s;S++){let C;if(_){let M=await this._drawAndSampleAsync({layers:h,views:t,viewports:r,onViewportActive:f,deviceRect:_,cullRect:v,effects:u,pass:`picking:${a}`,canvasContext:l});C=Jd({...M,deviceX:g[0],deviceY:g[1],deviceRadius:m,deviceRect:_})}else C={pickedColor:null,pickedObjectIndex:-1};let R,N=this._getDepthLayers(C,h,c);if(N.length>0){let{pickedColors:M}=await this._drawAndSampleAsync({layers:N,views:t,viewports:r,onViewportActive:f,deviceRect:{x:C.pickedX??g[0],y:C.pickedY??g[1],width:1,height:1},cullRect:v,effects:u,pass:`picking:${a}:z`,canvasContext:l},!0);if(M[3])R=M[0]}if(C.pickedLayer&&S+1<s)L.add(C.pickedLayer),C.pickedLayer.disablePickingIndex(C.pickedObjectIndex);w=th({pickInfo:C,lastPickedInfo:this.lastPickedInfo,mode:a,layers:h,viewports:r,x:i,y:n,z:R,pixelRatio:d});for(let M of w.values())if(M.layer)P.push(M);if(!C.pickedColor)break}for(let S of L)S.restorePickingColors();return{result:P,emptyInfo:w.get(null)}}_pickClosestObject({layers:e,views:t,viewports:r,x:i,y:n,radius:o=0,depth:s=1,mode:a="query",unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:u}){let d=l.cssToDeviceRatio(),h=this._getPickable(e);if(!h||r.length===0)return{result:[],emptyInfo:Ya({viewports:r,x:i,y:n,pixelRatio:d})};this._resizeBuffer(l);let p=l.cssToDevicePixels([i,n],!0),g=[p.x+Math.floor(p.width/2),p.y+Math.floor(p.height/2)],m=Math.round(o*d),{width:x,height:y}=this.pickingFBO,_=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:m,deviceWidth:x,deviceHeight:y}),v={x:i-o,y:n-o,width:o*2+1,height:o*2+1},w,P=[],L=new Set;for(let S=0;S<s;S++){let C;if(_){let M=this._drawAndSample({layers:h,views:t,viewports:r,onViewportActive:f,deviceRect:_,cullRect:v,effects:u,pass:`picking:${a}`,canvasContext:l});C=Jd({...M,deviceX:g[0],deviceY:g[1],deviceRadius:m,deviceRect:_})}else C={pickedColor:null,pickedObjectIndex:-1};let R,N=this._getDepthLayers(C,h,c);if(N.length>0){let{pickedColors:M}=this._drawAndSample({layers:N,views:t,viewports:r,onViewportActive:f,deviceRect:{x:C.pickedX??g[0],y:C.pickedY??g[1],width:1,height:1},cullRect:v,effects:u,pass:`picking:${a}:z`,canvasContext:l},!0);if(M[3])R=M[0]}if(C.pickedLayer&&S+1<s)L.add(C.pickedLayer),C.pickedLayer.disablePickingIndex(C.pickedObjectIndex);w=th({pickInfo:C,lastPickedInfo:this.lastPickedInfo,mode:a,layers:h,viewports:r,x:i,y:n,z:R,pixelRatio:d});for(let M of w.values())if(M.layer)P.push(M);if(!C.pickedColor)break}for(let S of L)S.restorePickingColors();return{result:P,emptyInfo:w.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:r,x:i,y:n,width:o=1,height:s=1,mode:a="query",maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:u}){let d=this._getPickable(e);if(!d||r.length===0)return[];this._resizeBuffer(l);let h=l.cssToDeviceRatio(),p=l.cssToDevicePixels([i,n],!0),g=p.x,m=p.y+p.height,x=l.cssToDevicePixels([i+o,n+s],!0),y=x.x+x.width,_=x.y,v={x:g,y:_,width:y-g,height:m-_},w=await this._drawAndSampleAsync({layers:d,views:t,viewports:r,onViewportActive:f,deviceRect:v,cullRect:{x:i,y:n,width:o,height:s},effects:u,pass:`picking:${a}`,canvasContext:l}),P=eh(w),L=new Map,S=[],C=Number.isFinite(c);for(let R=0;R<P.length;R++){if(C&&S.length>=c)break;let N=P[R],M={color:N.pickedColor,layer:null,index:N.pickedObjectIndex,picked:!0,x:i,y:n,pixelRatio:h};M=qa({layer:N.pickedLayer,info:M,mode:a});let U=M.layer.id;if(!L.has(U))L.set(U,new Set);let F=L.get(U),W=M.object??M.index;if(!F.has(W))F.add(W),S.push(M)}return S}_pickVisibleObjects({layers:e,views:t,viewports:r,x:i,y:n,width:o=1,height:s=1,mode:a="query",maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:u}){let d=this._getPickable(e);if(!d||r.length===0)return[];this._resizeBuffer(l);let h=l.cssToDeviceRatio(),p=l.cssToDevicePixels([i,n],!0),g=p.x,m=p.y+p.height,x=l.cssToDevicePixels([i+o,n+s],!0),y=x.x+x.width,_=x.y,v={x:g,y:_,width:y-g,height:m-_},w=this._drawAndSample({layers:d,views:t,viewports:r,onViewportActive:f,deviceRect:v,cullRect:{x:i,y:n,width:o,height:s},effects:u,pass:`picking:${a}`,canvasContext:l}),P=eh(w),L=new Map,S=[],C=Number.isFinite(c);for(let R=0;R<P.length;R++){if(C&&S.length>=c)break;let N=P[R],M={color:N.pickedColor,layer:null,index:N.pickedObjectIndex,picked:!0,x:i,y:n,pixelRatio:h};M=qa({layer:N.pickedLayer,info:M,mode:a});let U=M.layer.id;if(!L.has(U))L.set(U,new Set);let F=L.get(U),W=M.object??M.index;if(!F.has(W))F.add(W),S.push(M)}return S}async _drawAndSampleAsync({layers:e,views:t,viewports:r,onViewportActive:i,deviceRect:n,cullRect:o,effects:s,pass:a,canvasContext:c},l=!1){let f=l?this.depthFBO:this.pickingFBO,u={layers:e,layerFilter:this.layerFilter,views:t,viewports:r,onViewportActive:i,pickingFBO:f,deviceRect:n,cullRect:o,effects:s,pass:a,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let v of s)if(v.useInPicking)u.preRenderStats[v.id]=v.preRender(u);let{decodePickingColor:d,stats:h}=this.pickLayersPass.render(u);this._updateStats(h);let{x:p,y:g,width:m,height:x}=n,y=f.colorAttachments[0]?.texture;if(!y)throw Error("Picking framebuffer color attachment is missing");let _=await this._readTextureDataAsync(y,{x:p,y:g,width:m,height:x},l?Float32Array:Uint8Array);if(!l){let v=!1;for(let w=3;w<_.length;w+=4)if(_[w]!==0){v=!0;break}if(!v&&_.length>0)I.warn("Async pick readback returned only zero alpha values",{deviceRect:n,bytes:Array.from(_.subarray(0,Math.min(_.length,16)))})()}return{pickedColors:_,decodePickingColor:d}}async _readTextureDataAsync(e,t,r){let{width:i,height:n}=t,o=e.computeMemoryLayout(t),s=this.device.createBuffer({byteLength:o.byteLength,usage:B.COPY_DST|B.MAP_READ});try{e.readBuffer(t,s);let a=await s.readAsync(0,o.byteLength),c=r.BYTES_PER_ELEMENT;if(o.bytesPerRow%c!==0)throw Error(`Texture readback row stride ${o.bytesPerRow} is not aligned to ${c}-byte elements.`);let l=new r(a.buffer,a.byteOffset,o.byteLength/c),f=i*4,u=o.bytesPerRow/c;if(u<f)throw Error(`Texture readback row stride ${u} is smaller than packed row length ${f}.`);let d=new r(i*n*4);for(let h=0;h<n;h++){let p=h*u;d.set(l.subarray(p,p+f),h*f)}return d}finally{s.destroy()}}_drawAndSample({layers:e,views:t,viewports:r,onViewportActive:i,deviceRect:n,cullRect:o,effects:s,pass:a,canvasContext:c},l=!1){let f=l?this.depthFBO:this.pickingFBO,u={layers:e,layerFilter:this.layerFilter,views:t,viewports:r,onViewportActive:i,pickingFBO:f,deviceRect:n,cullRect:o,effects:s,pass:a,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let _ of s)if(_.useInPicking)u.preRenderStats[_.id]=_.preRender(u);let{decodePickingColor:d,stats:h}=this.pickLayersPass.render(u);this._updateStats(h);let{x:p,y:g,width:m,height:x}=n,y=new(l?Float32Array:Uint8Array)(m*x*4);return this.device.readPixelsToArrayWebGL(f,{sourceX:p,sourceY:g,sourceWidth:m,sourceHeight:x,target:y}),{pickedColors:y,decodePickingColor:d}}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:r}of e)t+=r;this.stats.get("Layers picked").addCount(t)}_getDepthLayers(e,t,r){if(!r||!this.depthFBO)return[];let{pickedLayer:i}=e,n=i?.state?.terrainDrawMode==="drape";if(i&&!n)return[i];return t.filter((o)=>o.props.operation.includes("terrain"))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:r,deviceWidth:i,deviceHeight:n}){let o=Math.max(0,e-r),s=Math.max(0,t-r),a=Math.min(i,e+r+1)-o,c=Math.min(n,t+r+1)-s;if(a<=0||c<=0)return null;return{x:o,y:s,width:a,height:c}}}var eM={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},tM="top-left",Nb="root";class rh{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t?.classList.add("deck-widget-container"),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!J(e.widgets,this.widgets,1)){let t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(let e of this.getWidgets())this._removeWidget(e);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(let e in this.containers)this.containers[e].remove()}addDefault(e){if(!this.defaultWidgets.find((t)=>t.id===e.id))this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets)}onRedraw({viewports:e,layers:t}){let r=e.reduce((i,n)=>(i[n.id]=n,i),{});for(let i of this.getWidgets()){let{viewId:n}=i;if(n){let o=r[n];if(o){if(i.onViewportChange)i.onViewportChange(o);i.onRedraw?.({viewports:[o],layers:t})}}else{if(i.onViewportChange)for(let o of e)i.onViewportChange(o);i.onRedraw?.({viewports:e,layers:t})}}this.lastViewports=r,this._updateContainers()}onHover(e,t){for(let r of this.getWidgets()){let{viewId:i}=r;if(!i||i===e.viewport?.id)r.onHover?.(e,t)}}getCanvasBounds(e){let r=this.deck?.getCanvas?.()?.getBoundingClientRect(),i=this.parentElement?.getBoundingClientRect(),n=this.deck?.getCanvasContext?.(e?.id);if(n&&i){n.updatePosition();let[o,s]=n.getPosition(),[a,c]=n.getCSSSize();return{x:o-i.left,y:s-i.top,width:a,height:c}}return{x:r&&i?r.left-i.left:0,y:r&&i?r.top-i.top:0,width:r?.width||this.deck?.width||0,height:r?.height||this.deck?.height||0}}onEvent(e,t){let r=fi[t.type];if(!r)return;for(let i of this.getWidgets()){let{viewId:n}=i;if(!n||n===e.viewport?.id)i[r]?.(e,t)}}_setWidgets(e){let t={};for(let r of this.resolvedWidgets)t[r.id]=r;this.resolvedWidgets.length=0;for(let r of this.defaultWidgets)t[r.id]=null,this.resolvedWidgets.push(r);for(let r of e){let i=t[r.id];if(!i)this._addWidget(r);else if(i.viewId!==r.viewId||i.placement!==r.placement)this._removeWidget(i),this._addWidget(r);else if(r!==i)i.setProps(r.props),r=i;t[r.id]=null,this.resolvedWidgets.push(r)}for(let r in t){let i=t[r];if(i)this._removeWidget(i)}this.widgets=e}_addWidget(e){let{viewId:t=null,placement:r=tM}=e,i=e.props._container??t;if(e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement)this._getContainer(i,r).append(e.rootElement);e.updateHTML()}_removeWidget(e){if(e.onRemove?.(),e.rootElement)e.rootElement.remove();e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){if(e&&typeof e!=="string")return e;let r=e||Nb,i=this.containers[r];if(!i)i=document.createElement("div"),i.style.pointerEvents="none",i.style.position="absolute",i.style.overflow="hidden",this.parentElement?.append(i),this.containers[r]=i;let n=i.querySelector(`.${t}`);if(!n)n=globalThis.document.createElement("div"),n.className=t,n.style.position="absolute",n.style.zIndex="2",Object.assign(n.style,eM[t]),i.append(n);return n}_updateContainers(){for(let e in this.containers){let t=this.lastViewports[e]||null,r=e===Nb||t,i=this.containers[e];if(r){let n=this._getContainerBounds(t);i.style.display="block",i.style.left=`${n.x}px`,i.style.top=`${n.y}px`,i.style.width=`${n.width}px`,i.style.height=`${n.height}px`}else i.style.display="none"}}_getContainerBounds(e){if(!e)return{x:0,y:0,width:this.parentElement?.clientWidth||this.deck.width,height:this.parentElement?.clientHeight||this.deck.height};let t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}}function ih(e,t){if(t)Object.entries(t).map(([r,i])=>{if(r.startsWith("--"))e.style.setProperty(r,i);else e.style[r]=i})}function Fb(e,t){if(t)Object.keys(t).map((r)=>{if(r.startsWith("--"))e.style.removeProperty(r);else e.style[r]=""})}class mo{constructor(e){this.viewId=null,this.props={...this.constructor.defaultProps,...e},this.id=this.props.id}setProps(e){let t=this.props,r=this.rootElement;if(r&&t.className!==e.className){if(t.className)r.classList.remove(t.className);if(e.className)r.classList.add(e.className)}if(r&&!J(t.style,e.style,1))Fb(r,t.style),ih(r,e.style);Object.assign(this.props,e),this.updateHTML()}updateHTML(){if(this.rootElement)this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map((e)=>e.id)??[]}getViewState(e){return this.deck?.viewManager?.getViewState(e)||{}}setViewState(e,t){this.deck?._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){let e=["deck-widget",this.className,this.props.className],t=document.createElement("div");return e.filter((r)=>typeof r==="string"&&r.length>0).forEach((r)=>t.classList.add(r)),ih(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}}mo.defaultProps={id:"widget",style:{},_container:null,className:""};var rM={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"};class Xa extends mo{constructor(e={}){super(e);this.id="default-tooltip",this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(e)}onCreateRootElement(){let e=document.createElement("div");return e.className=this.className,Object.assign(e.style,rM),e}onRenderHTML(e){}onViewportChange(e){if(this.isVisible&&e.id===this.lastViewport?.id&&!e.equals(this.lastViewport))this.setTooltip(null);this.lastViewport=e}onHover(e){let{deck:t}=this,r=t&&t.props.getTooltip;if(!r)return;let i=r(e),n=this.widgetManager?.getCanvasBounds(e.viewport),o=e.x+(n?.x||0),s=e.y+(n?.y||0);this.setTooltip(i,o,s)}setTooltip(e,t,r){let i=this.rootElement;if(!i)return;if(typeof e==="string")i.innerText=e;else if(!e){this.isVisible=!1,i.style.display="none";return}else{if(e.text)i.innerText=e.text;if(e.html)i.innerHTML=e.html;if(e.className)i.className=e.className}if(this.isVisible=!0,i.style.display="block",i.style.transform=`translate(${t}px, ${r}px)`,e&&typeof e==="object"&&"style"in e)Object.assign(i.style,e.style)}}Xa.defaultProps={...mo.defaultProps};class Ka{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(let e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){let t=this._normalizeCanvasList(e.canvases),r={},i=[],n=new Map;for(let{canvas:s}of t){let a=this._getEventRoot(s);n.set(a,(n.get(a)||0)+1)}for(let{id:s,canvas:a}of t){let c=this._getEventRoot(a),l=n.get(c)===1?c:a,f=this.targets[s];if(!f||f.device!==e.device||f.canvas!==a||f.eventRoot!==l){f?.eventManager.destroy(),f?.presentationContext.destroy();let u=e.device.createPresentationContext({id:s,canvas:a,useDevicePixels:e.useDevicePixels,autoResize:!0});f={id:s,device:e.device,canvas:a,eventRoot:l,presentationContext:u,eventManager:this._createEventManager(l)}}this._eventRootToCanvasId.set(l,s),this._eventRootToCanvasId.set(a,s),r[s]=f,i.push(s)}for(let[s,a]of Object.entries(this.targets))if(!r[s])a.eventManager.destroy(),a.presentationContext.destroy();this.targets=r,this.order=i;let o=Object.fromEntries(Object.entries(r).map(([s,a])=>[s,a.eventManager]));if(!this._haveSameEventManagers(o))this.eventManagers=o}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||fr]||null}_normalizeCanvasList(e=[]){let t=new Set;return e.map((r,i)=>{let n,o;if(typeof r==="string")n=document.getElementById(r),V(n,`Canvas with id ${r} not found`),o=r;else n=r,o=n.id||`deckgl-canvas-${i}`;return V(!t.has(o),`Duplicate canvas id ${o}`),t.add(o),{id:o,canvas:n}})}_haveSameEventManagers(e){let t=Object.keys(e),r=Object.keys(this.eventManagers);return t.length===r.length&&t.every((i)=>e[i]===this.eventManagers[i])}}var zb="4.5.2";function _o(e,t){if(!e)throw Error(t||"loader assertion failed.")}var St={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},iM=St.self||St.window||St.global||{},nM=St.window||St.self||St.global||{},oM=St.global||St.self||St.window||{},sM=St.document||{};var nh=Boolean(typeof process!=="object"||String(process)!=="[object process]"||!0);var Ub=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version),aM=Ub&&parseFloat(Ub[1])||0;var cM=globalThis.loaders?.parseImageNode,oh=typeof Image<"u",sh=typeof ImageBitmap<"u",lM=Boolean(cM),ah=nh?!0:lM;function Gb(e){switch(e){case"auto":return sh||oh||ah;case"imagebitmap":return sh;case"image":return oh;case"data":return ah;default:throw Error(`@loaders.gl/images: image ${e} not supported in this environment`)}}function $b(){if(sh)return"imagebitmap";if(oh)return"image";if(ah)return"data";throw Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function fM(e){let t=uM(e);if(!t)throw Error("Not an image");return t}function Vb(e){switch(fM(e)){case"data":return e;case"image":case"imagebitmap":let t=document.createElement("canvas"),r=t.getContext("2d");if(!r)throw Error("getImageData");return t.width=e.width,t.height=e.height,r.drawImage(e,0,0),r.getImageData(0,0,e.width,e.height);default:throw Error("getImageData")}}function uM(e){if(typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return"imagebitmap";if(typeof Image<"u"&&e instanceof Image)return"image";if(e&&typeof e==="object"&&e.data&&e.width&&e.height)return"data";return null}var dM=/^data:image\/svg\+xml/,hM=/\.svg((\?|#).*)?$/;function Qa(e){return e&&(dM.test(e)||hM.test(e))}function Wb(e,t){if(Qa(t)){let i=new TextDecoder().decode(e);try{if(typeof unescape==="function"&&typeof encodeURIComponent==="function")i=unescape(encodeURIComponent(i))}catch(o){throw Error(o.message)}return`data:image/svg+xml;base64,${btoa(i)}`}return ch(e,t)}function ch(e,t){if(Qa(t))throw Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(e)])}async function Ja(e,t,r){let i=Wb(e,r),n=self.URL||self.webkitURL,o=typeof i!=="string"&&n.createObjectURL(i);try{return await pM(o||i,t)}finally{if(o)n.revokeObjectURL(o)}}async function pM(e,t){let r=new Image;if(r.src=e,t.image&&t.image.decode&&r.decode)return await r.decode(),r;return await new Promise((i,n)=>{try{r.onload=()=>i(r),r.onerror=(o)=>{let s=o instanceof Error?o.message:"error";n(Error(s))}}catch(o){n(o)}})}var jb=!0;async function Hb(e,t,r){let i;if(Qa(r))i=await Ja(e,t,r);else i=ch(e,r);let n=t&&t.imagebitmap;return await gM(i,n)}async function gM(e,t=null){if(mM(t)||!jb)t=null;if(t)try{return await createImageBitmap(e,t)}catch(r){console.warn(r),jb=!1}return await createImageBitmap(e)}function mM(e){if(!e)return!0;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function Yb(e){if(!bM(e,"ftyp",4))return null;if((e[8]&96)===0)return null;return _M(e)}function _M(e){switch(yM(e,8,12).replace("\x00"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function yM(e,t,r){return String.fromCharCode(...e.slice(t,r))}function xM(e){return[...e].map((t)=>t.charCodeAt(0))}function bM(e,t,r=0){let i=xM(t);for(let n=0;n<i.length;++n)if(i[n]!==e[n+r])return!1;return!0}var Tt=!1,yo=!0;function ec(e){let t=xo(e);return wM(t)||SM(t)||EM(t)||PM(t)||vM(t)}function vM(e){let t=new Uint8Array(e instanceof DataView?e.buffer:e),r=Yb(t);if(!r)return null;return{mimeType:r.mimeType,width:0,height:0}}function wM(e){let t=xo(e);if(!(t.byteLength>=24&&t.getUint32(0,Tt)===2303741511))return null;return{mimeType:"image/png",width:t.getUint32(16,Tt),height:t.getUint32(20,Tt)}}function EM(e){let t=xo(e);if(!(t.byteLength>=10&&t.getUint32(0,Tt)===1195984440))return null;return{mimeType:"image/gif",width:t.getUint16(6,yo),height:t.getUint16(8,yo)}}function PM(e){let t=xo(e);if(!(t.byteLength>=14&&t.getUint16(0,Tt)===16973&&t.getUint32(2,yo)===t.byteLength))return null;return{mimeType:"image/bmp",width:t.getUint32(18,yo),height:t.getUint32(22,yo)}}function SM(e){let t=xo(e);if(!(t.byteLength>=3&&t.getUint16(0,Tt)===65496&&t.getUint8(2)===255))return null;let{tableMarkers:i,sofMarkers:n}=TM(),o=2;while(o+9<t.byteLength){let s=t.getUint16(o,Tt);if(n.has(s))return{mimeType:"image/jpeg",height:t.getUint16(o+5,Tt),width:t.getUint16(o+7,Tt)};if(!i.has(s))return null;o+=2,o+=t.getUint16(o,Tt)}return null}function TM(){let e=new Set([65499,65476,65484,65501,65534]);for(let r=65504;r<65520;++r)e.add(r);return{tableMarkers:e,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function xo(e){if(e instanceof DataView)return e;if(ArrayBuffer.isView(e))return new DataView(e.buffer);if(e instanceof ArrayBuffer)return new DataView(e);throw Error("toDataView")}async function qb(e,t){let{mimeType:r}=ec(e)||{},i=globalThis.loaders?.parseImageNode;return _o(i),await i(e,r)}async function Zb(e,t,r){t=t||{};let n=(t.image||{}).type||"auto",{url:o}=r||{},s=LM(n),a;switch(s){case"imagebitmap":a=await Hb(e,t,o);break;case"image":a=await Ja(e,t,o);break;case"data":a=await qb(e,t);break;default:_o(!1)}if(n==="data")a=Vb(a);return a}function LM(e){switch(e){case"auto":case"data":return $b();default:return Gb(e),e}}var AM=["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],CM=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],MM={image:{type:"auto",decode:!0}},lh={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:zb,mimeTypes:CM,extensions:AM,parse:Zb,tests:[(e)=>Boolean(ec(new DataView(e)))],options:MM};function IM(e){let t=e[0],r=e[e.length-1];return t==="{"&&r==="}"||t==="["&&r==="]"}var Xb={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:IM,parseTextSync:JSON.parse};function RM(){let t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!=="9.4.0")throw Error(`deck.gl - multiple versions detected: ${t} vs 9.4.0`);if(!t)I.log(1,"deck.gl 9.4.0")(),globalThis.deck={...globalThis.deck,VERSION:"9.4.0",version:"9.4.0",log:I,_registerLoggers:wx},Fd([Xb,[lh,{imagebitmap:{premultiplyAlpha:"none"}}]]);return"9.4.0"}var Kb=RM();O();wc();H();H();xn();function Wt(){}var VI=({isDragging:e})=>e?"grabbing":"grab",bv={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:Wt,onWebGLInitialized:Wt,onResize:Wt,onViewStateChange:Wt,onInteractionStateChange:Wt,onBeforeRender:Wt,onAfterRender:Wt,onLoad:Wt,onError:(e)=>I.error(e.message,e.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:VI,getTooltip:null,debug:!1,drawPickingColors:!1};class Pc{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new Je({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new Ka({createEventManager:(i)=>this._createEventManager(i),getEventRoot:(i)=>this._getEventRoot(i)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=(i)=>{let{_pickRequest:n}=this,o=this._getCanvasIdFromEvent(i);if(i.type==="pointerleave")n.x=-1,n.y=-1,n.radius=0,n.canvasId=o;else if(i.leftButton||i.rightButton)return;else{let s=i.offsetCenter;if(!s)return;n.x=s.x,n.y=s.y,n.radius=this.props.pickingRadius,n.canvasId=o}if(this.layerManager)this.layerManager.context.mousePosition={x:n.x,y:n.y};n.event=i},this._onEvent=(i)=>{let n=fi[i.type],o=i.offsetCenter,s=this._getCanvasIdFromEvent(i);if(!n||!o||!this.layerManager)return;let a=this.layerManager.getLayers(),c=this._getInternalPickingMode();if(!c)return;if(c==="sync"){let f=i.type==="click"&&this._shouldUnproject3D(a)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(o.x,o.y,{unproject3D:!0,canvasId:s},a))):this._getLastPointerDownPickingInfo(o.x,o.y,s,a);this._dispatchPickingEvent(f,i);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(o.x,o.y,s,a))).then((f)=>{this._dispatchPickingEvent(f,i)}).catch((f)=>this.props.onError?.(f))},this._onPointerDown=(i)=>{let n=i.offsetCenter,o=this._getCanvasIdFromEvent(i);if(!n)return;let s=this._getInternalPickingMode();if(!s)return;let a=this.layerManager?.getLayers()||[],c=++this._pointerDownPickSequence;if(s==="sync"){let f=this._pickPointSync({x:n.x,y:n.y,canvasId:o,radius:this.props.pickingRadius}),u=this._getFirstPickedInfo(f);this._lastPointerDownInfo=u,this._lastPointerDownInfoPromise=Promise.resolve(u);return}let l=this._pickPointAsync(this._getPointPickOptions(n.x,n.y,{canvasId:o},a)).then((f)=>this._getFirstPickedInfo(f)).then((f)=>{if(c===this._pointerDownPickSequence)this._lastPointerDownInfo=f;return f}).catch((f)=>{this.props.onError?.(f);let u=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(n.x,n.y,o,a):{};if(c===this._pointerDownPickSequence)this._lastPointerDownInfo=u;return u});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=l};let t=e;if(this.props={...bv,...e},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState)I.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")();if(this.viewState=this.props.initialViewState,e.device)this.device=e.device,this._setDeviceCanvasContext(e.device);let r=this.device;if(!r&&e.gl){if(e.gl instanceof WebGLRenderingContext)I.error("WebGL1 context not supported.")();r=Ao.attach(e.gl,{_cacheShaders:!0,_cachePipelines:!0,...this.props.deviceProps})}if(!r)r=this._createDevice(e);if(this.animationLoop=this._createAnimationLoop(r,e),this.setProps(t),e._typedArrayManagerProps)ot.setOptions(e._typedArrayManagerProps);this.animationLoop.start()}finalize(){if(this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,!Object.keys(this._canvasManager.targets).length)this.eventManager?.destroy();if(this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode())this.canvas=null;else if(this.canvas&&this.canvas===this._ownedCanvas)this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null;this._canvasContext=null}setProps(e){if(this.stats.get("setProps Time").timeStart(),"onLayerHover"in e)I.removed("onLayerHover","onHover")();if("onLayerClick"in e)I.removed("onLayerClick","onClick")();if(e.initialViewState&&!J(this.props.initialViewState,e.initialViewState,3))this.viewState=e.initialViewState;if(V(!("_canvases"in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,e),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode())this._syncCanvasTargets();this._setCanvasSize(this.props);let t=Object.create(this.props);if(Object.assign(t,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),e.device&&e.device.id!==this.device?.id){let r=e.device.getDefaultCanvasContext();if(this.animationLoop?.stop(),!this._isMultiCanvasMode()&&this.canvas!==r.canvas)this.canvas?.remove(),this.eventManager?.destroy(),this.canvas=null;this._setDeviceCanvasContext(e.device),I.log(`recreating animation loop for new device! id=${e.device.id}`)(),this.animationLoop=this._createAnimationLoop(e.device,e),this.animationLoop.start()}if(this.animationLoop?.setProps(t),e.useDevicePixels!==void 0&&this._canvasContext?.setProps){this._canvasContext.setProps({useDevicePixels:e.useDevicePixels});for(let r of Object.values(this._canvasManager.targets))r.presentationContext.setProps({useDevicePixels:e.useDevicePixels})}if(this.layerManager)this.viewManager.setProps(t),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(t),this.effectManager.setProps(t),this.deckRenderer.setProps(t),this.deckPicker.setProps(t),this.widgetManager.setProps(t);this.stats.get("setProps Time").timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let t=this._needsRedraw;if(e.clearRedrawFlags)this._needsRedraw=!1;let r=this.viewManager.needsRedraw(e),i=this.layerManager.needsRedraw(e),n=this.effectManager.needsRedraw(e),o=this.deckRenderer.needsRedraw(e);return t=t||r||i||n||o,t}redraw(e){if(!this.layerManager)return;let t=this.needsRedraw({clearRedrawFlags:!0});if(t=e||t,!t)return;if(this.stats.get("Redraw Count").incrementCount(),this.props._customRender)this.props._customRender(t);else this._drawLayers(t)}get isInitialized(){return this.viewManager!==null}getViews(){return V(this.viewManager),this.viewManager.views}getView(e){return V(this.viewManager),this.viewManager.getView(e)}getViewports(e){return V(this.viewManager),this.viewManager.getViewports(e)}getCanvas(){return this.canvas}getCanvasContext(e){let t=e?this.viewManager?.getView(e)?.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;let t=this.viewManager.getCanvasId(e)||fr;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){let t=(await this._pickAsync("pickObjectAsync","pickObject Time",e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return await this._pickAsync("pickObjectsAsync","pickObjects Time",e)}pickObject(e){let t=this._pick("pickObject","pickObject Time",e).result;return t.length?t[0]:null}pickMultipleObjects(e){return e.depth=e.depth||10,this._pick("pickObject","pickMultipleObjects Time",e).result}pickObjects(e){return this._pick("pickObjects","pickObjects Time",e)}_pickPositionForController(e,t,r){if(this._getInternalPickingMode()!=="sync")return null;return this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:r?this.viewManager?.getCanvasId(r):void 0})}_addResources(e,t=!1){for(let r in e)this.layerManager.resourceManager.add({resourceId:r,data:e[r],forceUpdate:t})}_removeResources(e){for(let t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){this.layerManager?.removeDefaultShaderModule(e)}_resolveInternalPickingMode(){let{pickAsync:e}=this.props,t=this.device?.type||this.props.deviceProps?.type;if(e==="auto")return t==="webgpu"?"async":"sync";if(e==="sync"&&t==="webgpu")throw Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(e){return this.props.onError?.(e),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=this.layerManager?.getLayers()||[]){return e.some((t)=>t.props.pickable==="3d")}_getPointPickOptions(e,t,r={},i=this.layerManager?.getLayers()||[]){return{x:e,y:t,canvasId:r.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(i),...r}}_pickPointSync(e){return this._pick("pickObject","pickObject Time",e)}_pickPointAsync(e){return this._pickAsync("pickObjectAsync","pickObject Time",e)}_getLastPointerDownPickingInfo(e,t,r,i=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:i,viewports:this.getViewports({x:e,y:t,canvasId:r})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},r){if(!this.widgetManager)return;this.cursorState.isHovering=e.length>0;let i=t,n=!1;for(let o of e)i=o,n=o.layer?.onHover(o,r)||n;if(!n)this.props.onHover?.(i,r),this.widgetManager.onHover(i,r)}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;let r=fi[t.type];if(!r)return;let{layer:i}=e,n=i&&(i[r]||i.props[r]),o=this.props[r],s=!1;if(n)s=n.call(i,e,t);if(!s)o?.(e,t),this.widgetManager.onEvent(e,t)}_pickAsync(e,t,r){V(this.deckPicker);let{stats:i}=this,n=this._isMultiCanvasMode()?r.canvasId||this._getDefaultCanvasId():r.canvasId,o=this._getCanvasContext(n)||void 0;i.get("Pick Count").incrementCount(),i.get(t).timeStart(),this._resizeForCanvasTarget(n);let s=this.deckPicker[e]({layers:this.layerManager.getLayers(r),views:this.viewManager.getViews(),viewports:this.getViewports({...r,canvasId:n}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...r,canvasId:n,canvasContext:o});return i.get(t).timeEnd(),s}_pick(e,t,r){V(this.deckPicker);let{stats:i}=this,n=this._isMultiCanvasMode()?r.canvasId||this._getDefaultCanvasId():r.canvasId,o=this._getCanvasContext(n)||void 0;i.get("Pick Count").incrementCount(),i.get(t).timeStart(),this._resizeForCanvasTarget(n);let s=this.deckPicker[e]({layers:this.layerManager.getLayers(r),views:this.viewManager.getViews(),viewports:this.getViewports({...r,canvasId:n}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...r,canvasId:n,canvasContext:o});return i.get(t).timeEnd(),s}_createCanvas(e){let t=e.canvas;if(typeof t==="string")t=document.getElementById(t),V(t);if(!t){if(t=document.createElement("canvas"),t.id=e.id||"deckgl-overlay",e.width&&typeof e.width==="number")t.width=e.width;if(e.height&&typeof e.height==="number")t.height=e.height;(e.parent||document.body).appendChild(t),this._ownedCanvas=t}else this._ownedCanvas=null;return Object.assign(t.style,e.style),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||fr}_validateCanvasConfiguration(e){if(!Array.isArray(e._canvases))return;V(!e.canvas),V(!e.gl),V(!e.device?.canvasContext||e.device.getDefaultCanvasContext().offscreenCanvas)}_createEventManager(e){let t=new ls(e,{touchAction:this.props.touchAction,recognizers:Object.keys(Pf).map((r)=>{let[i,n,o,s]=Pf[r],a=this.props.eventRecognizerOptions?.[r],c={...n,...a,event:r};return{recognizer:new i(c),recognizeWith:o,requireFailure:s}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let r in fi)if(r==="dblclick")t.watch(r,this._onEvent);else t.on(r,this._onEvent);return t}_getEventRoot(e){return e.closest(".deck-events-root")||this.props.parent?.querySelector(".deck-events-root")||e}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=this._canvasManager.targets[e]?.canvas||null}_setCanvasContext(e){if(this._canvasContext=e,"style"in e.canvas)this.canvas=e.canvas}_setDeviceCanvasContext(e,t={}){let r=e.getDefaultCanvasContext();this._setCanvasContext(r),this._setDeviceResizeHandler(e,t)}_setDeviceResizeHandler(e,t={}){let r=Boolean(t.syncDrawingBuffer);if(this._deviceResizeHandler?.device===e){this._deviceResizeHandler.syncDrawingBuffer=r;return}this._restoreDeviceResizeHandler();let i=(n)=>{if(this._isMultiCanvasMode())this._updateMultiCanvasDimensions();else if(n===this._canvasContext&&this._canvasContext)this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:this._deviceResizeHandler?.syncDrawingBuffer})};e.props.onResize=i,this._deviceResizeHandler={device:e,onResize:i,syncDrawingBuffer:r}}_restoreDeviceResizeHandler(){let e=this._deviceResizeHandler;if(e&&e.device.props?.onResize===e.onResize)e.device.props.onResize=Wt;this._deviceResizeHandler=null}_setCanvasSize(e){if(this._isMultiCanvasMode()||!this.canvas)return;let{width:t,height:r}=e;if(t||t===0){let i=Number.isFinite(t)?`${t}px`:t;this.canvas.style.width=i}if(r||r===0){let i=Number.isFinite(r)?`${r}px`:r;this.canvas.style.position=e.style?.position||"absolute",this.canvas.style.height=i}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e?.rootElement)}_getCanvasContext(e){return this._canvasManager.getTarget(e)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(e){let t=this._canvasManager.getTarget(e);if(!t||!this.device?.canvasContext)return;let[r,i]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(r,i)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){let t=globalThis.OffscreenCanvas;if(!t)throw Error("`_canvases` requires OffscreenCanvas support.");let r=typeof e.width==="number"&&Number.isFinite(e.width)?e.width:1,i=typeof e.height==="number"&&Number.isFinite(e.height)?e.height:1;return new t(r,i)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}let{canvas:t}=this,[r,i]=e?e.getCSSSize():[t?.clientWidth??t?.width??0,t?.clientHeight??t?.height??0];if(r!==this.width||i!==this.height)this.width=r,this.height=i,this.viewManager?.setProps({width:r,height:i}),this.layerManager?.activateViewport(this.getViewports()[0]),this.props.onResize({width:r,height:i},e||void 0)}_onCanvasContextResize(e,t={}){if(t.syncDrawingBuffer){let{width:r,height:i}=e.canvas;e.setDrawingBufferSize(r,i)}this._needsRedraw="Canvas resized",this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){let[e,t]=this._getCanvasContext()?.getCSSSize()||[0,0];if(e!==this.width||t!==this.height)this.width=e,this.height=t,this.props.onResize({width:e,height:t});this._needsRedraw="Canvas resized",this.viewManager?.setNeedsUpdate("Canvas resized"),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){let{gl:r,onError:i}=t;return new Si({device:e,autoResizeDrawingBuffer:!r&&!Array.isArray(t._canvases),autoResizeViewport:!1,onInitialize:(n)=>this._setDevice(n.device),onRender:this._onRenderFrame.bind(this),onError:i})}_createDevice(e){let t=this.props.deviceProps?.createCanvasContext,r=typeof t==="object"?t:void 0,i={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps};if(!i.adapters.includes(Ao))i.adapters.push(Ao);let n={alphaMode:this.props.deviceProps?.type==="webgpu"?"premultiplied":void 0};return di.createDevice({_reuseDevices:!0,type:"webgl",...i,createCanvasContext:{...n,...r,canvas:this._createDeviceCanvas(e),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:e}=this.props,t=Array.isArray(e)?e:e?[e]:[new Rb({id:"default-view"})];if(t.length&&this.props.controller)t[0]=t[0].clone({controller:this.props.controller});return t}_onContextLost(){let{onError:e}=this.props;if(this.animationLoop&&e)e(Error("WebGL context is lost"))}_pickAndCallback(){let{_pickRequest:e}=this;if(e.event){let t=e.event,r=this.layerManager?.getLayers()||[],i=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},r),n=this._getInternalPickingMode(),o=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!n)return;if(n==="sync"){this._applyHoverCallbacks(this._pickPointSync(i),t);return}this._pickPointAsync(i).then(({result:s,emptyInfo:a})=>{if(o===this._hoverPickSequence)this._applyHoverCallbacks({result:s,emptyInfo:a},t)}).catch((s)=>this.props.onError?.(s))}}_updateCursor(){let e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let r of Object.values(this._canvasManager.targets))r.canvas.style.cursor=e;return}let t=this.props.parent||this.canvas;if(t)t.style.cursor=e}_setDevice(e){if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;if(this._setDeviceCanvasContext(e,{syncDrawingBuffer:Boolean(this.props.gl&&this.props.device!==e)}),this._isMultiCanvasMode())this._syncCanvasTargets();else if(this.canvas&&!this.canvas.isConnected&&this.props.parent)this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild);if(this.device.type==="webgl")this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515});if(this.props.onDeviceInitialized(this.device),this.device.type==="webgl")this.props.onWebGLInitialized(this.device.gl);let t=new Pi;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){let n=this.canvas&&this._getEventRoot(this.canvas);V(n),this.eventManager=this._createEventManager(n),this.eventManagers={[fr]:this.eventManager}}this.viewManager=new Oa({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let r=this.viewManager.getViewports()[0];this.layerManager=new Ra(this.device,{deck:this,stats:this.stats,viewport:r,timeline:t}),this.effectManager=new Wa({deck:this,device:this.device}),this.deckRenderer=new Ha(this.device,{stats:this.stats}),this.deckPicker=new Za(this.device,{stats:this.stats});let i=this.props.parent?.querySelector(".deck-widgets-root")||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new rh({deck:this,parentElement:i}),this.widgetManager.addDefault(new Xa),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){let{device:r,gl:i}=this.layerManager.context;this.props.onBeforeRender({device:r,gl:i});let n={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...t};if(this._isMultiCanvasMode()&&n.pass==="screen"&&!n.target&&this._canvasManager.order.length)for(let o of this._canvasManager.order){let s=n.viewports.filter((l)=>this.viewManager.getCanvasId(l.id)===o);if(!s.length){let l=this._canvasManager.targets[o];this._resizeForCanvasTarget(o),this.deckRenderer?.renderLayers({...n,canvasContext:l.presentationContext,target:l.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),l.presentationContext.present();continue}let a=this._canvasManager.targets[o];this._resizeForCanvasTarget(o);let c=a.presentationContext.getCurrentFramebuffer();this.deckRenderer?.renderLayers({...n,canvasContext:a.presentationContext,target:c,viewports:s}),a.presentationContext.present()}else this.deckRenderer?.renderLayers(n);if(n.pass==="screen")this.widgetManager.onRedraw({viewports:n.viewports,layers:n.layers});this.props.onAfterRender({device:r,gl:i})}_onRenderFrame(){if(this._getFrameStats(),this._metricsCounter++%60===0){if(this._getMetrics(),this.stats.reset(),I.table(4,this.metrics)(),this.props._onMetrics)this.props._onMetrics(this.metrics)}if(this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager)this.viewManager.updateViewStates()}_onViewStateChange(e){let t=this.props.onViewStateChange(e)||e.viewState;if(this.viewState){if(this.viewState={...this.viewState,[e.viewId]:t},!this.props.viewState){if(this.viewManager)this.viewManager.setProps({viewState:this.viewState})}}}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){let{stats:e}=this;e.get("frameRate").timeEnd(),e.get("frameRate").timeStart();let t=this.animationLoop.stats;e.get("GPU Time").addTime(t.get("GPU Time").lastTiming),e.get("CPU Time").addTime(t.get("CPU Time").lastTiming)}_getMetrics(){let{metrics:e,stats:t}=this;e.fps=t.get("frameRate").getHz(),e.setPropsTime=t.get("setProps Time").time,e.updateAttributesTime=t.get("Update Attributes").time,e.framesRedrawn=t.get("Redraw Count").count,e.pickTime=t.get("pickObject Time").time+t.get("pickMultipleObjects Time").time+t.get("pickObjects Time").time,e.pickCount=t.get("Pick Count").count,e.layersCount=this.layerManager?.layers.length??0,e.drawLayersCount=t.get("Layers rendered").lastSampleCount,e.pickLayersCount=t.get("Layers picked").lastSampleCount,e.updateLayersCount=t.get("Layer updates").count,e.updateAttributesCount=t.get("Attributes updated").count,e.gpuTime=t.get("GPU Time").time,e.cpuTime=t.get("CPU Time").time,e.gpuTimePerFrame=t.get("GPU Time").getAverageTime(),e.cpuTimePerFrame=t.get("CPU Time").getAverageTime();let r=di.stats.get("GPU Time and Memory");e.bufferMemory=r.get("Buffer Memory").count,e.textureMemory=r.get("Texture Memory").count,e.renderbufferMemory=r.get("Renderbuffer Memory").count,e.gpuMemory=r.get("GPU Memory").count}}Pc.defaultProps=bv;Pc.VERSION=Kb;var vv=Pc;O();wc();O();O();function wv(e){switch(e){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return Tr(e)}}var Ev=ae.getDataType.bind(ae);function Co(e,t,r){if(t.size>4)return null;let i=r==="webgpu"&&t.type==="uint8"?"unorm8":t.type,n=t.size,o=Boolean(r!=="webgpu"&&n===3&&i&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(i));return{attribute:e,format:n>1?`${i}x${n}${o?"-webgl":""}`:t.type,byteOffset:t.offset||0}}function Xe(e){return e.stride||e.size*e.bytesPerElement}function Pv(e,t){return e.type===t.type&&e.size===t.size&&Xe(e)===Xe(t)&&(e.offset||0)===(t.offset||0)}function Yh(e,t){if(t.offset)I.removed("shaderAttribute.offset","vertexOffset, elementOffset")();let r=Xe(e),i=t.vertexOffset!==void 0?t.vertexOffset:e.vertexOffset||0,n=t.elementOffset||0,o=i*r+n*e.bytesPerElement+(e.offset||0);return{...t,offset:o,stride:r}}function WI(e,t){let r=Yh(e,t);return{high:r,low:{...r,offset:r.offset+e.size*4}}}class Sc{constructor(e,t,r){this._buffer=null,this.device=e,this.id=t.id||"",this.size=t.size||1;let i=t.logicalType||t.type,n=i==="float64",{defaultValue:o}=t;o=Number.isFinite(o)?[o]:o||Array(this.size).fill(0);let s;if(n)s="float32";else if(!i&&t.isIndexed)s="uint32";else s=i||"float32";let a=wv(i||s);if(this.doublePrecision=n,n&&t.fp64===!1)a=Float32Array;this.value=null,this.settings={...t,defaultType:a,defaultValue:o,logicalType:i,type:s,normalized:s.includes("norm"),size:this.size,bytesPerElement:a.BYTES_PER_ELEMENT},this.state={...r,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let e=this.getAccessor();if(e.vertexOffset)return e.vertexOffset*Xe(e);return 0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){if(this._buffer)this._buffer.delete(),this._buffer=null;ot.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){if(this.state.constant&&this.device.type!=="webgpu")return null;return this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){let r={};if(this.state.constant){let i=this.value;if(this.device.type==="webgpu"&&this._buffer)r[e]=this._buffer;else if(t){let n=Yh(this.getAccessor(),t),o=n.offset/i.BYTES_PER_ELEMENT,s=n.size||this.size;r[e]=i.subarray(o,o+s)}else r[e]=i}else r[e]=this.getBuffer();if(this.doublePrecision)if(this.isDoublePrecisionBuffer)r[`${e}64Low`]=r[e];else r[`${e}64Low`]=new Float32Array(this.size);return r}_getBufferLayout(e=this.id,t=null){let r=this.getAccessor(),i=[],n={name:this.id,byteStride:this.device.type==="webgpu"&&this.state.constant?0:Xe(r)};if(this.doublePrecision){let o=WI(r,t||{});i.push(Co(e,{...r,...o.high},this.device.type),Co(`${e}64Low`,{...r,...o.low},this.device.type))}else if(t){let o=Yh(r,t);i.push(Co(e,{...r,...o},this.device.type))}else i.push(Co(e,r,this.device.type));return n.attributes=i.filter(Boolean),n}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){let t=Array.from(this.value);e=[t,t]}else{let{value:t,numInstances:r,size:i}=this,n=r*i;if(t&&n&&t.length>=n){let o=Array(i).fill(1/0),s=Array(i).fill(-1/0);for(let a=0;a<n;)for(let c=0;c<i;c++){let l=t[a++];if(l<o[c])o[c]=l;if(l>s[c])s[c]=l}e=[o,s]}}return this.state.bounds=e,e}setData(e){let{state:t}=this,r;if(ArrayBuffer.isView(e))r={value:e};else if(e instanceof B)r={buffer:e};else r=e;let i={...this.settings,...r};if(ArrayBuffer.isView(r.value)){if(!r.type)if(this.doublePrecision&&r.value instanceof Float64Array)i.type="float32";else{let o=Ev(r.value);i.type=i.normalized?o.replace("int","norm"):o}i.bytesPerElement=r.value.BYTES_PER_ELEMENT,i.stride=Xe(i)}if(t.bounds=null,r.constant){let n=r.value;if(n=this._normalizeValue(n,[],0),this.settings.normalized)n=this.normalizeConstant(n);if(!(!t.constant||!this._areValuesEqual(n,this.value)))return!1;t.externalBuffer=null,t.constant=!0,this.value=ArrayBuffer.isView(n)?n:new Float32Array(n)}else if(r.buffer){let n=r.buffer;t.externalBuffer=n,t.constant=!1,this.value=r.value||null}else if(r.value){this._checkExternalBuffer(r);let n=r.value,o=n;if(t.externalBuffer=null,t.constant=!1,this.value=n,this._shouldSplitDoublePrecisionValue(o)){if(o=$i(o,i),n instanceof Float32Array)i.stride=i.size*2*Float32Array.BYTES_PER_ELEMENT}let{buffer:s}=this,a=Xe(i),c=(i.vertexOffset||0)*a;if(this.settings.isIndexed){let f=this.settings.defaultType;if(o.constructor!==f)o=new f(o)}let l=o.byteLength+c+a*2;if(!s||s.byteLength<l)s=this._createBuffer(l);s.write(o,c)}return this.setAccessor(i),!0}updateSubBuffer(e={}){this.state.bounds=null;let t=this.value,{startOffset:r=0,endOffset:i}=e,n=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(n?$i(t,{size:this.size,startIndex:r,endIndex:i}):t.subarray(r,i),r*(n?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){let{state:r}=this,i=r.allocatedValue,n=ot.allocate(i,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=n;let o=this._shouldSplitDoublePrecisionValue(n),s=o&&n instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(s);let{byteOffset:a}=this,{buffer:c}=this,l=n.byteLength*(o&&n instanceof Float32Array?2:1);if(!c||c.byteLength<l+a){if(c=this._createBuffer(l+a),t&&i)c.write(this._shouldSplitDoublePrecisionValue(i)?$i(i,this):i,a)}return r.allocatedValue=n,r.constant=!1,r.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return Boolean(this.doublePrecision&&(e instanceof Float64Array||this.device.type==="webgpu"&&e instanceof Float32Array))}_checkExternalBuffer(e){let{value:t}=e;if(!ArrayBuffer.isView(t))throw Error(`Attribute ${this.id} value is not TypedArray`);let r=this.settings.defaultType,i=!1;if(this.doublePrecision)i=t.BYTES_PER_ELEMENT<4;if(i)throw Error(`Attribute ${this.id} does not support ${t.constructor.name}`);if(!(t instanceof r)&&this.settings.normalized&&!("normalized"in e))I.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case"snorm8":return new Float32Array(e).map((t)=>(t+128)/255*2-1);case"snorm16":return new Float32Array(e).map((t)=>(t+32768)/65535*2-1);case"unorm8":return new Float32Array(e).map((t)=>t/255);case"unorm16":return new Float32Array(e).map((t)=>t/65535);default:return e}}_normalizeValue(e,t,r){let{defaultValue:i,size:n}=this.settings;if(Number.isFinite(e))return t[r]=e,t;if(!e){let o=n;while(--o>=0)t[r+o]=i[o];return t}switch(n){case 4:t[r+3]=Number.isFinite(e[3])?e[3]:i[3];case 3:t[r+2]=Number.isFinite(e[2])?e[2]:i[2];case 2:t[r+1]=Number.isFinite(e[1])?e[1]:i[1];case 1:t[r+0]=Number.isFinite(e[0])?e[0]:i[0];break;default:let o=n;while(--o>=0)t[r+o]=Number.isFinite(e[o])?e[o]:i[o]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;let{size:r}=this;for(let i=0;i<r;i++)if(e[i]!==t[i])return!1;return!0}_createBuffer(e){if(this._buffer)this._buffer.destroy();let{isIndexed:t,type:r}=this.settings,i=this.device.type==="webgpu"&&!t?B.VERTEX|B.STORAGE|B.COPY_DST|B.COPY_SRC:(t?B.INDEX:B.VERTEX)|B.COPY_DST;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:i,indexType:t?r:void 0,byteLength:e}),this._buffer}}var Sv=[],Tv=[];function lt(e,t=0,r=1/0){let i=Sv,n={index:-1,data:e,target:[]};if(!e)i=Sv;else if(typeof e[Symbol.iterator]==="function")i=e;else if(e.length>0)Tv.length=e.length,i=Tv;if(t>0||Number.isFinite(r))i=(Array.isArray(i)?i:Array.from(i)).slice(t,r),n.index=t-1;return{iterable:i,objectInfo:n}}function Tc(e){return e&&e[Symbol.asyncIterator]}function Lc(e,t){let{size:r,stride:i,offset:n,startIndices:o,nested:s}=t,a=e.BYTES_PER_ELEMENT,c=i?i/a:r,l=n?n/a:0,f=Math.floor((e.length-l)/c);return(u,{index:d,target:h})=>{if(!o){let x=d*c+l;for(let y=0;y<r;y++)h[y]=e[x+y];return h}let p=o[d],g=o[d+1]||f,m;if(s){m=Array(g-p);for(let x=p;x<g;x++){let y=x*c+l;h=Array(r);for(let _=0;_<r;_++)h[_]=e[y+_];m[x-p]=h}}else if(c===r)m=e.subarray(p*r+l,g*r+l);else{m=new e.constructor((g-p)*r);let x=0;for(let y=p;y<g;y++){let _=y*c+l;for(let v=0;v<r;v++)m[x++]=e[_+v]}}return m}}var Lv=[],Mo=[[0,1/0]];function Av(e,t){if(e===Mo)return e;if(t[0]<0)t[0]=0;if(t[0]>=t[1])return e;let r=[],i=e.length,n=0;for(let o=0;o<i;o++){let s=e[o];if(s[1]<t[0])r.push(s),n=o+1;else if(s[0]>t[1])r.push(s);else t=[Math.min(s[0],t[0]),Math.max(s[1],t[1])]}return r.splice(n,0,t),r}var HI={interpolation:{duration:0,easing:(e)=>e},spring:{stiffness:0.05,damping:0.5}};function Ac(e,t){if(!e)return null;if(Number.isFinite(e))e={type:"interpolation",duration:e};let r=e.type||"interpolation";return{...HI[r],...t,...e,type:r}}class Ki extends Sc{constructor(e,t){super(e,t,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:Mo});this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){let t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setAccessor(e){var t;(t=this.state).layoutChanged||(t.layoutChanged=!Pv(e,this.getAccessor())),super.setAccessor(e)}getUpdateTriggers(){let{accessor:e}=this.settings;return[this.id].concat(typeof e!=="function"&&e||[])}supportsTransition(){return Boolean(this.settings.transition)}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;let{accessor:t}=this.settings,r=this.settings.transition,i=Array.isArray(t)?e[t.find((n)=>e[n])]:e[t];return Ac(i,r)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){let{startRow:r=0,endRow:i=1/0}=t;this.state.updateRanges=Av(this.state.updateRanges,[r,i])}else this.state.updateRanges=Mo}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=Lv}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){let{state:t,settings:r}=this;if(r.noAlloc)return!1;if(r.update){let i=this.isConstant;return super.allocate(e,t.updateRanges!==Mo),t.layoutChanged||(t.layoutChanged=i&&this.device.type==="webgpu"),!0}return!1}updateBuffer({numInstances:e,data:t,props:r,context:i}){if(!this.needsUpdate())return!1;let{state:{updateRanges:n},settings:{update:o,noAlloc:s}}=this,a=!0;if(o){for(let[c,l]of n)o.call(i,this,{data:t,startRow:c,endRow:l,props:r,numInstances:e});if(!this.value);else if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let c=this.value;this.value=null,this.setConstantValue(i,c)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[c,l]of n){let f=Number.isFinite(c)?this.getVertexOffset(c):0,u=Number.isFinite(l)?this.getVertexOffset(l):s||!Number.isFinite(e)?this.value.length:e*this.size;super.updateSubBuffer({startOffset:f,endOffset:u})}this._checkAttributeArray()}else a=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),a}setConstantValue(e,t){var r;if(t===void 0||typeof t==="function")return!1;let i=this.isConstant,n=this.settings.transform&&e?this.settings.transform.call(e,t):t,o=this.settings.defaultType;this.state.constantValue=this._normalizeValue(n,new o(this.size),0);let s=this.setData({constant:!0,value:n});if(this.device.type==="webgpu"){let a=this.state.constantValue;if(this.doublePrecision&&(a instanceof Float32Array||a instanceof Float64Array))a=$i(a,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:this.size*2*Float32Array.BYTES_PER_ELEMENT});let c=this._buffer;if(!c||c.byteLength<a.byteLength)c=this._createBuffer(a.byteLength);c.write(a),(r=this.state).layoutChanged||(r.layoutChanged=!i),this.constant=!1}if(s)this.setNeedsRedraw();return this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){let{state:t}=this;if(!e)return t.lastExternalBuffer=null,!1;if(this.clearNeedsUpdate(),t.lastExternalBuffer===e)return!0;return t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e),!0}setBinaryValue(e,t=null){let{state:r,settings:i}=this;if(!e)return r.binaryValue=null,r.binaryAccessor=null,!1;if(i.noAlloc)return!1;if(r.binaryValue===e)return this.clearNeedsUpdate(),!0;if(r.binaryValue=e,this.setNeedsRedraw(),i.transform||t!==this.startIndices){if(ArrayBuffer.isView(e))e={value:e};let o=e;V(ArrayBuffer.isView(o.value),`invalid ${i.accessor}`);let s=Boolean(o.size)&&o.size!==this.size;return r.binaryAccessor=Lc(o.value,{size:o.size||this.size,stride:o.stride,offset:o.offset,startIndices:t,nested:s}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){let{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){let e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(let r in e)Object.assign(t,super.getValue(r,e[r]));return t}getBufferLayout(e){this.state.layoutChanged=!1;let t=this.settings.shaderAttributes,r=super._getBufferLayout(),{stepMode:i}=this.settings;if(i==="dynamic")r.stepMode=e?e.isInstanced?"instance":"vertex":"instance";else r.stepMode=i??"vertex";if(!t)return r;for(let n in t){let o=super._getBufferLayout(n,t[n]);r.attributes.push(...o.attributes)}return r}_autoUpdater(e,{data:t,startRow:r,endRow:i,props:n,numInstances:o}){let{settings:s,state:a,value:c,size:l,startIndices:f}=e,{accessor:u,transform:d}=s,h=a.binaryAccessor||(typeof u==="function"?u:n[u]);V(typeof h==="function",`accessor "${u}" is not a function`);let p=e.getVertexOffset(r),{iterable:g,objectInfo:m}=lt(t,r,i);for(let x of g){m.index++;let y=h(x,m);if(d)y=d.call(this,y);if(f){let _=(m.index<f.length-1?f[m.index+1]:o)-f[m.index];if(y&&Array.isArray(y[0])){let v=p;for(let w of y)e._normalizeValue(w,c,v),v+=l}else if(y&&y.length>l)c.set(y,p);else e._normalizeValue(y,m.target,0),Px({target:c,source:m.target,start:p,count:_});p+=_*l}else e._normalizeValue(y,c,p),p+=l}}_validateAttributeUpdaters(){let{settings:e}=this;if(!(e.noAlloc||typeof e.update==="function"))throw Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let r=!0;switch(t){case 4:r=r&&Number.isFinite(e[3]);case 3:r=r&&Number.isFinite(e[2]);case 2:r=r&&Number.isFinite(e[1]);case 1:r=r&&Number.isFinite(e[0]);break;default:r=!1}if(!r)throw Error(`Illegal attribute generated for ${this.id}`)}}}Yt();Yt();Yt();O();Dc();function en({elementWise:e,func:t,inputs:r,output:i,outputBuffer:n}){let o=Array.isArray(r)?r:Object.values(r);for(let p of o)if(!p.value)throw Error(`${p} does not have CPU value`);let{length:s,size:a}=i,c=new i.ValueType(s*a);for(let p=0;p<s;p++){let g=o.map((m)=>te(m,p));if(e)for(let m=0;m<a;m++)c[p*a+m]=t.apply(null,g.map((x)=>x[m]));else t.call(null,c.subarray(p*a,p*a+a),...g)}let l=i.ValueType.BYTES_PER_ELEMENT,f=i.offset/l,u=i.stride/l,d=a,h=c;if(f!==0||u!==d){h=new i.ValueType(f+i.byteLength/l);for(let p=0;p<s;p++){let g=p*d,m=f+p*u,x=c.subarray(g,g+a);h.set(x,m),n.write(x,m*l)}}else n.write(c);return{success:!0,value:h}}function te(e,t){let{value:r,size:i}=e,n=e.offset/e.ValueType.BYTES_PER_ELEMENT,o=e.stride/e.ValueType.BYTES_PER_ELEMENT,s=e.isConstant?0:t,a=n+s*o,c=r.slice(a,a+i);if(!e.normalized)return c;let l=new Float32Array(i);for(let f=0;f<i;f++)l[f]=oR(c[f],e.type);return l}function oR(e,t){switch(t){case"uint8":return e/255;case"uint16":return e/65535;case"uint32":return e/4294967295;case"sint8":return Math.max(e/127,-1);case"sint16":return Math.max(e/32767,-1);case"sint32":return Math.max(e/2147483647,-1);case"float32":return e;default:throw Error(`Unsupported normalized source type ${t}`)}}var Vv=({inputs:e,output:t,target:r})=>{for(let n of Object.values(e.namedInputs))if(!n.value)throw Error(`${n} does not have CPU value`);let i=new t.ValueType(t.length*t.size);for(let n=0;n<t.length;n++){let o=Object.fromEntries(Object.entries(e.namedInputs).map(([s,a])=>[s,te(a,n)]));for(let s=0;s<t.size;s++)i[n*t.size+s]=Wv(e.expression,o,s)}return r.write(i),{success:!0,value:i}};function Wv(e,t,r){switch(e.kind){case"input":{let i=t[e.name];if(r<i.length)return i[r];return i.length===1?i[0]:0}case"literal":if(Array.isArray(e.value))return e.value[r]??0;return e.value;case"call":{sR(e.op,e.args.length);let i=e.args.map((n)=>Wv(n,t,r));switch(e.op){case"add":return i[0]+i[1];case"subtract":return i[0]-i[1];case"multiply":return i[0]*i[1];case"divide":return i[0]/i[1];case"pow":return Math.pow(i[0],i[1]);case"sqrt":return Math.sqrt(i[0]);case"abs":return Math.abs(i[0]);case"sin":return Math.sin(i[0]);case"cos":return Math.cos(i[0]);case"tan":return Math.tan(i[0]);case"exp":return Math.exp(i[0]);case"log":return Math.log(i[0]);default:{let n=e.op;throw Error(`Unsupported arithmetic op ${n}`)}}}default:throw Error(`Unsupported expression node ${e.kind}`)}}function sR(e,t){let r=Ji[e].arity;if(t!==r)throw Error(`Arithmetic op '${e}' expects ${r} args, got ${t}`)}var jv=({inputs:e,output:t,target:r})=>{let{sourceValues:i}=e;if(!i.value)throw Error(`${i} does not have CPU value`);let o=new t.ValueType(t.length*t.size);if(i.length===0)return{success:!1,error:Error(`${i} is empty`)};for(let s=0;s<i.size;s++){let a=te(i,0)[s],c=s*t.size,l=c+1;o[c]=a,o[l]=a;for(let f=1;f<i.length;f++){let u=te(i,f)[s];if(u<o[c])o[c]=u;if(u>o[l])o[l]=u}}return r.write(o),{success:!0,value:o}};var Hv=({inputs:e,output:t,target:r})=>en({func:(i,n)=>{let o=i.length/2,s=new Float64Array(n.buffer);for(let a=0;a<o;a++){let c=s[a];i[a]=Math.fround(c),i[a+o]=c-i[a]}return i},inputs:e,output:t,outputBuffer:r});var Yv=async({inputs:e,output:t,target:r})=>{let{ids:i,sourceValues:n}=e,o=i.value,s=n.value;if(!o)throw Error(`${i} does not have CPU value`);if(!s)throw Error(`${n} does not have CPU value`);let a=new t.ValueType(t.length*t.size),c=Array(t.size).fill(0);for(let l=0;l<t.length;l++){let f=te(i,l),u=Number(f[0]),d=aR(u,n.length)?te(n,u):c;a.set(d,l*t.size)}return r.write(a),{success:!0,value:a}};function aR(e,t){return Number.isInteger(e)&&e>=0&&e<t}var qv=({inputs:e,output:t,target:r})=>en({func:(i,...n)=>{let o=0;for(let s of n)i.set(s,o),o+=s.length},inputs:e,output:t,outputBuffer:r});var Zv=({inputs:e,output:t,target:r})=>{let{x:i,y:n}=e,o=new t.ValueType(t.length);for(let s=0;s<t.length;s++){let a=te(i,s),c=te(n,s),l=0;for(let f=0;f<i.size;f++)l+=a[f]*c[f];o[s]=l}return r.write(o),{success:!0,value:o}};var Xv=({inputs:e,output:t,target:r})=>{let{x:i,y:n}=e,o=new t.ValueType(t.length);for(let s=0;s<t.length;s++){let a=te(i,s),c=te(n,s),l=1;for(let f=0;f<i.size;f++)if(a[f]!==c[f]){l=0;break}o[s]=l}return r.write(o),{success:!0,value:o}};var Kv=({inputs:e,output:t,target:r})=>{let{x:i}=e,n=new t.ValueType(t.length);for(let o=0;o<t.length;o++){let s=te(i,o),a=0;for(let c=0;c<i.size;c++)a+=s[c]*s[c];n[o]=Math.sqrt(a)}return r.write(n),{success:!0,value:n}};var Qv=async({inputs:e,output:t,target:r})=>{let{segments:i,vertexCount:n}=e,o=i.value;if(!o)throw Error(`${i} does not have CPU value`);cR(o,i,n);let s=new t.ValueType(t.length*t.size),a=0;for(let c=0;c<n;c++){while(a+1<i.length&&o[Qh(i,a+1)]<=c)a++;let l=o[Qh(i,a)],f=c*t.size;s[f]=a,s[f+1]=c-l}return r.write(s),{success:!0,value:s}};function cR(e,t,r){if(t.length<1)throw Error("segmentedMap segments must contain at least one segment start");let i=0;for(let n=0;n<t.length;n++){let o=e[Qh(t,n)];if(n===0&&o!==0)throw Error(`segmentedMap segments must start at 0, got ${o}`);if(n>0&&o<i)throw Error(`segmentedMap segments must be non-decreasing, got ${o} after ${i}`);i=o}if(i>r)throw Error(`segmentedMap last segment start must be <= vertexCount, got ${i} > ${r}`)}function Qh(e,t){return e.offset/e.ValueType.BYTES_PER_ELEMENT+t*(e.stride/e.ValueType.BYTES_PER_ELEMENT)}var Jv=async({inputs:e,output:t,target:r})=>{let{condition:i,whenTrue:n,whenFalse:o}=e,s=new t.ValueType(t.length*t.size);for(let a=0;a<t.length;a++){let c=te(i,a),l=te(n,a),f=te(o,a);for(let u=0;u<t.size;u++){let d=Jh(c,i.size,u);s[a*t.size+u]=d!==0?Jh(l,n.size,u):Jh(f,o.size,u)}}return r.write(s),{success:!0,value:s}};function Jh(e,t,r){if(r<t)return e[r];return t===1?e[0]:0}var ew=({inputs:e,output:t,target:r})=>{let i=new t.ValueType(t.length);for(let n=0;n<t.length;n++)i[n]=e.start+n*e.step;return r.write(i),{success:!0,value:i}};var tw=({inputs:e,output:t,target:r})=>{let{columns:i}=e;return en({func:(n,o)=>{for(let s=0;s<i.length;s++)n[s]=o[i[s]]},inputs:{x:e.x},output:t,outputBuffer:r})};class nE{_modules={cpu:ep};add(e,t){let r=this._modules[e];if(typeof t.then==="function"){let n=Promise.all([Promise.resolve(r||{}),t]).then(([o,s])=>({...o,...s}));return this._modules[e]=n,n.then((o)=>{this._modules[e]=o}).catch((o)=>{E.error(`Failed to register ${e} backend: ${o}`)()}),n}if(r&&typeof r.then==="function"){let n=Promise.resolve(r).then((o)=>({...o,...t})).then((o)=>(this._modules[e]=o,o)).catch((o)=>{throw E.error(`Failed to register ${e} backend: ${o}`)(),o});return this._modules[e]=n,n}let i={...r||{},...t};return this._modules[e]=i,Promise.resolve(i)}async get(e,t){let r=this._modules[e];if(!r)if(e==="webgl")r=this.add("webgl",Promise.resolve().then(() => (Iw(),Mw)));else if(e==="webgpu")r=this.add("webgpu",Promise.resolve().then(() => (up(),iE)));else throw Error(`${e} backend not registered`);let n=(await r)[t];if(typeof n!=="function")throw Error(`${e} backend does not implement ${t}`);return n}getSync(e,t){let r=this._modules[e];if(!r)throw Error(`${e} backend not registered`);if(typeof r.then==="function")throw Error(`${e} backend is not loaded yet`);let n=r[t];if(typeof n!=="function")throw Error(`${e} backend does not implement ${t}`);return n}clear(){this._modules={}}}var on=new nE;class dp{inputs;dependencies;constructor(e){this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter((t)=>t instanceof G)}async execute(e,t){return await this._resolveDependencies(e),await this._executeWithHandler(await on.get(this._getHandlerRegistry(e),this.name),t)}executeSync(e,t){this._resolveDependenciesSync(e);let r=this._executeWithHandler(on.getSync(this._getHandlerRegistry(e),this.name),t);if(JR(r))throw Error(`${this.name} returned a Promise in executeSync()`);return r}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every((e)=>Boolean(e.value))}_getHandlerRegistry(e){return this.shouldExecuteOnCPU()?"cpu":e.type}async _resolveDependencies(e){for(let r of this.dependencies)await r.evaluate(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(let r of this.dependencies)await r.ensureCPUValue()}_resolveDependenciesSync(e){for(let r of this.dependencies)r.evaluateSync(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(let r of this.dependencies)r.ensureCPUValueSync()}_executeWithHandler(e,t){return e({device:t.device,inputs:this.inputs,output:this.output,target:t})}}function JR(e){return typeof e?.then==="function"}function oE(...e){let t=eO(e.map((r)=>r.type));if(t[0]!=="f"&&e.some((r)=>r.normalized))t="float32";return{isConstant:e.every((r)=>r.isConstant),type:t,size:e.reduce((r,i)=>Math.max(r,i.size),0),length:e.reduce((r,i)=>Math.max(r,i.length),0)}}function eO(e){let t=0,r=0;for(let i of e){if(i[0]==="f")return"float32";let n=i.endsWith("8")?8:i.endsWith("6")?16:32;if(i[0]==="u")t=Math.max(t,n);else r=Math.max(r,n)}if(t&&!r)return`uint${t}`;if(r&&t<32)return`sint${Math.max(r,t*2)}`;return"float32"}class sE extends dp{name="interleave";output;constructor(e){super(e);let{isConstant:t,type:r,length:i}=oE(...e);this.output=new G({isConstant:t,type:r,size:e.reduce((n,o)=>n+o.size,0),length:i,source:this})}toString(){return`_${this.inputs.join("_")}_`}}function hp(...e){if(e.length===0)throw Error("interleave() requires at least one input");if(e.length===1)return kc(e[0]);return new sE(e.map(kc)).output}H();Yt();Kh();Yt();class Jr{gpuDataEvaluators;format;length;id;_gpuVector;_ownsGPUDataEvaluators;_destroyed=!1;static fromGPUVector(e){if(e.bufferLayout)throw Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${e.name}"`);if(e.data.length===0)throw Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${e.name}"`);return new Jr({id:e.name,gpuDataEvaluators:e.data.map((t)=>G.fromGPUData(t,{id:e.name})),gpuVector:e,format:e.format})}static fromGPUDataEvaluators(e,t={}){return new Jr({id:t.id,gpuDataEvaluators:e,format:t.format})}constructor({id:e,gpuDataEvaluators:t,gpuVector:r,format:i}){if(t.length===0)throw Error("GPUVectorEvaluator requires at least one GPUData evaluator");tO(t),this.id=e,this.gpuDataEvaluators=t,this.format=i??t[0].format,this.length=t.reduce((n,o)=>n+o.length,0),this._gpuVector=r,this._ownsGPUDataEvaluators=!r}get evaluated(){return Boolean(this._gpuVector)}get gpuVector(){if(!this._gpuVector)throw Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(e){return Jr.fromGPUDataEvaluators(this.gpuDataEvaluators.map((t,r)=>e(t,r)),{id:this.id})}async evaluate(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let r=await Promise.all(this.gpuDataEvaluators.map((s)=>s.evaluate(e,t))),i=r[0],n=r.map(aE),o=t.format??this.format??i.format;return this._gpuVector=new Ht({type:"data",name:t.name??this.id??"vector",format:o,data:n,stride:i.stride,byteStride:i.byteStride,rowByteLength:i.rowByteLength,bufferLayout:i.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let r=this.gpuDataEvaluators.map((s)=>s.evaluateSync(e,t)),i=r[0],n=r.map(aE),o=t.format??this.format??i.format;return this._gpuVector=new Ht({type:"data",name:t.name??this.id??"vector",format:o,data:n,stride:i.stride,byteStride:i.byteStride,rowByteLength:i.rowByteLength,bufferLayout:i.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(let e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}}function tO(e){let t=e[0];for(let r of e.slice(1))if(r.type!==t.type||r.size!==t.size||r.normalized!==t.normalized||r.format!==t.format)throw Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")}function aE(e){let[t,...r]=e.data;if(!t||r.length>0)throw Error(`GPUVectorEvaluator requires one GPUData chunk for "${e.name}"`);return t}function gp(e,t){let r=iO(t);for(let i of r)i.evaluateSync(e);return rO(r),t}function rO(e){let t=new Set(e.flatMap(oO)),r=new Set;for(let i of e)Hc(i,r);for(let i of r)if(i.evaluated&&!t.has(i.buffer))i.destroy()}function iO(e){let t=new Set;return pp(e,t,new Set),Array.from(t)}function pp(e,t,r){if(sO(e)){t.add(e);return}if(!e||typeof e!=="object"||r.has(e))return;if(r.add(e),Array.isArray(e)){for(let i of e)pp(i,t,r);return}if(!nO(e))return;for(let i of Object.values(e))pp(i,t,r)}function nO(e){let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function Hc(e,t){if(e instanceof Jr){for(let i of e.gpuDataEvaluators)Hc(i,t);return}let r=e.source;if(!r)return;if(r instanceof G){if(!t.has(r))t.add(r),Hc(r,t);return}for(let i of r.dependencies)if(!t.has(i))t.add(i),Hc(i,t)}function oO(e){if(e instanceof G)return[e.buffer];return e.gpuVector.data.map((t)=>t.buffer instanceof we?t.buffer.buffer:t.buffer)}function sO(e){return e instanceof G||e instanceof Jr}up();class Yc{constructor(e,{id:t,isTransitionAttribute:r}){if(this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=r,this.device.type==="webgpu")on.add("webgpu",{interleave:jc})}hasGroups(e){return this.device.type==="webgpu"&&Object.values(e).some((t)=>Boolean(t.settings.bufferGroup))}finalize(){for(let e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){let r=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,r,t)}getBindings(e,t,r,i){let n=this._getPackedGroups(e,r,{requireValues:!0,excludeAttributes:i}),o={},s=new Set;for(let a of n.values()){let c=!this.packedBuffers[a.id]||a.attributes.some((l)=>Boolean(t[l.id]));o[a.id]=this._getPackedBuffer(a,c);for(let l of a.attributes)s.add(l.id)}return{bufferLayouts:this._getBufferLayouts(e,n,r).filter((a)=>!i[a.name]&&!e[a.name]?.settings.isIndexed),buffers:o,groupedAttributeIds:s}}_getPackedGroups(e,t,{requireValues:r,excludeAttributes:i}){let n=new Map;for(let s of Object.values(e)){let a=s.settings.bufferGroup;if(!a)continue;let c=n.get(a)||[];c.push(s),n.set(a,c)}let o=new Map;for(let[s,a]of n){let c=this._getPackedGroup(s,a,t,r,i);if(c)o.set(s,c)}return o}_getPackedGroup(e,t,r,i,n){if(t.length<2)return null;let o=t.map((d)=>d.getBufferLayout(r)),s=o[0].stepMode,a=Math.max(1,t[0].numInstances),c=i&&t.every((d)=>d.isConstant);for(let d=0;d<t.length;d++){let h=t[d],p=h.getAccessor(),g=p.size*p.bytesPerElement;if(n[h.id]||h.settings.isIndexed||h.settings.noAlloc||h.doublePrecision||this.isTransitionAttribute(h.id)||o[d].stepMode!==s||h.numInstances!==t[0].numInstances||(p.offset||0)!==0||(p.vertexOffset||0)!==0||Xe(p)!==g||i&&(h.isConstant?!h.getConstantValue()||h.getConstantValue().byteLength<g:!ArrayBuffer.isView(h.value)||h.value.byteLength<a*g))return null}let l={},f=[],u=0;for(let d=0;d<t.length;d++){let h=t[d];u=cE(u),l[h.id]=u;for(let p of o[d].attributes||[])f.push({...p,byteOffset:u+(p.byteOffset||0)});u+=Xe(h.getAccessor())}return u=cE(u),{id:e,attributes:t,byteStride:u,byteOffsets:l,rowCount:a,layout:{name:e,byteStride:c?0:u,stepMode:s,attributes:f}}}_getBufferLayouts(e,t,r){let i=[],n=new Set,o=new Set;for(let s of t.values())for(let a of s.attributes)o.add(a.id);for(let s of Object.values(e)){let a=s.settings.bufferGroup,c=a&&t.get(a);if(c&&o.has(s.id)){if(!n.has(c.id))i.push(c.layout),n.add(c.id)}else i.push(s.getBufferLayout(r))}return i}_getPackedBuffer(e,t){let r=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),i=this.packedBuffers[e.id];if(!i||i.layoutKey!==r)t=!0;if(t){if(i)i.packed.destroy(),delete this.packedBuffers[e.id];let n=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:n,layoutKey:r},n.buffer}if(!i)throw Error(`Attribute buffer group ${e.id} has no packed buffer`);return i.packed.buffer}_interleavePackedGroup(e){let t=e.attributes.map((i)=>this._getInterleaveInput(e,i)),r=hp(...t);return gp(this.device,r),r}_getInterleaveInput(e,t){let r=Xe(t.getAccessor()),i=e.byteOffsets[t.id];if(Ro(`${e.id}.${t.id} rowByteLength`,r),Ro(`${e.id}.${t.id} groupByteOffset`,i),t.isConstant){let a=t.getConstantValue();if(!a)throw Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return Ro(`${e.id}.${t.id} constant byteOffset`,a.byteOffset),new G({id:t.id,type:"uint32",size:r/4,isConstant:!0,value:new Uint32Array(a.buffer,a.byteOffset,r/Uint32Array.BYTES_PER_ELEMENT)})}let n=t.getBuffer(),o=t.byteOffset,s=t.getAccessor().stride||r;if(Ro(`${e.id}.${t.id} byteOffset`,o),Ro(`${e.id}.${t.id} stride`,s),!n)throw Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new G({id:t.id,type:"uint32",size:r/4,offset:o,stride:s,length:e.rowCount,buffer:n})}}function cE(e){return Math.ceil(e/4)*4}function Ro(e,t){if(t%4!==0)throw Error(`Attribute buffer groups require 32-bit alignment: ${e}=${t}`)}H();Ae();function mp(e){let{source:t,target:r,start:i=0,size:n,getData:o}=e,s=e.end||r.length,a=t.length,c=s-i;if(a>c){r.set(t.subarray(0,c),i);return}if(r.set(t,i),!o)return;let l=a;while(l<c){let f=o(l,t);for(let u=0;u<n;u++)r[i+l]=f[u]||0,l++}}function lE({source:e,target:t,size:r,getData:i,sourceStartIndices:n,targetStartIndices:o}){if(!n||!o)return mp({source:e,target:t,size:r,getData:i}),t;let s=0,a=0,c=i&&((f,u)=>i(f+a,u)),l=Math.min(n.length,o.length);for(let f=1;f<l;f++){let u=n[f]*r,d=o[f]*r;mp({source:e.subarray(s,u),target:t,start:a,end:d,size:r,getData:c}),s=u,a=d}if(a<t.length)mp({source:[],target:t,start:a,size:r,getData:c});return t}function fE(e){let{device:t,settings:r,value:i}=e,n=new Ki(t,r);return n.setData({value:i instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:r.normalized}),n}function qc(e){switch(e){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw Error(`No defined attribute type for size "${e}"`)}}function Zc(e){switch(e){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw Error("invalid type size")}}function Xc(e){e.push(e.shift())}function uE(e,t){let{settings:r,value:i,size:n}=e,o=e.isDoublePrecisionBuffer?2:1,s=0,{shaderAttributes:a}=e.settings;if(a)for(let c of Object.values(a))s=Math.max(s,c.vertexOffset??0);return(r.noAlloc?i.length:(t+s)*n)*o}function Kc({device:e,source:t,target:r}){if(!r||r.byteLength<t.byteLength)r?.destroy(),r=e.createBuffer({byteLength:t.byteLength,usage:t.usage});return r}function Qc({device:e,buffer:t,attribute:r,fromLength:i,toLength:n,fromStartIndices:o,getData:s=(a)=>a}){let a=r.isDoublePrecisionBuffer?2:1,c=r.size*a,l=r.byteOffset,f=r.settings.bytesPerElement<4?l/r.settings.bytesPerElement*4:l,u=r.startIndices,d=o&&u,h=r.isConstant;if(!d&&t&&i>=n)return t;let p=r.value instanceof Float64Array?Float32Array:r.value.constructor,g=h?r.value:new p(r.getBuffer().readSyncWebGL(l,n*p.BYTES_PER_ELEMENT).buffer);if(r.settings.normalized&&!h){let _=s;s=(v,w)=>r.normalizeConstant(_(v,w))}let m=h?(_,v)=>s(g,v):(_,v)=>s(g.subarray(_+l,_+l+c),v),x=t?new Float32Array(t.readSyncWebGL(f,i*4).buffer):new Float32Array(0),y=new Float32Array(n);if(lE({source:x,target:y,sourceStartIndices:o,targetStartIndices:u,size:c,getData:m}),!t||t.byteLength<y.byteLength+f)t?.destroy(),t=e.createBuffer({byteLength:y.byteLength+f,usage:35050});return t.write(y,f),t}class Oo{constructor({device:e,attribute:t,timeline:r}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new Et(r),this.attribute=t,this.attributeInTransition=fE(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,r=1/0){this.settings=e,this.currentStartIndices=this.attribute.startIndices,this.currentLength=uE(this.attribute,t),this.transition.start({...e,duration:r})}update(){let e=this.transition.update();if(e)this.onUpdate();return e}setBuffer(e){let{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){this.cancel();for(let e of this.buffers)e.destroy();this.buffers.length=0}}class Jc extends Oo{constructor({device:e,attribute:t,timeline:r}){super({device:e,attribute:t,timeline:r});this.type="interpolation",this.transform=fO(e,t)}start(e,t){let r=this.currentLength,i=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0){this.transition.cancel();return}let{buffers:n,attribute:o}=this;Xc(n),n[0]=Qc({device:this.device,buffer:n[0],attribute:o,fromLength:r,toLength:this.currentLength,fromStartIndices:i,getData:e.enter}),n[1]=Kc({device:this.device,source:n[0],target:n[1]}),this.setBuffer(n[1]);let{transform:s}=this,a=s.model,c=Math.floor(this.currentLength/o.size);if(hE(o))c/=2;if(a.setVertexCount(c),o.isConstant)a.setAttributes({aFrom:n[0]}),a.setConstantAttributes({aTo:o.value});else a.setAttributes({aFrom:n[0],aTo:o.getBuffer()});s.transformFeedback.setBuffers({vCurrent:n[1]})}onUpdate(){let{duration:e,easing:t}=this.settings,{time:r}=this.transition,i=r/e;if(t)i=t(i);let{model:n}=this.transform,o={time:i};n.shaderInputs.setProps({interpolation:o}),this.transform.run({discard:!0})}delete(){super.delete(),this.transform.destroy()}}var aO=`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,dE={name:"interpolation",vs:aO,uniformTypes:{time:"f32"}},cO=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,lO=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function hE(e){return e.isDoublePrecisionBuffer}function fO(e,t){let r=t.size,i=qc(r),n=Zc(r),o=t.getBufferLayout();if(hE(t))return new ue(e,{vs:lO,bufferLayout:[{name:"aFrom",byteStride:8*r,attributes:[{attribute:"aFrom",format:n,byteOffset:0},{attribute:"aFrom64Low",format:n,byteOffset:4*r}]},{name:"aTo",byteStride:8*r,attributes:[{attribute:"aTo",format:n,byteOffset:0},{attribute:"aTo64Low",format:n,byteOffset:4*r}]}],modules:[ju,dE],defines:{ATTRIBUTE_TYPE:i,ATTRIBUTE_SIZE:r},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0});return new ue(e,{vs:cO,bufferLayout:[{name:"aFrom",format:n},{name:"aTo",format:o.attributes[0].format}],modules:[dE],defines:{ATTRIBUTE_TYPE:i},varyings:["vCurrent"],disableWarnings:!0})}H();class el extends Oo{constructor({device:e,attribute:t,timeline:r}){super({device:e,attribute:t,timeline:r});this.type="spring",this.texture=mO(e),this.framebuffer=_O(e,this.texture),this.transform=gO(e,t)}start(e,t){let r=this.currentLength,i=this.currentStartIndices;super.start(e,t);let{buffers:n,attribute:o}=this;for(let a=0;a<2;a++)n[a]=Qc({device:this.device,buffer:n[a],attribute:o,fromLength:r,toLength:this.currentLength,fromStartIndices:i,getData:e.enter});n[2]=Kc({device:this.device,source:n[0],target:n[2]}),this.setBuffer(n[1]);let{model:s}=this.transform;if(s.setVertexCount(Math.floor(this.currentLength/o.size)),o.isConstant)s.setConstantAttributes({aTo:o.value});else s.setAttributes({aTo:o.getBuffer()})}onUpdate(){let{buffers:e,transform:t,framebuffer:r,transition:i}=this,n=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});let o={stiffness:n.stiffness,damping:n.damping};if(t.model.shaderInputs.setProps({spring:o}),t.run({framebuffer:r,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),Xc(e),this.setBuffer(e[1]),!(this.device.readPixelsToArrayWebGL(r)[0]>0))i.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}}var uO=`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,dO={name:"spring",vs:uO,uniformTypes:{damping:"f32",stiffness:"f32"}},hO=`#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,pO=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`;function gO(e,t){let r=qc(t.size),i=Zc(t.size);return new ue(e,{vs:hO,fs:pO,bufferLayout:[{name:"aPrev",format:i},{name:"aCur",format:i},{name:"aTo",format:t.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[dO],defines:{ATTRIBUTE_TYPE:r},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})}function mO(e){return e.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1})}function _O(e,t){return e.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[t]})}var yO={interpolation:Jc,spring:el};class tl{constructor(e,{id:t,timeline:r}){if(!e)throw Error("AttributeTransitionManager is constructed without device");this.id=t,this.device=e,this.timeline=r,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:r}){this.numInstances=r||1;for(let i in e){let n=e[i],o=n.getTransitionSetting(t);if(!o)continue;this._updateAttribute(i,n,o)}for(let i in this.transitions){let n=e[i];if(!n||!n.getTransitionSetting(t))this._removeTransition(i)}}hasAttribute(e){let t=this.transitions[e];return t&&t.inProgress}getAttributes(){let e={};for(let t in this.transitions){let r=this.transitions[t];if(r.inProgress)e[t]=r.attributeInTransition}return e}run(){if(this.numInstances===0)return!1;for(let t in this.transitions)if(this.transitions[t].update())this.needsRedraw=!0;let e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,r){let i=this.transitions[e],n=!i||i.type!==r.type;if(n){if(i)this._removeTransition(e);let o=yO[r.type];if(o)this.transitions[e]=new o({attribute:t,timeline:this.timeline,device:this.device});else I.error(`unsupported transition type '${r.type}'`)(),n=!1}if(n||t.needsRedraw())this.needsRedraw=!0,this.transitions[e].start(r,this.numInstances)}}var pE="attributeManager.invalidate",xO="attributeManager.updateStart",bO="attributeManager.updateEnd",vO="attribute.updateStart",wO="attribute.allocate",EO="attribute.updateEnd";class rl{constructor(e,{id:t="attribute-manager",stats:r,timeline:i}={}){this.mergeBoundsMemoized=_t(xb),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=r,this.attributeTransitionManager=new tl(e,{id:`${t}-transitions`,timeline:i}),this.attributeBufferGroups=e.type==="webgpu"?new Yc(e,{id:t,isTransitionAttribute:(n)=>this.attributeTransitionManager.hasAttribute(n)}):null,Object.seal(this)}finalize(){this.attributeBufferGroups?.finalize();for(let e in this.attributes)this.attributes[e].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){let t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:"instance"})}remove(e){for(let t of e)if(this.attributes[t]!==void 0)this.attributes[t].delete(),delete this.attributes[t]}invalidate(e,t){let r=this._invalidateTrigger(e,t);Q(pE,this,e,r)}invalidateAll(e){for(let t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);Q(pE,this,"all")}update({data:e,numInstances:t,startIndices:r=null,transitions:i,props:n={},buffers:o={},context:s={}}){let a=!1;if(Q(xO,this),this.stats)this.stats.get("Update Attributes").timeStart();for(let c in this.attributes){let l=this.attributes[c],f=l.settings.accessor;if(l.startIndices=r,l.numInstances=t,n[c])I.removed(`props.${c}`,`data.attributes.${c}`)();if(l.setExternalBuffer(o[c]));else if(l.setBinaryValue(typeof f==="string"?o[f]:void 0,e.startIndices));else if(typeof f==="string"&&!o[f]&&l.setConstantValue(s,n[f]));else if(l.needsUpdate())a=!0,this._updateAttribute({attribute:l,numInstances:t,data:e,props:n,context:s});this.needsRedraw=this.needsRedraw||l.needsRedraw()}if(a)Q(bO,this,t);if(this.stats){if(this.stats.get("Update Attributes").timeEnd(),a)this.stats.get("Attributes updated").incrementCount()}this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:i})}updateTransition(){let{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(e){let t=e.map((r)=>this.attributes[r]?.getBounds());return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){let{attributes:t,attributeTransitionManager:r}=this,i={...r.getAttributes()};for(let n in t){let o=t[n];if(o.needsRedraw(e)&&!r.hasAttribute(n))i[n]=o}return i}getBufferLayouts(e){if(this.hasBufferGroups())return this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e);return Object.values(this.getAttributes()).map((t)=>t.getBufferLayout(e))}hasBufferGroups(){return Boolean(this.attributeBufferGroups?.hasGroups(this.attributes))}getBufferGroupBindings(e,t,r={}){if(!this.attributeBufferGroups)return{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set};return this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,r)}_add(e,t){for(let r in e){let i=e[r],n={...i,id:r,size:i.isIndexed&&1||i.size||1,...t};this.attributes[r]=new Ki(this.device,n)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let e={};for(let t in this.attributes)this.attributes[t].getUpdateTriggers().forEach((i)=>{if(!e[i])e[i]=[];e[i].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){let{attributes:r,updateTriggers:i}=this,n=i[e];if(n)n.forEach((o)=>{let s=r[o];if(s)s.setNeedsUpdate(s.id,t)});return n}_updateAttribute(e){let{attribute:t,numInstances:r}=e;if(Q(vO,t),t.constant){t.setConstantValue(e.context,t.value);return}if(t.allocate(r))Q(wO,t,r);if(t.updateBuffer(e))this.needsRedraw=!0,Q(EO,t,r)}}ge();class il extends Et{get value(){return this._value}_onUpdate(){let{time:e,settings:{fromValue:t,toValue:r,duration:i,easing:n}}=this,o=n(e/i);this._value=kr(t,r,o)}}var gE=0.00001;function mE(e,t,r,i,n){let o=t-e,a=(r-t)*n,c=-o*i;return a+c+o+t}function PO(e,t,r,i,n){if(Array.isArray(r)){let o=[];for(let s=0;s<r.length;s++)o[s]=mE(e[s],t[s],r[s],i,n);return o}return mE(e,t,r,i,n)}function _E(e,t){if(Array.isArray(e)){let r=0;for(let i=0;i<e.length;i++){let n=e[i]-t[i];r+=n*n}return Math.sqrt(r)}return Math.abs(e-t)}class nl extends Et{get value(){return this._currValue}_onUpdate(){let{fromValue:e,toValue:t,damping:r,stiffness:i}=this.settings,{_prevValue:n=e,_currValue:o=e}=this,s=PO(n,o,t,r,i),a=_E(s,t),c=_E(s,o);if(a<gE&&c<gE)s=t,this.end();this._prevValue=o,this._currValue=s}}var SO={interpolation:il,spring:nl};class ol{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,r,i){let{transitions:n}=this;if(n.has(e)){let a=n.get(e),{value:c=a.settings.fromValue}=a;t=c,this.remove(e)}if(i=Ac(i),!i)return;let o=SO[i.type];if(!o){I.error(`unsupported transition type '${i.type}'`)();return}let s=new o(this.timeline);s.start({...i,fromValue:t,toValue:r}),n.set(e,s)}remove(e){let{transitions:t}=this;if(t.has(e))t.get(e).cancel(),t.delete(e)}update(){let e={};for(let[t,r]of this.transitions)if(r.update(),e[t]=r.value,!r.inProgress)this.remove(t);return e}clear(){for(let e of this.transitions.keys())this.remove(e)}}function xE(e){let t=e[Ue];for(let r in t){let i=t[r],{validate:n}=i;if(n&&!n(e[r],i))throw Error(`Invalid prop ${r}: ${e[r]}`)}}function bE(e,t){let r=vE({newProps:e,oldProps:t,propTypes:e[Ue],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),i=LO(e,t),n=!1;if(!i)n=AO(e,t);return{dataChanged:i,propsChanged:r,updateTriggersChanged:n,extensionsChanged:CO(e,t),transitionsChanged:TO(e,t)}}function TO(e,t){if(!e.transitions)return!1;let r={},i=e[Ue],n=!1;for(let o in e.transitions){let s=i[o],a=s&&s.type;if((a==="number"||a==="color"||a==="array")&&_p(e[o],t[o],s))r[o]=!0,n=!0}return n?r:!1}function vE({newProps:e,oldProps:t,ignoreProps:r={},propTypes:i={},triggerName:n="props"}){if(t===e)return!1;if(typeof e!=="object"||e===null)return`${n} changed shallowly`;if(typeof t!=="object"||t===null)return`${n} changed shallowly`;for(let o of Object.keys(e))if(!(o in r)){if(!(o in t))return`${n}.${o} added`;let s=_p(e[o],t[o],i[o]);if(s)return`${n}.${o} ${s}`}for(let o of Object.keys(t))if(!(o in r)){if(!(o in e))return`${n}.${o} dropped`;if(!Object.hasOwnProperty.call(e,o)){let s=_p(e[o],t[o],i[o]);if(s)return`${n}.${o} ${s}`}}return!1}function _p(e,t,r){let i=r&&r.equal;if(i&&!i(e,t,r))return"changed deeply";if(!i){if(i=e&&t&&e.equals,i&&!i.call(e,t))return"changed deeply"}if(!i&&t!==e)return"changed shallowly";return null}function LO(e,t){if(t===null)return"oldProps is null, initial diff";let r=!1,{dataComparator:i,_dataDiff:n}=e;if(i){if(!i(e.data,t.data))r="Data comparator detected a change"}else if(e.data!==t.data)r="A new data container was supplied";if(r&&n)r=n(e.data,t.data)||r;return r}function AO(e,t){if(t===null)return{all:!0};if("all"in e.updateTriggers){if(yE(e,t,"all"))return{all:!0}}let r={},i=!1;for(let n in e.updateTriggers)if(n!=="all"){if(yE(e,t,n))r[n]=!0,i=!0}return i?r:!1}function CO(e,t){if(t===null)return!0;let r=t.extensions,{extensions:i}=e;if(i===r)return!1;if(!r||!i)return!0;if(i.length!==r.length)return!0;for(let n=0;n<i.length;n++)if(!i[n].equals(r[n]))return!0;return!1}function yE(e,t,r){let i=e.updateTriggers[r];i=i===void 0||i===null?{}:i;let n=t.updateTriggers[r];return n=n===void 0||n===null?{}:n,vE({oldProps:n,newProps:i,triggerName:r})}function wE(e){if(!IO(e))throw Error("count(): argument not an object");if(typeof e.count==="function")return e.count();if(Number.isFinite(e.size))return e.size;if(Number.isFinite(e.length))return e.length;if(MO(e))return Object.keys(e).length;throw Error("count(): argument not a container")}function MO(e){return e!==null&&typeof e==="object"&&e.constructor===Object}function IO(e){return e!==null&&typeof e==="object"}function yp(e,t){if(!t)return e;let r={...e,...t};if("defines"in t)r.defines={...e.defines,...t.defines};if("modules"in t){if(r.modules=(e.modules||[]).concat(t.modules),t.modules.some((i)=>i.name==="project64")){let i=r.modules.findIndex((n)=>n.name==="project32");if(i>=0)r.modules.splice(i,1)}}if("inject"in t)if(!e.inject)r.inject=t.inject;else{let i={...e.inject};for(let n in t.inject)i[n]=(i[n]||"")+t.inject[n];r.inject=i}return r}ge();var EE=[0,0,0];function xp(e,t,r=!1){let i=t.projectPosition(e);if(r&&t instanceof ur){let[n,o,s=0]=e,a=t.getDistanceScales([n,o]);i[2]=s*a.unitsPerMeter[2]}return i}function RO(e){let{viewport:t,modelMatrix:r,coordinateOrigin:i}=e,{coordinateSystem:n,fromCoordinateSystem:o,fromCoordinateOrigin:s}=e;if(n==="default")n=t.isGeospatial?"lnglat":"cartesian";if(o===void 0)o=n;else if(o==="default")o=t.isGeospatial?"lnglat":"cartesian";if(s===void 0)s=i;return{viewport:t,coordinateSystem:n,coordinateOrigin:i,modelMatrix:r,fromCoordinateSystem:o,fromCoordinateOrigin:s}}function sl(e,{viewport:t,modelMatrix:r,coordinateSystem:i,coordinateOrigin:n,offsetMode:o}){let[s,a,c=0]=e;if(r)[s,a,c]=Ei([],[s,a,c,1],r);switch(i){case"default":return sl(e,{viewport:t,modelMatrix:r,coordinateSystem:t.isGeospatial?"lnglat":"cartesian",coordinateOrigin:n,offsetMode:o});case"lnglat":return xp([s,a,c],t,o);case"lnglat-offsets":return xp([s+n[0],a+n[1],c+(n[2]||0)],t,o);case"meter-offsets":return xp(to(n,[s,a,c]),t,o);case"cartesian":return t.isGeospatial?[s+n[0],a+n[1],c+n[2]]:t.projectPosition([s,a,c]);default:throw Error(`Invalid coordinateSystem: ${i}`)}}function PE(e,t){let{viewport:r,coordinateSystem:i,coordinateOrigin:n,modelMatrix:o,fromCoordinateSystem:s,fromCoordinateOrigin:a}=RO(t),{autoOffset:c=!0}=t,{geospatialOrigin:l=EE,shaderCoordinateOrigin:f=EE,offsetMode:u=!1}=c?cd(r,i,n):{},d=sl(e,{viewport:r,modelMatrix:o,coordinateSystem:s,coordinateOrigin:a,offsetMode:u});if(u){let h=r.projectPosition(l||f);z3(d,d,h)}return d}O();var OO={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},bp={};function SE(e,t,r,i){if(r instanceof z)return r;else if(r.constructor&&r.constructor.name!=="Object")r={data:r};let n=null;if(r.compressed)n={minFilter:"linear",mipmapFilter:r.data.length>1?"nearest":"linear"};let{width:o,height:s}=r.data,a=t.createTexture({...r,sampler:{...OO,...n,...i},mipLevels:t.getMipLevelCount(o,s)});if(t.type==="webgl")a.generateMipmapsWebGL();else if(t.type==="webgpu")t.generateMipmapsWebGPU(a);return bp[a.id]=e,a}function TE(e,t){if(!t||!(t instanceof z))return;if(bp[t.id]===e)t.delete(),delete bp[t.id]}var BO={boolean:{validate(e,t){return!0},equal(e,t,r){return Boolean(e)===Boolean(t)}},number:{validate(e,t){return Number.isFinite(e)&&(!("max"in t)||e<=t.max)&&(!("min"in t)||e>=t.min)}},color:{validate(e,t){return t.optional&&!e||vp(e)&&(e.length===3||e.length===4)},equal(e,t,r){return J(e,t,1)}},accessor:{validate(e,t){let r=al(e);return r==="function"||r===al(t.value)},equal(e,t,r){if(typeof t==="function")return!0;return J(e,t,1)}},array:{validate(e,t){return t.optional&&!e||vp(e)},equal(e,t,r){let{compare:i}=r,n=Number.isInteger(i)?i:i?1:0;return i?J(e,t,n):e===t}},object:{equal(e,t,r){if(r.ignore)return!0;let{compare:i}=r,n=Number.isInteger(i)?i:i?1:0;return i?J(e,t,n):e===t}},function:{validate(e,t){return t.optional&&!e||typeof e==="function"},equal(e,t,r){return!r.compare&&r.ignore!==!1||e===t}},data:{transform:(e,t,r)=>{if(!e)return e;let{dataTransform:i}=r.props;if(i)return i(e);if(typeof e.shape==="string"&&e.shape.endsWith("-table")&&Array.isArray(e.data))return e.data;return e}},image:{transform:(e,t,r)=>{let i=r.context;if(!i||!i.device)return null;return SE(r.id,i.device,e,{...t.parameters,...r.props.textureParameters})},release:(e,t,r)=>{TE(r.id,e)}}};function LE(e){let t={},r={},i={};for(let[n,o]of Object.entries(e)){let s=o?.deprecatedFor;if(s)i[n]=Array.isArray(s)?s:[s];else{let a=kO(n,o);t[n]=a,r[n]=a.value}}return{propTypes:t,defaultProps:r,deprecatedProps:i}}function kO(e,t){switch(al(t)){case"object":return Bo(e,t);case"array":return Bo(e,{type:"array",value:t,compare:!1});case"boolean":return Bo(e,{type:"boolean",value:t});case"number":return Bo(e,{type:"number",value:t});case"function":return Bo(e,{type:"function",value:t,compare:!0});default:return{name:e,type:"unknown",value:t}}}function Bo(e,t){if(!("type"in t)){if(!("value"in t))return{name:e,type:"object",value:t};return{name:e,type:al(t.value),...t}}return{name:e,...BO[t.type],...t}}function vp(e){return Array.isArray(e)||ArrayBuffer.isView(e)}function al(e){if(vp(e))return"array";if(e===null)return"null";return typeof e}function AE(e,t){let r;for(let o=t.length-1;o>=0;o--){let s=t[o];if("extensions"in s)r=s.extensions}let i=wp(e.constructor,r),n=Object.create(i);n[jr]=e,n[yt]={},n[it]={};for(let o=0;o<t.length;++o){let s=t[o];for(let a in s)n[a]=s[a]}return Object.freeze(n),n}var DO="_mergedDefaultProps";function wp(e,t){if(!(e instanceof cl.constructor))return{};let r=DO;if(t)for(let n of t){let o=n.constructor;if(o)r+=`:${o.extensionName||o.name}`}let i=CE(e,r);if(!i)return e[r]=NO(e,t||[]);return i}function NO(e,t){if(!e.prototype)return null;let i=Object.getPrototypeOf(e),n=wp(i),o=CE(e,"defaultProps")||{},s=LE(o),a=Object.assign(Object.create(null),n,s.defaultProps),c=Object.assign(Object.create(null),n?.[Ue],s.propTypes),l=Object.assign(Object.create(null),n?.[ga],s.deprecatedProps);for(let f of t){let u=wp(f.constructor);if(u)Object.assign(a,u),Object.assign(c,u[Ue]),Object.assign(l,u[ga])}if(FO(a,e),UO(a,c),zO(a,l),a[Ue]=c,a[ga]=l,t.length===0&&!Ep(e,"_propTypes"))e._propTypes=c;return a}function FO(e,t){let r=$O(t);Object.defineProperties(e,{id:{writable:!0,value:r}})}function zO(e,t){for(let r in t)Object.defineProperty(e,r,{enumerable:!1,set(i){let n=`${this.id}: ${r}`;for(let o of t[r])if(!Ep(this,o))this[o]=i;I.deprecated(n,t[r].join("/"))()}})}function UO(e,t){let r={},i={};for(let n in t){let o=t[n],{name:s,value:a}=o;if(o.async)r[s]=a,i[s]=GO(s)}e[zt]=r,e[yt]={},Object.defineProperties(e,i)}function GO(e){return{enumerable:!0,set(t){if(typeof t==="string"||t instanceof Promise||Tc(t))this[yt][e]=t;else this[it][e]=t},get(){if(this[it]){if(e in this[it])return this[it][e]||this[zt][e];if(e in this[yt]){let t=this[jr]&&this[jr].internalState;if(t&&t.hasAsyncProp(e))return t.getAsyncProp(e)||this[zt][e]}}return this[zt][e]}}}function Ep(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function CE(e,t){return Ep(e,t)&&e[t]}function $O(e){let t=e.componentName;if(!t)I.warn(`${e.name}.componentName not specified`)();return t||e.name}var VO=0;class ll{constructor(...e){this.props=AE(this,e),this.id=this.props.id,this.count=VO++}clone(e){let{props:t}=this,r={};for(let i in t[zt])if(i in t[it])r[i]=t[it][i];else if(i in t[yt])r[i]=t[yt][i];return new this.constructor({...t,...r,...e})}}ll.componentName="Component";ll.defaultProps={};var cl=ll;var WO=Object.freeze({});class fl{constructor(e){this.component=e,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let e in this.asyncProps){let t=this.asyncProps[e];if(t&&t.type&&t.type.release)t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||WO}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){let t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){let t=this.asyncProps[e];return Boolean(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(let t in this.asyncProps)if(this.isAsyncPropLoading(t))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[jr]||this.component;let t=e[it]||{},r=e[yt]||e,i=e[zt]||{};for(let n in t){let o=t[n];this._createAsyncPropData(n,i[n]),this._updateAsyncProp(n,o),t[n]=this.getAsyncProp(n)}for(let n in r){let o=r[n];this._createAsyncPropData(n,i[n]),this._updateAsyncProp(n,o)}}_fetch(e,t){return null}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){if(!this._didAsyncInputValueChange(e,t))return;if(typeof t==="string")t=this._fetch(e,t);if(t instanceof Promise){this._watchPromise(e,t);return}if(Tc(t)){this._resolveAsyncIterable(e,t);return}this._setPropValue(e,t)}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(let e in this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}}_didAsyncInputValueChange(e,t){let r=this.asyncProps[e];if(t===r.resolvedValue||t===r.lastValue)return!1;return r.lastValue=t,!0}_setPropValue(e,t){this._freezeAsyncOldProps();let r=this.asyncProps[e];if(r)t=this._postProcessValue(r,t),r.resolvedValue=t,r.pendingLoadCount++,r.resolvedLoadCount=r.pendingLoadCount}_setAsyncPropValue(e,t,r){let i=this.asyncProps[e];if(i&&r>=i.resolvedLoadCount&&t!==void 0)this._freezeAsyncOldProps(),i.resolvedValue=t,i.resolvedLoadCount=r,this.onAsyncPropUpdated(e,t)}_watchPromise(e,t){let r=this.asyncProps[e];if(r){r.pendingLoadCount++;let i=r.pendingLoadCount;t.then((n)=>{if(!this.component)return;n=this._postProcessValue(r,n),this._setAsyncPropValue(e,n,i),this._onResolve(e,n)}).catch((n)=>{this._onError(e,n)})}}async _resolveAsyncIterable(e,t){if(e!=="data"){this._setPropValue(e,t);return}let r=this.asyncProps[e];if(!r)return;r.pendingLoadCount++;let i=r.pendingLoadCount,n=[],o=0;for await(let s of t){if(!this.component)return;let{dataTransform:a}=this.component.props;if(a)n=a(s,n);else n=n.concat(s);Object.defineProperty(n,"__diff",{enumerable:!1,value:[{startRow:o,endRow:n.length}]}),o=n.length,this._setAsyncPropValue(e,n,i)}this._onResolve(e,n)}_postProcessValue(e,t){let r=e.type;if(r&&this.component){if(r.release)r.release(e.resolvedValue,r,this.component);if(r.transform)return r.transform(t,r,this.component)}return t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){let i=this.component&&this.component.props[Ue];this.asyncProps[e]={type:i&&i[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}}class ul extends fl{constructor({attributeManager:e,layer:t}){super(t);this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(e,t){let r=this.layer,i=r?.props.fetch;if(i)return i(t,{propName:e,layer:r});return super._fetch(e,t)}_onResolve(e,t){let r=this.layer;if(r){let i=r.props.onDataLoad;if(e==="data"&&i)i(t,{propName:e,layer:r})}}_onError(e,t){let r=this.layer;if(r)r.raiseError(t,`loading ${e} of ${this.layer}`)}}var jO="layer.changeFlag",HO="layer.initialize",YO="layer.update",qO="layer.finalize",ZO="layer.matched",ME=16777215,XO=Object.freeze([]),KO=_t(({oldViewport:e,viewport:t})=>e.equals(t)),Ke=new Uint8ClampedArray(0);function IE(e){return e.rowIndexes||e.pickingColors||e.instancePickingColors}function Pp(e){return e.rowIndexes}function Sp(e){return e.pickingColors||e.instancePickingColors}var QO={data:{type:"data",value:XO,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:(e)=>e&&e.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(e,{propName:t,layer:r,loaders:i,loadOptions:n,signal:o})=>{let{resourceManager:s}=r.context;if(n=n||r.getLoadOptions(),i=i||r.props.loaders,o)n={...n,core:{...n?.core,fetch:{...n?.core?.fetch,signal:o}}};let a=s.contains(e);if(!a&&!n)s.add({resourceId:e,data:lr(e,i),persistent:!1}),a=!0;if(a)return s.subscribe({resourceId:e,onChange:(c)=>r.internalState?.reloadAsyncProp(t,c),consumerId:r.id,requestId:t});return lr(e,i,n)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:e})=>[0,-e*100]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}};class dl extends cl{constructor(){super(...arguments);this.internalState=null,this.lifecycle=sr.NO_STATE,this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let e=this;while(e.parent)e=e.parent;return e}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(e){V(this.internalState);let t=this.internalState.viewport||this.context.viewport,r=sl(e,{viewport:t,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),[i,n,o]=nr(r,t.pixelProjectionMatrix);return e.length===2?[i,n]:[i,n,o]}unproject(e){return V(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t){V(this.internalState);let r=this.internalState.viewport||this.context.viewport;return PE(e,{viewport:r,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...t})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){if(this.internalState)this.internalState.needsRedraw=!0}setNeedsUpdate(){if(this.internalState)this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0}get isLoaded(){return this.internalState?!this.internalState.isAsyncPropLoading():!1}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){let e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(let t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){let{coordinateSystem:e}=this.props;return e==="default"||e==="lnglat"||e==="cartesian"}onHover(e,t){if(this.props.onHover)return this.props.onHover(e,t)||!1;return!1}onClick(e,t){if(this.props.onClick)return this.props.onClick(e,t)||!1;return!1}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){V(e instanceof Uint8Array);let[t,r,i]=e;return t+r*256+i*65536-1}getNumInstances(){if(Number.isFinite(this.props.numInstances))return this.props.numInstances;if(this.state&&this.state.numInstances!==void 0)return this.state.numInstances;return wE(this.props.data)}getStartIndices(){if(this.props.startIndices)return this.props.startIndices;if(this.state&&this.state.startIndices)return this.state.startIndices;return null}getBounds(){return this.getAttributeManager()?.getBounds(["positions","instancePositions"])}getShaders(e){e=yp(e,{disableWarnings:!0,modules:this.context.defaultShaderModules});for(let t of this.props.extensions)e=yp(e,t.getShaders.call(this,t));return e}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){let t=this.getAttributeManager(),{dataChanged:r}=e.changeFlags;if(r&&t)if(Array.isArray(r))for(let i of r)t.invalidateAll(i);else t.invalidateAll();if(t){let{props:i}=e,n=this.internalState.hasPickingBuffer,o=Number.isInteger(i.highlightedObjectIndex)||Boolean(i.pickable)||i.extensions.some((s)=>s.getNeedsPickingBuffer.call(this,s));if(n!==o){this.internalState.hasPickingBuffer=o;let s=IE(t.attributes);if(s){if(o&&s.constant)s.constant=!1,t.invalidate(s.id);if(!s.value&&!o)s.constant=!0,s.value=Pp(t.attributes)?[io]:[0,0,0]}}}}finalizeState(e){for(let r of this.getModels())r.destroy();let t=this.getAttributeManager();if(t)t.finalize();if(this.context)this.context.resourceManager.unsubscribe({consumerId:this.id});if(this.internalState)this.internalState.uniformTransitions.clear(),this.internalState.finalize()}draw(e){for(let t of this.getModels())t.draw(e.renderPass)}getPickingInfo({info:e,mode:t,sourceLayer:r}){let{index:i}=e;if(i>=0){if(Array.isArray(this.props.data))e.object=this.props.data[i]}return e}raiseError(e,t){if(t)e=Error(`${t}: ${e.message}`,{cause:e});if(!this.props.onError?.(e))this.context?.onError?.(e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return this._getNeedsRedraw(e)}needsUpdate(){if(!this.internalState)return!1;return this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams())}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(e){if(!this.internalState)return;let t=this.internalState.viewport;if(this.internalState.viewport=e,!t||!KO({oldViewport:t,viewport:e}))if(this.setChangeFlags({viewportChanged:!0}),this.isComposite){if(this.needsUpdate())this.setNeedsUpdate()}else this._update()}invalidateAttribute(e="all"){let t=this.getAttributeManager();if(!t)return;if(e==="all")t.invalidateAll();else t.invalidate(e)}updateAttributes(e){let t=!1;for(let r in e)if(e[r].layoutChanged())t=!0;for(let r of this.getModels())this._setModelAttributes(r,e,t)}_updateAttributes(){let e=this.getAttributeManager();if(!e)return;let t=this.props,r=this.getNumInstances(),i=this.getStartIndices();e.update({data:t.data,numInstances:r,startIndices:i,props:t,transitions:t.transitions,buffers:t.data.attributes,context:this});let n=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(n)}_updateAttributeTransition(){let e=this.getAttributeManager();if(e)e.updateTransition()}_updateUniformTransition(){let{uniformTransitions:e}=this.internalState;if(e.active){let t=e.update(),r=Object.create(this.props);for(let i in t)Object.defineProperty(r,i,{value:t[i]});return r}return this.props}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;let r=Math.floor(Ke.length/4);this.internalState.usesPickingColorCache=!0;let i=t>0&&Ke[0]===0;if(r<t||i){if(t>ME)I.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")();Ke=ot.allocate(Ke,t,{size:4,copy:!0,maxCount:Math.max(t,ME)});let n=Math.floor(Ke.length/4),o=[0,0,0],s=i?0:r;for(let a=s;a<n;a++)this.encodePickingColor(a,o),Ke[a*4+0]=o[0],Ke[a*4+1]=o[1],Ke[a*4+2]=o[2],Ke[a*4+3]=0}e.value=Ke.subarray(0,t*4)}_setModelAttributes(e,t,r=!1){if(!Object.keys(t).length)return;let i=this.getAttributeManager();if(i?.hasBufferGroups()){this._setGroupedModelAttributes(e,i,t);return}if(r){let a=this.getAttributeManager();e.setBufferLayout(a.getBufferLayouts(e)),t=a.getAttributes()}let n=e.userData?.excludeAttributes||{},o={},s={};for(let a in t){if(n[a])continue;let c=t[a].getValue();for(let l in c){let f=c[l];if(f instanceof B)if(t[a].settings.isIndexed)e.setIndexBuffer(f);else o[l]=f;else if(f)s[l]=f}}e.setAttributes(o),e.setConstantAttributes(s)}_setGroupedModelAttributes(e,t,r){let i=e.userData?.excludeAttributes||{},n=t.getBufferGroupBindings(r,e,i);e.setBufferLayout(n.bufferLayouts);let o={...n.buffers},s={},a=t.getAttributes();for(let c in a){if(i[c]||n.groupedAttributeIds.has(c))continue;let l=a[c],f=l.getValue();for(let u in f){let d=f[u];if(d instanceof B)if(l.settings.isIndexed)e.setIndexBuffer(d);else o[u]=d;else if(d)s[u]=d}}e.setAttributes(o),e.setConstantAttributes(s)}disablePickingIndex(e){let t=this.props.data;if(!("attributes"in t)){this._disablePickingIndex(e);return}let r=this.getAttributeManager().attributes,i=Pp(r),n=Sp(r),o=i&&t.attributes&&t.attributes[i.id];if(o&&o.value){let a=o.value;for(let c=0;c<t.length;c++){let l=i.getVertexOffset(c);if(a[l]===e)this._disablePickingIndex(c)}return}let s=n&&t.attributes&&t.attributes[n.id];if(s&&s.value){let a=s.value,c=this.encodePickingColor(e);for(let l=0;l<t.length;l++){let f=n.getVertexOffset(l);if(a[f]===c[0]&&a[f+1]===c[1]&&a[f+2]===c[2])this._disablePickingIndex(l)}}else this._disablePickingIndex(e)}_disablePickingIndex(e){let t=this.getAttributeManager().attributes,r=Pp(t);if(r){let s=r.getVertexOffset(e),a=r.getVertexOffset(e+1),c=new Uint32Array(a-s);c.fill(io),r.buffer.write(c,s*c.BYTES_PER_ELEMENT);return}let i=Sp(t);if(!i){if(this.internalState)xx(this.internalState.disabledPickingIndices,e);return}let n=i.getVertexOffset(e),o=i.getVertexOffset(e+1);i.buffer.write(new Uint8Array(o-n),n)}restorePickingColors(){let e=this.getAttributeManager().attributes,t=IE(e);if(!t){if(this.internalState)this.internalState.disabledPickingIndices.length=0;return}let r=Sp(e);if(this.internalState.usesPickingColorCache&&r&&r.value.buffer!==Ke.buffer)r.value=Ke.subarray(0,r.value.length);t.updateSubBuffer({startOffset:0})}_initialize(){V(!this.internalState),Q(HO,this);let e=this._getAttributeManager();this.internalState=new ul({attributeManager:e,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(I.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),e)}),this.internalState.uniformTransitions=new ol(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(let t of this.props.extensions)t.initializeState.call(this,this.context,t);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(e){Q(ZO,this,this===e);let{state:t,internalState:r}=e;if(this===e)return;this.internalState=r,this.state=t,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps())}_update(){let e=this.needsUpdate();if(Q(YO,this,e),!e)return;this.context.stats.get("Layer updates").incrementCount();let t=this.props,r=this.context,i=this.internalState,n=r.viewport,o=this._updateUniformTransition();i.propsInTransition=o,r.viewport=i.viewport||n,this.props=o;try{let s=this._getUpdateParams(),a=this.getModels();if(r.device)this.updateState(s);else try{this.updateState(s)}catch(l){}for(let l of this.props.extensions)l.updateState.call(this,s,l);this.setNeedsRedraw(),this._updateAttributes();let c=this.getModels()[0]!==a[0];this._postUpdate(s,c)}finally{r.viewport=n,this.props=t,this._clearChangeFlags(),i.needsUpdate=!1,i.resetOldProps()}}_finalize(){Q(qO,this),this.finalizeState(this.context);for(let e of this.props.extensions)e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:r={},parameters:i={}}){this._updateAttributeTransition();let n=this.props,o=this.context;this.props=this.internalState.propsInTransition||n;try{if(t)this.setShaderModuleProps(t);let{getPolygonOffset:s}=this.props,a=s&&s(r)||[0,0];if(o.device instanceof Be)o.device.setParametersWebGL({polygonOffset:a});let c=o.device instanceof Be?null:JO(i);if(eB(this.getModels(),e,i,c),o.device instanceof Be)o.device.withParametersWebGL(i,()=>{let l={renderPass:e,shaderModuleProps:t,uniforms:r,parameters:i,context:o};for(let f of this.props.extensions)f.draw.call(this,l,f);this.draw(l)});else{if(c?.renderPassParameters)e.setParameters(c.renderPassParameters);let l={renderPass:e,shaderModuleProps:t,uniforms:r,parameters:i,context:o};for(let f of this.props.extensions)f.draw.call(this,l,f);this.draw(l)}}finally{this.props=n}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(e){if(!this.internalState)return;let{changeFlags:t}=this.internalState;for(let i in e)if(e[i]){let n=!1;switch(i){case"dataChanged":let o=e[i],s=t[i];if(o&&Array.isArray(s))t.dataChanged=Array.isArray(o)?s.concat(o):o,n=!0;default:if(!t[i])t[i]=e[i],n=!0}if(n)Q(jO,this,i,e)}let r=Boolean(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=r,t.somethingChanged=r||t.viewportChanged||t.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(e,t){let r=bE(e,t);if(r.updateTriggersChanged){for(let i in r.updateTriggersChanged)if(r.updateTriggersChanged[i])this.invalidateAttribute(i)}if(r.transitionsChanged)for(let i in r.transitionsChanged)this.internalState.uniformTransitions.add(i,t[i],e[i],e.transitions?.[i]);return this.setChangeFlags(r)}validateProps(){xE(this.props)}updateAutoHighlight(e){if(this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex))this._updateAutoHighlight(e)}_updateAutoHighlight(e){let t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:r}=this.props;if(e.picked&&typeof r==="function")t.highlightColor=r(e);this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){let e=this.context;return new rl(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){let{props:r,oldProps:i}=e,n=this.state.model;if(n?.isInstanced)n.setInstanceCount(this.getNumInstances());let{autoHighlight:o,highlightedObjectIndex:s,highlightColor:a}=r;if(t||i.autoHighlight!==o||i.highlightedObjectIndex!==s||i.highlightColor!==a){let c={};if(Array.isArray(a))c.highlightColor=a;if(t||i.autoHighlight!==o||s!==i.highlightedObjectIndex)c.highlightedObjectColor=Number.isFinite(s)&&s>=0?this.encodePickingColor(s):null;this.setShaderModuleProps({picking:c})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(e){if(!this.internalState)return!1;let t=!1;t=t||this.internalState.needsRedraw&&this.id;let r=this.getAttributeManager(),i=r?r.getNeedsRedraw(e):!1;if(t=t||i,t)for(let n of this.props.extensions)n.onNeedsRedraw.call(this,n);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}}dl.defaultProps=QO;dl.layerName="Layer";var Te=dl;function JO(e){let{blendConstant:t,...r}=e;return t?{pipelineParameters:r,renderPassParameters:{blendConstant:t}}:{pipelineParameters:r}}function eB(e,t,r,i){for(let n of e)if(n.device.type==="webgpu")tB(n,t),n.setParameters({...n.parameters,...i?.pipelineParameters});else n.setParameters(r)}function tB(e,t){let r=t.props.framebuffer||(t.framebuffer??null);if(!r)return;let i=r.colorAttachments.map((s)=>s?.texture?.format??null),n=r.depthStencilAttachment?.texture?.format,o=e;if(!rB(o.props.colorAttachmentFormats,i)||o.props.depthStencilAttachmentFormat!==n)o.props.colorAttachmentFormats=i,o.props.depthStencilAttachmentFormat=n,o._setPipelineNeedsUpdate("attachment formats")}function rB(e,t){if(e===t)return!0;if(!e||!t||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}var iB="compositeLayer.renderLayers";class Tp extends Te{get isComposite(){return!0}get isDrawable(){return!1}get isLoaded(){return super.isLoaded&&this.getSubLayers().every((e)=>e.isLoaded)}getSubLayers(){return this.internalState&&this.internalState.subLayers||[]}initializeState(e){}setState(e){super.setState(e),this.setNeedsUpdate()}getPickingInfo({info:e}){let{object:t}=e;if(!(t&&t.__source&&t.__source.parent&&t.__source.parent.id===this.id))return e;return e.object=t.__source.object,e.index=t.__source.index,e}filterSubLayer(e){return!0}shouldRenderSubLayer(e,t){return t&&t.length}getSubLayerClass(e,t){let{_subLayerProps:r}=this.props;return r&&r[e]&&r[e].type||t}getSubLayerRow(e,t,r){return e.__source={parent:this,object:t,index:r},e}getSubLayerAccessor(e){if(typeof e==="function"){let t={index:-1,data:this.props.data,target:[]};return(r,i)=>{if(r&&r.__source)return t.index=r.__source.index,e(r.__source.object,t);return e(r,i)}}return e}getSubLayerProps(e={}){let{opacity:t,pickable:r,visible:i,parameters:n,getPolygonOffset:o,highlightedObjectIndex:s,autoHighlight:a,highlightColor:c,coordinateSystem:l,coordinateOrigin:f,wrapLongitude:u,positionFormat:d,modelMatrix:h,extensions:p,fetch:g,operation:m,_subLayerProps:x}=this.props,y={id:"",updateTriggers:{},opacity:t,pickable:r,visible:i,parameters:n,getPolygonOffset:o,highlightedObjectIndex:s,autoHighlight:a,highlightColor:c,coordinateSystem:l,coordinateOrigin:f,wrapLongitude:u,positionFormat:d,modelMatrix:h,extensions:p,fetch:g,operation:m},_=x&&e.id&&x[e.id],v=_&&_.updateTriggers,w=e.id||"sublayer";if(_){let P=this.props[Ue],L=e.type?e.type._propTypes:{};for(let S in _){let C=L[S]||P[S];if(C&&C.type==="accessor")_[S]=this.getSubLayerAccessor(_[S])}}Object.assign(y,e,_),y.id=`${this.props.id}-${w}`,y.updateTriggers={all:this.props.updateTriggers?.all,...e.updateTriggers,...v};for(let P of p){let L=P.getSubLayerProps.call(this,P);if(L)Object.assign(y,L,{updateTriggers:Object.assign(y.updateTriggers,L.updateTriggers)})}return y}_updateAutoHighlight(e){for(let t of this.getSubLayers())t.updateAutoHighlight(e)}_getAttributeManager(){return null}_postUpdate(e,t){let r=this.internalState.subLayers,i=!r||this.needsUpdate();if(i){let n=this.renderLayers();r=Di(n,Boolean),this.internalState.subLayers=r}Q(iB,this,i,r);for(let n of r)n.parent=this}}Tp.layerName="CompositeLayer";var ko=Tp;O();class ei{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:t={}}=e;this.typedArrayManager=ot,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);let{data:t,buffers:r={},getGeometry:i,geometryBuffer:n,positionFormat:o,dataChanged:s,normalize:a=!0}=this.opts;if(this.data=t,this.getGeometry=i,this.positionSize=n&&n.size||(o==="XY"?2:3),this.buffers=r,this.normalize=a,n){if(V(t.startIndices),this.getGeometry=this.getGeometryFromBuffer(n),!a)r.vertexPositions=n}if(this.geometryBuffer=r.vertexPositions,Array.isArray(s))for(let c of s)this._rebuildGeometry(c);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometryFromBuffer(e){let t=e.value||e;if(!ArrayBuffer.isView(t))return null;return Lc(t,{size:this.positionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices})}_allocate(e,t){let{attributes:r,buffers:i,_attributeDefs:n,typedArrayManager:o}=this;for(let s in n)if(s in i)o.release(r[s]),r[s]=null;else{let a=n[s];a.copy=t,r[s]=o.allocate(r[s],e,a)}}_forEachGeometry(e,t,r){let{data:i,getGeometry:n}=this,{iterable:o,objectInfo:s}=lt(i,t,r);for(let a of o){s.index++;let c=n?n(a,s):null;e(c,s.index)}}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:r,instanceCount:i}=this,{data:n,geometryBuffer:o}=this,{startRow:s=0,endRow:a=1/0}=e||{},c={};if(!e)t=[0],r=[0];if(this.normalize||!o)this._forEachGeometry((f,u)=>{let d=f&&this.normalizeGeometry(f);c[u]=d,r[u+1]=r[u]+(d?this.getGeometrySize(d):0)},s,a),i=r[r.length-1];else if(r=n.startIndices,i=r[n.length]||0,ArrayBuffer.isView(o))i=i||o.length/this.positionSize;else if(o instanceof B){let f=this.positionSize*4;i=i||o.byteLength/f}else if(o.buffer){let f=o.stride||this.positionSize*4;i=i||o.buffer.byteLength/f}else if(o.value){let f=o.value,u=o.stride/f.BYTES_PER_ELEMENT||this.positionSize;i=i||f.length/u}this._allocate(i,Boolean(e)),this.indexStarts=t,this.vertexStarts=r,this.instanceCount=i;let l={};this._forEachGeometry((f,u)=>{let d=c[u]||f;l.vertexStart=r[u],l.indexStart=t[u];let h=u<r.length-1?r[u+1]:i;l.geometrySize=h-r[u],l.geometryIndex=u,this.updateGeometryAttributes(d,l)},s,a),this.vertexCount=t[t.length-1]}}H();var RE={name:"line",source:"",vs:`layout(std140) uniform lineUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float useShortestPath;
  highp int widthUnits;
} line;
`,fs:`layout(std140) uniform lineUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float useShortestPath;
  highp int widthUnits;
} line;
`,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",useShortestPath:"f32",widthUnits:"i32"}};var OE=`// ---------- Helper Structures & Functions ----------

// Placeholder filter functions.
fn deckgl_filter_size(offset: vec3<f32>, geometry: Geometry) -> vec3<f32> {
  return offset;
}
fn deckgl_filter_gl_position(p: vec4<f32>, geometry: Geometry) -> vec4<f32> {
  if (picking.isAttribute > 0.5) {
    // For depth picking, write normalized depth into the picking payload.
    // This mirrors the legacy DECKGL_FILTER_GL_POSITION hook on WebGL.
  }
  return p;
}

// Compute an extrusion offset given a line direction (in clipspace),
// an offset direction (-1 or 1), and a width in pixels.
// Assumes a uniform "project" with a viewportSize field is available.
fn getExtrusionOffset(line_clipspace: vec2<f32>, offset_direction: f32, width: f32) -> vec2<f32> {
  // project.viewportSize should be provided as a uniform (not shown here)
  let dir_screenspace = normalize(line_clipspace * project.viewportSize);
  // Rotate by 90°: (x,y) becomes (-y,x)
  let rotated = vec2<f32>(-dir_screenspace.y, dir_screenspace.x);
  return rotated * offset_direction * width / 2.0;
}

// Splits the line between two points at a given x coordinate.
// Interpolates the y and z components.
fn splitLine(a: vec3<f32>, b: vec3<f32>, x: f32) -> vec3<f32> {
  let t: f32 = (x - a.x) / (b.x - a.x);
  return vec3<f32>(x, a.yz + t * (b.yz - a.yz));
}

// ---------- Uniforms & Global Structures ----------

struct LineUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  useShortestPath: f32,
  widthUnits: i32,
};

@group(0) @binding(0)
var<uniform> line: LineUniforms;



// ---------- Vertex Output Structure ----------

struct Varyings {
  @builtin(position) gl_Position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) uv: vec2<f32>,
  @location(2) pickingColor: vec3<f32>,
};

// ---------- Vertex Shader Entry Point ----------

@vertex
fn vertexMain(
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec3<f32>,
  @location(1) instanceSourcePositions: vec3<f32>,
  @location(2) instanceTargetPositions: vec3<f32>,
  @location(3) instanceSourcePositions64Low: vec3<f32>,
  @location(4) instanceTargetPositions64Low: vec3<f32>,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceWidths: f32
) -> Varyings {
  geometry.worldPosition = instanceSourcePositions;
  geometry.worldPositionAlt = instanceTargetPositions;

  var source_world: vec3<f32> = instanceSourcePositions;
  var target_world: vec3<f32> = instanceTargetPositions;
  var source_world_64low: vec3<f32> = instanceSourcePositions64Low;
  var target_world_64low: vec3<f32> = instanceTargetPositions64Low;

  // Apply shortest-path adjustments if needed.
  if (line.useShortestPath > 0.5 || line.useShortestPath < -0.5) {
    source_world.x = (source_world.x + 180.0 % 360.0) - 180.0;
    target_world.x = (target_world.x + 180.0 % 360.0) - 180.0;
    let deltaLng: f32 = target_world.x - source_world.x;

    if (deltaLng * line.useShortestPath > 180.0) {
      source_world.x = source_world.x + 360.0 * line.useShortestPath;
      source_world = splitLine(source_world, target_world, 180.0 * line.useShortestPath);
      source_world_64low = vec3<f32>(0.0, 0.0, 0.0);
    } else if (deltaLng * line.useShortestPath < -180.0) {
      target_world.x = target_world.x + 360.0 * line.useShortestPath;
      target_world = splitLine(source_world, target_world, 180.0 * line.useShortestPath);
      target_world_64low = vec3<f32>(0.0, 0.0, 0.0);
    } else if (line.useShortestPath < 0.0) {
      var abortOut: Varyings;
      abortOut.gl_Position = vec4<f32>(0.0);
      abortOut.vColor = vec4<f32>(0.0);
      abortOut.uv = vec2<f32>(0.0);
      return abortOut;
    }
  }

  // Project Pos and target positions to clip space.
  let sourceResult = project_position_to_clipspace_and_commonspace(source_world, source_world_64low, vec3<f32>(0.0));
  let targetResult = project_position_to_clipspace_and_commonspace(target_world, target_world_64low, vec3<f32>(0.0));
  let sourcePos: vec4<f32> = sourceResult.clipPosition;
  let targetPos: vec4<f32> = targetResult.clipPosition;
  let source_commonspace: vec4<f32> = sourceResult.commonPosition;
  let target_commonspace: vec4<f32> = targetResult.commonPosition;

  // Interpolate along the line segment.
  let segmentIndex: f32 = positions.x;
  let p: vec4<f32> = sourcePos + segmentIndex * (targetPos - sourcePos);
  geometry.position = source_commonspace + segmentIndex * (target_commonspace - source_commonspace);
#ifdef ANTIALIASING
  var uv: vec2<f32> = positions.xy;
#else
  let uv: vec2<f32> = positions.xy;
#endif
  geometry.uv = uv;
  geometry.pickingColor = picking_getPickingColorFromIndex(instanceIndex);

  // Determine width in pixels.
  let widthPixels: f32 = clamp(
    project_unit_size_to_pixel(instanceWidths * line.widthScale, line.widthUnits),
    line.widthMinPixels, line.widthMaxPixels
  );

  // Compute extrusion offset.
  let extrusion: vec2<f32> = getExtrusionOffset(targetPos.xy - sourcePos.xy, positions.y, widthPixels);
  let offset: vec3<f32> = vec3<f32>(extrusion, 0.0);

  // Apply deck.gl filter functions.
#ifdef ANTIALIASING
  var filteredOffset = deckgl_filter_size(offset, geometry);
  let halfWidthPixels = length(filteredOffset.xy);
  if (halfWidthPixels > 0.0) {
    // Keep the declared edge at abs(uv.y) == 1 while rasterizing the outer half of the centered
    // one-device-pixel coverage ramp.
    let coverageScale = 1.0 + 0.5 / project.devicePixelRatio / halfWidthPixels;
    filteredOffset *= coverageScale;
    uv.y *= coverageScale;
  }
  geometry.uv = uv;
#else
  let filteredOffset = deckgl_filter_size(offset, geometry);
#endif
  let filteredP = deckgl_filter_gl_position(p, geometry);

  let clipOffset: vec2<f32> = project_pixel_size_to_clipspace(filteredOffset.xy);
  let finalPosition: vec4<f32> = filteredP + vec4<f32>(clipOffset, 0.0, 0.0);

  // Compute color.
  var vColor: vec4<f32> = vec4<f32>(instanceColors.rgb, instanceColors.a * layer.opacity);
  // vColor = deckgl_filter_color(vColor, geometry);

  var output: Varyings;
  output.gl_Position = finalPosition;
  output.vColor = vColor;
  output.uv = uv;
  output.pickingColor = geometry.pickingColor;
  return output;
}

@fragment
fn fragmentMain(
  @location(0) vColor: vec4<f32>,
  @location(1) uv: vec2<f32>,
  @location(2) pickingColor: vec3<f32>
) -> @location(0) vec4<f32> {
  // Create and initialize geometry with the provided uv.
  var geometry: Geometry;
  geometry.uv = uv;

  // Start with the input color.
  var fragColor: vec4<f32> = vColor;

#ifdef ANTIALIASING
  // Distance to the edge in device pixels, from the derivative of uv.y. Taken in uniform control
  // flow, ahead of the picking discard below
  let edgeCoord = abs(uv.y);
  let edgePixels = (1.0 - edgeCoord) / max(fwidth(edgeCoord), 1e-6);

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  // Feather one device pixel across the width, before premultiplication below. The ends are left
  // hard - they abut neighbors
  fragColor.a *= smoothedge(0.0, edgePixels);
#endif

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(pickingColor)) {
      discard;
    }
    return vec4<f32>(pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
}
`;var BE=`#version 300 es
#define SHADER_NAME line-layer-vertex-shader
in vec3 positions;
in vec3 instanceSourcePositions;
in vec3 instanceTargetPositions;
in vec3 instanceSourcePositions64Low;
in vec3 instanceTargetPositions64Low;
in vec4 instanceColors;
in float instanceWidths;
out vec4 vColor;
out vec2 uv;
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction, float width) {
vec2 dir_screenspace = normalize(line_clipspace * project.viewportSize);
dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
return dir_screenspace * offset_direction * width / 2.0;
}
vec3 splitLine(vec3 a, vec3 b, float x) {
float t = (x - a.x) / (b.x - a.x);
return vec3(x, mix(a.yz, b.yz, t));
}
void main(void) {
geometry.worldPosition = instanceSourcePositions;
geometry.worldPositionAlt = instanceTargetPositions;
vec3 source_world = instanceSourcePositions;
vec3 target_world = instanceTargetPositions;
vec3 source_world_64low = instanceSourcePositions64Low;
vec3 target_world_64low = instanceTargetPositions64Low;
if (line.useShortestPath > 0.5 || line.useShortestPath < -0.5) {
source_world.x = mod(source_world.x + 180., 360.0) - 180.;
target_world.x = mod(target_world.x + 180., 360.0) - 180.;
float deltaLng = target_world.x - source_world.x;
if (deltaLng * line.useShortestPath > 180.) {
source_world.x += 360. * line.useShortestPath;
source_world = splitLine(source_world, target_world, 180. * line.useShortestPath);
source_world_64low = vec3(0.0);
} else if (deltaLng * line.useShortestPath < -180.) {
target_world.x += 360. * line.useShortestPath;
target_world = splitLine(source_world, target_world, 180. * line.useShortestPath);
target_world_64low = vec3(0.0);
} else if (line.useShortestPath < 0.) {
gl_Position = vec4(0.);
return;
}
}
vec4 source_commonspace;
vec4 target_commonspace;
vec4 source = project_position_to_clipspace(source_world, source_world_64low, vec3(0.), source_commonspace);
vec4 target = project_position_to_clipspace(target_world, target_world_64low, vec3(0.), target_commonspace);
float segmentIndex = positions.x;
vec4 p = mix(source, target, segmentIndex);
geometry.position = mix(source_commonspace, target_commonspace, segmentIndex);
uv = positions.xy;
geometry.uv = uv;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
float widthPixels = clamp(
project_size_to_pixel(instanceWidths * line.widthScale, line.widthUnits),
line.widthMinPixels, line.widthMaxPixels
);
vec3 offset = vec3(
getExtrusionOffset(target.xy - source.xy, positions.y, widthPixels),
0.0);
DECKGL_FILTER_SIZE(offset, geometry);
#ifdef ANTIALIASING
float halfWidthPixels = length(offset.xy);
if (halfWidthPixels > 0.0) {
float coverageScale = 1.0 + 0.5 / project.devicePixelRatio / halfWidthPixels;
offset.xy *= coverageScale;
uv.y *= coverageScale;
}
geometry.uv = uv;
#endif
DECKGL_FILTER_GL_POSITION(p, geometry);
gl_Position = p + vec4(project_pixel_size_to_clipspace(offset.xy), 0.0, 0.0);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vColor, geometry);
}
`;var kE=`#version 300 es
#define SHADER_NAME line-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
fragColor = vColor;
#ifdef ANTIALIASING
float edgeCoord = abs(uv.y);
float edgePixels = (1.0 - edgeCoord) / max(fwidth(edgeCoord), 1e-6);
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
fragColor.a *= smoothedge(0.0, edgePixels);
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var nB=[0,0,0,255],oB={getSourcePosition:{type:"accessor",value:(e)=>e.sourcePosition},getTargetPosition:{type:"accessor",value:(e)=>e.targetPosition},getColor:{type:"accessor",value:nB},getWidth:{type:"accessor",value:1},widthUnits:"pixels",widthScale:{type:"number",value:1,min:0},widthMinPixels:{type:"number",value:0,min:0},widthMaxPixels:{type:"number",value:Number.MAX_SAFE_INTEGER,min:0},antialiasing:!1};class hl extends Te{getBounds(){return this.getAttributeManager()?.getBounds(["instanceSourcePositions","instanceTargetPositions"])}getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:BE,fs:kE,source:OE,defines:e?{ANTIALIASING:1}:{},modules:[Me,Ce,Ie,RE]})}get wrapLongitude(){return!1}initializeState(){this.getAttributeManager().addInstanced({instanceSourcePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getSourcePosition"},instanceTargetPositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getTargetPosition"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,accessor:"getColor",defaultValue:[0,0,0,255]},instanceWidths:{size:1,transition:!0,accessor:"getWidth",defaultValue:1}})}updateState(e){super.updateState(e);let{props:t,oldProps:r,changeFlags:i}=e;if(i.extensionsChanged||t.antialiasing!==r.antialiasing)this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll()}draw({uniforms:e}){let{widthUnits:t,widthScale:r,widthMinPixels:i,widthMaxPixels:n,wrapLongitude:o}=this.props,s=this.state.model,a={widthUnits:ne[t],widthScale:r,widthMinPixels:i,widthMaxPixels:n,useShortestPath:o?1:0};if(s.shaderInputs.setProps({line:a}),s.draw(this.context.renderPass),o)s.shaderInputs.setProps({line:{...a,useShortestPath:-1}}),s.draw(this.context.renderPass)}_getModel(){let e=[0,-1,0,0,1,0,1,-1,0,1,1,0];return new X(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new ce({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array(e)}}}),isInstanced:!0})}}hl.layerName="LineLayer";hl.defaultProps=oB;var DE=hl;H();var NE={name:"scatterplot",vs:`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,fs:`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}};var FE=`#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`;var zE=`#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function UE(e){return`// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)")}var sB={name:"clip",source:`struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 1 &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 0 &&
    !clip_isInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>"},defaultUniforms:{enabled:0,mode:0,bounds:[0,0,1,1]},getUniforms(e={}){let t={};if(e.enabled!==void 0)t.enabled=e.enabled?1:0;if(e.mode!==void 0)t.mode=e.mode==="instance"?1:0;if(e.bounds!==void 0)t.bounds=e.bounds;return t}},sn=sB;var GE=[0,0,0,255],aB={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:(e)=>e.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:GE},getLineColor:{type:"accessor",value:GE},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class pl extends Te{getShaders(){let e=Boolean(this.props.data?.attributes?.rowIndexes);return super.getShaders({vs:FE,fs:zE,source:UE(e),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[Me,Ce,Ie,NE,...this.context.device.type==="webgpu"?[sn]:[]]})}initializeState(){let e=this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...e})}updateState(e){if(super.updateState(e),e.changeFlags.extensionsChanged)this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll()}draw({uniforms:e}){let{radiusUnits:t,radiusScale:r,radiusMinPixels:i,radiusMaxPixels:n,stroked:o,filled:s,billboard:a,antialiasing:c,lineWidthUnits:l,lineWidthScale:f,lineWidthMinPixels:u,lineWidthMaxPixels:d}=this.props,h={stroked:o,filled:s,billboard:a,antialiasing:c,radiusUnits:ne[t],radiusScale:r,radiusMinPixels:i,radiusMaxPixels:n,lineWidthUnits:ne[l],lineWidthScale:f,lineWidthMinPixels:u,lineWidthMaxPixels:d},p=this.state.model;p.shaderInputs.setProps({scatterplot:h}),p.draw(this.context.renderPass)}_getModel(){let e=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];return new X(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new ce({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array(e)}}}),isInstanced:!0})}}pl.defaultProps=aB;pl.layerName="ScatterplotLayer";var gl=pl;function $E({data:e,getIndex:t,dataRange:r,replace:i}){let{startRow:n=0,endRow:o=1/0}=r,s=e.length,a=s,c=s;for(let d=0;d<s;d++){let h=t(e[d]);if(a>d&&h>=n)a=d;if(h>=o){c=d;break}}let l=a,u=c-a!==i.length?e.slice(c):void 0;for(let d=0;d<i.length;d++)e[l++]=i[d];if(u){for(let d=0;d<u.length;d++)e[l++]=u[d];e.length=l}return{startRow:a,endRow:a+i.length}}function VE(e,t){if(!e)return null;let r="startIndices"in e?e.startIndices[t]:t,i=e.featureIds.value[r];if(r!==-1)return cB(e,i,r);return null}function cB(e,t,r){let i={properties:{...e.properties[t]}};for(let n in e.numericProps)i.properties[n]=e.numericProps[n].value[r];return i}function WE(e){let t={points:null,lines:null,polygons:null};for(let r in t){let i=e[r].globalFeatureIds.value;t[r]=new Uint32Array(i)}return t}H();var jE={name:"icon",vs:`layout(std140) uniform iconUniforms {
  float sizeScale;
  vec2 iconsTextureDim;
  float sizeBasis;
  float sizeMinPixels;
  float sizeMaxPixels;
  bool billboard;
  highp int sizeUnits;
  float alphaCutoff;
} icon;
`,fs:`layout(std140) uniform iconUniforms {
  float sizeScale;
  vec2 iconsTextureDim;
  float sizeBasis;
  float sizeMinPixels;
  float sizeMaxPixels;
  bool billboard;
  highp int sizeUnits;
  float alphaCutoff;
} icon;
`,uniformTypes:{sizeScale:"f32",iconsTextureDim:"vec2<f32>",sizeBasis:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",billboard:"f32",sizeUnits:"i32",alphaCutoff:"f32"}};var HE=`#version 300 es
#define SHADER_NAME icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float iconConstraint = icon.sizeBasis == 0.0 ? iconSize.x : iconSize.y;
float instanceScale = iconConstraint == 0.0 ? 0.0 : sizePixels / iconConstraint;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`;var YE=`#version 300 es
#define SHADER_NAME icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in float vColorMode;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
vec4 texColor = texture(iconsTexture, vTextureCoords);
vec3 color = mix(texColor.rgb, vColor.rgb, vColorMode);
float a = texColor.a * layer.opacity * vColor.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color, a);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function qE(e){return`struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, s), vec2<f32>(-s, c));
  return rotation * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  // write geometry fields used by filters + FS
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  // convert size in meters to pixels, then clamp
  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );

  // scale icon height to match instanceSize
  let iconConstraint = select(iconSize.y, iconSize.x, icon.sizeBasis == 0.0);
  let instanceScale = select(sizePixels / iconConstraint, 0.0, iconConstraint == 0.0);

  // scale and rotate vertex in "pixel" units; then add per-instance pixel offset
  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  if (icon.billboard != 0) {
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0)); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);

    var offset = vec3<f32>(pixelOffset, 0.0);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipOffset = project_pixel_size_to_clipspace(offset.xy);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
    outp.position = pos;
  } else {
    var offset_common = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    // DECKGL_FILTER_SIZE(offset_common, geometry);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offset_common); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);
    outp.position = pos;
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.vColor = inp.instanceColors;
  // DECKGL_FILTER_COLOR(outp.vColor, geometry);

  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = geometry.pickingColor;

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  // expose to deck.gl filter hooks
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);

  // if colorMode == 0, use pixel color from the texture
  // if colorMode == 1 (or picking), use texture as transparency mask
  let rgb = mix(texColor.rgb, inp.vColor.rgb, inp.vColorMode);
  let a = texColor.a * layer.opacity * inp.vColor.a;

  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(10) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(inp.rowIndexes)":"picking_getPickingColorFromIndex(inp.instanceIndex)")}var lB=1024,fB=4,ZE=()=>{},XE={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},uB={x:0,y:0,width:0,height:0};function dB(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function hB(e,t,r,i){let n=Math.min(r/t.width,i/t.height),o=Math.floor(t.width*n),s=Math.floor(t.height*n);if(n===1)return{image:t,width:o,height:s};return e.canvas.height=s,e.canvas.width=o,e.clearRect(0,0,o,s),e.drawImage(t,0,0,t.width,t.height,0,0,o,s),{image:e.canvas,width:o,height:s}}function Do(e){return e&&(e.id||e.url)}function QE(e){let{device:t}=e;if(t.type==="webgl")e.generateMipmapsWebGL();else if(t.type==="webgpu")t.generateMipmapsWebGPU(e)}function pB(e,t,r,i){let{width:n,height:o,device:s}=e,a=s.createTexture({format:"rgba8unorm",width:t,height:r,sampler:i,mipLevels:s.getMipLevelCount(t,r)}),c=s.createCommandEncoder();c.copyTextureToTexture({sourceTexture:e,destinationTexture:a,width:n,height:o});let l=c.finish();return s.submit(l),QE(a),e.destroy(),a}function KE(e,t,r){for(let i=0;i<t.length;i++){let{icon:n,xOffset:o}=t[i],s=Do(n);e[s]={...n,x:o,y:r}}}function gB({icons:e,buffer:t,mapping:r={},xOffset:i=0,yOffset:n=0,rowHeight:o=0,canvasWidth:s}){let a=[];for(let c=0;c<e.length;c++){let l=e[c],f=Do(l);if(!r[f]){let{height:u,width:d}=l;if(i+d+t>s)KE(r,a,n),i=0,n=o+n+t,o=0,a=[];a.push({icon:l,xOffset:i}),i=i+d+t,o=Math.max(o,u)}}if(a.length>0)KE(r,a,n);return{mapping:r,rowHeight:o,xOffset:i,yOffset:n,canvasWidth:s,canvasHeight:dB(o+n+t)}}function mB(e,t,r){if(!e||!t)return null;r=r||{};let i={},{iterable:n,objectInfo:o}=lt(e);for(let s of n){o.index++;let a=t(s,o),c=Do(a);if(!a)throw Error("Icon is missing.");if(!a.url)throw Error("Icon url is missing.");if(!i[c]&&(!r[c]||a.url!==r[c].url))i[c]={...a,source:s,sourceIndex:o.index}}return i}class ml{constructor(e,{onUpdate:t=ZE,onError:r=ZE}){this._loadOptions=null,this._texture=null,this._externalTexture=null,this._mapping={},this._samplerParameters=null,this._pendingCount=0,this._autoPacking=!1,this._xOffset=0,this._yOffset=0,this._rowHeight=0,this._buffer=fB,this._canvasWidth=lB,this._canvasHeight=0,this._canvas=null,this.device=e,this.onUpdate=t,this.onError=r}finalize(){this._texture?.delete()}getTexture(){return this._texture||this._externalTexture}getIconMapping(e){let t=this._autoPacking?Do(e):e;return this._mapping[t]||uB}setProps({loadOptions:e,autoPacking:t,iconAtlas:r,iconMapping:i,textureParameters:n}){if(e)this._loadOptions=e;if(t!==void 0)this._autoPacking=t;if(i)this._mapping=i;if(r)this._texture?.delete(),this._texture=null,this._externalTexture=r;if(n)this._samplerParameters=n}get isLoaded(){return this._pendingCount===0}packIcons(e,t){if(!this._autoPacking||typeof document>"u")return;let r=Object.values(mB(e,t,this._mapping)||{});if(r.length>0){let{mapping:i,xOffset:n,yOffset:o,rowHeight:s,canvasHeight:a}=gB({icons:r,buffer:this._buffer,canvasWidth:this._canvasWidth,mapping:this._mapping,rowHeight:this._rowHeight,xOffset:this._xOffset,yOffset:this._yOffset});if(this._rowHeight=s,this._mapping=i,this._xOffset=n,this._yOffset=o,this._canvasHeight=a,!this._texture)this._texture=this.device.createTexture({format:"rgba8unorm",data:null,width:this._canvasWidth,height:this._canvasHeight,sampler:this._samplerParameters||XE,mipLevels:this.device.getMipLevelCount(this._canvasWidth,this._canvasHeight)});if(this._texture.height!==this._canvasHeight)this._texture=pB(this._texture,this._canvasWidth,this._canvasHeight,this._samplerParameters||XE);this.onUpdate(!0),this._canvas=this._canvas||document.createElement("canvas"),this._loadIcons(r)}}_loadIcons(e){let t=this._canvas.getContext("2d",{willReadFrequently:!0});for(let r of e)this._pendingCount++,lr(r.url,this._loadOptions).then((i)=>{let n=Do(r),o=this._mapping[n],{x:s,y:a,width:c,height:l}=o,{image:f,width:u,height:d}=hB(t,i,c,l),h=s+(c-u)/2,p=a+(l-d)/2;if(this._texture?.copyExternalImage({image:f,x:h,y:p,width:u,height:d}),o.x=h,o.y=p,o.width=u,o.height=d,this._texture)QE(this._texture);this.onUpdate(u!==c||d!==l)}).catch((i)=>{this.onError({url:r.url,source:r.source,sourceIndex:r.sourceIndex,loadOptions:this._loadOptions,error:i})}).finally(()=>{this._pendingCount--})}}var JE=[0,0,0,255],_B={iconAtlas:{type:"image",value:null,async:!0},iconMapping:{type:"object",value:{},async:!0},sizeScale:{type:"number",value:1,min:0},billboard:!0,sizeUnits:"pixels",sizeBasis:"height",sizeMinPixels:{type:"number",min:0,value:0},sizeMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},alphaCutoff:{type:"number",value:0.05,min:0,max:1},getPosition:{type:"accessor",value:(e)=>e.position},getIcon:{type:"accessor",value:(e)=>e.icon},getColor:{type:"accessor",value:JE},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},onIconError:{type:"function",value:null,optional:!0},textureParameters:{type:"object",ignore:!0,value:null}};class _l extends Te{getShaders(){let e=Boolean(this.props.data?.attributes?.rowIndexes);return super.getShaders({vs:HE,fs:YE,source:qE(e),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[Me,Ce,Ie,jE]})}initializeState(){this.state={iconManager:new ml(this.context.device,{onUpdate:this._onUpdate.bind(this),onError:this._onError.bind(this)})},this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getSize",defaultValue:1},instanceIconDefs:{size:7,bufferGroup:"icon-instance-data",accessor:"getIcon",transform:this.getInstanceIconDef,shaderAttributes:{instanceOffsets:{size:2,elementOffset:0},instanceIconFrames:{size:4,elementOffset:2},instanceColorModes:{size:1,elementOffset:6}}},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,bufferGroup:"icon-instance-data",accessor:"getColor",defaultValue:JE},instanceAngles:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getAngle"},instancePixelOffset:{size:2,transition:!0,bufferGroup:"icon-instance-data",accessor:"getPixelOffset"},...this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{}})}updateState(e){super.updateState(e);let{props:t,oldProps:r,changeFlags:i}=e,n=this.getAttributeManager(),{iconAtlas:o,iconMapping:s,data:a,getIcon:c,textureParameters:l}=t,{iconManager:f}=this.state;if(typeof o==="string")return;let u=o||this.internalState.isAsyncPropLoading("iconAtlas");if(f.setProps({loadOptions:t.loadOptions,autoPacking:!u,iconAtlas:o,iconMapping:u?s:null,textureParameters:l}),u){if(r.iconMapping!==t.iconMapping)n.invalidate("getIcon")}else if(i.dataChanged||i.updateTriggersChanged&&(i.updateTriggersChanged.all||i.updateTriggersChanged.getIcon))f.packIcons(a,c);if(i.extensionsChanged)this.state.model?.destroy(),this.state.model=this._getModel(),n.invalidateAll()}get isLoaded(){return super.isLoaded&&this.state.iconManager.isLoaded}finalizeState(e){super.finalizeState(e),this.state.iconManager.finalize()}draw({uniforms:e}){this._drawModel(this.state.model)}_drawModel(e){let{sizeScale:t,sizeBasis:r,sizeMinPixels:i,sizeMaxPixels:n,sizeUnits:o,billboard:s,alphaCutoff:a}=this.props,{iconManager:c}=this.state,l=c.getTexture();if(l){let f={iconsTexture:l,iconsTextureDim:[l.width,l.height],sizeUnits:ne[o],sizeScale:t,sizeBasis:r==="height"?1:0,sizeMinPixels:i,sizeMaxPixels:n,billboard:s,alphaCutoff:a};e.shaderInputs.setProps({icon:f}),e.draw(this.context.renderPass)}}_getModel(e=this.props.id){let t=[-1,-1,1,-1,-1,1,1,1];return new X(this.context.device,{...this.getShaders(),id:e,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new ce({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array(t)}}}),isInstanced:!0})}_onUpdate(e){if(e)this.getAttributeManager()?.invalidate("getIcon"),this.setNeedsUpdate();else this.setNeedsRedraw()}_onError(e){let t=this.getCurrentLayer()?.props.onIconError;if(t)t(e);else I.error(e.error.message)()}getInstanceIconDef(e){let{x:t,y:r,width:i,height:n,mask:o,anchorX:s=i/2,anchorY:a=n/2}=this.state.iconManager.getIconMapping(e);return[i/2-s,n/2-a,t,r,i,n,o?1:0]}}_l.defaultProps=_B;_l.layerName="IconLayer";var yl=_l;var eP={name:"sdf",vs:`layout(std140) uniform sdfUniforms {
  float gamma;
  bool enabled;
  float buffer;
  float outlineBuffer;
  vec4 outlineColor;
} sdf;
`,fs:`layout(std140) uniform sdfUniforms {
  float gamma;
  bool enabled;
  float buffer;
  float outlineBuffer;
  vec4 outlineColor;
} sdf;
`,uniformTypes:{gamma:"f32",enabled:"f32",buffer:"f32",outlineBuffer:"f32",outlineColor:"vec4<f32>"}};var No={none:0,start:1,center:2,end:3},yB=`layout(std140) uniform textUniforms {
  highp vec2 cutoffPixels;
  highp ivec2 align;
  highp float fontSize;
  bool flipY;
} text;

#define ALIGN_MODE_START ${No.start}
#define ALIGN_MODE_CENTER ${No.center}
#define ALIGN_MODE_END ${No.end}
`,xl={name:"text",vs:yB,getUniforms:({contentCutoffPixels:e=[0,0],contentAlignHorizontal:t="none",contentAlignVertical:r="none",fontSize:i,viewport:n})=>({cutoffPixels:e,align:[No[t],No[r]],fontSize:i,flipY:n?.flipY??!1}),uniformTypes:{cutoffPixels:"vec2<f32>",align:"vec2<i32>",fontSize:"f32",flipY:"f32"}};var tP=`#version 300 es
#define SHADER_NAME multi-icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
in float rowIndexes;
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
in vec4 instanceClipRect;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
float getPixelOffsetFromAlignment(float anchor, float extent, float clipStart, float clipEnd, int mode) {
if (clipEnd < clipStart) return 0.0;
if (mode == ALIGN_MODE_START) {
return max(- (anchor + clipStart), 0.0);
}
if (mode == ALIGN_MODE_CENTER) {
float _min = max(0., anchor + clipStart);
float _max = min(extent, anchor + clipEnd);
return _min < _max ? (_min + _max) / 2.0 - anchor : 0.0;
}
if (mode == ALIGN_MODE_END) {
return min(extent - (anchor + clipEnd), 0.);
}
return 0.0;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
vec2 anchorPosScreen;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
anchorPosScreen = gl_Position.xy / gl_Position.w;
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
vec4 anchorPos = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0));
anchorPosScreen = anchorPos.xy / anchorPos.w;
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
anchorPosScreen = vec2(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 * project.viewportSize / project.devicePixelRatio;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (text.align.x > 0 || text.align.y > 0) {
vec2 viewportPixels = project.viewportSize / project.devicePixelRatio;
vec2 scrollPixels = vec2(
getPixelOffsetFromAlignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
-getPixelOffsetFromAlignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
);
pixelOffset += scrollPixels;
gl_Position.xy += project_pixel_size_to_clipspace(scrollPixels);
}
if (instanceClipRect.z >= 0.) {
if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.x > 0.) {
float vpWidth = project.viewportSize.x / project.devicePixelRatio;
float l = max(anchorPosScreen.x + xy.x, 0.0);
float r = min(anchorPosScreen.x + xy.x + wh.x, vpWidth);
if (r - l < text.cutoffPixels.x) {
gl_Position = vec4(0.0);
}
}
}
if (instanceClipRect.w >= 0.) {
if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.y > 0.) {
float vpHeight = project.viewportSize.y / project.devicePixelRatio;
float t = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
float b = min(anchorPosScreen.y - xy.y, vpHeight);
if (b - t < text.cutoffPixels.y) {
gl_Position = vec4(0.0);
}
}
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`;var rP=`#version 300 es
#define SHADER_NAME multi-icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
if (!bool(picking.isActive)) {
float alpha = texture(iconsTexture, vTextureCoords).a;
vec4 color = vColor;
if (sdf.enabled) {
float distance = alpha;
alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);
if (sdf.outlineBuffer > 0.0) {
float inFill = alpha;
float inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
color = mix(sdf.outlineColor, vColor, inFill);
alpha = inBorder;
}
}
float a = alpha * color.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color.rgb, a * layer.opacity);
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function xB({collision:e=!1}={}){return`struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32
};

struct SdfUniforms {
  gamma: f32,
  enabled: f32,
  buffer: f32,
  outlineBuffer: f32,
  outlineColor: vec4<f32>
};

${e?`struct CollisionUniforms {
  sort: i32,
  enabled: i32
};
`:""}

const ALIGN_MODE_START: i32 = 1;
const ALIGN_MODE_CENTER: i32 = 2;
const ALIGN_MODE_END: i32 = 3;

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var<uniform> text: TextUniforms;
@group(0) @binding(auto) var<uniform> sdf: SdfUniforms;
${e?"@group(0) @binding(auto) var<uniform> collision: CollisionUniforms;":""}
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;
${e?`@group(0) @binding(auto) var collision_texture : texture_2d<f32>;
`:""}

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, -s), vec2<f32>(s, c));
  return rotation * vertex;
}

fn get_pixel_offset_from_alignment(
  anchor: f32,
  extent: f32,
  clipStart: f32,
  clipEnd: f32,
  mode: i32
) -> f32 {
  if (clipEnd < clipStart) {
    return 0.0;
  }
  if (mode == ALIGN_MODE_START) {
    return max(-(anchor + clipStart), 0.0);
  }
  if (mode == ALIGN_MODE_CENTER) {
    let minValue = max(0.0, anchor + clipStart);
    let maxValue = min(extent, anchor + clipEnd);
    if (minValue < maxValue) {
      return (minValue + maxValue) / 2.0 - anchor;
    }
    return 0.0;
  }
  if (mode == ALIGN_MODE_END) {
    return min(extent - (anchor + clipEnd), 0.0);
  }
  return 0.0;
}

${e?`fn collision_match(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  let textureSize = vec2<i32>(textureDimensions(collision_texture));
  let pixelCoords = clamp(
    vec2<i32>(texCoords * vec2<f32>(textureSize)),
    vec2<i32>(0),
    textureSize - vec2<i32>(1)
  );
  let collisionPickingColor = textureLoad(collision_texture, pixelCoords, 0);
  let delta = dot(abs(collisionPickingColor.rgb - pickingColor), vec3<f32>(1.0));
  return step(delta, 0.001);
}

fn collision_is_visible(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  if (collision.enabled == 0) {
    return 1.0;
  }

  var accumulator = 0.0;
  let stepSize = vec2<f32>(1.0) / project.viewportSize;

  for (var i: i32 = -2; i <= 2; i = i + 1) {
    for (var j: i32 = -2; j <= 2; j = j + 1) {
      let delta = vec2<f32>(f32(j), f32(i)) * stepSize;
      accumulator = accumulator + collision_match(texCoords + delta, pickingColor);
    }
  }

  return pow(accumulator / 25.0, 2.2);
}
`:""}

struct Attributes {
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  @location(10) rowIndexes: u32,
  @location(11) instanceClipRect: vec4<f32>,
  ${e?"@location(12) collisionPriorities: f32,":""}
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  var pos: vec4<f32>;
  var anchorPosScreen: vec2<f32>;
  if (icon.billboard != 0) {
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = pos.xy / pos.w;

    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    let anchorPos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = anchorPos.xy / anchorPos.w;
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offsetCommon);
  }

  anchorPosScreen = vec2<f32>(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 *
    project.viewportSize / project.devicePixelRatio;
  var xy = project_size_vec2(inp.instanceClipRect.xy) * project.scale;
  var wh = project_size_vec2(inp.instanceClipRect.zw) * project.scale;

  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (text.align.x > 0 || text.align.y > 0) {
    let viewportPixels = project.viewportSize / project.devicePixelRatio;
    let scrollPixels = vec2<f32>(
      get_pixel_offset_from_alignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
      -get_pixel_offset_from_alignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
    );
    pixelOffset = pixelOffset + scrollPixels;
    let scrollClipOffset = project_pixel_size_to_clipspace(scrollPixels);
    pos.x = pos.x + scrollClipOffset.x;
    pos.y = pos.y + scrollClipOffset.y;
  }

  if (inp.instanceClipRect.z >= 0.0) {
    if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.x > 0.0) {
      let viewportWidth = project.viewportSize.x / project.devicePixelRatio;
      let left = max(anchorPosScreen.x + xy.x, 0.0);
      let right = min(anchorPosScreen.x + xy.x + wh.x, viewportWidth);
      if (right - left < text.cutoffPixels.x) {
        pos = vec4<f32>(0.0);
      }
    }
  }
  if (inp.instanceClipRect.w >= 0.0) {
    if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.y > 0.0) {
      let viewportHeight = project.viewportSize.y / project.devicePixelRatio;
      let top = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
      let bottom = min(anchorPosScreen.y - xy.y, viewportHeight);
      if (bottom - top < text.cutoffPixels.y) {
        pos = vec4<f32>(0.0);
      }
    }
  }

  ${e?`  if (collision.sort != 0) {
    pos.z = -0.001 * inp.collisionPriorities * pos.w;
  }
  `:""}

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.position = pos;
  outp.vColor = inp.instanceColors;
  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);
  var alpha = texColor.a;
  var color = inp.vColor;

  if (sdf.enabled > 0.5) {
    let distance = alpha;
    alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);

    if (sdf.outlineBuffer > 0.0) {
      let inFill = alpha;
      let inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
      color = mix(sdf.outlineColor, inp.vColor, inFill);
      alpha = inBorder;
    }
  } else if (inp.vColorMode == 0.0) {
    color = texColor;
  }

  var a = alpha * color.a * layer.opacity;
  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  ${e?`  let collisionFade = collision_is_visible(inp.position.xy / project.viewportSize, inp.pickingColor);
  a = a * collisionFade;
  if (a <= 0.0001) {
    discard;
  }
  `:""}

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(color.rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`}var iP=xB();var Lp=0.75;var bB={getIconOffsets:{type:"accessor",value:(e)=>e.offsets},getContentBox:{type:"accessor",value:[0,0,-1,-1]},fontSize:1,alphaCutoff:0.001,smoothing:0.1,outlineWidth:0,outlineColor:{type:"color",value:[0,0,0,255]},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none"};class bl extends yl{getShaders(){let e=super.getShaders();return{...e,modules:[...e.modules,xl,eP],vs:tP,fs:rP,source:iP}}initializeState(){super.initializeState();let e=this.getAttributeManager(),t=e.attributes.instanceIconDefs;t.settings.update=this.calculateInstanceIconDefs,e.addInstanced({rowIndexes:{type:"uint32",size:1,bufferGroup:"icon-instance-data",accessor:(r,{index:i})=>i},instanceClipRect:{size:4,bufferGroup:"icon-instance-data",accessor:"getContentBox",defaultValue:[0,0,-1,-1]}})}updateState(e){super.updateState(e);let{props:t,oldProps:r,changeFlags:i}=e,{outlineColor:n}=t;if(i.extensionsChanged){this.state.fillModel?.destroy();let o=this.context.device.type==="webgpu"?this._getModel(`${this.props.id}-fill`):void 0;this.setState({fillModel:o,models:o?[this.state.model,o]:[this.state.model]})}if(i.updateTriggersChanged&&(i.updateTriggersChanged.getIcon||i.updateTriggersChanged.getIconOffsets))this.getAttributeManager().invalidate("instanceIconDefs");if(n!==r.outlineColor){let o=[n[0]/255,n[1]/255,n[2]/255,(n[3]??255)/255];this.setState({outlineColor:o})}if(!t.sdf&&t.outlineWidth)I.warn(`${this.id}: fontSettings.sdf is required to render outline`)()}draw(e){let{sdf:t,smoothing:r,fontSize:i,outlineWidth:n,contentCutoffPixels:o,contentAlignHorizontal:s,contentAlignVertical:a}=this.props,{outlineColor:c}=this.state,l=n?Math.max(r,Lp*(1-n)):-1,f=this.state.model,u={buffer:Lp,outlineBuffer:l,gamma:r,enabled:Boolean(t),outlineColor:c},d={contentCutoffPixels:o,contentAlignHorizontal:s,contentAlignVertical:a,fontSize:i,viewport:this.context.viewport};if(f.shaderInputs.setProps({sdf:u,text:d}),super.draw(e),t&&n){let{iconManager:h}=this.state;if(h.getTexture()){let g=this.state.fillModel||f;g.shaderInputs.setProps({sdf:{...u,outlineBuffer:Lp},text:d}),this._drawModel(g)}}}calculateInstanceIconDefs(e,{startRow:t,endRow:r}){let{data:i,getIcon:n,getIconOffsets:o}=this.props,s=e.getVertexOffset(t),a=e.value,{iterable:c,objectInfo:l}=lt(i,t,r);for(let f of c){l.index++;let u=n(f,l),d=o(f,l);if(u){let h=0;for(let p of Array.from(u)){let g=super.getInstanceIconDef(p);g[0]=d[h*2],g[1]+=d[h*2+1],g[6]=1,a.set(g,s),s+=e.size,h++}}}}}bl.defaultProps=bB;bl.layerName="MultiIconLayer";var nP=bl;var Ap=new Float64Array(256);for(let e=0;e<256;e++){let t=0.5-Math.pow(e/255,0.45454545454545453);Ap[e]=t*Math.abs(t)}Ap[255]=-100000000000000000000;class vl{constructor({fontSize:e=24,buffer:t=3,radius:r=8,cutoff:i=0.25,fontFamily:n="sans-serif",fontWeight:o="normal",fontStyle:s="normal",lang:a=null}={}){this.buffer=t,this.radius=r,this.cutoff=i,this.lang=a;let c=this.size=e+t*4,l=this._createCanvas(c),f=this.ctx=l.getContext("2d",{willReadFrequently:!0});f.font=`${s} ${o} ${e}px ${n}`,f.textBaseline="alphabetic",f.textAlign="left",f.fillStyle="black",this.gridOuter=new Float64Array(c*c),this.gridInner=new Float64Array(c*c),this.f=new Float64Array(c),this.z=new Float64Array(c+1),this.v=new Uint16Array(c)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);let t=document.createElement("canvas");return t.width=t.height=e,t}draw(e){let{width:t,actualBoundingBoxAscent:r,actualBoundingBoxDescent:i,actualBoundingBoxLeft:n,actualBoundingBoxRight:o}=this.ctx.measureText(e),s=Math.ceil(r),a=Math.floor(-n),c=Math.max(0,Math.min(this.size-this.buffer,Math.ceil(o)-a)),l=Math.max(0,Math.min(this.size-this.buffer,s+Math.ceil(i))),f=c+2*this.buffer,u=l+2*this.buffer,d=Math.max(f*u,0),h=new Uint8ClampedArray(d),p={data:h,width:f,height:u,glyphWidth:c,glyphHeight:l,glyphTop:s,glyphLeft:a,glyphAdvance:t};if(c===0||l===0)return p;let{ctx:g,buffer:m,gridInner:x,gridOuter:y}=this;if(this.lang)g.lang=this.lang;g.clearRect(m,m,c,l),g.fillText(e,m-a,m+s);let _=g.getImageData(m,m,c,l);y.fill(100000000000000000000,0,d),x.fill(0,0,d);let v=3;for(let S=0;S<l;S++){let C=(S+m)*f+m;for(let R=0;R<c;R++,v+=4,C++){let N=_.data[v];if(N===0)continue;let M=Ap[N];y[C]=Math.max(0,M),x[C]=Math.max(0,-M)}}oP(y,0,0,f,u,f,this.f,this.v,this.z);let w=Math.min(m,1);oP(x,m-w,m-w,c+2*w,l+2*w,f,this.f,this.v,this.z);let P=255/this.radius,L=255*(1-this.cutoff);for(let S=0;S<d;S++){let C=Math.sqrt(y[S])-Math.sqrt(x[S]);h[S]=Math.round(L-P*C)}return p}}function oP(e,t,r,i,n,o,s,a,c){for(let l=t;l<t+i;l++)sP(e,r*o+l,o,n,s,a,c);for(let l=r;l<r+n;l++)sP(e,l*o+t,1,i,s,a,c)}function sP(e,t,r,i,n,o,s){o[0]=0,s[0]=-100000000000000000000,s[1]=100000000000000000000,n[0]=e[t];for(let a=1,c=0,l=0;a<i;a++){n[a]=e[t+a*r];let f=a*a;do{let u=o[c];l=(n[a]-n[u]+f-u*u)/(a-u)/2}while(l<=s[c]&&--c>-1);c++,o[c]=a,s[c]=l,s[c+1]=100000000000000000000}for(let a=0,c=0;a<i;a++){while(s[c+1]<a)c++;let l=o[c],f=a-l;e[t+a*r]=n[l]+f*f}}var vB=32,wB=[];function EB(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function aP({characterSet:e,measureText:t,buffer:r,maxCanvasWidth:i,mapping:n={},xOffset:o=0,yOffsetMin:s=0,yOffsetMax:a=0}){let l=o,f=s,u=a;for(let d of e)if(!n[d]){let{advance:h,width:p,ascent:g,descent:m}=t(d),x=g+m;if(l+p+r*2>i)l=0,f=u;n[d]={x:l+r,y:f+r,width:p,height:x,advance:h,anchorX:p/2,anchorY:g},l+=p+r*2,u=Math.max(u,f+x+r*2)}return{mapping:n,xOffset:l,yOffsetMin:f,yOffsetMax:u,canvasHeight:EB(u)}}function cP(e,t,r,i){let n=0;for(let o=t;o<r;o++){let s=e[o];n+=i[s]?.advance||0}return n}function lP(e,t,r,i,n,o){let s=t,a=0;for(let c=t;c<r;c++){let l=cP(e,c,c+1,n);if(a+l>i){if(s<c)o.push(c);s=c,a=0}a+=l}return a}function PB(e,t,r,i,n,o){let s=t,a=t,c=t,l=0;for(let f=t;f<r;f++){if(e[f]===" ")c=f+1;else if(e[f+1]===" "||f+1===r)c=f+1;if(c>a){let u=cP(e,a,c,n);if(l+u>i){if(s<a)o.push(a),s=a,l=0;if(u>i)u=lP(e,a,c,i,n,o),s=o[o.length-1]}a=c,l+=u}}return l}function SB(e,t,r,i,n=0,o){if(o===void 0)o=e.length;let s=[];if(t==="break-all")lP(e,n,o,r,i,s);else PB(e,n,o,r,i,s);return s}function TB(e,t,r,i,n,o){let s=0,a=0;for(let c=t;c<r;c++){let l=e[c],f=i[l];if(f)a=Math.max(a,f.height)}for(let c=t;c<r;c++){let l=e[c],f=i[l];if(f)n[c]=s+f.anchorX,s+=f.advance;else I.warn(`Missing character: ${l} (${l.codePointAt(0)})`)(),n[c]=s,s+=vB}o[0]=s,o[1]=a}function fP(e,t,r,i,n,o){let s=Array.from(e),a=s.length,c=Array(a),l=Array(a),f=Array(a),u=(i==="break-word"||i==="break-all")&&isFinite(n)&&n>0,d=[0,0],h=[0,0],p=0,g=t+r/2,m=0,x=0;for(let y=0;y<=a;y++){let _=s[y];if(_===`
`||y===a)x=y;if(x>m){let v=u?SB(s,i,n,o,m,x):wB;for(let w=0;w<=v.length;w++){let P=w===0?m:v[w-1],L=w<v.length?v[w]:x;TB(s,P,L,o,c,h);for(let S=P;S<L;S++)l[S]=g,f[S]=h[0];p++,g+=r,d[0]=Math.max(d[0],h[0])}m=x}if(_===`
`)c[m]=0,l[m]=0,f[m]=0,m++}return d[1]=p*r,{x:c,y:l,rowWidth:f,size:d}}function uP({value:e,length:t,stride:r,offset:i,startIndices:n,characterSet:o}){let s=e.BYTES_PER_ELEMENT,a=r?r/s:1,c=i?i/s:0,l=n[t]||Math.ceil((e.length-c)/a),f=o&&new Set,u=Array(t),d=e;if(a>1||c>0){d=new e.constructor(l);for(let p=0;p<l;p++)d[p]=e[p*a+c]}for(let h=0;h<t;h++){let p=n[h],g=n[h+1]||l,m=d.subarray(p,g);if(u[h]=String.fromCodePoint.apply(null,m),f)m.forEach(f.add,f)}if(f)for(let h of f)o.add(String.fromCodePoint(h));return{texts:u,characterCount:l}}class Fo{constructor(e=5){this._cache={},this._order=[],this.limit=e}get(e){let t=this._cache[e];if(t)this._deleteOrder(e),this._appendOrder(e);return t}set(e,t){if(!this._cache[e]){if(Object.keys(this._cache).length===this.limit)this.delete(this._order[0]);this._cache[e]=t,this._appendOrder(e)}else this.delete(e),this._cache[e]=t,this._appendOrder(e)}delete(e){if(this._cache[e])delete this._cache[e],this._deleteOrder(e)}_deleteOrder(e){let t=this._order.indexOf(e);if(t>=0)this._order.splice(t,1)}_appendOrder(e){this._order.push(e)}}function LB(){let e=[];for(let t=32;t<128;t++)e.push(String.fromCharCode(t));return e}var ti={fontFamily:"Monaco, monospace",fontWeight:"normal",characterSet:LB(),fontSize:64,buffer:4,sdf:!1,cutoff:0.25,radius:12,smoothing:0.1},dP=1024,hP=0.9,pP=0.3,mP=3,wl=new Fo(mP);function AB(e,t){let r;if(typeof t==="string")r=new Set(Array.from(t));else r=new Set(t);let i=wl.get(e);if(!i)return r;for(let n in i.mapping)if(r.has(n))r.delete(n);return r}function CB(e,t){for(let r=0;r<e.length;r++)t.data[4*r+3]=e[r]}function gP(e,t,r,i){e.font=`${i} ${r}px ${t}`,e.fillStyle="#000",e.textBaseline="alphabetic",e.textAlign="left"}function MB(e,t,r){if(r===void 0){let n=e.measureText("A");if(n.fontBoundingBoxAscent)return{advance:0,width:0,ascent:Math.ceil(n.fontBoundingBoxAscent),descent:Math.ceil(n.fontBoundingBoxDescent)};return{advance:0,width:0,ascent:t*hP,descent:t*pP}}let i=e.measureText(r);if(!i.actualBoundingBoxAscent)return{advance:i.width,width:i.width,ascent:t*hP,descent:t*pP};return{advance:i.width,width:Math.ceil(i.actualBoundingBoxRight-i.actualBoundingBoxLeft),ascent:Math.ceil(i.actualBoundingBoxAscent),descent:Math.ceil(i.actualBoundingBoxDescent)}}function _P(e){I.assert(Number.isFinite(e)&&e>=mP,"Invalid cache limit"),wl=new Fo(e)}class El{constructor(){this.props={...ti}}get atlas(){return this._atlas}get mapping(){return this._atlas&&this._atlas.mapping}setProps(e={}){if(Object.assign(this.props,e),e._getFontRenderer)this._getFontRenderer=e._getFontRenderer;this._key=this._getKey();let t=AB(this._key,this.props.characterSet),r=wl.get(this._key);if(r&&t.size===0){if(this._atlas!==r)this._atlas=r;return}let i=this._generateFontAtlas(t,r);this._atlas=i,wl.set(this._key,i)}_generateFontAtlas(e,t){let{fontFamily:r,fontWeight:i,fontSize:n,buffer:o,sdf:s,radius:a,cutoff:c}=this.props,l=t&&t.data;if(!l)l=document.createElement("canvas"),l.width=dP;let f=l.getContext("2d",{willReadFrequently:!0});gP(f,r,n,i);let u=(_)=>MB(f,n,_),d;if(this._getFontRenderer)d=this._getFontRenderer(this.props);else if(s)d={measure:u,draw:IB(this.props)};let{mapping:h,canvasHeight:p,xOffset:g,yOffsetMin:m,yOffsetMax:x}=aP({measureText:(_)=>d?d.measure(_):u(_),buffer:o,characterSet:e,maxCanvasWidth:dP,...t&&{mapping:t.mapping,xOffset:t.xOffset,yOffsetMin:t.yOffsetMin,yOffsetMax:t.yOffsetMax}});if(l.height!==p){let _=l.height>0?f.getImageData(0,0,l.width,l.height):null;if(l.height=p,_)f.putImageData(_,0,0)}if(gP(f,r,n,i),d)for(let _ of e){let v=h[_],w=v.width,{data:P,left:L=0,top:S=0}=d.draw(_),C=v.x-L,R=v.y-S,N=Math.max(0,Math.round(C)),M=Math.max(0,Math.round(R)),U=Math.min(P.width,l.width-N),F=Math.min(P.height,l.height-M);f.putImageData(P,N,M,0,0,U,F),v.x=N,v.y=M,v.width=U,v.height=F,v.anchorX+=U/2-L-w/2,v.anchorY+=S}else for(let _ of e){let v=h[_];f.fillText(_,v.x,v.y+v.anchorY)}let y=d?d.measure():u();return{baselineOffset:(y.ascent-y.descent)/2,xOffset:g,yOffsetMin:m,yOffsetMax:x,mapping:h,data:l,width:l.width,height:l.height}}_getKey(){let{fontFamily:e,fontWeight:t,fontSize:r,buffer:i,sdf:n,radius:o,cutoff:s}=this.props;if(n)return`${e} ${t} ${r} ${i} ${o} ${s}`;return`${e} ${t} ${r} ${i}`}}function IB({fontSize:e,buffer:t,radius:r,cutoff:i,fontFamily:n,fontWeight:o}){let s=new vl({fontSize:e,buffer:t,radius:r,cutoff:i,fontFamily:n,fontWeight:`${o}`});return(a)=>{let{data:c,width:l,height:f}=s.draw(a),u=new ImageData(l,f);return CB(c,u),{data:u,left:t,top:t}}}H();H();var yP={name:"textBackground",source:`struct TextBackgroundUniforms {
  billboard: f32,
  sizeScale: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  borderRadius: vec4<f32>,
  padding: vec4<f32>,
  sizeUnits: i32,
  stroked: f32,
};

@group(0) @binding(auto) var<uniform> textBackground: TextBackgroundUniforms;
`,vs:`layout(std140) uniform textBackgroundUniforms {
  bool billboard;
  float sizeScale;
  float sizeMinPixels;
  float sizeMaxPixels;
  vec4 borderRadius;
  vec4 padding;
  highp int sizeUnits;
  bool stroked;
} textBackground;
`,fs:`layout(std140) uniform textBackgroundUniforms {
  bool billboard;
  float sizeScale;
  float sizeMinPixels;
  float sizeMaxPixels;
  vec4 borderRadius;
  vec4 padding;
  highp int sizeUnits;
  bool stroked;
} textBackground;
`,uniformTypes:{billboard:"f32",sizeScale:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",borderRadius:"vec4<f32>",padding:"vec4<f32>",sizeUnits:"i32",stroked:"f32"}};var xP=`#version 300 es
#define SHADER_NAME text-background-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in vec4 instanceRects;
in vec4 instanceClipRect;
in float instanceSizes;
in float instanceAngles;
in vec2 instancePixelOffsets;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
out vec4 vFillColor;
out vec4 vLineColor;
out float vLineWidth;
out vec2 uv;
out vec2 dimensions;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = radians(angle);
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
uv = positions;
vLineWidth = instanceLineWidths;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * textBackground.sizeScale, textBackground.sizeUnits),
textBackground.sizeMinPixels, textBackground.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
dimensions = instanceRects.zw * instanceScale + textBackground.padding.xy + textBackground.padding.zw;
vec2 pixelOffset = (positions * instanceRects.zw + instanceRects.xy) * instanceScale + mix(-textBackground.padding.xy, textBackground.padding.zw, positions);
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles);
pixelOffset += instancePixelOffsets;
pixelOffset.y *= -1.0;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (instanceClipRect.z >= 0.0) {
dimensions.x = wh.x;
pixelOffset.x = xy.x + uv.x * wh.x + mix(-textBackground.padding.x, textBackground.padding.z, uv.x);
}
if (instanceClipRect.w >= 0.0) {
dimensions.y = wh.y;
pixelOffset.y = xy.y + uv.y * wh.y + mix(-textBackground.padding.y, textBackground.padding.w, uv.y);
}
if (textBackground.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`;var bP=`#version 300 es
#define SHADER_NAME text-background-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in float vLineWidth;
in vec2 uv;
in vec2 dimensions;
out vec4 fragColor;
float round_rect(vec2 p, vec2 size, vec4 radii) {
vec2 pixelPositionCB = (p - 0.5) * size;
vec2 sizeCB = size * 0.5;
float maxBorderRadius = min(size.x, size.y) * 0.5;
vec4 borderRadius = vec4(min(radii, maxBorderRadius));
borderRadius.xy =
(pixelPositionCB.x > 0.0) ? borderRadius.xy : borderRadius.zw;
borderRadius.x = (pixelPositionCB.y > 0.0) ? borderRadius.x : borderRadius.y;
vec2 q = abs(pixelPositionCB) - sizeCB + borderRadius.x;
return -(min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - borderRadius.x);
}
float rect(vec2 p, vec2 size) {
vec2 pixelPosition = p * size;
return min(min(pixelPosition.x, size.x - pixelPosition.x),
min(pixelPosition.y, size.y - pixelPosition.y));
}
vec4 get_stroked_fragColor(float dist) {
float isBorder = smoothedge(dist, vLineWidth);
return mix(vFillColor, vLineColor, isBorder);
}
void main(void) {
geometry.uv = uv;
if (textBackground.borderRadius != vec4(0.0)) {
float distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
float shapeAlpha = smoothedge(-distToEdge, 0.0);
if (shapeAlpha == 0.0) {
discard;
}
if (textBackground.stroked) {
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
fragColor.a *= shapeAlpha;
} else {
if (textBackground.stroked) {
float distToEdge = rect(uv, dimensions);
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var vP=`struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32,
};

@group(0) @binding(auto) var<uniform> text: TextUniforms;

fn rotate_by_angle(vertex: vec2<f32>, angle: f32) -> vec2<f32> {
  let angleRadian = radians(angle);
  let cosine = cos(angleRadian);
  let sine = sin(angleRadian);
  let rotationMatrix = mat2x2<f32>(
    vec2<f32>(cosine, -sine),
    vec2<f32>(sine, cosine)
  );
  return rotationMatrix * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec2<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceRects: vec4<f32>,
  @location(6) instanceClipRect: vec4<f32>,
  @location(7) instancePixelOffsets: vec2<f32>,
  @location(8) instanceFillColors: vec4<f32>,
  @location(9) instanceLineColors: vec4<f32>,
  @location(10) instanceLineWidths: f32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) vLineWidth: f32,
  @location(3) uv: vec2<f32>,
  @location(4) dimensions: vec2<f32>,
  @location(5) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  geometry.worldPosition = attributes.instancePositions;
  geometry.uv = attributes.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  var varyings: Varyings;
  varyings.uv = attributes.positions;
  varyings.vLineWidth = attributes.instanceLineWidths;

  let sizePixels = clamp(
    project_unit_size_to_pixel(
      attributes.instanceSizes * textBackground.sizeScale,
      textBackground.sizeUnits
    ),
    textBackground.sizeMinPixels,
    textBackground.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  varyings.dimensions = attributes.instanceRects.zw * instanceScale +
    textBackground.padding.xy + textBackground.padding.zw;

  var pixelOffset =
    (attributes.positions * attributes.instanceRects.zw + attributes.instanceRects.xy) *
      instanceScale +
    mix(-textBackground.padding.xy, textBackground.padding.zw, attributes.positions);
  pixelOffset = rotate_by_angle(pixelOffset, attributes.instanceAngles);
  pixelOffset = pixelOffset + attributes.instancePixelOffsets;
  pixelOffset.y = pixelOffset.y * -1.0;

  var xy = project_size_vec2(attributes.instanceClipRect.xy) * project.scale;
  let wh = project_size_vec2(attributes.instanceClipRect.zw) * project.scale;
  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (attributes.instanceClipRect.z >= 0.0) {
    varyings.dimensions.x = wh.x;
    pixelOffset.x = xy.x + varyings.uv.x * wh.x + mix(
      -textBackground.padding.x,
      textBackground.padding.z,
      varyings.uv.x
    );
  }
  if (attributes.instanceClipRect.w >= 0.0) {
    varyings.dimensions.y = wh.y;
    pixelOffset.y = xy.y + varyings.uv.y * wh.y + mix(
      -textBackground.padding.y,
      textBackground.padding.w,
      varyings.uv.y
    );
  }

  if (textBackground.billboard > 0.5) {
    var position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    position = vec4<f32>(
      position.x + clipOffset.x,
      position.y + clipOffset.y,
      position.z,
      position.w
    );
    varyings.position = position;
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    varyings.position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offsetCommon
    );
  }

  varyings.vFillColor = vec4<f32>(
    attributes.instanceFillColors.rgb,
    attributes.instanceFillColors.a * layer.opacity
  );
  varyings.vLineColor = vec4<f32>(
    attributes.instanceLineColors.rgb,
    attributes.instanceLineColors.a * layer.opacity
  );
  varyings.pickingColor = geometry.pickingColor;
  return varyings;
}

fn round_rect(point: vec2<f32>, size: vec2<f32>, radii: vec4<f32>) -> f32 {
  let pixelPosition = (point - 0.5) * size;
  let halfSize = size * 0.5;
  let maxBorderRadius = min(size.x, size.y) * 0.5;
  var borderRadius = min(radii, vec4<f32>(maxBorderRadius));

  borderRadius = select(borderRadius.zwxy, borderRadius, pixelPosition.x > 0.0);
  let radius = select(borderRadius.y, borderRadius.x, pixelPosition.y > 0.0);
  let q = abs(pixelPosition) - halfSize + radius;
  return -(min(max(q.x, q.y), 0.0) + length(max(q, vec2<f32>(0.0))) - radius);
}

fn rect(point: vec2<f32>, size: vec2<f32>) -> f32 {
  let pixelPosition = point * size;
  return min(
    min(pixelPosition.x, size.x - pixelPosition.x),
    min(pixelPosition.y, size.y - pixelPosition.y)
  );
}

fn get_stroked_frag_color(
  distanceToEdge: f32,
  lineWidth: f32,
  fillColor: vec4<f32>,
  lineColor: vec4<f32>
) -> vec4<f32> {
  let isBorder = smoothedge(distanceToEdge, lineWidth);
  return mix(fillColor, lineColor, isBorder);
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.uv;
  var fragColor: vec4<f32>;

  if (any(textBackground.borderRadius != vec4<f32>(0.0))) {
    let distanceToEdge = round_rect(
      varyings.uv,
      varyings.dimensions,
      textBackground.borderRadius
    );
    let shapeAlpha = smoothedge(-distanceToEdge, 0.0);
    if (shapeAlpha == 0.0) {
      discard;
    }
    if (textBackground.stroked > 0.5) {
      fragColor = get_stroked_frag_color(
        distanceToEdge,
        varyings.vLineWidth,
        varyings.vFillColor,
        varyings.vLineColor
      );
    } else {
      fragColor = varyings.vFillColor;
    }
    fragColor.a = fragColor.a * shapeAlpha;
  } else if (textBackground.stroked > 0.5) {
    let distanceToEdge = rect(varyings.uv, varyings.dimensions);
    fragColor = get_stroked_frag_color(
      distanceToEdge,
      varyings.vLineWidth,
      varyings.vFillColor,
      varyings.vLineColor
    );
  } else {
    fragColor = varyings.vFillColor;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + fragColor.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`;var RB={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,fontSize:1,borderRadius:{type:"object",value:0},padding:{type:"array",value:[0,0,0,0]},getPosition:{type:"accessor",value:(e)=>e.position},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},getBoundingRect:{type:"accessor",value:[0,0,0,0]},getClipRect:{type:"accessor",value:[0,0,-1,-1]},getFillColor:{type:"accessor",value:[0,0,0,255]},getLineColor:{type:"accessor",value:[0,0,0,255]},getLineWidth:{type:"accessor",value:1}};class Pl extends Te{getShaders(){return super.getShaders({vs:xP,fs:bP,source:vP,modules:[Me,Ce,Ie,yP,xl]})}initializeState(){this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getSize",defaultValue:1},instanceAngles:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getAngle"},instanceRects:{size:4,bufferGroup:"text-background-instance-data",accessor:"getBoundingRect"},instanceClipRect:{size:4,bufferGroup:"text-background-instance-data",accessor:"getClipRect",defaultValue:[0,0,-1,-1]},instancePixelOffsets:{size:2,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getPixelOffset"},instanceFillColors:{size:4,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255]},instanceLineColors:{size:4,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255]},instanceLineWidths:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getLineWidth",defaultValue:1}})}updateState(e){super.updateState(e);let{changeFlags:t}=e;if(t.extensionsChanged)this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll()}draw({uniforms:e}){let{billboard:t,sizeScale:r,sizeUnits:i,sizeMinPixels:n,sizeMaxPixels:o,getLineWidth:s,fontSize:a}=this.props,{padding:c,borderRadius:l}=this.props;if(c.length<4)c=[c[0],c[1],c[0],c[1]];if(!Array.isArray(l))l=[l,l,l,l];let f=this.state.model,u={billboard:t,stroked:Boolean(s),borderRadius:l,padding:c,sizeUnits:ne[i],sizeScale:r,sizeMinPixels:n,sizeMaxPixels:o},d={fontSize:a,viewport:this.context.viewport};f.shaderInputs.setProps({textBackground:u,text:d}),f.draw(this.context.renderPass)}_getModel(){let e=[0,0,1,0,0,1,1,1];return new X(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new ce({topology:"triangle-strip",vertexCount:4,attributes:{positions:{size:2,value:new Float32Array(e)}}}),isInstanced:!0})}}Pl.defaultProps=RB;Pl.layerName="TextBackgroundLayer";var wP=Pl;var EP={start:1,middle:0,end:-1},PP={top:1,center:0,bottom:-1},Cp=[0,0,0,255],OB=1,BB={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,background:!1,getBackgroundColor:{type:"accessor",value:[255,255,255,255]},getBorderColor:{type:"accessor",value:Cp},getBorderWidth:{type:"accessor",value:0},backgroundBorderRadius:{type:"object",value:0},backgroundPadding:{type:"array",value:[0,0,0,0]},characterSet:{type:"object",value:ti.characterSet},fontFamily:ti.fontFamily,fontWeight:ti.fontWeight,lineHeight:OB,outlineWidth:{type:"number",value:0,min:0},outlineColor:{type:"color",value:Cp},fontSettings:{type:"object",value:{},compare:1},wordBreak:"break-word",maxWidth:{type:"number",value:-1},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none",getText:{type:"accessor",value:(e)=>e.text},getPosition:{type:"accessor",value:(e)=>e.position},getColor:{type:"accessor",value:Cp},getSize:{type:"accessor",value:32},getAngle:{type:"accessor",value:0},getTextAnchor:{type:"accessor",value:"middle"},getAlignmentBaseline:{type:"accessor",value:"center"},getPixelOffset:{type:"accessor",value:[0,0]},getContentBox:{type:"accessor",value:[0,0,-1,-1]},backgroundColor:{deprecatedFor:["background","getBackgroundColor"]}};class Sl extends ko{constructor(){super(...arguments);this.getBoundingRect=(e,t)=>{let{size:[r,i]}=this.transformParagraph(e,t),{getTextAnchor:n,getAlignmentBaseline:o}=this.props,s=EP[typeof n==="function"?n(e,t):n],a=PP[typeof o==="function"?o(e,t):o];return[(s-1)*r/2,(a-1)*i/2,r,i]},this.getIconOffsets=(e,t)=>{let{getTextAnchor:r,getAlignmentBaseline:i}=this.props,{x:n,y:o,rowWidth:s,size:[,a]}=this.transformParagraph(e,t),c=EP[typeof r==="function"?r(e,t):r],l=PP[typeof i==="function"?i(e,t):i],f=n.length,u=Array(f*2),d=0;for(let h=0;h<f;h++)u[d++]=(c-1)*s[h]/2+n[h],u[d++]=(l-1)*a/2+o[h];return u}}initializeState(){if(this.state={styleVersion:0,fontAtlasManager:new El},this.props.maxWidth>0)I.once(1,"v8.9 breaking change: TextLayer maxWidth is now relative to text size")()}updateState(e){let{props:t,oldProps:r,changeFlags:i}=e;if(i.dataChanged||i.updateTriggersChanged&&(i.updateTriggersChanged.all||i.updateTriggersChanged.getText))this._updateText();if(this._updateFontAtlas()||t.lineHeight!==r.lineHeight||t.wordBreak!==r.wordBreak||t.maxWidth!==r.maxWidth)this.setState({styleVersion:this.state.styleVersion+1})}getPickingInfo({info:e}){return e.object=e.index>=0?this.props.data[e.index]:null,e}_updateFontAtlas(){let{fontSettings:e,fontFamily:t,fontWeight:r,_getFontRenderer:i}=this.props,{fontAtlasManager:n,characterSet:o}=this.state,s={...e,characterSet:o,fontFamily:t,fontWeight:r,_getFontRenderer:i};if(!n.mapping)return n.setProps(s),!0;for(let a in s)if(s[a]!==n.props[a])return n.setProps(s),!0;return!1}_updateText(){let{data:e,characterSet:t}=this.props,r=e.attributes?.getText,{getText:i}=this.props,n=e.startIndices,o,s=t==="auto"&&new Set;if(r&&n){let{texts:a,characterCount:c}=uP({...ArrayBuffer.isView(r)?{value:r}:r,length:e.length,startIndices:n,characterSet:s});o=c,i=(l,{index:f})=>a[f]}else{let{iterable:a,objectInfo:c}=lt(e);n=[0],o=0;for(let l of a){c.index++;let f=Array.from(i(l,c)||"");if(s)f.forEach(s.add,s);o+=f.length,n.push(o)}}this.setState({getText:i,startIndices:n,numInstances:o,characterSet:s||t})}transformParagraph(e,t){let{fontAtlasManager:r}=this.state,i=r.mapping,{baselineOffset:n}=r.atlas,{fontSize:o}=r.props,s=this.state.getText,{wordBreak:a,lineHeight:c,maxWidth:l}=this.props,f=s(e,t)||"";return fP(f,n,c*o,a,l*o,i)}renderLayers(){let{startIndices:e,numInstances:t,getText:r,fontAtlasManager:{atlas:i,mapping:n},styleVersion:o}=this.state,{data:s,_dataDiff:a,getPosition:c,getColor:l,getSize:f,getAngle:u,getPixelOffset:d,getBackgroundColor:h,getBorderColor:p,getBorderWidth:g,getContentBox:m,backgroundBorderRadius:x,backgroundPadding:y,background:_,billboard:v,fontSettings:w,outlineWidth:P,outlineColor:L,sizeScale:S,sizeUnits:C,sizeMinPixels:R,sizeMaxPixels:N,contentCutoffPixels:M,contentAlignHorizontal:U,contentAlignVertical:F,transitions:W,updateTriggers:j}=this.props,Qe=this.getSubLayerClass("characters",nP),Ko=this.getSubLayerClass("background",wP),{fontSize:Hl}=this.state.fontAtlasManager.props;return[_&&new Ko({getFillColor:h,getLineColor:p,getLineWidth:g,borderRadius:x,padding:y,getPosition:c,getSize:f,getAngle:u,getPixelOffset:d,getClipRect:m,billboard:v,sizeScale:S,sizeUnits:C,sizeMinPixels:R,sizeMaxPixels:N,fontSize:Hl,transitions:W&&{getPosition:W.getPosition,getAngle:W.getAngle,getSize:W.getSize,getFillColor:W.getBackgroundColor,getLineColor:W.getBorderColor,getLineWidth:W.getBorderWidth,getPixelOffset:W.getPixelOffset}},this.getSubLayerProps({id:"background",updateTriggers:{getPosition:j.getPosition,getAngle:j.getAngle,getSize:j.getSize,getFillColor:j.getBackgroundColor,getLineColor:j.getBorderColor,getLineWidth:j.getBorderWidth,getPixelOffset:j.getPixelOffset,getBoundingRect:{getText:j.getText,getTextAnchor:j.getTextAnchor,getAlignmentBaseline:j.getAlignmentBaseline,styleVersion:o}}}),{data:s.attributes&&s.attributes.background?{length:s.length,attributes:s.attributes.background}:s,_dataDiff:a,autoHighlight:!1,getBoundingRect:this.getBoundingRect}),new Qe({sdf:w.sdf,smoothing:Number.isFinite(w.smoothing)?w.smoothing:ti.smoothing,outlineWidth:P/(w.radius||ti.radius),outlineColor:L,iconAtlas:i,iconMapping:n,getPosition:c,getColor:l,getSize:f,getAngle:u,getPixelOffset:d,getContentBox:m,billboard:v,sizeScale:S,sizeUnits:C,sizeMinPixels:R,sizeMaxPixels:N,fontSize:Hl,contentCutoffPixels:M,contentAlignHorizontal:U,contentAlignVertical:F,transitions:W&&{getPosition:W.getPosition,getAngle:W.getAngle,getColor:W.getColor,getSize:W.getSize,getPixelOffset:W.getPixelOffset,getContentBox:W.getContentBox}},this.getSubLayerProps({id:"characters",updateTriggers:{all:j.getText,getPosition:j.getPosition,getAngle:j.getAngle,getColor:j.getColor,getSize:j.getSize,getPixelOffset:j.getPixelOffset,getContentBox:j.getContentBox,getIconOffsets:{getTextAnchor:j.getTextAnchor,getAlignmentBaseline:j.getAlignmentBaseline,styleVersion:o}}}),{data:s,_dataDiff:a,startIndices:e,numInstances:t,getIconOffsets:this.getIconOffsets,getIcon:r})]}static set fontAtlasCacheLimit(e){_P(e)}}Sl.defaultProps=BB;Sl.layerName="TextLayer";var SP=Sl;H();H();var Tl={CLOCKWISE:1,COUNTER_CLOCKWISE:-1};function zo(e,t,r={}){if(TP(e,r)!==t)return kB(e,r),!0;return!1}function TP(e,t={}){return Math.sign(Ll(e,t))}var Mp={x:0,y:1,z:2};function Ll(e,t={}){let{start:r=0,end:i=e.length,plane:n="xy"}=t,o=t.size||2,s=0,a=Mp[n[0]],c=Mp[n[1]];for(let l=r,f=i-o;l<i;l+=o)s+=(e[l+a]-e[f+a])*(e[l+c]+e[f+c]),f=l;return s/2}function kB(e,t){let{start:r=0,end:i=e.length,size:n=2}=t,o=(i-r)/n,s=Math.floor(o/2);for(let a=0;a<s;++a){let c=r+a*n,l=r+(o-1-a)*n;for(let f=0;f<n;++f){let u=e[c+f];e[c+f]=e[l+f],e[l+f]=u}}}function ke(e,t){let r=t.length,i=e.length;if(i>0){let n=!0;for(let o=0;o<r;o++)if(e[i-r+o]!==t[o]){n=!1;break}if(n)return!1}for(let n=0;n<r;n++)e[i+n]=t[n];return!0}function Uo(e,t){let r=t.length;for(let i=0;i<r;i++)e[i]=t[i]}function yr(e,t,r,i,n=[]){let o=i+t*r;for(let s=0;s<r;s++)n[s]=e[o+s];return n}function Al(e,t,r,i,n=[]){let o,s;if(r&8)o=(i[3]-e[1])/(t[1]-e[1]),s=3;else if(r&4)o=(i[1]-e[1])/(t[1]-e[1]),s=1;else if(r&2)o=(i[2]-e[0])/(t[0]-e[0]),s=2;else if(r&1)o=(i[0]-e[0])/(t[0]-e[0]),s=0;else return null;for(let a=0;a<e.length;a++)n[a]=(s&1)===a?i[s]:o*(t[a]-e[a])+e[a];return n}function Go(e,t){let r=0;if(e[0]<t[0])r|=1;else if(e[0]>t[2])r|=2;if(e[1]<t[1])r|=4;else if(e[1]>t[3])r|=8;return r}function $o(e,t){let{size:r=2,broken:i=!1,gridResolution:n=10,gridOffset:o=[0,0],startIndex:s=0,endIndex:a=e.length}=t||{},c=(a-s)/r,l=[],f=[l],u=yr(e,0,r,s),d,h,p=CP(u,n,o,[]),g=[];ke(l,u);for(let m=1;m<c;m++){d=yr(e,m,r,s,d),h=Go(d,p);while(h){Al(u,d,h,p,g);let x=Go(g,p);if(x)Al(u,g,x,p,g),h=x;if(ke(l,g),Uo(u,g),FB(p,n,h),i&&l.length>r)l=[],f.push(l),ke(l,u);h=Go(d,p)}ke(l,d),Uo(u,d)}return i?f:f[0]}var LP=0,NB=1;function Vo(e,t=null,r){if(!e.length)return[];let{size:i=2,gridResolution:n=10,gridOffset:o=[0,0],edgeTypes:s=!1}=r||{},a=[],c=[{pos:e,types:s?Array(e.length/i).fill(NB):null,holes:t||[]}],l=[[],[]],f=[];while(c.length){let{pos:u,types:d,holes:h}=c.shift();zB(u,i,h[0]||u.length,l),f=CP(l[0],n,o,f);let p=Go(l[1],f);if(p){let g=AP(u,d,i,0,h[0]||u.length,f,p),m={pos:g[0].pos,types:g[0].types,holes:[]},x={pos:g[1].pos,types:g[1].types,holes:[]};c.push(m,x);for(let y=0;y<h.length;y++){if(g=AP(u,d,i,h[y],h[y+1]||u.length,f,p),g[0]){if(m.holes.push(m.pos.length),m.pos=Cl(m.pos,g[0].pos),s)m.types=Cl(m.types,g[0].types)}if(g[1]){if(x.holes.push(x.pos.length),x.pos=Cl(x.pos,g[1].pos),s)x.types=Cl(x.types,g[1].types)}}}else{let g={positions:u};if(s)g.edgeTypes=d;if(h.length)g.holeIndices=h;a.push(g)}}return a}function AP(e,t,r,i,n,o,s){let a=(n-i)/r,c=[],l=[],f=[],u=[],d=[],h,p,g,m=yr(e,a-1,r,i),x=Math.sign(s&8?m[1]-o[3]:m[0]-o[2]),y=t&&t[a-1],_=0,v=0;for(let w=0;w<a;w++){if(h=yr(e,w,r,i,h),p=Math.sign(s&8?h[1]-o[3]:h[0]-o[2]),g=t&&t[i/r+w],p&&x&&x!==p)Al(m,h,s,o,d),ke(c,d)&&f.push(y),ke(l,d)&&u.push(y);if(p<=0)ke(c,h)&&f.push(g),_-=p;else if(f.length)f[f.length-1]=LP;if(p>=0)ke(l,h)&&u.push(g),v+=p;else if(u.length)u[u.length-1]=LP;Uo(m,h),x=p,y=g}return[_?{pos:c,types:t&&f}:null,v?{pos:l,types:t&&u}:null]}function CP(e,t,r,i){let n=Math.floor((e[0]-r[0])/t)*t+r[0],o=Math.floor((e[1]-r[1])/t)*t+r[1];return i[0]=n,i[1]=o,i[2]=n+t,i[3]=o+t,i}function FB(e,t,r){if(r&8)e[1]+=t,e[3]+=t;else if(r&4)e[1]-=t,e[3]-=t;else if(r&2)e[0]+=t,e[2]+=t;else if(r&1)e[0]-=t,e[2]-=t}function zB(e,t,r,i){let n=1/0,o=-1/0,s=1/0,a=-1/0;for(let c=0;c<r;c+=t){let l=e[c],f=e[c+1];n=l<n?l:n,o=l>o?l:o,s=f<s?f:s,a=f>a?f:a}return i[0][0]=n,i[0][1]=s,i[1][0]=o,i[1][1]=a,i}function Cl(e,t){for(let r=0;r<t.length;r++)e.push(t[r]);return e}var UB=85.051129;function Ip(e,t){let{size:r=2,startIndex:i=0,endIndex:n=e.length,normalize:o=!0}=t||{},s=e.slice(i,n);MP(s,r,0,n-i);let a=$o(s,{size:r,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(o)for(let c of a)IP(c,r);return a}function Rp(e,t=null,r){let{size:i=2,normalize:n=!0,edgeTypes:o=!1}=r||{};t=t||[];let s=[],a=[],c=0,l=0;for(let u=0;u<=t.length;u++){let d=t[u]||e.length,h=l,p=GB(e,i,c,d);for(let g=p;g<d;g++)s[l++]=e[g];for(let g=c;g<p;g++)s[l++]=e[g];MP(s,i,h,l),$B(s,i,h,l,r?.maxLatitude),c=d,a[u]=l}a.pop();let f=Vo(s,a,{size:i,gridResolution:360,gridOffset:[-180,-180],edgeTypes:o});if(n)for(let u of f)IP(u.positions,i);return f}function GB(e,t,r,i){let n=-1,o=-1;for(let s=r+1;s<i;s+=t){let a=Math.abs(e[s]);if(a>n)n=a,o=s-1}return o}function $B(e,t,r,i,n=UB){let o=e[r],s=e[i-t];if(Math.abs(o-s)>180){let a=yr(e,0,t,r);a[0]+=Math.round((s-o)/360)*360,ke(e,a),a[1]=Math.sign(a[1])*n,ke(e,a),a[0]=o,ke(e,a)}}function MP(e,t,r,i){let n=e[0],o;for(let s=r;s<i;s+=t){o=e[s];let a=o-n;if(a>180||a<-180)o-=Math.round(a/360)*360;e[s]=n=o}}function IP(e,t){let r,i=e.length/t;for(let o=0;o<i;o++)if(r=e[o*t],(r+180)%360!==0)break;let n=-Math.round(r/360)*360;if(n===0)return;for(let o=0;o<i;o++)e[o*t]+=n}function RP(e,t,r,i){let n;if(Array.isArray(e[0])){let o=e.length*t;n=Array(o);for(let s=0;s<e.length;s++)for(let a=0;a<t;a++)n[s*t+a]=e[s][a]||0}else n=e;if(r)return $o(n,{size:t,gridResolution:r});if(i)return Ip(n,{size:t});return n}var WB=1,jB=2,Wo=4;class Ml extends ei{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,initialize:!0,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}get(e){return this.attributes[e]}getPathSegmentIndices(e){let t=this.attributes.segmentTypes,r=this.vertexStarts[e],i=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),n=[];for(let o=r;o<i-1;o++)if((t[o]&Wo)===0)n.push(o);if(n.length&&(t[r]&Wo)!==0)n.unshift(n.pop());return n}getGeometryFromBuffer(e){if(this.normalize||this.opts.isWebGPU)return super.getGeometryFromBuffer(e);return null}normalizeGeometry(e){if(this.normalize)return RP(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude);return e}getGeometrySize(e){if(OP(e)){let r=0;for(let i of e)r+=this.getGeometrySize(i);return r}let t=this.getPathLength(e);if(t<2)return 0;if(this.isClosed(e))return t<3?0:t+2;return t}updateGeometryAttributes(e,t){if(t.geometrySize===0)return;if(e&&OP(e))for(let r of e){let i=this.getGeometrySize(r);t.geometrySize=i,this.updateGeometryAttributes(r,t),t.vertexStart+=i}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}_updateSegmentTypes(e,t){let r=this.attributes.segmentTypes,i=e?this.isClosed(e):!1,{vertexStart:n,geometrySize:o}=t;if(r.fill(0,n,n+o),i)r[n]=Wo,r[n+o-2]=Wo;else r[n]+=WB,r[n+o-2]+=jB;r[n+o-1]=Wo}_updatePositions(e,t){let{positions:r}=this.attributes;if(!r||!e)return;let{vertexStart:i,geometrySize:n}=t,o=[,,,];for(let s=i,a=0;a<n;s++,a++)this.getPointOnPath(e,a,o),r[s*3]=o[0],r[s*3+1]=o[1],r[s*3+2]=o[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,r=[]){let{positionSize:i}=this;if(t*i>=e.length)t+=1-e.length/i;let n=t*i;return r[0]=e[n],r[1]=e[n+1],r[2]=i===3&&e[n+2]||0,r}isClosed(e){if(!this.normalize)return Boolean(this.opts.loop);let{positionSize:t}=this,r=e.length-t;return e[0]===e[r]&&e[1]===e[r+1]&&(t===2||e[2]===e[r+2])}}function OP(e){return Array.isArray(e[0])}var BP={name:"path",source:`struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: f32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,vs:`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,fs:`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",jointType:"f32",capType:"f32",miterLimit:"f32",billboard:"f32",widthUnits:"i32"}};var kP=`const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
  // Location 6 is reserved for TripsLayer's injected vTime varying.
  @location(7) clipCoordinates: vec2<f32>,
#ifdef DASH_ENABLED
  @location(8) vPathBounds: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    deltaA3 = rotationResult.transform * deltaA3;
    deltaB3 = rotationResult.transform * deltaB3;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
#ifdef DASH_ENABLED
  let segmentLength2D = select(lenB, lenA, isEnd);

  // Extrusion happens in the XY plane, so segmentLength2D is a 2D length and pathPosition.y
  // below measures 2D distance along the segment. For a path that also moves in Z the true
  // arc length is longer by this ratio. Scaling pathLength and pathPosition.y by it makes
  // the coordinate measure real 3D distance while leaving the joint tests unchanged, since
  // they compare the two against each other and both are scaled alike. Billboard mode
  // extrudes in clip space, where the perspective divide has already reduced the segment to
  // its screen projection, so its complete common-space length is supplied by the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var arcLengthRatio = 1.0;
  var pathPositionOffset = 0.0;
  var pathLength = segmentLength2D;
  if (path.billboard != 0.0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep pathLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    arcLengthRatio = 0.0;
    if (segmentLength2D > 0.0) {
      arcLengthRatio = visiblePathLength / segmentLength2D;
    }
    pathPositionOffset = sourcePathLength * sourcePathRange.x;
    pathLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    arcLengthRatio = length(currDelta3) / safeLength2D;
    pathLength = segmentLength2D * arcLengthRatio;
  }
#else
  let pathLength = select(lenB, lenA, isEnd);
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let pathPosition = vec2<f32>(
    dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
    pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
    dot(offsetFromStartOfPath, dir)
#endif
  );
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength, jointType
  );
#else
  return JoinResult(offset, offsetVec, miterLength, pathPosition, pathLength, jointType);
#endif
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  let widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;

  if (path.billboard != 0.0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    // Phase and justification use the complete source segment, while cap and joint coverage
    // must still recognize the endpoints moved by clipLine.
    varyings.vPathBounds = billboardPathLength * billboardPathRange;
#endif

    geometry.uv = join.pathPosition;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    varyings.vPathBounds = vec2<f32>(0.0, join.pathLength);
#endif

    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  }

  varyings.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
#ifdef DASH_ENABLED
  let isCorner =
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y;
#else
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
#endif
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  color.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
  if (
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y
  ) {
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
#endif
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  // DECKGL_FILTER_COLOR
  clip_filterColor(varyings.clipCoordinates);
#ifdef ANTIALIASING
  return deckgl_premultiplied_alpha(color);
#else
  return deckgl_premultiplied_alpha(varyings.vColor);
#endif
}
`;var DP=`#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vPathBounds;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float arcLengthRatio = 1.0;
float pathPositionOffset = 0.0;
float pathLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
arcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
pathPositionOffset = sourcePathLength * sourcePathRange.x;
pathLength = sourcePathLength;
} else if (currLength2D > 0.0) {
arcLengthRatio = length(currDelta3) / currLength2D;
pathLength = L * arcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 coverageOffsetVec = offsetVec * coverageScale;
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = coverageOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = coverageOffsetVec + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(coverageOffsetVec * width * isValid, 0.0);
#else
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = offsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = vCornerOffset + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(offsetVec * width * isValid, 0.0);
#endif
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = billboardPathLength * billboardPathRange;
#endif
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = vec2(0.0, vPathLength);
#endif
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`;var NP=`#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
#ifdef DASH_ENABLED
in vec2 vPathBounds;
#endif
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
#ifdef DASH_ENABLED
bool isCorner = vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y;
#else
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
#endif
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
if (vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y) {
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
#endif
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var zP=[0,0,0,255],HB={widthUnits:"meters",widthScale:{type:"number",min:0,value:1},widthMinPixels:{type:"number",min:0,value:0},widthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},jointRounded:!1,capRounded:!1,miterLimit:{type:"number",min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,getPath:{type:"accessor",value:(e)=>e.path},getColor:{type:"accessor",value:zP},getWidth:{type:"accessor",value:1},rounded:{deprecatedFor:["jointRounded","capRounded"]}},Op={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};function YB(e){if(e.isGeospatial)return null;let{unitsPerMeter:t}=e.distanceScales;return[t[0],t[1],t[2]]}function FP(e,t){return e===t||Boolean(e&&t&&e.length===t.length&&e.every((r,i)=>r===t[i]))}class Il extends Te{getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:DP,fs:NP,source:kP,defines:e?{ANTIALIASING:1}:{},modules:[Me,Ce,Ie,BP,...this.context.device.type==="webgpu"?[sn]:[]]})}get wrapLongitude(){return!1}getBounds(){if(this.context.device.type==="webgpu")return null;return this.getAttributeManager()?.getBounds(["vertexPositions"])}getPathProjectionScale(e){let t=this.props.coordinateSystem;if(!Boolean(this.getAttributeManager()?.getAttributes().instanceDashOffsets))return null;if(e instanceof ur&&e.zoom>=12&&(t==="default"||t==="lnglat"||t==="cartesian")){let o=Ft.getUniforms({viewport:e,coordinateSystem:t,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,o.coordinateOrigin[1],o.commonOrigin[1],...o.commonUnitsPerWorldUnit,...o.commonUnitsPerWorldUnit2,o.commonUnitsPerMeter[2]]}let n=YB(e);return n?[e.projectionMode,...n]:[e.projectionMode]}shouldUpdateState(e){let{viewport:t}=this.context;return super.shouldUpdateState(e)||this.state?.tessellationResolution!==t.resolution||!FP(this.state?.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){let t=this.context.device.type==="webgpu";this.getAttributeManager().addInstanced({...t?{pathPositions:{size:24,type:"float32",transition:!1,accessor:"getPath",update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{size:3,vertexOffset:1,type:"float64",fp64:this.use64bitPositions(),transition:Op,accessor:"getPath",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:t?"float32":"uint8",update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{size:1,accessor:"getWidth",transition:t?!1:Op,defaultValue:1,bufferGroup:"path-instance-data"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",accessor:"getColor",transition:t?!1:Op,defaultValue:zP,bufferGroup:"path-instance-data"},rowIndexes:{size:1,type:"uint32",accessor:(i,{index:n})=>i&&i.__source?i.__source.index:n,bufferGroup:"path-instance-data"}}),this.setState({pathTesselator:new Ml({fp64:this.use64bitPositions(),isWebGPU:t}),tessellationResolution:this.context.viewport.resolution,pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){super.updateState(e);let{props:t,oldProps:r,changeFlags:i}=e,n=this.getAttributeManager(),{viewport:o}=this.context,s=this.state.tessellationResolution!==o.resolution,a=this.getPathProjectionScale(o),c=!FP(this.state.pathProjectionScale,a),f=i.updateTriggersChanged&&(i.updateTriggersChanged.all||i.updateTriggersChanged.getPath)||t._pathType!==r._pathType||t.positionFormat!==r.positionFormat||t.wrapLongitude!==r.wrapLongitude||s;if(i.dataChanged||f){let{pathTesselator:d}=this.state,h=t.data.attributes||{};if(d.updateGeometry({data:t.data,geometryBuffer:h.getPath,buffers:h,normalize:!t._pathType,loop:t._pathType==="loop",getGeometry:t.getPath,positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude,resolution:o.resolution,dataChanged:f?void 0:i.dataChanged}),this.setState({numInstances:d.instanceCount,startIndices:d.vertexStarts,tessellationResolution:o.resolution,pathProjectionScale:a}),!i.dataChanged||f)n.invalidateAll();else if(c)n.invalidate("instanceDashOffsets")}else if(c)this.setState({pathProjectionScale:a}),n.invalidate("instanceDashOffsets");if(i.extensionsChanged||t.antialiasing!==r.antialiasing)this.state.model?.destroy(),this.state.model=this._getModel(),n.invalidateAll()}getPickingInfo(e){let t=super.getPickingInfo(e),{index:r}=t,i=this.props.data;if(i[0]&&i[0].__source)t.object=i.find((n)=>n.__source.index===r);return t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source){for(let r=0;r<t.length;r++)if(t[r].__source.index===e)this._disablePickingIndex(r)}else super.disablePickingIndex(e)}draw({uniforms:e}){let{jointRounded:t,capRounded:r,billboard:i,miterLimit:n,widthUnits:o,widthScale:s,widthMinPixels:a,widthMaxPixels:c}=this.props,l=this.state.model,f={jointType:Number(t),capType:Number(r),billboard:i,widthUnits:ne[o],widthScale:s,miterLimit:n,widthMinPixels:a,widthMaxPixels:c};l.shaderInputs.setProps({path:f}),l.draw(this.context.renderPass)}_getModel(){let e=[0,1,2,1,4,2,1,3,4,3,5,4],t=[0,0,0,-1,0,1,1,-1,1,1,1,0];return new X(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new ce({topology:"triangle-list",attributes:{indices:new Uint16Array(e),positions:{value:new Float32Array(t),size:2}}}),isInstanced:!0})}calculatePositions(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateSegmentTypes(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("segmentTypes")}calculateWebGPUPositions(e){let{pathTesselator:t}=this.state,r=t.get("positions");if(!r){e.value=null;return}let i=t.instanceCount,n=new Float32Array(i*24),o=[-1,0,1,2];for(let s=0;s<i;s++){let a=s*24;for(let c=0;c<4;c++){let l=s+o[c],f=a+c*3;for(let u=0;u<3;u++){let d=l>=0&&l<i?r[l*3+u]:0,h=Math.fround(d);n[f+u]=h,n[f+u+12]=d-h}}}e.startIndices=t.vertexStarts,e.value=n}}Il.defaultProps=HB;Il.layerName="PathLayer";var UP=Il;H();var XP=b2(jP(),1);var Dl=Tl.CLOCKWISE,HP=Tl.COUNTER_CLOCKWISE,xr={isClosed:!0};function l4(e){if(e=e&&e.positions||e,!Array.isArray(e)&&!ArrayBuffer.isView(e))throw Error("invalid polygon")}function cn(e){return"positions"in e?e.positions:e}function qo(e){return"holeIndices"in e?e.holeIndices:null}function f4(e){return Array.isArray(e[0])}function u4(e){return e.length>=1&&e[0].length>=2&&Number.isFinite(e[0][0])}function d4(e){let t=e[0],r=e[e.length-1];return t[0]===r[0]&&t[1]===r[1]&&t[2]===r[2]}function h4(e,t,r,i){for(let n=0;n<t;n++)if(e[r+n]!==e[i-t+n])return!1;return!0}function YP(e,t,r,i,n){let o=t,s=r.length;for(let a=0;a<s;a++)for(let c=0;c<i;c++)e[o++]=r[a][c]||0;if(!d4(r))for(let a=0;a<i;a++)e[o++]=r[0][a]||0;return xr.start=t,xr.end=o,xr.size=i,zo(e,n,xr),o}function qP(e,t,r,i,n=0,o,s){o=o||r.length;let a=o-n;if(a<=0)return t;let c=t;for(let l=0;l<a;l++)e[c++]=r[n+l];if(!h4(r,i,n,o))for(let l=0;l<i;l++)e[c++]=r[n+l];return xr.start=t,xr.end=c,xr.size=i,zo(e,s,xr),c}function KP(e,t){l4(e);let r=[],i=[];if("positions"in e){let{positions:n,holeIndices:o}=e;if(o){let s=0;for(let a=0;a<=o.length;a++)s=qP(r,s,n,t,o[a-1],o[a],a===0?Dl:HP),i.push(s);return i.pop(),{positions:r,holeIndices:i}}e=n}if(!f4(e))return qP(r,0,e,t,0,r.length,Dl),r;if(!u4(e)){let n=0;for(let[o,s]of e.entries())n=YP(r,n,s,t,o===0?Dl:HP),i.push(n);return i.pop(),{positions:r,holeIndices:i}}return YP(r,0,e,t,Dl),r}function Fp(e,t,r){let i=e.length/3,n=0;for(let o=0;o<i;o++){let s=(o+1)%i;n+=e[o*3+t]*e[s*3+r],n-=e[s*3+t]*e[o*3+r]}return Math.abs(n/2)}function ZP(e,t,r,i){let n=e.length/3;for(let o=0;o<n;o++){let s=o*3,a=e[s+0],c=e[s+1],l=e[s+2];e[s+t]=a,e[s+r]=c,e[s+i]=l}}function QP(e,t,r,i){let n=qo(e);if(n)n=n.map((a)=>a/t);let o=cn(e),s=i&&t===3;if(r){let a=o.length;o=o.slice();let c=[];for(let l=0;l<a;l+=t){if(c[0]=o[l],c[1]=o[l+1],s)c[2]=o[l+2];let f=r(c);if(o[l]=f[0],o[l+1]=f[1],s)o[l+2]=f[2]}}if(s){let a=Fp(o,0,1),c=Fp(o,0,2),l=Fp(o,1,2);if(!a&&!c&&!l)return[];if(a>c&&a>l);else if(c>l){if(!r)o=o.slice();ZP(o,0,2,1)}else{if(!r)o=o.slice();ZP(o,2,0,1)}}return XP.default(o,n,t)}class Nl extends ei{constructor(e){let{fp64:t,IndexType:r=Uint32Array}=e;super({...e,attributes:{positions:{size:3,type:t?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:r,size:1}}})}get(e){let{attributes:t}=this;if(e==="indices")return t.indices&&t.indices.subarray(0,this.vertexCount);return t[e]}updateGeometry(e){super.updateGeometry(e);let t=this.buffers.indices;if(t)this.vertexCount=(t.value||t).length;else if(this.data&&!this.getGeometry)throw Error("missing indices buffer")}normalizeGeometry(e){if(this.normalize){let t=KP(e,this.positionSize);if(this.opts.resolution)return Vo(cn(t),qo(t),{size:this.positionSize,gridResolution:this.opts.resolution,edgeTypes:!0});if(this.opts.wrapLongitude)return Rp(cn(t),qo(t),{size:this.positionSize,maxLatitude:86,edgeTypes:!0});return t}return e}getGeometrySize(e){if(JP(e)){let t=0;for(let r of e)t+=this.getGeometrySize(r);return t}return cn(e).length/this.positionSize}getGeometryFromBuffer(e){if(this.normalize||!this.buffers.indices)return super.getGeometryFromBuffer(e);return null}updateGeometryAttributes(e,t){if(e&&JP(e))for(let r of e){let i=this.getGeometrySize(r);t.geometrySize=i,this.updateGeometryAttributes(r,t),t.vertexStart+=i,t.indexStart=this.indexStarts[t.geometryIndex+1]}else{let r=e;this._updateIndices(r,t),this._updatePositions(r,t),this._updateVertexValid(r,t)}}_updateIndices(e,{geometryIndex:t,vertexStart:r,indexStart:i}){let{attributes:n,indexStarts:o,typedArrayManager:s}=this,a=n.indices;if(!a||!e)return;let c=i,l=QP(e,this.positionSize,this.opts.preproject,this.opts.full3d);a=s.allocate(a,i+l.length,{copy:!0});for(let f=0;f<l.length;f++)a[c++]=l[f]+r;o[t+1]=i+l.length,n.indices=a}_updatePositions(e,{vertexStart:t,geometrySize:r}){let{attributes:{positions:i},positionSize:n}=this;if(!i||!e)return;let o=cn(e);for(let s=t,a=0;a<r;s++,a++){let c=o[a*n],l=o[a*n+1],f=n>2?o[a*n+2]:0;i[s*3]=c,i[s*3+1]=l,i[s*3+2]=f}}_updateVertexValid(e,{vertexStart:t,geometrySize:r}){let{positionSize:i}=this,n=this.attributes.vertexValid,o=e&&qo(e);if(e&&e.edgeTypes)n.set(e.edgeTypes,t);else n.fill(1,t,t+r);if(o)for(let s=0;s<o.length;s++)n[t+o[s]/i-1]=0;n[t+r-1]=0}}function JP(e){return Array.isArray(e)&&e.length>0&&!Number.isFinite(e[0])}var e2={name:"solidPolygon",source:`struct SolidPolygonUniforms {
  extruded: f32,
  isWireframe: f32,
  elevationScale: f32,
};

@group(0) @binding(auto) var<uniform> solidPolygon: SolidPolygonUniforms;
`,vs:`layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,fs:`layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,uniformTypes:{extruded:"f32",isWireframe:"f32",elevationScale:"f32"}};var Fl=`in vec4 fillColors;
in vec4 lineColors;
in float rowIndexes;
out vec4 vColor;
struct PolygonProps {
vec3 positions;
vec3 positions64Low;
vec3 normal;
float elevations;
};
vec3 project_offset_normal(vec3 vector) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
return normalize(vector * project.commonUnitsPerWorldUnit);
}
return project_normal(vector);
}
void calculatePosition(PolygonProps props) {
vec3 pos = props.positions;
vec3 pos64Low = props.positions64Low;
vec3 normal = props.normal;
vec4 colors = solidPolygon.isWireframe ? lineColors : fillColors;
geometry.worldPosition = props.positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
if (solidPolygon.extruded) {
pos.z += props.elevations * solidPolygon.elevationScale;
}
gl_Position = project_position_to_clipspace(pos, pos64Low, vec3(0.), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (solidPolygon.extruded) {
#ifdef IS_SIDE_VERTEX
normal = project_offset_normal(normal);
#else
normal = project_normal(normal);
#endif
geometry.normal = normal;
vec3 lightColor = lighting_getLightColor(colors.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, colors.a * layer.opacity);
} else {
vColor = vec4(colors.rgb, colors.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`;var t2=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${Fl}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`;var r2=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${Fl}
void main(void) {
if(instanceVertexValid < 0.5){
gl_Position = vec4(0.);
return;
}
PolygonProps props;
vec3 pos;
vec3 pos64Low;
vec3 nextPos;
vec3 nextPos64Low;
#if RING_WINDING_ORDER_CW == 1
pos = vertexPositions;
pos64Low = vertexPositions64Low;
nextPos = nextVertexPositions;
nextPos64Low = nextVertexPositions64Low;
#else
pos = nextVertexPositions;
pos64Low = nextVertexPositions64Low;
nextPos = vertexPositions;
nextPos64Low = vertexPositions64Low;
#endif
props.positions = mix(pos, nextPos, positions.x);
props.positions64Low = mix(pos64Low, nextPos64Low, positions.x);
props.normal = vec3(
pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
0.0);
props.elevations = elevations * positions.y;
calculatePosition(props);
}
`;var i2=`#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function n2(){return`fn project_offset_normal(vector: vec3<f32>) -> vec3<f32> {
  if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
    return normalize(vector * project.commonUnitsPerWorldUnit);
  }
  return project_normal(vector);
}

fn apply_polygon_color(
  colors: vec4<f32>,
  normal: vec3<f32>,
  position: vec4<f32>
) -> vec4<f32> {
  if (solidPolygon.extruded > 0.5) {
    let lightColor = lighting_getLightColor2(
      colors.rgb,
      project.cameraPosition,
      position.xyz,
      normal
    );
    return vec4<f32>(lightColor, colors.a * layer.opacity);
  }
  return vec4<f32>(colors.rgb, colors.a * layer.opacity);
}
`}function o2(){return`@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0, 0.0);

  clip_filterColor(inp.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = inp.vColor;

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`}function g4(){return`${n2()}

struct Attributes {
  @location(0) vertexPositions: vec3<f32>,
  @location(1) vertexPositions64Low: vec3<f32>,
  @location(2) elevations: f32,
  @location(3) fillColors: vec4<f32>,
  @location(4) lineColors: vec4<f32>,
  @location(5) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;

  var pos = attributes.vertexPositions;
  if (solidPolygon.extruded > 0.5) {
    pos.z += attributes.elevations * solidPolygon.elevationScale;
  }

  geometry.worldPosition = attributes.vertexPositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    pos,
    attributes.vertexPositions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_normal(vec3<f32>(0.0, 0.0, 1.0));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${o2()}
`}function m4(e){return`const RING_WINDING_ORDER_CW: bool = ${e?"true":"false"};

${n2()}

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) vertexPositions: vec3<f32>,
  @location(2) vertexPositions64Low: vec3<f32>,
  @location(3) nextVertexPositions: vec3<f32>,
  @location(4) nextVertexPositions64Low: vec3<f32>,
  @location(5) vertexValid: f32,
  @location(6) elevations: f32,
  @location(7) fillColors: vec4<f32>,
  @location(8) lineColors: vec4<f32>,
  @location(9) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;
  outp.position = vec4<f32>(0.0);
  outp.vColor = vec4<f32>(0.0);
  outp.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);
  outp.clipCoordinates = vec2<f32>(0.0);

  if (attributes.vertexValid < 0.5) {
    return outp;
  }

  let pos = select(attributes.nextVertexPositions, attributes.vertexPositions, RING_WINDING_ORDER_CW);
  let pos64Low = select(
    attributes.nextVertexPositions64Low,
    attributes.vertexPositions64Low,
    RING_WINDING_ORDER_CW
  );
  let nextPos = select(attributes.vertexPositions, attributes.nextVertexPositions, RING_WINDING_ORDER_CW);
  let nextPos64Low = select(
    attributes.vertexPositions64Low,
    attributes.nextVertexPositions64Low,
    RING_WINDING_ORDER_CW
  );

  let position = mix(pos, nextPos, attributes.positions.x);
  let position64Low = mix(pos64Low, nextPos64Low, attributes.positions.x);

  var worldPosition = position;
  if (solidPolygon.extruded > 0.5) {
    worldPosition.z += attributes.elevations * attributes.positions.y * solidPolygon.elevationScale;
  }

  geometry.worldPosition = position;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    worldPosition,
    position64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_offset_normal(vec3<f32>(
    pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
    nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
    0.0
  ));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${o2()}
`}function s2(e,t){return e==="top"?g4():m4(t)}var Ul=[0,0,0,255],_4={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:"CW",_full3d:!1,elevationScale:{type:"number",min:0,value:1},getPolygon:{type:"accessor",value:(e)=>e.polygon},getElevation:{type:"accessor",value:1000},getFillColor:{type:"accessor",value:Ul},getLineColor:{type:"accessor",value:Ul},material:!0},zl={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};class Gl extends Te{getShaders(e){let t=!this.props._normalize&&this.props._windingOrder==="CCW"?0:1;return super.getShaders({vs:e==="top"?t2:r2,fs:i2,source:s2(e,Boolean(t)),defines:{RING_WINDING_ORDER_CW:t},modules:[Me,Ce,Mi,Ie,e2,...this.context.device.type==="webgpu"?[sn]:[]]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds(["vertexPositions"])}initializeState(){let{viewport:e}=this.context,{coordinateSystem:t}=this.props,{_full3d:r}=this.props;if(e.isGeospatial&&t==="default")t="lnglat";let i;if(t==="lnglat")if(r)i=e.projectPosition.bind(e);else i=e.projectFlat.bind(e);this.setState({numInstances:0,polygonTesselator:new Nl({preproject:i,fp64:this.use64bitPositions(),IndexType:Uint32Array})});let n=this.getAttributeManager(),o=!0,s=this.context.device.type==="webgpu";n.add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:o},vertexPositions:{size:3,type:"float64",stepMode:"dynamic",fp64:this.use64bitPositions(),transition:zl,accessor:"getPolygon",update:this.calculatePositions,noAlloc:o,...s?{}:{shaderAttributes:{nextVertexPositions:{vertexOffset:1}}}},...s?{nextVertexPositions:{size:3,type:"float64",stepMode:"dynamic",fp64:this.use64bitPositions(),transition:!1,update:this.calculateNextPositions,noAlloc:o}}:{},[s?"vertexValid":"instanceVertexValid"]:{size:1,type:s?"float32":"uint16",stepMode:"instance",update:this.calculateVertexValid,noAlloc:o},elevations:{size:1,stepMode:"dynamic",transition:zl,accessor:"getElevation",bufferGroup:"solid-polygon-instance-data"},fillColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:zl,accessor:"getFillColor",defaultValue:Ul,bufferGroup:"solid-polygon-instance-data"},lineColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:zl,accessor:"getLineColor",defaultValue:Ul,bufferGroup:"solid-polygon-instance-data"},rowIndexes:{size:1,type:"uint32",stepMode:"dynamic",accessor:(a,{index:c})=>a&&a.__source?a.__source.index:c,bufferGroup:"solid-polygon-instance-data"}})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:r}=t,i=this.props.data;if(i[0]&&i[0].__source)t.object=i.find((n)=>n.__source.index===r);return t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source){for(let r=0;r<t.length;r++)if(t[r].__source.index===e)this._disablePickingIndex(r)}else super.disablePickingIndex(e)}draw({uniforms:e}){let{extruded:t,filled:r,wireframe:i,elevationScale:n}=this.props,{topModel:o,sideModel:s,wireframeModel:a,polygonTesselator:c}=this.state,l={extruded:Boolean(t),elevationScale:n,isWireframe:!1};if(a&&i)a.setInstanceCount(c.instanceCount-1),a.shaderInputs.setProps({solidPolygon:{...l,isWireframe:!0}}),a.draw(this.context.renderPass);if(s&&r)s.setInstanceCount(c.instanceCount-1),s.shaderInputs.setProps({solidPolygon:l}),s.draw(this.context.renderPass);if(o&&r)o.setVertexCount(c.vertexCount),o.shaderInputs.setProps({solidPolygon:l}),o.draw(this.context.renderPass)}updateState(e){super.updateState(e),this.updateGeometry(e);let{props:t,oldProps:r,changeFlags:i}=e,n=this.getAttributeManager();if(i.extensionsChanged||t.filled!==r.filled||t.extruded!==r.extruded)this.state.models?.forEach((s)=>s.destroy()),this.setState(this._getModels()),n.invalidateAll()}updateGeometry({props:e,oldProps:t,changeFlags:r}){if(r.dataChanged||r.updateTriggersChanged&&(r.updateTriggersChanged.all||r.updateTriggersChanged.getPolygon)){let{polygonTesselator:n}=this.state,o=e.data.attributes||{};if(n.updateGeometry({data:e.data,normalize:e._normalize,geometryBuffer:o.getPolygon,buffers:this.context.device.type==="webgpu"?{...o}:o,getGeometry:e.getPolygon,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude,resolution:this.context.viewport.resolution,fp64:this.use64bitPositions(),dataChanged:r.dataChanged,full3d:e._full3d}),this.setState({numInstances:n.instanceCount,startIndices:n.vertexStarts}),!r.dataChanged)this.getAttributeManager().invalidateAll()}}_getModels(){let{id:e,filled:t,extruded:r}=this.props,i,n,o;if(t){let s=this.getShaders("top");s.defines={...s.defines,NON_INSTANCED_MODEL:1};let a=this.getAttributeManager().getBufferLayouts({isInstanced:!1});if(this.context.device.type==="webgpu")a=a.filter((c)=>c.name!=="indices"&&c.name!=="vertexValid"&&c.name!=="instanceVertexValid"&&c.name!=="nextVertexPositions");i=new X(this.context.device,{...s,id:`${e}-top`,topology:"triangle-list",bufferLayout:a,isIndexed:!0,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(r){let s=this.getAttributeManager().getBufferLayouts({isInstanced:!0});if(this.context.device.type==="webgpu")s=s.filter((a)=>a.name!=="indices");n=new X(this.context.device,{...this.getShaders("side"),id:`${e}-side`,bufferLayout:s,geometry:new ce({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),o=new X(this.context.device,{...this.getShaders("side"),id:`${e}-wireframe`,bufferLayout:s,geometry:new ce({topology:"line-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[n,o,i].filter(Boolean),topModel:i,sideModel:n,wireframeModel:o}}calculateIndices(e){let{polygonTesselator:t}=this.state;e.startIndices=t.indexStarts,e.value=t.get("indices")}calculatePositions(e){let{polygonTesselator:t}=this.state;e.startIndices=t.vertexStarts;let r=this.props.data.attributes?.getPolygon;if(this.context.device.type==="webgpu"&&ArrayBuffer.isView(r?.value)){let{value:i,size:n=3,offset:o=0,stride:s}=r,a=o/i.BYTES_PER_ELEMENT,c=s?s/i.BYTES_PER_ELEMENT:n,l=new Float64Array(t.instanceCount*3);for(let f=0;f<t.instanceCount;f++){let u=a+f*c,d=f*3;l[d]=i[u],l[d+1]=i[u+1],l[d+2]=n>2?i[u+2]:0}e.value=l;return}e.value=t.get("positions")}calculateVertexValid(e){let t=this.props.data.attributes?.instanceVertexValid?.value,r=this.context.device.type==="webgpu"&&t?t:this.state.polygonTesselator.get("vertexValid");e.value=this.context.device.type==="webgpu"&&r?Float32Array.from(r):r}calculateNextPositions(e){let{polygonTesselator:t}=this.state,r=this.getAttributeManager().getAttributes(),i=r.vertexPositions.value,n=this.props.data.attributes?.instanceVertexValid?.value||r.vertexValid?.value||t.get("vertexValid");if(e.startIndices=t.vertexStarts,!i){e.value=i;return}let o=i.length/3,s=new i.constructor(i.length);for(let a=0;a<o;a++){let c=a*3,l=n?.[a]&&a+1<o?c+3:c;for(let f=0;f<3;f++)s[c+f]=i[l+f]}e.value=s}}Gl.defaultProps=_4;Gl.layerName="SolidPolygonLayer";var a2=Gl;var Zo={circle:{type:gl,props:{filled:"filled",stroked:"stroked",lineWidthMaxPixels:"lineWidthMaxPixels",lineWidthMinPixels:"lineWidthMinPixels",lineWidthScale:"lineWidthScale",lineWidthUnits:"lineWidthUnits",pointRadiusMaxPixels:"radiusMaxPixels",pointRadiusMinPixels:"radiusMinPixels",pointRadiusScale:"radiusScale",pointRadiusUnits:"radiusUnits",pointAntialiasing:"antialiasing",pointBillboard:"billboard",getFillColor:"getFillColor",getLineColor:"getLineColor",getLineWidth:"getLineWidth",getPointRadius:"getRadius"}},icon:{type:yl,props:{iconAtlas:"iconAtlas",iconMapping:"iconMapping",iconSizeMaxPixels:"sizeMaxPixels",iconSizeMinPixels:"sizeMinPixels",iconSizeScale:"sizeScale",iconSizeUnits:"sizeUnits",iconAlphaCutoff:"alphaCutoff",iconBillboard:"billboard",getIcon:"getIcon",getIconAngle:"getAngle",getIconColor:"getColor",getIconPixelOffset:"getPixelOffset",getIconSize:"getSize"}},text:{type:SP,props:{textSizeMaxPixels:"sizeMaxPixels",textSizeMinPixels:"sizeMinPixels",textSizeScale:"sizeScale",textSizeUnits:"sizeUnits",textBackground:"background",textBackgroundPadding:"backgroundPadding",textFontFamily:"fontFamily",textFontWeight:"fontWeight",textLineHeight:"lineHeight",textMaxWidth:"maxWidth",textOutlineColor:"outlineColor",textOutlineWidth:"outlineWidth",textWordBreak:"wordBreak",textCharacterSet:"characterSet",textBillboard:"billboard",textFontSettings:"fontSettings",getText:"getText",getTextAngle:"getAngle",getTextColor:"getColor",getTextPixelOffset:"getPixelOffset",getTextSize:"getSize",getTextAnchor:"getTextAnchor",getTextAlignmentBaseline:"getAlignmentBaseline",getTextBackgroundColor:"getBackgroundColor",getTextBorderColor:"getBorderColor",getTextBorderWidth:"getBorderWidth"}}},Xo={type:UP,props:{lineWidthUnits:"widthUnits",lineWidthScale:"widthScale",lineWidthMinPixels:"widthMinPixels",lineWidthMaxPixels:"widthMaxPixels",lineJointRounded:"jointRounded",lineCapRounded:"capRounded",lineMiterLimit:"miterLimit",lineBillboard:"billboard",lineAntialiasing:"antialiasing",getLineColor:"getColor",getLineWidth:"getWidth"}},$l={type:a2,props:{extruded:"extruded",filled:"filled",wireframe:"wireframe",elevationScale:"elevationScale",material:"material",_full3d:"_full3d",getElevation:"getElevation",getFillColor:"getFillColor",getLineColor:"getLineColor"}};function ln({type:e,props:t}){let r={};for(let i in t)r[i]=e.defaultProps[t[i]];return r}function Vl(e,t){let{transitions:r,updateTriggers:i}=e.props,n={updateTriggers:{},transitions:r&&{getPosition:r.geometry}};for(let o in t){let s=t[o],a=e.props[o];if(o.startsWith("get")){if(a=e.getSubLayerAccessor(a),n.updateTriggers[s]=i[o],r)n.transitions[s]=r[o]}n[s]=a}return n}function l2(e){if(Array.isArray(e))return e;switch(I.assert(e.type,"GeoJSON does not have type"),e.type){case"Feature":return[e];case"FeatureCollection":return I.assert(Array.isArray(e.features),"GeoJSON does not have features array"),e.features;default:return[{geometry:e}]}}function zp(e,t,r={}){let i={pointFeatures:[],lineFeatures:[],polygonFeatures:[],polygonOutlineFeatures:[]},{startRow:n=0,endRow:o=e.length}=r;for(let s=n;s<o;s++){let a=e[s],{geometry:c}=a;if(!c)continue;if(c.type==="GeometryCollection"){I.assert(Array.isArray(c.geometries),"GeoJSON does not have geometries array");let{geometries:l}=c;for(let f=0;f<l.length;f++){let u=l[f];c2(u,i,t,a,s)}}else c2(c,i,t,a,s)}return i}function c2(e,t,r,i,n){let{type:o,coordinates:s}=e,{pointFeatures:a,lineFeatures:c,polygonFeatures:l,polygonOutlineFeatures:f}=t;if(!x4(o,s)){I.warn(`${o} coordinates are malformed`)();return}switch(o){case"Point":a.push(r({geometry:e},i,n));break;case"MultiPoint":s.forEach((u)=>{a.push(r({geometry:{type:"Point",coordinates:u}},i,n))});break;case"LineString":c.push(r({geometry:e},i,n));break;case"MultiLineString":s.forEach((u)=>{c.push(r({geometry:{type:"LineString",coordinates:u}},i,n))});break;case"Polygon":l.push(r({geometry:e},i,n)),s.forEach((u)=>{f.push(r({geometry:{type:"LineString",coordinates:u}},i,n))});break;case"MultiPolygon":s.forEach((u)=>{l.push(r({geometry:{type:"Polygon",coordinates:u}},i,n)),u.forEach((d)=>{f.push(r({geometry:{type:"LineString",coordinates:d}},i,n))})});break;default:}}var y4={Point:1,MultiPoint:2,LineString:2,MultiLineString:3,Polygon:3,MultiPolygon:4};function x4(e,t){let r=y4[e];I.assert(r,`Unknown GeoJSON type ${e}`);while(t&&--r>0)t=t[0];return t&&Number.isFinite(t[0])}function f2(){return{points:{},lines:{},polygons:{},polygonsOutline:{}}}function Wl(e){return e.geometry.coordinates}function u2(e,t){let r=f2(),{pointFeatures:i,lineFeatures:n,polygonFeatures:o,polygonOutlineFeatures:s}=e;return r.points.data=i,r.points._dataDiff=t.pointFeatures&&(()=>t.pointFeatures),r.points.getPosition=Wl,r.lines.data=n,r.lines._dataDiff=t.lineFeatures&&(()=>t.lineFeatures),r.lines.getPath=Wl,r.polygons.data=o,r.polygons._dataDiff=t.polygonFeatures&&(()=>t.polygonFeatures),r.polygons.getPolygon=Wl,r.polygonsOutline.data=s,r.polygonsOutline._dataDiff=t.polygonOutlineFeatures&&(()=>t.polygonOutlineFeatures),r.polygonsOutline.getPath=Wl,r}function d2(e){let t=f2(),{points:r,lines:i,polygons:n}=e,o=WE(e);t.points.data={length:r.positions.value.length/r.positions.size,attributes:{...r.attributes,getPosition:r.positions,rowIndexes:{size:1,type:"uint32",value:o.points}},properties:r.properties,numericProps:r.numericProps,featureIds:r.featureIds},t.lines.data={length:i.pathIndices.value.length-1,startIndices:i.pathIndices.value,attributes:{...i.attributes,getPath:i.positions,rowIndexes:{size:1,type:"uint32",value:o.lines}},properties:i.properties,numericProps:i.numericProps,featureIds:i.featureIds},t.lines._pathType="open";let s=n.positions.value.length/n.positions.size,a=Array(s).fill(1);for(let c of n.primitivePolygonIndices.value)a[c-1]=0;if(t.polygons.data={length:n.polygonIndices.value.length-1,startIndices:n.polygonIndices.value,attributes:{...n.attributes,getPolygon:n.positions,instanceVertexValid:{size:1,value:new Uint16Array(a)},rowIndexes:{size:1,type:"uint32",value:o.polygons}},properties:n.properties,numericProps:n.numericProps,featureIds:n.featureIds},t.polygons._normalize=!1,n.triangles)t.polygons.data.attributes.indices=n.triangles.value;return t.polygonsOutline.data={length:n.primitivePolygonIndices.value.length-1,startIndices:n.primitivePolygonIndices.value,attributes:{...n.attributes,getPath:n.positions,rowIndexes:{size:1,type:"uint32",value:o.polygons}},properties:n.properties,numericProps:n.numericProps,featureIds:n.featureIds},t.polygonsOutline._pathType="open",t}var b4=["points","linestrings","polygons"],v4={...ln(Zo.circle),...ln(Zo.icon),...ln(Zo.text),...ln(Xo),...ln($l),stroked:!0,filled:!0,extruded:!1,wireframe:!1,_full3d:!1,iconAtlas:{type:"object",value:null},iconMapping:{type:"object",value:{}},getIcon:{type:"accessor",value:(e)=>e.properties.icon},getText:{type:"accessor",value:(e)=>e.properties.text},pointType:"circle",getRadius:{deprecatedFor:"getPointRadius"}};class jl extends ko{initializeState(){this.state={layerProps:{},features:{},featuresDiff:{}}}updateState({props:e,changeFlags:t}){if(!t.dataChanged)return;let{data:r}=this.props,i=r&&"points"in r&&"polygons"in r&&"lines"in r;if(this.setState({binary:i}),i)this._updateStateBinary({props:e,changeFlags:t});else this._updateStateJSON({props:e,changeFlags:t})}_updateStateBinary({props:e,changeFlags:t}){let r=d2(e.data);this.setState({layerProps:r})}_updateStateJSON({props:e,changeFlags:t}){let r=l2(e.data),i=this.getSubLayerRow.bind(this),n={},o={};if(Array.isArray(t.dataChanged)){let a=this.state.features;for(let c in a)n[c]=a[c].slice(),o[c]=[];for(let c of t.dataChanged){let l=zp(r,i,c);for(let f in a)o[f].push($E({data:n[f],getIndex:(u)=>u.__source.index,dataRange:c,replace:l[f]}))}}else n=zp(r,i);let s=u2(n,o);this.setState({features:n,featuresDiff:o,layerProps:s})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:r,sourceLayer:i}=t;if(t.featureType=b4.find((n)=>i.id.startsWith(`${this.id}-${n}-`)),r>=0&&i.id.startsWith(`${this.id}-points-text`)&&this.state.binary)t.index=this.props.data.points.globalFeatureIds.value[r];return t}_updateAutoHighlight(e){let t=`${this.id}-points-`,r=e.featureType==="points";for(let i of this.getSubLayers())if(i.id.startsWith(t)===r)i.updateAutoHighlight(e)}_renderPolygonLayer(){let{extruded:e,wireframe:t}=this.props,{layerProps:r}=this.state,i="polygons-fill",n=this.shouldRenderSubLayer("polygons-fill",r.polygons?.data)&&this.getSubLayerClass("polygons-fill",$l.type);if(n){let o=Vl(this,$l.props),s=e&&t;if(!s)delete o.getLineColor;return o.updateTriggers.lineColors=s,new n(o,this.getSubLayerProps({id:"polygons-fill",updateTriggers:o.updateTriggers}),r.polygons)}return null}_renderLineLayers(){let{extruded:e,stroked:t}=this.props,{layerProps:r}=this.state,i="polygons-stroke",n="linestrings",o=!e&&t&&this.shouldRenderSubLayer("polygons-stroke",r.polygonsOutline?.data)&&this.getSubLayerClass("polygons-stroke",Xo.type),s=this.shouldRenderSubLayer("linestrings",r.lines?.data)&&this.getSubLayerClass("linestrings",Xo.type);if(o||s){let a=Vl(this,Xo.props);return[o&&new o(a,this.getSubLayerProps({id:"polygons-stroke",updateTriggers:a.updateTriggers}),r.polygonsOutline),s&&new s(a,this.getSubLayerProps({id:"linestrings",updateTriggers:a.updateTriggers}),r.lines)]}return null}_renderPointLayers(){let{pointType:e}=this.props,{layerProps:t,binary:r}=this.state,{highlightedObjectIndex:i}=this.props;if(!r&&Number.isFinite(i))i=t.points.data.findIndex((s)=>s.__source.index===i);let n=new Set(e.split("+")),o=[];for(let s of n){let a=`points-${s}`,c=Zo[s],l=c&&this.shouldRenderSubLayer(a,t.points?.data)&&this.getSubLayerClass(a,c.type);if(l){let f=Vl(this,c.props),u=t.points;if(s==="text"&&r){let{rowIndexes:d,...h}=u.data.attributes;u={...u,data:{...u.data,attributes:h}}}o.push(new l(f,this.getSubLayerProps({id:a,updateTriggers:f.updateTriggers,highlightedObjectIndex:i}),u))}}return o}renderLayers(){let{extruded:e}=this.props,t=this._renderPolygonLayer(),r=this._renderLineLayers(),i=this._renderPointLayers();return[!e&&t,r,i,e&&t]}getSubLayerAccessor(e){let{binary:t}=this.state;if(!t||typeof e!=="function")return super.getSubLayerAccessor(e);return(r,i)=>{let{data:n,index:o}=i,s=VE(n,o);return e(s,i)}}}jl.layerName="GeoJsonLayer";jl.defaultProps=v4;var h2=jl;export{vv as Deck,h2 as GeoJsonLayer,DE as LineLayer,gl as ScatterplotLayer,ur as WebMercatorViewport};
