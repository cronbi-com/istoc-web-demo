import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.BtYpAJzN.js";var n=e(t());function r(e){var t,n,i=``;if(typeof e==`string`||typeof e==`number`)i+=e;else if(typeof e==`object`){if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=r(e[t]))&&(i&&(i+=` `),i+=n)}else for(n in e)e[n]&&(i&&(i+=` `),i+=n)}return i}function i(){for(var e,t,n=0,i=``,a=arguments.length;n<a;n++)(e=arguments[n])&&(t=r(e))&&(i&&(i+=` `),i+=t);return i}var a=n.createContext({}),o=`data-rc-order`,s=`data-rc-priority`,c=`rc-util-key`,l=new Map;function u(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}function d({mark:e}={}){return e?e.startsWith(`data-`)?e:`data-${e}`:c}function f(e){return e.attachTo?e.attachTo:document.querySelector(`head`)||document.body}function p(e){return Array.from((l.get(e)||e).children).filter(e=>e.tagName===`STYLE`)}function m(e,t={}){if(!u())return null;let{csp:n,prepend:r,priority:i=0}=t,a=function(e){return e===`queue`?`prependQueue`:e?`prepend`:`append`}(r),c=a===`prependQueue`,l=document.createElement(`style`);l.setAttribute(o,a),c&&i&&l.setAttribute(s,`${i}`),n?.nonce&&(l.nonce=n.nonce),l.innerHTML=e;let d=f(t),{firstChild:m}=d;if(r){if(c){let e=(t.styles||p(d)).filter(e=>{if(![`prepend`,`prependQueue`].includes(e.getAttribute(o)))return!1;let t=Number(e.getAttribute(s)||0);return i>=t});if(e.length)return d.insertBefore(l,e[e.length-1].nextSibling),l}d.insertBefore(l,m)}else d.appendChild(l);return l}function h(e,t={}){let{styles:n}=t;return(n||=p(f(t))).find(n=>n.getAttribute(d(t))===e)}function g(e,t,n={}){if(!u())return null;let r=f(n),i=p(r),a={...n,styles:i};(function(e,t){let n=l.get(e);if(!n||!function(e,t){if(!e||!t)return!1;if(e.contains)return e.contains(t);let n=t;for(;n;){if(n===e)return!0;n=n.parentNode}return!1}(document,n)){let n=m(``,t);if(!n)return;let{parentNode:r}=n;l.set(e,r),e.removeChild(n)}})(r,a);let o=h(t,a);if(o)return a.csp?.nonce&&o.nonce!==a.csp.nonce&&(o.nonce=a.csp.nonce),o.innerHTML!==e&&(o.innerHTML=e),o;let s=m(e,a);return s?.setAttribute(d(a),t),s}var _={};function v(e,t){(function(e,t){e||_[t]||(_[t]=!0)})(e,`[@ant-design/icons] ${t}`)}function y(e){return typeof e==`object`&&!!e&&typeof e.name==`string`&&typeof e.theme==`string`&&(typeof e.icon==`object`||typeof e.icon==`function`)}function b(e={}){return Object.keys(e).reduce((t,n)=>{let r=e[n];return n===`class`?(t.className=r,delete t.class):(delete t[n],t[function(e){return e.replace(/-(.)/g,(e,t)=>t.toUpperCase())}(n)]=r),t},{})}function x(e,t,r){return r?n.createElement(e.tag,{key:t,...b(e.attrs),...r},(e.children||[]).map((n,r)=>x(n,`${t}-${e.tag}-${r}`))):n.createElement(e.tag,{key:t,...b(e.attrs)},(e.children||[]).map((n,r)=>x(n,`${t}-${e.tag}-${r}`)))}var S=`
.anticon {
  display: inline-flex;
  align-items: center;
  color: inherit;
  font-style: normal;
  line-height: 0;
  text-align: center;
  text-transform: none;
  vertical-align: -0.125em;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.anticon > * {
  line-height: 1;
}

.anticon svg {
  display: inline-block;
  vertical-align: inherit;
}

.anticon::before {
  display: none;
}

.anticon .anticon-icon {
  display: block;
}

.anticon[tabindex] {
  cursor: pointer;
}

.anticon-spin {
  -webkit-animation: loadingCircle 1s infinite linear;
  animation: loadingCircle 1s infinite linear;
}

@-webkit-keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
`,C=e=>{let{csp:t,prefixCls:r,layer:i,zeroRuntime:o}=n.useContext(a),s=S;r&&(s=s.replace(/anticon/g,r)),i&&(s=`@layer ${i} {
${s}
}`),n.useEffect(()=>{if(o)return;let n=function(e){let t=function(e){return e?.getRootNode?.()}(e);return typeof ShadowRoot<`u`&&t instanceof ShadowRoot?t:null}(e.current);g(s,`@ant-design-icons`,{prepend:!i,csp:t,attachTo:n})},[])},w=e=>{let{icon:t,className:r,onClick:i,style:a,primaryColor:o,secondaryColor:s,...c}=e,l=n.useRef(null);if(C(l),v(y(t),`icon should be icon definiton, but got ${typeof t}`),!y(t))return null;let u=t;return x(u.icon,`svg-${u.name}`,{className:r,onClick:i,style:a,"data-icon":u.name,width:`1em`,height:`1em`,fill:`currentColor`,"aria-hidden":`true`,...c,ref:l})};w.displayName=`IconReact`;function T(){return(T=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var E=n.forwardRef((e,t)=>{let{className:r,icon:o,spin:s,rotate:c,tabIndex:l,onClick:u,twoToneColor:d,...f}=e,{prefixCls:p=`anticon`,rootClassName:m}=n.useContext(a);if(v(y(o),`icon should be icon definiton, but got ${typeof o}`),!y(o))return null;let h=i(m,p,{[`${p}-${o.name}`]:!!o.name,[`${p}-spin`]:!!s||o.name===`loading`},r),g=l;g===void 0&&u&&(g=-1);let _=c?{msTransform:`rotate(${c}deg)`,transform:`rotate(${c}deg)`}:void 0;return n.createElement(`span`,T({role:`img`,"aria-label":o.name},f,{ref:t,tabIndex:g,onClick:u,className:h}),n.createElement(w,{icon:o,style:_}))}),D={icon:{tag:`svg`,attrs:{viewBox:`64 64 896 896`,focusable:`false`},children:[{tag:`path`,attrs:{d:`M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z`}}]},name:`right`,theme:`outlined`};function O(){return(O=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var k=n.forwardRef((e,t)=>n.createElement(E,O({},e,{ref:t,icon:D})));export{i,E as n,a as r,k as t};