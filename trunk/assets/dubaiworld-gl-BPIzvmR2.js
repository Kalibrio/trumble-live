import{B as e,F as t,L as n,Q as r,R as i,St as a,V as o,X as s,Y as c,_t as l,at as u,bt as d,f,it as p,lt as m,mt as h,n as g,o as _,q as v,s as y,w as b,x,xt as S,yt as C}from"./three.module-D77Jldhi.js";var w={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},T=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},E=new v(-1,1,1,-1,0,1),D=new class extends y{constructor(){super(),this.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new x([0,2,0,0,2,0],2))}},O=class{constructor(t){this._mesh=new e(D,t)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},k=class extends T{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof u?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=l.clone(e.uniforms),this.material=new u({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new O(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},A=class extends T{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},j=class extends T{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},M=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new C);this._width=n.width,this._height=n.height,t=new a(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:b}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k(w),this.copyPass.material.blending=0,this.timer=new h}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}A!==void 0&&(r instanceof A?n=!0:r instanceof j&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},N=class extends T{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new f}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},P={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new f(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},F=class e extends T{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new C(256,256):new C(e.x,e.y),this.clearColor=new f(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new a(i,s,{type:b,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new a(i,s,{type:b,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new a(i,s,{type:b,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),s=Math.round(s/2)}let c=P;this.highPassUniforms=l.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new u({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let p=[6,10,14,18,22];i=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new C(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=l.clone(w.uniforms),this.blendMaterial=new u({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new f,this._oldClearAlpha=1,this._basic=new o,this._fsQuad=new O(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new C(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new u({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new u({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};F.BlurDirectionX=new C(1,0),F.BlurDirectionY=new C(0,1);var ee=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tBright;
uniform vec2 uLight;      // moon centre, uv
uniform float uR;         // moon radius, uv-y units
uniform float uAsp, uAmt, uTime, uReduced, uPortrait, uTaps;
uniform vec4 uBoard;      // well rect in uv (x0,y0,x1,y1), x0<0 = none
uniform vec2 uRes;        // full-res pixels
const float TAU=6.2831853;
// Interleaved gradient noise: a per-pixel offset of the first tap, so the
// march never lines up into the regular 16-step spikes ("fur").
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
  vec2 d=vUv-uLight;
  vec2 da=d*vec2(uAsp,1.);
  float dist=length(da);
  // Taps march toward the moon: bright matter smears outward from it. Only
  // the moon's own neighbourhood feeds the shafts (taps beyond ~6R are
  // masked): the frame halo, the hairline and the swarms never get smeared
  // into radial spikes. Handheld runs 8 taps at twice the stride.
  float n=uTaps;
  vec2 stp=d*(.62/n);
  vec2 uv=vUv-stp*ign(gl_FragCoord.xy);float decay=1.,sum=0.,dk=pow(.92,16./n);
  for(int i=0;i<16;i++){
    if(float(i)>=n)break;
    uv-=stp;
    vec3 s=texture2D(tBright,uv).rgb;
    float near=smoothstep(6.*uR,3.*uR,length((uv-uLight)*vec2(uAsp,1.)));
    // ...and nothing within ~20-70px (1080p) of the well's frame feeds a shaft.
    if(uBoard.x>=0.){vec2 q=max(uBoard.xy-uv,uv-uBoard.zw)*uRes;float sd=length(max(q,0.))+min(max(q.x,q.y),0.);near*=smoothstep(20.,70.,sd*1920./uRes.y);}
    sum+=dot(s,vec3(.3,.55,.15))*decay*near;
    decay*=dk;
  }
  sum*=16./n;
  sum/=9.;
  // Wedges: three broad lobes on their own slow turns (frozen when reduced).
  float ang=atan(da.y,da.x);
  float t=uReduced>.5?0.:uTime;
  float w=pow(.5+.5*cos(ang*2.+t*.031+.7),6.)
         +.8*pow(.5+.5*cos(ang*3.-t*.023+2.1),10.)
         +.55*pow(.5+.5*cos(ang*5.+t*.017+4.2),14.);
  float rr=dist/max(uR,1e-3);          // in moon radii
  float wedge=w*exp(-rr*.11)*smoothstep(1.,2.2,rr);
  // Wide halo, 3-5 radii, very low alpha.
  float halo=exp(-max(0.,rr-1.)*.5)*smoothstep(.9,1.4,rr)*.24;
  float shaft=(sum*(.25+2.6*wedge)+wedge*.28)*exp(-rr*.1);
  vec3 col=vec3(1.,.9,.76)*(shaft+halo);
  gl_FragColor=vec4(col*uAmt,1.);
}`,I=class extends T{source;target;quad;uniforms={tBright:{value:null},uLight:{value:new C(.5,.5)},uR:{value:.05},uAsp:{value:1},uAmt:{value:0},uTime:{value:0},uReduced:{value:0},uPortrait:{value:0},uTaps:{value:16},uBoard:{value:new S(-1,-1,-1,-1)},uRes:{value:new C(1,1)}};constructor(e){super(),this.source=e,this.needsSwap=!1,this.target=new a(4,4,{type:b,depthBuffer:!1}),this.target.texture.generateMipmaps=!1,this.quad=new O(new u({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:ee}))}setSize(e,t){this.target.setSize(Math.max(4,Math.round(e/4)),Math.max(4,Math.round(t/4))),this.uniforms.uAsp.value=e/Math.max(1,t),this.uniforms.uRes.value.set(e,t)}render(e){let t=this.source();!t||this.uniforms.uAmt.value<=.002?(e.setRenderTarget(this.target),e.setClearColor(0,1),e.clear()):(this.uniforms.tBright.value=t,e.setRenderTarget(this.target),this.quad.render(e))}dispose(){this.target.dispose(),this.quad.dispose(),this.quad.material.dispose()}},L=[70,100],R=.8,z=2.8,B=1.2,te=4.8,V={age:-1,dir:1,chain:!1,reduced:!1,at:0,hue:0,stackTop:1,stackAt:0,hudX:.5,hudY:.1,shownAt:-1e9,seq:0},ne={x0:0,y0:0,x1:0,y1:0,k:0};function re(e,t){Number.isFinite(e)&&Number.isFinite(t)&&(V.hudX=e,V.hudY=t)}function ie(e){V.stackTop=Number.isFinite(e)?Math.max(0,Math.min(1,e)):1,V.stackAt=typeof performance<`u`?performance.now():0}var ae=-1e9;function oe(e,t=-1e9){let n={age:-1,dir:1,chain:!1,chainStart:t};if(!Number.isFinite(e.time))return n;if(Number.isFinite(e.songTime)){let n=e.songTime;for(let e of L){let r=n-(e-R);if(r>=0&&r<4.8)return{age:r,dir:e===70?1:-1,chain:!1,chainStart:t}}}if(e.reducedMotion)return n;let r=Number.isFinite(e.clearAge)&&e.clearAge>=0?e.clearAge:1/0,i=t;if((e.chain??1)>=3&&r<4.8){let t=e.time-r;Math.abs(t-i)>.05&&t-i>14&&(i=t)}let a=e.time-i;return a>=0&&a<4.8?{age:a,dir:(e.clearX??0)>0?-1:1,chain:!0,chainStart:i}:{...n,chainStart:i}}function se(e){let t=oe(e,ae);return ae=t.chainStart,(!t.chain||V.age<0)&&(V.dir=t.dir),V.age<0&&t.age>=0&&(V.hue=t.chain?Math.floor(t.chainStart/14)&1:t.dir>0?0:1),V.age=t.age,V.chain=t.chain,V.reduced=!!e.reducedMotion,V.at=typeof performance<`u`?performance.now():0,V.seq++,{throwAge:!e.reducedMotion&&t.age>=.45000000000000007?t.age-.45000000000000007:void 0,x:-.85}}var H=null;function ce(){if(typeof navigator>`u`)return`full`;try{let e=typeof location<`u`?new URLSearchParams(location.search).get(`dubaiTier`):null;if(e===`phone`||e===`full`)return e}catch{}let e=navigator.userAgent||``;if(/iPhone|iPod|Android|Mobile/i.test(e)||/iPad/i.test(e)||/Macintosh/.test(e)&&(navigator.maxTouchPoints??0)>1||(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4)return`phone`;try{if(typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(pointer: fine)`).matches)return`phone`}catch{}return`full`}function le(){let e=globalThis.__dubaiTierForce;return e===`phone`||e===`full`?e:(H||(H=ce(),globalThis.__dubaiTier=H),H)}var U=()=>le()===`phone`,W=!1;function ue(){W=!0}function de(){let e=W;return W=!1,e}var G=()=>!1,fe=[],K=`
uniform float uTime,uBeat,uOpen,uReveal,uGold,uRelease,uBass,uHigh,uEnergy,uPulse,uHit,uPx,uReduced,uWellDim,uQuiet,uHalo,uPortrait,uExcl,uLagoon,uLod;
uniform vec2 uFrame,uViewport;uniform vec4 uBoard,uView;
// The music as heard (dubai-music.ts): per-hit envelopes, the bar's downbeat, the phrase's
// formation (uForm 1 = gathered) and its burst, a section change, the held breaths and their slam,
// the fills, how busy the music is, and up to four rings (player sounds, the slam, a section).
uniform float uKick,uSnare,uHat,uDown,uForm,uScat,uSecT,uHold,uSlam,uFill,uBusy;uniform vec4 uRip[4];
const float TAU=6.2831853;
// View space (-1..1 over the VISIBLE screen) to layer space: the room bleeds
// past the screen edges (shake pad, letterbox), margins are measured here.
vec2 vs(vec2 v){return vec2(mix(uView.x,uView.y,v.x*.5+.5),mix(uView.z,uView.w,v.y*.5+.5));}
vec3 place(vec2 s,float d){return vec3(s.x*d*uFrame.x,s.y*d*uFrame.y,-d);}
float h11(float n){return fract(sin(n*127.1+31.7)*43758.5453);}
// Attack-smoothed beat envelope: a 60 ms-ish rise that peaks ON the beat
// (the phase is advanced by .06) and an exponential release. An instant
// attack popped the whole backdrop on every beat (round 8: measured strobe).
float beatPulse(){float x=fract(uBeat+.06);return smoothstep(0.,.06,x)*exp(-max(x-.06,0.)*3.5);}
// Sine-eased breath locked to the beat grid (peaks on the beat), 0..1.
float beatBreath(){return (.5+.5*cos(TAU*fract(uBeat)))*(1.-uReduced)*(1.-uQuiet);}
// Accents, split by what they move: MATTER (never under reduced motion) and LIGHT (never under
// reduced flash). A beat lands as a surge of matter first and a swell of light second.
float accM(){return (uKick+.5*uSnare+.8*uDown)*(1.-uReduced);}
float accL(){return (uKick+.45*uSnare+.7*uDown+.25*uHat)*(1.-uQuiet);}
// The world holds its breath (dim, still) and lets it out (a swell) with the score.
float lightK(){return (1.-.62*uHold)*(1.+.4*uSlam*(1.-uQuiet));}
// Rings through the world (xy: outward push, z: front intensity), aspect-true, in ndc.
vec3 ripple(vec2 ndc){
  vec3 r=vec3(0.);float asp=uViewport.x/max(uViewport.y,1.);
  for(int i=0;i<4;i++){
    vec4 R=uRip[i];if(R.w<=0.)continue;
    vec2 d=(ndc-R.xy)*vec2(asp,1.);float l=length(d);
    float k=exp(-pow((l-R.z*1.5)/(.05+.07*R.z),2.))*R.w*(1.-smoothstep(.9,1.5,R.z));
    r.xy+=d/max(l,1e-3)*k;r.z+=k;
  }
  return r*(1.-uReduced);
}
// Adaptive quality: under load a seeded fraction of a swarm is culled (the
// vertex goes off-clip, so it costs no fill); survivors carry its light.
bool lodCull(float seed){return uLod>0.&&fract(seed*61.7+.13)<uLod;}
// Organic drift: a cheap divergence-free-ish wobble (sum of rotated sines)
// used to displace formed shapes by a few px so nothing reads as geometry.
vec2 wob(vec2 p,float t){
  return vec2(sin(p.y*7.3+t*.9)+sin(p.x*3.1-p.y*5.7+t*.53),cos(p.x*6.1-t*.77)+cos(p.y*4.3+p.x*2.9+t*.61))*.5;
}
float psi(vec2 q,float t){return sin(q.x*2.3+t)*cos(q.y*2.1-t*.7)+.5*sin(q.y*4.1+t*1.3)*cos(q.x*3.7-t)+.22*sin(q.x*7.3-q.y*5.9+t*1.9);}
vec2 curl(vec2 p,float t){
  // Curl of a scalar stream function: divergence free, so matter folds, never clumps.
  float e=.04;vec2 dx=vec2(e,0.),dy=vec2(0.,e);
  return vec2(psi(p+dy,t)-psi(p-dy,t),-(psi(p+dx,t)-psi(p-dx,t)))/(2.*e);
}
// The well as the camera sees it: 1 inside the glass (screen space of a
// projected vertex), used to defocus and drop matter that passes behind it.
float behindWell(vec4 clip){
  if(uBoard.x<0.)return 0.;
  vec2 suv=clip.xy/clip.w*.5+.5;
  vec2 q=max(uBoard.xy-suv,suv-uBoard.zw);
  return 1.-smoothstep(-.01,.01,max(q.x,q.y));
}
`,q=`
uniform float uNoBand,uWellDeep,uWellStar;
// push 3 iter 3: the open glass. 1 where a pixel inside the well sits above
// the live stack of its column (with a ~0.3 cell feather), 0 over any tile.
uniform vec4 uField;uniform float uStack[16];uniform float uStackN,uStackR;
float openGlass(){
  if(uStackN<.5)return 0.;
  vec2 uv=gl_FragCoord.xy/uViewport;
  vec2 f=vec2((uv.x-uField.x)/(uField.z-uField.x),(uField.w-uv.y)/(uField.w-uField.y));
  if(f.x<0.||f.x>=1.||f.y<0.||f.y>1.)return 0.;
  float cf=f.x*uStackN;int ci=int(min(floor(cf),15.));
  float top=uStack[ci];
  float rowH=1./max(uStackR,1.);
  return 1.-smoothstep(top-rowH*.45,top-rowH*.1,f.y);
}

float wellMask(){
  if(uBoard.x<0.)return 1.;
  vec2 p=gl_FragCoord.xy,b0=uBoard.xy*uViewport,b1=uBoard.zw*uViewport;
  float unit=uViewport.y/1920.;
  vec2 q=max(b0-p,p-b1);
  float sd=length(max(q,0.))+min(max(q.x,q.y),0.);
  // Hard mask: full attenuation at the frame line, feathered over 14px
  // OUTSIDE it, so no streak, swarm or dune ever crosses into the well at
  // more than uWellDim.
  float inside=1.-smoothstep(0.,14.*unit,sd);
  // Round 10: world light is held at ~35% within 24px of the frame and only
  // reaches full strength ~56px out, so nothing blazes against the tiles.
  float band=mix(.35+.65*smoothstep(24.*unit,56.*unit,sd),1.,uNoBand);
  // Above the frame top (no tiles beside it; the falcon's lane) the hold is gentler.
  band=mix(band,mix(.75+.25*smoothstep(14.*unit,40.*unit,sd),1.,uNoBand),step(b1.y+2.*unit,p.y));
  // The well is sacred: fully black more than 12px inside the rim.
  float dimIn=uWellDim*(1.-smoothstep(0.,12.*unit,-sd));
  // Push 2: a layer may opt into a deep transmission (the vortex at the
  // peak), reached only well inside the rim so the frame edge stays clean.
  dimIn=max(dimIn,uWellDeep*smoothstep(20.*unit,60.*unit,-sd));
  // push 3 iter 3: the far stars show through the open glass (~18%), never over a tile
  if(uWellStar>0.)dimIn=max(dimIn,uWellStar*smoothstep(8.*unit,28.*unit,-sd)*openGlass());
  return mix(band,dimIn,inside);
}`,J=`
precision highp float;
uniform float uWellDim;uniform vec2 uViewport;uniform vec4 uBoard;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
${q}
void main(){
  vec2 d=gl_PointCoord-.5;float r2=dot(d,d)*4.;
  if(r2>1.)discard;
  // White-hot centre, saturated falloff: the hue is squared toward its
  // dominant channel away from the core, so the colour lives in the glow and
  // only the very centre burns white. Soft points are pure Gaussians (no
  // flat top, no rim, no dark fill): they read as defocused light, not dust.
  float core=exp(-r2*mix(4.,3.2,vSharp));
  float soft=exp(-r2*2.6)*(1.-smoothstep(.75,1.,r2));
  float a=mix(soft*.7,core,vSharp);
  float m=max(max(vColor.r,vColor.g),max(vColor.b,1e-3));
  vec3 hue=vColor/m,sat=hue*hue*m;
  float hot=pow(core,3.)*vSharp;
  vec3 c=mix(sat,vec3(m),hot*.85);
  gl_FragColor=vec4(c*a*vAlpha*wellMask(),1.);
}`,Y=`
vec3 shoulder(vec3 c){
  float m=max(c.r,max(c.g,c.b));
  if(m<=.75)return c;
  float d=m-.75,mo=.75+d/(1.+d/.25);
  return mix(c*(mo/m),vec3(mo),smoothstep(1.,3.,m)*.55);
}`,pe=`
precision highp float;
uniform float uWellDim;uniform vec2 uViewport;uniform vec4 uBoard;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
${q}
${Y}
void main(){
  vec2 d=gl_PointCoord-.5;float r2=dot(d,d)*4.;
  if(r2>1.)discard;
  float k=mix(2.4,4.4,max(vSharp,0.));
  float g=exp(-r2*k)*(1.-smoothstep(.7,1.,r2));
  // Lens disc (near defocus): a flat body, a slightly brighter soft rim.
  if(vSharp<-.5){float r=sqrt(r2);g=.6*(1.-smoothstep(.6,1.,r));}
  float m=max(max(vColor.r,vColor.g),max(vColor.b,1e-3));
  vec3 hue=vColor/m,sat=hue*hue*m;
  float hot=exp(-r2*9.)*max(vSharp,0.);
  vec3 c=mix(sat,vec3(m),hot*.8)*g*vAlpha*wellMask();
  // A gentle toe: dust that the old grade crushed to black stays a whisper.
  c=c*c/(c+.018);
  gl_FragColor=vec4(shoulder(c),1.);
}`,X=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,me=`
precision highp float;
varying vec2 vUv;
${K}
${q}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<FBM_OCT;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v*FBM_NORM;}
// Push 2: the portrait vortex's body of light. In portrait (with a board)
// the smoke's domain is swirled around the centre of the great vortex
// (uVort[0]), so its clouds wind around the well; at the bloom they fill in
// as luminous colour clouds in the section's hue family (uNebHue) with
// champagne in their hearts. No extra noise octaves: the same fbm, reshaped.
uniform vec4 uVort[2];uniform vec3 uNebHue;uniform float uVortA;
void main(){
  vec2 uv=vUv;float asp=uViewport.x/uViewport.y;vec2 q=(uv-.5)*vec2(asp,1.);
  float t=uTime*.012;
  // True black (#000-#040404 after the grade): only a breath of indigo
  // overhead and the last desert warmth low, both under the crush.
  vec3 col=mix(vec3(0.),vec3(.004,.004,.012),smoothstep(.3,1.,uv.y));
  col+=vec3(.012,.005,.006)*exp(-abs(uv.y-.2)*8.)*(.35+uOpen*.6);
  float sw=uPortrait*step(0.,uBoard.x),vr=0.;
  if(sw>.5){
    vec2 qc=(uVort[0].xy*.5)*vec2(asp,1.),d=q-qc;
    vr=length(d*vec2(1.,.62));
    float a=(2.4*exp(-vr*2.2)+.35)*(1.+.15*sin(uTime*.05))+uTime*.01;
    q=qc+vec2(cos(a)*d.x-sin(a)*d.y,sin(a)*d.x+cos(a)*d.y);
  }
  // Smoke: domain-warped fbm, very low alpha, slow curl.
  vec2 w=q*1.6+vec2(t,-t*.6);
  // Lite tier: no domain warp (two of the three fbm per pixel); the
  // smoke is a whisper under the crush either way.
  vec2 warp=uLod>0.?vec2(.5+.12*sin(w.y*1.3+t),.5+.12*cos(w.x*1.1-t)):vec2(fbm(w+vec2(0.,t)),fbm(w+vec2(5.2,1.3)-t));
  float n=fbm(q*2.2+warp*1.8+vec2(-t*.7,t*.3));
  // Push 2 r2: the smoke only exists where the fbm peaks hard (floor .6):
  // small wisps with black between them, never a field.
  float neb=smoothstep(.6,.95,n);
  float band=exp(-pow((q.y-q.x*.55-.08)*2.6,2.));
  // Jewel smoke only where the fbm peaks: lapis and jade, pearl at the
  // bloom. Thin and dark; the black-point crush in the grade keeps the void.
  // The bloom's smoke is pale pearl-champagne (a low-value rose read as a
  // maroon/brown wash on phones): the light lives in the matter.
  vec3 lapis=vec3(.008,.02,.075),jade=vec3(.0,.045,.03),pearl=vec3(.06,.055,.058),champ=vec3(.06,.05,.04);
  vec3 tint=mix(lapis,jade,smoothstep(.3,.7,warp.x));
  tint=mix(tint,mix(pearl,champ,smoothstep(.35,.65,warp.y)),uGold*.7);
  float amount=(.2+uOpen*.3)*(1.-uGold*.5)*(1.-uRelease*.55);
  // Portrait: the lagoon/button band and the right (moon) margin carry
  // matter only; the smoke there is a third.
  if(sw>.5)amount*=mix(1.,.35,max(smoothstep(uLagoon+.03,uLagoon-.03,uv.y*2.-1.),smoothstep(uBoard.z,uBoard.z+.03,uv.x)));
  neb=neb*neb;
  col+=tint*neb*(.18+band*.8)*amount;
  // Milky band of unresolved dust: fine grain, brighter in the band.
  // push 3 iter 2: round jittered specks (a stepped hash per 2px cell drew
  // square specks). One gaussian per 3px cell, kept off the cell borders.
  vec2 gq=gl_FragCoord.xy/3.,gc=floor(gq);
  float grain=hash(gc);
  vec2 gd=fract(gq)-(.3+.4*vec2(hash(gc+17.3),hash(gc+41.9)));
  col+=vec3(.05,.042,.06)*band*step(.985,grain)*exp(-dot(gd,gd)*28.)*1.6*(.4+uHigh*.6)*amount;
  col+=vec3(.006,.005,.01)*band*noise(q*9.+warp*3.)*amount;
  // Push 2 r2: the vortex's continuous 'body of light' (a coloured cloud
  // fill) is gone: it read as maroon / olive / violet washes on phones. The
  // vortex is made of its points (NEB_VERT vortexPoint) alone.
  // Beat-locked breath at the margins only, never a flash.
  // (music sync) the bar's 1 and every kick swell the smoke; a section change lights it; a held breath darkens it
  col*=(1.+(.1*uKick+.16*uDown)*uOpen*(1.-uQuiet)+.3*uSecT*(1.-uQuiet))*lightK();
  float v=length((uv-.5)*vec2(1.,.8));col*=1.-smoothstep(.35,.95,v)*.65;
  // Ordered (Bayer 4x4) dither at +-0.5 LSB before the bloom chain so the
  // smoke gradients never step on 8-bit phone panels.
  vec2 bp=mod(floor(gl_FragCoord.xy),4.);
  float by=mod(bp.x+bp.y*2.,4.)/4.+mod(floor(bp.x/2.)+floor(bp.y/2.)*2.,4.)/16.;
  col+=(by-.47)/255.*step(.0005,dot(col,vec3(1.)));
  gl_FragColor=vec4(max(col,0.)*wellMask(),1.);
}`,he=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos;
${K}
varying vec3 vColor;varying float vAlpha;varying float vSharp;
void main(){
  vec2 s=aPos.xy;float d=aPos.z;
  s.x+=uTime*.0016*(60./d);s.x=mod(s.x+1.35,2.7)-1.35;
  vec3 p=place(s,d);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  float big=pow(aSeed.x,22.);
  float bokeh=step(.994,aSeed.y);
  // Sparse at the start, a full dome at the bloom. Quiet stars wait for later sections.
  float density=.3+.5*uOpen+.3*uGold;
  float on=smoothstep(aSeed.w-.06,aSeed.w,density)*(1.-uRelease*.3*step(.5,aSeed.w));
  float br=beatBreath()*uOpen;
  // Far stars are pinpricks: ~one device pixel (the rare big ones a few px);
  // only the 0.6% far bokeh is soft. Sharp far / soft near = depth.
  gl_PointSize=(bokeh>.5?(14.+aSeed.z*18.)*uPx:(max(1.,.72*min(uPx,2.))+(big*3.+step(.93,aSeed.x)*.6)*min(uPx,1.3))*mix(.75,1.,fract(aSeed.w*53.1)))*(1.+.04*br);
  // Twinkle only where a point is big enough to carry it: sub-pixel stars
  // hold a steady (area-faded) light instead of aliasing into shimmer.
  float twA=clamp(gl_PointSize-1.,0.,1.);
  float tw=uReduced>.5?1.:1.-twA*(.4-.4*sin(uTime*(.7+aSeed.z*2.3)+aSeed.y*80.)*(.5+uHigh*.8));
  tw*=1.+beatPulse()*.35*step(.8,aSeed.z)*(1.-uReduced)*twA;
  tw*=1.+.05*br;
  // (music sync) a different tenth of the dome glints on every kick, a quarter of it on the bar's 1
  float glB=step(.9,fract(aSeed.y*91.7+floor(uBeat)*.618)),glD=step(.75,fract(aSeed.x*37.3+floor(uBeat/4.)*.37));
  tw*=(1.+(2.4*uKick*glB+1.2*uDown*glD+.8*uSecT*glD)*(1.-uQuiet)*max(twA,.5))*lightK();
  gl_PointSize*=1.+(.6*uKick*glB+.3*uDown*glD)*(1.-uReduced);
  // Desert night pinpricks, never confetti: warm white -> champagne -> pale
  // gold along one continuous ramp, and ~5% pale violet. The far bokeh is
  // the same warm light, dim and wide.
  vec3 white=vec3(1.,.96,.9),champ=vec3(1.,.88,.7),pgold=vec3(1.,.8,.55),violet=vec3(.82,.78,1.);
  float k=fract(aSeed.z*7.31);
  vColor=k<.5?mix(white,champ,k*2.):mix(champ,pgold,(k-.5)*2.);
  vColor=mix(vColor,violet,step(.95,aSeed.z)*(1.-bokeh));
  vColor=mix(vColor,vec3(1.),big*.6);
  vAlpha=on*tw*mix(.62+big*2.4+step(.93,aSeed.x)*.4,.035,bokeh);
  vSharp=1.-bokeh;
}`,ge=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos;
${K}
varying vec3 vColor;varying float vAlpha;varying float vSharp;
uniform vec3 uDune; // nearest crest base (screen y), step per layer, amplitude
float ridge(float x,float l){
  return uDune.x+l*uDune.y+uDune.z*(.07*sin(x*2.1+l*1.7)+.045*sin(x*4.3-l*2.9+.6)+.018*sin(x*9.1+l*4.));
}
void main(){
  float l=aPos.z;float d=12.+l*9.;
  float wind=uTime*.004*(7.-l);
  float x=mod(aPos.x+wind+1.5,3.)-1.5;
  float y=ridge(x,l);
  float below=aSeed.y; // 0 = crest line, grows down the slip face
  float slope=(ridge(x+.01,l)-ridge(x-.01,l))/.02;
  // Sand, not a dashed line: every grain sits a little off the contour
  // (along its normal), grains cluster where a slow noise says so, sizes
  // span 0.5-3x and each one glints on its own clock.
  float jit=(fract(aSeed.w*91.7)-.5)*.022*(1.+below*4.);
  y+=jit/sqrt(1.+slope*slope);
  y-=below*.3*uDune.z;
  // Sand drift: a few grains lift off the crest and stream down-wind,
  // rising a little and fading, so the crest smokes in the night wind.
  float drift=step(.93,aSeed.z)*step(below,.02)*(1.-uReduced);
  float dAge=fract(aSeed.w*7.3+uTime*(.05+.04*fract(aSeed.w*3.1)));
  x+=drift*dAge*.3;y+=drift*dAge*(.035+.02*sin(dAge*6.+aSeed.w*9.))*uDune.z;
  vec3 p=place(vec2(x*1.05,y),d);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  float bar=fract(uBeat/4.);
  float wave=exp(-pow((x-(bar*3.2-1.6))*3.,2.))*(1.-uReduced)*(.4+uOpen*.6);
  float crest=exp(-below*9.);
  float lit=clamp(.45-slope*.9,.08,1.);
  float far=l/4.;
  float cl=.5+.5*sin(aPos.x*6.3+l*2.1)*sin(aPos.x*2.7-l*1.3+1.);
  float keep=smoothstep(.25,.75,cl+(aSeed.z-.5)*.7);
  float sz=.5+2.5*pow(fract(aSeed.w*37.3),3.);
  float tw=uReduced>.5?1.:1.-clamp(sz*uPx*.9-1.,0.,1.)*(.45-.45*sin(uTime*(1.7+aSeed.z*5.)+aSeed.w*60.));
  // Moonlit sand: warm champagne crests near, cool lavender far.
  vec3 near=mix(vec3(1.,.66,.36),vec3(1.,.86,.62),crest);
  vec3 farC=mix(vec3(.42,.42,.86),vec3(.66,.66,1.),crest);
  vColor=mix(near,farC,far);
  float spark=step(.97,aSeed.z)*(.5+.5*sin(uTime*3.+aSeed.w*60.));
  // Quiet: the desert is a 30% whisper. Peak: pulled down 25% so the lower
  // third stays black under the swarm and halo.
  float gate=mix(.3,1.,smoothstep(.1,.5,uOpen))*(1.-.15*uGold)*mix(1.,1.15,step(uLagoon,5.));
  // Gold dust settles on the crests with every real clear.
  float gild=uHit*crest*(1.-uReduced);
  vColor=mix(vColor,vec3(1.,.78,.4),gild*.6);
  vAlpha=gate*mix(.35,1.,keep)*tw*(crest*.8+(1.-crest)*.12*lit+spark*.8)*(1.-far*.6)*(.4+uOpen*.35+uGold*.3)*(1.+wave*1.6+uBass*.35*crest+gild*1.8)*(1.-uRelease*.35)/sqrt(sz);
  vAlpha*=mix(1.,(1.-dAge)*smoothstep(0.,.1,dAge)*1.4,drift);
  vAlpha*=(1.+(.9*uKick+.6*uDown)*crest*(1.-uQuiet))*lightK();
  gl_PointSize=max(1.,(1.+crest*1.2+spark*1.6)*sz*uPx*(1.25-far*.4)*.75);
  vSharp=1.;
}`,_e=`
precision highp float;
attribute vec4 aSeed;   // x edge brightness, y rnd, z leaflet fraction (frond) / lateral -1..1 (trunk), w u along frond
attribute vec4 aPos;    // xy offset from crown (iso), z depth, w 0 trunk / 1 frond
attribute vec2 aCrown;  // crown, screen space (landscape anchor)
attribute vec4 aCrownP; // portrait anchor: crown x, crown height above the lagoon, frond scale, trunk scale
${K}
uniform vec3 uMoon;
uniform float uMirror;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
void main(){
  // Push 2 r6: portrait gameplay shows ONE palm (aCrownP.w > 1.35): its crown
  // in the HUD band under MOVES, its trunk descending the right margin behind
  // the braid. Landscape and the card keep the four classic palms.
  float hudPalm=step(1.35,aCrownP.w);
  float pgame=uPortrait*step(0.,uBoard.x);
  if(abs(hudPalm-pgame)>.5||(uMirror>.5&&hudPalm>.5)){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;return;}
  float asp=uFrame.x/uFrame.y;
  float frond=aPos.w,u=aSeed.w;
  // Portrait margins are narrow: each palm is re-anchored into a side margin
  // with its own frond and trunk scale, its foot standing on the lagoon line.
  float lag=uLagoon<5.?uLagoon:-.75;
  // Portrait near pair (aCrownP.w < 0): huge defocused fronds right at the
  // lens, bleeding in from the screen edges (no trunk, no reflection): the
  // camera stands among the palms instead of seeing half-palms cut by the edge.
  float nearB=uPortrait*step(aCrownP.w,-.5);
  vec2 crown=mix(aCrown,vec2(vs(vec2(aCrownP.x,0.)).x,lag+aCrownP.y),uPortrait);
  float k=mix(mix(.85,1.,smoothstep(.55,1.3,asp)),aCrownP.z,uPortrait);
  // Trunk x follows the crown scale (a slender trunk under a full crown).
  vec2 off=aPos.xy*vec2(mix(mix(k,aCrownP.z*1.5,uPortrait),k,frond),mix(mix(1.,aCrownP.w,uPortrait),mix(1.,k,mix(1.,.75,uPortrait)),frond));
  float t=uReduced>.5?0.:uTime;
  // Wind bends a frond progressively along its length.
  float wind=(sin(t*.45+aPos.z*.3+crown.x*3.)*.018+sin(t*.23+1.3)*.01)*(1.+uBass*.6)*mix(1.,k,uPortrait);
  off.x+=wind*u*u*frond;off.y+=wind*u*u*frond*.35-(uKick*.026+uDown*.022+uScat*.02)*u*u*frond*(1.-uReduced);
  // Organic breath: a couple of px, more toward the tips.
  off+=wob(off*9.+crown*5.,t*.6)*.003*(.3+u*frond);
  // A rare mote leaves a frond tip and drifts down-wind (3%, never a spray).
  float shed=step(.97,aSeed.y)*step(.8,u)*frond*(1.-uReduced)*(1.-uMirror);
  float sAge=fract(aSeed.y*37.1+t*(.05+.04*fract(aSeed.y*91.)));
  off+=shed*vec2((.04+.03*sin(aSeed.y*40.))*sAge*sign(wind+1e-4),-.06*sAge*sAge-.015*sAge);
  vec2 s=crown+off/vec2(asp,1.);
  // Near fronds drift a little more (closer to the lens).
  s+=nearB*vec2(sin(t*.21+aSeed.x*2.)*.006,sin(t*.17+1.)*.008)*u;
  // Lagoon reflection: mirrored about the waterline, broken by slow ripples.
  float depthBelow=0.;
  if(uMirror>.5){
    depthBelow=s.y-lag;
    s.y=lag-depthBelow*.85;
    s.x+=sin(s.y*90.+t*1.3+aSeed.y*2.)*.006*min(1.,depthBelow*6.);
  }
  vec3 p=place(s,aPos.z);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  float edge=aSeed.x;
  // Fronds: a deep jade body, a paler sage rim, and a champagne midrib;
  // never emerald. The moon side of the crown carries a warm rim light.
  vec3 deep=vec3(.14,.24,.22),sage=vec3(.66,.8,.7),rib=vec3(1.,.9,.74),amber=vec3(1.,.64,.34);
  vec3 c=mix(deep,sage,smoothstep(.2,.65,edge));
  c=mix(c,rib,smoothstep(.6,.7,edge)*step(aSeed.z,.001)*.6);
  float side=sign(uMoon.x-crown.x+1e-3);
  float rimF=clamp(off.x*side*6.,0.,1.)*frond*smoothstep(-.08,.04,off.y);
  float rimT=pow(clamp(aSeed.z*side,0.,1.),2.)*(1.-frond);
  float rim=rimF+rimT;
  c=mix(c,vec3(1.,.94,.82),rimF*.5);
  // Trunk: warm bark lit across its width, a champagne rim on the moon
  // side falling to a deep umber shadow side.
  float lat=aSeed.z,uT=aSeed.w/.15;
  float across=clamp(lat*side*.5+.5,0.,1.);
  vec3 bark=mix(vec3(.32,.17,.09),amber*.9,smoothstep(.15,.85,across));
  bark=mix(bark,vec3(1.,.9,.74),smoothstep(.78,1.,across)*.6);
  c=mix(bark*mix(.7,1.,edge),c,frond);
  // A slow glint rides each frond outwards once every two bars.
  float travel=uReduced>.5?0.:exp(-pow(fract(u-uBeat*.125)-.5,2.)*120.)*frond;
  // the HUD palm is lit by the oasis: champagne fronds over a jade body
  c=mix(c,mix(vec3(1.,.86,.62),vec3(.7,.86,.74),smoothstep(.5,.9,u)*.4),hudPalm*frond*.55);
  vColor=c;
  // Quiet has no palms: they grow in with the rise, crown outwards.
  float on=smoothstep(u*.5,u*.5+.25,.25+uOpen*.75+uGold+uRelease)*max(smoothstep(.2,.45,uOpen),uRelease*.7);
  // The crown convergence is thinned so it never clips to white; leaflet
  // strokes are fainter than the rims.
  float thin=mix(1.,smoothstep(.0,.12,u),frond);
  float leaf=mix(1.,1.-aSeed.z*.6,frond);
  // Depth of field at the bloom: the palms step back, softer and dimmer.
  float dof=uGold*(1.-uReduced);
  // The trunk thins toward its foot and fades into the lagoon.
  float baseFade=mix(1.-.8*smoothstep(.45,1.,uT),1.,frond);
  float trunkA=mix(1.5*(.55+.75*smoothstep(.1,1.,across)),1.,frond)*baseFade*mix(1.,(1.-sAge)*smoothstep(0.,.08,sAge)*1.4,shed);
  vAlpha=on*thin*leaf*trunkA*(.06+edge*.3+travel*.1+rim*.14)*(1.-dof*.12)*(1.-uRelease*.45)*(.8+uEnergy*.25)*mix(1.,mix(1.,1.,frond),uPortrait)*1.25;
  vAlpha*=1.+hudPalm*mix(-.5,.7,frond); // its trunk is a dim column behind the braid, never a hairline
  // (music sync) the fronds catch the kick from the crown out to the tips
  vAlpha*=(1.+(1.6*uKick+.9*uDown)*frond*smoothstep(.35,1.,u)*(1.-uQuiet))*lightK();
  // Reflection: only what stands above the water, dim, fading with depth.
  if(uMirror>.5)vAlpha*=step(0.,depthBelow)*.28*exp(-depthBelow*5.)*(1.-uGold*.3)*step(uLagoon,5.)*(1.-nearB);
  // Organic dust, not a mesh: every grain has its own size (+-30%).
  float pv=.7+.6*fract(aSeed.y*53.1);
  gl_PointSize=max(1.,(1.+edge*1.+travel*.4)*uPx*(1.+dof*.7)*mix(1.15,1.,frond)*(1.+uMirror*.6)*pv);
  vSharp=(1.-dof*.5)*(1.-uMirror*.6);
  if(nearB>.5){
    // Defocus: a seeded third survives as wide soft discs (same light,
    // spread), the trunk is gone, and the HUD band stays clear.
    // vSharp<0 asks the sharp pass for a flat lens disc with a soft rim.
    if(fract(aSeed.y*7.7)>.06||frond<.5){gl_Position=vec4(2.,2.,2.,1.);vAlpha=0.;gl_PointSize=0.;return;}
    gl_PointSize*=8.;vSharp=-1.;
    vAlpha*=.55*(1.-smoothstep(uExcl-.14,uExcl-.02,s.y));
    // Pale champagne-sage lamp light (a saturated jade blur read as moss).
    vColor=mix(vColor,vec3(1.,.9,.74),.5);
  }
}`,ve=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos;
${K}
uniform vec3 uMoon; // screen xy, radius in screen-y units
varying vec3 vColor;varying float vAlpha;varying float vSharp;
void main(){
  float d=70.;
  // push 2 polish 2: the limb frays (a few grains drift past it), so the moon has no hard edge
  float fray=1.+.5*pow(fract(aSeed.x*7.31+aSeed.w*3.1),5.);
  vec2 s=uMoon.xy+aPos.xy*fray*uMoon.z*vec2(uFrame.y/uFrame.x,1.);
  s.y+=uRelease*-.06;
  // push 3 iter 3: at the peak the pearl moon SPLITS: its face parts into three shards
  // that drift apart (and slowly turn) on the bloom, then close again on the release
  float split=smoothstep(.45,.95,uGold)*(1.-uRelease)*step(aSeed.z,.82);
  if(split>0.){
    float sa=atan(aPos.y,aPos.x),sec=floor((sa+3.14159)/2.0944);
    float ca=(sec+.5)*2.0944-3.14159+(uReduced>.5?0.:uTime*.02);
    s+=vec2(cos(ca),sin(ca))*split*uMoon.z*.42*vec2(uFrame.y/uFrame.x,1.);
  }
  // each shard's broken edges catch the light (a faceted rim, brightest where it split)
  float sa2=atan(aPos.y,aPos.x)+3.14159,sedge=1.-smoothstep(0.,.22,min(mod(sa2,2.0944),2.0944-mod(sa2,2.0944))*length(aPos.xy));
  float shardK=1.+split*(.9+1.6*sedge);
  vec3 p=place(s,d);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  // The disc is the moonglow pass; these points make it matter: a sparse
  // ring of glitter orbiting just outside the limb (each grain on its own
  // orbit and clock) and faint specks on the face.
  float r=length(aPos.xy),mu=sqrt(max(0.,1.-r*r));
  float t=uReduced>.5?0.:uTime;
  float orbit=step(.82,aSeed.z);
  float tw=.55+.45*sin(t*(.8+aSeed.w*2.4)+aSeed.y*40.);
  // push 2 polish 2: white-hot at the heart, nacre rose then champagne toward the limb
  vColor=mix(mix(vec3(1.,.98,.95),vec3(1.,.76,.82),smoothstep(.35,.95,r)),vec3(1.,.86,.66),aSeed.y*.45);
  float gate=(.35+.65*smoothstep(.1,.45,uOpen)+uRelease*.35)*(1.-uRelease*.35);
  // Push 2 (polish): the moon IS its points (a pearl moon of light, never a lens-
  // flare sun): every non-orbit grain lights the face, brightest toward the limb
  // (a dense bright edge, a sparse interior), the maria thinning it.
  float face=1.-orbit;
  float limbK=.45+1.1*(1.-smoothstep(0.,.85,r));  // a glowing heart, never a bright ring
  vAlpha=(orbit*tw*tw*(.35+.55*aSeed.w)+face*(.55+.45*tw)*.8*limbK*(1.-.55*aPos.z)*shardK)*gate;
  if(orbit>.5){
    float ang=aSeed.x*TAU+t*(.03+.05*aSeed.w)*(aSeed.y<.5?1.:-1.);
    // a diffuse glitter aura (no ring): radii spread from the limb out to ~2.4R
    float rr=.9+pow(aSeed.y,1.6)*1.5;
    vec2 o=vec2(cos(ang),sin(ang)*.92)*rr*uMoon.z*vec2(uFrame.y/uFrame.x,1.);
    vec3 q=place(uMoon.xy+o+vec2(0.,uRelease*-.06),d);
    gl_Position=projectionMatrix*(modelViewMatrix*vec4(q,1.));
    vAlpha*=exp(-(rr-.9)*1.6)*.75;
    vColor=mix(vec3(1.,.8,.84),vec3(1.,.87,.68),aSeed.w);
    gl_PointSize=max(1.,(1.+aSeed.w*1.6)*min(uPx,1.6));
    vSharp=1.;
    return;
  }
  gl_PointSize=max(1.,min(uPx,1.3)*(1.+.8*step(.9,aSeed.w)));
  vSharp=1.;
}`,ye=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos; // x across (-1..1), kind (0 line, 1 glitter), rnd
${K}
uniform vec2 uMoonScr;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
void main(){
  float t=uReduced>.5?0.:uTime;
  float on=step(uLagoon,5.);
  vec2 s;float a;
  if(aPos.y<.5){
    // Waterline: never a dashed rule. Grains sit at random x (no lattice),
    // spread vertically on a ~8px Gaussian, and gather in irregular,
    // slowly drifting clusters (two incommensurate noise octaves); it is a
    // whisper everywhere but under the moon, and dimmer still under the
    // HUD buttons.
    float x=aPos.x;
    float g=(aSeed.x+aSeed.y+aSeed.z-1.5)*1.15;
    s=vec2(x,uLagoon+g*.0085);
    float n1=sin(x*7.3+t*.11+sin(x*2.9-t*.07)*2.3),n2=sin(x*17.9-t*.19+aSeed.z*.8);
    float clus=smoothstep(.35,1.,.6*n1+.4*n2);
    float nearMoon=exp(-pow((x-uMoonScr.x)*3.2,2.));
    a=(.03+.14*clus)*exp(-g*g*.9)*(.6+.4*sin(t*(1.+aSeed.y*2.)+aSeed.z*30.))+nearMoon*.22*exp(-g*g);
    a*=.55;
    vColor=mix(vec3(1.,.9,.74),vec3(1.,.97,.93),nearMoon);
  }else{
    // Moon glitter: horizontal glints in a column that widens with depth.
    float dy=pow(aSeed.x,1.4)*.17;
    float x=uMoonScr.x+(aSeed.y-.5)*(.05+dy*1.2)+sin(dy*140.+t*1.6)*.006;
    s=vec2(x,uLagoon-.008-dy);
    float tw=uReduced>.5?.7:pow(.5+.5*sin(t*(2.+aSeed.z*5.)+aSeed.z*60.),3.);
    a=tw*.95*(1.-smoothstep(.02,.17,dy))*exp(-pow((aSeed.y-.5)*2.6,2.));
    vColor=vec3(1.,.95,.88);
  }
  gl_Position=vec4(vs(s*vec2(1.,1.)).x,s.y,0.,1.);
  vAlpha=on*a*(.35+.65*smoothstep(.15,.5,uOpen)+uRelease*.3)*(1.-uGold*.2);
  gl_PointSize=max(1.,(aPos.y<.5?1.:1.2+aSeed.z)*min(uPx,1.4));
  vSharp=1.;
}`,be=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos; // u, v (signed, gaussian body), ribbon id
${K}
uniform vec3 uMoon;uniform float uRibGain;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
vec3 center(float u,float id,float t){
  float ph=id*2.17;
  float y=.38*sin(u*3.1+t*.21+ph)+.16*sin(u*7.3-t*.33+ph*1.7)+(id-1.)*.3;
  float d=24.-14.*sin(u*3.14159)+id*5.+3.*sin(u*5.+t*.1+ph);
  return vec3(mix(-1.5,1.5,u),y,d);
}
void main(){
  float id=aPos.z;float t=uReduced>.5?0.:uTime;
  float speed=.012+.008*uEnergy+.004*id;
  float u=fract(aPos.x+t*speed);
  vec3 c=center(u,id,t);vec3 c2=center(u+.01,id,t);
  vec2 tan2=normalize(c2.xy-c.xy);vec2 nrm=vec2(-tan2.y,tan2.x);
  // Width is never uniform: it swells and pinches along the stream.
  float taper=pow(sin(u*3.14159),.9);
  float swell=.55+.45*sin(u*11.+t*.23+id*2.)*sin(u*4.3-t*.11+id);
  float width=(.06+.07*uGold+.02*id)*taper*swell*(1.+uBass*.3)*(1.+.5*accM());
  float twist=u*9.+t*.4+id*1.3;
  float v=aPos.y;
  float fray=step(.84,aSeed.x);           // 16%: the frayed fringe
  float edge=smoothstep(.7,1.,abs(v))*(1.-fray);
  vec2 s=c.xy+nrm*v*width*cos(twist);
  // Curl advection: displacement grows with distance from the centre line,
  // so the core stays coherent and the edges fray into smoke.
  float age=fract(aSeed.y+t*.07);
  vec2 cq=s*3.1+id*5.3;
  s+=curl(cq,t*.05)*(.004+.012*abs(v)+fray*(.02+.08*age))*(.6+.4*taper);
  s+=fray*nrm*sign(v+1e-3)*age*.06;
  float d=c.z+v*width*sin(twist)*14.;
  vec3 p=place(s,d);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  // Jewel silk, desaturated toward pearl so it never reads as a candy tube.
  // push 3 iter 3: the Dubai families (pearl-gold, palm-jade, moon-violet), never candy rose
  vec3 rose=vec3(1.,.74,.46),jade=vec3(.3,.92,.7),lapis=vec3(.68,.6,1.),pearl=vec3(1.,.94,.86);
  vec3 base=id<.5?rose:id<1.5?jade:lapis;
  vec3 irid=.55+.45*cos(TAU*(vec3(0.,.33,.67)+u*1.3+id*.2+t*.02));
  float hot=step(.95,aSeed.w);            // 5% white-hot specks
  float facing=.5+.5*cos(twist);
  vec3 col=mix(base*mix(vec3(1.),irid,.25),pearl,edge*facing*.5);
  vColor=mix(col,vec3(1.,.98,.94),hot*.85);
  float visible=(smoothstep(id*.28,id*.28+.25,uReveal+uOpen*.4)+uGold*.8)*smoothstep(.2,.45,uOpen);
  visible*=(1.-uRelease*.85);
  visible*=1.-.3*uGold*smoothstep(-.25,-.65,s.y);
  float sz=.8+2.2*pow(fract(aSeed.w*17.9),4.);
  float bok=step(.993,aSeed.z)*(1.-fray);
  float tw=uReduced>.5?1.:.7+.3*sin(t*(1.2+aSeed.z*3.)+aSeed.y*70.);
  float flow=.7+.3*sin(u*40.-t*2.)*sin(u*9.+t*.5);
  float hit=(1.+accL()*.4+uHit*.2)*lightK();
  float ends=smoothstep(0.,.12,u)*smoothstep(1.,.88,u);
  float a=(.26+.7*edge*facing)*(1.-fray*age)*mix(.45,1.,1.-abs(v)*.4)+hot*.6;
  vAlpha=clamp(visible,0.,1.4)*a*flow*hit*ends*tw/sqrt(sz);
  float behind=behindWell(gl_Position);
  vAlpha*=mix(1.,.16,bok)*mix(1.,.25,behind);
  // Portrait margins are narrow: the silk thins to a whisper there, and it
  // never crosses the pearl moon (a streak through a disc reads as a comet).
  vAlpha*=mix(1.,.4,uPortrait);
  vec2 md=(s-uMoon.xy)*vec2(uFrame.x/uFrame.y,1.)/max(uMoon.z,.01);
  vAlpha*=smoothstep(1.4,3.5,length(md))*uRibGain;
  gl_PointSize=max(1.,mix(sz*(1.+edge*.5)*uPx*(18./d),(18.+fract(aSeed.y*9.)*20.)*uViewport.y/1920.,bok)*(1.+behind*2.));
  vSharp=(1.-bok)*(1.-behind);
}`,xe=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aScatter;attribute vec3 aCrescent;attribute vec4 aFalcon;attribute vec4 aFalconP;
${K}
uniform vec3 uFalcon,uCres;uniform vec2 uFalconPose,uFalconDir;uniform float uFalconA,uHeroSky,uFalconSq,uFalconFlip,uFalconSpread;uniform vec4 uComp,uHudTxt;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
vec3 flow(vec3 p,float t){
  return vec3(sin(p.y*2.1+t*.31+aSeed.x*6.)+sin(p.z*.15+t*.17),
              cos(p.x*1.7-t*.27+aSeed.y*6.)+sin(p.x*.9+t*.21),
              sin(p.x*1.3+p.y*1.1+t*.19))*.5;
}
void main(){
  // Portrait peak: the falcon is the hero and is never thinned by the
  // adaptive cull (the free swarm carries the saving).
  bool heroPt=uPortrait>.5&&aSeed.z<.68&&uGold>.05;
  // Push 2 r3: the lite tier's FIRST step thins the hero too (~35% at lod
  // .5, survivors brighter below), so a phone never pays for its full density.
  bool cullMe=heroPt?(uLod>0.&&fract(aSeed.w*23.1+.37)<uLod*.7):lodCull(aSeed.w);
  // r6: the profile hero is compact: 40% of its points keep it fine-grained, not a slab.
  cullMe=cullMe||(heroPt&&uHeroSky>.5&&fract(aSeed.w*31.7+.11)<.3); // push 2 (polish): finer, more grains
  // Reduced motion reads calmer, not just slower: half the free flock.
  cullMe=cullMe||(uReduced>.5&&aSeed.z>=.68&&fract(aSeed.w*5.31)<.5);
  // Push 2 r5: portrait margins belong to the streams (nebula layer); the
  // free flock keeps a sparse fifth as motes, not a second spray.
  cullMe=cullMe||(uPortrait>.5&&uBoard.x>=0.&&aSeed.z>=.68&&fract(aSeed.w*9.13)<.8);
  if(cullMe){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;return;}
  float t=uReduced>.5?0.:uTime;
  // A third of the flock never joins a formation: it is the free swarm that
  // fills the margins at the peak. The rest assemble on their own delays.
  float free=step(.68,aSeed.z);
  float lag=aSeed.z*.45;
  // Portrait: the crescent would sit wholly behind the glass, so the rise
  // assembles the falcon instead (it crosses behind the well, see CPU).
  float wC=smoothstep(lag,lag+.55,uReveal)*(1.-smoothstep(.0,.6,uGold))*(1.-free)*(1.-uPortrait);
  // Push 2 r2: the falcon is the PEAK's hero in every orientation (the rise
  // belongs to the constellations), so the transformation reads.
  float wF=smoothstep(lag,lag+.55,uGold)*(1.-free);
  float wDis=uRelease;
  vec3 sc0=aScatter;
  // Portrait: the free swarm lives in the side margins, not behind the glass.
  if(free>.5&&uPortrait>.5&&uBoard.x>=0.){
    // Most of the free swarm fills the side margins; a quarter drifts behind
    // the glass (seen dimmed through it), so the flock wraps the well.
    float fm=abs(sc0.x)/1.3;
    if(fract(aSeed.w*7.7)>.25)
      sc0.x=sc0.x<0.?mix(uBoard.x*2.-1.02,uView.x-.02,fm):mix(uBoard.z*2.-.98,uView.y+.02,fm);
  }
  vec3 scatter=sc0+flow(sc0,t)*vec3(.12*mix(1.,.35,uPortrait*free),.1,4.)*(1.+uGold*.6);
  // (music sync) the loose flock surges on the beat
  scatter.xy+=flow(sc0*1.7,t*1.3).xy*accM()*.03*free;
  vec3 p=scatter;
  float asp=uFrame.x/uFrame.y;
  // Crescent: centre and scale authored per orientation on the CPU.
  vec3 cres=vec3(aCrescent.xy*uCres.z*(1.+uBass*.04)/vec2(asp,1.)+uCres.xy,aCrescent.z);
  p=mix(p,cres+flow(cres,t)*.012,wC);
  // Falcon: wing points (|x| beyond the body) beat; the whole bird glides.
  // uFalconPose.x raises the wings into a dihedral (portrait: the bird sits
  // behind the well and only its spread primaries show in the margins).
  vec3 f=aFalcon.xyz;
  float wing=mod(aFalcon.w,2.),fEdge=step(1.5,mod(aFalcon.w,4.)),fFr=step(3.5,aFalcon.w);
  // A slow beat with inertia: the tips lag the shoulders and carry a
  // second harmonic, so the wing bends like a living thing.
  float ax=abs(f.x);
  // A soaring glide: shallow strokes around a level wing (deep raised
  // strokes made the silhouette a 'Y').
  float flap=uReduced>.5?.0:sin(t*1.25-ax*1.4)*.42+.1*sin(t*2.5-ax*2.2-.8)-.05;
  f.y*=1.+uFalconPose.y*smoothstep(.5,1.,abs(f.x));
  f.y+=wing*(flap*.2+uFalconPose.x)*pow(abs(f.x),1.35);
  f.z+=wing*abs(f.x)*4.;
  // Heading: the bird is authored head-up (+y); turn it along its path.
  // Push 2 r6: the portrait sky hero is the PROFILE falcon (aFalconP, an SDF
  // silhouette, edge-dense): both wings raised in a soaring V, beating slowly
  // about the shoulder once per bar (+-8 deg, tips lagging), never frozen.
  float pPart=mod(aFalconP.w,4.),pWing=step(.5,pPart);
  float fspan=smoothstep(.15,1.,abs(aFalcon.x));
  if(uHeroSky>.5){
    vec3 fp=aFalconP.xyz;
    vec2 sh=pPart>1.5?vec2(.075,.085):vec2(.03,.07); // = FAR_SHOULDER / FALCON_SHOULDER
    vec2 q=fp.xy-sh;float dq=length(q);
    float beat=uReduced>.5?0.:sin(uBeat*1.5708-dq*1.6-(pPart>1.5?.35:0.));
    float ang=pWing*beat*(.14+.05*dq)*(pPart>1.5?.85:1.);
    // (music sync) the wings flick down on every kick, harder on the bar's 1
    ang-=pWing*(uKick*.07+uDown*.06)*(1.-uReduced)*smoothstep(.1,.6,dq);
    fp.xy=mix(fp.xy,sh+mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*q,pWing);
    f=fp;wing=pWing;fEdge=step(3.5,mod(aFalconP.w,8.));fFr=step(7.5,aFalconP.w);
    fspan=pWing*smoothstep(.1,.6,dq);
  }
  f.x*=uFalconFlip;
  f.xy=mat2(uFalconDir.x,uFalconDir.y,-uFalconDir.y,uFalconDir.x)*f.xy;
  // Curl-ish breathing displacement (2-6 px) so the silhouette never reads as geometry.
  f.xy+=wob(f.xy*3.1+aSeed.w*4.,t*.7)*mix(.022,.007,uHeroSky)*(.4+aSeed.x);
  f.xy=f.xy*uFalcon.z/vec2(asp,1./uFalconSq)+uFalcon.xy;
  // Phrase boundary: a third of the bird lets go, scatters as motes and
  // reassembles over two bars.
  float ph=fract(uBeat/32.);
  float burst=(1.-smoothstep(0.,.25,ph))*smoothstep(0.,.01,ph)*step(aSeed.w,.33)*(1.-uReduced);
  f.xy+=flow(f,t).xy*burst*.16*(1.-uHeroSky)+vec2(0.,burst*.05*(1.-uHeroSky));
  // r4 sky hero: it changes sides on the phrase boundary as light, scattering
  // into rising dust and gathering again (uFalconSpread 1 = fully dispersed).
  float spr=uFalconSpread*(.6+.8*fract(aSeed.w*7.3));
  // Push 2 r5: it disperses sideways and DOWN, behind the frame top, never up
  // into the timer digits (rising dust read as gold hash behind "1:18").
  f.xy+=(flow(f,t*.6).xy*vec2(.2,.07)+vec2(0.,-.06))*spr;
  p=mix(p,f+flow(f,t)*mix(.008,.0025,uHeroSky),wF);
  // Release: the forms loosen into gold dust that rises and thins.
  // r5: the portrait sky hero never rises into the HUD type: its dust
  // sinks and spreads behind the frame top instead.
  float skyH=uHeroSky*(1.-free);
  p.y+=wDis*fract(aSeed.w+t*.03)*mix(.9,-.3,skyH);
  p.x+=wDis*skyH*(fract(aSeed.w*5.7)-.5)*.5;
  p.xy+=wDis*flow(p,t).xy*.15;
  vec3 wp=place(p.xy,p.z);
  vec4 mv=modelViewMatrix*vec4(wp,1.);gl_Position=projectionMatrix*mv;
  float edge=mix(aSeed.x,fEdge,wF);
  // The free flock is one hue per side (pearl-rose left, aqua right) with
  // a quarter of champagne specks: a coherent flock, never confetti.
  vec3 dust=mix(sc0.x<0.?vec3(.72,.62,1.):vec3(.4,.86,.92),vec3(1.,.86,.64),step(.75,aSeed.y)); // push 3 iter 3: moon-violet left (no candy rose)
  vec3 cresC=mix(vec3(.45,.35,1.),vec3(.85,.92,1.),edge);
  // Warm gold at the core, pearl-rose toward the wingtips, edges hotter.
  float span=fspan;
  vec3 falC=mix(vec3(1.,.62,.22),vec3(1.,.84,.66),span); // push 3 iter 3: champagne wingtips
  falC=mix(falC,vec3(1.,.93,.82),edge*.55);
  // r4: the sky hero is ONE bird in one champagne-amber family (rose
  // wingtips read as separate streaks beside the companion).
  falC=mix(falC,mix(mix(vec3(1.,.66,.32),vec3(1.,.8,.55),span),vec3(1.,.93,.8),edge*.55),uHeroSky);
  vec3 c=mix(dust,cresC,wC);c=mix(c,falC,wF);
  c=mix(c,vec3(1.,.74,.36),wDis*.85);
  vColor=c;
  float formed=max(wC,wF);
  float tw=1.-clamp(uPx*.85*18./max(p.z,4.)-1.,0.,1.)*(.4-.4*sin(t*(1.+aSeed.y*3.)+aSeed.w*50.));
  // r4: gentler swells on the free flock (dense margins: a 25% swell read as a margin strobe).
  // r5: the portrait sky hero is a big bright mass in the HUD band: a 15%
  // beat swell on it read as a 5/255 band strobe. It breathes, never pulses.
  // (music sync) the formed shapes glint on the beat, the loose flock flares with it
  float hit=1.+accL()*(mix(.3,.14,uHeroSky)*formed+.45*free)+uHit*mix(mix(.2,.04,uHeroSky),.06,free);
  // White-hot specks: ~7% of every swarm burns near-white (small, sharp).
  float hotS=step(.93,fract(aSeed.w*41.3));
  c=mix(c,vec3(1.,.97,.92),hotS*.75);vColor=c;
  // Section gate: nothing loose in the quiet opening, a thin drift in the
  // rise, the full free swarm at the peak.
  float loose=smoothstep(.3,.75,uOpen)*.6+uGold*.9+wDis*1.1;
  // The rise BUILDS: free points join by rank on a phrase-locked ramp (one
  // more slice every bar, eased), instead of the whole flock fading up.
  float bars=floor(uBeat/4.)+smoothstep(.0,1.,fract(uBeat/4.));
  float ramp=clamp(uOpen*1.25+fract(bars/8.)*.35*(1.-uGold)-.2+uGold,0.,1.);
  ramp=uReduced>.5?clamp(uOpen+uGold,0.,1.):ramp;
  loose*=mix(1.,smoothstep(aSeed.y-.08,aSeed.y,ramp),free*(1.-wDis));
  // Silhouettes come from density, not blur: many dim fine points.
  float a=mix(.16*loose*(1.+free*(1.+uGold*2.2)),mix(.5,.4+edge*.7,max(edge,1.-wF)),formed)*(1.+hotS*.8);
  float brS=beatBreath()*max(uOpen,uGold);
  vAlpha=(a*tw*hit*(1.+.05*brS)+uPulse*.04*loose)*mix(.4+uOpen*.6,1.,wDis)*(1.+wDis*1.6);
  // A small falcon packs the same points into fewer pixels: thin them so
  // the silhouette stays structured instead of saturating.
  float small=clamp(uFalcon.z/.45,0.,1.);
  vAlpha*=mix(1.,max(.1,pow(small,mix(1.6,.75,uPortrait))),wF);
  vAlpha*=mix(1.,.45,wF*(1.-small)*hotS);
  // The body and tail column is dense; held back so the wings lead the
  // silhouette (a bright spine with raised wings reads as a 'Y').
  vAlpha*=mix(1.,mix(.55,.85,uHeroSky),wF*(1.-wing)*(1.-free));
  // ...but the head and hooked beak burn: the head gives the bird its direction.
  vAlpha*=1.+(1.-uHeroSky)*0.*wF; // r6: the profile head has its own edge band (no bright ball)
  // The HUD / companion band is sacred: nothing forms or drifts there.
  // Portrait: the band under the HUD rule is open sky for the crossing
  // falcon's head and raised wings. Landscape: only the HUD's own columns.
  // Portrait: the climbing falcon leaves through the HUD sky; it fades
  // over a wide band there instead of being cut by a line.
  float ex=uExcl+.09*uPortrait+.05*wF*uPortrait*(1.-free),exW=uPortrait>.5?mix(.04,.16,wF):.08;
  float hudCol=uPortrait>.5||uBoard.x<0.?1.:1.-smoothstep(.06,.18,abs(p.x-(uBoard.x+uBoard.z)+1.)-(uBoard.z-uBoard.x));
  // Push 2 r4: the portrait hero glides WHOLE through the HUD sky (uHeroSky),
  // so the band rule does not apply to it; instead it passes BEHIND the
  // companion: an elliptical occluder (with a dark gap) around the fennec.
  float heroSky=uHeroSky*wF*(1.-free);
  vAlpha*=1.-smoothstep(ex-exW,ex,p.y)*hudCol*(1.-heroSky);
  vec2 ndc0=gl_Position.xy/gl_Position.w;
  float ce=length((ndc0-uComp.xy)/max(uComp.zw,vec2(1e-3)));
  vAlpha*=mix(1.,mix(.04,1.,smoothstep(1.,1.22,ce)),heroSky);
  // ...and it dims to a whisper behind the HUD type (TARGET / MOVES columns,
  // mirrored: x = |ndc| beyond uHudTxt.x, y between .z and .y).
  // Push 2 r5: a dark gap, not a dim: everything of this layer (hero, its
  // dispersal, the free flock) keeps <=8% within ~18px of the glyph boxes,
  // feathered over uHudTxt.w (x: |ndc| beyond .x, y between .z and .y).
  float fw=max(uHudTxt.w,1e-3);
  float txt=smoothstep(uHudTxt.x-fw*.6,uHudTxt.x,abs(ndc0.x))*smoothstep(uHudTxt.z-fw,uHudTxt.z,ndc0.y)*(1.-smoothstep(uHudTxt.y,uHudTxt.y+fw,ndc0.y));
  vAlpha*=1.-.92*txt;
  // Size spread: 1px pinpricks to 40-60px soft bokeh (the rare big ones are
  // free swarm only, Gaussian and faint).
  float bok=step(.994,aSeed.z)*free*(1.-wDis);
  gl_PointSize=max(1.,(.85+edge*1.1*formed*(1.+uPortrait*wF*.4)+free*uGold*.4+wDis*.5+step(.99,aSeed.y)*2.*(1.-wDis*.6)-hotS*.2)*uPx*(18./max(p.z,4.)));
  gl_PointSize=mix(gl_PointSize,(26.+fract(aSeed.w*13.)*20.)*uViewport.y/1920.,bok)*(1.+.04*brS);
  vColor=mix(vColor,vec3(1.,.84,.62),bok);
  // Behind the glass everything is occluded: the shader mask leaves ~4%
  // and the points defocus (3x wider, same energy) so the well stays sacred.
  float behind=behindWell(gl_Position);
  vAlpha*=1.+wF*(.8-.75*fEdge)*step(uBoard.x,-.5); // no board (card): the falcon is the hero, edges unblown
  // Portrait: the crossing falcon shows through the glass as a faint trace
  // (~3-5% after the glass), so the shape reads as passing BEHIND the well.
  // Push 2 r2: the formed falcon keeps its light behind the glass; the
  // well's deep transmission (uWellDeep, ~8% at the peak) decides what shows,
  // so the hero reads as one shape crossing BEHIND the board.
  // Push 2 r4: in portrait the hero never shows through the glass (loose
  // grains behind smoked glass read as dirt on the well, not as depth).
  vAlpha*=mix(1.,.16,bok)*mix(1.,mix(.05,mix(.85,0.,uPortrait),wF),behind);
  // The portrait hero is a big bird: its grains are larger and brighter so
  // the silhouette holds at 1px-per-grain phone density, and behind the glass
  // it defocuses only a little (a 2.5x disc spread its light to nothing).
  float hero=wF*uPortrait*(1.-free);
  gl_PointSize*=(1.+behind*mix(1.5,.35,hero))*mix(1.,.8,wF*(1.-small))*(1.+hero*mix(.7,.05,uHeroSky));
  // Its leading edges are dense lines: held back so the feathers below them
  // carry the shape (hot edges read as brush strokes in a 190px margin).
  // r4 (r3 model): the trailing-edge fringe carries the feathers; the dense
  // leading edges are held back.
  // r6 profile hero: bright EDGE, sparse interior (Metamorphosis creatures).
  vAlpha*=(1.-hero*.2)*mix(1.,.4,hero*(1.-fEdge))*(1.+hero*fFr*.5)*mix(1.,.6,hero*step(1.5,pPart));
  vAlpha*=1.+uLod*mix(.6,.55,hero);
  vec3 rpS=ripple(gl_Position.xy/gl_Position.w);gl_Position.xy+=rpS.xy*.05*gl_Position.w;
  vAlpha*=(1.+rpS.z*1.4*(1.-uQuiet))*lightK();
  // The HUD band is shaded for the type (grade x.55, band lift x.5): the
  // sky hero carries its own light through it.
  vAlpha*=1.+heroSky*1.1*smoothstep(uExcl-.06,uExcl+.02,ndc0.y);
  // The portrait hero arrives and leaves as light, not as a moving edge.
  vAlpha*=mix(1.,uFalconA,hero);
  // push 2 (polish): finer grains (a crisper edge, no clumps): smaller and a little dimmer
  gl_PointSize*=mix(1.,.72,hero*uHeroSky);vAlpha*=mix(1.,.8,hero*uHeroSky);
#ifdef GLOW_PASS
  // The hero's soft bloom copy smeared the margin wings into comet haze.
  vAlpha*=mix(1.,mix(.4,.15,uHeroSky),hero);
#endif
  vSharp=(1.-bok)*(1.-behind);
}`,Se=`
precision highp float;
attribute vec4 aSeed;attribute vec4 aPos;attribute float aSwarm; // aPos: offset xy (unit radius), depth, rank
${K}
uniform vec4 uNeb[4]; // centre xy (screen), radius (screen-y units), rotation
uniform vec3 uNebHue; // push 2: the section's dominant hue family (portrait vortex)
uniform vec4 uVort[2];uniform float uNebGain;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
float nh(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+vec2(1,1)),f.x),f.y);}
float nfbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*nn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v*1.10714;}
// Portrait (push 2 r5): the matter lives in SIX coherent streams, three per
// side margin, instead of a folded vortex (that read as firework spray and
// nebula hash). Each stream is a silk ribbon of grains that rises out of the
// lagoon band from beneath the well's foot, braids up its margin with the
// other two (they cross, never tangle), and curls out toward the screen
// edge under the HUD rule. Grains flow along it (upward), so the margins have
// one direction; one hue family per phase (uNebHue), lanes vary in value only.
// The rim is never touched: the body keeps >= 30px clear of the frame,
// feathered from 6px. Rise fills lane 0 first, the peak all three.
vec2 mpath(float u,float k,float sid,float t,float edge,float rim,vec2 wb0,vec2 wb1,float px){
  float yb=wb0.y-28.*px,yt=wb1.y+46.*px;
  float y=mix(yb,yt,u);
  float rs=step(2.5,sid); // r6: the right margin's streams curve on their own phase and scale
  float lf=.3+.2*k+mix(.17,.23,rs)*sin(u*6.2832*(.7+.18*k)*mix(1.,.58,rs)+k*2.1+sid*1.3+rs*2.4-t*.06*(1.+k*.2));
  // Under the well's foot the stream emerges from beneath the frame...
  lf=mix(lf,.5+(lf-.5)*.62,rs); // the right braid is a tighter pair
  lf=mix(lf,1.3,pow(1.-smoothstep(0.,.17,u),2.));
  // ...and at the top it bends out toward the screen edge and leaves.
  float tp=smoothstep(.8,1.,u);
  lf=mix(lf,-.15,tp*tp);
  y-=tp*tp*18.*px;
  return vec2(edge+(rim-edge)*lf,y);
}
void vortexPoint(){
  float sid=floor(fract(aSeed.x*7.31+aSwarm*.371)*6.),k=mod(sid,3.);
  // Push 2 r6: three depth layers. FAR: 1px specks that drift at .3x and
  // TRANSFORM with the song (quiet: scattered gold pinpricks; rise: they
  // gather into the threads; peak: a third break off into a curl swarm over
  // the lagoon band; release: they settle into a dune contour under the
  // well). MID: the braid. NEAR: a few defocused soft discs at 2x drift.
  float dl=fract(aSeed.x*53.13+.29);
  float farL=step(dl,.2),nearL=step(.972,dl)*(1.-uReduced)*(1.-step(.2,uNebGain-1.)); // low tier: no near discs (overdraw)
  // Cheap rejections first: fill by lane (lane 0 is the rise), adaptive cull.
  float amount=max(clamp(uOpen*.35+uReveal*.4+uGold*.86,0.,1.)*(1.-uRelease*.8),uRelease*.72);
  float rank=k*.2+aPos.w*.58;
  float qv=fract(aSeed.w*71.3+.5);
  // far specks: ~12% show as pinpricks in the quiet, all once the threads braid
  float farVis=farL*step(qv,mix(.12,1.,smoothstep(.1,.5,amount))+uRelease);
  if((farL<.5&&rank>=amount)||(farL>.5&&farVis<.5)||lodCull(aSeed.w)||(uReduced>.5&&fract(aSeed.w*3.31)<.5)){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;return;}
  float t=uReduced>.5?0.:uTime;
  vec2 wb0=uBoard.xy*2.-1.,wb1=uBoard.zw*2.-1.;
  float side=sid<2.5?-1.:1.,s01=step(0.,side);
  float edge=side<0.?uView.x:uView.y,rim=side<0.?wb0.x:wb1.x;
  float px=2./uViewport.y,pxx=2./uViewport.x;
  // Flow: grains travel up the stream (30-55 s per pass), lanes at their own
  // pace; the right side runs slower (the two margins are never mirrored).
  float u=fract(aSeed.z*3.71+aSeed.w*1.37+t*(.019+.006*k)*(1.+.2*uGold)*mix(1.,.78,s01));
  vec2 c=mpath(u,k,sid,t,edge,rim,wb0,wb1,px),c2=mpath(u+.004,k,sid,t,edge,rim,wb0,wb1,px);
  vec2 tg=normalize((c2-c)*vec2(uViewport.x,uViewport.y)+1e-5),nr=vec2(-tg.y,tg.x);
  // Cross-section: a Gaussian body plus a denser selvedge on both edges.
  float sel=step(.72,aSeed.y)*(1.-farL);
  float g=(fract(aSeed.w*13.1)+fract(aSeed.w*29.7)+fract(aSeed.z*17.3)-1.5)*.95;
  float v=mix(g,sign(fract(aSeed.z*5.3)-.5)*(.86+.14*fract(aSeed.w*3.9)),sel);
  float M=abs(rim-edge)*uViewport.x*.5; // margin width, px
  float taper=smoothstep(0.,.12,u)*smoothstep(1.,.84,u);
  // Asymmetric margins: the left braid is broad lapis, the right a narrower,
  // warmer pair on its own phase (twin curtains read as a stage).
  float wpx=M*(.1+.045*sin(u*7.+k*1.7+t*.11)*sin(u*3.1-t*.07+sid))*(.25+.75*taper)*(1.+.25*uGold)*mix(1.22,.74,s01);
  // (music sync) the braid swells on the beat; at a phrase boundary it bursts into dust and re-gathers
  wpx*=(1.+.45*accM())*mix(1.,mix(2.8,1.,uForm),1.-uReduced);
  float twist=u*mix(7.5,5.2,s01)+t*.22+k*1.9+sid*.7,facing=.5+.5*cos(twist);
  vec2 spx=c*uViewport*.5+nr*v*wpx*(.35+.65*abs(cos(twist)))*mix(1.,mix(2.4,1.7,nearL),max(farL,nearL));
  // Curl fray: the core stays coherent, the edges smoke off.
  float fray=step(.88,fract(aSeed.w*7.7))*(1.-farL),age=fract(aSeed.y*3.3+t*.06);
  spx+=curl(spx/uViewport.y*3.5+sid*3.1,t*.05)*uViewport.y*(.0005+.0014*abs(v)+fray*(.006+.024*age)+(1.-uForm)*.012*(1.-uReduced));
  spx+=nr*v*wpx*1.6*uScat*(1.-uReduced);
  spx.y+=uRelease*(fract(aSeed.w*3.7+t*.008)-.3)*.11*uViewport.y*(1.-farL);
  if(farL>.5){
    // FAR: scattered pinpricks -> gathered into the threads -> (peak) a curl
    // swarm over the lagoon band -> (release) a dune contour under the well.
    vec2 H=uViewport*.5;
    float h1=fract(aSeed.w*91.7+.3),h2=fract(aSeed.z*77.1+.6);
    vec2 sc=vec2(mix(edge,rim,.1+.8*h1),mix(wb0.y-.04,wb1.y+.02,h2))*H;
    sc+=curl(sc/uViewport.y*2.+sid,t*.03)*uViewport.y*.006;
    float gather=smoothstep(.12,.5,amount)*(1.-smoothstep(.0,.5,uRelease));
    vec2 q=mix(sc,spx,gather);
    float lagTop=uLagoon-.025,lagBot=uView.z+.03;
    float swF=uGold*step(.66,fract(aSeed.y*17.3))*(1.-uRelease);
    vec2 ls=vec2(mix(uView.x,uView.y,h1),mix(lagBot,lagTop,pow(h2,.8)))*H;
    ls+=curl(ls/uViewport.y*2.6+3.1,t*.045)*uViewport.y*.03;
    q=mix(q,ls,smoothstep(.2,.8,swF));
    float dx=mix(uView.x,uView.y,h1);
    float dy=lagTop-.035+.022*sin(dx*4.1+1.3)+.011*sin(dx*11.7+.4)-pow(fract(aSeed.y*5.1),2.)*.03;
    q=mix(q,vec2(dx,dy)*H+vec2(sin(t*.07+h1*9.)*3.,0.),smoothstep(.15,.85,uRelease));
    spx=q;
  }
  // Slow camera sway per depth layer (~1 px/s at 1x): parallax, never a jolt.
  float dm=mix(mix(1.,.3,farL),2.,nearL);
  spx+=vec2(sin(t*.224+s01*1.7),cos(t*.161+.9))*vec2(4.5,3.)*dm*uViewport.y/1920.;
  vec2 ndc=spx/(uViewport*.5);
  vec3 rpV=ripple(ndc);ndc+=rpV.xy*.05;
  gl_Position=vec4(ndc,0.,1.);
  // The rim is sacred: >= 30px clear beside the frame (feathered from 6px).
  float dRim=(ndc.x-rim)*side*uViewport.x*.5;
  float inY=smoothstep(wb0.y-10.*px,wb0.y+20.*px,ndc.y)*(1.-smoothstep(wb1.y-20.*px,wb1.y+10.*px,ndc.y));
  float rimA=mix(1.,smoothstep(mix(6.,20.,nearL),mix(30.,70.,nearL),dRim),inY);
  // Sizes: 1-3 px grain, a few 5-7 px, under 1% soft 14-26 px discs.
  float bk=max(step(.993,fract(aSeed.x*31.7))*(1.-uReduced)*(1.-fray),nearL)*(1.-farL);
  float q=fract(aSeed.z*13.7);
  float sz=mix(1.+1.9*pow(q,3.)+step(.97,q)*2.6,14.+fract(aSeed.w*7.)*12.,bk)*uViewport.y/1920.*2.;
  sz=mix(sz,1.15*uViewport.y/1920.*2.,farL);
  float hot=step(.95,fract(aSeed.w*41.3))*(1.-bk);
  vec3 hueC=mix(uNebHue,vec3(1.,.97,.94),.14)*mix(1.12,.85,k*.5);
  // the right braid carries a pearl-rose weight in the same family
  hueC=mix(hueC,hueC*vec3(1.22,.84,.92),.42*s01*smoothstep(.3,.8,uGold)*(1.-uRelease));
  vec3 col=mix(hueC,vec3(1.,.94,.88),sel*facing*.45+(1.-k*.5)*.12);
  col=mix(col,vec3(1.,.97,.93),hot*.8);
  col=mix(col,mix(vec3(1.,.78,.46),vec3(1.,.92,.8),fract(aSeed.w*5.3)),uRelease*.85);
  // far specks are gold pinpricks until they join the braid
  vec3 goldS=mix(vec3(1.,.8,.5),vec3(1.,.93,.78),fract(aSeed.w*5.3));
  col=mix(col,goldS,farL*(1.-smoothstep(.3,.7,amount)*(1.-uRelease)));
  vColor=col;
  float tw=uReduced>.5?1.:.75+.25*sin(t*(1.1+aSeed.w*3.)+aSeed.y*70.);
  // Light travels along the silk (slow bright packets moving up): flow you can read.
  float pk=uReduced>.5?1.:.7+.3*sin(u*31.-t*1.3+sid);
  // (music sync) a packet of light rides up every stream on each beat (launched by the kick), and a
  // bigger one on each bar
  pk+=(1.5*exp(-pow((u-fract(uBeat))*7.,2.))*(.25+.75*uKick)+1.1*uDown*exp(-pow((u-fract(uBeat/4.))*5.,2.)))*(.35+.65*uBusy)*(1.-uQuiet);
  float a2=1.7*(.2+.55*sel*facing+.12*(1.-abs(v)))*(1.-fray*age)*tw*pk*mix(1.,.08,bk)+hot*.45;
  float fill=smoothstep(rank,rank+.08,amount);
  vAlpha=fill*a2*mix(1.,.7,uRelease)*rimA*(.3+.7*taper)*(1.+uHit*.05);
  vAlpha*=mix(1.,mix(.55,1.,uForm),1.-uReduced)*(1.+.35*accL()*(1.-farL))*lightK();
  // push 2 polish 2: at the peak the braids let go: the flocks (PEAK_VERT) own the margins
  vAlpha*=1.-.8*smoothstep(.3,.9,uGold)*(1.-uRelease);
  // near discs: 30-50% of a grain's light spread wide (soft, no lip)
  vAlpha*=mix(1.,3.4,nearL);
  if(farL>.5)vAlpha=(.5+.5*tw)*.8*rimA*lightK()*(1.+.8*accL());
  vAlpha*=1.+rpV.z*1.6*(1.-uQuiet);
  // The lagoon band: the streams' roots stay low (no flat fill under the buttons).
  vAlpha*=mix(1.,mix(.5,1.,farL),smoothstep(uLagoon+.02,uLagoon-.08,ndc.y));
#ifdef GLOW_PASS
  vAlpha*=mix(1.,.33,smoothstep(uLagoon+.02,uLagoon-.08,ndc.y))*(1.-farL);
#endif
  gl_PointSize=sz;
  vSharp=1.-bk;
  vAlpha*=(1.+uLod*.6)*uNebGain;
}
// One hue per flock (pearl-rose, aqua-jade, lapis-violet, champagne), held
// below full saturation: jewel light, never confetti.
vec3 hue(float i){return i<.5?vec3(1.,.84,.72):i<1.5?vec3(.32,.88,.78):i<2.5?vec3(.52,.5,1.):vec3(1.,.78,.5);}
void main(){
  if(uPortrait>.5&&uBoard.x>=0.){vortexPoint();return;}
  if(lodCull(aSeed.w)){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;return;}
  float t=uReduced>.5?0.:uTime;
  vec4 N=uNeb[0];
  if(aSwarm>.5)N=uNeb[1];
  if(aSwarm>1.5)N=uNeb[2];
  if(aSwarm>2.5)N=uNeb[3];
  float asp=uFrame.x/uFrame.y;
  vec2 o=aPos.xy;float r=length(o);
  float spin=(mod(aSwarm,2.)<.5?1.:-1.);
  float ang=N.w+t*(.006+.02/(.35+r*2.5))*spin;
  o=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*o;
  // Broad sheets, not worms: the field is ~3x lower in frequency than a
  // squiggle and carries inertia. Each point's displacement is the field's
  // response low-passed over time (three lagged samples, a damped velocity
  // integral), so the flock lags, overshoots a little and folds as a sheet.
  vec2 q=o*.47+aSwarm*3.7;float tt=t*.03;
  vec2 dv=curl(q,tt)*.5+curl(q,tt-.4)*.3+curl(q,tt-.8)*.2;
  o+=dv*.15;
  o+=curl(q*1.5+1.3,tt*1.4)*.03;
  // Shear along the flow: neighbouring filaments slide past each other,
  // stretching the arms into ribbons.
  o.x+=o.y*.25*sin(tt*1.7+aSwarm*2.1);
  float breath=(1.+(.08*uKick+.07*uDown+uBass*.03)*(1.-uReduced))*mix(1.,mix(1.3,1.,uForm),1.-uReduced);
  // Portrait: the two great systems are drawn tall (the screen is tall), so
  // their arms reach the HUD sky and the lagoon band, not just the margins.
  vec2 s=N.xy+o*N.z*breath/vec2(asp,1.)*vec2(1.,mix(1.,1.65,uPortrait*step(aSwarm,1.5)));
  s.y+=uRelease*(fract(aSeed.w*3.7+t*.008)-.3)*.22;
  s+=uRelease*curl(s*2.+aSwarm,t*.03)*.03;
  float z=aPos.z;
  vec3 p=place(s,z);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  vec3 rpN=ripple(gl_Position.xy/gl_Position.w);gl_Position.xy+=rpN.xy*.05*gl_Position.w;
  // Fill by rank: a breath in the rise, the full nebula at the bloom. In
  // the release about half of it stays as slow champagne dust (afterglow).
  float amount=max(clamp(uOpen*.16+uReveal*.1+uGold*.86,0.,1.)*(1.-uRelease*.8),uRelease*.55);
  float on=smoothstep(aPos.w,aPos.w+.1,amount);
  // Sizes: fine 1-3 px grain; under 1% soft bokeh. The shape comes from density.
  float bk=step(.992,aSeed.x);
  float sz=mix(1.15+2.6*pow(aSeed.x/.992,4.),18.+fract(aSeed.w*7.)*22.,bk);
  float big=bk;
  // ~7% white-hot specks.
  float hot=step(.93,aSeed.z)*(1.-big);
  vec3 c=hue(aSwarm);
  // Portrait: the vortex wears ONE hue family per section (lapis-violet in
  // the rise, pearl-rose at the peak), the flocks only tint it.
  c=mix(c,uNebHue,.72*uPortrait);
  // One hue per flock; the dense edge runs paler and hotter, the interior
  // stays the pure hue and sparse.
  float core=exp(-r*r*2.2);
  c=mix(c,vec3(1.,.96,.92),hot*.85+core*.08+aSeed.y*aSeed.y*.22);
  // Release: matter cools into gold-champagne dust drifting slowly upward.
  vec3 dust=mix(vec3(1.,.78,.46),vec3(1.,.92,.8),fract(aSeed.w*5.3));
  c=mix(c,dust,uRelease*.85);
  vColor=c;
  float tw=uReduced>.5?1.:1.-clamp(sz*uPx*(17./z)-1.,0.,1.)*(.4-.4*sin(t*(1.2+aSeed.w*3.5)+aSeed.y*80.));
  // aSeed.y is high on the filament edges (dense, bright), low inside.
  float a=(.16+.8*aSeed.y*aSeed.y)*(.7+core*.9)*tw;
  a=mix(a,a*.12*(1.-.5*uGold),big)+hot*.38;
  float hit=(1.+accL()*.35+uHit*.12)*lightK();
  // Portrait margins are narrow: the flocks there run denser so the peak
  // fills them as one luminous volume.
  vAlpha=on*a*hit*mix(1.,.7,uRelease)*mix(1.,1.75,uPortrait);
  // The HUD band stays calm (portrait: the vortex's arms may cross it dimly).
  vAlpha*=1.-mix(.75,.55,uPortrait)*smoothstep(uExcl-.1,uExcl,s.y);
  float behind=behindWell(gl_Position);
  // Push 2 (polish): landscape: the band under the well is the action buttons'
  // column; a flock streaming down through it read as a violet streak behind them
  if(uBoard.x>=0.&&uPortrait<.5){
    vec2 n0=gl_Position.xy/gl_Position.w,b0=uBoard.xy*2.-1.,b1=uBoard.zw*2.-1.;
    float colX=1.-smoothstep(.08,.22,abs(n0.x-(b0.x+b1.x)*.5)-(b1.x-b0.x)*.5);
    vAlpha*=1.-.92*colX*smoothstep(b0.y+.02,b0.y-.06,n0.y);
  }
  // Behind the glass the matter defocuses; the glass itself (wellMask with a
  // section-driven uWellDim, ~8% at the peak) decides how much shows through.
  vAlpha*=mix(1.,.7,behind);
  float brN=beatBreath()*max(uOpen,uGold);
  vAlpha*=1.+.05*brN;
  gl_PointSize=max(1.,sz*uPx*(20./z)*.85)*(1.+behind*.8)*(1.+.05*brN);
  vSharp=(1.-big)*(1.-behind);
  if(lodCull(aSeed.w)){gl_Position=vec4(2.,2.,2.,1.);vAlpha=0.;}
  vAlpha*=(1.+uLod*.6)*uNebGain;
}`,Ce=`
precision highp float;
attribute vec4 aSeed;attribute vec4 aSeed2;
${K}
uniform vec3 uNebHue;uniform vec4 uComp,uHudTxt,uWave;uniform float uPeakLow;
varying vec3 vColor;varying float vAlpha;varying float vSharp;
// push 3 iter 3: the open glass, vertex side (same uniforms as WELL's openGlass)
uniform vec4 uField;uniform float uStack[16];uniform float uStackN,uStackR;
float openAt(vec2 ndc){
  if(uStackN<.5)return 0.;
  vec2 uv=ndc*.5+.5;
  vec2 f=vec2((uv.x-uField.x)/(uField.z-uField.x),(uField.w-uv.y)/(uField.w-uField.y));
  if(f.x<0.||f.x>=1.||f.y<0.||f.y>1.)return 0.;
  int ci=int(min(floor(f.x*uStackN),15.));
  return step(f.y,uStack[ci]-.35/max(uStackR,1.));
}
float ph(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y);}
float pf(vec2 p){return .55*pn(p)+.3*pn(p*2.07+3.1)+.15*pn(p*4.3+7.7);}
void off(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;}
void main(){
  if(uPortrait<.5||uBoard.x<0.){off();return;}
  // (music sync) busy music looks busy: before the bloom the drums' hit rate brings in up to a third of the flocks
  float amount=clamp(uGold*1.05+uOpen*.16-.04+.34*uBusy*smoothstep(.5,.9,uOpen)*(1.-uGold),0.,1.)*(1.-uRelease);
  float rank=aSeed.x;
  if(rank>=amount||lodCull(aSeed.w)||(uReduced>.5&&fract(aSeed.w*3.31)<.6)){off();return;}
  float t=uReduced>.5?0.:uTime;
  vec2 H=uViewport*.5,px1=vec2(1.)/H;
  float u19=uViewport.y/1920.;
  vec2 wb0=uBoard.xy*2.-1.,wb1=uBoard.zw*2.-1.;
  float L=uView.x,R=uView.y,B=uView.z,Tp=uView.w;
  float dl=aSeed2.x;
  float farL=step(dl,.2),nearL=step(mix(.955,.985,uPeakLow),dl)*(1.-uReduced);
  float band=aSeed2.y;   // which region / the crossing silk
  float h1=aSeed.y,h2=aSeed.z;
  vec2 q;
  float silk=step(.72,band)*(1.-farL)*(1.-nearL);
  if(silk>.5){
    // the crossing silk: a broad S from the lower-left margin, BEHIND the well,
    // out over the upper-right margin; it unrolls at the start of each 40 s phrase
    float phz=fract(uBeat/64.);
    float u=h1, v=(fract(h2*7.3)+fract(h2*13.1)+fract(aSeed.w*5.7)-1.5)*.9;
    float sel=step(.7,fract(aSeed.w*11.3));
    v=mix(v,sign(fract(h2*3.3)-.5)*(.9+.1*fract(aSeed.w*2.1)),sel);
    vec2 a=vec2(L-.15,mix(B,wb0.y,.55)),b=vec2(R+.15,mix(wb1.y,Tp,.35));
    vec2 c=mix(a,b,u);
    c.y+=sin(u*5.2+1.1+t*.05)*.16+sin(u*2.1-t*.03)*.07;
    c.x+=sin(u*3.4+t*.04)*.06;
    vec2 c2=mix(a,b,u+.01);c2.y+=sin((u+.01)*5.2+1.1+t*.05)*.16+sin((u+.01)*2.1-t*.03)*.07;c2.x+=sin((u+.01)*3.4+t*.04)*.06;
    vec2 tg=normalize((c2-c)*H+1e-5),nr=vec2(-tg.y,tg.x);
    float w=(80.+36.*sin(u*7.+t*.2))*u19*(.7+.3*cos(u*11.+t*.13));
    q=c*H+nr*v*w;
    q+=curl(q/uViewport.y*4.+2.,t*.07)*uViewport.y*.006;
    float head=smoothstep(0.,.18,phz)*1.25-u*.25;
    float on=smoothstep(u-.06,u,head*1.2)*(1.-smoothstep(.6,.78,phz));
    on=uReduced>.5?.6:on;
    vec2 ndc=q/H;
    gl_Position=vec4(ndc,0.,1.);
    float tw=.7+.3*sin(t*(1.3+aSeed.w*2.)+aSeed.y*60.);
    vec3 col=mix(mix(uNebHue,vec3(1.,.86,.62),.35+.3*fract(aSeed.w*3.7)),vec3(1.,.96,.9),sel*.5);
    vColor=col;
    vAlpha=on*(1.6+1.6*sel)*tw*(1.+uHit*.35)*smoothstep(0.,.1,uGold);
    gl_PointSize=(1.8+2.8*pow(fract(aSeed.w*17.3),3.))*u19*2.;
    vSharp=1.;
    // under the glass the silk is defocused light, never specks
    vec2 g1=max(wb0-ndc,ndc-wb1);float sW=1.-smoothstep(-.02,0.,max(g1.x,g1.y));
    vAlpha*=1.-sW;
    return;
  }
  // Push 2 polish 2: FLOCKS, not curtains. Six murmurations orbit the whole
  // frame on slow Lissajous loops (HUD sky, both margins, the button band and
  // BEHIND the glass), each a curl-folded sheet whose edges are dense; 38% of
  // the grains are an ambient dust that fills every gap. Three depth layers:
  // far 1 px pinpricks (.3x drift), mid grain, near 14-46 px soft bokeh (2.4x).
  band=band/.72;
  // push 3 iter 3: THREE great masses, not six confetti flocks: each flock holds
  // twice the grains, is ~1.3x bigger and owns ONE Dubai hue (pearl-gold,
  // palm-jade, moon-violet), so the peak reads as big coherent shapes
  float fi=floor(fract(aSeed2.z*5.37+aSeed2.w*.71)*3.);
  float amb=step(.8,band);
  float ph0=fi*2.094+.6;
  float tf=t*mix(.032,.052,fract(fi*.37+.11))+fi*.9;
  // the orbit lingers at the margins and the HUD / button bands (sign*sqrt), so
  // a flock spends most of its loop where it can be seen and only CROSSES the glass
  vec2 cs=vec2(sin(tf+ph0),sin(tf*1.37+ph0*2.1));
  vec2 cen=vec2(sign(cs.x)*pow(abs(cs.x),.45)*.92,sign(cs.y)*pow(abs(cs.y),.6)*.86+.06*sin(tf*2.9+fi));
  cen=vec2(mix(L,R,cen.x*.5+.5),mix(B,Tp,cen.y*.5+.5));
  // (music sync) a flock GATHERS over its phrase (tight, dense) and bursts open on the boundary; it
  // surges on every kick and harder on the bar's 1
  float Rf=uViewport.y*mix(.24,.34,fract(fi*.61+.2))*mix(1.,mix(1.45,.9,uForm),1.-uReduced)*(1.+(.16*uKick+.2*uDown+.25*uSlam)*(1.-uReduced));
  float ang=h1*6.2832,rr=pow(h2,.85);
  vec2 lo=vec2(cos(ang),sin(ang)*mix(.42,.7,fract(fi*.53)))*rr;
  float hd=tf*1.3+ph0;lo=mat2(cos(hd),sin(hd),-sin(hd),cos(hd))*lo;
  vec2 sp=cen*H+lo*Rf;
  sp+=(curl(lo*1.3+fi*2.3,t*.09)+.45*curl(lo*3.2+fi,t*.17))*Rf*.34;
  sp+=lo*Rf*.9*uScat*(1.-uReduced);
  if(amb>.5){
    // ambient dust: the whole frame, rising slowly through one curl field
    sp=vec2(mix(L,R,h1),mix(B,Tp,h2))*H;
    float spd=mix(mix(18.,9.,farL),36.,nearL)*u19*(1.+.4*uGold);
    float rise=fract(aSeed.w*1.37+t*spd/uViewport.y*.5);
    sp.y+=(rise-.5)*uViewport.y*.16*mix(1.,.4,farL);
    sp+=(curl(sp/uViewport.y*2.6+aSeed2.z*.5,t*.045)+.5*curl(sp/uViewport.y*6.+3.,t*.08))*uViewport.y*mix(.03,.012,farL);
  }
  // slow camera sway: near layers drift further (parallax)
  float dm=mix(mix(1.,.3,farL),2.4,nearL);
  sp+=vec2(sin(t*.19+1.),cos(t*.13))*vec2(6.,4.)*dm*u19;
  // a darbuka fill: the whole world shivers, harder toward the downbeat
  sp+=vec2(sin(aSeed.w*913.+uBeat*53.),cos(aSeed.y*701.+uBeat*47.))*uFill*uFill*8.*u19*(1.-uReduced);
  // THE CLEAR REACHES THE WORLD: a ring of light leaves the cleared row and runs
  // out through the flocks (~1 s across the frame); grains on its front flare and
  // are pushed outward a little, so the swell visibly travels.
  float wv=0.;
  if(uWave.w>0.&&uReduced<.5){
    vec2 wd=sp-uWave.xy*H;float wl=length(wd)/uViewport.y;
    float front=uWave.z*.62;
    wv=exp(-pow((wl-front)/(.05+.05*uWave.z),2.))*uWave.w*(1.-smoothstep(.7,1.25,uWave.z));
    sp+=wd/max(length(wd),1.)*wv*26.*u19;
  }
  vec3 rpP=ripple(sp/H);sp+=rpP.xy*34.*u19;
  vec2 ndc=sp/H;
  gl_Position=vec4(ndc,0.,1.);
  // density: sheets inside each flock (folds read brighter), clouds in the dust
  float fd=amb>.5?pf(sp/uViewport.y*3.1+vec2(t*.02,-t*.035)):pf(lo*2.4+fi*3.7+vec2(t*.05,-t*.03));
  float dens=smoothstep(.38,.62,fd);
  float edge=exp(-pow((fd-.6)/.035,2.));
  float rim=amb>.5?0.:smoothstep(.62,.98,rr);
  float tw=uReduced>.5?1.:.65+.35*sin(t*(1.+aSeed.w*3.)+aSeed.y*80.);
  float q3=fract(aSeed.w*13.7);
  // one Dubai hue per mass: pearl-gold, palm-jade, moon-violet (the mass keeps its
  // hue; only its folds and hot grains run toward white)
  vec3 fh=fi<.5?vec3(1.,.78,.46):fi<1.5?vec3(.38,.92,.72):vec3(.7,.62,1.);
  // the ambient dust is ONE warm champagne haze (a multicolour cloud read as confetti)
  vec3 cloud=vec3(1.,.86,.64);
  vec3 col=mix(amb>.5?cloud:fh,uNebHue,amb>.5?.18:.06);
  col=mix(col,vec3(1.,.86,.62),.35*step(.78,fract(aSeed.w*5.9)));
  float hot=step(.94,fract(aSeed.w*41.3));
  col=mix(col,vec3(1.,.97,.93),hot*.8+edge*.25);
  float a=amb>.5?(.25+2.*dens+1.8*edge)*tw*(1.+hot*.9):(1.2+2.6*dens+2.*edge+1.6*rim)*(1.4-.6*rr)*tw*(1.+hot*.9);
  float sz=(1.5+3.2*pow(q3,3.)+step(.95,q3)*4.)*u19*2.;
  if(farL>.5){a=(.5+.6*tw)*(.4+.6*dens);sz=1.05*u19*2.;col=mix(col,vec3(1.,.95,.88),.5);}
  if(nearL>.5){sz=(14.+32.*pow(fract(aSeed.w*7.1),1.5))*u19*2.;a=mix(.16,.07,fract(aSeed.w*7.1))*(.5+.5*dens);col=mix(col,vec3(1.,.9,.8),.3);}
  // BEHIND THE GLASS: the flocks cross under the well as defocused light (the
  // layer's uWellDeep passes ~8% deep inside the rim): big soft grains, never a
  // speck; far pinpricks and lens discs stay out of the well.
  vec2 g0=max(wb0-ndc,ndc-wb1);float inW=1.-smoothstep(-.02,.0,max(g0.x,g0.y));
  float soft=inW*(1.-farL)*(1.-nearL);
  // behind the glass only a share of the grains survive (each is a wide soft disc:
  // overdraw), fewer still on the low (phone) tier; culled points cost no fill
  // push 3 iter 3 let the far pinpricks show through the open glass (~20%); withdrawn: static
  // world points in empty cells read as debris. The well stays black (openAt kept, unused).
  float farIn=0.;
  if(inW>.5&&farIn<.5&&(farL>.5||nearL>.5||fract(aSeed.w*9.13)<mix(.55,.82,uPeakLow))){off();return;}
  soft*=1.-farIn;
  sz=mix(sz,(16.+16.*fract(aSeed.w*3.3))*u19*2.,soft);
  a*=mix(1.,.07,soft);
  a*=mix(1.,3.4,farIn); // the glass passes ~8% (uWellDeep): lands at ~20%
  col=mix(col,vec3(1.,.93,.8),wv*.35);
  // no candy: magenta / purple is capped (green never falls far under red and blue)
  col.g=max(col.g,min(col.r,col.b)*.72);
  vColor=col;
  // the world brightens with the chain and breathes on the beat
  float br=beatBreath()*uGold;
  a*=(1.+uHit*.6)*(1.+.12*br)*(1.+2.6*wv);
  a*=(1.+(.5*uKick+.4*uDown+.15*uSnare+.1*uHat+1.6*rpP.z)*(1.-uQuiet))*mix(1.,mix(.8,1.2,uForm),1.-uReduced)*lightK();
  // hold the HUD type, the companion and the frame clear
  float fw=max(uHudTxt.w,1e-3);
  float txt=smoothstep(uHudTxt.x-fw*.6,uHudTxt.x,abs(ndc.x))*smoothstep(uHudTxt.z-fw,uHudTxt.z,ndc.y)*(1.-smoothstep(uHudTxt.y,uHudTxt.y+fw,ndc.y));
  a*=1.-txt*.85;
  float ce=length((ndc-uComp.xy)/max(uComp.zw,vec2(1e-3)));
  a*=mix(.06,1.,smoothstep(.85,1.3,ce));
  // the button band keeps its glyph discs readable: lighter low on the screen
  a*=mix(1.,.7,smoothstep(wb0.y-.05,B+.12,ndc.y)*(1.-smoothstep(B+.12,B,ndc.y)));
  float fill=smoothstep(rank,rank+.06,amount);
  vAlpha=a*fill*(1.+uLod*.6)*mix(1.,1.3,uPeakLow);
  gl_PointSize=sz*(1.+.05*br);
  vSharp=nearL>.5?-1.:mix(1.,0.,soft);
}`,we=`
precision highp float;
attribute vec4 aSeed;attribute vec3 aPos;
${K}
varying vec3 vColor;varying float vAlpha;varying float vSharp;varying float vMarg;
void main(){
  float t=uReduced>.5?0.:uTime;
  // Near glass drifts against the far layers: down-left, with a slow bob.
  // ~3x the mid layers' drift: the nearest glass slides past the lens.
  vec2 s=aPos.xy+vec2(-t*.034*(1.+aSeed.x),sin(t*.07+aSeed.y*6.)*.08+t*.006);
  s.x=mod(s.x+1.5,3.)-1.5;s.y=mod(s.y+1.2,2.4)-1.2;
  // Portrait peak: about half the discs live in the narrow side margins,
  // rising slowly at ~3x the mid-layer parallax; some straddle the frame
  // edge and are cut by the glass (they read as BEHIND it). Layered scale
  // contrast (1px stars, 3px swarm, 60-150px lens discs) sells volume in a
  // 190px margin.
  float marg=step(.45,fract(aSeed.y*7.3))*uPortrait*step(0.,uBoard.x);
  if(marg>.5){
    float side=fract(aSeed.x*5.1)<.5?-1.:1.,f=fract(aSeed.z*3.7)*1.18;
    s.x=side<0.?mix(uView.x,uBoard.x*2.-1.,f):mix(uView.y,uBoard.z*2.-1.,f);
    s.y=mod(aPos.y+t*.022*(.7+aSeed.x)+1.25,2.5)-1.25;
  }
  vec3 p=place(s,aPos.z);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  // Warm lens light only (champagne to pale gold, a rare pearl-rose): the
  // near glass is a defocused lamp, never a coloured dot.
  float fam=aSeed.z;
  // Saturated enough to read as gold lamp light at 3-7% (a pale disc at
  // that alpha reads as a grey smudge).
  vColor=mix(vec3(1.,.78,.5),vec3(1.,.62,.3),fam);
  vColor=mix(vColor,vec3(1.,.8,.72),step(.9,fam));
  // Rank gate: ~4 discs at quiet, the full set at the peak.
  float amount=.3+.3*smoothstep(.2,.7,uOpen)+.45*uGold+.45*uRelease;
  float on=smoothstep(aSeed.w,aSeed.w+.08,amount);
  // Margin discs belong to the peak: they fade in with the bloom.
  on*=mix(1.,smoothstep(.2,.8,uGold+uRelease*.5),marg);
  // Reduced motion: no margin lens discs (a still disc read as a solid blot).
  on*=1.-marg*uReduced;
  // Release: the near glass warms to champagne (the afterglow).
  vColor=mix(vColor,vec3(1.,.8,.52),uRelease*.7);
  vColor=mix(vColor,vec3(1.,.84,.8),uGold*.6);
  // Depth drives everything: nearer discs are bigger, softer and fainter.
  float near=clamp((4.5-aPos.z)/1.5,0.,1.);
  vAlpha=on*mix(.075,.03,near)*(1.+beatPulse()*.08*(1.-uReduced)*(1.-uQuiet))*mix(1.,1.35,marg)*(1.-.5*uGold);
  vMarg=marg;
  // Never in the HUD / companion band.
  vAlpha*=1.-smoothstep(uExcl-.12,uExcl-.02,gl_Position.y/gl_Position.w);
  gl_PointSize=(36.+near*120.+aSeed.x*30.)*uViewport.y/1920.;
  vSharp=0.;
}`,Te=`
precision highp float;
uniform float uWellDim;uniform vec2 uViewport;uniform vec4 uBoard;
varying vec3 vColor;varying float vAlpha;varying float vSharp;varying float vMarg;
${q}
void main(){
  vec2 d=gl_PointCoord-.5;float r=length(d)*2.;
  if(r>1.)discard;
  // Purely additive defocused light: brightest at the centre, a smooth
  // Gaussian edge, no ring and no dark fill. A whisper of white in the core.
  // A lens disc: soft flat-ish body, a faint chromatic fringe (warm out,
  // cool in) and a whisper of white in the core. No hard ring.
  // Blurred, warm and dim: a broad Gaussian body with a softened shoulder,
  // no chromatic fringe, no rim.
  float g=(.45+.55*exp(-r*r*2.2))*(1.-smoothstep(.45,1.,r));
  vec3 c=vColor*g;
  // Margin lens discs: a flatter body and a faint chromatic fringe (warm
  // outside, cool inside), as real defocused highlights have.
  // Push 2: no bright lip (stacked lipped discs read as soap bubbles): a
  // flat-to-soft body and a 5% chromatic fringe.
  float body=.6*(1.-smoothstep(.62,1.,r)),rim=exp(-pow((r-.88)/.07,2.));
  vec3 fr=vec3(.7+.3*smoothstep(.85,.97,r),.85,1.-.4*smoothstep(.8,.95,r));
  c=mix(c,vColor*body+vColor*fr*rim*.05,vMarg);
  gl_FragColor=vec4(c*vAlpha*wellMask(),1.);
}`,Ee=`
precision highp float;
attribute vec4 aSeed;
${K}
uniform vec4 uTraces[16];
varying vec3 vColor;varying float vAlpha;varying float vSharp;
void main(){
  int slot=int(mod(aSeed.w*16.,16.));
  vec4 tr=uTraces[0];
  for(int i=0;i<16;i++){if(i==slot)tr=uTraces[i];}
  float age=tr.z;
  float life=clamp(age/2.6,0.,1.);
  // Emitted at the nearest well edge at the cleared row, rising outward.
  float side=tr.x<.5?-1.:1.;
  vec2 b0=vec2(mix(uBoard.x,uBoard.z,.5+side*.5),mix(uBoard.y,uBoard.w,1.-tr.y));
  vec2 s0=b0*2.-1.;
  float sp=.25+aSeed.x*.6;
  vec2 dir=normalize(vec2(side*(.4+aSeed.y),.6+aSeed.z));
  vec2 s=s0+dir*sp*(1.-exp(-life*2.5))*.5+vec2(sin(life*6.+aSeed.x*9.)*.02,life*life*.12);
  vec3 p=place(s,12.);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  vColor=mix(vec3(1.,.78,.45),vec3(1.,.95,.85),aSeed.y);
  vAlpha=(tr.w>0.?1.:0.)*(1.-life)*(1.-life)*smoothstep(0.,.05,life)*(.6+aSeed.z*.8)*min(tr.w,3.)*.5;
  gl_PointSize=max(1.,(1.5+aSeed.z*2.5)*uPx);
  vSharp=1.;
}`,De=`
precision highp float;
varying vec2 vUv;
${K}
uniform float uBoardR,uHaloAge,uMotes;
// open top (a Legendary board, owner 2026-11-30): the halo fades out over the top corners, none across the top
uniform float uOpenTop;
// push 3 iter 3: the open glass. 1 where a pixel inside the well sits above
// the live stack of its column (with a ~0.3 cell feather), 0 over any tile.
uniform vec4 uField;uniform float uStack[16];uniform float uStackN,uStackR;
float openGlass(){
  if(uStackN<.5)return 0.;
  vec2 uv=gl_FragCoord.xy/uViewport;
  vec2 f=vec2((uv.x-uField.x)/(uField.z-uField.x),(uField.w-uv.y)/(uField.w-uField.y));
  if(f.x<0.||f.x>=1.||f.y<0.||f.y>1.)return 0.;
  float cf=f.x*uStackN;int ci=int(min(floor(cf),15.));
  float top=uStack[ci];
  float rowH=1./max(uStackR,1.);
  return 1.-smoothstep(top-rowH*.45,top-rowH*.1,f.y);
}
${Y}
float sdRound(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  if(uBoard.x<0.||(uHalo<.003&&uMotes<.003))discard;
  vec2 p=gl_FragCoord.xy,b0=uBoard.xy*uViewport,b1=uBoard.zw*uViewport,c=(b0+b1)*.5,hb=(b1-b0)*.5;
  float unit=uViewport.y/1920.;
  float sd=sdRound(p-c,hb,uBoardR);
  if(sd>180.*unit||sd<-90.*unit)discard;
  float openK=uOpenTop>.5?1.-smoothstep(b1.y-uBoardR*2.,b1.y,p.y):1.;
  if(openK<.003)discard;
  if(sd<-4.*unit){
    // push 3 iter 3: the blaze spills INTO the glass: a 1-3% white-gold rim light that
    // falls off over ~30px, plus a faint warm inner vignette at the peak, kept off the
    // stack (open glass only) so no tile ever washes
    float hIn=smoothstep(.3,.9,uHalo)*(1.-uQuiet);
    if(hIn<.003)discard;
    float d=-sd/unit,og=openGlass();
    vec3 spill=vec3(1.,.9,.72)*(exp(-d/26.)*.08+exp(-d/70.)*.02)*hIn*mix(.25,1.,og)*openK;
    gl_FragColor=vec4(spill,1.);
    return;
  }
  float o=max(sd,0.),outside=smoothstep(-unit,unit,sd);
  // Living light, not a stroke: the band swells in slow lumps that travel.
  float ang=atan((p.y-c.y)/hb.y,(p.x-c.x)/hb.x);
  float tt=uReduced>.5?0.:uTime;
  float lump=.62+.28*sin(ang*5.+tt*.7)*sin(ang*3.-tt*.45)+.14*sin(ang*17.-tt*1.6);
  // Corners run hotter; a pair of highlights leaves the top centre on every
  // bar and meets at the bottom (frozen under reducedMotion).
  vec2 nq=abs(p-c)/hb;
  // Corner flares burn hottest at the moment of the flare and settle.
  float corner=pow(nq.x,10.)*pow(nq.y,10.)*(1.+2.2*exp(-uHaloAge*1.2));
  // The flare is not uniform: a bright pair leaves the top centre when it
  // fires and meets at the bottom two bars later; the rest of the rim is a
  // dim band that the pair lights as it passes.
  float bar=uReduced>.5?.0:clamp(uHaloAge/8.,0.,1.);
  float da=abs(mod(ang-(1.5708-bar*3.14159)+3.14159,TAU)-3.14159);
  float db=abs(mod(ang-(1.5708+bar*3.14159)+3.14159,TAU)-3.14159);
  float travel=(exp(-da*da*40.)+exp(-db*db*40.))*(1.-uReduced)*(1.-uQuiet);
  // Zone/peak: a beat-locked highlight laps the frame once per bar, a 20%
  // arc (sigma ~.3 rad) whose position is sine-eased within the bar, so it
  // surges off each downbeat and settles into the next.
  float lb=fract(uBeat/4.),le=.5-.5*cos(3.14159*lb);
  float la=abs(mod(ang-(1.5708-le*TAU)+3.14159,TAU)-3.14159);
  float lap=exp(-la*la/(2.*.3*.3))*uMotes*(1.-uReduced)*(1.-uQuiet);
  // push 3: a held peak (uHalo >= ~.6 between the flares) is itself a blaze, not a
  // dim band waiting for the travelling pair: meta-03's rim is a wide bright body
  float blaze=smoothstep(.35,.8,uHalo)*(1.-uQuiet);
  float boost=.2+blaze*1.15+corner*2.4+travel*2.8+lap*2.4;
  // Made of matter: the band is a dense glitter of sparkles, not a tube.
  // Soft value-noise glitter (no square cells).
  // Two glitter fields crossfaded continuously (a hard re-seed at 6 Hz made
  // the band and its bloom flicker every few frames).
  // push 3 iter 2: jittered-Worley sparkles. pow() over value noise turned
  // the lattice into axis-aligned dashes and L-shapes; here every cell owns
  // one randomly placed round gaussian speck with its own twinkle phase and
  // brightness, so nothing can line up with the pixel grid.
  vec2 gp=p/(2.6*unit),gi=floor(gp),gf=fract(gp);
  float sp=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 o=vec2(float(i),float(j)),q=gi+o;
    vec3 r3=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));r3+=dot(r3,r3.yzx+33.33);r3=fract((r3.xxy+r3.yzz)*r3.zyx);
    vec2 d=o+.1+.8*r3.xy-gf;
    float rr=.3+.25*r3.z; // .3-.55 cell radius: specks of many sizes
    float tw=.5+.5*sin(tt*(1.3+2.2*r3.y)+r3.x*TAU);
    float zz=r3.z*r3.z;sp+=exp(-dot(d,d)/(rr*rr))*tw*zz*zz*1.3;
  }
  float glit=.45+1.6*min(sp,1.6);
  float pulse=beatPulse()*(1.-uReduced)*(1.-uQuiet);
  float h=max(uHalo,uMotes*.35)*(1.+pulse*.4)*(1.+uHit*.8); // push 2 (polish): big chains blaze it
  // push 2 polish 2: a Zone cue (uHalo ~1) BLAZES: white-gold, twice the light, a wider falloff
  float zone=smoothstep(.7,1.,uHalo)*(1.-uReduced);
  h*=1.+1.3*zone;
  // The blazing rim breathes with the beat: its width swells ~15%.
  float breath=1.+.15*pulse;
  // A 2px champagne core held below white; the colour lives in a wide gold
  // falloff (near band + far glow), not in a thick white stroke.
  // White-gold, not orange: a narrow 1.5-2px white core (#fff8ec), a short
  // champagne falloff (#fff3d6) and a wide (~40px) low-alpha halo.
  float core=exp(-pow((sd-.5*unit)/(.85*unit),2.));
  float cw=1.+min(corner,1.)*.7;
  float band=exp(-o/(7.*unit*breath*cw*(1.+.8*blaze)))*outside;
  float fall=exp(-o/(60.*unit*breath*cw*(1.+.5*zone+.35*blaze)))*outside;
  float coreA=uQuiet>.5?min(h*.8,.45):h*1.4;
  // Push 2 r2: the wide falloff is glitter too (a smooth corner glow read
  // as a flat fill), and its corner boost is capped.
  fall*=smoothstep(180.*unit,110.*unit,o);
  float bq=min(boost,2.6);
  vec3 col=vec3(1.,.975,.925)*core*coreA*(.35+.5*bq)+vec3(1.,.93,.8)*band*.5*lump*boost*glit*h+vec3(1.,.88,.7)*fall*.2*lump*h*(.25+.6*min(bq,1.4))*(.45+.55*glit);
  // The lap's head burns white-gold.
  col+=vec3(1.,.97,.9)*core*lap*h*.9;
  // push 3: the held blaze has a BODY: a smooth white-gold band ~12-20px wide
  // hugging the frame (outside only), under the glitter, plus a wider warm sheet
  float body=exp(-o/(11.*unit*breath*cw));
  col+=(vec3(1.,.95,.84)*body*.8+vec3(1.,.86,.62)*fall*.16*(.6+.4*glit))*blaze*h*outside*(.85+.3*lump);
  gl_FragColor=vec4(shoulder(col*openK),1.);
}`,Oe=`
precision highp float;
attribute vec4 aSeed; // x perimeter slot, y phase, z life, w size/velocity
${K}
uniform float uMoteFrac,uMotes;
uniform float uOpenTop; // open top (Legendary): nothing sheds from the top edge
varying vec3 vColor;varying float vAlpha;varying float vSharp;varying float vBig;
void main(){
  float t=uReduced>.5?0.:uTime;
  vec2 b0=uBoard.xy*uViewport,b1=uBoard.zw*uViewport,sz=b1-b0;
  float unit=uViewport.y/1920.;
  // ~18% are big chromatic bokeh discs: they drift slower and live longer.
  float big=step(.82,aSeed.w);
  float life=(1.+aSeed.z)*(1.+big*.8);
  float cyc=t/life+aSeed.y,age=fract(cyc),gen=floor(cyc);
  float per=2.*(sz.x+sz.y),s0=fract(aSeed.x+gen*.618)*per;
  vec2 e,n;
  if(s0<sz.x){e=vec2(b0.x+s0,b1.y);n=vec2(0.,1.);}
  else if(s0<sz.x+sz.y){e=vec2(b1.x,b1.y-(s0-sz.x));n=vec2(1.,0.);}
  else if(s0<2.*sz.x+sz.y){e=vec2(b1.x-(s0-sz.x-sz.y),b0.y);n=vec2(0.,-1.);}
  else{e=vec2(b0.x,b0.y+(s0-2.*sz.x-sz.y));n=vec2(-1.,0.);}
  float k=2.4,dr=(1.-exp(-age*life*k))/k;
  float up=n.y<-.5?.2:1.;
  vec2 v0=n*(60.+fract(aSeed.w*7.3)*220.)*unit*mix(1.,.7,big)+vec2((fract(aSeed.y*13.)-.5)*40.,(50.+aSeed.z*70.)*up)*unit;
  vec2 pos=e+v0*dr+vec2(0.,22.*unit*age*age*up);
  // Big discs start just outside the rim (never on the hairline).
  pos+=n*big*(10.+fract(aSeed.x*17.)*14.)*unit;
  // The top edge must not shed into the HUD band.
  pos.y=min(pos.y,b1.y+70.*unit);
  gl_Position=vec4(pos/uViewport*2.-1.,0.,1.);
  vColor=mix(vec3(1.,.93,.8),vec3(1.,.985,.95),fract(aSeed.x*7.));
  // Disc tints: champagne, pearl-rose, aqua, pale gold (one per disc).
  float tk=fract(aSeed.y*29.1);
  vec3 dt=tk<.4?vec3(1.,.86,.62):tk<.65?vec3(1.,.8,.78):tk<.85?vec3(.55,.92,.95):vec3(1.,.95,.86);
  vColor=mix(vColor,dt,big);
  // Count rises with the flare: a few at a soft flare, the full shower
  // above uHalo .6 (the slot threshold is stretched past 1 there).
  // ...plus a steady 40-120/s of rim motes through the whole peak (uMotes is
  // the slot fraction that yields ~80/s for this tier's count).
  float on=step(fract(aSeed.x*31.7),max(uHalo*1.5*(1.+.6*smoothstep(.6,.9,uHalo)),uMoteFrac*1.8)*(1.+uHit));
  float pulse=beatPulse()*(1.-uReduced)*(1.-uQuiet);
  float env=(1.-age)*(1.-age)*smoothstep(0.,.06+big*.2,age);
  // push 3: a held blaze sheds visibly bigger, brighter sparks (meta-03's shedding rim)
  float blz=smoothstep(.35,.8,uHalo)*(1.-uQuiet);
  vAlpha=on*env*mix(.9,.2+.12*blz,big)*(1.+pulse*.15)*min(1.,max(uHalo*1.5,uMotes*.8));
  if(uOpenTop>.5&&s0<sz.x)vAlpha=0.;
  gl_PointSize=mix((2.+fract(aSeed.w*9.)*3.4)*(1.+(1.-age)*.5)*(1.+.55*blz),(10.+fract(aSeed.w*5.)*16.)*(1.+.3*blz),big)*unit;
  vSharp=1.-big;vBig=big;
}`,ke=`
precision highp float;
uniform float uWellDim;uniform vec2 uViewport;uniform vec4 uBoard;
varying vec3 vColor;varying float vAlpha;varying float vSharp;varying float vBig;
${q}
${Y}
void main(){
  vec2 d=gl_PointCoord-.5;float r=length(d)*2.;
  if(r>1.)discard;
  vec3 c;
  if(vBig>.5){
    float body=.55*(1.-smoothstep(.6,1.,r));
    float rim=exp(-pow((r-.86)/.07,2.));
    vec3 fringe=vec3(smoothstep(.8,.97,r),.6+.4*smoothstep(.6,.9,r),1.-smoothstep(.75,.95,r)*.6);
    c=vColor*body+vColor*fringe*rim*.06;
  } else {
    float core=exp(-r*r*7.);
    c=mix(vColor,vec3(1.),pow(core,3.)*.6)*core;
  }
  gl_FragColor=vec4(shoulder(c*vAlpha*wellMask()),1.);
}`,Ae=`
precision highp float;
attribute vec3 aA;attribute vec3 aB;attribute vec4 aT; // A/B: margin x, y, side ; T: u, order, node, rnd
${K}
varying vec3 vColor;varying float vAlpha;varying float vSharp;
vec2 anchor(vec3 a){
  float x=uBoard.x>=0.
    ?(a.z<0.?mix(uView.x+.04,uBoard.x*2.-1.07,a.x):mix(uBoard.z*2.-.93,uView.y-.04,a.x))
    :a.z*mix(.3,.95,a.x);
  return vec2(x,a.y);
}
void main(){
  float t=uReduced>.5?0.:uTime;
  vec2 A=anchor(aA),B=anchor(aB);
  vec2 s=mix(A,B,aT.x);
  vec3 p=place(s,46.);
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
  float local=clamp((uReveal*1.35+uGold*.4-aT.y*.85)/.22,0.,1.);
  float drawn=aT.z>.5?smoothstep(0.,.15,local):step(aT.x,local);
  float head=aT.z>.5?0.:exp(-pow((local-aT.x)*14.,2.))*step(local,.999);
  float travel=uReduced>.5?0.:exp(-pow(fract(aT.x-t*.18-aT.y*3.)-.5,2.)*60.)*.6;
  float life=(1.-uGold*.55)*(1.-uRelease*.9);
  vColor=aT.z>.5?vec3(.85,.78,1.):mix(vec3(.55,.38,1.),vec3(.95,.9,1.),head+travel*.5);
  float tw=uReduced>.5?1.:.7+.3*sin(t*(2.+aT.w*4.)+aT.w*40.);
  vAlpha=drawn*life*(aT.z>.5?1.4*tw:(.32+head*.9+travel*.35)*mix(.6,1.,aT.w));
  vAlpha*=1.-smoothstep(uExcl-.06,uExcl,s.y);
  gl_PointSize=max(1.,(aT.z>.5?3.2+aT.w*2.:1.+aT.w*.8+head*1.5)*uPx);
  vSharp=1.;
}`,je=`uniform sampler2D tBloom,tBloom2,tBloom3;uniform vec2 uBloomTexel;uniform float uBloomStr;
vec3 bloomOct(sampler2D t,vec2 uv,vec2 o){
  return (2.*texture2D(t,uv).rgb+texture2D(t,uv+o).rgb+texture2D(t,uv-o).rgb
    +texture2D(t,uv+vec2(o.x,-o.y)).rgb+texture2D(t,uv+vec2(-o.x,o.y)).rgb)/6.;
}
vec3 bloomSum(vec2 uv){return .65*bloomOct(tBloom,uv,uBloomTexel*.8)+.70*bloomOct(tBloom2,uv,uBloomTexel*4.)+.9*bloomOct(tBloom3,uv,uBloomTexel*12.);}`,Me=`precision highp float;varying vec2 vUv;
${je}
void main(){gl_FragColor=vec4(bloomSum(vUv),1.);}`,Ne=`
precision highp float;
#ifdef FAST_BLOOM
// Push 3 perf (phone tier): the bloom is folded into this pass. A bright-pass
// target at 1/4 of the chain (thresholded per 2x2 like UnrealBloom's high
// pass) carries hardware mips; three octaves of it, each a 5-tap tent, stand
// in for UnrealBloom's 3-mip lite chain (sigma ~4 / ~14 / ~40 chain px, tints
// .65 / .70 / .75). Nine render passes become zero.
// Push 3 iter 2: the octaves are two explicit box downsamples (1/4 and 1/8 of the
// bright target) instead of hardware mips: a half-float generateMipmap is a slow
// path on Metal (~1 ms a chain frame on a phone-class clock), two tiny passes are not.
${je}
// push 3 iter 3: the three octaves are summed once per chain refresh into a small
// target (2x the bright target, BLOOMSUM_FRAG); the per-frame grade reads it with
// one bilinear tap instead of fifteen
uniform sampler2D tBloomSum;uniform float uBloomSumOn;
#endif
uniform sampler2D tDiffuse,tRays;uniform float uGlassDeep;uniform float uTime,uBlack,uGlass,uHudY,uBoardR,uRays,uMoonA,uMoonL;uniform vec2 uViewport;uniform vec4 uBoard;uniform vec3 uMoonG;
varying vec2 vUv;
${Y}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
void main(){
  vec3 c=texture2D(tDiffuse,vUv).rgb;
#ifdef FAST_BLOOM
  if(uBloomStr>0.)c+=uBloomStr*(uBloomSumOn>.5?texture2D(tBloomSum,vUv).rgb:bloomSum(vUv));
#endif
  // Black discipline: crush the floor so dust haze returns to void, then a
  // toe that keeps the first light above black smooth instead of clipped.
  c=max(c-uBlack,0.)*(1.+uBlack);
  c=c*c/(c+.032);
  // Filmic shoulder: highlights roll to white, colour survives in falloff.
  // Round 10: hue-preserving (max-channel) filmic curve, then a soft knee
  // so a dense swarm rolls to a white-hot core with its hue in the falloff
  // instead of clipping to a flat white plate.
  float mx=max(c.r,max(c.g,c.b));
  c*=1.5/(1.+mx*.8);
  float l=dot(c,vec3(.299,.587,.114));
  c=max(mix(vec3(l),c,1.18),0.);
  c=shoulder(c);
  // Moon shafts (quarter-res, dubaiworld-rays.ts): screen-added after the
  // crush so the soft wedges survive, never inside the well.
  vec3 rays=uRays>0.?texture2D(tRays,vUv).rgb:vec3(0.);
  // The pearl moon, after the bloom so it never blows into a sun. A real
  // pearl, not a lamp: the face is held below white (core <= .92), its limb
  // darkens (pow(1-r^2,.35)) so the edge is a turning surface, slow nacre
  // swirls across it as a thin-film hue (6-10%), and its light leaves the
  // body as a smooth HDR falloff out to ~3R, so the colour lives in the
  // halo instead of in a hard white rim. uMoonL dims it ~30% in portrait so
  // it never out-shines the board.
  if(uMoonG.z>0.){
    vec2 md=(vUv-uMoonG.xy)*vec2(uViewport.x/uViewport.y,1.)/uMoonG.z;float mr=length(md);
    if(mr<3.2){
      float px=1./(uMoonG.z*uViewport.y);
      float disc=1.-smoothstep(1.-px*2.4,1.+px*1.2,mr);
      float rc=min(mr,1.),mu=sqrt(max(0.,1.-rc*rc));
      float limb=pow(max(0.,1.-rc*rc),.35);
      vec2 Lm=normalize(vec2(-.62,.58));
      // Nacre: a slow swirl of interference colour (noise-angle thin film).
      float ang=atan(md.y,md.x),tm=uTime;
      float sw=.5*sin(ang*3.+rc*6.5-tm*.045)+.35*sin(ang*5.-rc*10.+tm*.031+1.3)+.25*sin(md.x*7.+md.y*5.-tm*.02);
      vec3 film=.5+.5*cos(6.2831853*(vec3(0.,.33,.67)+sw*.32+rc*.8+tm*.004));
      vec3 base=mix(vec3(.95,.93,.9),vec3(.9,.83,.76),smoothstep(.15,1.,rc));
      vec3 mc=base*(.5+.45*limb);
      mc*=.9+.12*smoothstep(-.8,.8,dot(md,Lm)+mu*.3);
      mc=mix(mc,mc*(.7+.6*film),.07+.03*smoothstep(.3,.95,rc));
      float sweep=-1.2+2.4*fract(uTime/40.+.35);
      mc+=vec3(1.,.97,.94)*exp(-pow((dot(md,normalize(vec2(.62,.78)))-sweep)*2.,2.))*.04*mu;
      // Soft maria: two faint warm-grey veils, so the face is a body not a lamp.
      float mar=smoothstep(.25,.9,sin(md.x*3.1+1.)*cos(md.y*2.6-.4))*.08*mu;
      mc*=1.-mar;
      mc=min(mc,vec3(.92));
      // HDR falloff 1R -> 3R: continuous with the limb (no step at the rim),
      // champagne near the body, a breath of nacre colour in the far glow.
      float o=max(0.,mr-1.);
      vec3 gc=mix(vec3(1.,.9,.78),vec3(1.,.9,.78)*(.75+.5*film),.25);
      vec3 glow=gc*(exp(-o*3.2)*.2+exp(-o*1.1)*.07)*smoothstep(3.2,2.2,mr)*(1.-disc);
      float L=uMoonA*uMoonL;
      // Push 2 (polish): the face is a faint pearl veil under the grains, never a lamp
      // Push 2 polish 2: no disc at all (a grey face read as an eclipse): a white-hot core,
      // a nacre-rose body and a champagne falloff, all soft; the grains carry the form
      vec3 roseC=mix(vec3(1.,.72,.8),vec3(1.,.86,.66),.5+.5*sw);
      vec3 pl=vec3(1.,.98,.95)*exp(-mr*mr*7.)*.62+roseC*exp(-mr*mr*1.6)*.22*(.85+.3*film.r)+vec3(1.,.86,.66)*exp(-mr*1.5)*.06*smoothstep(3.2,2.,mr);
      c+=pl*L*(1.-c*.5);
    }
  }
  // The well's glass (after the bloom, so no glow ever spills over the
  // tiles) and the soft lift under the HUD type.
  if(uBoard.x>=0.){
    vec2 px=vUv*uViewport,b0=uBoard.xy*uViewport,b1=uBoard.zw*uViewport,cc=(b0+b1)*.5,hb=(b1-b0)*.5;
    vec2 q=abs(px-cc)-hb+uBoardR;
    float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-uBoardR;
    float outW=smoothstep(-1.5,.5,sd);
    // The world layer is summed OVER the tiles (plus-lighter), so the glass
    // passes very little: 15% deep inside (the falcon's faint trace) and
    // ~4% in the 40px next to the frame, where the halo's bloom would
    // otherwise wash the edge column's tiles toward white.
    // Round 10: black more than 12px inside the rim (the well is sacred), and
    // the world (bloom included) held at ~35% within 24px outside the frame.
    float un=uViewport.y/1920.;
    float g=uGlass*(1.-smoothstep(0.,12.*un,-sd));
    g=max(g,uGlassDeep*smoothstep(20.*un,60.*un,-sd));
    float hold=mix(.35,1.,smoothstep(20.*un,52.*un,sd));
    hold=mix(hold,mix(.75,1.,smoothstep(14.*un,40.*un,sd)),step(b1.y+2.*un,px.y));
    c*=mix(g,hold,outW);
    rays*=smoothstep(0.,24.*uViewport.y/1920.,sd);
    c*=1.-.45*smoothstep(uHudY-.04,uHudY+.02,vUv.y);
  }
  c+=rays*(1.-c*.6);
  // Triangular dither, +-1/255, so the crushed low gradients never band.
  vec2 fc=vUv*uViewport;float tt=fract(uTime*.61);
  c+=(hash(fc+tt)+hash(fc.yx*1.37+tt+17.)-1.)/255.;
  gl_FragColor=vec4(max(c,0.),1.);
}`;function Pe(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Fe(e,t){let n=new Float32Array(e*4),r=0,i=()=>(t()+t()+t()-1.5)*.8,a=(i,a,o,s=!1)=>{r>=e||(i+=(t()-.5)*.007,a+=(t()-.5)*.007,n[r*4]=i,n[r*4+1]=a,n[r*4+2]=17+(t()-.5)*5.2,n[r*4+3]=+(Math.abs(i)>.1)+(o?2:0)+(s?4:0),r++)},o=(e,n,r,o,s,c,l)=>{let u=r-e,d=o-n,f=Math.hypot(u,d)||1,p=-d/f,m=u/f;for(let r=0;r<s;r++){let r=t()**.85,o=Math.sin(r*Math.PI)*l,s=t()<.22,f=t()<.5?-1:1,h=t()**.45,g=c*(1-r*.55)*(s?.1*i():f*h),_=r>.85?Math.sqrt(Math.max(0,1-((r-.85)/.15)**2)):1;a(e+u*r+p*(g*_+o),n+d*r+m*(g*_+o),s||r>.96)}},s=(e,t,n,r)=>{let i=1-r;return[i*i*e[0]+2*i*r*t[0]+r*r*n[0],i*i*e[1]+2*i*r*t[1]+r*r*n[1]]},c=Math.floor(e*.31),l=Math.floor(e*.08),u=Math.floor(e*.07),d=Math.floor(e*.07);for(let e of[-1,1]){let n=[.075*e,.15],r=[.5*e,.25],l=[1.02*e,-.08],u=t=>t<.48?s(n,[.28*e,.26],r,t/.48):s(r,[.8*e,.17],l,(t-.48)/.52),d=[],f=Math.floor(c*.08);for(let e=0;e<f;e++){let[e,n]=u(t());a(e+i()*.005,n+i()*.005,!0)}let p=Math.floor(c*.16);for(let e=0;e<p;e++){let e=t()*.86,[n,r]=u(e);a(n+i()*.02,r-Math.abs(i())*.08*(1-e*.6),!1)}let m=Math.floor(c*.24/12);for(let i=0;i<12;i++){let a=(i+.2+t()*.6)/12,[c,l]=s(n,[.28*e,.26],r,a),u=(.2+t()*.04)*(1-a*.15);o(c,l-.015,c+e*(.015+a*.05),l-u,m,.024+t()*.008,-e*(.004+t()*.01)),d.push([c,l-.015,c+e*(.015+a*.05),l-u,.02])}let h=Math.floor(c*.36/7);for(let n=0;n<7;n++){let i=n/6,[a,c]=s(r,[.8*e,.17],l,.05+i*.55),u=(-18-(1-i)*34+(t()-.5)*4)*Math.PI/180,f=(.26+i*.2)*(.95+t()*.1),p=a+e*Math.cos(u)*f,m=c+Math.sin(u)*f;o(a,c,p,m,h,(.03-i*.006)*(.9+t()*.2)*(i>.3?.7:1),e*(.004+t()*.012)),d.push([a,c,p,m,.018-i*.004],[a,c,p,m,.018-i*.004])}let g=Math.floor(c*.16);for(let e=0;e<g;e++){let[e,n,r,o,s]=d[Math.floor(t()*d.length)],c=.5+t()**.7*.5,l=r-e,u=o-n,f=Math.hypot(l,u)||1,p=i()*s*(1.15-c)*.8;a(e+l*c-u/f*p,n+u*c+l/f*p,!0,!0)}}for(let e=0;e<l;e++){let e=.3-t()*.45,n=.07*Math.sin(Math.PI*Math.min(1,(.32-e)/.49))**.7,r=t()*2-1,i=Math.abs(r)>.82;a(r*n,e,i&&t()<.6)}for(let e=0;e<u;e++)if(e%5<2){let e=t()**.8,[n,r]=s([.04,.405],[.125,.425],[.118,.348],e),o=.02*(1-e*.8);a(n+i()*o*.5,r+i()*o*.5,!0)}else{let e=t()*Math.PI*2,n=Math.sqrt(t());a(.018+Math.cos(e)*n*.072,.35+Math.sin(e)*n*.066,n>.84)}let f=Math.floor(d/7);for(let e=0;e<7;e++){let t=(e-3)/3;o(t*.026,-.15,t*.058,-.29-.04*(1-Math.abs(t)),f,.015,0)}for(;r<e;){let e=t()<.5?-1:1,[n,r]=s([.5*e,.25],[.8*e,.17],[1.02*e,-.08],t());a(n,r,!0)}return n}var Ie=[.03,.07],Z=[.075,.085];function Le(e,t){let n=Math.hypot,r=(e,t,r,i,a,o,s,c)=>{let l=a-r,u=o-i,d=Math.max(0,Math.min(1,((e-r)*l+(t-i)*u)/(l*l+u*u)));return{d:n(e-r-l*d,t-i-u*d)-(s+(c-s)*d),h:d}},i=(e,t,n)=>{let r=Math.max(0,Math.min(1,.5+.5*(t-e)/n));return t+(e-t)*r-n*r*(1-r)},a=r(e,t,-.17,-.01,.1,.015,.045,.095).d;a=i(a,n(e-.245,t-.06)-.078,.05);let o=Math.min(r(e,t,.3,.07,.372,.055,.024,.015).d,r(e,t,.372,.055,.392,.008,.015,.004).d);a=i(a,o,.012);let s=9,c=!1;for(let n=-2;n<=2;n++){let i=r(e,t,-.16,-.01,-.42+Math.abs(n)*.022,-.045+n*.05,.026,.024);i.d<s&&(s=i.d,c=i.h>.8)}a=i(a,s,.02);let l=(n,a,o,s)=>{let c=[Math.cos(o),Math.sin(o)],l=[-c[1],c[0]],u=e-n,d=t-a,f=(u*c[0]+d*c[1])/s,p=(u*l[0]+d*l[1])/s,m=Math.max(0,Math.min(.3,f)),h=.16-.03*m/.3+.014*Math.abs(Math.sin(m/.3*Math.PI*4.5)),g=-.01-.035*Math.sin(m/.3*Math.PI*.8),_=Math.max(g-p,p-h);_=Math.max(_,-f,f-.31);let v=9,y=!1;for(let e=0;e<7;e++){let t=(e*13-3)*Math.PI/180,n=.37-e*.03,i=.24+e*.004,a=0+e*.03,o=i+Math.cos(t)*n,s=a+Math.sin(t)*n,c=r(f,p,i,a,o,s,.032,.006);c.d<v&&(v=c.d,y=c.h>.72)}return{d:i(_,v,.025)*s,tip:y&&v<_}},u=l(Ie[0],Ie[1],132*Math.PI/180,1),d=l(Z[0],Z[1],62*Math.PI/180,.8),f=a,p=0,m=c&&s<.004;return u.d<f&&(f=u.d,p=1,m=u.tip),d.d<f&&u.d>0&&(f=d.d,p=2,m=d.tip),{d:f,part:p,tip:m}}function Re(e,t){let n=new Float32Array(e*4),r=0,i=0;for(;r<e&&i++<e*400;){let e=-.56+t()*1.02,i=-.16+t()*.92,{d:a,part:o,tip:s}=Le(e,i);if(a>.022*.45)continue;let c=a>-.022;!c&&t()>.4||o===2&&t()>.6||(n[r*4]=e,n[r*4+1]=i,n[r*4+2]=17+(o===2?1.2:0)+(t()-.5)*1.6,n[r*4+3]=o+(c?4:0)+(s&&c?8:0),r++)}return n}var Q=2.5,ze=.42;function Be(e,t,n=`true`,r=1){let i=`uniform float uZeroCull;
`+e.replace(`void main(){`,`void main0(){`);return t===`glow`?`#define GLOW_PASS 1
${i}
void main(){
  if(!(${n})){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vAlpha=0.;vColor=vec3(0.);vSharp=0.;return;}
  main0();gl_PointSize*=${Q.toFixed(2)};vAlpha*=${r.toFixed(4)};vSharp=0.;
  ${$}
}`:`${i}
void main(){main0();float ps=gl_PointSize;if(ps<1.5){vAlpha*=ps*ps/2.25;gl_PointSize=1.5;}${$}}`}var $=`if(uZeroCull>.5&&!(vAlpha>1e-4)){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;}`,Ve=`uniform vec4 uBoard;uniform vec2 uViewport;varying vec2 vUv;
void main(){vec2 pad=vec2(190.*uViewport.y/1920.)/uViewport;vec2 lo=uBoard.xy-pad,hi=uBoard.zw+pad;
vec2 ins=min(vec2(90.*uViewport.y/1920.)/uViewport,(uBoard.zw-uBoard.xy)*.5);
if(position.z>.5){lo=uBoard.xy+ins;hi=uBoard.zw-ins;}
vec2 p=mix(lo,hi,position.xy*.5+.5);vUv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;function He(){let e=new y,t=[[-1,-1],[1,-1],[1,1],[-1,1]],n=new Float32Array(24);t.forEach(([e,t],r)=>{n.set([e,t,0],r*3),n.set([e,t,1],(r+4)*3)}),e.setAttribute(`position`,new _(n,3));let r=[];for(let e=0;e<4;e++){let t=(e+1)%4;r.push(e,t,t+4,e,t+4,e+4)}return e.setIndex(r),e}var Ue=`precision highp float;varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 uTexel;uniform float uThr;
vec3 tap(vec2 o){vec3 c=texture2D(tSrc,vUv+o*uTexel).rgb;return c*smoothstep(uThr,uThr+.01,dot(c,vec3(.299,.587,.114)));}
void main(){gl_FragColor=vec4((tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)))*.25,1.);}`,We=`precision highp float;varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 uTexel;uniform float uK;
void main(){vec2 o=uTexel*uK;gl_FragColor=vec4((texture2D(tSrc,vUv+vec2(-o.x,-o.y)).rgb+texture2D(tSrc,vUv+vec2(o.x,-o.y)).rgb+texture2D(tSrc,vUv+vec2(-o.x,o.y)).rgb+texture2D(tSrc,vUv+o).rgb)*.25,1.);}`,Ge=`precision highp float;varying vec2 vUv;uniform sampler2D tSrc;void main(){gl_FragColor=vec4(texture2D(tSrc,vUv).rgb,1.);}`,Ke=class{quality;ok;canvas;renderer;composer;bloom;grade;rays;scene=new p;sharpScene=new p;sharpU={uPx:{value:1},uViewport:{value:new C(1,1)},uBoardR:{value:8}};final;fw=0;fh=0;camera=new c(50,1,.1,400);uniforms={uTime:{value:0},uBeat:{value:0},uOpen:{value:0},uReveal:{value:0},uGold:{value:0},uRelease:{value:0},uBass:{value:0},uHigh:{value:0},uEnergy:{value:0},uPulse:{value:0},uHit:{value:0},uPx:{value:1},uReduced:{value:0},uWellDim:{value:.3},uFrame:{value:new C(1,1)},uViewport:{value:new C(1,1)},uBoard:{value:new S(-1,-1,-1,-1)},uMoon:{value:new d(.55,.62,.13)},uTraces:{value:Array.from({length:16},()=>new S(0,0,9,0))},uFalcon:{value:new d(0,.4,.57)},uFalconA:{value:1},uHeroSky:{value:0},uFalconSq:{value:1},uFalconFlip:{value:1},uFalconSpread:{value:0},uComp:{value:new S(9,9,.01,.01)},uHudTxt:{value:new S(9,9,9,0)},uFalconPose:{value:new C(0,0)},uFalconDir:{value:new C(1,0)},uNeb:{value:Array.from({length:4},()=>new S(0,0,.5,0))},uDune:{value:new d(-.74,.06,1)},uCres:{value:new d(0,.6,.45)},uQuiet:{value:0},uHalo:{value:0},uPortrait:{value:0},uExcl:{value:9},uBoardR:{value:8},uMoonScr:{value:new C(.55,.62)},uLagoon:{value:9},uHaloAge:{value:1},uNoBand:{value:0},uLod:{value:0},uView:{value:new S(-1,1,-1,1)},uMotes:{value:0},uMoteFrac:{value:0},uZeroCull:{value:1},uOpenTop:{value:0},uKick:{value:0},uSnare:{value:0},uHat:{value:0},uDown:{value:0},uForm:{value:1},uScat:{value:0},uSecT:{value:0},uHold:{value:0},uSlam:{value:0},uFill:{value:0},uBusy:{value:0},uRip:{value:Array.from({length:4},()=>new S(0,0,9,0))},uWellStar:{value:0},uField:{value:new S(0,0,1,1)},uStack:{value:new Float32Array(16).fill(1)},uStackN:{value:0},uStackR:{value:16}};layers=[];halo;haloGeo;moonGlow;w=0;h=0;moteN=1;nebDim={value:0};falDeep={value:0};waveU={value:new S(0,0,9,0)};nebHue={value:new d(.52,.5,1)};vort={value:[new S(0,0,1,0),new S(0,0,1,0)]};vortA={value:0};tmpV=new d;own;drive={t:-1,bass:0,high:0,energy:0,pulse:0,hit:0};hueS={t:-1,t0:!1,v:[1,.8,.55]};constructor(r,i=!0){this.quality=r,this.canvas=document.createElement(`canvas`);try{this.renderer=new g({canvas:this.canvas,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=n,this.renderer.toneMapping=0,this.renderer.setPixelRatio(1),this.build(),this.composer=new M(this.renderer),this.composer.addPass(new N(this.scene,this.camera)),this.bloom=new F(new C(256,256),1.1,.75,.08),this.composer.addPass(this.bloom);let o=this.bloom;if(this.rays=new I(()=>o.renderTargetsVertical?.[1]?.texture??null),this.composer.addPass(this.rays),this.grade=new k({uniforms:{tDiffuse:{value:null},uTime:{value:0},uBlack:{value:.018},uViewport:{value:new C(1,1)},uBoard:{value:new S(-1,-1,-1,-1)},uGlass:{value:.04},uGlassDeep:{value:0},uHudY:{value:9},uBoardR:{value:8},tRays:{value:null},uRays:{value:0},uMoonG:{value:new d(.5,.5,0)},uMoonA:{value:1},uMoonL:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Ne}),this.grade.enabled=!1,this.gradeOn=i,this.fast=i&&r===`low`&&U(),this.fast){this.bloom.enabled=!1,Object.assign(this.grade.uniforms,{tBloom:{value:null},tBloom2:{value:null},tBloom3:{value:null},uBloomTexel:{value:new C(1,1)},uBloomStr:{value:0},tBloomSum:{value:null},uBloomSumOn:{value:0}});let n={type:b,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:t,magFilter:t};this.brightRT=new a(4,4,n),this.bloomRT2=new a(4,4,n),this.bloomRT3=new a(4,4,n);let r=new u({uniforms:{tSrc:{value:null},uTexel:{value:new C(1,1)},uK:{value:1}},vertexShader:X,fragmentShader:We,depthTest:!1,depthWrite:!1}),i=new e(new s(2,2),r);i.frustumCulled=!1;let o=new p;o.add(i),this.boxDown={scene:o,mat:r};let c=new u({uniforms:{tSrc:{value:null},uTexel:{value:new C(1,1)},uThr:{value:.38}},vertexShader:X,fragmentShader:Ue,depthTest:!1,depthWrite:!1}),l=new e(new s(2,2),c);l.frustumCulled=!1;let d=new p;d.add(l),this.bright={scene:d,mat:c},this.bloomSumRT=new a(4,4,n);let f=this.grade.uniforms,m=new u({uniforms:{tBloom:f.tBloom,tBloom2:f.tBloom2,tBloom3:f.tBloom3,uBloomTexel:f.uBloomTexel,uBloomStr:f.uBloomStr},vertexShader:X,fragmentShader:Me,depthTest:!1,depthWrite:!1}),h=new e(new s(2,2),m);h.frustumCulled=!1;let g=new p;g.add(h),this.bloomSum={scene:g,mat:m}}this.composer.renderToScreen=!1;let c=i?new u({uniforms:this.grade.uniforms,vertexShader:X,fragmentShader:Ne,depthTest:!1,depthWrite:!1,defines:this.fast?{FAST_BLOOM:1}:{}}):new u({uniforms:{tSrc:{value:null}},vertexShader:X,fragmentShader:Ge,depthTest:!1,depthWrite:!1}),l=new e(new s(2,2),c);l.frustumCulled=!1;let f=new p;f.add(l),this.final={scene:f,cam:new v(-1,1,1,-1,0,1),mat:c},this.ok=!0,this.proactive()}catch(e){console.warn(`Dubai world: WebGL unavailable, using Canvas scenery.`,e),this.ok=!1}}add(e,t,n,i,a={},o=0,s=J,c={}){let l=new y;l.setAttribute(`position`,new _(new Float32Array(i*3),3));for(let[e,[t,r]]of Object.entries(n))l.setAttribute(e,new _(t,r));l.boundingSphere=new m(new d,1e6);let f;f=c.sharp?new u({uniforms:{...this.uniforms,...a,...this.sharpU},vertexShader:Be(t,`sharp`),fragmentShader:s===J?pe:s,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:203}):new u({uniforms:{...this.uniforms,...a},vertexShader:t,fragmentShader:s,blending:2,depthTest:!1,depthWrite:!1,transparent:!0});let p=new r(l,f);p.frustumCulled=!1,p.renderOrder=o,(c.sharp?this.sharpScene:this.scene).add(p);let h={geo:l,mat:f,points:p,name:e};if(c.sharp&&c.glow){let e=ze/((c.keep??.2)*Q*Q),n=new u({uniforms:{...this.uniforms,...a},vertexShader:Be(t,`glow`,c.glow,e),fragmentShader:J,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),i=new r(l,n);i.frustumCulled=!1,i.renderOrder=o,this.scene.add(i),h.glow=i}return this.layers.push(h),h}build(){let t=this.quality===`high`,n=Pe(9127),r=new s(2,2),i=t?4:2,a=(1-.5**5)/(1-.5**i),o=new e(r,new u({uniforms:{...this.uniforms,uWellDeep:this.nebDim,uNebHue:this.nebHue,uVort:this.vort,uVortA:this.vortA},vertexShader:X,fragmentShader:me,defines:{FBM_OCT:i,FBM_NORM:a.toFixed(5)},depthTest:!1,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=-10,this.scene.add(o);{let e=t?9e3:4500,r=new Float32Array(e*3),i=new Float32Array(e*4);for(let t=0;t<e;t++){if(r[t*3]=n()*2.7-1.35,r[t*3+1]=n()*2.3-1.05,r[t*3+2]=60+n()*80,n()<.45){let e=n()*2.4-1.2;r[t*3]=e,r[t*3+1]=e*.55+.08+(n()+n()+n()-1.5)*.22}i.set([n(),n(),n(),n()],t*4)}this.add(`stars`,he,{aPos:[r,3],aSeed:[i,4]},e,{uWellDim:{value:.15}},0,J,{sharp:!0,glow:`aSeed.x>.93`,keep:1})}{let r=t?6500:2600,i=new Float32Array(r*3),a=new Float32Array(r*4);for(let e=0;e<r;e++){let t=n()*Math.PI*2,r=n()<.22?.9+n()*.1:Math.sqrt(n()),o=Math.cos(t)*r,s=Math.sin(t)*r,c=Math.max(0,Math.sin(o*5+1)*Math.cos(s*4-.5)*1.3-.2);i.set([o,s,Math.min(1,c)],e*3),a.set([n(),n(),n(),n()],e*4)}this.add(`moon`,ve,{aPos:[i,3],aSeed:[a,4]},r,{},1,J,{sharp:!0});let o=new e(new s(2,2),new u({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,blending:2,transparent:!0,vertexShader:`uniform vec2 uMoonScr,uViewport;uniform vec3 uMoon;varying vec2 vUv;
        void main(){vec2 ext=vec2(uMoon.z*uViewport.y/uViewport.x,uMoon.z)*2.;vec2 p=uMoonScr+position.xy*ext;vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,fragmentShader:`precision highp float;varying vec2 vUv;uniform vec3 uMoon;uniform vec2 uMoonScr;${K}${q}
        void main(){vec2 asp=vec2(uViewport.x/uViewport.y,1.);vec2 m=uMoonScr*.5+.5;vec2 d=(vUv-m)*asp*2./uMoon.z;float r=length(d);
        if(r>2.)discard;
        // The disc itself is composited AFTER the bloom, in the grade pass
        // (a large bright disc in the bloom input would sum every mip into a
        // white sun). Here only the seed of its light: a hot core that the
        // bloom spreads into a soft warm halo, and the near-limb glow.
        float tt=uReduced>.5?0.:uTime;
        float o=max(0.,r-1.);
        vec3 c=vec3(1.,.93,.8)*exp(-r*r*1.8)*mix(.16,.2,uPortrait);
        c+=vec3(1.,.86,.8)*exp(-r*r*.9)*.05; // push 2 polish 2: no limb ring, a soft nacre aura
        float gate=.55+.45*smoothstep(.1,.45,uOpen)+uRelease*.2;
        gl_FragColor=vec4(c*gate*wellMask(),1.);}`}));o.frustumCulled=!1,o.renderOrder=0,o.name=`moonglow`,this.scene.add(o),this.moonGlow=o}{let e=t?[900,1100,1300,1600,2e3]:[550,650,800,1e3,1200],r=e.reduce((e,t)=>e+t,0),i=new Float32Array(r*3),a=new Float32Array(r*4),o=0;for(let t=0;t<5;t++)for(let r=0;r<e[t];r++,o++){let e=n()<.5;i.set([n()*3-1.5,0,4-t],o*3),a.set([n(),e?n()*.015:n()**1.8,n(),n()],o*4)}this.add(`dunes`,ge,{aPos:[i,3],aSeed:[a,4]},r,{},2,J,{sharp:!0,glow:`fract(aSeed.w*13.7)<.12`,keep:.12})}{let e=t?24e3:8e3,r=e*4,o=new Float32Array(r*4),s=new Float32Array(r),c=new Float32Array(r*4),l=()=>(n()+n()+n()+n()-2)*.87,u=0;for(let t=0;t<4;t++){let r=2+t%2,i=2.2+n()*1.4,a=n()*Math.PI*2,d=(e,t)=>{let n=a+e*Math.PI*2/r+t*i;return[Math.cos(n)*t,Math.sin(n)*t*.8]};for(let i=0;i<e;i++,u++){let e,i,a,f;if(n()<.66){let o=Math.floor(n()*r),s=.06+n()**.8*.96,[c,u]=d(o,s),[p,m]=d(o,s+.01),h=-(m-u),g=p-c,_=Math.hypot(h,g)||1;h/=_,g/=_;let v=(.08+.09*Math.sin(s*9+t)**2)*(1.15-s*.5),y=n()<.52,b=y?(n()<.5?-1:1)*v*(1+l()*.09):(n()*2-1)*v*.9;e=c+h*b+l()*.008,i=u+g*b+l()*.008,a=Math.min(.98,s*.45+n()*.55),f=y?.72+n()*.28:n()*.45}else{let t=n()*Math.PI*2,r=n()**.6*1.05;e=Math.cos(t)*r,i=Math.sin(t)*r*.8,a=.3+n()*.68,f=n()*.3}o.set([e,i,14+n()*16+l()*2,a],u*4),s[u]=t,c.set([n(),f,n(),n()],u*4)}}this.add(`nebula`,Se.replace(`for(int i=0;i<3;i++)`,`for(int i=0;i<${i};i++)`).replace(`return v*1.10714`,`return v*${a.toFixed(5)}`),{aPos:[o,4],aSwarm:[s,1],aSeed:[c,4]},r,{uWellDim:{value:0},uWellDeep:this.nebDim,uNebHue:this.nebHue,uVort:this.vort,uNebGain:{value:t?1:1.35}},2,J,{sharp:!0,glow:`fract(aSeed.w*17.31)<.15`,keep:.15})}{let e=t?5200:1900,r=e*3,i=new Float32Array(r*3),a=new Float32Array(r*4),o=()=>(n()+n()+n()+n()-2)*.87;for(let t=0;t<r;t++){let r=n(),s=r<.55?Math.max(-1.1,Math.min(1.1,o()*.42)):r<.85?(n()<.5?-1:1)*(.82+n()*.2):n()*2-1;i.set([n(),s,Math.floor(t/e)],t*3),a.set([n(),n(),n(),n()],t*4)}this.add(`ribbons`,be,{aPos:[i,3],aSeed:[a,4]},r,{uWellDim:{value:0},uRibGain:{value:t?1:1.3}},3,J,{sharp:!0,glow:`fract(aSeed.y*13.1)<.15`,keep:.15})}{let e=t?3e4:14e3,r=new Float32Array(e*3),i=new Float32Array(e*3),a=new Float32Array(e*4),o=Fe(e,n),s=Re(e,Pe(4111));for(let t=0;t<e;t++){r.set([n()*2.6-1.3,n()*2.2-1,10+n()*30],t*3);let e=0,o=0,s=0;for(let t=0;t<50;t++){let t=n()*Math.PI*2,r=Math.sqrt(n());if(e=Math.cos(t)*r,o=Math.sin(t)*r,(e-.42)**2+(o-.18)**2>.72**2&&(s=+(r>.93||(e-.42)**2+(o-.18)**2<.76**2),s||n()<.3))break}i.set([e,o,22+(n()-.5)*2],t*3),a.set([s?1:n()*.3,n(),n(),n()],t*4)}this.add(`swarm`,xe,{aScatter:[r,3],aCrescent:[i,3],aFalcon:[o,4],aFalconP:[s,4],aSeed:[a,4]},e,{uWellDim:{value:.02},uWellDeep:this.falDeep},4,J,{sharp:!0,glow:`fract(aSeed.w*17.31+.2)<.2`,keep:.2})}{let e=[],r=[],i=[],a=[],o=[0,0,1,1],s=(t,n,s,c,l,u,d)=>{e.push(s,c,l,u),r.push(...d),i.push(t,n),a.push(...o)},c=(e,t,r,i,a,c,l,u)=>{o=u;let d=Math.round(26*Math.max(.7,l)),f=Math.round(26*l),p=Math.round(520*l),m=e=>{let t=1-e,n=i*2.2;return[e*e*n*.9+2*e*t*n*.35,-r*e,(.026+.018*e*e)*c]},h=[];for(let e=.05;e<1;e+=.96/d*(1+(n()-.5)*.7))h.push(e);let g=f*d+p;for(let r=0;r<g;r++){let r=.04+n()*.96;if(n()<.4&&h.length){let e=h[Math.floor(n()*h.length)];r=Math.min(1,Math.max(.04,e+(n()+n()-1)*.02+(n()-.5)*.96/d))}let i=(n()-.5)*Math.PI,o=Math.sin(i),[c,l,u]=m(r),f=Math.cos(i)*u*.12;s(e,t,c+o*u+(n()-.5)*u*.08,l-f+(n()-.5)*.004,a+.4,0,[.16+.3*Math.abs(o)**2,n(),o,r*.15])}let _=e<0?1:-1,v=[];for(let e of[-1,1]){let t=e===_?[[72,.34],[44,.5],[18,.56],[-8,.5]]:[[62,.38],[34,.48],[8,.5],[-18,.42]];for(let[r,i]of t)v.push([e,r+(n()-.5)*8,i*(.9+n()*.2)])}for(let[r,i,o]of v){let u=i*Math.PI/180,d=o*c,f=Math.sin(u),p=Math.cos(u),m=.38+.3*p,h=[r*p*d*.55,f*d*.55+.12*d],g=[r*(p*d*.9+.1*d*(1-p)),f*d*.35-m*d],_=e=>{let t=1-e;return[2*t*e*h[0]+e*e*g[0],2*t*e*h[1]+e*e*g[1]]},v=.15*d,y=e=>{let[t,n]=_(Math.max(0,e-.005)),[r,i]=_(Math.min(1,e+.005)),a=r-t,o=i-n,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=-o,l=a;return l>0&&(c=-c,l=-l),[c,l]},b=e=>v*1.5*Math.sin(Math.PI*Math.min(1,e**.6))*(1-e*.45),x=Math.round(200*l),S=Math.round(40*Math.max(.6,l)),C=Math.round(7*l+3);for(let r=0;r<x;r++){let r=1-Math.sqrt(1-n()*.995),[i,o]=_(r);s(e,t,i+(n()-.5)*v*.08,o+(n()-.5)*v*.08,a,1,[.66,n(),0,r])}let w=d*.92/S;for(let r=0;r<S;r++){let i=.06+(r+n()*.6)/S*.92,[o,c]=_(i),[l,u]=y(i),[d,f]=_(Math.max(0,i-.01)),[p,m]=_(Math.min(1,i+.01)),h=p-d,g=m-f,v=Math.hypot(h,g)||1;h/=v,g/=v;for(let r of[!0,!1]){if(n()<.1)continue;let d=b(i)*(r?1:.55)*(.85+n()*.3),f=r?.85:-.6,p=h*.55+l*f,m=g*.55+u*f,_=Math.hypot(p,m)||1;p/=_,m/=_;for(let l=0;l<C;l++){let u=Math.min(1,Math.max(0,(l+n()+(n()-.5)*.9)/C)),f=u*u*d*.3,_=(n()-.5)*w*1.1,v=(n()-.5)*d/C*.8,y=(r?.78:.62)*(1-u*.4)+(u>.82?.1:0);s(e,t,o+p*d*u+h*_-m*v,c+m*d*u-f+g*_+p*v,a,1,[y,n(),u*.6,i])}}}}};c(-.86,-.22,.95,.09,9,.95,t?1:.6,[-.84,1.2,.78,1.26]),c(.9,-.47,.85,-.15,10,.74,t?1:.6,[.86,.62,.6,.73]),c(-.47,-.16,.42,-.07,44,.38,t?.45:.25,[-9,0,.1,.2]),c(.5,-.2,.98,.17,24,.62,t?.55:.3,[9,0,.1,.2]),c(.88,-.34,.95,-.05,9,.9,t?1:.6,[.6,1.33,.5,1.42]);let l=e.length/4,u={aPos:[new Float32Array(e),4],aSeed:[new Float32Array(r),4],aCrown:[new Float32Array(i),2],aCrownP:[new Float32Array(a),4]};this.add(`palms`,_e,u,l,{uMirror:{value:0}},5,J,{sharp:!0,glow:`fract(aSeed.y*13.7)<.2`,keep:.2}),this.add(`palmsReflect`,_e,u,l,{uMirror:{value:1}},2,J,{sharp:!0});let d=t?2600:1600,f=t?1400:900,p=new Float32Array((d+f)*3),m=new Float32Array((d+f)*4);for(let e=0;e<d+f;e++)p.set([n()*2.1-1.05,e<d?0:1,0],e*3),m.set([n(),n(),n(),n()],e*4);this.add(`lagoon`,ye,{aPos:[p,3],aSeed:[m,4]},d+f,{},2,J,{sharp:!0,glow:`aPos.y>.5&&aSeed.z>.6`,keep:.6})}{let e=t?1600:900,r=new Float32Array(e*4);for(let t=0;t<e;t++)r.set([n(),n(),n(),t%16/16+.001],t*4);this.add(`lanterns`,Ee,{aSeed:[r,4]},e,{},6,J,{sharp:!0,glow:`fract(aSeed.y*7.1)<.3`,keep:.6})}{let e=t?6e4:14e3,r=new Float32Array(e*4),i=new Float32Array(e*4);for(let t=0;t<e;t++)r.set([n(),n(),n(),n()],t*4),i.set([n(),n(),n(),n()],t*4);this.add(`peakfill`,Ce,{aSeed:[r,4],aSeed2:[i,4]},e,{uWellDim:{value:0},uWellDeep:{value:.08},uWave:this.waveU,uNebHue:this.nebHue,uPeakLow:{value:+!t}},4,J,{sharp:!0,glow:`fract(aSeed.w*19.3)<.3`,keep:.3})}{let e=t?48:14,r=new Float32Array(e*3),i=new Float32Array(e*4);for(let t=0;t<e;t++)r.set([n()*3-1.5,n()*2.4-1.2,3+n()*1.5],t*3),i.set([n(),n(),n(),t/e],t*4);this.add(`bokeh`,we,{aPos:[r,3],aSeed:[i,4]},e,{},7,Te)}{let e=[];for(let t of[-1,1])for(let r=0;r<3;r++){let i=[],a=.45-r*.42-n()*.08,o=3+Math.floor(n()*3);for(let e=0;e<o;e++)i.push([.12+n()*.76,a,t]),a-=.06+n()*.12;e.push(i)}let r=[],i=[],a=[],o=t?110:60,s=e.reduce((e,t)=>e+t.length-1,0),c=0;for(let t of e)for(let e=0;e<t.length;e++){let l=c/Math.max(1,s);if(r.push(...t[e]),i.push(...t[e]),a.push(0,l,1,n()),e!==t.length-1){for(let s=0;s<o;s++)r.push(...t[e]),i.push(...t[e+1]),a.push((s+n())/o,l,0,n());c++}}let l=a.length/4;this.add(`constellations`,Ae,{aA:[new Float32Array(r),3],aB:[new Float32Array(i),3],aT:[new Float32Array(a),4]},l,{},1,J,{sharp:!0,glow:`aT.z>.5`,keep:1})}{let r=new u({uniforms:{...this.uniforms,...this.sharpU},vertexShader:Ve,fragmentShader:De,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:203,transparent:!0,depthTest:!1,depthWrite:!1}),i=new e(He(),r);this.haloGeo=[i.geometry,new s(2,2)],i.frustumCulled=!1,i.renderOrder=8,i.name=`halo`,this.sharpScene.add(i),this.halo=i;let a=t?1500:650,o=new Float32Array(a*4);for(let e=0;e<a;e++)o.set([n(),n(),n(),n()],e*4);this.add(`sparks`,Oe,{aSeed:[o,4]},a,{uNoBand:{value:1},uWellDim:{value:.04}},9,ke,{sharp:!0}),this.moteN=a}}render(e,t,n,r=e,a=t){if(!this.ok||!this.renderer||!this.composer||this.renderer.getContext().isContextLost())return null;if((r!==this.fw||a!==this.fh)&&(this.fw=r,this.fh=a,this.renderer.setSize(r,a,!1)),e!==this.w||t!==this.h){if(this.w=e,this.h=t,this.composer.setSize(e,t),this.chainOk=!1,this.rays?.setSize(e,t),this.quality===`low`&&this.bloom?.setSize(Math.round(e/2),Math.round(t/2)),this.brightRT){let n=Math.max(4,Math.round(e/4)),r=Math.max(4,Math.round(t/4));this.brightRT.setSize(n,r),this.bloomRT2?.setSize(Math.max(2,Math.round(n/4)),Math.max(2,Math.round(r/4))),this.bloomRT3?.setSize(Math.max(2,Math.round(n/8)),Math.max(2,Math.round(r/8))),this.bloomSumRT?.setSize(n*2,r*2),this.grade.uniforms.uBloomTexel.value.set(1/n,1/r),this.bright.mat.uniforms.uTexel.value.set(1/e,1/t)}this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}let o=this.uniforms,s=Math.tan(i.degToRad(this.camera.fov/2));o.uFrame.value.set(s*this.camera.aspect,s),o.uViewport.value.set(e,t),o.uPx.value=t/1e3*(t>e?1:1.25),this.sharpU.uPx.value=a/1e3*(a>r?1:1.25),this.sharpU.uViewport.value.set(r,a),o.uTime.value=n.reduced?0:n.music?n.music.warp:n.time,o.uBeat.value=n.reduced?0:n.beat,o.uOpen.value=n.open,o.uReveal.value=n.reveal,o.uGold.value=n.gold,o.uRelease.value=n.release;{let e=this.drive,t=e.t<0||n.time<e.t?1:Math.max(0,Math.min(.25,n.time-e.t));e.t=n.time;let r=(n,r)=>{let i=r>e[n]?.09:.45;return e[n]+=(r-e[n])*(t>=1?1:1-Math.exp(-t/i)),e[n]};o.uBass.value=r(`bass`,n.bass),o.uHigh.value=r(`high`,n.high),o.uEnergy.value=r(`energy`,n.energy),o.uPulse.value=r(`pulse`,n.pulse),o.uHit.value=r(`hit`,n.hit)}{let e=n.reduced?null:n.music??null;o.uKick.value=e?e.kick:0,o.uSnare.value=e?e.snare:0,o.uHat.value=e?e.hat:0,o.uDown.value=e?e.down:0,o.uForm.value=e?e.form:1,o.uScat.value=e?e.scat:0,o.uSecT.value=e?e.secT:0,o.uHold.value=e?e.hold:0,o.uSlam.value=e?e.slam:0,o.uFill.value=e?e.fill:0,o.uBusy.value=e?e.busy:0;let t=o.uRip.value;for(let r=0;r<4;r++){let i=e?n.ripples?.[r]:void 0;i?t[r].set(i.x*2-1,1-i.y*2,i.age,i.power):t[r].set(0,0,9,0)}}o.uReduced.value=+!!n.reduced;let c=t>e,l=n.board,u=e/t,f=t/1920;o.uPortrait.value=+!!c,o.uQuiet.value=+!!n.quiet;let p=n.view??{x0:0,y0:0,x1:1,y1:1};o.uView.value.set(p.x0*2-1,p.x1*2-1,1-p.y1*2,1-p.y0*2),o.uExcl.value=l?1-p.y0*2-.22*(p.y1-p.y0)*2:9,o.uHalo.value=l?n.halo??Math.max(0,Math.min(1,n.gold*n.open))*+!n.quiet:0,o.uHaloAge.value=n.haloAge??1,o.uOpenTop.value=+!!l?.open,o.uBoardR.value=l?(l.r??8/1080)*e:8*f,this.sharpU.uBoardR.value=l?(l.r??8/1080)*r:8*a/1920;let m=l&&!n.quiet&&!n.reduced?Math.max(0,Math.min(1,(n.gold-.3)/.4))*Math.min(1,n.open/.5):0;o.uMotes.value=m,o.uMoteFrac.value=m*Math.min(1,137.6/this.moteN);let h=o.uHalo.value>.003||m>.003,g=this.layers.find(e=>e.name===`bokeh`);g&&(g.points.visible=!this.lite&&!this.debugHidden.has(`bokeh`));{let e=this.layers.find(e=>e.name===`ribbons`);if(e){let t=!(this.lite&&c&&l)&&!this.debugHidden.has(`ribbons`);e.points.visible=t,e.glow&&(e.glow.visible=t)}}this.halo&&(this.halo.visible=h&&!this.debugHidden.has(`halo`));let _=this.layers.find(e=>e.name===`sparks`);_&&(_.points.visible=h&&!this.debugHidden.has(`sparks`));let v=o.uMoon.value;{let e=!(c&&l)&&!this.debugHidden.has(`moon`);this.moonGlow&&(this.moonGlow.visible=e);let t=this.layers.find(e=>e.name===`moon`);t&&(t.points.visible=e,t.glow&&(t.glow.visible=e));for(let e of[`palms`,`palmsReflect`]){let t=this.layers.find(t=>t.name===e),n=!(c&&l&&e===`palmsReflect`)&&!this.debugHidden.has(e);t&&(t.points.visible=n,t.glow&&(t.glow.visible=n))}}if(c&&l){let n=(p.x1-l.x1)*e,r=Math.max(26*f,Math.min(70*f,n*.28)),i=l.x1*e+Math.max(n*.58,60*f+r),a=l.y0*t+(l.y1-l.y0)*t*.2;v.set(i/e*2-1,1-a/t*2,r/(t/2))}else if(c)v.set(.55,.45,.065);else{let e=n.reduced?0:n.time,t=n.reduced||n.quiet?0:.5+.5*Math.cos(Math.PI*2*(n.beat/16)),r=.13*(.82+.14*Math.min(1,n.open)+.14*n.gold+.02*n.gold*t);v.set(.7+.03*Math.sin(e*Math.PI*2/52),.55+.05*(1-Math.min(1,n.open))+.015*Math.sin(e*Math.PI*2/71),r)}let y=o.uFalcon.value,b=o.uFalconPose.value,x=o.uCres.value,S=o.uFalconDir.value;if(l){let r=l.x0*2-1,i=l.x1*2-1,a=p.x0*2-1,s=p.x1*2-1,d=r-.5,f=[[a-.55,.38],[a+.1,.5],[d-.12,.5],[d,.48]],m=[[d,.48],[d+.3,.47],[i+.25,.58],[s+.75,.5]],h=n.reduced?.35:Math.min(1.06,((n.beat-126)%32+32)%32/30),g=e=>e*e*(3-2*e),_=e=>{let t=e<.7?f:m,n=e<.7?e/.7:(e-.7)/.3,r=g(Math.min(1,n)),i=1-r;return[i*i*i*t[0][0]+3*i*i*r*t[1][0]+3*i*r*r*t[2][0]+r*r*r*t[3][0],i*i*i*t[0][1]+3*i*i*r*t[1][1]+3*i*r*r*t[2][1]+r*r*r*t[3][1]]},[v,C]=_(h),[w,T]=_(Math.min(1.06,h+.01)),E=T-C,D=w-v,O=n.reduced?0:n.time;if(c){let r=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},i=(p.x1-p.x0)*e,a=(p.y1-p.y0)*t,s=a/1920,c=p.y0*t,u=l.y0*t,d=16*s,f=10*s,m=c+.12*a,h=p.y0*t+V.hudY*a+95*s,g=Math.max(60*s,Math.min(.235*i,(u-8*s-m)/.62)),_=2*g/t,v=Math.max(h+60*s,u-8*s-.13*g),x=.45*g;o.uFalconSq.value=1;let C=t=>t/e*2-1,w=e=>1-e/t*2;o.uHudTxt.value.set(Math.abs(C(p.x0*e+.262*i+18*s)),w(c+.03*a-18*s),w(c+.122*a+18*s),24*s/t*2);let T=p.x0*e+V.hudX*i,E=p.y0*t+V.hudY*a-52*s,D=132*s,k=150*s;o.uComp.value.set(T/e*2-1,1-E/t*2,D/e*2,k/t*2),o.uHeroSky.value=1;let A=Math.max(p.x0*e+x+d+f,p.x0*e+.27*i),j=p.x0*e+p.x1*e-A,M=Math.floor((n.beat-128)/32),N=n.reduced?8:((n.beat-128)%32+32)%32,P=n.reduced||M===M,F=n.reduced?1:r(N/3),ee=n.reduced?0:r((N-29.8)/2),I=n.music&&!n.reduced?.08+.92*n.music.form:F*(1-ee);o.uFalconSpread.value=1-I,o.uFalconFlip.value=P?-1:1;let L=n.reduced?0:f*Math.sin(Math.PI*2*N/32-Math.PI/2),R=P?A+L:j-L,z=v+(n.reduced?0:4*s*Math.sin(O*.41));this.uniforms.uFalconA.value=n.reduced?1:.15+.85*I;let B=n.reduced?0:.03*Math.sin(O*.29)+(P?-1:1)*.03*Math.cos(Math.PI*2*N/32);y.set(R/e*2-1,1-z/t*2,_),b.set(.05,0),S.set(Math.cos(B),Math.sin(B))}else{let e=Math.max(-.25,Math.min(.25,-D*6))+Math.max(-.1,Math.min(.1,E*4))+Math.sin(O*.4)*.03;y.set(v,C,.27*u/1.05),b.set(-.01,0),S.set(Math.cos(e),Math.sin(e)),o.uHeroSky.value=0,o.uFalconSq.value=1,o.uFalconFlip.value=1,o.uFalconSpread.value=0,o.uHudTxt.value.set(9,9,9,0)}x.set(0,c?1-2*(l.y0+(l.y1-l.y0)*.3)+.04:.6,c?.95*u:Math.min(u*.8,.5))}else y.set(0,.1,Math.min(u*.62,.78)),b.set(.03,0),S.set(Math.cos(.04),Math.sin(.04)),o.uHeroSky.value=0,o.uFalconSq.value=1,o.uFalconFlip.value=1,o.uFalconSpread.value=0,o.uHudTxt.value.set(9,9,9,0),x.set(0,.6,Math.min(u*.8,.5));let C=o.uNeb.value,w=n.reduced?0:n.time;{let e=new d(1,.8,.55),t=new d(1,.8,.7),r=new d(.66,.62,1),i=Math.max(0,Math.min(1,(n.gold-.15)/.5)),a=n.reduced?0:Math.max(0,Math.min(1,(n.beat-128)/2));if(this.nebHue.value.copy(e).lerp(t,i).lerp(r,i*a*a*(3-2*a)),n.music&&!n.reduced){let e=n.music,t=Math.floor(e.songBeat/4),r=e.secIdx===0?[1,.8,.55]:e.secIdx===1?[.6,.95,.78]:e.secIdx===2?[.7,.66,1]:e.secIdx===3?t<24?[.5,.48,.95]:[1,.74,.5]:e.secIdx===4?t<32?[1,.8,.7]:t<36?[.66,.62,1]:[.6,.95,.76]:[1,.82,.58],i=this.hueS,a=i.t<0?1:Math.max(0,Math.min(1,n.time-i.t));i.t=n.time;let o=i.t0?1-Math.exp(-a/.18):1;i.t0=!0,i.v[0]+=(r[0]-i.v[0])*o,i.v[1]+=(r[1]-i.v[1])*o,i.v[2]+=(r[2]-i.v[2])*o,this.nebHue.value.set(i.v[0],i.v[1],i.v[2])}this.nebHue.value.lerp(new d(1,.8,.55),Math.min(1,n.release*1.3)),this.vortA.value=0,this.falDeep.value=0,this.nebDim.value=0}if(l&&c){let e=l.x0*2-1,t=l.x1*2-1,n=1-2*l.y1,r=1-2*l.y0,i=(e+t)/2,a=(n+r)/2,o=(r-n)/2,s=e=>[Math.sin(w*.021+e*1.7)*.03,Math.cos(w*.017+e*2.3)*.03],c=s(0),u=s(1),d=s(2),f=s(3);C[0].set(i+c[0],a+o*.05+c[1],o*1.15,.4+w*.004),C[1].set(i+u[0],a-o*.1+u[1],o*.95,2.1-w*.003),C[2].set(e-.02+d[0],a+o*.25+d[1],o*.5,4),this.vort.value[0].copy(C[0]),this.vort.value[1].copy(C[1]),C[3].set(t+.02+f[0],a-o*.45+f[1],o*.45,5.3)}else if(l){let e=l.x0*2-1,t=l.x1*2-1,n=1-2*l.y1,r=1-2*l.y0,i=c?.5:.62,a=c?.02:.32,o=e=>[Math.sin(w*.021+e*1.7)*.04,Math.cos(w*.017+e*2.3)*.05],s=o(0),u=o(1),d=o(2),f=o(3);C[0].set(e-a+s[0],r-(r-n)*(c?.42:.22)+s[1],i,.4),C[1].set(t+a+u[0],n+(r-n)*(c?.18:.3)+u[1],i*1.05,2.1),c?C[2].set(e-a+d[0],n+(r-n)*.3+d[1],i*.85,4):C[2].set(.15+d[0],n-.2+d[1],i*.9,4),C[3].set(t+a*.6+f[0],c?r-(r-n)*.64+f[1]:r-.05+f[1],i*(c?.7:.8),5.3)}else C[0].set(-.78,.5,.5,.4),C[1].set(.8,-.45,.55,2.1),C[2].set(-.45,-.8,.45,4),C[3].set(.25,.88,.35,5.3);let T=o.uDune.value;if(c&&l){let e=1-2*l.y1-.05,t=-.99;o.uLagoon.value=e,T.set(t,(e-.05-t)/4,.28)}else o.uLagoon.value=9,T.set(-.74,.06,1);o.uBoard.value.set(l?l.x0:-1,l?1-l.y1:-1,l?l.x1:-1,l?1-l.y0:-1);{let e=l?n.field:null,t=o.uStack.value;if(e&&e.n>0&&e.n<=16){o.uField.value.set(e.x0,1-e.y1,e.x1,1-e.y0);for(let n=0;n<16;n++)t[n]=n<e.n?e.tops[n]:1;o.uStackN.value=e.n,o.uStackR.value=e.rows}else o.uStackN.value=0}o.uWellDim.value=.02;let E=o.uTraces.value;for(let e=0;e<16;e++){let t=n.traces[e];t?E[e%16].set(t.x,t.y,t.age,n.quiet?0:t.weight):E[e].set(0,0,9,0)}{let e=null;for(let t of n.traces)(!e||t.age<e.age)&&(e=t);let t=this.waveU.value;if(e&&l&&e.age<1.4&&!n.quiet){let n=l.x0*2-1,r=l.x1*2-1,i=1-2*l.y0,a=1-2*l.y1;t.set(n+(r-n)*e.x,i+(a-i)*e.y,e.age,.7+.3*(e.weight-1))}else t.set(0,0,9,0)}let D=n.reduced?0:n.time,O=Math.sin(D*Math.PI*2/28),k=Math.sin(D*Math.PI*2/37+1),A=n.music&&!n.reduced?-(.5*n.music.down+.3*n.music.kick+1.4*n.music.slam):0;this.camera.position.set(O*.34,k*.2,A),this.camera.lookAt(O*.3,k*.18,-50);{let e=o.uFrame.value,t=o.uMoon.value;this.camera.updateMatrixWorld();let r=this.tmpV.set(t.x*70*e.x,(t.y-.06*n.release)*70*e.y,-70).project(this.camera);o.uMoonScr.value.set(r.x,r.y)}if(this.bloom&&(this.bloom.strength=Math.min(.85+.15*n.gold,.5+n.gold*.3+n.open*.15+n.release*.2+(n.quiet?0:this.drive.bass*.06+this.drive.pulse*.03+(n.music?.06*n.music.kick+.05*n.music.down:0))),this.bloom.radius=.6,this.bloom.threshold=.38),this.rays){let e=this.rays.uniforms,t=o.uMoonScr.value,r=o.uMoon.value.z;e.uLight.value.set(t.x*.5+.5,t.y*.5+.5),e.uR.value=r/2,e.uTime.value=D,e.uReduced.value=+!!n.reduced,e.uPortrait.value=+!!c,e.uBoard.value.copy(o.uBoard.value),e.uTaps.value=this.quality===`low`||o.uLod.value>0?8:16;let i=(.3+.7*Math.max(0,Math.min(1,this.drive.energy)))*(.35+.4*Math.min(1,n.open)+.35*n.gold)*(1-n.release*.4)*(n.quiet?.45:1);n.reduced&&(i=.3),c&&l&&(i=0),i=0,this.debugHidden.has(`rays`)&&(i=0),e.uAmt.value=i,this.rays.enabled=i>=.05,this.grade&&(this.grade.uniforms.uRays.value=+(i>=.05),this.grade.uniforms.tRays.value=this.rays.target.texture)}if(this.grade){this.grade.uniforms.uTime.value=D,this.grade.uniforms.uViewport.value.set(r,a),this.grade.uniforms.uBlack.value=.018+.036*n.gold,this.grade.uniforms.uGlassDeep.value=this.nebDim.value,this.grade.uniforms.uBoard.value.copy(o.uBoard.value),this.grade.uniforms.uBoardR.value=o.uBoardR.value,this.grade.uniforms.uHudY.value=l?o.uExcl.value*.5+.5:9;{let e=o.uMoonScr.value,t=o.uMoon.value.z,r=!this.debugHidden.has(`moon`)&&this.moonGlow?.visible!==!1;this.grade.uniforms.uMoonG.value.set(e.x*.5+.5,e.y*.5+.5,r?t/2:0);let i=Math.max(0,Math.min(1,(n.gold-.45)/.5)),a=i*i*(3-2*i)*(1-n.release);this.grade.uniforms.uMoonA.value=(.78+.22*Math.min(1,n.open/.45)+n.release*.1)*(l?1:.96)*(c?1:1-.7*a),this.grade.uniforms.uMoonL.value=c&&l?.72:.9}}this.adaptQuality(n.reduced),this.bloomTier(this.quality===`low`||this.uniforms.uLod.value>0);for(let e of fe)e(this.scene,this.uniforms,n);this.frameN++;let j=this.halfRate&&!this.debugFull&&this.chainOk,M=!j||n.time<this.chainT||n.time-this.chainT>=.045,N=G(),P=de()&&!N;if(M&&j&&P&&n.time>=this.chainT&&n.time-this.chainT<.09&&(M=!1),M&&(this.composer.render(),this.chainOk=!0,this.chainT=n.time,this.fast&&this.bright&&this.brightRT&&this.bloomUser)){let e=this.renderer;if(this.bright.mat.uniforms.tSrc.value=this.composer.readBuffer.texture,this.bright.mat.uniforms.uThr.value=this.bloom?.threshold??.38,e.setRenderTarget(this.brightRT),e.render(this.bright.scene,this.final.cam),this.boxDown&&this.bloomRT2&&this.bloomRT3){let t=this.boxDown.mat.uniforms;if(t.tSrc.value=this.brightRT.texture,t.uTexel.value.set(1/this.brightRT.width,1/this.brightRT.height),t.uK.value=1,e.setRenderTarget(this.bloomRT2),e.render(this.boxDown.scene,this.final.cam),t.tSrc.value=this.bloomRT2.texture,t.uTexel.value.set(1/this.bloomRT2.width,1/this.bloomRT2.height),t.uK.value=.5,e.setRenderTarget(this.bloomRT3),e.render(this.boxDown.scene,this.final.cam),this.bloomSum&&this.bloomSumRT&&!G()){let t=this.grade.uniforms;t.tBloom.value=this.brightRT.texture,t.tBloom2.value=this.bloomRT2.texture,t.tBloom3.value=this.bloomRT3.texture,e.setRenderTarget(this.bloomSumRT),e.render(this.bloomSum.scene,this.final.cam),this.sumOk=!0}else this.sumOk=!1}}if(this.fast&&this.grade&&(this.grade.uniforms.tBloom.value=this.brightRT?.texture??null,this.grade.uniforms.tBloom2.value=this.bloomRT2?.texture??null,this.grade.uniforms.tBloom3.value=this.bloomRT3?.texture??null,this.grade.uniforms.uBloomStr.value=this.bloomUser?this.bloom?.strength??0:0,this.grade.uniforms.tBloomSum.value=this.bloomSumRT?.texture??null,this.grade.uniforms.uBloomSumOn.value=this.sumOk&&!G()?1:0),this.final){let e=this.renderer,t=e.autoClear;this.gradeOn?this.final.mat.uniforms.tDiffuse.value=this.composer.readBuffer.texture:this.final.mat.uniforms.tSrc.value=this.composer.readBuffer.texture,e.setRenderTarget(null),e.autoClear=!1,e.render(this.final.scene,this.final.cam),e.render(this.sharpScene,this.camera),e.autoClear=t}return this.canvas}bloomLite=!1;gradeOn=!0;fast=!1;brightRT;bloomRT2;bloomRT3;boxDown;bloomSum;bloomSumRT;sumOk=!1;bright;bloomUser=!0;frameN=0;chainT=-1;chainOk=!1;halfRate=!1;debugFull=!1;bloomTier(e){let t=this.bloom;if(!t||e===this.bloomLite||!t.bloomTintColors)return;this.bloomLite=e,t.nMips=e?3:5;let n=e?1.25:1;t.bloomTintColors.forEach((t,r)=>t.setScalar(r<3?n:+!e));let r=t.compositeMaterial?.uniforms?.bloomTintColors;r&&(r.value=t.bloomTintColors)}perf={last:0,win:[],lod:0,calm:0,drops:0,gpuSeen:0,first:!0,lodT:0};get lite(){return this.perf.lod>0}proactive(){this.quality===`low`&&U()&&(this.perf.lod=.5,this.perf.first=!1,this.uniforms.uLod.value=.5)}adaptQuality(e){let t=this.perf,n=typeof performance<`u`?performance.now():0,r=globalThis.__dubaiWorldGpuMs,i=-1,a=t.first?19:22;if(r&&r.length>t.gpuSeen?(i=r[r.length-1],t.gpuSeen=r.length,a=8):t.last>0&&n-t.last<100&&(i=n-t.last),t.last=n,i>=0&&t.win.push(i),t.win.length>=(t.first?40:90)){t.first=!1;let e=[...t.win].sort((e,t)=>e-t)[Math.floor(t.win.length*.95)];t.win.length=0,e>a&&t.lod===0?(t.lod=.5,t.calm=0,t.drops++):t.lod>0&&t.drops<2&&e<a*.7?++t.calm>=12&&(t.lod=0,t.calm=0):t.calm=0}let o=e?0:t.lod,s=this.uniforms.uLod.value,c=t.lodT>0?Math.min(1,Math.max(0,n-t.lodT)/1e3):1;t.lodT=n,this.uniforms.uLod.value=e?o:s+Math.sign(o-s)*Math.min(Math.abs(o-s),c*.5)}timer;gpuBegin(e){if(!(typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext))return null;this.timer||={ext:e.getExtension(`EXT_disjoint_timer_query_webgl2`),pending:[]};let t=this.timer;if(!t.ext)return null;for(let n=t.pending.length-1;n>=0;n--){let r=t.pending[n];if(e.getQueryParameter(r,e.QUERY_RESULT_AVAILABLE)){if(!e.getParameter(t.ext.GPU_DISJOINT_EXT)){let t=globalThis;(t.__dubaiWorldGpuMs??=[]).push(e.getQueryParameter(r,e.QUERY_RESULT)/1e6),t.__dubaiWorldGpuMs.length>2e3&&t.__dubaiWorldGpuMs.shift()}e.deleteQuery(r),t.pending.splice(n,1)}}if(t.pending.length>6)return null;let n=e.createQuery();return n?(e.beginQuery(t.ext.TIME_ELAPSED_EXT,n),n):null}gpuEnd(e,t){e.endQuery(this.timer.ext.TIME_ELAPSED_EXT),this.timer.pending.push(t)}debugHidden=new Set;debugLayers(e,t=!0){this.debugHidden=new Set(e?[`halo`,`sparks`,`rays`,...this.layers.map(e=>e.name)].filter(t=>!e.includes(t)):[]);for(let t of this.layers)t.points.visible=!e||e.includes(t.name),t.glow&&(t.glow.visible=t.points.visible);this.halo&&(this.halo.visible=!e||e.includes(`halo`)),this.moonGlow&&(this.moonGlow.visible=!e||e.includes(`moon`)||e.includes(`moonglow`)),this.bloomUser=t,this.bloom&&(this.bloom.enabled=t&&!this.fast)}dispose(){for(let e of this.layers)e.geo.dispose(),e.mat.dispose(),(e.glow?.material)?.dispose();this.final?.mat.dispose(),this.brightRT?.dispose(),this.bright?.mat.dispose(),this.bloomRT2?.dispose(),this.bloomRT3?.dispose(),this.boxDown?.mat.dispose(),this.bloomSumRT?.dispose(),this.bloomSum?.mat.dispose(),this.rays?.dispose(),this.composer?.dispose(),this.renderer?.dispose()}};export{U as a,z as c,ne as d,re as f,G as i,B as l,se as m,fe as n,te as o,ie as p,ue as r,R as s,Ke as t,V as u};