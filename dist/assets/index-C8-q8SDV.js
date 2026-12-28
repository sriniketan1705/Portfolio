(function(){const S=document.createElement("link").relList;if(S&&S.supports&&S.supports("modulepreload"))return;for(const A of document.querySelectorAll('link[rel="modulepreload"]'))X(A);new MutationObserver(A=>{for(const Q of A)if(Q.type==="childList")for(const se of Q.addedNodes)se.tagName==="LINK"&&se.rel==="modulepreload"&&X(se)}).observe(document,{childList:!0,subtree:!0});function h(A){const Q={};return A.integrity&&(Q.integrity=A.integrity),A.referrerPolicy&&(Q.referrerPolicy=A.referrerPolicy),A.crossOrigin==="use-credentials"?Q.credentials="include":A.crossOrigin==="anonymous"?Q.credentials="omit":Q.credentials="same-origin",Q}function X(A){if(A.ep)return;A.ep=!0;const Q=h(A);fetch(A.href,Q)}})();function Ld(x){return x&&x.__esModule&&Object.prototype.hasOwnProperty.call(x,"default")?x.default:x}var zi={exports:{}},M={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ps;function jd(){if(Ps)return M;Ps=1;var x=Symbol.for("react.element"),S=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),Q=Symbol.for("react.provider"),se=Symbol.for("react.context"),ze=Symbol.for("react.forward_ref"),me=Symbol.for("react.suspense"),Le=Symbol.for("react.memo"),qe=Symbol.for("react.lazy"),ce=Symbol.iterator;function ne(d){return d===null||typeof d!="object"?null:(d=ce&&d[ce]||d["@@iterator"],typeof d=="function"?d:null)}var $e={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},he=Object.assign,J={};function B(d,v,O){this.props=d,this.context=v,this.refs=J,this.updater=O||$e}B.prototype.isReactComponent={},B.prototype.setState=function(d,v){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,v,"setState")},B.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function be(){}be.prototype=B.prototype;function Qe(d,v,O){this.props=d,this.context=v,this.refs=J,this.updater=O||$e}var Oe=Qe.prototype=new be;Oe.constructor=Qe,he(Oe,B.prototype),Oe.isPureReactComponent=!0;var ge=Array.isArray,Ge=Object.prototype.hasOwnProperty,xe={current:null},we={key:!0,ref:!0,__self:!0,__source:!0};function je(d,v,O){var F,V={},W=null,q=null;if(v!=null)for(F in v.ref!==void 0&&(q=v.ref),v.key!==void 0&&(W=""+v.key),v)Ge.call(v,F)&&!we.hasOwnProperty(F)&&(V[F]=v[F]);var Y=arguments.length-2;if(Y===1)V.children=O;else if(1<Y){for(var re=Array(Y),Ye=0;Ye<Y;Ye++)re[Ye]=arguments[Ye+2];V.children=re}if(d&&d.defaultProps)for(F in Y=d.defaultProps,Y)V[F]===void 0&&(V[F]=Y[F]);return{$$typeof:x,type:d,key:W,ref:q,props:V,_owner:xe.current}}function mt(d,v){return{$$typeof:x,type:d.type,key:v,ref:d.ref,props:d.props,_owner:d._owner}}function E(d){return typeof d=="object"&&d!==null&&d.$$typeof===x}function H(d){var v={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(O){return v[O]})}var G=/\/+/g;function Z(d,v){return typeof d=="object"&&d!==null&&d.key!=null?H(""+d.key):v.toString(36)}function it(d,v,O,F,V){var W=typeof d;(W==="undefined"||W==="boolean")&&(d=null);var q=!1;if(d===null)q=!0;else switch(W){case"string":case"number":q=!0;break;case"object":switch(d.$$typeof){case x:case S:q=!0}}if(q)return q=d,V=V(q),d=F===""?"."+Z(q,0):F,ge(V)?(O="",d!=null&&(O=d.replace(G,"$&/")+"/"),it(V,v,O,"",function(Ye){return Ye})):V!=null&&(E(V)&&(V=mt(V,O+(!V.key||q&&q.key===V.key?"":(""+V.key).replace(G,"$&/")+"/")+d)),v.push(V)),1;if(q=0,F=F===""?".":F+":",ge(d))for(var Y=0;Y<d.length;Y++){W=d[Y];var re=F+Z(W,Y);q+=it(W,v,O,re,V)}else if(re=ne(d),typeof re=="function")for(d=re.call(d),Y=0;!(W=d.next()).done;)W=W.value,re=F+Z(W,Y++),q+=it(W,v,O,re,V);else if(W==="object")throw v=String(d),Error("Objects are not valid as a React child (found: "+(v==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":v)+"). If you meant to render a collection of children, use an array instead.");return q}function ht(d,v,O){if(d==null)return d;var F=[],V=0;return it(d,F,"","",function(W){return v.call(O,W,V++)}),F}function Me(d){if(d._status===-1){var v=d._result;v=v(),v.then(function(O){(d._status===0||d._status===-1)&&(d._status=1,d._result=O)},function(O){(d._status===0||d._status===-1)&&(d._status=2,d._result=O)}),d._status===-1&&(d._status=0,d._result=v)}if(d._status===1)return d._result.default;throw d._result}var ae={current:null},C={transition:null},j={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:C,ReactCurrentOwner:xe};function z(){throw Error("act(...) is not supported in production builds of React.")}return M.Children={map:ht,forEach:function(d,v,O){ht(d,function(){v.apply(this,arguments)},O)},count:function(d){var v=0;return ht(d,function(){v++}),v},toArray:function(d){return ht(d,function(v){return v})||[]},only:function(d){if(!E(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},M.Component=B,M.Fragment=h,M.Profiler=A,M.PureComponent=Qe,M.StrictMode=X,M.Suspense=me,M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=j,M.act=z,M.cloneElement=function(d,v,O){if(d==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+d+".");var F=he({},d.props),V=d.key,W=d.ref,q=d._owner;if(v!=null){if(v.ref!==void 0&&(W=v.ref,q=xe.current),v.key!==void 0&&(V=""+v.key),d.type&&d.type.defaultProps)var Y=d.type.defaultProps;for(re in v)Ge.call(v,re)&&!we.hasOwnProperty(re)&&(F[re]=v[re]===void 0&&Y!==void 0?Y[re]:v[re])}var re=arguments.length-2;if(re===1)F.children=O;else if(1<re){Y=Array(re);for(var Ye=0;Ye<re;Ye++)Y[Ye]=arguments[Ye+2];F.children=Y}return{$$typeof:x,type:d.type,key:V,ref:W,props:F,_owner:q}},M.createContext=function(d){return d={$$typeof:se,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},d.Provider={$$typeof:Q,_context:d},d.Consumer=d},M.createElement=je,M.createFactory=function(d){var v=je.bind(null,d);return v.type=d,v},M.createRef=function(){return{current:null}},M.forwardRef=function(d){return{$$typeof:ze,render:d}},M.isValidElement=E,M.lazy=function(d){return{$$typeof:qe,_payload:{_status:-1,_result:d},_init:Me}},M.memo=function(d,v){return{$$typeof:Le,type:d,compare:v===void 0?null:v}},M.startTransition=function(d){var v=C.transition;C.transition={};try{d()}finally{C.transition=v}},M.unstable_act=z,M.useCallback=function(d,v){return ae.current.useCallback(d,v)},M.useContext=function(d){return ae.current.useContext(d)},M.useDebugValue=function(){},M.useDeferredValue=function(d){return ae.current.useDeferredValue(d)},M.useEffect=function(d,v){return ae.current.useEffect(d,v)},M.useId=function(){return ae.current.useId()},M.useImperativeHandle=function(d,v,O){return ae.current.useImperativeHandle(d,v,O)},M.useInsertionEffect=function(d,v){return ae.current.useInsertionEffect(d,v)},M.useLayoutEffect=function(d,v){return ae.current.useLayoutEffect(d,v)},M.useMemo=function(d,v){return ae.current.useMemo(d,v)},M.useReducer=function(d,v,O){return ae.current.useReducer(d,v,O)},M.useRef=function(d){return ae.current.useRef(d)},M.useState=function(d){return ae.current.useState(d)},M.useSyncExternalStore=function(d,v,O){return ae.current.useSyncExternalStore(d,v,O)},M.useTransition=function(){return ae.current.useTransition()},M.version="18.3.1",M}var zs;function As(){return zs||(zs=1,zi.exports=jd()),zi.exports}var fe=As();const a=Ld(fe);var Il={},_i={exports:{}},We={},Ii={exports:{}},Ti={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _s;function Dd(){return _s||(_s=1,(function(x){function S(C,j){var z=C.length;C.push(j);e:for(;0<z;){var d=z-1>>>1,v=C[d];if(0<A(v,j))C[d]=j,C[z]=v,z=d;else break e}}function h(C){return C.length===0?null:C[0]}function X(C){if(C.length===0)return null;var j=C[0],z=C.pop();if(z!==j){C[0]=z;e:for(var d=0,v=C.length,O=v>>>1;d<O;){var F=2*(d+1)-1,V=C[F],W=F+1,q=C[W];if(0>A(V,z))W<v&&0>A(q,V)?(C[d]=q,C[W]=z,d=W):(C[d]=V,C[F]=z,d=F);else if(W<v&&0>A(q,z))C[d]=q,C[W]=z,d=W;else break e}}return j}function A(C,j){var z=C.sortIndex-j.sortIndex;return z!==0?z:C.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var Q=performance;x.unstable_now=function(){return Q.now()}}else{var se=Date,ze=se.now();x.unstable_now=function(){return se.now()-ze}}var me=[],Le=[],qe=1,ce=null,ne=3,$e=!1,he=!1,J=!1,B=typeof setTimeout=="function"?setTimeout:null,be=typeof clearTimeout=="function"?clearTimeout:null,Qe=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Oe(C){for(var j=h(Le);j!==null;){if(j.callback===null)X(Le);else if(j.startTime<=C)X(Le),j.sortIndex=j.expirationTime,S(me,j);else break;j=h(Le)}}function ge(C){if(J=!1,Oe(C),!he)if(h(me)!==null)he=!0,Me(Ge);else{var j=h(Le);j!==null&&ae(ge,j.startTime-C)}}function Ge(C,j){he=!1,J&&(J=!1,be(je),je=-1),$e=!0;var z=ne;try{for(Oe(j),ce=h(me);ce!==null&&(!(ce.expirationTime>j)||C&&!H());){var d=ce.callback;if(typeof d=="function"){ce.callback=null,ne=ce.priorityLevel;var v=d(ce.expirationTime<=j);j=x.unstable_now(),typeof v=="function"?ce.callback=v:ce===h(me)&&X(me),Oe(j)}else X(me);ce=h(me)}if(ce!==null)var O=!0;else{var F=h(Le);F!==null&&ae(ge,F.startTime-j),O=!1}return O}finally{ce=null,ne=z,$e=!1}}var xe=!1,we=null,je=-1,mt=5,E=-1;function H(){return!(x.unstable_now()-E<mt)}function G(){if(we!==null){var C=x.unstable_now();E=C;var j=!0;try{j=we(!0,C)}finally{j?Z():(xe=!1,we=null)}}else xe=!1}var Z;if(typeof Qe=="function")Z=function(){Qe(G)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,ht=it.port2;it.port1.onmessage=G,Z=function(){ht.postMessage(null)}}else Z=function(){B(G,0)};function Me(C){we=C,xe||(xe=!0,Z())}function ae(C,j){je=B(function(){C(x.unstable_now())},j)}x.unstable_IdlePriority=5,x.unstable_ImmediatePriority=1,x.unstable_LowPriority=4,x.unstable_NormalPriority=3,x.unstable_Profiling=null,x.unstable_UserBlockingPriority=2,x.unstable_cancelCallback=function(C){C.callback=null},x.unstable_continueExecution=function(){he||$e||(he=!0,Me(Ge))},x.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):mt=0<C?Math.floor(1e3/C):5},x.unstable_getCurrentPriorityLevel=function(){return ne},x.unstable_getFirstCallbackNode=function(){return h(me)},x.unstable_next=function(C){switch(ne){case 1:case 2:case 3:var j=3;break;default:j=ne}var z=ne;ne=j;try{return C()}finally{ne=z}},x.unstable_pauseExecution=function(){},x.unstable_requestPaint=function(){},x.unstable_runWithPriority=function(C,j){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var z=ne;ne=C;try{return j()}finally{ne=z}},x.unstable_scheduleCallback=function(C,j,z){var d=x.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?d+z:d):z=d,C){case 1:var v=-1;break;case 2:v=250;break;case 5:v=1073741823;break;case 4:v=1e4;break;default:v=5e3}return v=z+v,C={id:qe++,callback:j,priorityLevel:C,startTime:z,expirationTime:v,sortIndex:-1},z>d?(C.sortIndex=z,S(Le,C),h(me)===null&&C===h(Le)&&(J?(be(je),je=-1):J=!0,ae(ge,z-d))):(C.sortIndex=v,S(me,C),he||$e||(he=!0,Me(Ge))),C},x.unstable_shouldYield=H,x.unstable_wrapCallback=function(C){var j=ne;return function(){var z=ne;ne=j;try{return C.apply(this,arguments)}finally{ne=z}}}})(Ti)),Ti}var Is;function Ad(){return Is||(Is=1,Ii.exports=Dd()),Ii.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ts;function Od(){if(Ts)return We;Ts=1;var x=As(),S=Ad();function h(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var X=new Set,A={};function Q(e,t){se(e,t),se(e+"Capture",t)}function se(e,t){for(A[e]=t,e=0;e<t.length;e++)X.add(t[e])}var ze=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),me=Object.prototype.hasOwnProperty,Le=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,qe={},ce={};function ne(e){return me.call(ce,e)?!0:me.call(qe,e)?!1:Le.test(e)?ce[e]=!0:(qe[e]=!0,!1)}function $e(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function he(e,t,n,r){if(t===null||typeof t>"u"||$e(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function J(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var B={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){B[e]=new J(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];B[t]=new J(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){B[e]=new J(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){B[e]=new J(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){B[e]=new J(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){B[e]=new J(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){B[e]=new J(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){B[e]=new J(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){B[e]=new J(e,5,!1,e.toLowerCase(),null,!1,!1)});var be=/[\-:]([a-z])/g;function Qe(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(be,Qe);B[t]=new J(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(be,Qe);B[t]=new J(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(be,Qe);B[t]=new J(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){B[e]=new J(e,1,!1,e.toLowerCase(),null,!1,!1)}),B.xlinkHref=new J("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){B[e]=new J(e,1,!1,e.toLowerCase(),null,!0,!0)});function Oe(e,t,n,r){var l=B.hasOwnProperty(t)?B[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(he(t,n,l,r)&&(n=null),r||l===null?ne(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ge=x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ge=Symbol.for("react.element"),xe=Symbol.for("react.portal"),we=Symbol.for("react.fragment"),je=Symbol.for("react.strict_mode"),mt=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),H=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),it=Symbol.for("react.suspense_list"),ht=Symbol.for("react.memo"),Me=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),C=Symbol.iterator;function j(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,d;function v(e){if(d===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);d=t&&t[1]||""}return`
`+d+e}var O=!1;function F(e,t){if(!e||O)return"";O=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(m){var r=m}Reflect.construct(e,[],t)}else{try{t.call()}catch(m){r=m}e.call(t.prototype)}else{try{throw Error()}catch(m){r=m}e()}}catch(m){if(m&&r&&typeof m.stack=="string"){for(var l=m.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,u=o.length-1;1<=i&&0<=u&&l[i]!==o[u];)u--;for(;1<=i&&0<=u;i--,u--)if(l[i]!==o[u]){if(i!==1||u!==1)do if(i--,u--,0>u||l[i]!==o[u]){var s=`
`+l[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=u);break}}}finally{O=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?v(e):""}function V(e){switch(e.tag){case 5:return v(e.type);case 16:return v("Lazy");case 13:return v("Suspense");case 19:return v("SuspenseList");case 0:case 2:case 15:return e=F(e.type,!1),e;case 11:return e=F(e.type.render,!1),e;case 1:return e=F(e.type,!0),e;default:return""}}function W(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case we:return"Fragment";case xe:return"Portal";case mt:return"Profiler";case je:return"StrictMode";case Z:return"Suspense";case it:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case H:return(e.displayName||"Context")+".Consumer";case E:return(e._context.displayName||"Context")+".Provider";case G:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ht:return t=e.displayName||null,t!==null?t:W(e.type)||"Memo";case Me:t=e._payload,e=e._init;try{return W(e(t))}catch{}}return null}function q(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return W(t);case 8:return t===je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Y(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function re(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ye(e){var t=re(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function kr(e){e._valueTracker||(e._valueTracker=Ye(e))}function Li(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=re(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function xr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function jl(e,t){var n=t.checked;return z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ji(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Y(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Di(e,t){t=t.checked,t!=null&&Oe(e,"checked",t,!1)}function Dl(e,t){Di(e,t);var n=Y(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Al(e,t.type,n):t.hasOwnProperty("defaultValue")&&Al(e,t.type,Y(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ai(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Al(e,t,n){(t!=="number"||xr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Dn=Array.isArray;function sn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Y(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Ol(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(h(91));return z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Oi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(h(92));if(Dn(n)){if(1<n.length)throw Error(h(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Y(n)}}function Mi(e,t){var n=Y(t.value),r=Y(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Fi(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ui(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ml(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ui(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var wr,Bi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(wr=wr||document.createElement("div"),wr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=wr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function An(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var On={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Os=["Webkit","ms","Moz","O"];Object.keys(On).forEach(function(e){Os.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),On[t]=On[e]})});function Hi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||On.hasOwnProperty(e)&&On[e]?(""+t).trim():t+"px"}function Vi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Hi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Ms=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Fl(e,t){if(t){if(Ms[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(h(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(h(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(h(61))}if(t.style!=null&&typeof t.style!="object")throw Error(h(62))}}function Ul(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bl=null;function Hl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vl=null,cn=null,dn=null;function Wi(e){if(e=lr(e)){if(typeof Vl!="function")throw Error(h(280));var t=e.stateNode;t&&(t=$r(t),Vl(e.stateNode,e.type,t))}}function $i(e){cn?dn?dn.push(e):dn=[e]:cn=e}function Qi(){if(cn){var e=cn,t=dn;if(dn=cn=null,Wi(e),t)for(e=0;e<t.length;e++)Wi(t[e])}}function Gi(e,t){return e(t)}function Yi(){}var Wl=!1;function Ki(e,t,n){if(Wl)return e(t,n);Wl=!0;try{return Gi(e,t,n)}finally{Wl=!1,(cn!==null||dn!==null)&&(Yi(),Qi())}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=$r(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(h(231,t,typeof n));return n}var $l=!1;if(ze)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){$l=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{$l=!1}function Fs(e,t,n,r,l,o,i,u,s){var m=Array.prototype.slice.call(arguments,3);try{t.apply(n,m)}catch(y){this.onError(y)}}var Un=!1,Er=null,Sr=!1,Ql=null,Us={onError:function(e){Un=!0,Er=e}};function Bs(e,t,n,r,l,o,i,u,s){Un=!1,Er=null,Fs.apply(Us,arguments)}function Hs(e,t,n,r,l,o,i,u,s){if(Bs.apply(this,arguments),Un){if(Un){var m=Er;Un=!1,Er=null}else throw Error(h(198));Sr||(Sr=!0,Ql=m)}}function Xt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Xi(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ji(e){if(Xt(e)!==e)throw Error(h(188))}function Vs(e){var t=e.alternate;if(!t){if(t=Xt(e),t===null)throw Error(h(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return Ji(l),e;if(o===r)return Ji(l),t;o=o.sibling}throw Error(h(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i){for(u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i)throw Error(h(189))}}if(n.alternate!==r)throw Error(h(190))}if(n.tag!==3)throw Error(h(188));return n.stateNode.current===n?e:t}function Zi(e){return e=Vs(e),e!==null?qi(e):null}function qi(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=qi(e);if(t!==null)return t;e=e.sibling}return null}var bi=S.unstable_scheduleCallback,ea=S.unstable_cancelCallback,Ws=S.unstable_shouldYield,$s=S.unstable_requestPaint,de=S.unstable_now,Qs=S.unstable_getCurrentPriorityLevel,Gl=S.unstable_ImmediatePriority,ta=S.unstable_UserBlockingPriority,Cr=S.unstable_NormalPriority,Gs=S.unstable_LowPriority,na=S.unstable_IdlePriority,Nr=null,gt=null;function Ys(e){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(Nr,e,void 0,(e.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:Js,Ks=Math.log,Xs=Math.LN2;function Js(e){return e>>>=0,e===0?32:31-(Ks(e)/Xs|0)|0}var Pr=64,zr=4194304;function Bn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function _r(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~l;u!==0?r=Bn(u):(o&=i,o!==0&&(r=Bn(o)))}else i=n&~l,i!==0?r=Bn(i):o!==0&&(r=Bn(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-at(t),l=1<<n,r|=e[n],t&=~l;return r}function Zs(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qs(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-at(o),u=1<<i,s=l[i];s===-1?((u&n)===0||(u&r)!==0)&&(l[i]=Zs(u,t)):s<=t&&(e.expiredLanes|=u),o&=~u}}function Yl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ra(){var e=Pr;return Pr<<=1,(Pr&4194240)===0&&(Pr=64),e}function Kl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Hn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-at(t),e[t]=n}function bs(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-at(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function Xl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-at(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var K=0;function la(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var oa,Jl,ia,aa,ua,Zl=!1,Ir=[],Tt=null,Rt=null,Lt=null,Vn=new Map,Wn=new Map,jt=[],ec="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sa(e,t){switch(e){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Rt=null;break;case"mouseover":case"mouseout":Lt=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wn.delete(t.pointerId)}}function $n(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=lr(t),t!==null&&Jl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function tc(e,t,n,r,l){switch(t){case"focusin":return Tt=$n(Tt,e,t,n,r,l),!0;case"dragenter":return Rt=$n(Rt,e,t,n,r,l),!0;case"mouseover":return Lt=$n(Lt,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return Vn.set(o,$n(Vn.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,Wn.set(o,$n(Wn.get(o)||null,e,t,n,r,l)),!0}return!1}function ca(e){var t=Jt(e.target);if(t!==null){var n=Xt(t);if(n!==null){if(t=n.tag,t===13){if(t=Xi(n),t!==null){e.blockedOn=t,ua(e.priority,function(){ia(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Tr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Bl=r,n.target.dispatchEvent(r),Bl=null}else return t=lr(n),t!==null&&Jl(t),e.blockedOn=n,!1;t.shift()}return!0}function da(e,t,n){Tr(e)&&n.delete(t)}function nc(){Zl=!1,Tt!==null&&Tr(Tt)&&(Tt=null),Rt!==null&&Tr(Rt)&&(Rt=null),Lt!==null&&Tr(Lt)&&(Lt=null),Vn.forEach(da),Wn.forEach(da)}function Qn(e,t){e.blockedOn===t&&(e.blockedOn=null,Zl||(Zl=!0,S.unstable_scheduleCallback(S.unstable_NormalPriority,nc)))}function Gn(e){function t(l){return Qn(l,e)}if(0<Ir.length){Qn(Ir[0],e);for(var n=1;n<Ir.length;n++){var r=Ir[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Tt!==null&&Qn(Tt,e),Rt!==null&&Qn(Rt,e),Lt!==null&&Qn(Lt,e),Vn.forEach(t),Wn.forEach(t),n=0;n<jt.length;n++)r=jt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<jt.length&&(n=jt[0],n.blockedOn===null);)ca(n),n.blockedOn===null&&jt.shift()}var pn=ge.ReactCurrentBatchConfig,Rr=!0;function rc(e,t,n,r){var l=K,o=pn.transition;pn.transition=null;try{K=1,ql(e,t,n,r)}finally{K=l,pn.transition=o}}function lc(e,t,n,r){var l=K,o=pn.transition;pn.transition=null;try{K=4,ql(e,t,n,r)}finally{K=l,pn.transition=o}}function ql(e,t,n,r){if(Rr){var l=bl(e,t,n,r);if(l===null)vo(e,t,r,Lr,n),sa(e,r);else if(tc(l,e,t,n,r))r.stopPropagation();else if(sa(e,r),t&4&&-1<ec.indexOf(e)){for(;l!==null;){var o=lr(l);if(o!==null&&oa(o),o=bl(e,t,n,r),o===null&&vo(e,t,r,Lr,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else vo(e,t,r,null,n)}}var Lr=null;function bl(e,t,n,r){if(Lr=null,e=Hl(r),e=Jt(e),e!==null)if(t=Xt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Xi(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Lr=e,null}function pa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Qs()){case Gl:return 1;case ta:return 4;case Cr:case Gs:return 16;case na:return 536870912;default:return 16}default:return 16}}var Dt=null,eo=null,jr=null;function fa(){if(jr)return jr;var e,t=eo,n=t.length,r,l="value"in Dt?Dt.value:Dt.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return jr=l.slice(e,1<r?1-r:void 0)}function Dr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ar(){return!0}function ma(){return!1}function Ke(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ar:ma,this.isPropagationStopped=ma,this}return z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ar)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ar)},persist:function(){},isPersistent:Ar}),t}var fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},to=Ke(fn),Yn=z({},fn,{view:0,detail:0}),oc=Ke(Yn),no,ro,Kn,Or=z({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Kn&&(Kn&&e.type==="mousemove"?(no=e.screenX-Kn.screenX,ro=e.screenY-Kn.screenY):ro=no=0,Kn=e),no)},movementY:function(e){return"movementY"in e?e.movementY:ro}}),ha=Ke(Or),ic=z({},Or,{dataTransfer:0}),ac=Ke(ic),uc=z({},Yn,{relatedTarget:0}),lo=Ke(uc),sc=z({},fn,{animationName:0,elapsedTime:0,pseudoElement:0}),cc=Ke(sc),dc=z({},fn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),pc=Ke(dc),fc=z({},fn,{data:0}),ga=Ke(fc),mc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=gc[e])?!!t[e]:!1}function oo(){return vc}var yc=z({},Yn,{key:function(e){if(e.key){var t=mc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Dr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oo,charCode:function(e){return e.type==="keypress"?Dr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Dr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kc=Ke(yc),xc=z({},Or,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),va=Ke(xc),wc=z({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oo}),Ec=Ke(wc),Sc=z({},fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cc=Ke(Sc),Nc=z({},Or,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pc=Ke(Nc),zc=[9,13,27,32],io=ze&&"CompositionEvent"in window,Xn=null;ze&&"documentMode"in document&&(Xn=document.documentMode);var _c=ze&&"TextEvent"in window&&!Xn,ya=ze&&(!io||Xn&&8<Xn&&11>=Xn),ka=" ",xa=!1;function wa(e,t){switch(e){case"keyup":return zc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ea(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mn=!1;function Ic(e,t){switch(e){case"compositionend":return Ea(t);case"keypress":return t.which!==32?null:(xa=!0,ka);case"textInput":return e=t.data,e===ka&&xa?null:e;default:return null}}function Tc(e,t){if(mn)return e==="compositionend"||!io&&wa(e,t)?(e=fa(),jr=eo=Dt=null,mn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ya&&t.locale!=="ko"?null:t.data;default:return null}}var Rc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Rc[e.type]:t==="textarea"}function Ca(e,t,n,r){$i(r),t=Hr(t,"onChange"),0<t.length&&(n=new to("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Jn=null,Zn=null;function Lc(e){Va(e,0)}function Mr(e){var t=kn(e);if(Li(t))return e}function jc(e,t){if(e==="change")return t}var Na=!1;if(ze){var ao;if(ze){var uo="oninput"in document;if(!uo){var Pa=document.createElement("div");Pa.setAttribute("oninput","return;"),uo=typeof Pa.oninput=="function"}ao=uo}else ao=!1;Na=ao&&(!document.documentMode||9<document.documentMode)}function za(){Jn&&(Jn.detachEvent("onpropertychange",_a),Zn=Jn=null)}function _a(e){if(e.propertyName==="value"&&Mr(Zn)){var t=[];Ca(t,Zn,e,Hl(e)),Ki(Lc,t)}}function Dc(e,t,n){e==="focusin"?(za(),Jn=t,Zn=n,Jn.attachEvent("onpropertychange",_a)):e==="focusout"&&za()}function Ac(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Mr(Zn)}function Oc(e,t){if(e==="click")return Mr(t)}function Mc(e,t){if(e==="input"||e==="change")return Mr(t)}function Fc(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ut=typeof Object.is=="function"?Object.is:Fc;function qn(e,t){if(ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!me.call(t,l)||!ut(e[l],t[l]))return!1}return!0}function Ia(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ta(e,t){var n=Ia(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ia(n)}}function Ra(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ra(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function La(){for(var e=window,t=xr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=xr(e.document)}return t}function so(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Uc(e){var t=La(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ra(n.ownerDocument.documentElement,n)){if(r!==null&&so(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=Ta(n,o);var i=Ta(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Bc=ze&&"documentMode"in document&&11>=document.documentMode,hn=null,co=null,bn=null,po=!1;function ja(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;po||hn==null||hn!==xr(r)||(r=hn,"selectionStart"in r&&so(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),bn&&qn(bn,r)||(bn=r,r=Hr(co,"onSelect"),0<r.length&&(t=new to("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=hn)))}function Fr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var gn={animationend:Fr("Animation","AnimationEnd"),animationiteration:Fr("Animation","AnimationIteration"),animationstart:Fr("Animation","AnimationStart"),transitionend:Fr("Transition","TransitionEnd")},fo={},Da={};ze&&(Da=document.createElement("div").style,"AnimationEvent"in window||(delete gn.animationend.animation,delete gn.animationiteration.animation,delete gn.animationstart.animation),"TransitionEvent"in window||delete gn.transitionend.transition);function Ur(e){if(fo[e])return fo[e];if(!gn[e])return e;var t=gn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Da)return fo[e]=t[n];return e}var Aa=Ur("animationend"),Oa=Ur("animationiteration"),Ma=Ur("animationstart"),Fa=Ur("transitionend"),Ua=new Map,Ba="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function At(e,t){Ua.set(e,t),Q(t,[e])}for(var mo=0;mo<Ba.length;mo++){var ho=Ba[mo],Hc=ho.toLowerCase(),Vc=ho[0].toUpperCase()+ho.slice(1);At(Hc,"on"+Vc)}At(Aa,"onAnimationEnd"),At(Oa,"onAnimationIteration"),At(Ma,"onAnimationStart"),At("dblclick","onDoubleClick"),At("focusin","onFocus"),At("focusout","onBlur"),At(Fa,"onTransitionEnd"),se("onMouseEnter",["mouseout","mouseover"]),se("onMouseLeave",["mouseout","mouseover"]),se("onPointerEnter",["pointerout","pointerover"]),se("onPointerLeave",["pointerout","pointerover"]),Q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Q("onBeforeInput",["compositionend","keypress","textInput","paste"]),Q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wc=new Set("cancel close invalid load scroll toggle".split(" ").concat(er));function Ha(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Hs(r,t,void 0,e),e.currentTarget=null}function Va(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],s=u.instance,m=u.currentTarget;if(u=u.listener,s!==o&&l.isPropagationStopped())break e;Ha(l,u,m),o=s}else for(i=0;i<r.length;i++){if(u=r[i],s=u.instance,m=u.currentTarget,u=u.listener,s!==o&&l.isPropagationStopped())break e;Ha(l,u,m),o=s}}}if(Sr)throw e=Ql,Sr=!1,Ql=null,e}function ee(e,t){var n=t[So];n===void 0&&(n=t[So]=new Set);var r=e+"__bubble";n.has(r)||(Wa(t,e,2,!1),n.add(r))}function go(e,t,n){var r=0;t&&(r|=4),Wa(n,e,r,t)}var Br="_reactListening"+Math.random().toString(36).slice(2);function tr(e){if(!e[Br]){e[Br]=!0,X.forEach(function(n){n!=="selectionchange"&&(Wc.has(n)||go(n,!1,e),go(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Br]||(t[Br]=!0,go("selectionchange",!1,t))}}function Wa(e,t,n,r){switch(pa(t)){case 1:var l=rc;break;case 4:l=lc;break;default:l=ql}n=l.bind(null,t,n,e),l=void 0,!$l||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function vo(e,t,n,r,l){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;i=i.return}for(;u!==null;){if(i=Jt(u),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}u=u.parentNode}}r=r.return}Ki(function(){var m=o,y=Hl(n),k=[];e:{var g=Ua.get(e);if(g!==void 0){var N=to,_=e;switch(e){case"keypress":if(Dr(n)===0)break e;case"keydown":case"keyup":N=kc;break;case"focusin":_="focus",N=lo;break;case"focusout":_="blur",N=lo;break;case"beforeblur":case"afterblur":N=lo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=ha;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=ac;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=Ec;break;case Aa:case Oa:case Ma:N=cc;break;case Fa:N=Cc;break;case"scroll":N=oc;break;case"wheel":N=Pc;break;case"copy":case"cut":case"paste":N=pc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=va}var I=(t&4)!==0,pe=!I&&e==="scroll",p=I?g!==null?g+"Capture":null:g;I=[];for(var c=m,f;c!==null;){f=c;var w=f.stateNode;if(f.tag===5&&w!==null&&(f=w,p!==null&&(w=Mn(c,p),w!=null&&I.push(nr(c,w,f)))),pe)break;c=c.return}0<I.length&&(g=new N(g,_,null,n,y),k.push({event:g,listeners:I}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",g&&n!==Bl&&(_=n.relatedTarget||n.fromElement)&&(Jt(_)||_[wt]))break e;if((N||g)&&(g=y.window===y?y:(g=y.ownerDocument)?g.defaultView||g.parentWindow:window,N?(_=n.relatedTarget||n.toElement,N=m,_=_?Jt(_):null,_!==null&&(pe=Xt(_),_!==pe||_.tag!==5&&_.tag!==6)&&(_=null)):(N=null,_=m),N!==_)){if(I=ha,w="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(I=va,w="onPointerLeave",p="onPointerEnter",c="pointer"),pe=N==null?g:kn(N),f=_==null?g:kn(_),g=new I(w,c+"leave",N,n,y),g.target=pe,g.relatedTarget=f,w=null,Jt(y)===m&&(I=new I(p,c+"enter",_,n,y),I.target=f,I.relatedTarget=pe,w=I),pe=w,N&&_)t:{for(I=N,p=_,c=0,f=I;f;f=vn(f))c++;for(f=0,w=p;w;w=vn(w))f++;for(;0<c-f;)I=vn(I),c--;for(;0<f-c;)p=vn(p),f--;for(;c--;){if(I===p||p!==null&&I===p.alternate)break t;I=vn(I),p=vn(p)}I=null}else I=null;N!==null&&$a(k,g,N,I,!1),_!==null&&pe!==null&&$a(k,pe,_,I,!0)}}e:{if(g=m?kn(m):window,N=g.nodeName&&g.nodeName.toLowerCase(),N==="select"||N==="input"&&g.type==="file")var T=jc;else if(Sa(g))if(Na)T=Mc;else{T=Ac;var R=Dc}else(N=g.nodeName)&&N.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(T=Oc);if(T&&(T=T(e,m))){Ca(k,T,n,y);break e}R&&R(e,g,m),e==="focusout"&&(R=g._wrapperState)&&R.controlled&&g.type==="number"&&Al(g,"number",g.value)}switch(R=m?kn(m):window,e){case"focusin":(Sa(R)||R.contentEditable==="true")&&(hn=R,co=m,bn=null);break;case"focusout":bn=co=hn=null;break;case"mousedown":po=!0;break;case"contextmenu":case"mouseup":case"dragend":po=!1,ja(k,n,y);break;case"selectionchange":if(Bc)break;case"keydown":case"keyup":ja(k,n,y)}var L;if(io)e:{switch(e){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else mn?wa(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(ya&&n.locale!=="ko"&&(mn||D!=="onCompositionStart"?D==="onCompositionEnd"&&mn&&(L=fa()):(Dt=y,eo="value"in Dt?Dt.value:Dt.textContent,mn=!0)),R=Hr(m,D),0<R.length&&(D=new ga(D,e,null,n,y),k.push({event:D,listeners:R}),L?D.data=L:(L=Ea(n),L!==null&&(D.data=L)))),(L=_c?Ic(e,n):Tc(e,n))&&(m=Hr(m,"onBeforeInput"),0<m.length&&(y=new ga("onBeforeInput","beforeinput",null,n,y),k.push({event:y,listeners:m}),y.data=L))}Va(k,t)})}function nr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Hr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Mn(e,n),o!=null&&r.unshift(nr(e,o,l)),o=Mn(e,t),o!=null&&r.push(nr(e,o,l))),e=e.return}return r}function vn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function $a(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var u=n,s=u.alternate,m=u.stateNode;if(s!==null&&s===r)break;u.tag===5&&m!==null&&(u=m,l?(s=Mn(n,o),s!=null&&i.unshift(nr(n,s,u))):l||(s=Mn(n,o),s!=null&&i.push(nr(n,s,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var $c=/\r\n?/g,Qc=/\u0000|\uFFFD/g;function Qa(e){return(typeof e=="string"?e:""+e).replace($c,`
`).replace(Qc,"")}function Vr(e,t,n){if(t=Qa(t),Qa(e)!==t&&n)throw Error(h(425))}function Wr(){}var yo=null,ko=null;function xo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var wo=typeof setTimeout=="function"?setTimeout:void 0,Gc=typeof clearTimeout=="function"?clearTimeout:void 0,Ga=typeof Promise=="function"?Promise:void 0,Yc=typeof queueMicrotask=="function"?queueMicrotask:typeof Ga<"u"?function(e){return Ga.resolve(null).then(e).catch(Kc)}:wo;function Kc(e){setTimeout(function(){throw e})}function Eo(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Gn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Gn(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ya(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var yn=Math.random().toString(36).slice(2),vt="__reactFiber$"+yn,rr="__reactProps$"+yn,wt="__reactContainer$"+yn,So="__reactEvents$"+yn,Xc="__reactListeners$"+yn,Jc="__reactHandles$"+yn;function Jt(e){var t=e[vt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[wt]||n[vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ya(e);e!==null;){if(n=e[vt])return n;e=Ya(e)}return t}e=n,n=e.parentNode}return null}function lr(e){return e=e[vt]||e[wt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function kn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(h(33))}function $r(e){return e[rr]||null}var Co=[],xn=-1;function Mt(e){return{current:e}}function te(e){0>xn||(e.current=Co[xn],Co[xn]=null,xn--)}function b(e,t){xn++,Co[xn]=e.current,e.current=t}var Ft={},_e=Mt(Ft),Fe=Mt(!1),Zt=Ft;function wn(e,t){var n=e.type.contextTypes;if(!n)return Ft;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Ue(e){return e=e.childContextTypes,e!=null}function Qr(){te(Fe),te(_e)}function Ka(e,t,n){if(_e.current!==Ft)throw Error(h(168));b(_e,t),b(Fe,n)}function Xa(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(h(108,q(e)||"Unknown",l));return z({},n,r)}function Gr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ft,Zt=_e.current,b(_e,e),b(Fe,Fe.current),!0}function Ja(e,t,n){var r=e.stateNode;if(!r)throw Error(h(169));n?(e=Xa(e,t,Zt),r.__reactInternalMemoizedMergedChildContext=e,te(Fe),te(_e),b(_e,e)):te(Fe),b(Fe,n)}var Et=null,Yr=!1,No=!1;function Za(e){Et===null?Et=[e]:Et.push(e)}function Zc(e){Yr=!0,Za(e)}function Ut(){if(!No&&Et!==null){No=!0;var e=0,t=K;try{var n=Et;for(K=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Et=null,Yr=!1}catch(l){throw Et!==null&&(Et=Et.slice(e+1)),bi(Gl,Ut),l}finally{K=t,No=!1}}return null}var En=[],Sn=0,Kr=null,Xr=0,et=[],tt=0,qt=null,St=1,Ct="";function bt(e,t){En[Sn++]=Xr,En[Sn++]=Kr,Kr=e,Xr=t}function qa(e,t,n){et[tt++]=St,et[tt++]=Ct,et[tt++]=qt,qt=e;var r=St;e=Ct;var l=32-at(r)-1;r&=~(1<<l),n+=1;var o=32-at(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,St=1<<32-at(t)+l|n<<l|r,Ct=o+e}else St=1<<o|n<<l|r,Ct=e}function Po(e){e.return!==null&&(bt(e,1),qa(e,1,0))}function zo(e){for(;e===Kr;)Kr=En[--Sn],En[Sn]=null,Xr=En[--Sn],En[Sn]=null;for(;e===qt;)qt=et[--tt],et[tt]=null,Ct=et[--tt],et[tt]=null,St=et[--tt],et[tt]=null}var Xe=null,Je=null,le=!1,st=null;function ba(e,t){var n=ot(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function eu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Xe=e,Je=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Xe=e,Je=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=qt!==null?{id:St,overflow:Ct}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ot(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Xe=e,Je=null,!0):!1;default:return!1}}function _o(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Io(e){if(le){var t=Je;if(t){var n=t;if(!eu(e,t)){if(_o(e))throw Error(h(418));t=Ot(n.nextSibling);var r=Xe;t&&eu(e,t)?ba(r,n):(e.flags=e.flags&-4097|2,le=!1,Xe=e)}}else{if(_o(e))throw Error(h(418));e.flags=e.flags&-4097|2,le=!1,Xe=e}}}function tu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Xe=e}function Jr(e){if(e!==Xe)return!1;if(!le)return tu(e),le=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!xo(e.type,e.memoizedProps)),t&&(t=Je)){if(_o(e))throw nu(),Error(h(418));for(;t;)ba(e,t),t=Ot(t.nextSibling)}if(tu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(h(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Je=Ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Je=null}}else Je=Xe?Ot(e.stateNode.nextSibling):null;return!0}function nu(){for(var e=Je;e;)e=Ot(e.nextSibling)}function Cn(){Je=Xe=null,le=!1}function To(e){st===null?st=[e]:st.push(e)}var qc=ge.ReactCurrentBatchConfig;function or(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(h(309));var r=n.stateNode}if(!r)throw Error(h(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var u=l.refs;i===null?delete u[o]:u[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(h(284));if(!n._owner)throw Error(h(290,e))}return e}function Zr(e,t){throw e=Object.prototype.toString.call(t),Error(h(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ru(e){var t=e._init;return t(e._payload)}function lu(e){function t(p,c){if(e){var f=p.deletions;f===null?(p.deletions=[c],p.flags|=16):f.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function l(p,c){return p=Yt(p,c),p.index=0,p.sibling=null,p}function o(p,c,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<c?(p.flags|=2,c):f):(p.flags|=2,c)):(p.flags|=1048576,c)}function i(p){return e&&p.alternate===null&&(p.flags|=2),p}function u(p,c,f,w){return c===null||c.tag!==6?(c=wi(f,p.mode,w),c.return=p,c):(c=l(c,f),c.return=p,c)}function s(p,c,f,w){var T=f.type;return T===we?y(p,c,f.props.children,w,f.key):c!==null&&(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Me&&ru(T)===c.type)?(w=l(c,f.props),w.ref=or(p,c,f),w.return=p,w):(w=wl(f.type,f.key,f.props,null,p.mode,w),w.ref=or(p,c,f),w.return=p,w)}function m(p,c,f,w){return c===null||c.tag!==4||c.stateNode.containerInfo!==f.containerInfo||c.stateNode.implementation!==f.implementation?(c=Ei(f,p.mode,w),c.return=p,c):(c=l(c,f.children||[]),c.return=p,c)}function y(p,c,f,w,T){return c===null||c.tag!==7?(c=un(f,p.mode,w,T),c.return=p,c):(c=l(c,f),c.return=p,c)}function k(p,c,f){if(typeof c=="string"&&c!==""||typeof c=="number")return c=wi(""+c,p.mode,f),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Ge:return f=wl(c.type,c.key,c.props,null,p.mode,f),f.ref=or(p,null,c),f.return=p,f;case xe:return c=Ei(c,p.mode,f),c.return=p,c;case Me:var w=c._init;return k(p,w(c._payload),f)}if(Dn(c)||j(c))return c=un(c,p.mode,f,null),c.return=p,c;Zr(p,c)}return null}function g(p,c,f,w){var T=c!==null?c.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return T!==null?null:u(p,c,""+f,w);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Ge:return f.key===T?s(p,c,f,w):null;case xe:return f.key===T?m(p,c,f,w):null;case Me:return T=f._init,g(p,c,T(f._payload),w)}if(Dn(f)||j(f))return T!==null?null:y(p,c,f,w,null);Zr(p,f)}return null}function N(p,c,f,w,T){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(f)||null,u(c,p,""+w,T);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Ge:return p=p.get(w.key===null?f:w.key)||null,s(c,p,w,T);case xe:return p=p.get(w.key===null?f:w.key)||null,m(c,p,w,T);case Me:var R=w._init;return N(p,c,f,R(w._payload),T)}if(Dn(w)||j(w))return p=p.get(f)||null,y(c,p,w,T,null);Zr(c,w)}return null}function _(p,c,f,w){for(var T=null,R=null,L=c,D=c=0,Ce=null;L!==null&&D<f.length;D++){L.index>D?(Ce=L,L=null):Ce=L.sibling;var $=g(p,L,f[D],w);if($===null){L===null&&(L=Ce);break}e&&L&&$.alternate===null&&t(p,L),c=o($,c,D),R===null?T=$:R.sibling=$,R=$,L=Ce}if(D===f.length)return n(p,L),le&&bt(p,D),T;if(L===null){for(;D<f.length;D++)L=k(p,f[D],w),L!==null&&(c=o(L,c,D),R===null?T=L:R.sibling=L,R=L);return le&&bt(p,D),T}for(L=r(p,L);D<f.length;D++)Ce=N(L,p,D,f[D],w),Ce!==null&&(e&&Ce.alternate!==null&&L.delete(Ce.key===null?D:Ce.key),c=o(Ce,c,D),R===null?T=Ce:R.sibling=Ce,R=Ce);return e&&L.forEach(function(Kt){return t(p,Kt)}),le&&bt(p,D),T}function I(p,c,f,w){var T=j(f);if(typeof T!="function")throw Error(h(150));if(f=T.call(f),f==null)throw Error(h(151));for(var R=T=null,L=c,D=c=0,Ce=null,$=f.next();L!==null&&!$.done;D++,$=f.next()){L.index>D?(Ce=L,L=null):Ce=L.sibling;var Kt=g(p,L,$.value,w);if(Kt===null){L===null&&(L=Ce);break}e&&L&&Kt.alternate===null&&t(p,L),c=o(Kt,c,D),R===null?T=Kt:R.sibling=Kt,R=Kt,L=Ce}if($.done)return n(p,L),le&&bt(p,D),T;if(L===null){for(;!$.done;D++,$=f.next())$=k(p,$.value,w),$!==null&&(c=o($,c,D),R===null?T=$:R.sibling=$,R=$);return le&&bt(p,D),T}for(L=r(p,L);!$.done;D++,$=f.next())$=N(L,p,D,$.value,w),$!==null&&(e&&$.alternate!==null&&L.delete($.key===null?D:$.key),c=o($,c,D),R===null?T=$:R.sibling=$,R=$);return e&&L.forEach(function(Rd){return t(p,Rd)}),le&&bt(p,D),T}function pe(p,c,f,w){if(typeof f=="object"&&f!==null&&f.type===we&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Ge:e:{for(var T=f.key,R=c;R!==null;){if(R.key===T){if(T=f.type,T===we){if(R.tag===7){n(p,R.sibling),c=l(R,f.props.children),c.return=p,p=c;break e}}else if(R.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Me&&ru(T)===R.type){n(p,R.sibling),c=l(R,f.props),c.ref=or(p,R,f),c.return=p,p=c;break e}n(p,R);break}else t(p,R);R=R.sibling}f.type===we?(c=un(f.props.children,p.mode,w,f.key),c.return=p,p=c):(w=wl(f.type,f.key,f.props,null,p.mode,w),w.ref=or(p,c,f),w.return=p,p=w)}return i(p);case xe:e:{for(R=f.key;c!==null;){if(c.key===R)if(c.tag===4&&c.stateNode.containerInfo===f.containerInfo&&c.stateNode.implementation===f.implementation){n(p,c.sibling),c=l(c,f.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=Ei(f,p.mode,w),c.return=p,p=c}return i(p);case Me:return R=f._init,pe(p,c,R(f._payload),w)}if(Dn(f))return _(p,c,f,w);if(j(f))return I(p,c,f,w);Zr(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,c!==null&&c.tag===6?(n(p,c.sibling),c=l(c,f),c.return=p,p=c):(n(p,c),c=wi(f,p.mode,w),c.return=p,p=c),i(p)):n(p,c)}return pe}var Nn=lu(!0),ou=lu(!1),qr=Mt(null),br=null,Pn=null,Ro=null;function Lo(){Ro=Pn=br=null}function jo(e){var t=qr.current;te(qr),e._currentValue=t}function Do(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function zn(e,t){br=e,Ro=Pn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Be=!0),e.firstContext=null)}function nt(e){var t=e._currentValue;if(Ro!==e)if(e={context:e,memoizedValue:t,next:null},Pn===null){if(br===null)throw Error(h(308));Pn=e,br.dependencies={lanes:0,firstContext:e}}else Pn=Pn.next=e;return t}var en=null;function Ao(e){en===null?en=[e]:en.push(e)}function iu(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Ao(t)):(n.next=l.next,l.next=n),t.interleaved=n,Nt(e,r)}function Nt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Bt=!1;function Oo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function au(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Pt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ht(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(U&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Nt(e,n)}return l=r.interleaved,l===null?(t.next=t,Ao(r)):(t.next=l.next,l.next=t),r.interleaved=t,Nt(e,n)}function el(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Xl(e,n)}}function uu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function tl(e,t,n,r){var l=e.updateQueue;Bt=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,m=s.next;s.next=null,i===null?o=m:i.next=m,i=s;var y=e.alternate;y!==null&&(y=y.updateQueue,u=y.lastBaseUpdate,u!==i&&(u===null?y.firstBaseUpdate=m:u.next=m,y.lastBaseUpdate=s))}if(o!==null){var k=l.baseState;i=0,y=m=s=null,u=o;do{var g=u.lane,N=u.eventTime;if((r&g)===g){y!==null&&(y=y.next={eventTime:N,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var _=e,I=u;switch(g=t,N=n,I.tag){case 1:if(_=I.payload,typeof _=="function"){k=_.call(N,k,g);break e}k=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=I.payload,g=typeof _=="function"?_.call(N,k,g):_,g==null)break e;k=z({},k,g);break e;case 2:Bt=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,g=l.effects,g===null?l.effects=[u]:g.push(u))}else N={eventTime:N,lane:g,tag:u.tag,payload:u.payload,callback:u.callback,next:null},y===null?(m=y=N,s=k):y=y.next=N,i|=g;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;g=u,u=g.next,g.next=null,l.lastBaseUpdate=g,l.shared.pending=null}}while(!0);if(y===null&&(s=k),l.baseState=s,l.firstBaseUpdate=m,l.lastBaseUpdate=y,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);rn|=i,e.lanes=i,e.memoizedState=k}}function su(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(h(191,l));l.call(r)}}}var ir={},yt=Mt(ir),ar=Mt(ir),ur=Mt(ir);function tn(e){if(e===ir)throw Error(h(174));return e}function Mo(e,t){switch(b(ur,t),b(ar,e),b(yt,ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ml(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ml(t,e)}te(yt),b(yt,t)}function _n(){te(yt),te(ar),te(ur)}function cu(e){tn(ur.current);var t=tn(yt.current),n=Ml(t,e.type);t!==n&&(b(ar,e),b(yt,n))}function Fo(e){ar.current===e&&(te(yt),te(ar))}var oe=Mt(0);function nl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=[];function Bo(){for(var e=0;e<Uo.length;e++)Uo[e]._workInProgressVersionPrimary=null;Uo.length=0}var rl=ge.ReactCurrentDispatcher,Ho=ge.ReactCurrentBatchConfig,nn=0,ie=null,ye=null,Ee=null,ll=!1,sr=!1,cr=0,bc=0;function Ie(){throw Error(h(321))}function Vo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ut(e[n],t[n]))return!1;return!0}function Wo(e,t,n,r,l,o){if(nn=o,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,rl.current=e===null||e.memoizedState===null?rd:ld,e=n(r,l),sr){o=0;do{if(sr=!1,cr=0,25<=o)throw Error(h(301));o+=1,Ee=ye=null,t.updateQueue=null,rl.current=od,e=n(r,l)}while(sr)}if(rl.current=al,t=ye!==null&&ye.next!==null,nn=0,Ee=ye=ie=null,ll=!1,t)throw Error(h(300));return e}function $o(){var e=cr!==0;return cr=0,e}function kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ee===null?ie.memoizedState=Ee=e:Ee=Ee.next=e,Ee}function rt(){if(ye===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var t=Ee===null?ie.memoizedState:Ee.next;if(t!==null)Ee=t,ye=e;else{if(e===null)throw Error(h(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},Ee===null?ie.memoizedState=Ee=e:Ee=Ee.next=e}return Ee}function dr(e,t){return typeof t=="function"?t(e):t}function Qo(e){var t=rt(),n=t.queue;if(n===null)throw Error(h(311));n.lastRenderedReducer=e;var r=ye,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var u=i=null,s=null,m=o;do{var y=m.lane;if((nn&y)===y)s!==null&&(s=s.next={lane:0,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),r=m.hasEagerState?m.eagerState:e(r,m.action);else{var k={lane:y,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null};s===null?(u=s=k,i=r):s=s.next=k,ie.lanes|=y,rn|=y}m=m.next}while(m!==null&&m!==o);s===null?i=r:s.next=u,ut(r,t.memoizedState)||(Be=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,ie.lanes|=o,rn|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Go(e){var t=rt(),n=t.queue;if(n===null)throw Error(h(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);ut(o,t.memoizedState)||(Be=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function du(){}function pu(e,t){var n=ie,r=rt(),l=t(),o=!ut(r.memoizedState,l);if(o&&(r.memoizedState=l,Be=!0),r=r.queue,Yo(hu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Ee!==null&&Ee.memoizedState.tag&1){if(n.flags|=2048,pr(9,mu.bind(null,n,r,l,t),void 0,null),Se===null)throw Error(h(349));(nn&30)!==0||fu(n,t,l)}return l}function fu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mu(e,t,n,r){t.value=n,t.getSnapshot=r,gu(t)&&vu(e)}function hu(e,t,n){return n(function(){gu(t)&&vu(e)})}function gu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ut(e,n)}catch{return!0}}function vu(e){var t=Nt(e,1);t!==null&&ft(t,e,1,-1)}function yu(e){var t=kt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t.queue=e,e=e.dispatch=nd.bind(null,ie,e),[t.memoizedState,e]}function pr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ku(){return rt().memoizedState}function ol(e,t,n,r){var l=kt();ie.flags|=e,l.memoizedState=pr(1|t,n,void 0,r===void 0?null:r)}function il(e,t,n,r){var l=rt();r=r===void 0?null:r;var o=void 0;if(ye!==null){var i=ye.memoizedState;if(o=i.destroy,r!==null&&Vo(r,i.deps)){l.memoizedState=pr(t,n,o,r);return}}ie.flags|=e,l.memoizedState=pr(1|t,n,o,r)}function xu(e,t){return ol(8390656,8,e,t)}function Yo(e,t){return il(2048,8,e,t)}function wu(e,t){return il(4,2,e,t)}function Eu(e,t){return il(4,4,e,t)}function Su(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Cu(e,t,n){return n=n!=null?n.concat([e]):null,il(4,4,Su.bind(null,t,e),n)}function Ko(){}function Nu(e,t){var n=rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Vo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Pu(e,t){var n=rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Vo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function zu(e,t,n){return(nn&21)===0?(e.baseState&&(e.baseState=!1,Be=!0),e.memoizedState=n):(ut(n,t)||(n=ra(),ie.lanes|=n,rn|=n,e.baseState=!0),t)}function ed(e,t){var n=K;K=n!==0&&4>n?n:4,e(!0);var r=Ho.transition;Ho.transition={};try{e(!1),t()}finally{K=n,Ho.transition=r}}function _u(){return rt().memoizedState}function td(e,t,n){var r=Qt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Iu(e))Tu(t,n);else if(n=iu(e,t,n,r),n!==null){var l=Ae();ft(n,e,r,l),Ru(n,t,r)}}function nd(e,t,n){var r=Qt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Iu(e))Tu(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,u=o(i,n);if(l.hasEagerState=!0,l.eagerState=u,ut(u,i)){var s=t.interleaved;s===null?(l.next=l,Ao(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=iu(e,t,l,r),n!==null&&(l=Ae(),ft(n,e,r,l),Ru(n,t,r))}}function Iu(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function Tu(e,t){sr=ll=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ru(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Xl(e,n)}}var al={readContext:nt,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useInsertionEffect:Ie,useLayoutEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useMutableSource:Ie,useSyncExternalStore:Ie,useId:Ie,unstable_isNewReconciler:!1},rd={readContext:nt,useCallback:function(e,t){return kt().memoizedState=[e,t===void 0?null:t],e},useContext:nt,useEffect:xu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ol(4194308,4,Su.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ol(4194308,4,e,t)},useInsertionEffect:function(e,t){return ol(4,2,e,t)},useMemo:function(e,t){var n=kt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=kt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=td.bind(null,ie,e),[r.memoizedState,e]},useRef:function(e){var t=kt();return e={current:e},t.memoizedState=e},useState:yu,useDebugValue:Ko,useDeferredValue:function(e){return kt().memoizedState=e},useTransition:function(){var e=yu(!1),t=e[0];return e=ed.bind(null,e[1]),kt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ie,l=kt();if(le){if(n===void 0)throw Error(h(407));n=n()}else{if(n=t(),Se===null)throw Error(h(349));(nn&30)!==0||fu(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,xu(hu.bind(null,r,o,e),[e]),r.flags|=2048,pr(9,mu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=kt(),t=Se.identifierPrefix;if(le){var n=Ct,r=St;n=(r&~(1<<32-at(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=cr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=bc++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ld={readContext:nt,useCallback:Nu,useContext:nt,useEffect:Yo,useImperativeHandle:Cu,useInsertionEffect:wu,useLayoutEffect:Eu,useMemo:Pu,useReducer:Qo,useRef:ku,useState:function(){return Qo(dr)},useDebugValue:Ko,useDeferredValue:function(e){var t=rt();return zu(t,ye.memoizedState,e)},useTransition:function(){var e=Qo(dr)[0],t=rt().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:pu,useId:_u,unstable_isNewReconciler:!1},od={readContext:nt,useCallback:Nu,useContext:nt,useEffect:Yo,useImperativeHandle:Cu,useInsertionEffect:wu,useLayoutEffect:Eu,useMemo:Pu,useReducer:Go,useRef:ku,useState:function(){return Go(dr)},useDebugValue:Ko,useDeferredValue:function(e){var t=rt();return ye===null?t.memoizedState=e:zu(t,ye.memoizedState,e)},useTransition:function(){var e=Go(dr)[0],t=rt().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:pu,useId:_u,unstable_isNewReconciler:!1};function ct(e,t){if(e&&e.defaultProps){t=z({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Xo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:z({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ul={isMounted:function(e){return(e=e._reactInternals)?Xt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ae(),l=Qt(e),o=Pt(r,l);o.payload=t,n!=null&&(o.callback=n),t=Ht(e,o,l),t!==null&&(ft(t,e,l,r),el(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ae(),l=Qt(e),o=Pt(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Ht(e,o,l),t!==null&&(ft(t,e,l,r),el(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ae(),r=Qt(e),l=Pt(n,r);l.tag=2,t!=null&&(l.callback=t),t=Ht(e,l,r),t!==null&&(ft(t,e,r,n),el(t,e,r))}};function Lu(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!qn(n,r)||!qn(l,o):!0}function ju(e,t,n){var r=!1,l=Ft,o=t.contextType;return typeof o=="object"&&o!==null?o=nt(o):(l=Ue(t)?Zt:_e.current,r=t.contextTypes,o=(r=r!=null)?wn(e,l):Ft),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ul,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Du(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ul.enqueueReplaceState(t,t.state,null)}function Jo(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Oo(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=nt(o):(o=Ue(t)?Zt:_e.current,l.context=wn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Xo(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&ul.enqueueReplaceState(l,l.state,null),tl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function In(e,t){try{var n="",r=t;do n+=V(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function Zo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function qo(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var id=typeof WeakMap=="function"?WeakMap:Map;function Au(e,t,n){n=Pt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){hl||(hl=!0,fi=r),qo(e,t)},n}function Ou(e,t,n){n=Pt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){qo(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){qo(e,t),typeof r!="function"&&(Wt===null?Wt=new Set([this]):Wt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Mu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new id;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=xd.bind(null,e,t,n),t.then(e,e))}function Fu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Uu(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Pt(-1,1),t.tag=2,Ht(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var ad=ge.ReactCurrentOwner,Be=!1;function De(e,t,n,r){t.child=e===null?ou(t,null,n,r):Nn(t,e.child,n,r)}function Bu(e,t,n,r,l){n=n.render;var o=t.ref;return zn(t,l),r=Wo(e,t,n,r,o,l),n=$o(),e!==null&&!Be?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,zt(e,t,l)):(le&&n&&Po(t),t.flags|=1,De(e,t,r,l),t.child)}function Hu(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!xi(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Vu(e,t,o,r,l)):(e=wl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&l)===0){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(i,r)&&e.ref===t.ref)return zt(e,t,l)}return t.flags|=1,e=Yt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Vu(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(qn(o,r)&&e.ref===t.ref)if(Be=!1,t.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Be=!0);else return t.lanes=e.lanes,zt(e,t,l)}return bo(e,t,n,r,l)}function Wu(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},b(Rn,Ze),Ze|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,b(Rn,Ze),Ze|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,b(Rn,Ze),Ze|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,b(Rn,Ze),Ze|=r;return De(e,t,l,n),t.child}function $u(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bo(e,t,n,r,l){var o=Ue(n)?Zt:_e.current;return o=wn(t,o),zn(t,l),n=Wo(e,t,n,r,o,l),r=$o(),e!==null&&!Be?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,zt(e,t,l)):(le&&r&&Po(t),t.flags|=1,De(e,t,n,l),t.child)}function Qu(e,t,n,r,l){if(Ue(n)){var o=!0;Gr(t)}else o=!1;if(zn(t,l),t.stateNode===null)cl(e,t),ju(t,n,r),Jo(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var s=i.context,m=n.contextType;typeof m=="object"&&m!==null?m=nt(m):(m=Ue(n)?Zt:_e.current,m=wn(t,m));var y=n.getDerivedStateFromProps,k=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function";k||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||s!==m)&&Du(t,i,r,m),Bt=!1;var g=t.memoizedState;i.state=g,tl(t,r,i,l),s=t.memoizedState,u!==r||g!==s||Fe.current||Bt?(typeof y=="function"&&(Xo(t,n,y,r),s=t.memoizedState),(u=Bt||Lu(t,n,u,r,g,s,m))?(k||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=m,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,au(e,t),u=t.memoizedProps,m=t.type===t.elementType?u:ct(t.type,u),i.props=m,k=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=nt(s):(s=Ue(n)?Zt:_e.current,s=wn(t,s));var N=n.getDerivedStateFromProps;(y=typeof N=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==k||g!==s)&&Du(t,i,r,s),Bt=!1,g=t.memoizedState,i.state=g,tl(t,r,i,l);var _=t.memoizedState;u!==k||g!==_||Fe.current||Bt?(typeof N=="function"&&(Xo(t,n,N,r),_=t.memoizedState),(m=Bt||Lu(t,n,m,r,g,_,s)||!1)?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,_,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,_,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=_),i.props=r,i.state=_,i.context=s,r=m):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return ei(e,t,n,r,o,l)}function ei(e,t,n,r,l,o){$u(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&Ja(t,n,!1),zt(e,t,o);r=t.stateNode,ad.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Nn(t,e.child,null,o),t.child=Nn(t,null,u,o)):De(e,t,u,o),t.memoizedState=r.state,l&&Ja(t,n,!0),t.child}function Gu(e){var t=e.stateNode;t.pendingContext?Ka(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ka(e,t.context,!1),Mo(e,t.containerInfo)}function Yu(e,t,n,r,l){return Cn(),To(l),t.flags|=256,De(e,t,n,r),t.child}var ti={dehydrated:null,treeContext:null,retryLane:0};function ni(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ku(e,t,n){var r=t.pendingProps,l=oe.current,o=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),b(oe,l&1),e===null)return Io(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=El(i,r,0,null),e=un(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=ni(n),t.memoizedState=ti,e):ri(t,i));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return ud(e,t,i,r,u,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,u=l.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Yt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?o=Yt(u,o):(o=un(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?ni(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=ti,r}return o=e.child,e=o.sibling,r=Yt(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ri(e,t){return t=El({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function sl(e,t,n,r){return r!==null&&To(r),Nn(t,e.child,null,n),e=ri(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ud(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Zo(Error(h(422))),sl(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=El({mode:"visible",children:r.children},l,0,null),o=un(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Nn(t,e.child,null,i),t.child.memoizedState=ni(i),t.memoizedState=ti,o);if((t.mode&1)===0)return sl(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,o=Error(h(419)),r=Zo(o,r,void 0),sl(e,t,i,r)}if(u=(i&e.childLanes)!==0,Be||u){if(r=Se,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|i))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Nt(e,l),ft(r,e,l,-1))}return ki(),r=Zo(Error(h(421))),sl(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=wd.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,Je=Ot(l.nextSibling),Xe=t,le=!0,st=null,e!==null&&(et[tt++]=St,et[tt++]=Ct,et[tt++]=qt,St=e.id,Ct=e.overflow,qt=t),t=ri(t,r.children),t.flags|=4096,t)}function Xu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Do(e.return,t,n)}function li(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function Ju(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(De(e,t,r.children,n),r=oe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xu(e,n,t);else if(e.tag===19)Xu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(b(oe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&nl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),li(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&nl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}li(t,!0,n,null,o);break;case"together":li(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function cl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function zt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(h(153));if(t.child!==null){for(e=t.child,n=Yt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Yt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function sd(e,t,n){switch(t.tag){case 3:Gu(t),Cn();break;case 5:cu(t);break;case 1:Ue(t.type)&&Gr(t);break;case 4:Mo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;b(qr,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(b(oe,oe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Ku(e,t,n):(b(oe,oe.current&1),e=zt(e,t,n),e!==null?e.sibling:null);b(oe,oe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Ju(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),b(oe,oe.current),r)break;return null;case 22:case 23:return t.lanes=0,Wu(e,t,n)}return zt(e,t,n)}var Zu,oi,qu,bu;Zu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},oi=function(){},qu=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,tn(yt.current);var o=null;switch(n){case"input":l=jl(e,l),r=jl(e,r),o=[];break;case"select":l=z({},l,{value:void 0}),r=z({},r,{value:void 0}),o=[];break;case"textarea":l=Ol(e,l),r=Ol(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Wr)}Fl(n,r);var i;n=null;for(m in l)if(!r.hasOwnProperty(m)&&l.hasOwnProperty(m)&&l[m]!=null)if(m==="style"){var u=l[m];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else m!=="dangerouslySetInnerHTML"&&m!=="children"&&m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(A.hasOwnProperty(m)?o||(o=[]):(o=o||[]).push(m,null));for(m in r){var s=r[m];if(u=l!=null?l[m]:void 0,r.hasOwnProperty(m)&&s!==u&&(s!=null||u!=null))if(m==="style")if(u){for(i in u)!u.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&u[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(m,n)),n=s;else m==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,u=u?u.__html:void 0,s!=null&&u!==s&&(o=o||[]).push(m,s)):m==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(m,""+s):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&(A.hasOwnProperty(m)?(s!=null&&m==="onScroll"&&ee("scroll",e),o||u===s||(o=[])):(o=o||[]).push(m,s))}n&&(o=o||[]).push("style",n);var m=o;(t.updateQueue=m)&&(t.flags|=4)}},bu=function(e,t,n,r){n!==r&&(t.flags|=4)};function fr(e,t){if(!le)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function cd(e,t,n){var r=t.pendingProps;switch(zo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Ue(t.type)&&Qr(),Te(t),null;case 3:return r=t.stateNode,_n(),te(Fe),te(_e),Bo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Jr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,st!==null&&(gi(st),st=null))),oi(e,t),Te(t),null;case 5:Fo(t);var l=tn(ur.current);if(n=t.type,e!==null&&t.stateNode!=null)qu(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(h(166));return Te(t),null}if(e=tn(yt.current),Jr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[vt]=t,r[rr]=o,e=(t.mode&1)!==0,n){case"dialog":ee("cancel",r),ee("close",r);break;case"iframe":case"object":case"embed":ee("load",r);break;case"video":case"audio":for(l=0;l<er.length;l++)ee(er[l],r);break;case"source":ee("error",r);break;case"img":case"image":case"link":ee("error",r),ee("load",r);break;case"details":ee("toggle",r);break;case"input":ji(r,o),ee("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},ee("invalid",r);break;case"textarea":Oi(r,o),ee("invalid",r)}Fl(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="children"?typeof u=="string"?r.textContent!==u&&(o.suppressHydrationWarning!==!0&&Vr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(o.suppressHydrationWarning!==!0&&Vr(r.textContent,u,e),l=["children",""+u]):A.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&ee("scroll",r)}switch(n){case"input":kr(r),Ai(r,o,!0);break;case"textarea":kr(r),Fi(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Wr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ui(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[vt]=t,e[rr]=r,Zu(e,t,!1,!1),t.stateNode=e;e:{switch(i=Ul(n,r),n){case"dialog":ee("cancel",e),ee("close",e),l=r;break;case"iframe":case"object":case"embed":ee("load",e),l=r;break;case"video":case"audio":for(l=0;l<er.length;l++)ee(er[l],e);l=r;break;case"source":ee("error",e),l=r;break;case"img":case"image":case"link":ee("error",e),ee("load",e),l=r;break;case"details":ee("toggle",e),l=r;break;case"input":ji(e,r),l=jl(e,r),ee("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=z({},r,{value:void 0}),ee("invalid",e);break;case"textarea":Oi(e,r),l=Ol(e,r),ee("invalid",e);break;default:l=r}Fl(n,l),u=l;for(o in u)if(u.hasOwnProperty(o)){var s=u[o];o==="style"?Vi(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Bi(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&An(e,s):typeof s=="number"&&An(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(A.hasOwnProperty(o)?s!=null&&o==="onScroll"&&ee("scroll",e):s!=null&&Oe(e,o,s,i))}switch(n){case"input":kr(e),Ai(e,r,!1);break;case"textarea":kr(e),Fi(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Y(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?sn(e,!!r.multiple,o,!1):r.defaultValue!=null&&sn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Wr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Te(t),null;case 6:if(e&&t.stateNode!=null)bu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(h(166));if(n=tn(ur.current),tn(yt.current),Jr(t)){if(r=t.stateNode,n=t.memoizedProps,r[vt]=t,(o=r.nodeValue!==n)&&(e=Xe,e!==null))switch(e.tag){case 3:Vr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Vr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[vt]=t,t.stateNode=r}return Te(t),null;case 13:if(te(oe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(le&&Je!==null&&(t.mode&1)!==0&&(t.flags&128)===0)nu(),Cn(),t.flags|=98560,o=!1;else if(o=Jr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(h(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(h(317));o[vt]=t}else Cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),o=!1}else st!==null&&(gi(st),st=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(oe.current&1)!==0?ke===0&&(ke=3):ki())),t.updateQueue!==null&&(t.flags|=4),Te(t),null);case 4:return _n(),oi(e,t),e===null&&tr(t.stateNode.containerInfo),Te(t),null;case 10:return jo(t.type._context),Te(t),null;case 17:return Ue(t.type)&&Qr(),Te(t),null;case 19:if(te(oe),o=t.memoizedState,o===null)return Te(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)fr(o,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=nl(e),i!==null){for(t.flags|=128,fr(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return b(oe,oe.current&1|2),t.child}e=e.sibling}o.tail!==null&&de()>Ln&&(t.flags|=128,r=!0,fr(o,!1),t.lanes=4194304)}else{if(!r)if(e=nl(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),fr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!le)return Te(t),null}else 2*de()-o.renderingStartTime>Ln&&n!==1073741824&&(t.flags|=128,r=!0,fr(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=de(),t.sibling=null,n=oe.current,b(oe,r?n&1|2:n&1),t):(Te(t),null);case 22:case 23:return yi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ze&1073741824)!==0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),null;case 24:return null;case 25:return null}throw Error(h(156,t.tag))}function dd(e,t){switch(zo(t),t.tag){case 1:return Ue(t.type)&&Qr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _n(),te(Fe),te(_e),Bo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Fo(t),null;case 13:if(te(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(h(340));Cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return te(oe),null;case 4:return _n(),null;case 10:return jo(t.type._context),null;case 22:case 23:return yi(),null;case 24:return null;default:return null}}var dl=!1,Re=!1,pd=typeof WeakSet=="function"?WeakSet:Set,P=null;function Tn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ue(e,t,r)}else n.current=null}function ii(e,t,n){try{n()}catch(r){ue(e,t,r)}}var es=!1;function fd(e,t){if(yo=Rr,e=La(),so(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,u=-1,s=-1,m=0,y=0,k=e,g=null;t:for(;;){for(var N;k!==n||l!==0&&k.nodeType!==3||(u=i+l),k!==o||r!==0&&k.nodeType!==3||(s=i+r),k.nodeType===3&&(i+=k.nodeValue.length),(N=k.firstChild)!==null;)g=k,k=N;for(;;){if(k===e)break t;if(g===n&&++m===l&&(u=i),g===o&&++y===r&&(s=i),(N=k.nextSibling)!==null)break;k=g,g=k.parentNode}k=N}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(ko={focusedElem:e,selectionRange:n},Rr=!1,P=t;P!==null;)if(t=P,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,P=e;else for(;P!==null;){t=P;try{var _=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var I=_.memoizedProps,pe=_.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?I:ct(t.type,I),pe);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(h(163))}}catch(w){ue(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,P=e;break}P=t.return}return _=es,es=!1,_}function mr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&ii(t,n,o)}l=l.next}while(l!==r)}}function pl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ai(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ts(e){var t=e.alternate;t!==null&&(e.alternate=null,ts(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[vt],delete t[rr],delete t[So],delete t[Xc],delete t[Jc])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ns(e){return e.tag===5||e.tag===3||e.tag===4}function rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ns(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ui(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wr));else if(r!==4&&(e=e.child,e!==null))for(ui(e,t,n),e=e.sibling;e!==null;)ui(e,t,n),e=e.sibling}function si(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(si(e,t,n),e=e.sibling;e!==null;)si(e,t,n),e=e.sibling}var Ne=null,dt=!1;function Vt(e,t,n){for(n=n.child;n!==null;)ls(e,t,n),n=n.sibling}function ls(e,t,n){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(Nr,n)}catch{}switch(n.tag){case 5:Re||Tn(n,t);case 6:var r=Ne,l=dt;Ne=null,Vt(e,t,n),Ne=r,dt=l,Ne!==null&&(dt?(e=Ne,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ne.removeChild(n.stateNode));break;case 18:Ne!==null&&(dt?(e=Ne,n=n.stateNode,e.nodeType===8?Eo(e.parentNode,n):e.nodeType===1&&Eo(e,n),Gn(e)):Eo(Ne,n.stateNode));break;case 4:r=Ne,l=dt,Ne=n.stateNode.containerInfo,dt=!0,Vt(e,t,n),Ne=r,dt=l;break;case 0:case 11:case 14:case 15:if(!Re&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&ii(n,t,i),l=l.next}while(l!==r)}Vt(e,t,n);break;case 1:if(!Re&&(Tn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){ue(n,t,u)}Vt(e,t,n);break;case 21:Vt(e,t,n);break;case 22:n.mode&1?(Re=(r=Re)||n.memoizedState!==null,Vt(e,t,n),Re=r):Vt(e,t,n);break;default:Vt(e,t,n)}}function os(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new pd),t.forEach(function(r){var l=Ed.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function pt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:Ne=u.stateNode,dt=!1;break e;case 3:Ne=u.stateNode.containerInfo,dt=!0;break e;case 4:Ne=u.stateNode.containerInfo,dt=!0;break e}u=u.return}if(Ne===null)throw Error(h(160));ls(o,i,l),Ne=null,dt=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(m){ue(l,t,m)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)is(t,e),t=t.sibling}function is(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(pt(t,e),xt(e),r&4){try{mr(3,e,e.return),pl(3,e)}catch(I){ue(e,e.return,I)}try{mr(5,e,e.return)}catch(I){ue(e,e.return,I)}}break;case 1:pt(t,e),xt(e),r&512&&n!==null&&Tn(n,n.return);break;case 5:if(pt(t,e),xt(e),r&512&&n!==null&&Tn(n,n.return),e.flags&32){var l=e.stateNode;try{An(l,"")}catch(I){ue(e,e.return,I)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,u=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{u==="input"&&o.type==="radio"&&o.name!=null&&Di(l,o),Ul(u,i);var m=Ul(u,o);for(i=0;i<s.length;i+=2){var y=s[i],k=s[i+1];y==="style"?Vi(l,k):y==="dangerouslySetInnerHTML"?Bi(l,k):y==="children"?An(l,k):Oe(l,y,k,m)}switch(u){case"input":Dl(l,o);break;case"textarea":Mi(l,o);break;case"select":var g=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var N=o.value;N!=null?sn(l,!!o.multiple,N,!1):g!==!!o.multiple&&(o.defaultValue!=null?sn(l,!!o.multiple,o.defaultValue,!0):sn(l,!!o.multiple,o.multiple?[]:"",!1))}l[rr]=o}catch(I){ue(e,e.return,I)}}break;case 6:if(pt(t,e),xt(e),r&4){if(e.stateNode===null)throw Error(h(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(I){ue(e,e.return,I)}}break;case 3:if(pt(t,e),xt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Gn(t.containerInfo)}catch(I){ue(e,e.return,I)}break;case 4:pt(t,e),xt(e);break;case 13:pt(t,e),xt(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(pi=de())),r&4&&os(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(Re=(m=Re)||y,pt(t,e),Re=m):pt(t,e),xt(e),r&8192){if(m=e.memoizedState!==null,(e.stateNode.isHidden=m)&&!y&&(e.mode&1)!==0)for(P=e,y=e.child;y!==null;){for(k=P=y;P!==null;){switch(g=P,N=g.child,g.tag){case 0:case 11:case 14:case 15:mr(4,g,g.return);break;case 1:Tn(g,g.return);var _=g.stateNode;if(typeof _.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(I){ue(r,n,I)}}break;case 5:Tn(g,g.return);break;case 22:if(g.memoizedState!==null){ss(k);continue}}N!==null?(N.return=g,P=N):ss(k)}y=y.sibling}e:for(y=null,k=e;;){if(k.tag===5){if(y===null){y=k;try{l=k.stateNode,m?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(u=k.stateNode,s=k.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,u.style.display=Hi("display",i))}catch(I){ue(e,e.return,I)}}}else if(k.tag===6){if(y===null)try{k.stateNode.nodeValue=m?"":k.memoizedProps}catch(I){ue(e,e.return,I)}}else if((k.tag!==22&&k.tag!==23||k.memoizedState===null||k===e)&&k.child!==null){k.child.return=k,k=k.child;continue}if(k===e)break e;for(;k.sibling===null;){if(k.return===null||k.return===e)break e;y===k&&(y=null),k=k.return}y===k&&(y=null),k.sibling.return=k.return,k=k.sibling}}break;case 19:pt(t,e),xt(e),r&4&&os(e);break;case 21:break;default:pt(t,e),xt(e)}}function xt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ns(n)){var r=n;break e}n=n.return}throw Error(h(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(An(l,""),r.flags&=-33);var o=rs(e);si(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,u=rs(e);ui(e,u,i);break;default:throw Error(h(161))}}catch(s){ue(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function md(e,t,n){P=e,as(e)}function as(e,t,n){for(var r=(e.mode&1)!==0;P!==null;){var l=P,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||dl;if(!i){var u=l.alternate,s=u!==null&&u.memoizedState!==null||Re;u=dl;var m=Re;if(dl=i,(Re=s)&&!m)for(P=l;P!==null;)i=P,s=i.child,i.tag===22&&i.memoizedState!==null?cs(l):s!==null?(s.return=i,P=s):cs(l);for(;o!==null;)P=o,as(o),o=o.sibling;P=l,dl=u,Re=m}us(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,P=o):us(e)}}function us(e){for(;P!==null;){var t=P;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Re||pl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Re)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:ct(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&su(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}su(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var m=t.alternate;if(m!==null){var y=m.memoizedState;if(y!==null){var k=y.dehydrated;k!==null&&Gn(k)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(h(163))}Re||t.flags&512&&ai(t)}catch(g){ue(t,t.return,g)}}if(t===e){P=null;break}if(n=t.sibling,n!==null){n.return=t.return,P=n;break}P=t.return}}function ss(e){for(;P!==null;){var t=P;if(t===e){P=null;break}var n=t.sibling;if(n!==null){n.return=t.return,P=n;break}P=t.return}}function cs(e){for(;P!==null;){var t=P;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{pl(4,t)}catch(s){ue(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){ue(t,l,s)}}var o=t.return;try{ai(t)}catch(s){ue(t,o,s)}break;case 5:var i=t.return;try{ai(t)}catch(s){ue(t,i,s)}}}catch(s){ue(t,t.return,s)}if(t===e){P=null;break}var u=t.sibling;if(u!==null){u.return=t.return,P=u;break}P=t.return}}var hd=Math.ceil,fl=ge.ReactCurrentDispatcher,ci=ge.ReactCurrentOwner,lt=ge.ReactCurrentBatchConfig,U=0,Se=null,ve=null,Pe=0,Ze=0,Rn=Mt(0),ke=0,hr=null,rn=0,ml=0,di=0,gr=null,He=null,pi=0,Ln=1/0,_t=null,hl=!1,fi=null,Wt=null,gl=!1,$t=null,vl=0,vr=0,mi=null,yl=-1,kl=0;function Ae(){return(U&6)!==0?de():yl!==-1?yl:yl=de()}function Qt(e){return(e.mode&1)===0?1:(U&2)!==0&&Pe!==0?Pe&-Pe:qc.transition!==null?(kl===0&&(kl=ra()),kl):(e=K,e!==0||(e=window.event,e=e===void 0?16:pa(e.type)),e)}function ft(e,t,n,r){if(50<vr)throw vr=0,mi=null,Error(h(185));Hn(e,n,r),((U&2)===0||e!==Se)&&(e===Se&&((U&2)===0&&(ml|=n),ke===4&&Gt(e,Pe)),Ve(e,r),n===1&&U===0&&(t.mode&1)===0&&(Ln=de()+500,Yr&&Ut()))}function Ve(e,t){var n=e.callbackNode;qs(e,t);var r=_r(e,e===Se?Pe:0);if(r===0)n!==null&&ea(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ea(n),t===1)e.tag===0?Zc(ps.bind(null,e)):Za(ps.bind(null,e)),Yc(function(){(U&6)===0&&Ut()}),n=null;else{switch(la(r)){case 1:n=Gl;break;case 4:n=ta;break;case 16:n=Cr;break;case 536870912:n=na;break;default:n=Cr}n=xs(n,ds.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ds(e,t){if(yl=-1,kl=0,(U&6)!==0)throw Error(h(327));var n=e.callbackNode;if(jn()&&e.callbackNode!==n)return null;var r=_r(e,e===Se?Pe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=xl(e,r);else{t=r;var l=U;U|=2;var o=ms();(Se!==e||Pe!==t)&&(_t=null,Ln=de()+500,on(e,t));do try{yd();break}catch(u){fs(e,u)}while(!0);Lo(),fl.current=o,U=l,ve!==null?t=0:(Se=null,Pe=0,t=ke)}if(t!==0){if(t===2&&(l=Yl(e),l!==0&&(r=l,t=hi(e,l))),t===1)throw n=hr,on(e,0),Gt(e,r),Ve(e,de()),n;if(t===6)Gt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!gd(l)&&(t=xl(e,r),t===2&&(o=Yl(e),o!==0&&(r=o,t=hi(e,o))),t===1))throw n=hr,on(e,0),Gt(e,r),Ve(e,de()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(h(345));case 2:an(e,He,_t);break;case 3:if(Gt(e,r),(r&130023424)===r&&(t=pi+500-de(),10<t)){if(_r(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Ae(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=wo(an.bind(null,e,He,_t),t);break}an(e,He,_t);break;case 4:if(Gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-at(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=de()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*hd(r/1960))-r,10<r){e.timeoutHandle=wo(an.bind(null,e,He,_t),r);break}an(e,He,_t);break;case 5:an(e,He,_t);break;default:throw Error(h(329))}}}return Ve(e,de()),e.callbackNode===n?ds.bind(null,e):null}function hi(e,t){var n=gr;return e.current.memoizedState.isDehydrated&&(on(e,t).flags|=256),e=xl(e,t),e!==2&&(t=He,He=n,t!==null&&gi(t)),e}function gi(e){He===null?He=e:He.push.apply(He,e)}function gd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!ut(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gt(e,t){for(t&=~di,t&=~ml,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-at(t),r=1<<n;e[n]=-1,t&=~r}}function ps(e){if((U&6)!==0)throw Error(h(327));jn();var t=_r(e,0);if((t&1)===0)return Ve(e,de()),null;var n=xl(e,t);if(e.tag!==0&&n===2){var r=Yl(e);r!==0&&(t=r,n=hi(e,r))}if(n===1)throw n=hr,on(e,0),Gt(e,t),Ve(e,de()),n;if(n===6)throw Error(h(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,an(e,He,_t),Ve(e,de()),null}function vi(e,t){var n=U;U|=1;try{return e(t)}finally{U=n,U===0&&(Ln=de()+500,Yr&&Ut())}}function ln(e){$t!==null&&$t.tag===0&&(U&6)===0&&jn();var t=U;U|=1;var n=lt.transition,r=K;try{if(lt.transition=null,K=1,e)return e()}finally{K=r,lt.transition=n,U=t,(U&6)===0&&Ut()}}function yi(){Ze=Rn.current,te(Rn)}function on(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Gc(n)),ve!==null)for(n=ve.return;n!==null;){var r=n;switch(zo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Qr();break;case 3:_n(),te(Fe),te(_e),Bo();break;case 5:Fo(r);break;case 4:_n();break;case 13:te(oe);break;case 19:te(oe);break;case 10:jo(r.type._context);break;case 22:case 23:yi()}n=n.return}if(Se=e,ve=e=Yt(e.current,null),Pe=Ze=t,ke=0,hr=null,di=ml=rn=0,He=gr=null,en!==null){for(t=0;t<en.length;t++)if(n=en[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}en=null}return e}function fs(e,t){do{var n=ve;try{if(Lo(),rl.current=al,ll){for(var r=ie.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ll=!1}if(nn=0,Ee=ye=ie=null,sr=!1,cr=0,ci.current=null,n===null||n.return===null){ke=1,hr=t,ve=null;break}e:{var o=e,i=n.return,u=n,s=t;if(t=Pe,u.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var m=s,y=u,k=y.tag;if((y.mode&1)===0&&(k===0||k===11||k===15)){var g=y.alternate;g?(y.updateQueue=g.updateQueue,y.memoizedState=g.memoizedState,y.lanes=g.lanes):(y.updateQueue=null,y.memoizedState=null)}var N=Fu(i);if(N!==null){N.flags&=-257,Uu(N,i,u,o,t),N.mode&1&&Mu(o,m,t),t=N,s=m;var _=t.updateQueue;if(_===null){var I=new Set;I.add(s),t.updateQueue=I}else _.add(s);break e}else{if((t&1)===0){Mu(o,m,t),ki();break e}s=Error(h(426))}}else if(le&&u.mode&1){var pe=Fu(i);if(pe!==null){(pe.flags&65536)===0&&(pe.flags|=256),Uu(pe,i,u,o,t),To(In(s,u));break e}}o=s=In(s,u),ke!==4&&(ke=2),gr===null?gr=[o]:gr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var p=Au(o,s,t);uu(o,p);break e;case 1:u=s;var c=o.type,f=o.stateNode;if((o.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Wt===null||!Wt.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var w=Ou(o,u,t);uu(o,w);break e}}o=o.return}while(o!==null)}gs(n)}catch(T){t=T,ve===n&&n!==null&&(ve=n=n.return);continue}break}while(!0)}function ms(){var e=fl.current;return fl.current=al,e===null?al:e}function ki(){(ke===0||ke===3||ke===2)&&(ke=4),Se===null||(rn&268435455)===0&&(ml&268435455)===0||Gt(Se,Pe)}function xl(e,t){var n=U;U|=2;var r=ms();(Se!==e||Pe!==t)&&(_t=null,on(e,t));do try{vd();break}catch(l){fs(e,l)}while(!0);if(Lo(),U=n,fl.current=r,ve!==null)throw Error(h(261));return Se=null,Pe=0,ke}function vd(){for(;ve!==null;)hs(ve)}function yd(){for(;ve!==null&&!Ws();)hs(ve)}function hs(e){var t=ks(e.alternate,e,Ze);e.memoizedProps=e.pendingProps,t===null?gs(e):ve=t,ci.current=null}function gs(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=cd(n,t,Ze),n!==null){ve=n;return}}else{if(n=dd(n,t),n!==null){n.flags&=32767,ve=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ke=6,ve=null;return}}if(t=t.sibling,t!==null){ve=t;return}ve=t=e}while(t!==null);ke===0&&(ke=5)}function an(e,t,n){var r=K,l=lt.transition;try{lt.transition=null,K=1,kd(e,t,n,r)}finally{lt.transition=l,K=r}return null}function kd(e,t,n,r){do jn();while($t!==null);if((U&6)!==0)throw Error(h(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(h(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(bs(e,o),e===Se&&(ve=Se=null,Pe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||gl||(gl=!0,xs(Cr,function(){return jn(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=lt.transition,lt.transition=null;var i=K;K=1;var u=U;U|=4,ci.current=null,fd(e,n),is(n,e),Uc(ko),Rr=!!yo,ko=yo=null,e.current=n,md(n),$s(),U=u,K=i,lt.transition=o}else e.current=n;if(gl&&(gl=!1,$t=e,vl=l),o=e.pendingLanes,o===0&&(Wt=null),Ys(n.stateNode),Ve(e,de()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(hl)throw hl=!1,e=fi,fi=null,e;return(vl&1)!==0&&e.tag!==0&&jn(),o=e.pendingLanes,(o&1)!==0?e===mi?vr++:(vr=0,mi=e):vr=0,Ut(),null}function jn(){if($t!==null){var e=la(vl),t=lt.transition,n=K;try{if(lt.transition=null,K=16>e?16:e,$t===null)var r=!1;else{if(e=$t,$t=null,vl=0,(U&6)!==0)throw Error(h(331));var l=U;for(U|=4,P=e.current;P!==null;){var o=P,i=o.child;if((P.flags&16)!==0){var u=o.deletions;if(u!==null){for(var s=0;s<u.length;s++){var m=u[s];for(P=m;P!==null;){var y=P;switch(y.tag){case 0:case 11:case 15:mr(8,y,o)}var k=y.child;if(k!==null)k.return=y,P=k;else for(;P!==null;){y=P;var g=y.sibling,N=y.return;if(ts(y),y===m){P=null;break}if(g!==null){g.return=N,P=g;break}P=N}}}var _=o.alternate;if(_!==null){var I=_.child;if(I!==null){_.child=null;do{var pe=I.sibling;I.sibling=null,I=pe}while(I!==null)}}P=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,P=i;else e:for(;P!==null;){if(o=P,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:mr(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,P=p;break e}P=o.return}}var c=e.current;for(P=c;P!==null;){i=P;var f=i.child;if((i.subtreeFlags&2064)!==0&&f!==null)f.return=i,P=f;else e:for(i=c;P!==null;){if(u=P,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:pl(9,u)}}catch(T){ue(u,u.return,T)}if(u===i){P=null;break e}var w=u.sibling;if(w!==null){w.return=u.return,P=w;break e}P=u.return}}if(U=l,Ut(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(Nr,e)}catch{}r=!0}return r}finally{K=n,lt.transition=t}}return!1}function vs(e,t,n){t=In(n,t),t=Au(e,t,1),e=Ht(e,t,1),t=Ae(),e!==null&&(Hn(e,1,t),Ve(e,t))}function ue(e,t,n){if(e.tag===3)vs(e,e,n);else for(;t!==null;){if(t.tag===3){vs(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wt===null||!Wt.has(r))){e=In(n,e),e=Ou(t,e,1),t=Ht(t,e,1),e=Ae(),t!==null&&(Hn(t,1,e),Ve(t,e));break}}t=t.return}}function xd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ae(),e.pingedLanes|=e.suspendedLanes&n,Se===e&&(Pe&n)===n&&(ke===4||ke===3&&(Pe&130023424)===Pe&&500>de()-pi?on(e,0):di|=n),Ve(e,t)}function ys(e,t){t===0&&((e.mode&1)===0?t=1:(t=zr,zr<<=1,(zr&130023424)===0&&(zr=4194304)));var n=Ae();e=Nt(e,t),e!==null&&(Hn(e,t,n),Ve(e,n))}function wd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ys(e,n)}function Ed(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(h(314))}r!==null&&r.delete(t),ys(e,n)}var ks;ks=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Fe.current)Be=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Be=!1,sd(e,t,n);Be=(e.flags&131072)!==0}else Be=!1,le&&(t.flags&1048576)!==0&&qa(t,Xr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;cl(e,t),e=t.pendingProps;var l=wn(t,_e.current);zn(t,n),l=Wo(null,t,r,e,l,n);var o=$o();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ue(r)?(o=!0,Gr(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Oo(t),l.updater=ul,t.stateNode=l,l._reactInternals=t,Jo(t,r,e,n),t=ei(null,t,r,!0,o,n)):(t.tag=0,le&&o&&Po(t),De(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(cl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Cd(r),e=ct(r,e),l){case 0:t=bo(null,t,r,e,n);break e;case 1:t=Qu(null,t,r,e,n);break e;case 11:t=Bu(null,t,r,e,n);break e;case 14:t=Hu(null,t,r,ct(r.type,e),n);break e}throw Error(h(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),bo(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),Qu(e,t,r,l,n);case 3:e:{if(Gu(t),e===null)throw Error(h(387));r=t.pendingProps,o=t.memoizedState,l=o.element,au(e,t),tl(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=In(Error(h(423)),t),t=Yu(e,t,r,n,l);break e}else if(r!==l){l=In(Error(h(424)),t),t=Yu(e,t,r,n,l);break e}else for(Je=Ot(t.stateNode.containerInfo.firstChild),Xe=t,le=!0,st=null,n=ou(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Cn(),r===l){t=zt(e,t,n);break e}De(e,t,r,n)}t=t.child}return t;case 5:return cu(t),e===null&&Io(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,xo(r,l)?i=null:o!==null&&xo(r,o)&&(t.flags|=32),$u(e,t),De(e,t,i,n),t.child;case 6:return e===null&&Io(t),null;case 13:return Ku(e,t,n);case 4:return Mo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Nn(t,null,r,n):De(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),Bu(e,t,r,l,n);case 7:return De(e,t,t.pendingProps,n),t.child;case 8:return De(e,t,t.pendingProps.children,n),t.child;case 12:return De(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,b(qr,r._currentValue),r._currentValue=i,o!==null)if(ut(o.value,i)){if(o.children===l.children&&!Fe.current){t=zt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){i=o.child;for(var s=u.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=Pt(-1,n&-n),s.tag=2;var m=o.updateQueue;if(m!==null){m=m.shared;var y=m.pending;y===null?s.next=s:(s.next=y.next,y.next=s),m.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Do(o.return,n,t),u.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(h(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Do(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}De(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,zn(t,n),l=nt(l),r=r(l),t.flags|=1,De(e,t,r,n),t.child;case 14:return r=t.type,l=ct(r,t.pendingProps),l=ct(r.type,l),Hu(e,t,r,l,n);case 15:return Vu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),cl(e,t),t.tag=1,Ue(r)?(e=!0,Gr(t)):e=!1,zn(t,n),ju(t,r,l),Jo(t,r,l,n),ei(null,t,r,!0,e,n);case 19:return Ju(e,t,n);case 22:return Wu(e,t,n)}throw Error(h(156,t.tag))};function xs(e,t){return bi(e,t)}function Sd(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ot(e,t,n,r){return new Sd(e,t,n,r)}function xi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cd(e){if(typeof e=="function")return xi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===G)return 11;if(e===ht)return 14}return 2}function Yt(e,t){var n=e.alternate;return n===null?(n=ot(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function wl(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")xi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case we:return un(n.children,l,o,t);case je:i=8,l|=8;break;case mt:return e=ot(12,n,t,l|2),e.elementType=mt,e.lanes=o,e;case Z:return e=ot(13,n,t,l),e.elementType=Z,e.lanes=o,e;case it:return e=ot(19,n,t,l),e.elementType=it,e.lanes=o,e;case ae:return El(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case E:i=10;break e;case H:i=9;break e;case G:i=11;break e;case ht:i=14;break e;case Me:i=16,r=null;break e}throw Error(h(130,e==null?e:typeof e,""))}return t=ot(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function un(e,t,n,r){return e=ot(7,e,r,t),e.lanes=n,e}function El(e,t,n,r){return e=ot(22,e,r,t),e.elementType=ae,e.lanes=n,e.stateNode={isHidden:!1},e}function wi(e,t,n){return e=ot(6,e,null,t),e.lanes=n,e}function Ei(e,t,n){return t=ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Nd(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kl(0),this.expirationTimes=Kl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Si(e,t,n,r,l,o,i,u,s){return e=new Nd(e,t,n,u,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=ot(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Oo(o),e}function Pd(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xe,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ws(e){if(!e)return Ft;e=e._reactInternals;e:{if(Xt(e)!==e||e.tag!==1)throw Error(h(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ue(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(h(171))}if(e.tag===1){var n=e.type;if(Ue(n))return Xa(e,n,t)}return t}function Es(e,t,n,r,l,o,i,u,s){return e=Si(n,r,!0,e,l,o,i,u,s),e.context=ws(null),n=e.current,r=Ae(),l=Qt(n),o=Pt(r,l),o.callback=t??null,Ht(n,o,l),e.current.lanes=l,Hn(e,l,r),Ve(e,r),e}function Sl(e,t,n,r){var l=t.current,o=Ae(),i=Qt(l);return n=ws(n),t.context===null?t.context=n:t.pendingContext=n,t=Pt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Ht(l,t,i),e!==null&&(ft(e,l,i,o),el(e,l,i)),i}function Cl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ss(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ci(e,t){Ss(e,t),(e=e.alternate)&&Ss(e,t)}function zd(){return null}var Cs=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ni(e){this._internalRoot=e}Nl.prototype.render=Ni.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(h(409));Sl(e,t,null,null)},Nl.prototype.unmount=Ni.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ln(function(){Sl(null,e,null,null)}),t[wt]=null}};function Nl(e){this._internalRoot=e}Nl.prototype.unstable_scheduleHydration=function(e){if(e){var t=aa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jt.length&&t!==0&&t<jt[n].priority;n++);jt.splice(n,0,e),n===0&&ca(e)}};function Pi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ns(){}function _d(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var m=Cl(i);o.call(m)}}var i=Es(t,r,e,0,null,!1,!1,"",Ns);return e._reactRootContainer=i,e[wt]=i.current,tr(e.nodeType===8?e.parentNode:e),ln(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var m=Cl(s);u.call(m)}}var s=Si(e,0,!1,null,null,!1,!1,"",Ns);return e._reactRootContainer=s,e[wt]=s.current,tr(e.nodeType===8?e.parentNode:e),ln(function(){Sl(t,s,n,r)}),s}function zl(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var u=l;l=function(){var s=Cl(i);u.call(s)}}Sl(t,i,e,l)}else i=_d(n,t,e,l,r);return Cl(i)}oa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Bn(t.pendingLanes);n!==0&&(Xl(t,n|1),Ve(t,de()),(U&6)===0&&(Ln=de()+500,Ut()))}break;case 13:ln(function(){var r=Nt(e,1);if(r!==null){var l=Ae();ft(r,e,1,l)}}),Ci(e,1)}},Jl=function(e){if(e.tag===13){var t=Nt(e,134217728);if(t!==null){var n=Ae();ft(t,e,134217728,n)}Ci(e,134217728)}},ia=function(e){if(e.tag===13){var t=Qt(e),n=Nt(e,t);if(n!==null){var r=Ae();ft(n,e,t,r)}Ci(e,t)}},aa=function(){return K},ua=function(e,t){var n=K;try{return K=e,t()}finally{K=n}},Vl=function(e,t,n){switch(t){case"input":if(Dl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=$r(r);if(!l)throw Error(h(90));Li(r),Dl(r,l)}}}break;case"textarea":Mi(e,n);break;case"select":t=n.value,t!=null&&sn(e,!!n.multiple,t,!1)}},Gi=vi,Yi=ln;var Id={usingClientEntryPoint:!1,Events:[lr,kn,$r,$i,Qi,vi]},yr={findFiberByHostInstance:Jt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Td={bundleType:yr.bundleType,version:yr.version,rendererPackageName:yr.rendererPackageName,rendererConfig:yr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Zi(e),e===null?null:e.stateNode},findFiberByHostInstance:yr.findFiberByHostInstance||zd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{Nr=_l.inject(Td),gt=_l}catch{}}return We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Id,We.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pi(t))throw Error(h(200));return Pd(e,t,null,n)},We.createRoot=function(e,t){if(!Pi(e))throw Error(h(299));var n=!1,r="",l=Cs;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Si(e,1,!1,null,null,n,!1,r,l),e[wt]=t.current,tr(e.nodeType===8?e.parentNode:e),new Ni(t)},We.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(h(188)):(e=Object.keys(e).join(","),Error(h(268,e)));return e=Zi(t),e=e===null?null:e.stateNode,e},We.flushSync=function(e){return ln(e)},We.hydrate=function(e,t,n){if(!Pl(t))throw Error(h(200));return zl(null,e,t,!0,n)},We.hydrateRoot=function(e,t,n){if(!Pi(e))throw Error(h(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=Cs;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Es(t,null,e,1,n??null,l,!1,o,i),e[wt]=t.current,tr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Nl(t)},We.render=function(e,t,n){if(!Pl(t))throw Error(h(200));return zl(null,e,t,!1,n)},We.unmountComponentAtNode=function(e){if(!Pl(e))throw Error(h(40));return e._reactRootContainer?(ln(function(){zl(null,null,e,!1,function(){e._reactRootContainer=null,e[wt]=null})}),!0):!1},We.unstable_batchedUpdates=vi,We.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Pl(n))throw Error(h(200));if(e==null||e._reactInternals===void 0)throw Error(h(38));return zl(e,t,n,!1,r)},We.version="18.3.1-next-f1338f8080-20240426",We}var Rs;function Md(){if(Rs)return _i.exports;Rs=1;function x(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x)}catch(S){console.error(S)}}return x(),_i.exports=Od(),_i.exports}var Ls;function Fd(){if(Ls)return Il;Ls=1;var x=Md();return Il.createRoot=x.createRoot,Il.hydrateRoot=x.hydrateRoot,Il}var Ud=Fd();const Rl=[{id:"01",name:"Document Intelligence",code:"DOC/AI",type:"AI",stack:["React","Node.js","TypeScript","MongoDB","OCR","Gemini","Claude"],desc:"An intelligent workspace that turns unstructured documents into useful information.",details:["Upload PDF, image and text files with OCR extraction.","AI summarization, classification and entity extraction.","Background processing, search, tags and dashboard analytics.","JWT authentication and REST APIs."],color:"#a78bfa",repo:"https://github.com/sriniketan1705/ai-document-processor",live:""},{id:"02",name:"Inventory & Order Management",code:"STOCK/AI",type:"Full Stack",stack:["React","Node.js","Express","MongoDB","AI APIs"],desc:"A connected inventory system for products, suppliers, customers and sales.",details:["Automatic stock updates and order processing.","Supplier and customer management.","AI-assisted inventory insights.","Responsive management dashboard."],color:"#5eead4",repo:"https://github.com/sriniketan1705/velozity-inventory-management",live:"https://velozity-inventory-management-lovat.vercel.app"},{id:"03",name:"Network Intrusion Detection",code:"NET/GUARD",type:"Machine Learning",stack:["Python","Flask","Scikit-learn","Pandas"],desc:"Machine learning that identifies potentially malicious network traffic.",details:["Random Forest classifier trained on NSL-KDD data.","Data cleaning and label encoding.","CSV prediction, confidence scoring and dashboard."],color:"#60a5fa",repo:"https://github.com/sriniketan1705/FINAL-NIDS",live:""},{id:"04",name:"Lumen Studio",code:"LUMEN.",type:"Frontend",stack:["HTML","CSS","JavaScript","UI/UX"],desc:"A creative frontend experience exploring modern visual design.",details:["Responsive layout and typography.","Clear visual hierarchy and engaging user experience.","Built with standard browser technologies."],color:"#fb923c",repo:"https://github.com/sriniketan1705/lumen-studio",live:""},{id:"05",name:"Feedback & Bug Reporting",code:"BUG/FLOW",type:"AI",stack:["React","Redux","Node.js","MongoDB","Socket.IO","AI APIs"],desc:"A real-time platform that takes feedback from submission to resolution.",details:["Embeddable feedback widget with screenshot capture.","Issue tracking, team assignments and feature voting.","Real-time notifications with Socket.IO.","AI classification, summaries and duplicate detection."],color:"#f472b6",repo:"https://github.com/sriniketan1705/feedback-bug-platform",live:""}],Bd={Frontend:["React.js","Redux","Next.js","JavaScript","TypeScript","HTML5","CSS3","Responsive Design"],Backend:["Node.js","Express.js","REST APIs","JWT Authentication","API Integration","Error Handling"],Database:["MongoDB","MySQL","SQL Queries","Schema Design","CRUD Operations"],Intelligence:["Gemini API","Claude API","LLM Integration","OCR","Python"],Tools:["Git","GitHub","VS Code","JIRA","Cursor","GitHub Copilot","Vercel","Render"]},Hd={"React.js":"Building reusable components, interactive interfaces and modern web applications.",Redux:"Managing predictable application state across complex React interfaces.","Next.js":"Developing full-stack React applications with server rendering and routing.",JavaScript:"Creating dynamic and interactive web applications.",TypeScript:"Building maintainable applications with type-safe JavaScript.",HTML5:"Creating semantic and accessible web page structures.",CSS3:"Designing responsive layouts, transitions and animations.","Responsive Design":"Creating interfaces that adapt across mobile, tablet and desktop screens.","Node.js":"Building server-side applications and scalable backend services.","Express.js":"Developing RESTful APIs and backend applications.","REST APIs":"Connecting frontend applications with backend services through structured APIs.","JWT Authentication":"Implementing token-based authentication for protected application resources.","API Integration":"Connecting external services and APIs with web applications.","Error Handling":"Managing failures and providing reliable application responses.",MongoDB:"Working with document-based databases for modern applications.",MySQL:"Managing relational databases and structured application data.","SQL Queries":"Retrieving and manipulating relational database records.","Schema Design":"Designing organized and maintainable database structures.","CRUD Operations":"Implementing create, read, update and delete functionality.","Gemini API":"Integrating Google's generative AI models into intelligent applications.","Claude API":"Integrating Anthropic's language models into AI-powered workflows.","LLM Integration":"Connecting large language models with practical software applications.",OCR:"Extracting machine-readable text from images and scanned documents.",Python:"Developing applications, automation and data-processing solutions.",Git:"Managing source code versions and development workflows.",GitHub:"Hosting repositories and collaborating on software projects.","VS Code":"Developing, debugging and maintaining applications.",JIRA:"Tracking development tasks, issues and project workflows.",Cursor:"Using AI-assisted development tools to improve coding productivity.","GitHub Copilot":"Using AI-assisted coding suggestions during software development.",Vercel:"Deploying and hosting frontend and full-stack web applications.",Render:"Deploying backend services and web applications."};function Vd(x){return Hd[x]||`Using ${x} as part of my technical toolkit to build software applications.`}const Ll="https://github.com/sriniketan1705",js="sriniketanuk@gmail.com",Tl="sriniketanuk@gmail.com",Wd="https://github.com/sriniketan1705";function $d(){const[x,S]=fe.useState({name:"",email:"",subject:"",message:""});function h(A){S({...x,[A.target.name]:A.target.value})}function X(A){A.preventDefault();const Q=encodeURIComponent(x.subject),se=encodeURIComponent(`Name: ${x.name}
Email: ${x.email}

${x.message}`);window.location.href=`mailto:${Tl}?subject=${Q}&body=${se}`}return a.createElement(a.Fragment,null,a.createElement("section",{className:"contact-section",id:"contact"},a.createElement("div",{className:"contact-left"},a.createElement("div",{className:"contact-kicker"},a.createElement("span",null),"GET IN TOUCH"),a.createElement("h2",null,"Let's Work",a.createElement("br",null),"Together",a.createElement("span",null,".")),a.createElement("p",{className:"contact-description"},"Have a project in mind? Want to collaborate or just say hello? I'd love to hear from you."),a.createElement("div",{className:"contact-details"},a.createElement("div",{className:"contact-detail"},a.createElement("div",{className:"contact-icon"},a.createElement("svg",{viewBox:"0 0 24 24",fill:"none"},a.createElement("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2",stroke:"currentColor",strokeWidth:"1.7"}),a.createElement("path",{d:"m3 7 9 6 9-6",stroke:"currentColor",strokeWidth:"1.7"}))),a.createElement("div",null,a.createElement("small",null,"Email"),a.createElement("a",{href:`mailto:${Tl}`},Tl))),a.createElement("div",{className:"contact-detail"},a.createElement("div",{className:"contact-icon"},a.createElement("svg",{viewBox:"0 0 24 24",fill:"none"},a.createElement("circle",{cx:"12",cy:"12",r:"9",stroke:"currentColor",strokeWidth:"1.7"}),a.createElement("path",{d:"M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z",stroke:"currentColor",strokeWidth:"1.5"}))),a.createElement("div",null,a.createElement("small",null,"Availability"),a.createElement("p",null,"Open to opportunities")))),a.createElement("div",{className:"contact-socials"},a.createElement("small",null,"Find me online"),a.createElement("div",{className:"contact-social-row"},a.createElement("a",{href:Wd,target:"_blank",rel:"noreferrer","aria-label":"GitHub"},a.createElement("svg",{viewBox:"0 0 24 24",fill:"none"},a.createElement("path",{d:"M9 19c-4 1.5-4-2-6-2.5m12 5v-3.9c0-1 .1-1.5-.5-2.1 2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.5 1.3a13 13 0 0 0-6.2 0C6.4 2.6 5.4 3 5.4 3a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4 9.6c0 4.7 2.8 5.7 5.5 6-.5.5-.6 1-.5 2.1v3.8",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"}))),a.createElement("a",{href:`mailto:${Tl}`,"aria-label":"Email"},a.createElement("svg",{viewBox:"0 0 24 24",fill:"none"},a.createElement("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2",stroke:"currentColor",strokeWidth:"1.7"}),a.createElement("path",{d:"m3 7 9 6 9-6",stroke:"currentColor",strokeWidth:"1.7"})))))),a.createElement("form",{className:"contact-form",onSubmit:X},a.createElement("div",{className:"contact-form-heading"},a.createElement("h3",null,"Send a Message"),a.createElement("span",null,"↗")),a.createElement("div",{className:"contact-form-grid"},a.createElement("label",null,"Your Name",a.createElement("input",{name:"name",placeholder:"John Doe",value:x.name,onChange:h,required:!0})),a.createElement("label",null,"Email Address",a.createElement("input",{name:"email",type:"email",placeholder:"john@example.com",value:x.email,onChange:h,required:!0}))),a.createElement("label",null,"Subject",a.createElement("input",{name:"subject",placeholder:"Project inquiry",value:x.subject,onChange:h,required:!0})),a.createElement("label",null,"Message",a.createElement("textarea",{name:"message",placeholder:"Tell me about your project or idea...",value:x.message,onChange:h,required:!0})),a.createElement("button",{className:"contact-send-button",type:"submit"},a.createElement("svg",{viewBox:"0 0 24 24",fill:"none"},a.createElement("path",{d:"m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})),"Send Message",a.createElement("span",null,"→")))),a.createElement("footer",{className:"contact-footer"},a.createElement("div",null,a.createElement("strong",null,"SRI NIKETAN",a.createElement("span",null,".")),a.createElement("p",null,"Software Developer · AI Enthusiast")),a.createElement("div",{className:"contact-footer-right"},a.createElement("p",null,"© ",new Date().getFullYear()," Sri Niketan. All rights reserved."),a.createElement("p",null,"Built with passion & a little coffee ☕"))))}function It({children:x}){const S=fe.useRef(null);return fe.useEffect(()=>{const h=S.current;if(!("IntersectionObserver"in window)){h.classList.add("visible");return}const X=new IntersectionObserver(([A])=>{A.isIntersecting&&(h.classList.add("visible"),X.unobserve(h))},{threshold:.15});return X.observe(h),()=>X.disconnect()},[]),a.createElement("div",{ref:S,className:"profile-reveal"},x)}function Ri({number:x,title:S}){return a.createElement("header",{className:"profile-heading"},a.createElement("p",null,x),a.createElement("h2",null,S,a.createElement("span",null,".")))}function Qd(){const x=[["Degree","B.E. Computer Science"],["CGPA","8.25 / 10"],["Primary stack","MERN"],["Languages","English · Tamil"],["Location","Tamil Nadu, India"],["Preferred roles","Full Stack Developer / MERN Stack Developer"]];return a.createElement("section",{id:"about",className:"profile-section"},a.createElement(It,null,a.createElement(Ri,{number:"01 / THE PERSON",title:"A little about me"})),a.createElement(It,null,a.createElement("div",{className:"about-layout"},a.createElement("h3",null,"Curious by nature.",a.createElement("br",null),"Practical by approach.",a.createElement("br",null),a.createElement("span",null,"Always learning by building.")),a.createElement("p",null,"I’m a Computer Science Engineering graduate with hands-on experience from a Full Stack Developer internship and practical work building web applications. I enjoy connecting the pieces — designing interfaces, writing APIs, working with databases, integrating services, and fixing the details that make software reliable.",a.createElement("br",null),a.createElement("br",null),"I care about building things that are clear, useful, and easy to work with."))),a.createElement("div",{className:"profile-grid"},x.map(([S,h],X)=>a.createElement(It,{key:S},a.createElement("article",{className:"profile-tile",style:{position:"relative"}},a.createElement("small",{style:{display:"block",paddingRight:"42px"}},S),a.createElement("span",{style:{position:"absolute",top:"22px",right:"22px",color:"#a78bfa",fontSize:"12px",lineHeight:"1.5",fontWeight:600}},String(X+1).padStart(2,"0")),a.createElement("strong",{style:{display:"block",marginTop:"16px"}},h))))))}function Gd(){const x=[{number:"01",date:"JUL — 2025",type:"INTERNSHIP",role:"Full Stack Developer Intern",org:"Scion R&D",summary:"Building across the frontend, backend and everything in between.",points:["Developed full-stack features using React, Node.js, JavaScript and MongoDB.","Integrated third-party APIs and handled request/response flows.","Debugged, tested and optimized application functionality.","Used Git and GitHub for development, testing and documentation."],tags:["React","Node.js","MongoDB","REST API","Git"],mark:"↗"},{number:"02",date:"11 — 31 DEC 2025",type:"TRAINING PROGRAM",role:"Java Software Developer Trainee",org:"Infosys Foundation & ICT Academy",summary:"An intensive Java program at Anjalai Ammal Mahalingam Engineering College, Tiruvarur.",points:["Completed the program with Grade A+.","Trained in Core Java, OOP, Collections, exception handling and SQL.","Built practical Java backend projects using Spring Boot, REST APIs and MySQL."],tags:["Java","OOP","Collections","Spring Boot","REST API","MySQL"],mark:"A+"}];return a.createElement("section",{id:"experience",className:"profile-section xp-redesign"},a.createElement("style",null,`
      .xp-redesign .xp-intro{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:30px}
      .xp-redesign .xp-intro h2{margin:10px 0 0;font-size:clamp(36px,6vw,76px);letter-spacing:-.06em;line-height:1.05}
      .xp-redesign .xp-intro h2 span{color:#a78bfa}
      .xp-redesign .xp-kicker{color:#a78bfa;font-size:11px;letter-spacing:3px}
      .xp-redesign .xp-note{color:#92909e;font-size:12px;max-width:180px;line-height:1.7}
      .xp-redesign .xp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
      .xp-redesign .xp-card{position:relative;overflow:hidden;background:#14131a;border:1px solid #302a40;border-radius:22px;padding:26px;transition:transform .3s,border-color .3s,box-shadow .3s}
      .xp-redesign .xp-card:hover{transform:translateY(-5px);border-color:#a78bfa;box-shadow:0 16px 40px #0004}
      .xp-redesign .xp-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:20px;border-bottom:1px solid #2c2936}
      .xp-redesign .xp-type{color:#bdaaff;font-size:10px;letter-spacing:1.5px;display:flex;align-items:center;gap:8px}
      .xp-redesign .xp-type:before{content:"";width:7px;height:7px;border-radius:50%;background:#a78bfa;box-shadow:0 0 10px #a78bfa}
      .xp-redesign .xp-date{color:#aaa8b8;font-size:11px;white-space:nowrap}
      .xp-redesign .xp-number{position:absolute;right:20px;top:55px;font-size:90px;line-height:1;font-weight:800;color:#ffffff07;pointer-events:none}
      .xp-redesign .xp-org{display:block;margin-top:28px;color:#a78bfa;font-size:13px}
      .xp-redesign .xp-card h3{margin:10px 0 14px;font-size:clamp(23px,3vw,32px);line-height:1.2;letter-spacing:-.04em;color:#f5f3ff}
      .xp-redesign .xp-summary{color:#aaa8b8;font-size:14px;line-height:1.7;min-height:48px}
      .xp-redesign .xp-points{list-style:none;padding:0;margin:20px 0;display:grid;gap:12px}
      .xp-redesign .xp-points li{display:flex;gap:10px;color:#d0ced9;font-size:13px;line-height:1.65}
      .xp-redesign .xp-points li:before{content:"✳";color:#a78bfa;flex:none}
      .xp-redesign .xp-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:24px}
      .xp-redesign .xp-tags span{padding:6px 10px;border:1px solid #3c3154;border-radius:8px;background:#a78bfa0d;color:#c4b5fd;font-size:11px}
      @media(max-width:800px){.xp-redesign .xp-grid{grid-template-columns:1fr}.xp-redesign .xp-intro{display:block}.xp-redesign .xp-note{margin-top:16px}.xp-redesign .xp-card{padding:20px}.xp-redesign .xp-summary{min-height:auto}}
      @media(prefers-reduced-motion:reduce){.xp-redesign .xp-card{transition:none}}
    `),a.createElement(It,null,a.createElement("header",{className:"xp-intro"},a.createElement("div",null,a.createElement("div",{className:"xp-kicker"},"03 / EXPERIENCE"),a.createElement("h2",null,"Learning.",a.createElement("br",null),"By ",a.createElement("span",null,"doing."))),a.createElement("p",{className:"xp-note"},"Two experiences. Two different stacks. One direction — building useful software."))),a.createElement("div",{className:"xp-grid"},x.map(S=>a.createElement(It,{key:S.number},a.createElement("article",{className:"xp-card"},a.createElement("div",{className:"xp-top"},a.createElement("span",{className:"xp-type"},S.type),a.createElement("span",{className:"xp-date"},S.date)),a.createElement("span",{className:"xp-number","aria-hidden":"true"},S.number),a.createElement("span",{className:"xp-org"},S.org),a.createElement("h3",null,S.role),a.createElement("p",{className:"xp-summary"},S.summary),a.createElement("ul",{className:"xp-points"},S.points.map(h=>a.createElement("li",{key:h},h))),a.createElement("div",{className:"xp-tags"},S.tags.map(h=>a.createElement("span",{key:h},h))))))))}function Yd(){return a.createElement("section",{id:"education",className:"profile-section"},a.createElement(It,null,a.createElement(Ri,{number:"05 / EDUCATION",title:"The foundation"})),a.createElement(It,null,a.createElement("article",{className:"profile-card education-card"},a.createElement("div",null,a.createElement("small",null,"2022 — 2026"),a.createElement("h3",null,"Anjalai Ammal Mahalingam Engineering College"),a.createElement("p",null,"Bachelor of Engineering · Computer Science Engineering"),a.createElement("small",null,"NOV 2022 — MAY 2026")),a.createElement("div",{className:"cgpa-ring"},a.createElement("div",null,a.createElement("strong",null,"8.25"),a.createElement("small",null,"CGPA / 10"))))))}function Kd(){const x=[["☕","Java Software Developer Certificate","Infosys Foundation & ICT Academy"],["⌘","Full Stack Development Internship Certificate","Scion Research and Development"]];return a.createElement("section",{id:"certifications",className:"profile-section"},a.createElement(It,null,a.createElement(Ri,{number:"06 / CERTIFICATIONS",title:"Learning milestones"})),a.createElement("div",{className:"certificate-grid"},x.map(([S,h,X],A)=>a.createElement(It,{key:h},a.createElement("article",{className:"profile-card certificate-card"},a.createElement("div",null,a.createElement("span",null,S),a.createElement("small",null,"0",A+1," / CERTIFIED")),a.createElement("h3",null,h),a.createElement("p",null,X),a.createElement("footer",null,a.createElement("small",null,"2025"),a.createElement("span",null,"✦")))))))}function Xd(x){const S=x.toLowerCase();if(/^(hi|hey|hello)\b/.test(S))return"Hey! 👋 I'm the portfolio assistant. You can ask me about projects, skills, experience or contact details.";if(S.includes("contact")||S.includes("email")||S.includes("hire"))return`You can contact me at ${js}. You can also explore my GitHub projects at ${Ll}.`;if(S.includes("github")||S.includes("repository"))return`Here is my GitHub profile: ${Ll}. Each project also has a View Code button.`;const h=Rl.find(X=>X.name.toLowerCase().split(/\s+/).some(A=>A.length>3&&S.includes(A)));return h?`${h.name}: ${h.desc} It uses ${h.stack.join(", ")}. Features include ${h.details.join(" ")}`:S.includes("project")||S.includes("built")||S.includes("work")?"My portfolio includes "+Rl.map(X=>X.name).join(", ")+". Which project would you like to explore?":S.includes("skill")||S.includes("technology")||S.includes("stack")?"My toolkit includes React, JavaScript, TypeScript, Node.js, Express, MongoDB, MySQL, Python, AI APIs, Git, GitHub, Vercel and more. You can click any skill in the Toolkit section to explore it.":S.includes("experience")||S.includes("about")?"I'm a developer interested in full-stack development, intelligent applications and practical software solutions. My work covers frontend interfaces, backend APIs, databases and AI integrations.":S.includes("ai")||S.includes("machine learning")?"My AI-related projects include Document Intelligence, Network Intrusion Detection and Feedback & Bug Reporting. I also work with OCR, Gemini API, Claude API and LLM integration.":S.includes("resume")||S.includes("cv")?`You can explore my projects and technical skills here, or contact me at ${js} for further information.`:"I can help you explore my portfolio. Try asking about my projects, skills, AI experience, GitHub or contact details!"}const Ds={"React.js":"⚛",Redux:"◈","Next.js":"▲",JavaScript:"JS",TypeScript:"TS",HTML5:"5",CSS3:"#","Responsive Design":"▣","Node.js":"⬡","Express.js":"EX","REST APIs":"{}","JWT Authentication":"🔐","API Integration":"↔","Error Handling":"!",MongoDB:"◉",MySQL:"DB","SQL Queries":"SQL","Schema Design":"◇","CRUD Operations":"+","Gemini API":"✦","Claude API":"✳","LLM Integration":"AI",OCR:"⌕",Python:"Py",Git:"◇",GitHub:"⌘","VS Code":"⌁",JIRA:"J",Cursor:"↗","GitHub Copilot":"✧",Vercel:"▲",Render:"R"};function Jd(){const[x,S]=fe.useState(null),[h,X]=fe.useState(!1),[A,Q]=fe.useState(!1),[se,ze]=fe.useState(""),[me,Le]=fe.useState([{role:"assistant",text:"Hey! 👋 I'm your portfolio assistant. Ask me anything about my projects, skills or experience."}]),[qe,ce]=fe.useState(""),[ne,$e]=fe.useState(""),[he,J]=fe.useState(!1),B=fe.useRef(null),be=fe.useRef(null),Qe=fe.useRef(null),Oe=fe.useRef(null);fe.useEffect(()=>{const E=setTimeout(()=>{Q(!0)},1500),H=setTimeout(()=>{Q(!1)},9e3);return()=>{clearTimeout(E),clearTimeout(H)}},[]),fe.useEffect(()=>{if(!he||!qe)return;let E=0,H;const G=setTimeout(()=>{H=setInterval(()=>{E++,$e(qe.slice(0,E)),E>=qe.length&&(clearInterval(H),Le(Z=>[...Z,{role:"assistant",text:qe}]),$e(""),ce(""),J(!1))},22)},750);return()=>{clearTimeout(G),clearInterval(H)}},[he,qe]),fe.useEffect(()=>{B.current&&(B.current.scrollTop=B.current.scrollHeight)},[me,ne,he]),fe.useEffect(()=>{var E;h&&((E=be.current)==null||E.focus())},[h]),fe.useEffect(()=>{var G;if(!x)return;Oe.current=document.activeElement,(G=Qe.current)==null||G.focus();const E=document.body.style.overflow;document.body.style.overflow="hidden";function H(Z){Z.key==="Escape"&&S(null)}return window.addEventListener("keydown",H),()=>{var Z;document.body.style.overflow=E,window.removeEventListener("keydown",H),(Z=Oe.current)==null||Z.focus()}},[x]);function ge(E){S({type:"project",data:E})}function Ge(E,H){S({type:"skill",data:{name:E,category:H}})}function xe(){S(null)}function we(){X(E=>!E),Q(!1)}function je(E,H=""){E==null||E.preventDefault();const G=(H||se).trim();!G||he||(Le(Z=>[...Z,{role:"user",text:G}]),ze(""),$e(""),ce(Xd(G)),J(!0))}function mt(E,H){(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),ge(H))}return a.createElement("div",{className:"nk-app"},a.createElement("style",null,Zd),a.createElement("header",{className:"nk-header"},a.createElement("a",{href:"#home",className:"nk-logo"},"SN",a.createElement("span",null,".")),a.createElement("nav",{className:"nk-nav"},a.createElement("a",{href:"#home"},"Home"),a.createElement("a",{href:"#projects"},"Projects"),a.createElement("a",{href:"#skills"},"Skills"),a.createElement("a",{href:"#contact"},"Contact")),a.createElement("a",{href:Ll,target:"_blank",rel:"noopener noreferrer",className:"nk-nav-github"},"GitHub ↗")),a.createElement("main",{className:"nk-container"},a.createElement("section",{className:"nk-hero",id:"home"},a.createElement("div",{className:"nk-hero-content"},a.createElement("div",{className:"nk-availability"},a.createElement("span",null),"AVAILABLE FOR OPPORTUNITIES"),a.createElement("p",{className:"nk-hero-label"},"FULL STACK DEVELOPER",a.createElement("span",null," / "),"AI ENTHUSIAST"),a.createElement("h1",null,"Building things",a.createElement("br",null),"that ",a.createElement("em",null,"matter.")),a.createElement("p",{className:"nk-hero-description"},"I design and build intelligent, scalable and meaningful digital experiences. From interactive interfaces to powerful backend systems and AI-powered applications."),a.createElement("div",{className:"nk-hero-buttons"},a.createElement("a",{href:"#projects",className:"nk-primary-button"},"Explore my work",a.createElement("span",null,"↗")),a.createElement("a",{href:"#contact",className:"nk-secondary-button"},"Let's talk",a.createElement("span",null,"→")))),a.createElement("div",{className:"nk-hero-visual"},a.createElement("div",{className:"nk-orbit nk-orbit-one"}),a.createElement("div",{className:"nk-orbit nk-orbit-two"}),a.createElement("div",{className:"nk-orbit nk-orbit-three"}),a.createElement("div",{className:"nk-visual-center"},a.createElement("span",null,"✳")),a.createElement("div",{className:"nk-floating-tag nk-tag-one"},a.createElement("span",null,"⚛"),"React"),a.createElement("div",{className:"nk-floating-tag nk-tag-two"},a.createElement("span",null,"✦"),"AI"),a.createElement("div",{className:"nk-floating-tag nk-tag-three"},a.createElement("span",null,"⬡"),"Node.js"),a.createElement("div",{className:"nk-floating-tag nk-tag-four"},a.createElement("span",null,"Py"),"Python"))),a.createElement("section",{className:"nk-intro-strip"},a.createElement("div",null,a.createElement("span",null,"01"),a.createElement("strong",null,"Full Stack Development")),a.createElement("div",null,a.createElement("span",null,"02"),a.createElement("strong",null,"AI Integration")),a.createElement("div",null,a.createElement("span",null,"03"),a.createElement("strong",null,"Interactive Experiences"))),a.createElement(Qd,null),a.createElement("section",{id:"projects",className:"nk-section"},a.createElement("div",{className:"nk-section-heading"},a.createElement("div",null,a.createElement("p",{className:"nk-section-number"},"02 / SELECTED WORK"),a.createElement("h2",null,"Things I've built",a.createElement("span",null,"."))),a.createElement("p",null,"A collection of projects where technology meets practical problem-solving. Click any project to explore.")),a.createElement("div",{className:"nk-project-grid"},Rl.map((E,H)=>a.createElement("article",{key:E.id,className:"nk-project-card",style:{"--project-color":E.color,"--project-index":H},onClick:()=>ge(E),onKeyDown:G=>mt(G,E),tabIndex:0,role:"button","aria-label":`Explore ${E.name}`},a.createElement("div",{className:"nk-project-top"},a.createElement("span",{className:"nk-project-id"},"/ ",E.id),a.createElement("span",{className:"nk-project-arrow"},"↗")),a.createElement("div",{className:"nk-project-art"},a.createElement("div",{className:"nk-project-ring"}),a.createElement("div",{className:"nk-project-ring nk-project-ring-inner"}),a.createElement("span",null,E.code)),a.createElement("div",{className:"nk-project-info"},a.createElement("span",{className:"nk-project-type"},E.type),a.createElement("h3",null,E.name),a.createElement("p",null,E.desc),a.createElement("div",{className:"nk-project-stack"},E.stack.slice(0,4).map(G=>a.createElement("span",{key:G},G))),a.createElement("div",{className:"nk-explore-link"},"Explore project",a.createElement("span",null,"↗"))))))),a.createElement("section",{id:"skills",className:"nk-section"},a.createElement("div",{className:"nk-section-heading"},a.createElement("div",null,a.createElement("p",{className:"nk-section-number"},"03 / TOOLKIT"),a.createElement("h2",null,"What I work with",a.createElement("span",null,"."))),a.createElement("p",null,"Technologies I use to design, build and ship. Click any skill to explore it.")),a.createElement("div",{className:"nk-skills-grid"},Object.entries(Bd).map(([E,H],G)=>a.createElement("article",{className:"nk-skill-card",key:E,style:{"--skill-index":G}},a.createElement("div",{className:"nk-skill-top"},a.createElement("h3",null,E),a.createElement("span",null,"0",G+1)),a.createElement("div",{className:"nk-skill-list"},H.map(Z=>a.createElement("button",{key:Z,type:"button",className:"nk-skill-button",onClick:()=>Ge(Z,E)},a.createElement("span",{className:"nk-skill-icon"},Ds[Z]||"✦"),a.createElement("span",null,Z),a.createElement("span",{className:"nk-skill-arrow"},"↗"),a.createElement("span",{className:"nk-ripple"})))))))),a.createElement("section",{className:"nk-about"},a.createElement("div",null,a.createElement("p",{className:"nk-section-number"},"04 / ABOUT"),a.createElement("h2",null,"Always learning",a.createElement("span",null,"."),a.createElement("br",null),"Always building",a.createElement("span",null,"."))),a.createElement("div",null,a.createElement("p",null,"I'm passionate about creating applications that combine thoughtful design, reliable engineering and intelligent technology."),a.createElement("p",null,"I enjoy exploring new tools, solving real-world problems and turning ideas into meaningful digital experiences."),a.createElement("a",{href:Ll,target:"_blank",rel:"noopener noreferrer",className:"nk-text-link"},"More about my work on GitHub ↗"))),a.createElement(Gd,null),a.createElement(Yd,null),a.createElement(Kd,null),a.createElement($d,null)),x&&a.createElement("div",{className:"nk-modal-overlay",onClick:xe},a.createElement("div",{className:"nk-modal",role:"dialog","aria-modal":"true","aria-labelledby":"nk-modal-title",onClick:E=>E.stopPropagation(),style:{"--popup-color":x.type==="project"?x.data.color:"#ae98fa"}},a.createElement("button",{ref:Qe,className:"nk-modal-close",onClick:xe,"aria-label":"Close popup"},"×"),a.createElement("div",{className:"nk-modal-icon"},x.type==="project"?"↗":Ds[x.data.name]||"✦"),a.createElement("p",{className:"nk-modal-label"},x.type==="project"?x.data.type:x.data.category),a.createElement("h2",{id:"nk-modal-title"},x.data.name),x.type==="project"?a.createElement(a.Fragment,null,a.createElement("p",{className:"nk-modal-description"},x.data.desc),a.createElement("h3",null,"Key Features"),a.createElement("ul",{className:"nk-modal-features"},x.data.details.map(E=>a.createElement("li",{key:E},a.createElement("span",null,"✦"),E))),a.createElement("h3",null,"Tech Stack"),a.createElement("div",{className:"nk-modal-tags"},x.data.stack.map(E=>a.createElement("span",{key:E},E))),x.data.repo&&a.createElement("a",{href:x.data.repo,target:"_blank",rel:"noopener noreferrer",className:"nk-modal-button"},a.createElement("span",null,a.createElement("svg",{width:"21",height:"21",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},a.createElement("path",{d:"M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.09.68-.22.68-.49v-1.74c-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.89v2.65c0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"})),"View Code"),a.createElement("span",null,"↗"))):a.createElement(a.Fragment,null,a.createElement("p",{className:"nk-modal-description"},Vd(x.data.name)),a.createElement("div",{className:"nk-skill-detail"},a.createElement("span",null,"✦"),a.createElement("div",null,a.createElement("strong",null,x.data.category," Toolkit"),a.createElement("p",null,"A technology in my toolkit for building practical, scalable and interactive software applications."))),a.createElement("h3",null,"Related Projects"),a.createElement("div",{className:"nk-related-projects"},Rl.filter(E=>{const H=x.data.name.toLowerCase().replace(/\.js$/,"");return E.stack.some(G=>G.toLowerCase().includes(H))}).map(E=>a.createElement("button",{key:E.id,onClick:()=>ge(E)},E.name,a.createElement("span",null,"↗"))))))),a.createElement("div",{className:"nk-assistant"},!h&&A&&a.createElement("button",{className:"nk-welcome-bubble",onClick:we},a.createElement("span",{className:"nk-welcome-icon"},"✦"),a.createElement("div",null,a.createElement("strong",null,"Hey! I'm your assistant"),a.createElement("small",null,"Ask me about my portfolio ✨"))),h&&a.createElement("div",{className:"nk-chat-window"},a.createElement("div",{className:"nk-chat-header"},a.createElement("div",{className:"nk-chat-avatar"},"✦"),a.createElement("div",null,a.createElement("strong",null,"Ask about me"),a.createElement("small",null,a.createElement("span",{className:"nk-online-dot"}),"Portfolio assistant")),a.createElement("button",{onClick:we,className:"nk-chat-close","aria-label":"Close assistant"},"×")),a.createElement("div",{className:"nk-chat-body",ref:B,"aria-live":"polite"},me.map((E,H)=>a.createElement("div",{key:H,className:E.role==="user"?"nk-message nk-user-message":"nk-message nk-ai-message"},E.text)),me.length===1&&!he&&a.createElement("div",{className:"nk-chat-suggestions"},a.createElement("small",null,"Quick questions"),a.createElement("div",{className:"nk-chat-suggestion-list"},["Projects?","Skills?","Experience?","AI knowledge?","Contact?"].map(E=>a.createElement("button",{key:E,type:"button",onClick:H=>je(H,E)},a.createElement("span",{"aria-hidden":"true"},"✦"),E)))),he&&a.createElement("div",{className:"nk-message nk-ai-message"},ne?a.createElement(a.Fragment,null,ne,a.createElement("span",{className:"nk-typing-cursor"},"|")):a.createElement("div",{className:"nk-typing-dots"},a.createElement("span",null),a.createElement("span",null),a.createElement("span",null)))),a.createElement("form",{className:"nk-chat-form",onSubmit:je},a.createElement("input",{ref:be,value:se,onChange:E=>ze(E.target.value),placeholder:"Ask me anything...","aria-label":"Ask a question"}),a.createElement("button",{type:"submit",disabled:!se.trim()||he,"aria-label":"Send message"},"↑")),a.createElement("div",{className:"nk-chat-footer"},"Ask about projects, skills or experience")),a.createElement("button",{className:"nk-assistant-launch",onClick:we,"aria-expanded":h},a.createElement("span",{className:"nk-launch-icon"},h?"×":"✳"),a.createElement("span",null,h?"Close assistant":"Ask about me"))))}const Zd=`

/* GLOBAL */

.nk-app {
  --background: #101116;
  --surface: #14151b;
  --surface-light: #1c1d25;
  --border: #292a34;
  --text: #f4f3f7;
  --muted: #a6a4b3;
  --purple: #ae98fa;

  min-height: 100vh;
  background: var(--background);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
  overflow-x: hidden;
  line-height: 1.5;
}

.nk-app * {
  box-sizing: border-box;
}

.nk-app button,
.nk-app input {
  font-family: inherit;
}

.nk-app a {
  text-decoration: none;
  color: inherit;
}

.nk-app button {
  -webkit-tap-highlight-color: transparent;
}

.nk-app ::selection {
  background: #ae98fa;
  color: #15131c;
}

html {
  scroll-behavior: smooth;
}

.nk-container {
  width: min(86%, 1540px);
  margin: auto;
}

.nk-section {
  padding: 100px 0;
  border-top: 1px solid var(--border);
}


/* NAVBAR */

.nk-header {
  width: min(86%, 1540px);
  min-height: 85px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.nk-logo {
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -3px;
}

.nk-logo span {
  color: var(--purple);
}

.nk-nav {
  display: flex;
  align-items: center;
  gap: 34px;
}

.nk-nav a,
.nk-nav-github {
  color: var(--muted) !important;
  font-size: 14px;
  transition: color .25s;
}

.nk-nav a:hover,
.nk-nav-github:hover {
  color: var(--purple) !important;
}


/* HERO */

.nk-hero {
  min-height: 670px;
  display: grid;
  grid-template-columns: 1.25fr .75fr;
  align-items: center;
  gap: 35px;
}

.nk-hero-content {
  animation: nk-fade-up .9s both;
}

.nk-availability {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid #373342;
  border-radius: 50px;
  color: #bcb9c9;
  font-size: 10px;
  letter-spacing: 1px;
}

.nk-availability > span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #5eead4;
  animation: nk-pulse 2s infinite;
}

.nk-hero-label {
  margin-top: 35px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 2px;
}

.nk-hero-label span {
  color: var(--purple);
}

.nk-hero h1 {
  margin: 18px 0 25px;
  font-size: clamp(50px, 7.2vw, 110px);
  line-height: .98;
  letter-spacing: -.075em;
}

.nk-hero h1 em,
.nk-contact h2 em {
  color: var(--purple);
  font-style: normal;
}

.nk-hero-description {
  max-width: 570px;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.8;
}

.nk-hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 35px;
}

.nk-primary-button,
.nk-secondary-button {
  display: inline-flex;
  align-items: center;
  gap: 30px;
  padding: 14px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  transition: transform .25s, box-shadow .25s;
}

.nk-primary-button {
  background: var(--purple);
  color: #17131f !important;
}

.nk-secondary-button {
  border: 1px solid var(--border);
  color: var(--text);
}

.nk-primary-button:hover,
.nk-secondary-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px
    rgba(174,152,250,.2);
}


/* HERO ORBIT ANIMATION */

.nk-hero-visual {
  position: relative;
  width: min(100%, 470px);
  aspect-ratio: 1;
  justify-self: center;
  display: grid;
  place-items: center;
  animation: nk-fade-up 1s .25s both;
}

.nk-orbit {
  position: absolute;
  border: 1px solid #302c3c;
  border-radius: 50%;
  animation: nk-orbit 18s linear infinite;
}

.nk-orbit-one {
  width: 90%;
  height: 90%;
}

.nk-orbit-two {
  width: 70%;
  height: 70%;
  border-style: dashed;
  animation-duration: 25s;
  animation-direction: reverse;
}

.nk-orbit-three {
  width: 50%;
  height: 50%;
  border-color: #554875;
  animation-duration: 12s;
}

.nk-visual-center {
  width: 34%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border: 1px solid #7761a8;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #3b2e57,
    #1b1824 70%
  );
  box-shadow: 0 0 75px
    rgba(174,152,250,.16);
}

.nk-visual-center span {
  color: var(--purple);
  font-size: clamp(45px, 8vw, 90px);
  animation: nk-sparkle 4s infinite;
}

.nk-floating-tag {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid #3a344c;
  border-radius: 8px;
  background: #1c1926;
  color: #ded7ef;
  font-size: 13px;
  animation: nk-float 4s infinite ease-in-out;
}

.nk-floating-tag span {
  color: var(--purple);
  font-weight: 800;
}

.nk-tag-one {
  top: 15%;
  right: 5%;
}

.nk-tag-two {
  bottom: 17%;
  right: 3%;
  animation-delay: .7s;
}

.nk-tag-three {
  top: 23%;
  left: 0;
  animation-delay: 1s;
}

.nk-tag-four {
  bottom: 12%;
  left: 10%;
  animation-delay: 1.5s;
}


/* INTRO STRIP */

.nk-intro-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 30px 0;
  border-top: 1px solid var(--border);
}

.nk-intro-strip > div {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #d4d2df;
  font-size: 14px;
}

.nk-intro-strip > div > span {
  color: var(--purple);
  font-size: 11px;
}


/* SECTION HEADING */

.nk-section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 35px;
  margin-bottom: 65px;
}

.nk-section-number {
  margin: 0;
  color: var(--purple);
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: 700;
}

.nk-section-heading h2,
.nk-about h2 {
  margin: 20px 0 0;
  font-size: clamp(40px, 5.2vw, 78px);
  line-height: 1.08;
  letter-spacing: -.065em;
}

.nk-section-heading h2 span,
.nk-about h2 span {
  color: var(--purple);
}

.nk-section-heading > p {
  max-width: 350px;
  margin: 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.7;
}


/* PROJECT CARDS */

.nk-project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.nk-project-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
  cursor: pointer;
  animation: nk-fade-up .65s both;
  animation-delay: calc(
    var(--project-index) * 100ms
  );
  transition:
    transform .3s,
    border-color .3s,
    box-shadow .3s;
}

.nk-project-card:hover {
  transform: translateY(-8px);
  border-color: var(--project-color);
  box-shadow: 0 15px 45px
    rgba(0,0,0,.3);
}

.nk-project-card:focus-visible {
  outline: 2px solid var(--project-color);
  outline-offset: 4px;
}

.nk-project-top {
  position: absolute;
  z-index: 2;
  top: 15px;
  left: 15px;
  right: 15px;
  display: flex;
  justify-content: space-between;
}

.nk-project-id {
  color: var(--project-color);
  font-size: 12px;
}

.nk-project-arrow {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--project-color);
  transition: transform .3s;
}

.nk-project-card:hover .nk-project-arrow {
  transform: rotate(12deg) scale(1.15);
}

.nk-project-art {
  position: relative;
  height: 210px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #171821;
}

.nk-project-art > span {
  position: relative;
  z-index: 1;
  color: var(--project-color);
  font-size: 25px;
  font-weight: 900;
  letter-spacing: 2px;
}

.nk-project-ring {
  position: absolute;
  width: 165px;
  height: 165px;
  border: 1px solid var(--project-color);
  border-radius: 50%;
  opacity: .2;
  transform: rotateX(55deg) rotateZ(-25deg);
  transition: transform .5s;
}

.nk-project-ring-inner {
  width: 120px;
  height: 120px;
  opacity: .45;
  transform: rotateX(55deg) rotateZ(25deg);
}

.nk-project-card:hover .nk-project-ring {
  transform: rotateX(35deg) rotateZ(90deg) scale(1.2);
}

.nk-project-info {
  padding: 22px;
}

.nk-project-type {
  color: var(--project-color);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.nk-project-info h3 {
  margin: 9px 0;
  font-size: 22px;
  letter-spacing: -.5px;
}

.nk-project-info > p {
  min-height: 72px;
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}

.nk-project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
}

.nk-project-stack span {
  padding: 4px 7px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: #b8b6c3;
  font-size: 11px;
}

.nk-explore-link {
  display: flex;
  justify-content: space-between;
  margin-top: 22px;
  padding-top: 15px;
  border-top: 1px solid var(--border);
  color: var(--project-color);
  font-size: 13px;
  font-weight: 700;
}


/* INTERACTIVE SKILLS */

.nk-skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.nk-skill-card {
  min-height: 200px;
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(255,255,255,.012);
  animation: nk-fade-up .7s both;
  animation-delay: calc(
    var(--skill-index) * 100ms
  );
  transition:
    transform .3s,
    border-color .3s,
    box-shadow .3s;
}

.nk-skill-card:hover {
  transform: translateY(-5px);
  border-color: #66558c;
  box-shadow: 0 10px 35px
    rgba(174,152,250,.08);
}

.nk-skill-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nk-skill-top h3 {
  margin: 0 0 22px;
  font-size: 23px;
}

.nk-skill-top > span {
  color: var(--purple);
  font-size: 12px;
  opacity: .65;
}

.nk-skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.nk-skill-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 10px;
  border: 1px solid #35333f;
  border-radius: 7px;
  background: #1b1b24;
  color: #d7d5e1;
  font-size: 13px;
  cursor: pointer;
  transition:
    transform .25s,
    background .25s,
    border-color .25s,
    box-shadow .25s;
}

.nk-skill-icon {
  display: grid;
  place-items: center;
  min-width: 21px;
  height: 21px;
  border-radius: 5px;
  background: #2b263b;
  color: var(--purple);
  font-size: 11px;
  font-weight: 800;
}

.nk-skill-arrow {
  color: var(--purple);
  transition: transform .25s;
}

.nk-skill-button:hover {
  transform: translateY(-4px);
  background: #302645;
  border-color: var(--purple);
  box-shadow: 0 0 18px
    rgba(174,152,250,.25);
}

.nk-skill-button:hover .nk-skill-arrow {
  transform: translate(2px,-2px);
}

.nk-skill-button:active {
  transform: scale(.94);
}

.nk-ripple {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  background: var(--purple);
  opacity: 0;
  transform: scale(0);
}

.nk-skill-button:active .nk-ripple {
  animation: nk-ripple .4s ease-out;
}


/* ABOUT */

.nk-about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  padding: 90px 0;
  border-top: 1px solid var(--border);
}

.nk-about > div:nth-child(2) {
  align-self: end;
}

.nk-about > div:nth-child(2) p {
  color: var(--muted);
  font-size: 18px;
  line-height: 1.8;
}

.nk-text-link {
  display: inline-block;
  margin-top: 15px;
  color: var(--purple) !important;
}


/* CONTACT */

.nk-contact {
  padding: 100px 0;
  border-top: 1px solid var(--border);
}

.nk-contact h2 {
  margin: 20px 0;
  font-size: clamp(48px, 7vw, 100px);
  line-height: 1;
  letter-spacing: -.07em;
}

.nk-contact > p:not(.nk-section-number) {
  margin-bottom: 30px;
  color: var(--muted);
  font-size: 18px;
}

.nk-footer {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 25px 0 110px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 13px;
}

.nk-footer > div {
  display: flex;
  gap: 20px;
}

.nk-footer a:hover {
  color: var(--purple);
}


/* PROJECT AND SKILL POPUP */

.nk-modal-overlay {
  position: fixed;
  z-index: 2000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0,0,0,.75);
  backdrop-filter: blur(8px);
  animation: nk-overlay-in .3s both;
}

.nk-modal {
  position: relative;
  width: min(100%, 550px);
  max-height: 85vh;
  max-height: 85dvh;
  overflow-y: auto;
  padding: 32px;
  border: 1px solid #554776;
  border-radius: 24px;
  background: #171820;
  color: white;
  box-shadow: 0 25px 100px
    rgba(0,0,0,.6);
  animation: nk-modal-in .4s
    cubic-bezier(.2,.8,.2,1) both;
}

.nk-modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 40px;
  height: 40px;
  border: 1px solid #35343f;
  border-radius: 50%;
  background: #24252e;
  color: white;
  font-size: 25px;
  cursor: pointer;
  transition: transform .3s;
}

.nk-modal-close:hover {
  transform: rotate(90deg);
}

.nk-modal-icon {
  display: grid;
  place-items: center;
  width: 65px;
  height: 65px;
  margin-bottom: 22px;
  border: 1px solid var(--popup-color);
  border-radius: 16px;
  color: var(--popup-color);
  font-size: 25px;
  font-weight: 800;
  animation: nk-float 3s infinite;
}

.nk-modal-label {
  color: var(--popup-color);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 12px;
}

.nk-modal h2 {
  margin: 8px 30px 12px 0;
  font-size: 34px;
  line-height: 1.2;
}

.nk-modal h3 {
  margin: 25px 0 10px;
  font-size: 16px;
}

.nk-modal-description {
  color: #aaa9b8;
  line-height: 1.7;
}

.nk-modal-features {
  list-style: none;
  padding: 0;
  color: #aaa9b8;
}

.nk-modal-features li {
  display: flex;
  gap: 10px;
  margin: 10px 0;
}

.nk-modal-features li span {
  color: var(--popup-color);
}

.nk-modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nk-modal-tags span {
  padding: 6px 10px;
  border-radius: 6px;
  background: #272833;
  color: #ddd;
  font-size: 13px;
}

.nk-modal-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 28px;
  padding: 14px 18px;
  border-radius: 9px;
  background: var(--popup-color);
  color: #17131f !important;
  font-weight: 800;
  transition: transform .25s;
}

.nk-modal-button > span:first-child {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-modal-button:hover {
  transform: translateY(-4px);
}

.nk-skill-detail {
  display: flex;
  gap: 15px;
  margin-top: 25px;
  padding: 18px;
  border: 1px solid #34343e;
  border-radius: 12px;
  background: #20212a;
}

.nk-skill-detail > span {
  color: var(--purple);
  font-size: 25px;
}

.nk-skill-detail p {
  margin-bottom: 0;
  color: var(--muted);
}

.nk-related-projects {
  display: grid;
  gap: 8px;
}

.nk-related-projects button {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: #20212a;
  color: white;
  cursor: pointer;
  text-align: left;
}

.nk-related-projects button:hover {
  border-color: var(--purple);
}


/* FLOATING AI ASSISTANT */

.nk-assistant {
  position: fixed;
  z-index: 1500;
  right: 30px;
  bottom: 30px;
}

.nk-assistant-launch {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 25px;
  border: 0;
  border-radius: 50px;
  background: var(--purple);
  color: #17131f;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 35px
    rgba(174,152,250,.3);
  animation: nk-launch-in .6s .4s both;
  transition: transform .25s;
}

.nk-assistant-launch:hover {
  transform: translateY(-4px) scale(1.04);
}

.nk-launch-icon {
  font-size: 24px;
  line-height: 1;
  animation: nk-sparkle 2s infinite;
}

.nk-welcome-bubble {
  position: absolute;
  right: 0;
  bottom: 75px;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 270px;
  padding: 15px;
  border: 1px solid #62517f;
  border-radius: 15px;
  background: #1c1926;
  color: white;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 12px 40px
    rgba(0,0,0,.5);
  animation: nk-modal-in .45s both;
}

.nk-welcome-icon {
  color: var(--purple);
  font-size: 27px;
  animation: nk-sparkle 2s infinite;
}

.nk-welcome-bubble small {
  display: block;
  margin-top: 5px;
  color: var(--muted);
}


/* CHAT WINDOW */

.nk-chat-window {
  position: absolute;
  right: 0;
  bottom: 80px;
  width: min(380px, calc(100vw - 32px));
  height: min(520px, 70vh);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #4a405e;
  border-radius: 22px;
  background: #171820;
  color: white;
  box-shadow: 0 20px 80px
    rgba(0,0,0,.65);
  animation: nk-modal-in .4s
    cubic-bezier(.2,.8,.2,1) both;
}

.nk-chat-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #292932;
}

.nk-chat-avatar {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: var(--purple);
  color: #17131f;
  font-size: 24px;
  animation: nk-sparkle 2s infinite;
}

.nk-chat-header small {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: var(--muted);
  font-size: 11px;
}

.nk-online-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #5eead4;
  animation: nk-pulse 2s infinite;
}

.nk-chat-close {
  margin-left: auto;
  border: 0;
  background: transparent;
  color: white;
  font-size: 28px;
  cursor: pointer;
}

.nk-chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 14px;
}

.nk-message {
  width: fit-content;
  max-width: 88%;
  margin-bottom: 14px;
  padding: 12px 15px;
  border-radius: 15px;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  animation: nk-fade-up .3s both;
}

.nk-ai-message {
  background: #252630;
  color: #e7e5ef;
  border-bottom-left-radius: 4px;
}

.nk-user-message {
  margin-left: auto;
  background: var(--purple);
  color: #17131f;
  border-bottom-right-radius: 4px;
}

.nk-typing-dots {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 20px;
}

.nk-typing-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--purple);
  animation: nk-typing-dot
    1.1s infinite ease-in-out;
}

.nk-typing-dots span:nth-child(2) {
  animation-delay: .15s;
}

.nk-typing-dots span:nth-child(3) {
  animation-delay: .3s;
}

.nk-typing-cursor {
  color: var(--purple);
  animation: nk-pulse .8s infinite;
}

.nk-chat-form {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #292932;
}

.nk-chat-form input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #353540;
  border-radius: 10px;
  outline: none;
  background: #202129;
  color: white;
  font-size: 14px;
}

.nk-chat-form input:focus {
  border-color: var(--purple);
}

.nk-chat-form button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: var(--purple);
  color: #17131f;
  font-size: 23px;
  cursor: pointer;
}

.nk-chat-form button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

.nk-chat-footer {
  padding: 0 10px 10px;
  color: #777685;
  text-align: center;
  font-size: 10px;
}


/* ANIMATIONS */

@keyframes nk-fade-up {
  from {
    opacity: 0;
    transform: translateY(25px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes nk-float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

@keyframes nk-orbit {
  from {
    rotate: 0deg;
  }

  to {
    rotate: 360deg;
  }
}

@keyframes nk-sparkle {
  0%, 100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.12) rotate(8deg);
  }
}

@keyframes nk-pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: .45;
  }
}

@keyframes nk-ripple {
  0% {
    opacity: .45;
    transform: scale(0);
  }

  100% {
    opacity: 0;
    transform: scale(2);
  }
}

@keyframes nk-overlay-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes nk-modal-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(.85);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes nk-launch-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(.8);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes nk-typing-dot {
  0%, 100% {
    opacity: .4;
    transform: translateY(0);
  }

  50% {
    opacity: 1;
    transform: translateY(-6px);
  }
}


/* TABLET */

@media (max-width: 1000px) {

  .nk-project-grid,
  .nk-skills-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .nk-hero {
    min-height: 600px;
  }

}


/* MOBILE */

@media (max-width: 700px) {

  .nk-container,
  .nk-header {
    width: 90%;
  }

  .nk-header {
    min-height: 65px;
  }

  .nk-nav {
    gap: 13px;
  }

  .nk-nav a {
    font-size: 11px;
  }

  .nk-nav-github {
    display: none;
  }

  .nk-hero {
    grid-template-columns: 1fr;
    padding: 60px 0 30px;
  }

  .nk-hero h1 {
    font-size: clamp(48px, 11vw, 75px);
  }

  .nk-hero-visual {
    width: min(90%, 380px);
  }

  .nk-intro-strip {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .nk-section {
    padding: 65px 0;
  }

  .nk-section-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 35px;
  }

  .nk-project-grid,
  .nk-skills-grid {
    grid-template-columns: 1fr;
  }

  .nk-project-info > p {
    min-height: auto;
  }

  .nk-skill-card {
    padding: 20px;
  }

  .nk-about {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 65px 0;
  }

  .nk-contact {
    padding: 65px 0;
  }

  .nk-footer {
    flex-direction: column;
  }

  .nk-footer > div {
    flex-wrap: wrap;
  }

  .nk-assistant {
    right: 16px;
    bottom: 16px;
  }

  .nk-assistant-launch {
    padding: 12px 18px;
  }

  .nk-chat-window {
    height: min(500px, 72vh);
  }

  .nk-modal {
    padding: 25px;
  }

  .nk-modal h2 {
    font-size: 28px;
  }

}


/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

  .nk-app *,
  .nk-app *::before,
  .nk-app *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }

}


.nk-chat-suggestions { margin: 4px 0 20px; }
.nk-chat-suggestions small { display: block; margin-bottom: 10px; color: #b9add9; font-size: 13px; font-weight: 600; }
.nk-chat-suggestion-list { display: flex; flex-wrap: wrap; gap: 7px; }
.nk-chat-suggestion-list button { display: inline-flex; align-items: center; gap: 6px; padding: 7px 11px; border: 1px solid #51436f; border-radius: 20px; background: #1b1926; color: #eeeaf7; font: inherit; font-size: 12px; cursor: pointer; transition: background .2s, transform .2s; }
.nk-chat-suggestion-list button span { color: #a78bfa; }
.nk-chat-suggestion-list button:hover { background: #352755; transform: translateY(-2px); }
.nk-chat-suggestion-list button:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }
`;Ud.createRoot(document.getElementById("root")).render(a.createElement(Jd,null));
