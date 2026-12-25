var Ct=Object.defineProperty;var Rt=(e,t,s)=>t in e?Ct(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var x=(e,t,s)=>Rt(e,typeof t!="symbol"?t+"":t,s);import{c as It,j as o,T as Pt,C as Ot,S as ne,B as ft,a as j,u as kt,b as Ye,L as dt}from"./mui-TH4V8jg9.js";import{a as zt,b as Ue,c as z,r as S,d as ie,e as y,f as Dt,h as _t,O as Ht,i as Nt}from"./vendor-C6xxHSiV.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();var ke={},Ke=zt;ke.createRoot=Ke.createRoot,ke.hydrateRoot=Ke.hydrateRoot;const Ut=It({spacing:8,shape:{borderRadius:8},typography:{fontSize:14},components:{MuiAccordion:{defaultProps:{elevation:0,square:!0,disableGutters:!0},styleOverrides:{root:{boxShadow:"none",border:"none","&::before":{display:"none"},"&:not(:last-child)":{borderBottom:0},borderRadius:8}}},MuiAccordionSummary:{styleOverrides:{root:{"& .MuiAccordionSummary-expandIconWrapper.Mui-expanded":{transform:"rotate(90deg)"}}}},MuiCard:{defaultProps:{variant:"outlined"},styleOverrides:{root:{borderRadius:16,border:"none",shadow:"none"}}},MuiCardContent:{styleOverrides:{root:{paddingTop:0,paddingBottom:8,":last-child":{paddingBottom:8}}}}},palette:{mode:"light",qiitaReader:{main:"#54C600"},gymlog:{main:"#0F479A"},moonPfase:{main:"#56008B"},picgle:{main:"linear-gradient(45deg, #A460E8, #DF428D)"},primary:{main:"#3500c7",light:"#6a00ff"},text:{primary:"#1F1B29"},background:{default:"#e8f7ff",paper:"#fff",qiitaReader:"#d9ffd1",gymlog:"#c7e1ff",moonPfase:"#c7acff",picgle:"#fdbcff",instagram:"linear-gradient(to top left, #7200b9, #b7199a, #ffc400)",github:"linear-gradient(40deg, #e8cece, #e6e4ce, #d0e6e9, #ffffff, #d3d9ea, #cfe6ea, #ddd2f0, #e1cae6, #e9e7d3, #d3e2eb)",qiita:"linear-gradient(to top left, #55c500, #55c500)",x:"black",mail:"linear-gradient(to top, #1100ff, #abf2ff)"}}});var $t=typeof Element<"u",Ft=typeof Map=="function",Gt=typeof Set=="function",qt=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function de(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var s,r,n;if(Array.isArray(e)){if(s=e.length,s!=t.length)return!1;for(r=s;r--!==0;)if(!de(e[r],t[r]))return!1;return!0}var i;if(Ft&&e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(i=e.entries();!(r=i.next()).done;)if(!t.has(r.value[0]))return!1;for(i=e.entries();!(r=i.next()).done;)if(!de(r.value[1],t.get(r.value[0])))return!1;return!0}if(Gt&&e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(i=e.entries();!(r=i.next()).done;)if(!t.has(r.value[0]))return!1;return!0}if(qt&&ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){if(s=e.length,s!=t.length)return!1;for(r=s;r--!==0;)if(e[r]!==t[r])return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf&&typeof e.valueOf=="function"&&typeof t.valueOf=="function")return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString&&typeof e.toString=="function"&&typeof t.toString=="function")return e.toString()===t.toString();if(n=Object.keys(e),s=n.length,s!==Object.keys(t).length)return!1;for(r=s;r--!==0;)if(!Object.prototype.hasOwnProperty.call(t,n[r]))return!1;if($t&&e instanceof Element)return!1;for(r=s;r--!==0;)if(!((n[r]==="_owner"||n[r]==="__v"||n[r]==="__o")&&e.$$typeof)&&!de(e[n[r]],t[n[r]]))return!1;return!0}return e!==e&&t!==t}var Bt=function(t,s){try{return de(t,s)}catch(r){if((r.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw r}};const Xt=Ue(Bt);var Vt=function(e,t,s,r,n,i,a,l){if(!e){var u;if(t===void 0)u=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var f=[s,r,n,i,a,l],m=0;u=new Error(t.replace(/%s/g,function(){return f[m++]})),u.name="Invariant Violation"}throw u.framesToPop=1,u}},Wt=Vt;const Ze=Ue(Wt);var Qt=function(t,s,r,n){var i=r?r.call(n,t,s):void 0;if(i!==void 0)return!!i;if(t===s)return!0;if(typeof t!="object"||!t||typeof s!="object"||!s)return!1;var a=Object.keys(t),l=Object.keys(s);if(a.length!==l.length)return!1;for(var u=Object.prototype.hasOwnProperty.bind(s),f=0;f<a.length;f++){var m=a[f];if(!u(m))return!1;var g=t[m],v=s[m];if(i=r?r.call(n,g,v,m):void 0,i===!1||i===void 0&&g!==v)return!1}return!0};const Yt=Ue(Qt);var mt=(e=>(e.BASE="base",e.BODY="body",e.HEAD="head",e.HTML="html",e.LINK="link",e.META="meta",e.NOSCRIPT="noscript",e.SCRIPT="script",e.STYLE="style",e.TITLE="title",e.FRAGMENT="Symbol(react.fragment)",e))(mt||{}),Me={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},Je=Object.values(mt),$e={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},Kt=Object.entries($e).reduce((e,[t,s])=>(e[s]=t,e),{}),C="data-rh",W={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},Q=(e,t)=>{for(let s=e.length-1;s>=0;s-=1){const r=e[s];if(Object.prototype.hasOwnProperty.call(r,t))return r[t]}return null},Zt=e=>{let t=Q(e,"title");const s=Q(e,W.TITLE_TEMPLATE);if(Array.isArray(t)&&(t=t.join("")),s&&t)return s.replace(/%s/g,()=>t);const r=Q(e,W.DEFAULT_TITLE);return t||r||void 0},Jt=e=>Q(e,W.ON_CHANGE_CLIENT_STATE)||(()=>{}),Ee=(e,t)=>t.filter(s=>typeof s[e]<"u").map(s=>s[e]).reduce((s,r)=>({...s,...r}),{}),er=(e,t)=>t.filter(s=>typeof s.base<"u").map(s=>s.base).reverse().reduce((s,r)=>{if(!s.length){const n=Object.keys(r);for(let i=0;i<n.length;i+=1){const l=n[i].toLowerCase();if(e.indexOf(l)!==-1&&r[l])return s.concat(r)}}return s},[]),tr=e=>console&&typeof console.warn=="function"&&console.warn(e),re=(e,t,s)=>{const r={};return s.filter(n=>Array.isArray(n[e])?!0:(typeof n[e]<"u"&&tr(`Helmet: ${e} should be of type "Array". Instead found type "${typeof n[e]}"`),!1)).map(n=>n[e]).reverse().reduce((n,i)=>{const a={};i.filter(u=>{let f;const m=Object.keys(u);for(let v=0;v<m.length;v+=1){const w=m[v],I=w.toLowerCase();t.indexOf(I)!==-1&&!(f==="rel"&&u[f].toLowerCase()==="canonical")&&!(I==="rel"&&u[I].toLowerCase()==="stylesheet")&&(f=I),t.indexOf(w)!==-1&&(w==="innerHTML"||w==="cssText"||w==="itemprop")&&(f=w)}if(!f||!u[f])return!1;const g=u[f].toLowerCase();return r[f]||(r[f]={}),a[f]||(a[f]={}),r[f][g]?!1:(a[f][g]=!0,!0)}).reverse().forEach(u=>n.push(u));const l=Object.keys(a);for(let u=0;u<l.length;u+=1){const f=l[u],m={...r[f],...a[f]};r[f]=m}return n},[]).reverse()},rr=(e,t)=>{if(Array.isArray(e)&&e.length){for(let s=0;s<e.length;s+=1)if(e[s][t])return!0}return!1},sr=e=>({baseTag:er(["href"],e),bodyAttributes:Ee("bodyAttributes",e),defer:Q(e,W.DEFER),encode:Q(e,W.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:Ee("htmlAttributes",e),linkTags:re("link",["rel","href"],e),metaTags:re("meta",["name","charset","http-equiv","property","itemprop"],e),noscriptTags:re("noscript",["innerHTML"],e),onChangeClientState:Jt(e),scriptTags:re("script",["src","innerHTML"],e),styleTags:re("style",["cssText"],e),title:Zt(e),titleAttributes:Ee("titleAttributes",e),prioritizeSeoTags:rr(e,W.PRIORITIZE_SEO_TAGS)}),pt=e=>Array.isArray(e)?e.join(""):e,or=(e,t)=>{const s=Object.keys(e);for(let r=0;r<s.length;r+=1)if(t[s[r]]&&t[s[r]].includes(e[s[r]]))return!0;return!1},Ce=(e,t)=>Array.isArray(e)?e.reduce((s,r)=>(or(r,t)?s.priority.push(r):s.default.push(r),s),{priority:[],default:[]}):{default:e,priority:[]},et=(e,t)=>({...e,[t]:void 0}),nr=["noscript","script","style"],ze=(e,t=!0)=>t===!1?String(e):String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),xt=e=>Object.keys(e).reduce((t,s)=>{const r=typeof e[s]<"u"?`${s}="${e[s]}"`:`${s}`;return t?`${t} ${r}`:r},""),ir=(e,t,s,r)=>{const n=xt(s),i=pt(t);return n?`<${e} ${C}="true" ${n}>${ze(i,r)}</${e}>`:`<${e} ${C}="true">${ze(i,r)}</${e}>`},ar=(e,t,s=!0)=>t.reduce((r,n)=>{const i=n,a=Object.keys(i).filter(f=>!(f==="innerHTML"||f==="cssText")).reduce((f,m)=>{const g=typeof i[m]>"u"?m:`${m}="${ze(i[m],s)}"`;return f?`${f} ${g}`:g},""),l=i.innerHTML||i.cssText||"",u=nr.indexOf(e)===-1;return`${r}<${e} ${C}="true" ${a}${u?"/>":`>${l}</${e}>`}`},""),vt=(e,t={})=>Object.keys(e).reduce((s,r)=>{const n=$e[r];return s[n||r]=e[r],s},t),lr=(e,t,s)=>{const r={key:t,[C]:!0},n=vt(s,r);return[z.createElement("title",n,t)]},me=(e,t)=>t.map((s,r)=>{const n={key:r,[C]:!0};return Object.keys(s).forEach(i=>{const l=$e[i]||i;if(l==="innerHTML"||l==="cssText"){const u=s.innerHTML||s.cssText;n.dangerouslySetInnerHTML={__html:u}}else n[l]=s[i]}),z.createElement(e,n)}),E=(e,t,s=!0)=>{switch(e){case"title":return{toComponent:()=>lr(e,t.title,t.titleAttributes),toString:()=>ir(e,t.title,t.titleAttributes,s)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>vt(t),toString:()=>xt(t)};default:return{toComponent:()=>me(e,t),toString:()=>ar(e,t,s)}}},cr=({metaTags:e,linkTags:t,scriptTags:s,encode:r})=>{const n=Ce(e,Me.meta),i=Ce(t,Me.link),a=Ce(s,Me.script);return{priorityMethods:{toComponent:()=>[...me("meta",n.priority),...me("link",i.priority),...me("script",a.priority)],toString:()=>`${E("meta",n.priority,r)} ${E("link",i.priority,r)} ${E("script",a.priority,r)}`},metaTags:n.default,linkTags:i.default,scriptTags:a.default}},ur=e=>{const{baseTag:t,bodyAttributes:s,encode:r=!0,htmlAttributes:n,noscriptTags:i,styleTags:a,title:l="",titleAttributes:u,prioritizeSeoTags:f}=e;let{linkTags:m,metaTags:g,scriptTags:v}=e,w={toComponent:()=>{},toString:()=>""};return f&&({priorityMethods:w,linkTags:m,metaTags:g,scriptTags:v}=cr(e)),{priority:w,base:E("base",t,r),bodyAttributes:E("bodyAttributes",s,r),htmlAttributes:E("htmlAttributes",n,r),link:E("link",m,r),meta:E("meta",g,r),noscript:E("noscript",i,r),script:E("script",v,r),style:E("style",a,r),title:E("title",{title:l,titleAttributes:u},r)}},De=ur,ue=[],gt=!!(typeof window<"u"&&window.document&&window.document.createElement),_e=class{constructor(e,t){x(this,"instances",[]);x(this,"canUseDOM",gt);x(this,"context");x(this,"value",{setHelmet:e=>{this.context.helmet=e},helmetInstances:{get:()=>this.canUseDOM?ue:this.instances,add:e=>{(this.canUseDOM?ue:this.instances).push(e)},remove:e=>{const t=(this.canUseDOM?ue:this.instances).indexOf(e);(this.canUseDOM?ue:this.instances).splice(t,1)}}});this.context=e,this.canUseDOM=t||!1,t||(e.helmet=De({baseTag:[],bodyAttributes:{},encodeSpecialCharacters:!0,htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},hr={},yt=z.createContext(hr),U,Tt=(U=class extends S.Component{constructor(s){super(s);x(this,"helmetData");this.helmetData=new _e(this.props.context||{},U.canUseDOM)}render(){return z.createElement(yt.Provider,{value:this.helmetData.value},this.props.children)}},x(U,"canUseDOM",gt),U),V=(e,t)=>{const s=document.head||document.querySelector("head"),r=s.querySelectorAll(`${e}[${C}]`),n=[].slice.call(r),i=[];let a;return t&&t.length&&t.forEach(l=>{const u=document.createElement(e);for(const f in l)if(Object.prototype.hasOwnProperty.call(l,f))if(f==="innerHTML")u.innerHTML=l.innerHTML;else if(f==="cssText")u.styleSheet?u.styleSheet.cssText=l.cssText:u.appendChild(document.createTextNode(l.cssText));else{const m=f,g=typeof l[m]>"u"?"":l[m];u.setAttribute(f,g)}u.setAttribute(C,"true"),n.some((f,m)=>(a=m,u.isEqualNode(f)))?n.splice(a,1):i.push(u)}),n.forEach(l=>{var u;return(u=l.parentNode)==null?void 0:u.removeChild(l)}),i.forEach(l=>s.appendChild(l)),{oldTags:n,newTags:i}},He=(e,t)=>{const s=document.getElementsByTagName(e)[0];if(!s)return;const r=s.getAttribute(C),n=r?r.split(","):[],i=[...n],a=Object.keys(t);for(const l of a){const u=t[l]||"";s.getAttribute(l)!==u&&s.setAttribute(l,u),n.indexOf(l)===-1&&n.push(l);const f=i.indexOf(l);f!==-1&&i.splice(f,1)}for(let l=i.length-1;l>=0;l-=1)s.removeAttribute(i[l]);n.length===i.length?s.removeAttribute(C):s.getAttribute(C)!==a.join(",")&&s.setAttribute(C,a.join(","))},fr=(e,t)=>{typeof e<"u"&&document.title!==e&&(document.title=pt(e)),He("title",t)},tt=(e,t)=>{const{baseTag:s,bodyAttributes:r,htmlAttributes:n,linkTags:i,metaTags:a,noscriptTags:l,onChangeClientState:u,scriptTags:f,styleTags:m,title:g,titleAttributes:v}=e;He("body",r),He("html",n),fr(g,v);const w={baseTag:V("base",s),linkTags:V("link",i),metaTags:V("meta",a),noscriptTags:V("noscript",l),scriptTags:V("script",f),styleTags:V("style",m)},I={},Z={};Object.keys(w).forEach(A=>{const{newTags:le,oldTags:Se}=w[A];le.length&&(I[A]=le),Se.length&&(Z[A]=w[A].oldTags)}),t&&t(),u(e,I,Z)},se=null,dr=e=>{se&&cancelAnimationFrame(se),e.defer?se=requestAnimationFrame(()=>{tt(e,()=>{se=null})}):(tt(e),se=null)},mr=dr,rt=class extends S.Component{constructor(){super(...arguments);x(this,"rendered",!1)}shouldComponentUpdate(t){return!Yt(t,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:t}=this.props.context;t.remove(this),this.emitChange()}emitChange(){const{helmetInstances:t,setHelmet:s}=this.props.context;let r=null;const n=sr(t.get().map(i=>{const a={...i.props};return delete a.context,a}));Tt.canUseDOM?mr(n):De&&(r=De(n)),s(r)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:t}=this.props.context;t.add(this),this.emitChange()}render(){return this.init(),null}},Oe,ae=(Oe=class extends S.Component{shouldComponentUpdate(e){return!Xt(et(this.props,"helmetData"),et(e,"helmetData"))}mapNestedChildrenToProps(e,t){if(!t)return null;switch(e.type){case"script":case"noscript":return{innerHTML:t};case"style":return{cssText:t};default:throw new Error(`<${e.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(e,t,s,r){return{...t,[e.type]:[...t[e.type]||[],{...s,...this.mapNestedChildrenToProps(e,r)}]}}mapObjectTypeChildren(e,t,s,r){switch(e.type){case"title":return{...t,[e.type]:r,titleAttributes:{...s}};case"body":return{...t,bodyAttributes:{...s}};case"html":return{...t,htmlAttributes:{...s}};default:return{...t,[e.type]:{...s}}}}mapArrayTypeChildrenToProps(e,t){let s={...t};return Object.keys(e).forEach(r=>{s={...s,[r]:e[r]}}),s}warnOnInvalidChildren(e,t){return Ze(Je.some(s=>e.type===s),typeof e.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${Je.join(", ")} are allowed. Helmet does not support rendering <${e.type}> elements. Refer to our API for more information.`),Ze(!t||typeof t=="string"||Array.isArray(t)&&!t.some(s=>typeof s!="string"),`Helmet expects a string as a child of <${e.type}>. Did you forget to wrap your children in braces? ( <${e.type}>{\`\`}</${e.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(e,t){let s={};return z.Children.forEach(e,r=>{if(!r||!r.props)return;const{children:n,...i}=r.props,a=Object.keys(i).reduce((u,f)=>(u[Kt[f]||f]=i[f],u),{});let{type:l}=r;switch(typeof l=="symbol"?l=l.toString():this.warnOnInvalidChildren(r,n),l){case"Symbol(react.fragment)":t=this.mapChildrenToProps(n,t);break;case"link":case"meta":case"noscript":case"script":case"style":s=this.flattenArrayTypeChildren(r,s,a,n);break;default:t=this.mapObjectTypeChildren(r,t,a,n);break}}),this.mapArrayTypeChildrenToProps(s,t)}render(){const{children:e,...t}=this.props;let s={...t},{helmetData:r}=t;if(e&&(s=this.mapChildrenToProps(e,s)),r&&!(r instanceof _e)){const n=r;r=new _e(n.context,!0),delete s.helmetData}return r?z.createElement(rt,{...s,context:r.value}):z.createElement(yt.Consumer,null,n=>z.createElement(rt,{...s,context:n}))}},x(Oe,"defaultProps",{defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}),Oe);const pr=({children:e})=>o.jsx(Tt,{children:o.jsxs(Pt,{theme:Ut,children:[o.jsx(Ot,{}),e]})}),xr="/assets/notFound-COMCo2E3.png",Y=()=>o.jsxs(ne,{direction:"column",justifyContent:"center",alignItems:"center",maxHeight:"100svh",minHeight:"100svh",spacing:4,overflow:"hidden",children:[o.jsx(ft,{component:"img",src:xr,width:"100px"}),o.jsx(j,{variant:"body1",fontWeight:"bold",color:"text.primary",sx:{opacity:.75},children:"ページが見つかりません"})]}),vr=()=>kt("(max-width: 900px)"),gr=({children:e})=>{const t=vr();return o.jsx(o.Fragment,{children:t?o.jsx(Ye,{mb:4,children:e}):o.jsx(Ye,{children:e})})},yr=()=>o.jsx(j,{children:"gymlog"}),ye=({title:e,children:t})=>o.jsxs(ft,{m:2,children:[o.jsx(j,{variant:"h5",fontWeight:"bold",mb:.5,children:e}),o.jsx(j,{variant:"h6",fontWeight:"bold",mb:2,children:"プライバシーポリシー"}),t]}),R=({children:e})=>o.jsx(j,{component:"dd",variant:"body1",ml:2,mb:2,children:e}),T=({term:e})=>o.jsx(j,{component:"dt",variant:"h6",fontWeight:"bold",mb:1,children:e}),Te=({order:e})=>o.jsxs(o.Fragment,{children:[o.jsx(T,{term:`${e}. お問い合わせ`}),o.jsx(R,{children:o.jsxs(ne,{direction:"column",spacing:1,children:[o.jsx(j,{children:"本ポリシーに関するお問い合わせは、下記のメールアドレスまでご連絡ください。"}),o.jsx(dt,{component:"a",href:"mailto:efabvx@gmail.com",target:"_blank",rel:"noopener noreferrer",children:"efabvx@gmail.com"})]})})]}),st=({children:e})=>o.jsx(j,{component:"i",pl:2,variant:"body2",fontWeight:"bold",children:e}),we=({children:e})=>o.jsx(j,{component:"dt",children:e}),Tr=()=>o.jsx(ye,{title:"ジムログ",children:o.jsxs(we,{children:[o.jsx(T,{term:"1. 個人情報の管理"}),o.jsx(R,{children:"個人情報の安全性確保のために、セキュリティに万全の対策を講じております。"}),o.jsx(T,{term:"2. 個人情報の取得"}),o.jsxs(R,{children:["2.1",o.jsx("br",{}),"本アプリでは、メールでの問い合わせの際に、メールアドレスを収集いたします。",o.jsx("br",{}),"2.2",o.jsx("br",{}),"本アプリでは、Googleの提供するサードパーティ製の広告プラットフォームを利用しております。",o.jsx("br",{})]}),o.jsx(T,{term:"3. 個人情報の利用"}),o.jsx(R,{children:o.jsxs(ne,{direction:"column",spacing:2,children:[o.jsx(j,{children:"本アプリでは、機能改善のため個人を特定できない範囲でセキュリティに万全の対策を講じた上でアプリのアクセス解析を行います。"}),o.jsx(st,{children:"例: クラッシュログの送信によりバグ発生箇所を特定し、迅速な修正対応を行う"}),o.jsx(j,{children:"また、お問合せの際には不具合の早期改善のため、デバイス名、システム名、システムバージョン、端末にインストール済みの本アプリのバージョンをメールに記載させていただいております。"}),o.jsx(st,{children:"例: iPhone 14 Pro Max iOS 16.4, ジムログ 1.0.0"}),o.jsx(j,{children:"メールでのお問い合わせの際には、問い合わせのやり取りに限り、送信元のメールアドレスを利用いたします。"})]})}),o.jsx(T,{term:"4. 免責事項"}),o.jsx(R,{children:"利用上の不具合に関しましては可能な範囲でサポートを行なっておりますが、利用者が本アプリを利用して生じた障害に関して、開発元は責任を負わないものとします。"}),o.jsx(Te,{order:5})]})}),wr=()=>o.jsxs(o.Fragment,{children:[o.jsx(ae,{children:o.jsx("title",{children:"ジムログ"})}),o.jsxs(ie,{children:[o.jsx(y,{path:"",element:o.jsx(yr,{})}),o.jsx(y,{path:"policy",element:o.jsx(Tr,{})}),o.jsx(y,{path:"*",element:o.jsx(Y,{})})]})]}),Sr={X:"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",Qiita:"M12 0C5.3726 0 0 5.3726 0 12s5.3726 12 12 12c3.3984 0 6.4665-1.413 8.6498-3.6832-.383-.0574-.7746-.2062-1.1466-.4542-.7145-.4763-1.3486-.9263-1.6817-1.674-1.2945 1.3807-3.0532 1.835-5.1822 2.0503-4.311.4359-8.0456-1.4893-8.4979-6.2996-.1922-2.045.2628-3.989 1.1804-5.582l-.5342-2.1009c-.0862-.3652.2498-.7126.6057-.6262l1.8456.448c1.0974-.9012 2.4249-1.49 3.8892-1.638 1.2526-.1267 2.467.0834 3.571.5624l1.7348-1.0494c.3265-.1974.7399.0257.7711.4164l.1 2.4747v.0002c1.334 1.4084 2.2424 3.3319 2.4478 5.516.116 1.2339-.012 2.1776-.339 3.078-.1531.4215-.1992.7778.0776 1.1305.2674.3408.6915 1.0026 1.1644.8917.7107-.1666 1.4718-.1223 1.9422.1715C23.4925 15.9525 24 14.0358 24 12c0-6.6274-5.3726-12-12-12Zm-.0727 5.727a5.2731 5.2731 0 0 0-.6146.0273c-2.2084.2233-3.9572 1.8135-4.4937 3.8484l-1.3176-.1996-.014.2589 1.2972.1407c-.0352.1497-.0643.2384-.086.3923l-1.1319.0902.0103.2025 1.1032-.088c-.0194.1713-.031.2814-.0332.4565l-1.0078.412.0495.2499.9598-.4492c.002.1339.008.2053.0207.3407.2667 2.8371 2.6364 3.3981 5.4677 3.1118 2.8312-.2863 5.0517-1.3114 4.785-4.1486-.013-.1361-.0324-.2068-.0553-.3392l1.0397.2257.0242-.229-1.0906-.207c-.0342-.1687-.0765-.271-.1264-.4327l1.1208-.1374-.0158-.2019-1.1499.1409a5.1093 5.1093 0 0 0-.1665-.4259l1.2665-.4042-.0397-.2536-1.3471.4667c-.819-1.7168-2.5002-2.8224-4.4546-2.8482Z",GitHub:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",Instagram:"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"},ot="M60.00 30.00L59.97 40.08L59.90 43.29L59.77 45.60L59.59 47.47L59.35 49.05L59.06 50.43L58.72 51.65L58.32 52.74L57.87 53.71L57.35 54.60L56.77 55.40L56.12 56.12L55.40 56.77L54.60 57.35L53.71 57.87L52.74 58.32L51.65 58.72L50.43 59.06L49.05 59.35L47.47 59.59L45.60 59.77L43.29 59.90L40.08 59.97L30.00 60.00L19.92 59.97L16.71 59.90L14.40 59.77L12.53 59.59L10.95 59.35L9.57 59.06L8.35 58.72L7.26 58.32L6.29 57.87L5.40 57.35L4.60 56.77L3.88 56.12L3.23 55.40L2.65 54.60L2.13 53.71L1.68 52.74L1.28 51.65L0.94 50.43L0.65 49.05L0.41 47.47L0.23 45.60L0.10 43.29L0.03 40.08L0.00 30.00L0.03 19.92L0.10 16.71L0.23 14.40L0.41 12.53L0.65 10.95L0.94 9.57L1.28 8.35L1.68 7.26L2.13 6.29L2.65 5.40L3.23 4.60L3.88 3.88L4.60 3.23L5.40 2.65L6.29 2.13L7.26 1.68L8.35 1.28L9.57 0.94L10.95 0.65L12.53 0.41L14.40 0.23L16.71 0.10L19.92 0.03L30.00 0.00L40.08 0.03L43.29 0.10L45.60 0.23L47.47 0.41L49.05 0.65L50.43 0.94L51.65 1.28L52.74 1.68L53.71 2.13L54.60 2.65L55.40 3.23L56.12 3.88L56.77 4.60L57.35 5.40L57.87 6.29L58.32 7.26L58.72 8.35L59.06 9.57L59.35 10.95L59.59 12.53L59.77 14.40L59.90 16.71L59.97 19.92Z",br={X:"#000",Qiita:"#55c500",GitHub:"#1f2328",Instagram:"url(#uc-instagram)",メール:"url(#uc-mail)"},jr=({name:e})=>o.jsxs("svg",{viewBox:"0 0 60 60","aria-hidden":"true",children:[e==="Instagram"&&o.jsx("defs",{children:o.jsxs("radialGradient",{id:"uc-instagram",cx:"0.27",cy:"1.05",r:"1.15",children:[o.jsx("stop",{offset:"0.05",stopColor:"#fd5"}),o.jsx("stop",{offset:"0.28",stopColor:"#ff7a2e"}),o.jsx("stop",{offset:"0.52",stopColor:"#ee2a5b"}),o.jsx("stop",{offset:"0.74",stopColor:"#c62fa6"}),o.jsx("stop",{offset:"1",stopColor:"#5b51d8"})]})}),e==="メール"&&o.jsx("defs",{children:o.jsxs("linearGradient",{id:"uc-mail",x2:"0",y2:"1",children:[o.jsx("stop",{stopColor:"#1ea7fd"}),o.jsx("stop",{offset:"1",stopColor:"#1564f0"})]})}),o.jsx("path",{d:ot,fill:br[e]}),o.jsx("path",{d:ot,className:"uc-icon-edge"}),e==="メール"?o.jsxs(o.Fragment,{children:[o.jsx("rect",{x:"11",y:"17",width:"38",height:"26",rx:"4",fill:"#fff"}),o.jsx("path",{d:"M12.5 19.5 27.4 32a4 4 0 0 0 5.2 0L47.5 19.5M12.8 41 24.5 30M47.2 41 35.5 30",fill:"none",stroke:"#1a80f6",strokeWidth:"1.9"})]}):o.jsx("path",{d:Sr[e],fill:"#fff",transform:e==="X"?"translate(16.2 16.2) scale(1.15)":"translate(13.2 13.2) scale(1.4)"})]}),b=Math.PI/180,$=36e5,nt=24.8*b,Lr=125.28,[ve,ge]=[Math.sin(nt),Math.cos(nt)],wt=e=>(e-Date.UTC(2e3,0,1,12))/(24*$),pe=e=>(280.46062+360.98564737*wt(e)+Lr)*b,Ar=(e,t)=>{const[s,r]=[e*b,t*b];return[Math.cos(r)*Math.cos(s),Math.cos(r)*Math.sin(s),Math.sin(r)]},St=([e,t,s],r)=>{const[n,i]=[Math.sin(r),Math.cos(r)],a=e*i+t*n;return[a*ve-s*ge,e*n-t*i,a*ge+s*ve]},it=([e,t,s],r)=>{const[n,i]=[Math.sin(r),Math.cos(r)],a=e*ve+s*ge;return[i*a+n*t,n*a-i*t,s*ve-e*ge]},Mr=e=>{const t=(122.932-e)*b,s=27.12825*b,r=192.85948+Math.atan2(Math.sin(t),-Math.sin(s)*Math.cos(t))/b;return Ar(r,Math.asin(Math.cos(s)*Math.cos(t))/b)},Ne=e=>{const t=wt(e),s=(357.529+.98560028*t)*b,r=(280.459+.98564736*t+1.915*Math.sin(s)+.02*Math.sin(2*s))*b,n=23.439*b,i=[Math.cos(r),Math.cos(n)*Math.sin(r),Math.sin(n)*Math.sin(r)];return St(i,pe(e))},he=e=>{const t=n=>Ne(n)[2]<Math.sin(-15*b);if(t(e))return e;const s=$/12;let r=Math.ceil(e/s)*s;for(;!t(r)&&r<e+24*$;)r+=s;return r},Er=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Cr=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},at=(e,t)=>{const[s,r,n,i]=[Math.sin(e),Math.cos(e),Math.sin(t),Math.cos(t)];return{right:[-s,r,0],up:[-r*n,-s*n,i],front:[r*i,s*i,n]}},Rr=200,Ir=()=>typeof CSS<"u"&&CSS.supports("-webkit-touch-callout","none"),xe=()=>{if(!Ir())return 0;const{innerWidth:e,innerHeight:t,screen:s}=window,r=(e>t?Math.min:Math.max)(s.width,s.height);return Math.min(Rr,Math.max(0,r-t))},Pr=e=>{const{scrollRestoration:t}=window.history;window.history.scrollRestoration="manual";let s=0;const r=()=>{var l;!((((l=window.visualViewport)==null?void 0:l.scale)??1)>1.01)&&Math.abs(window.scrollY-xe())>1&&window.scrollTo(0,xe())},n=()=>{window.clearTimeout(s),s=window.setTimeout(r,160)},i=()=>{e.style.setProperty("--overscan",`${xe()}px`),r(),n()};return i(),window.addEventListener("resize",i),window.addEventListener("pageshow",i),window.addEventListener("scroll",n,{passive:!0}),()=>{window.clearTimeout(s),window.removeEventListener("resize",i),window.removeEventListener("pageshow",i),window.removeEventListener("scroll",n),window.history.scrollRestoration=t}},Or="/assets/milkyway-Ysfne5HX.webp",K=`#version 300 es
precision highp float;
uniform mat3 uView;      // 南・西・天頂 → 右・上・前
uniform float uSidereal; // 恒星時
uniform vec2 uHalf;      // 画面の半分の幅と高さ（投影した面での長さ）
uniform float uShift;    // 水平線から画面の真ん中までの高さ（投影した面での長さ）
uniform vec2 uSize;      // 画面の大きさ（画素）
uniform float uDpr;
uniform float uTime;
uniform vec3 uSun;       // 太陽の向き
uniform float uReveal;
const float PI = 3.14159265;
const float SL = 0.419452, CL = 0.907777; // 宮古島の緯度（北緯 24.8 度）

float square(float x) { return x * x; } // pow は負の数で値が決まらない
// low から high にかけて 1 から 0 に下がる。
float fall(float low, float high, float x) { return 1.0 - smoothstep(low, high, x); }
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float sum = 0.0, scale = 0.5;
  for (int i = 0; i < 5; i++) { sum += noise(p) * scale; p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03 + 17.7; scale *= 0.5; }
  return sum;
}
vec3 toHorizontal(vec3 e, float t) {
  float s = sin(t), c = cos(t), m = e.x * c + e.y * s;
  return vec3(m * SL - e.z * CL, e.x * s - e.y * c, m * CL + e.z * SL);
}
vec3 toEquatorial(vec3 h, float t) {
  float s = sin(t), c = cos(t), m = h.x * SL + h.z * CL;
  return vec3(c * m + s * h.y, s * m - c * h.y, h.z * SL - h.x * CL);
}
// 水平線の上の 1 点を中心に、広い空を歪みの少ない形で平らにする。水平線はまっすぐになる。
vec4 project(vec3 h) {
  vec3 v = uView * h;
  float w = 2.0 / max(1.0 + v.z, 0.05);
  return vec4((v.xy * w - vec2(0.0, uShift)) / uHalf, v.z, 1.0);
}
// 空がどれだけ暗いか。明るいうちは星を隠す。
float darkness() { return 1.0 - smoothstep(-0.25, -0.09, uSun.z); }
// 水平線に近いほど、空気で暗くなる。
float extinction(float up) { return exp(-0.085 / max(up + 0.03, 0.03)); }
// 水平線の近くに浮かぶ、薄い雲。
float cloud(vec3 h) {
  float up = max(h.z, 0.0);
  float at = atan(h.y, h.x);
  // 1 周したところで切れ目が出ないように、円の上で模様を取る。
  vec2 p = vec2(cos(at), sin(at)) * 3.4 + vec2(uTime * 0.0016, 0.0);
  float shape = fbm(p + vec2(0.0, up * 15.0)) * 0.62 + fbm(p * 2.7 + vec2(up * 46.0, 7.0)) * 0.38;
  return smoothstep(0.47, 0.70, shape) * smoothstep(0.0, 0.035, up) * exp(-square(up / 0.24));
}
`,kr=`${K}
out vec2 vPlane;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vPlane = p * uHalf + vec2(0.0, uShift);
  gl_Position = vec4(p, 0.0, 1.0);
}`,zr=`${K}
in vec2 vPlane;
out vec4 color;
uniform sampler2D uMilkyWay;
uniform float uIsland; // 島の方角
uniform vec4 uGlow[12]; // 触った所（海の上の位置）・触ってからの秒数・強さ

vec3 direction() {
  float r = dot(vPlane, vPlane) / 4.0, z = (1.0 - r) / (1.0 + r);
  return vec3(vPlane * (1.0 + z) / 2.0, z) * uView;
}

// 肉眼では見分けられない星。天の川の濃い所ほど多い。
float dust(vec2 uv, float rows, float rich) {
  float row = floor(uv.y * rows);
  vec2 p = vec2(uv.x * floor(rows * 2.0 * max(0.05, sin((row + 0.5) / rows * PI))), uv.y * rows), cell = floor(p);
  vec2 at = vec2(hash(cell + 3.1), hash(cell + 8.7)) * 0.8 + 0.1;
  vec2 away = (p - cell - at) / max(length(vec2(dFdx(uv.y), dFdy(uv.y))) * rows, 1e-4);
  return exp(-dot(away, away) * 1.3) * step(1.0 - rich, hash(cell + rows)) * (0.2 + 0.8 * square(hash(cell + 5.5)));
}
vec3 milkyWay(vec3 h, float fine) {
  vec3 e = toEquatorial(h, uSidereal);
  vec2 uv = vec2(0.5 - atan(e.y, e.x) / (2.0 * PI), 0.5 - asin(clamp(e.z, -1.0, 1.0)) / PI);
  vec3 c = textureLod(uMilkyWay, vec2(uv.x, uv.y * 2048.0 / 1720.0), 0.0).rgb;
  c = c * c;
  float light = max(dot(c, vec3(0.3, 0.5, 0.2)) - 0.013, 0.0);
  vec3 tint = c / max(dot(c, vec3(0.3, 0.5, 0.2)), 1e-3);
  // 一番明るい所は元の絵で色が飛んでいるので、まわりに合わせた暖かい色にする。
  tint = mix(tint, vec3(1.13, 0.97, 0.82), smoothstep(0.30, 0.62, light));
  // 薄い所は青く、濃い所は元の色に近づける。
  vec3 glow = mix(vec3(0.42, 0.62, 1.20), tint * vec3(1.10, 0.96, 0.94), smoothstep(0.01, 0.20, light) * 0.80);
  float lift = 1.05 * (1.0 - exp(-pow(light, 0.80) * 2.0));
  float rich = clamp(0.03 + light * 5.0, 0.0, 0.8) * fine;
  float grain = dust(uv, 900.0, rich) * 0.5 + dust(uv, 520.0, rich * 0.6) * 0.8;
  return glow * lift + mix(vec3(0.72, 0.85, 1.0), vec3(1.0, 0.85, 0.70), hash(floor(uv * 700.0))) * grain * (0.10 + lift * 0.9);
}

// 沖に見える、低くて平らな島。高さを角度で返す。
float offIsland(float at) { return mod(at - uIsland + PI, 2.0 * PI) - PI; }
float island(float at) {
  float x = offIsland(at);
  float body = smoothstep(-0.36, -0.20, x) * fall(0.06, 0.27, x);
  return body * (0.0065 + 0.0055 * noise(vec2(x * 9.0, 2.0)) + 0.0022 * noise(vec2(x * 60.0, 5.0)) + 0.0010 * noise(vec2(x * 260.0, 8.0))) - 0.0008;
}
// 島の明かり。
vec3 lamps(vec3 h) {
  float x = offIsland(atan(h.y, h.x)), cell = floor(x * 46.0);
  if (x < -0.27 || x > 0.12 || hash(vec2(cell, 3.0)) < 0.42) return vec3(0.0);
  vec2 at = vec2((cell + 0.2 + 0.6 * hash(vec2(cell, 1.0))) / 46.0, 0.0012 + 0.0040 * hash(vec2(cell, 7.0)));
  float d = length(vec2(x, h.z) - at) / max(uHalf.y / uSize.y * 2.0, 0.0011);
  return mix(vec3(1.0, 0.62, 0.28), vec3(0.85, 0.95, 1.0), step(0.8, hash(vec2(cell, 9.0)))) * (exp(-d * d * 0.9) + 0.10 * exp(-d * 0.42)) * (0.35 + 0.65 * hash(vec2(cell, 5.0)));
}

vec3 sky(vec3 h, float fine) {
  float up = max(h.z, 0.0), low = exp(-up * 5.5);
  vec2 around = normalize(h.xy + 1e-5);
  float toward = clamp(dot(around, normalize(uSun.xy + 1e-5)) * 0.5 + 0.5, 0.0, 1.0);
  float veil = cloud(h);

  vec3 night = mix(vec3(0.006, 0.014, 0.046), vec3(0.020, 0.062, 0.115), low);
  float air = fbm(around * 1.7 + vec2(up * 5.0, uTime * 0.004));
  night += vec3(0.010, 0.070, 0.072) * smoothstep(0.28, 0.78, air) * exp(-square((up - 0.15) / 0.17)) * 0.85;
  night += vec3(0.075, 0.095, 0.105) * exp(-up * 9.0);
  night += milkyWay(h, fine) * extinction(up) * uReveal * (0.80 + 0.4 * air);
  night = mix(night, vec3(0.030, 0.050, 0.078) + night * 0.12, veil * 0.82);

  float rise = smoothstep(-0.31, -0.02, uSun.z), day = smoothstep(-0.05, 0.22, uSun.z);
  vec3 dusk = mix(vec3(0.030, 0.070, 0.21), vec3(0.16, 0.22, 0.40), low);
  dusk += vec3(1.05, 0.42, 0.13) * exp(-up * 8.0) * pow(toward, 3.0);
  dusk += vec3(0.48, 0.17, 0.27) * exp(-up * 3.8) * pow(toward, 1.4) * 0.6;
  dusk = mix(dusk, mix(vec3(0.17, 0.15, 0.27), vec3(1.0, 0.46, 0.30), pow(toward, 2.2)), veil * 0.7);
  vec3 noon = mix(vec3(0.07, 0.27, 0.62), vec3(0.50, 0.74, 0.90), exp(-up * 3.4));
  noon = mix(noon, vec3(0.96, 0.98, 1.0), veil * 0.85);
  vec3 c = mix(night * mix(1.0, darkness(), rise), dusk, rise * 0.95);
  c = mix(c, noon, day);
  float disc = dot(h, uSun);
  float ridge = island(atan(h.y, h.x));
  vec3 land = mix(vec3(0.004, 0.008, 0.014), mix(vec3(0.05, 0.05, 0.09), vec3(0.09, 0.19, 0.17), day), rise) + c * 0.16;
  c = mix(c, land, fall(ridge - 0.0004, ridge + 0.0012, h.z));
  c += lamps(h) * (1.0 - smoothstep(-0.12, 0.03, uSun.z));
  return c + step(ridge, h.z) * vec3(1.0, 0.86, 0.66) * (smoothstep(0.99985, 0.99995, disc) * 3.0 + 0.45 * exp((disc - 1.0) * 380.0)) * smoothstep(-0.05, 0.01, uSun.z);
}

// 波の高さ。1 画素に収まらない細かい波は、ちらつくので省く。
float swell(vec2 p, vec4 keep) {
  float t = uTime;
  float h = noise(p * 0.22 + vec2(0.16, 0.10) * t) * 1.5 * keep.x;
  h += noise(mat2(0.86, 0.5, -0.5, 0.86) * p * 0.55 + vec2(-0.21, 0.26) * t) * 0.62 * keep.y;
  h += noise(mat2(0.5, 0.86, -0.86, 0.5) * p * 1.35 + vec2(0.42, 0.21) * t) * 0.23 * keep.z;
  h += noise(p * 3.3 + vec2(-0.5, 0.6) * t) * 0.075 * keep.w;
  return h;
}

vec3 sea(vec3 h) {
  float down = max(-h.z, 0.0006);
  vec2 p = h.xy / down * 3.0; // 目の高さは 3 m
  float far = length(p);
  // 1 画素が、海の上でどれだけの長さになるか。
  float foot = 3.0 / (down * down) * uHalf.y * 2.0 / uSize.y;
  vec4 keep = 1.0 - smoothstep(vec4(0.10), vec4(0.42), foot * vec4(0.22, 0.55, 1.35, 3.3));
  float e = 0.05 + far * 0.004;
  float a = swell(p, keep), b = swell(p + vec2(e, 0.0), keep), c = swell(p + vec2(0.0, e), keep);
  vec3 n = normalize(vec3((a - b) / e * 0.15, (a - c) / e * 0.15, 1.0));
  vec3 r = reflect(h, n);
  // 省いた波の分は、映る所を上下にずらした横の筋で表す。
  float at = atan(h.y, h.x), depth = log(down);
  float rough = 1.0 - dot(keep, vec4(0.25));
  float streak = noise(vec2(at * 90.0 + uTime * 0.10, depth * 34.0 + uTime * 0.7)) * 0.6 + noise(vec2(at * 210.0 - uTime * 0.16, depth * 78.0 - uTime * 0.9)) * 0.4;
  r.z = abs(r.z) + 0.004 + rough * (0.02 + 0.17 * streak * streak);
  float facing = clamp(dot(-h, n), 0.0, 1.0);
  float mirror = 0.03 + 0.97 * pow(1.0 - facing, 4.2);

  // 水の色。明るいうちは、近くの浅い所ほど青緑になる。
  float rise = smoothstep(-0.30, 0.02, uSun.z), day = smoothstep(-0.04, 0.24, uSun.z);
  float shoal = exp(-far * 0.021) * (0.72 + 0.55 * fbm(p * 0.05 + 3.0) * keep.x);
  vec3 water = vec3(0.002, 0.014, 0.024) + vec3(0.0, 0.020, 0.024) * shoal;
  water = mix(water, vec3(0.014, 0.075, 0.13) + vec3(0.0, 0.10, 0.11) * shoal, rise);
  water = mix(water, mix(vec3(0.0, 0.16, 0.42), vec3(0.02, 0.66, 0.68), clamp(shoal, 0.0, 1.0)) * (0.9 + 0.25 * (a - 1.2)), day);
  vec3 light = mix(water, sky(normalize(r), 0.0), mirror);

  // ウミホタル。触った所から、水の動きに乗って青く光る。
  float shine = 0.0;
  for (int i = 0; i < 12; i++) {
    float age = uGlow[i].z;
    if (uGlow[i].w <= 0.0) continue;
    vec2 q = p - uGlow[i].xy;
    float reach = (0.35 + 0.75 * (1.0 - exp(-age * 1.1))) * (0.5 + length(uGlow[i].xy) * 0.075);
    float d = length(q) / reach + (a - 1.2) * 0.42;
    float life = exp(-age * 0.85) * uGlow[i].w;
    float ring = exp(-square((d - 1.05) * 2.4)) * 0.30;
    shine += (exp(-d * d * 1.6) + ring) * life;
  }
  if (shine > 0.002) {
    vec2 s = p * (6.0 + 90.0 / (1.0 + far)), cell = floor(s);
    float grain = fall(0.0, 0.62, length(s - cell - vec2(hash(cell), hash(cell + 4.0)))) * step(0.62, hash(cell + 9.0));
    grain *= 0.55 + 0.45 * sin(uTime * 5.0 + hash(cell + 2.0) * 40.0);
    light += (vec3(0.005, 0.17, 0.42) * smoothstep(0.75, 1.55, a) + vec3(0.18, 0.72, 1.0) * grain * 0.9) * shine;
  }
  // 水平線の近くは、空気でかすむ。
  vec3 mist = sky(normalize(vec3(h.xy, 0.012)), 0.0);
  return mix(light, mist, fall(0.0, 0.012, down) * 0.55);
}

void main() {
  vec3 h = direction();
  float edge = fwidth(h.z);
  vec3 c = h.z > edge ? sky(h, 1.0) : h.z < -edge ? sea(h) : mix(sea(vec3(h.xy, -edge)), sky(vec3(h.xy, edge), 0.0), h.z / edge * 0.5 + 0.5);
  c = 1.0 - exp(-c * 1.6);
  c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.012;
  color = vec4(c, 1.0);
}`,bt=`
layout(location = 0) in float aTurn; // 赤経
layout(location = 1) in vec2 aLight; // 等級・色
layout(location = 2) in float aRise; // 赤緯
vec3 place() {
  float a = aTurn * 6.28318531, d = aRise * 1.57079633;
  return vec3(cos(d) * cos(a), cos(d) * sin(a), sin(d));
}
float magnitude() { return aLight.x * 10.2 - 2.0; }
vec3 tint() {
  float t = aLight.y * 2.55 - 0.4;
  vec3 c = mix(vec3(0.60, 0.74, 1.0), vec3(1.0, 0.98, 0.95), smoothstep(-0.3, 0.45, t));
  return mix(c, vec3(1.0, 0.62, 0.32), smoothstep(0.45, 1.9, t));
}
const vec4 NOWHERE = vec4(3.0, 3.0, 0.0, 1.0);
`,Dr=`${K}${bt}
uniform float uMirror;
out vec4 vColor;
out vec3 vShape;
void main() {
  vec3 h = toHorizontal(place(), uSidereal);
  float m = magnitude(), seed = hash(vec2(aTurn, aRise) * 91.0);
  if (h.z < 0.004) { gl_Position = NOWHERE; return; }
  gl_Position = project(uMirror > 0.5 ? vec3(h.xy, -h.z) : h);
  if (gl_Position.z < -0.3) { gl_Position = NOWHERE; return; }
  gl_Position.z = 0.0;
  float beat = sin(uTime * (3.0 + 4.0 * seed) + seed * 400.0);
  float shimmer = 1.0 + beat * mix(0.08, 0.38, exp(-h.z * 3.5));
  float strength = min(1.8 * pow(10.0, -0.19 * (m - 2.1)), 1.3) * extinction(h.z) * shimmer * darkness() * uReveal * (1.0 - cloud(h) * 0.9);
  float radius = (0.60 + 2.7 * pow(10.0, -0.19 * (m + 1.5))) * max(uDpr, 1.15);
  float spread = m < 2.6 ? 13.0 : 3.2;
  if (uMirror > 0.5) {
    radius *= 0.9;
    spread = 34.0;
    strength *= 0.30 * fall(0.05, 0.75, h.z);
  }
  gl_PointSize = max(radius * spread, 3.0 * uDpr);
  vShape = vec3(gl_PointSize * 0.5 / radius, m < 2.6 ? 0.30 : 0.0, seed);
  vColor = vec4(tint(), strength);
}`,_r=`${K}
uniform float uMirror;
in vec4 vColor;
in vec3 vShape;
out vec4 color;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  if (uMirror > 0.5) {
    // 波で縦に伸びて、ちぎれて揺れる。
    float t = uTime * 1.4 + vShape.z * 60.0;
    float sway = (noise(vec2(p.y * 7.0 - t, vShape.z * 90.0)) - 0.5) * 0.30 * (0.25 + abs(p.y));
    float broken = smoothstep(0.30, 0.75, noise(vec2(p.y * 11.0 - t * 1.6, vShape.z * 50.0 + 5.0)));
    float line = exp(-square((p.x - sway) * vShape.x * 0.55)) * exp(-p.y * p.y * 4.5);
    color = vec4(vColor.rgb * line * broken * vColor.a, 0.0);
    return;
  }
  float d = length(p), r = d * vShape.x;
  float core = exp(-r * r * 1.25), halo = vShape.y * exp(-r * 0.60) * fall(0.4, 1.0, d);
  color = vec4(mix(vColor.rgb, vec3(1.0), core * 0.5) * (core + halo) * vColor.a, 0.0);
}`,Hr=`${K}${bt}
uniform float uTrail; // 跡の長さ（恒星時）
uniform float uSteps;
out vec4 vColor;
out float vSide;
void main() {
  float t = min(float(gl_VertexID / 2) / uSteps, 1.0), side = float(gl_VertexID % 2) * 2.0 - 1.0;
  vec3 h = toHorizontal(place(), uSidereal - uTrail * t);
  vec4 a = project(h), b = project(toHorizontal(place(), uSidereal - uTrail * t - 0.004));
  vec2 along = (b.xy - a.xy) * uSize;
  float m = magnitude(), width = (0.7 + 1.1 * pow(10.0, -0.2 * (m + 1.0))) * uDpr + 0.5;
  vec2 across = vec2(-along.y, along.x) / max(length(along), 1e-4) * width * side;
  gl_Position = vec4(a.xy + across / uSize * 2.0, 0.0, 1.0);
  float strength = min(1.1 * pow(10.0, -0.17 * (m - 2.0)), 1.0) * extinction(h.z) * darkness() * step(0.0, h.z);
  vColor = vec4(tint(), a.z < -0.3 ? 0.0 : strength * pow(max(1.0 - t, 0.0), 1.3) * min(1.0, abs(uTrail) * 14.0));
  vSide = side;
}`,Nr=`#version 300 es
precision highp float;
in vec4 vColor;
in float vSide;
out vec4 color;
void main() { color = vec4(vColor.rgb * vColor.a * (1.0 - vSide * vSide), 0.0); }`,Ur=`${K}
uniform vec3 uFrom;
uniform vec3 uTo;
out vec3 vAlong; // 端からの長さ・真ん中からの離れ方・全体の長さ
void main() {
  vec4 a = project(toHorizontal(uFrom, uSidereal)), b = project(toHorizontal(uTo, uSidereal));
  vec2 p = a.xy * uSize * 0.5, q = b.xy * uSize * 0.5, along = q - p;
  float size = max(length(along), 1e-3), side = float(gl_VertexID / 2) * 2.0 - 1.0, t = float(gl_VertexID % 2), reach = 12.0 * uDpr;
  along /= size;
  vec2 at = mix(p - along * reach, q + along * reach, t) + vec2(-along.y, along.x) * side * reach;
  vAlong = vec3(mix(-reach, size + reach, t), side * reach, size) / uDpr;
  gl_Position = min(a.z, b.z) < -0.2 ? vec4(3.0, 3.0, 0.0, 1.0) : vec4(at / uSize * 2.0, 0.0, 1.0);
}`,$r=`#version 300 es
precision highp float;
in vec3 vAlong;
uniform float uStrength;
out vec4 color;
float square(float x) { return x * x; } // pow は負の数で値が決まらない
void main() {
  float at = vAlong.x, away = vAlong.y, size = vAlong.z, t = clamp(at / size, 0.0, 1.0);
  float body = exp(-square(away / (0.35 + 1.1 * t))) * t * t * step(0.0, at) * step(at, size);
  float head = exp(-(square(at - size) + away * away) / 5.0) + 0.25 * exp(-length(vec2(at - size, away)) * 0.5);
  color = vec4(mix(vec3(0.55, 0.95, 0.85), vec3(1.0), t) * (body + head) * uStrength, 0.0);
}`,Fr="/assets/stars-DpsNOL7C.bin",Gr=2600,lt=40,qr=36e5,Br=160,ct=12,fe=(e,t,s)=>{const r=e.createProgram();if([[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,s]].forEach(([a,l])=>{const u=e.createShader(a);e.shaderSource(u,l),e.compileShader(u),e.attachShader(r,u)}),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){const a=(e.getAttachedShaders(r)??[]).map(l=>e.getShaderInfoLog(l));throw new Error([e.getProgramInfoLog(r),...a].join(`
`))}const n=new Map;return{program:r,at:a=>(n.has(a)||n.set(a,e.getUniformLocation(r,a)),n.get(a)??null)}},Xr=async e=>{const t=new Image;return t.src=e,await t.decode(),t};class Vr{constructor(t,s,r){x(this,"time");x(this,"isStill");x(this,"gl");x(this,"programs");x(this,"starArray",null);x(this,"trailArray",null);x(this,"starCount",0);x(this,"meteors",[]);x(this,"nextMeteor",6e3);x(this,"glows",[]);x(this,"trailedTime");x(this,"reveal",0);x(this,"half",[1,1]);x(this,"shift",0);x(this,"island",0);x(this,"view",at(0,0));x(this,"size",[1,1]);x(this,"dpr",1);x(this,"scale",1);x(this,"slow",0);this.canvas=t;const n=t.getContext("webgl2",{alpha:!1,antialias:!1});if(!n)throw new Error("WebGL2 を使えない");this.gl=n,this.time=s,this.trailedTime=s,this.isStill=r,this.programs={scene:fe(n,kr,zr),star:fe(n,Dr,_r),trail:fe(n,Hr,Nr),meteor:fe(n,Ur,$r)}}async load(){const{gl:t}=this,[s,r]=await Promise.all([fetch(Fr).then(i=>{if(!i.ok)throw new Error(`星の一覧を読めない（${i.status}）`);return i.arrayBuffer()}),Xr(Or)]),n=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),this.starArray=this.describeStars(n,0),this.trailArray=this.describeStars(n,1),this.starCount=s.byteLength/6,t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}get isLoaded(){return this.starCount>0}describeStars(t,s){const{gl:r}=this,n=r.createVertexArray();return r.bindVertexArray(n),r.bindBuffer(r.ARRAY_BUFFER,t),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,1,r.UNSIGNED_SHORT,!0,6,0),r.vertexAttribDivisor(0,s),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.UNSIGNED_BYTE,!0,6,4),r.vertexAttribDivisor(1,s),r.enableVertexAttribArray(2),r.vertexAttribPointer(2,1,r.SHORT,!0,6,2),r.vertexAttribDivisor(2,s),n}resize(t,s,r){const n=Math.sqrt(qr/(t*s));this.dpr=Math.min(window.devicePixelRatio||1,2,n)*this.scale,this.size=[Math.round(t*this.dpr),Math.round(s*this.dpr)],[this.canvas.width,this.canvas.height]=this.size,this.half=[r*t/s,r]}look(t,s){this.view=at(t,0),this.shift=2*Math.tan(s/2)}directionAt(t,s){const[r,n]=[t*this.half[0],s*this.half[1]+this.shift],i=(r*r+n*n)/4,a=(1-i)/(1+i),[l,u]=[r*(1+a)/2,n*(1+a)/2],{right:f,up:m,front:g}=this.view;return[0,1,2].map(v=>l*f[v]+u*m[v]+a*g[v])}appeal(t){const s=pe(t);return Array.from({length:60},(r,n)=>n*6).reduce((r,n)=>{const i=St(Mr(n),s),a=Er(i,this.directionAt(0,0)),l=Math.min(n,360-n);return r+(i[2]>.05&&a>.6?a*(1+2*Math.exp(-((l/60)**2))):0)},0)}touchSea(t,s,r,n){const[i,a,l]=this.directionAt(t,s);if(l>-.012)return!1;const[u,f]=[i/-l*3,a/-l*3],m=this.glows[this.glows.length-1];return m&&r-m.born<600&&Math.hypot(u-m.x,f-m.y)<.5+Math.hypot(u,f)*.05&&n<1||(this.glows=[...this.glows.slice(1-ct),{x:u,y:f,born:r,strength:n}]),!0}addMeteor(t){const s=pe(this.time),[r,n]=[Math.random()*1.6-.8,.45+Math.random()*.5],i=(200+Math.random()*140)*b,a=.35+Math.random()*.45,l=this.half[1]/this.half[0];this.meteors.push({from:it(this.directionAt(r,n),s),to:it(this.directionAt(r+Math.cos(i)*a*l,n+Math.sin(i)*a),s),born:t,life:500+a*900})}use(t,s){const{gl:r,view:n}=this,{at:i}=t;r.useProgram(t.program),r.uniformMatrix3fv(i("uView"),!1,[0,1,2].flatMap(a=>[n.right[a],n.up[a],n.front[a]])),r.uniform1f(i("uSidereal"),pe(this.time)%(2*Math.PI)),r.uniform2f(i("uHalf"),...this.half),r.uniform1f(i("uShift"),this.shift),r.uniform2f(i("uSize"),...this.size),r.uniform1f(i("uDpr"),this.dpr),r.uniform1f(i("uTime"),this.isStill?1:s/1e3%3600),r.uniform3f(i("uSun"),...Ne(this.time)),r.uniform1f(i("uReveal"),this.reveal)}draw(t,s){const{gl:r,programs:n}=this;this.isLoaded&&(this.reveal=this.isStill?1:Math.min(1,this.reveal+s/1400)),this.trailedTime+=(this.time-this.trailedTime)*(1-Math.exp(-s/520)),this.isStill&&(this.trailedTime=this.time);const i=(this.time-this.trailedTime)/$*15.041*b;this.nextMeteor-=s,this.nextMeteor<0&&!this.isStill&&Ne(this.time)[2]<-.2&&(this.addMeteor(t),this.nextMeteor=7e3+Math.random()*14e3),r.viewport(0,0,...this.size),r.bindVertexArray(null),r.disable(r.BLEND),this.use(n.scene,t),r.uniform1f(n.scene.at("uIsland"),this.island),this.glows=this.glows.filter(({born:a})=>t-a<6e3),r.uniform4fv(n.scene.at("uGlow"),Array.from({length:ct},(a,l)=>{const u=this.glows[l];return u?[u.x,u.y,(t-u.born)/1e3,u.strength]:[0,0,0,0]}).flat()),r.drawArrays(r.TRIANGLES,0,3),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),this.starArray&&this.trailArray&&(Math.abs(i)>.0015&&(this.use(n.trail,t),r.uniform1f(n.trail.at("uTrail"),Math.max(-2.4,Math.min(2.4,i))),r.uniform1f(n.trail.at("uSteps"),lt),r.bindVertexArray(this.trailArray),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,(lt+1)*2,Gr)),this.use(n.star,t),r.bindVertexArray(this.starArray),r.uniform1f(n.star.at("uMirror"),0),r.drawArrays(r.POINTS,0,this.starCount),r.uniform1f(n.star.at("uMirror"),1),r.drawArrays(r.POINTS,0,Br)),this.drawMeteors(t)}drawMeteors(t){const{gl:s}=this,{at:r}=this.programs.meteor;this.meteors=this.meteors.filter(({born:n,life:i})=>t-n<i*1.7),this.meteors.length!==0&&(this.use(this.programs.meteor,t),s.bindVertexArray(null),this.meteors.forEach(({from:n,to:i,born:a,life:l})=>{const u=Math.max(0,Math.min(1,(t-a)/l)),f=Math.max(0,1-Math.max(0,t-a-l*.55)/(l*1.1)),m=g=>Cr(n.map((v,w)=>v+(i[w]-v)*g));s.uniform3f(r("uFrom"),...m(Math.max(0,u-.55))),s.uniform3f(r("uTo"),...m(u+.001)),s.uniform1f(r("uStrength"),f**2),s.drawArrays(s.TRIANGLE_STRIP,0,4)}))}relax(t){return this.slow=t>45?this.slow+1:Math.max(0,this.slow-.25),this.slow<24||this.scale<.6?!1:(this.slow=0,this.scale*=.8,!0)}}const Wr="/assets/github-BKw6Jmgu.png",Qr="/assets/instagram-DGmdG8_g.png",Yr="/assets/mail-BXl2ie-v.png",Kr="/assets/qiita-C-3u0jnY.png",Zr="/assets/x-YB95YFwJ.png",oe={INSTAGRAM:{URL:"https://www.instagram.com/gangimaly",ICON_SRC:Qr,DESCRIPTION:"@gangimaly"},GITHUB:{URL:"https://github.com/efabvx",ICON_SRC:Wr,DESCRIPTION:"@efabvx"},X:{URL:"https://x.com/efabvx",ICON_SRC:Zr,DESCRIPTION:"@efabvx"},QIITA:{URL:"https://qiita.com/efabvx",ICON_SRC:Kr,DESCRIPTION:"@efabvx"},MAIL:{URL:"mailto:efabvx@gmail.com",ICON_SRC:Yr,DESCRIPTION:"efabvx@gmail.com"}},k=$/60,Re=1.2,ut={hours:7,duration:3600},Ie="#020306",Jr=[{name:"メール",url:oe.MAIL.URL},{name:"X",url:oe.X.URL},{name:"GitHub",url:oe.GITHUB.URL},{name:"Instagram",url:oe.INSTAGRAM.URL},{name:"Qiita",url:oe.QIITA.URL}],Pe=(e,t,s)=>Math.min(s,Math.max(t,e)),es=e=>Math.floor((e+9*$)/k)%(24*60),ht=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`,ts=()=>{const e=S.useRef(null),t=S.useRef(null),s=S.useRef(null),r=S.useRef(null),n=S.useRef(null),[i,a]=S.useState(()=>he(Date.now())),[l,u]=S.useState(!1),[f,m]=S.useState(!1);S.useEffect(()=>Pr(t.current),[]),S.useEffect(()=>{const c=matchMedia("(prefers-reduced-motion: reduce)").matches,h=he(Date.now());let p;try{p=new Vr(e.current,h,c)}catch(M){console.warn(M),m(!0);return}const d={sky:p,base:h,offset:c?0:-ut.hours*$,settling:null,timeSpeed:0,azimuth:0,altitude:0,home:0,pixel:.001,lookSpeed:[0,0],isTouched:!1,isReady:!1,isTimeChosen:!1};n.current=d;let P=!1,D=!0;const _=()=>{D=!0;const[M,L]=[window.innerWidth,window.innerHeight],G=xe(),q=L+2*G,H=L>M,B=2*Math.tan((H?76:66)*b/4)*q/L,Ae=-1+2*(Pe((s.current.offsetHeight-G+(H?28:60))/L,H?.3:.25,.5)*L+G)/q;p.resize(M,q,B),d.pixel=2*B/q;const N=2*Math.atan(-Ae*B/2),te=!P;if(P=!0,te){const Mt=Array.from({length:72},(X,ce)=>ce*5).map(X=>(p.look(X*b,N+.12),{degree:X,appeal:p.appeal(h)})).reduce((X,ce)=>ce.appeal>X.appeal?ce:X);d.azimuth=Mt.degree*b;const Et=H?.12:.42;p.island=d.azimuth+Et,d.altitude=N}d.altitude+=N-(te?N:d.home),d.home=N};_(),window.addEventListener("resize",_);let F=!0,be=performance.now(),je=0,Be=0,Xe="";const Ve=e.current,We=()=>{F=!1,cancelAnimationFrame(je),window.removeEventListener("resize",_),Ve.removeEventListener("webglcontextlost",Le),n.current=null},Le=()=>{F&&(We(),m(!0))};Ve.addEventListener("webglcontextlost",Le),p.load().then(()=>{!F||c||d.isTimeChosen||(d.settling={from:d.offset,start:performance.now()+250,duration:ut.duration})},M=>{console.warn(M),Le()});const Qe=M=>{je=requestAnimationFrame(Qe);const L=Math.min(80,M-be),G=d.isTouched||d.settling!==null||Math.abs(d.timeSpeed)>1||Math.hypot(...d.lookSpeed)>1e-5;if(!G&&!D&&M-be<30)return;if(be=M,d.settling){const{from:ee,start:Ae,duration:N}=d.settling,te=Pe((M-Ae)/N,0,1);d.offset=ee*(1-te)**3,te===1&&(d.settling=null)}else Math.abs(d.timeSpeed)>1&&(d.offset+=d.timeSpeed*L,d.timeSpeed*=Math.exp(-L/380));const q=he(Date.now());if(!d.isTouched&&d.offset===0&&(d.base=q),p.time=d.base+d.offset,!d.isTouched&&Math.hypot(...d.lookSpeed)>1e-5){d.azimuth+=d.lookSpeed[0]*L,d.altitude+=d.lookSpeed[1]*L;const ee=Math.exp(-L/420);d.lookSpeed=[d.lookSpeed[0]*ee,d.lookSpeed[1]*ee]}d.altitude=Pe(d.altitude,d.home-.1,1.4),p.look(d.azimuth,d.altitude),p.isLoaded&&!d.settling&&(d.isReady=!0),!c&&p.relax(L)&&_();const H=[Math.floor(p.time/k),d.azimuth,d.altitude,p.isLoaded].join();(!c||D||H!==Xe)&&p.draw(M,L),Xe=H,D=!1;const B=Math.floor(p.time/k);(B!==Be||G)&&(Be=B,a(p.time),u(d.isReady&&Math.abs(d.offset)>k))};return je=requestAnimationFrame(Qe),We},[]),S.useEffect(()=>{const[c,{body:h}]=[document.documentElement,document];return c.style.background=Ie,h.style.background=Ie,()=>{c.style.background="",h.style.background=""}},[]);const g=c=>{const h=c.currentTarget.getBoundingClientRect();return[(c.clientX-h.left)/h.width*2-1,1-(c.clientY-h.top)/h.height*2]},v=S.useRef(null),w=c=>{const h=n.current;if(!h||!c.isPrimary||c.button!==0)return;c.currentTarget.setPointerCapture(c.pointerId);const{clientX:p,clientY:d,timeStamp:P}=c;v.current={x:p,y:d,at:P,startX:p,startY:d,startAt:P},h.isTouched=!0,h.lookSpeed=[0,0],h.sky.touchSea(...g(c),performance.now(),1)},I=c=>{const h=n.current;if(!h||!c.isPrimary||(h.sky.touchSea(...g(c),performance.now(),.7),!v.current))return;const{clientX:p,clientY:d,timeStamp:P}=c,D=-(p-v.current.x)*h.pixel,_=(d-v.current.y)*h.pixel,F=Math.max(4,P-v.current.at);h.azimuth+=D,h.altitude+=_,h.lookSpeed=[h.lookSpeed[0]*.5+D/F*.5,h.lookSpeed[1]*.5+_/F*.5],Object.assign(v.current,{x:p,y:d,at:P})},Z=c=>{if(!c.isPrimary)return;const[h,p]=[n.current,v.current];if(v.current=null,!h||!p||(h.isTouched=!1,(c.timeStamp-p.at>90||h.sky.isStill)&&(h.lookSpeed=[0,0]),!(Math.hypot(c.clientX-p.startX,c.clientY-p.startY)<6&&c.timeStamp-p.startAt<400)||c.type==="pointercancel"))return;h.lookSpeed=[0,0],!h.sky.touchSea(...g(c),performance.now(),1)&&!h.sky.isStill&&h.sky.addMeteor(performance.now())},A=S.useRef(null),le=c=>{const h=n.current;!h||!c.isPrimary||c.button!==0||(c.currentTarget.setPointerCapture(c.pointerId),A.current={x:c.clientX,at:c.timeStamp},h.isTouched=!0,h.isTimeChosen=!0,h.settling=null,h.timeSpeed=0)},Se=c=>{const h=n.current;if(!h||!A.current||!c.isPrimary)return;const p=-(c.clientX-A.current.x)/Re*k,d=Math.max(4,c.timeStamp-A.current.at);h.offset+=p,h.timeSpeed=h.timeSpeed*.5+p/d*.5,A.current={x:c.clientX,at:c.timeStamp}},Fe=c=>{if(!c.isPrimary)return;const[h,p]=[n.current,A.current];A.current=null,!(!h||!p)&&(h.isTouched=!1,(c.timeStamp-p.at>90||h.sky.isStill)&&(h.timeSpeed=0))},Ge=S.useCallback(()=>{const c=n.current;c&&(c.timeSpeed=0,c.sky.isStill?c.offset=0:c.settling={from:c.offset,start:performance.now(),duration:1600})},[]),jt=c=>{const h=n.current,p={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10,PageUp:60,PageDown:-60}[c.key];!h||p===void 0&&c.key!=="Home"||(c.preventDefault(),p===void 0?Ge():(h.settling=null,h.isTimeChosen=!0,h.offset+=p*k,a(h.base+h.offset)))},J=es(i),Lt=he(Date.now())-Date.now()>k,At=i%k/k,qe=(J%60+At)*Re;return o.jsxs("main",{ref:t,className:f?"uc is-plain":"uc",children:[o.jsxs(ae,{children:[o.jsx("title",{children:"ただいまサイト改修中 | efabvx"}),o.jsx("meta",{name:"theme-color",content:Ie})]}),o.jsx("canvas",{ref:e,className:"uc-sky",role:"img","aria-label":"今夜の宮古島の星空と海",onPointerDown:w,onPointerMove:I,onPointerUp:Z,onPointerCancel:Z}),o.jsxs("footer",{ref:s,className:"uc-foot",children:[o.jsxs("div",{className:"uc-about",children:[o.jsxs("h1",{children:[o.jsx("span",{children:"ただいまサイト"}),"改修中"]}),o.jsx("ul",{children:Jr.map(({name:c,url:h})=>o.jsx("li",{children:o.jsx("a",{href:h,"aria-label":c,title:c,children:o.jsx(jr,{name:c})})},c))})]}),o.jsxs("div",{className:"uc-time",children:[o.jsx("button",{type:"button",className:"uc-now",hidden:!l,onClick:()=>{var c;Ge(),(c=r.current)==null||c.focus({preventScroll:!0})},children:Lt?"今夜に戻す":"今に戻す"}),o.jsxs("div",{ref:r,className:"uc-dial",role:"slider",tabIndex:0,"aria-label":"空の時刻","aria-valuemin":0,"aria-valuemax":1439,"aria-valuenow":J,"aria-valuetext":ht(J),onPointerDown:le,onPointerMove:Se,onPointerUp:Fe,onPointerCancel:Fe,onKeyDown:jt,children:[o.jsx("span",{className:"uc-clock",children:ht(J)}),o.jsx("span",{className:"uc-ruler",style:{"--shift":`${-qe}px`},children:[-3,-2,-1,0,1,2,3,4].map(c=>o.jsx("span",{style:{left:`calc(50% + ${c*60*Re-qe}px)`},children:(Math.floor(J/60)+c+24)%24},c))})]})]})]})]})},rs=()=>o.jsx(o.Fragment,{children:o.jsxs(ie,{children:[o.jsx(y,{path:"",element:o.jsx(ts,{})}),o.jsx(y,{path:"*",element:o.jsx(Y,{})})]})}),ss=()=>o.jsx(j,{children:"MoonPfase"}),os=()=>o.jsx(ye,{title:"ムーンフェース",children:o.jsxs(we,{children:[o.jsx(T,{term:"1. 個人情報"}),o.jsx(R,{children:"本アプリでは、Googleの提供するサードパーティ製の広告プラットフォームを利用しております。"}),o.jsx(T,{term:"2. 免責事項"}),o.jsx(R,{children:"利用上の不具合に関しましては可能な範囲でサポートを行なっておりますが、利用者が本アプリを利用して生じた障害に関して、開発元は責任を負わないものとします。"}),o.jsx(Te,{order:3})]})}),ns=()=>o.jsxs(o.Fragment,{children:[o.jsx(ae,{children:o.jsx("title",{children:"ムーンフェース"})}),o.jsxs(ie,{children:[o.jsx(y,{path:"",element:o.jsx(ss,{})}),o.jsx(y,{path:"policy",element:o.jsx(os,{})}),o.jsx(y,{path:"*",element:o.jsx(Y,{})})]})]}),is=()=>o.jsx(j,{children:"picgle"}),as=()=>o.jsx(ye,{title:"Picgle",children:o.jsxs(we,{children:[o.jsx(T,{term:"1. 個人情報"}),o.jsx(R,{children:"本アプリでは、Googleの提供するサードパーティ製の広告プラットフォームを利用しております。"}),o.jsx(T,{term:"2. 免責事項"}),o.jsx(R,{children:o.jsxs(ne,{direction:"column",spacing:2,children:[o.jsx(j,{children:"利用上の不具合に関しましては可能な範囲でサポートを行なっておりますが、利用者が本アプリを利用して生じた障害に関して、開発元は責任を負わないものとします。"}),o.jsx(j,{children:"本アプリは、アプリ内のWebブラウザでGoogle, Bingを使用します。しかし、本アプリはこれらの検索エンジンの提供元とは一切関係ありません。"})]})}),o.jsx(Te,{order:3})]})}),ls=()=>o.jsxs(o.Fragment,{children:[o.jsx(ae,{children:o.jsx("title",{children:"Picgle"})}),o.jsxs(ie,{children:[o.jsx(y,{path:"",element:o.jsx(is,{})}),o.jsx(y,{path:"policy",element:o.jsx(as,{})}),o.jsx(y,{path:"*",element:o.jsx(Y,{})})]})]}),O=({lines:e})=>o.jsx(R,{children:o.jsx(ne,{component:"span",direction:"column",spacing:1,children:e.map((t,s)=>o.jsx(j,{component:"span",children:t},s))})}),cs=()=>o.jsx(ye,{title:"QiitaReader",children:o.jsxs(we,{children:[o.jsx(T,{term:"1. 取得する情報"}),o.jsx(O,{lines:["最初の案内か設定の画面で「利用状況を送る」を選んだ場合だけ次の情報を取得します。","・使われた機能の種類と回数","・端末の機種","・iOS とアプリのバージョン","・言語の設定","・IP アドレスから推定したおおよその地域","・アプリごとに作られる識別子（アプリインスタンス ID とベンダー識別子）","読んだ記事・検索した言葉・Qiita のアカウントの情報は取得しません。","広告のための識別子は使いません。"]}),o.jsx(T,{term:"2. 取得する方法と目的"}),o.jsx(O,{lines:["アプリに組み込んだ Google アナリティクス for Firebase で取得します。","使われ方を数えてアプリの改善に使います。ほかの目的には使いません。"]}),o.jsx(T,{term:"3. 情報の送信先"}),o.jsx(O,{lines:["1 の情報は Google LLC に送信します。情報は同社のサーバーに保存されます。","Google LLC はこのポリシーと同等以上の水準で情報を保護します。",o.jsxs(o.Fragment,{children:["詳しくは"," ",o.jsx(dt,{href:"https://policies.google.com/privacy?hl=ja",target:"_blank",rel:"noopener noreferrer",children:"Google のプライバシーポリシー"})," ","をご覧ください。"]}),"Google LLC のほかの第三者には提供しません。"]}),o.jsx(T,{term:"4. 保存する期間と送信の停止"}),o.jsx(O,{lines:["利用者ごとの記録の保存期間は最後の利用から最長で 14 か月です。","期間が過ぎると自動的に削除されます。個人を特定できない集計の数は残ります。","設定の画面の「利用状況を送る」を切ると、それ以降は送信しません。端末に残っている記録とアプリインスタンス ID も消します。","送信済みの記録はどなたの物かを特定できないため、個別には削除できません。上の期間が過ぎると消えます。"]}),o.jsx(T,{term:"5. 端末の中だけに保存する情報"}),o.jsx(O,{lines:["次の情報は端末の中だけに保存します。開発者には送信しません。","・あとで読む記事とオフラインの記事","・閲覧と検索の履歴","・読んだ記録と実績","・記事のまとめの控え","・ミュートした人","・テーマやアイコンなどのアプリの設定","設定の画面の「データの消去」で消せます。アプリを削除しても消えます。","「3 行でまとめる」は Apple が提供する端末の中の AI で処理します。記事の内容を外部の AI には送りません。"]}),o.jsx(T,{term:"6. 通信する相手と Qiita との連携"}),o.jsx(O,{lines:["記事と画像は Qiita と画像の配信元から直接読み込みます。その通信には IP アドレスなどが含まれます。","トレンドの「おすすめ」の一覧は開発者のサイトから読み込みます。このサイトは GitHub のサーバーに置いています。読んだ記事などの情報は送りません。","「見た目を変える」で作ったコードは利用者が Qiita の自己紹介に保存します。自己紹介は Qiita で公開されます。","連携は任意です。連携しなくても記事を読めます。","受け付けているかは連携を始めるときに開発者のサイトから読み込みます。","連携すると Qiita が発行するアクセストークンを端末のキーチェーンに保存します。アカウントの公開プロフィールも端末に保存します。","トークンは Qiita の API との通信だけに使います。開発者には送信しません。","設定の画面の「連携を解除」を押すと、端末のトークンとプロフィールを消します。Qiita 側の許可も取り消します。","アプリを削除しただけではトークンが端末に残ることがあります。削除の前に連携を解除してください。"]}),o.jsx(T,{term:"7. お問い合わせでいただく情報"}),o.jsx(O,{lines:["いただいた連絡先と内容は返信と不具合の調査だけに使います。"]}),o.jsx(T,{term:"8. 免責事項"}),o.jsx(O,{lines:["不具合には可能な範囲で対応します。本アプリの利用で生じた損害について開発者は責任を負わないものとします。","本アプリは個人が開発しています。Qiita 株式会社が提供するものではありません。"]}),o.jsx(T,{term:"9. 改定"}),o.jsx(O,{lines:["内容を変えるときはこのページでお知らせします。","改定日: 2026 年 12 月 25 日"]}),o.jsx(Te,{order:10})]})}),us=()=>o.jsxs(o.Fragment,{children:[o.jsx(ae,{children:o.jsx("title",{children:"QiitaReader"})}),o.jsxs(ie,{children:[o.jsx(y,{path:"policy",element:o.jsx(cs,{})}),o.jsx(y,{path:"*",element:o.jsx(Y,{})})]})]}),hs=Dt(_t(o.jsxs(y,{element:o.jsx(gr,{children:o.jsx(Ht,{})}),errorElement:o.jsx(Y,{}),children:[o.jsx(y,{path:"/",element:o.jsx(rs,{})}),o.jsx(y,{path:"qiita-reader/*",element:o.jsx(us,{})}),o.jsx(y,{path:"moon-pfase/*",element:o.jsx(ns,{})}),o.jsx(y,{path:"picgle/*",element:o.jsx(ls,{})}),o.jsx(y,{path:"gymlog/*",element:o.jsx(wr,{})})]})));function fs(){return o.jsx(pr,{children:o.jsx(Nt,{router:hs})})}ke.createRoot(document.getElementById("root")).render(o.jsx(z.StrictMode,{children:o.jsx(fs,{})}));
