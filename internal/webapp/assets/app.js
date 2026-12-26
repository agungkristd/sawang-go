(()=>{var ae,_t,lr,Ie,Ua,fa,wt,pa,Tt,za,Ka,St,ea=Symbol.for("pv"),ba={},ka=[],ur=/^m(i|n|o|s|text|space)$/,Ct=Array.isArray,Wa=ka.slice,Ue=Object.assign;function Ge(e){e&&e.parentNode&&e.remove()}function q(e,a,t){var i,s,r,o={},u=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?s=a[r]:o[r]=a[r];return u>2&&(o.children=u>3?Wa.call(arguments,2):t),We(e,o,i,s,null)}function We(e,a,t,i,s){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ea,__v:s||++_t,__i:-1,__u:0};return!s&&ae.vnode&&ae.vnode(r),r}function Me(e){return e.children}function ga(e,a){this.props=e,this.context=a,this.__g=0}function Ke(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ke(e.__,e.__i+1)}function Va(e){(8&e.__g||(e.__g|=8,Ie.push(e),fa++))&&Ua==ae.debounceRendering||((Ua=ae.debounceRendering)||queueMicrotask)(Pt)}function Pt(){try{for(var e,a,t,i,s,r,o,u=1;Ie.length;)if(ae.__k&&ae.__k(),Ie.length>u&&Ie.sort(wt),e=Ie.shift(),u=Ie.length,e&&8&e.__g&&(s=e.__P)&&(i=(a=e.__v).__e,r=[],o=[],(t=Ue({constructor:ea},a)).__v=a.__v+1,ae.vnode&&ae.vnode(t),qa(s,t,a,e.__n,s.namespaceURI,32&a.__u?[i]:null,r,i||Ke(a),32&a.__u,o),t.__v=a.__v,t.__.__k[t.__i]=t,Rt(r,t,o),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(fa=Ie.length)&&(Ua||queueMicrotask)(Pt)}}function xt(e,a,t,i,s,r,o,u,c,k,d){var T,m,l,v,w,g,E,S=i.__k||ka;for(Ct(a)||(a=[a]),c=dr(t,a,S,c,g=a.length),T=0;T<g;T++)(l=t.__k[T])!=null&&(m=~l.__i&&S[l.__i]||ba,l.__i=T,E=qa(e,l,m,s,r,o,u,c,k,d),v=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&Ja(m.ref,null,l,m),l.ref&&d.push(l.ref,l.__c||v,l)),w=w||v,!(4&l.__u)||l.__v&&c&&c==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&E!==void 0?c=E:v&&(c=v.nextSibling):c=Et(l,c,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return t.__e=w,c}function dr(e,a,t,i,s){var r,o,u,c,k,d,T,m,l,v=t.length,w=v,g=0,E=0,S=e.__k=Array(s);for(r=0;r<s;r++)(o=a[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=S[r]=We(null,o):Ct(o)?o=S[r]=We(Me,{children:o}):o.constructor===ea&&o.__b?o=S[r]=We(o.type,o.props,o.key,o.ref,o.__v):S[r]=o,c=r+g,o.__=e,o.__b=e.__b+1,u=null,~(k=o.__i=cr(o,t,c,w))&&(w--,(u=t[k])&&(u.__u|=2)),u&&u.__v?(o.__u|=16,k==c-1?g--:k==c+1?g++:k!=c&&(k>c?g--:g++,E=1)):(~k||(s>v?g--:s<v&&g++),typeof o.type!="function"&&(o.__u|=4))):S[r]=null;if(E){for(d=[],T=[],r=0;r<s;r++)if((o=S[r])&&16&o.__u){for(g=0,m=d.length;g<m;)d[l=g+m>>1]<o.__i?g=l+1:m=l;d[g]=o.__i,T[r]=g+1}for(g=d.length;r--;)T[r]&&(T[r]==g?g--:S[r].__u|=4)}if(w)for(r=0;r<v;r++)!(u=t[r])||2&u.__u||(u.__e==i&&(i=Ke(u)),Za(u,u));return i}function Et(e,a,t,i){var s,r,o,u,c;if(typeof e.type=="function"){if(e.props.__P)return a;if(s=e.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=e,a=Et(o,a,t,!1));return a}for(a&&!a.parentNode&&(a=Ke(e))&&!a.parentNode&&(a=null),u=e.__e,c=a;c&&c.nodeType==8;)c=c.nextSibling;for(u!=c&&(!i&&t.moveBefore&&u.parentNode?t.moveBefore(u,a):t.insertBefore(u,a||null)),a=u;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function cr(e,a,t,i){var s,{key:r,type:o}=e,u=a[t],c=u&&!(2&u.__u);if(u===null&&r==null||c&&r==u.key&&o==u.type)return t;if(i>(c?1:0)){for(s=t-1;s>=0;s--)if((u=a[s])&&!(2&u.__u)&&r==u.key&&o==u.type)return s;for(s=t+1;s<a.length;s++)if((u=a[s])&&!(2&u.__u)&&r==u.key&&o==u.type)return s}return-1}function $t(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function ma(e,a,t,i,s){var r,o;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||$t(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||$t(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(o=Ka[a]||(Ka[a]=mr(a)),(e.__a||(e.__a={}))[a]=za,r=a!=(a=a.replace(Tt,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,o,r):e.removeEventListener(a,o,r));else{if(s=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(u){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function mr(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[pa]==null)a[pa]=za++;else if(a[pa]<this.__a[e])return;return t(ae.event?ae.event(a):a)}}}function qa(e,a,t,i,s,r,o,u,c,k){var d,T,m,l,v,w,g,E,S,M,y,x,F,L,h,C,B,U,R=a.type;if(a.constructor!==ea)return null;128&t.__u&&(c=32&t.__u,d=t.__c.__z)&&(a.__u|=c,T=r=[],d.nodeType==8?u=ha(d,r):r.push(d),u=r[0]||u),(d=ae.__b)&&d(a);e:if(typeof R=="function"){m=o.length;try{if(E=a.props,S=(d=R.prototype)&&d.render,M=(d=R.contextType)&&i[d.__c],y=d?M?M.props.value:d.__:i,(l=t.__c)?(a.__c=l,2&l.__g&&(l.__g|=1)):(S?a.__c=l=new R(E,y):(a.__c=l=new ga(E,y),l.constructor=R,l.render=gr),M&&M.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),S&&(l.__s||(l.__s=l.state),R.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=Ue({},l.__s)),Ue(l.__s,R.getDerivedStateFromProps(E,l.__s)))),v=l.props,w=l.state,l.__v=a,t.__c){if(E!==v&&S&&!R.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(E,y),a.__v==t.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(E,l.__s,y)===!1){a.__v!=t.__v&&(l.props=E,l.state=l.__s,l.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(A){A&&(A.__=a)}),ka.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&o.push(l),u=Ke(t);break e}l.componentWillUpdate&&l.componentWillUpdate(E,l.__s,y),S&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(v,w,g)})}else S&&!R.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),S&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=y,l.props=E,l.__P=e,l.__g&=-5,x=ae.__r,F=S?1:25;do l.__g&=-9,x&&x(a),d=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--F);S&&(ka.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=Ue({},i,l.getChildContext())),S&&t.__c&&l.getSnapshotBeforeUpdate&&(g=l.getSnapshotBeforeUpdate(v,w)),L=d&&d.type===Me&&d.key==null?d.props.children:d,E.__P&&(d=u,s=(e=E.__P).namespaceURI,c=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(A){A&&Za(A,A)}),t.__k=null),u=t.__k&&Ke(t,0)),u=xt(e,L,a,t,i,s,r,o,u,c,k),E.__P&&(a.__e=null,u=d),a.__u&=-161,T&&T.some(Ge),l.__h.length&&o.push(l),1&l.__g&&(l.__g&=-4)}catch(A){if(o.length=m,a.__v=null,c||r)if(A&&A.then){if(a.__u|=128|c,r){for(~(B=r.indexOf(u||void 0))||(B=r.length);(U=r[B-1])&&U.nodeType==8;)B--;for(;B<r.length;B++)if(U=r[B])if(r[B]=null,h){if(U==C)break}else{if(U.nodeType!=8)break;U.data.startsWith("$s")&&(C=ha(h=U))}}if(!h){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;h=u}(d=ha(h=a.__c.__z||(a.__c.__z=h)))?(a.__e=h,u=d):a.__e=u,u=u&&u.nextSibling}else r&&r.some(Ge);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(J){J&&(J.__=a)}),A&&A.then||Mt(a),(d=t.__c)&&d.__v!=a&&((a.__c=d).__v=a),ae.__e(A,a,t)}}else u=a.__e=pr(t.__e,a,t,i,s,r,o,c,k,e);return(d=ae.diffed)&&d(a),u}function ha(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function Mt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Mt))}function Rt(e,a,t){for(var i=0;i<t.length;)Ja(t[i++],t[i++],t[i++]);ae.__c&&ae.__c(a,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(r){r.call(s)})}catch(r){ae.__e(r,s.__v)}})}function pr(e,a,t,i,s,r,o,u,c,k){var d,T,m,l,v,w,g,E,S=t.props||ba,{props:M,type:y}=a;if(y=="svg"?s="http://www.w3.org/2000/svg":y=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(d=0;d<r.length;d++)if((v=r[d])&&(y?v.localName==y:v.nodeType==3)){e=v,r[d]=null;break}}if(!e){if(E=k.ownerDocument||document,!y)return E.createTextNode(M);e=E.createElementNS(s,y,M.is?M:k),u&&(ae.__m&&ae.__m(a,r),u=!1),r=null}if(y){if(k=y=="template"&&e.content||e,r=y=="textarea"&&M.defaultValue!=null?null:r&&Wa.call(k.childNodes),!u&&r)for(S={},d=0;d<e.attributes.length;d++)S[(v=e.attributes[d]).name]=v.value;for(d in S)v=S[d],d=="dangerouslySetInnerHTML"?m=v:d=="children"||(d in M)||d=="value"&&("defaultValue"in M)||d=="checked"&&("defaultChecked"in M)||ma(e,d,null,v,s);for(d in M)v=M[d],d=="children"?l=v:d=="dangerouslySetInnerHTML"?T=v:d=="value"?w=v:d=="checked"?g=v:u&&typeof v!="function"||S[d]===v||ma(e,d,v,S[d],s);T?(u||m&&(T.__html==m.__html||T.__html==e.innerHTML)||(e.innerHTML=T.__html),a.__k=[]):(m&&(e.textContent=""),(y=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&ur.test(y))&&(s="http://www.w3.org/1999/xhtml"),xt(k,l,a,t,i,s,r,o,r?r[0]:t.__k&&Ke(t,0),u,c),r&&r.some(Ge)),u&&y!="textarea"||(d="value",y=="progress"&&w==null?e.removeAttribute(d):w==null||w===e[d]&&(y!="progress"||w)||ma(e,d,w,S[d],s),d="checked",g!=null&&g!=e[d]&&ma(e,d,g,S[d],s))}else S===M||u&&e.data==M||(e.data=M);return e}function Ja(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(s){ae.__e(s,t)}}function Za(e,a,t){var i,s,r,o;if(ae.unmount&&ae.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||Ja(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(u){ae.__e(u,a)}i.__P=i.__n=null}if(i=e.__k)for(o=0;o<i.length;o++)i[o]&&Za(i[o],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(s=ha(i,r=[]))&&(i==e.__e&&r.some(Ge),Ge(s),Ge(i)),Ge(e.__e)),e.__e=e.__c=e.__=null}function gr(e,a,t){return this.constructor(e,t)}function Lt(e,a){var t,i,s,r;ae.__&&ae.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=We(Me,{children:[e]}),s=[],r=[],qa(a,a.__k,i||ba,ba,a.namespaceURI,i?null:a.firstChild?Wa.call(a.childNodes):null,s,i?i.__e:a.firstChild,t,r),Rt(s,a.__k,r),a.__k.props.children=null}function Bt(e){function a(t){var i,s;return this.getChildContext||(i=new Set,(s={})[a.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(o){o.__g|=4,Va(o)})},this.sub=function(r){i.add(r);var o=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),o&&o.call(r)}}),t.children}return a.__c="__cC"+St++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function hr(e){return e.children}function Dt(e,a){return We(hr,{__P:a,children:e})}ae={__e:function(e,a,t,i){for(var s,r,o;a=a.__;)if((s=a.__c)&&(a=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(u){e=u}}throw fa=0,e}},_t=0,lr=function(e){return e!=null&&e.constructor===ea},ga.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=Ue({},this.state)),typeof e=="function"&&(e=e(Ue({},t),this.props)),e&&(Ue(t,e),this.__v&&(a&&this.__k.push(a),Va(this)))},ga.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Va(this))},ga.prototype.render=Me,Ie=[],fa=0,wt=function(e,a){return e.__v.__b-a.__v.__b},pa=Symbol(),Tt=/(PointerCapture)$|Capture$/i,za=0,Ka={},St=0;var Gt,Te,At,Ya=Object.is,ta=0,Ut=[],va=[],be=ae,{__r:It,diffed:Nt,__c:Ot,unmount:jt}=be;function ya(e){var a=Gt++;be.__h&&be.__h(Te,a,ta||e),ta=0;var t=Te.__H||(Te.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function f(e){return ta=1,fr(zt,e)}function fr(e,a,t){var i,s=ya(2);return s.t=e,s.__c||(s.__=[t?t(a):zt(void 0,a),function(r){var o=(s.__N||s.__)[0],u=s.t(o,r);Ya(o,u)||(s.__N=[u,s.__[1]],s.__c.setState({}))}],s.__c=Te,Te.__f||(Te.__f=!0,Te.shouldComponentUpdate=(i=Te.shouldComponentUpdate,function(r,o,u){var c=this.__H;if(!c)return!0;var k=!1,d=this.props!=r;if(c.__.some(function(m){m.__N&&(k=!0,Ya(m.__[0],m.__N[0])||(d=!0))}),i){var T=i.call(this,r,o,u);return k?T||d:T}return!k||d}))),s.__}function O(e,a){var t=ya(3);!be.__s&&Vt(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,Te.__H.__h.push(t))}function H(e){return ta=5,$a(function(){return{current:e}},[])}function $a(e,a){var t=ya(7);return Vt(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function na(e,a){return ta=8,$a(function(){return e},a)}function $e(e){var a=Te.context[e.__c],t=ya(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub(Te)),a.props.value):e.__}function Kt(e){for(var a,t=[],i=function(){try{aa(a)}catch(s){e?be.__e(s,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw s},t.push(a))}};a=va.shift();)i();va=t}function br(){var e;do for(Kt(1);e=Ut.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(aa),a.__h.some(Xa),a.__h=[]}catch(t){a.__h=[],be.__e(t,e.__v)}}while(va.length)}be.__k=Kt,be.__r=function(e){It&&It(e);var a=e.__c,t=a.__H;t&&(Te==a?a.__h=[]:(t.__h.some(aa),t.__h.some(Xa)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),Te=a,Gt=0},be.diffed=function(e){Nt&&Nt(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&Ht(Ut.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Te=null},be.__c=function(e,a){a.some(function(t){try{t.__h.some(aa),t.__h=t.__h.filter(function(i){return!i.__||Xa(i)})}catch(i){t.__h=[function(){throw i}]}}),Ot&&Ot(e,a)},be.unmount=function(e){jt&&jt(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,Ht(va.push(s))}else aa(s)}catch(r){a=r}}),i.__H=void 0,a&&be.__e(a,i.__v))};var Ft=typeof requestAnimationFrame=="function";function kr(e){var a=function(){clearTimeout(t),Ft&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=Ft&&requestAnimationFrame(a)}function Ht(e){e!=1&&At==be.requestAnimationFrame||((At=be.requestAnimationFrame)||kr)(br)}function aa(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function Xa(e){e.__c=e.__()}function Vt(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!Ya(t,e[i])})}function zt(e,a){return typeof a=="function"?a(e):a}var qt=function(e,a,t,i){var s;a[0]=0;for(var r=1;r<a.length;r++){var o=a[r++],u=a[r]?(a[0]|=o?1:2,t[a[r++]]):a[++r];o===3?i[0]=u:o===4?i[1]=Object.assign(i[1]||{},u):o===5?(i[1]=i[1]||{})[a[++r]]=u:o===6?i[1][a[++r]]+=u+"":o?(s=e.apply(u,qt(e,u,t,["",null])),i.push(s),u[0]?a[0]|=2:(a[r-2]=0,a[r]=s)):i.push(u)}return i},Wt=new Map;function W(e){var a=Wt.get(this);return a||(a=new Map,Wt.set(this,a)),(a=qt(this,a.get(e)||(a.set(e,a=function(t){for(var i,s,r=1,o="",u="",c=[0],k=function(m){r===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,m,o):r===3&&(m||o)?(c.push(3,m,o),r=2):r===2&&o==="..."&&m?c.push(4,m,0):r===2&&o&&!m?c.push(5,0,!0,o):r>=5&&((o||!m&&r===5)&&(c.push(r,0,o,s),r=6),m&&(c.push(r,m,0,s),r=6)),o=""},d=0;d<t.length;d++){d&&(r===1&&k(),k(d));for(var T=0;T<t[d].length;T++)i=t[d][T],r===1?i==="<"?(k(),c=[c],r=3):o+=i:r===4?o==="--"&&i===">"?(r=1,o=""):o=i+o[0]:u?i===u?u="":o+=i:i==='"'||i==="'"?u=i:i===">"?(k(),r=1):r&&(i==="="?(r=5,s=o,o=""):i==="/"&&(r<5||t[d][T+1]===">")?(k(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(k(),r=2):o+=i),r===3&&o==="!--"&&(r=4,c=c[0])}return k(),c}(e)),a),arguments,[])).length>1?a:a[0]}var ge=Bt({toast:()=>{},askConfirm:async()=>!1});var ra={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance","Tampilan aplikasi":"App appearance",Setelan:"Settings",rekaman:"for recording","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Pembaruan aplikasi":"App updates","Ada pembaruan":"Update available","Ubah kata sandi":"Change password",Keluar:"Log out","Tema gelap aktif. Ganti ke tema terang.":"Dark theme is on. Switch to light theme.","Tema terang aktif. Ganti ke tema gelap.":"Light theme is on. Switch to dark theme.","Ganti ke tema terang":"Switch to light theme","Ganti ke tema gelap":"Switch to dark theme",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Nama, label lokasi, dan latar aplikasi":"App name, location label, and background","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Mengunduh {version}…":"Downloading {version}…","Memeriksa unduhan…":"Checking the download…","Memulai ulang…":"Restarting…","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini hanya tersedia dari jaringan lokal.":"This feature is only available from the local network.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var Jt="sawang-lang";function vr(){try{return localStorage.getItem(Jt)==="en"?"en":"id"}catch(e){return"id"}}var ia=vr();function Zt(){if(typeof document<"u")document.documentElement.lang=ia}Zt();var oa=()=>ia,Yt=()=>ia==="en"?"en-GB":"id-ID";function Xt(e){ia=e,Zt();try{localStorage.setItem(Jt,e)}catch(a){}}var Qt=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),Qa=null;function yr(e){if(!Qa)Qa=Object.keys(ra).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((s,r)=>{if(r%2===0)return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(s),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:ra[a]}});for(let a of Qa){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((s,r)=>{i[s]=t[r+1]}),Qt(a.en,i)}return null}function n(e,a){let t=e;if(ia==="en"&&e)t=(Object.prototype.hasOwnProperty.call(ra,e)?ra[e]:null)||(a?null:yr(e))||e;return a?Qt(t,a):t}var b=(e)=>e;var j=W.bind(q),_a="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ce(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function Re(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function rn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function on(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function sa(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function wa(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{on(t.call(a))}catch(r){}return}let s=a.tagName==="VIDEO"?a:a.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(r){}}function Ta(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{on(a.call(e))}catch(t){}}var en={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:j`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:j`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,update:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},an={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function V({name:e}){if(en[e])return en[e];if(an[e])return an[e];return null}function Sa({onToggle:e}){let a=oa()==="en";return j`<button
    type="button"
    class="lang-toggle"
    lang=${a?"id":"en"}
    aria-label=${a?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${a?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${a?"":"on"}>ID</span><span class=${a?"on":""}>EN</span>
  </button>`}function Ca(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ve=[],tn=!1,$r='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function sn(e){if(!e)return[];return Array.from(e.querySelectorAll($r)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function _r(){if(tn)return;tn=!0,document.addEventListener("keydown",(e)=>{if(!Ve.length)return;let a=Ve[Ve.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=sn(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],s=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(r===s||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function Le({onClose:e,className:a,labelledBy:t,children:i}){let s=H(e);s.current=e;let r=H(null);return O(()=>{_r();let o=document.activeElement,u={onClose:()=>s.current&&s.current(),card:r.current};Ve.push(u),document.body.classList.add("modal-open");let c=r.current;if(c&&(!document.activeElement||!c.contains(document.activeElement))){let k=sn(c)[0];if(k)k.focus();else c.focus()}return()=>{let k=Ve.indexOf(u);if(k>=0)Ve.splice(k,1);if(!Ve.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),j`<div
    class="modal-backdrop"
    onMouseDown=${(o)=>{if(o.target===o.currentTarget)e()}}
  >
    <div
      ref=${r}
      class=${"modal-card "+(a||"")}
      role="dialog"
      aria-modal="true"
      aria-labelledby=${t}
      tabIndex=${-1}
    >
      ${i}
    </div>
  </div>`}function Pa({value:e,options:a,onChange:t,invalid:i,ariaLabel:s}){let[r,o]=f(!1),u=H(null),c=H(null),k=H(null),d=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return O(()=>{if(!r)return;let m=u.current,l=(g)=>{if(m&&!m.contains(g.target))o(!1)},v=(g)=>{if(g.key==="Escape"){if(o(!1),g.stopPropagation(),k.current)k.current.focus()}};document.addEventListener(_a,l),document.addEventListener("keydown",v,!0);let w=c.current;if(w){let g=w.querySelector(".select-opt.active")||w.querySelector(".select-opt");if(g)g.focus()}return()=>{document.removeEventListener(_a,l),document.removeEventListener("keydown",v,!0)}},[r]),j`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let l=c.current;if(!l)return;let v=Array.from(l.querySelectorAll(".select-opt"));if(!v.length)return;let w=v.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),v[(w+1)%v.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),v[(w-1+v.length)%v.length].focus();else if(m.key==="Home")m.preventDefault(),v[0].focus();else if(m.key==="End")m.preventDefault(),v[v.length-1].focus();else if(m.key==="Tab")o(!1)}}>
    <button
      ref=${k}
      type="button"
      class=${"select-btn"+(i?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(r)}
      aria-label=${s||d.label}
      onClick=${()=>o(!r)}
    >
      <span class="select-label">${d.label}</span>
      <span class="select-caret" aria-hidden="true"><${V} name="chevron" /></span>
    </button>
    ${r&&j`<ul class="select-menu" role="listbox" ref=${c}>
      ${a.map((m)=>j`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(t(m.value),o(!1),k.current)k.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var nn=[b("Januari"),b("Februari"),b("Maret"),b("April"),b("Mei"),b("Juni"),b("Juli"),b("Agustus"),b("September"),b("Oktober"),b("November"),b("Desember")],wr=[b("Min"),b("Sen"),b("Sel"),b("Rab"),b("Kam"),b("Jum"),b("Sab")];function xa({value:e,onChange:a,ariaLabel:t}){let[i,s]=f(!1),[r,o]=f(new Date),[u,c]=f({left:8,top:8}),k=H(null),d=H(null),T=H(null),m=(x)=>{let[F,L,h]=x.split("-");return`${h}/${L}/${F}`},l=()=>{if(i){s(!1);return}if(e){let[B,U]=e.split("-").map(Number);o(new Date(B,U-1,1))}else o(new Date);let x=T.current.getBoundingClientRect(),F=268,L=Math.min(Math.max(8,x.left),window.innerWidth-F-8),h=320,C=x.bottom+6+h>window.innerHeight-8?Math.max(8,x.top-h-6):x.bottom+6;c({left:L,top:C}),s(!0)},v=(x)=>{if(s(!1),a)a(x)};O(()=>{if(!i)return;let x=(L)=>{let h=k.current,C=d.current;if(h&&h.contains(L.target))return;if(C&&C.contains(L.target))return;s(!1)},F=(L)=>{if(L.key==="Escape")s(!1),L.stopPropagation()};return document.addEventListener(_a,x),document.addEventListener("keydown",F,!0),()=>{document.removeEventListener(_a,x),document.removeEventListener("keydown",F,!0)}},[i]);let w=r.getFullYear(),g=r.getMonth(),E=new Date(w,g,1).getDay(),S=new Date(w,g+1,0).getDate(),M=Ce(),y=[];for(let x=0;x<E;x++)y.push(j`<span key=${"e"+x}></span>`);for(let x=1;x<=S;x++){let F=`${w}-${String(g+1).padStart(2,"0")}-${String(x).padStart(2,"0")}`;y.push(j`<button
      key=${F}
      type="button"
      class=${"date-day"+(F===M?" today":"")+(F===e?" selected":"")}
      aria-label=${`${x} ${n(nn[g])} ${w}`}
      aria-current=${F===e?"date":null}
      onClick=${()=>v(F)}
    >
      ${String(x)}
    </button>`)}return j`<div class="date-field" ref=${k}>
    <button
      type="button"
      class="date-btn"
      ref=${T}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(i)}
      onClick=${l}
    >
      <span class="date-label">${e?m(e):n("Pilih tanggal")}</span>
      <${V} name="calendar" />
    </button>
    ${i&&Dt(j`<div
        ref=${d}
        class="date-pop"
        role="dialog"
        aria-label=${n("Pilih tanggal")}
        style=${`left:${u.left}px;top:${u.top}px`}
      >
        <div class="date-head">
          <button
            type="button"
            class="date-nav"
            aria-label=${n("Bulan sebelumnya")}
            onClick=${()=>o(new Date(w,g-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(nn[g])} ${w}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>o(new Date(w,g+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${wr.map((x)=>j`<span key=${x} class="date-dow">${n(x)}</span>`)}
          ${y}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>v(Ce())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function ln({title:e,body:a,okText:t,onClose:i}){return j`<${Le} onClose=${()=>i(!1)} labelledBy="confirmTitle">
    <div class="dialog-head">
      <h2 id="confirmTitle">${e}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${()=>i(!1)}>
        ×
      </button>
    </div>
    <p class="confirm-body">${a}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${()=>i(!1)}>
        ${n("Batal")}
      </button>
      <button type="button" class="btn danger" onClick=${()=>i(!0)}>
        ${t||n("Hapus")}
      </button>
    </div>
  <//>`}var Ma={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},qe="#EFF1EE",et=2097152,at=24,tt=40;function Pe(e){let a=e||{};return{name:(a.name||Ma.name).trim()||Ma.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function Tr(e){let a=Pe(e);return a.label?`${a.name} · ${a.label}`:a.name}function nt(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function un(e){let a=Pe(e),t=[`--brand-bg-color:${a.backgroundColor||qe}`],i=nt(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function Ea(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function dn(e){let a=Pe(e),t=Tr(a);document.title=t,Ea("name","apple-mobile-web-app-title",a.name),Ea("property","og:site_name",a.name),Ea("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),Ea("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function Sr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(b("Gambar tidak bisa dibaca."))),i.src=e})}function Cr(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function cn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(b("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(b("Gambar kosong."));let s=URL.createObjectURL(e);try{let r=await Sr(s),o=r.naturalWidth||r.width,u=r.naturalHeight||r.height;if(!o||!u)throw Error(b("Gambar tidak bisa dibaca."));let c=document.createElement("canvas"),k=c.getContext("2d");if(!k){if(e.size<=et)return e;throw Error(b("Gambar terlalu besar. Pilih gambar lain."))}let d=Math.min(1,1920/Math.max(o,u));c.width=Math.max(1,Math.round(o*d)),c.height=Math.max(1,Math.round(u*d));let T=/^#[0-9A-Fa-f]{6}$/.test(a)?a:qe;k.fillStyle=T,k.fillRect(0,0,c.width,c.height),k.drawImage(r,0,0,c.width,c.height);for(let m of[0.86,0.74,0.62]){let l=await Cr(c,m);if(l&&l.size>0&&l.size<=et)return l}if(e.size<=et)return e;throw Error(b("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(s)}}var mn=W.bind(q);function pn({mode:e,onAuth:a,branding:t,onToggleLang:i}){let s=Pe(t),[r,o]=f(""),[u,c]=f(""),[k,d]=f(!1),[T,m]=f(""),[l,v]=f(!1),w=H(null);O(()=>{if(o(""),c(""),d(!1),m(""),w.current)w.current.focus()},[e]);let g=async(S)=>{if(S.preventDefault(),m(""),e==="setup"){if(r.length<6){m(b("Kata sandi minimal 6 karakter."));return}if(r!==u){m(b("Kata sandi tidak sama."));return}}else if(!r){m(b("Kata sandi belum diisi."));return}v(!0);try{let M=await a(e,r);if(M)m(M||b("Gagal masuk."))}finally{v(!1)}},E=e==="setup";return mn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${g}>
      <div class="brand" title=${s.label?`${s.name} · ${s.label}`:s.name}>
        <${V} name="brand" />
        <span class="brand-text">
          <h1>${s.name}</h1>
          ${s.label&&mn`<span class="brand-label">${s.label}</span>`}
        </span>
        <${Sa} onToggle=${i} />
      </div>
      <h2 id="authTitle">${E?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${E?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${w}
            id="authPass"
            name="password"
            type=${k?"text":"password"}
            autocomplete=${E?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(S)=>o(S.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${k?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            aria-pressed=${String(k)}
            title=${k?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            onClick=${()=>d(!k)}
          >
            <${Ca} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!E}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${u}
          onInput=${(S)=>c(S.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${l}>
        ${E?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(T)}</p>
    </form>
  </div>`}var la=W.bind(q);function gn({empty:e,auth:a,theme:t,routeType:i,brandName:s,brandLabel:r,onToggleTheme:o,onToggleLang:u,onHome:c,onScan:k,onAdd:d,onRecordings:T,onRecordingSettings:m,onBranding:l,onUpdate:v,updateBadge:w,onPassword:g,onLogout:E}){let S=t==="dark",[M,y]=f(!1);O(()=>{if(document.body.classList.toggle("nav-open",M),!M)return;let R=(A)=>{if(A.key==="Escape")y(!1)};return document.addEventListener("keydown",R),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",R)}},[M]),O(()=>{if(typeof window>"u"||typeof document>"u")return;let R=!1,A=0,J=0,X=(he)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let ne=he.touches[0];if(!ne)return;if(!M&&ne.clientX>24)return;R=!0,A=ne.clientX,J=ne.clientY},ce=(he)=>{if(!R)return;R=!1;let ne=he.changedTouches[0];if(!ne)return;let ke=ne.clientX-A,Z=ne.clientY-J;if(Math.abs(Z)>50||Math.abs(ke)<Math.abs(Z)*1.5)return;if(!M&&ke>=60)y(!0);else if(M&&ke<=-60)y(!1)},te=()=>{R=!1};return document.addEventListener("touchstart",X,{passive:!0}),document.addEventListener("touchend",ce,{passive:!0}),document.addEventListener("touchcancel",te,{passive:!0}),()=>{document.removeEventListener("touchstart",X),document.removeEventListener("touchend",ce),document.removeEventListener("touchcancel",te)}},[M]);let x=(R)=>()=>{y(!1),R()},F=i==="live"||i==="cam",L=i==="rec",h=i==="rec-settings",C=i==="branding",B=i==="update",U=r?`${s} · ${r}`:s;return la`<${Me}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label=${n("Buka menu")}
        title=${n("Buka menu")}
        aria-expanded=${String(M)}
        onClick=${()=>y(!0)}
      >
        <${V} name="menu" />
      </button>
      <div class="brand" title=${U}>
        <${V} name="brand" />
        <span class="brand-text">
          <h1>${s}</h1>
          ${r&&la`<span class="brand-label">${r}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!M} onClick=${()=>y(!1)}></div>
    <aside class=${"sidebar"+(M?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${U}>
          <${V} name="brand" />
          <span class="brand-text">
            <h1>${s}</h1>
            ${r&&la`<span class="brand-label">${r}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label=${n("Tutup menu")}
          title=${n("Tutup menu")}
          onClick=${()=>y(!1)}
        >
          <${V} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(F?" active":"")}
          aria-current=${F?"page":"false"}
          title="Live"
          onClick=${x(c)}
        >
          <${V} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(L?" active":"")}
          aria-current=${L?"page":"false"}
          title=${n("Rekaman")}
          onClick=${x(T)}
        >
          <${V} name="recordings" />
          <span class="side-label">${n("Rekaman")}</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-secondary" aria-label=${n("Kelola kamera")}>
        <button
          id="scanBtn"
          type="button"
          class=${"btn side-link"+(e?" primary":"")}
          aria-label=${n("Pindai jaringan")}
          title=${n("Pindai jaringan")}
          onClick=${x(k)}
        >
          <${V} name="scan" />
          <span class="side-label">${n("Pindai")}</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label=${n("Tambah kamera")}
          title=${n("Tambah kamera")}
          onClick=${x(d)}
        >
          <${V} name="add" />
          <span class="side-label">${n("Tambah")}</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label=${n("Aplikasi")}>
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(C?" active":"")}
          aria-current=${C?"page":"false"}
          aria-label=${n("Tampilan aplikasi")}
          title=${n("Tampilan aplikasi")}
          onClick=${x(l)}
        >
          <${V} name="appearance" />
          <span class="side-label">${n("Tampilan")}</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(h?" active":"")}
          aria-current=${h?"page":"false"}
          aria-label=${n("Setelan rekaman")}
          title=${n("Setelan rekaman")}
          onClick=${x(m)}
        >
          <${V} name="settings" />
          <span class="side-label">${n("Setelan")}<span class="side-label-extra">${" "+n("rekaman")}</span></span>
        </button>
        ${v&&la`<button
          id="updateBtn"
          type="button"
          class=${"btn side-link"+(B?" active":"")}
          aria-current=${B?"page":"false"}
          aria-label=${n("Pembaruan aplikasi")}
          title=${n("Pembaruan aplikasi")}
          onClick=${x(v)}
        >
          <${V} name="update" />
          <span class="side-label">${n("Pembaruan")}</span>
          ${w&&la`<span class="upd-dot" aria-label=${n("Ada pembaruan")}></span>`}
        </button>`}
      </nav>
      <div class="side-foot">
        <button
          id="passBtn"
          type="button"
          class="logout-btn"
          aria-label=${n("Ubah kata sandi")}
          title=${n("Ubah kata sandi")}
          hidden=${!a.canChangePassword}
          onClick=${x(g)}
        >
          <${V} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label=${n("Keluar")}
          title=${n("Keluar")}
          hidden=${!a.protected}
          onClick=${x(E)}
        >
          <${V} name="logout" />
        </button>
        <${Sa} onToggle=${u} />
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(S)}
          aria-label=${S?n("Tema gelap aktif. Ganti ke tema terang."):n("Tema terang aktif. Ganti ke tema gelap.")}
          title=${S?n("Ganti ke tema terang"):n("Ganti ke tema gelap")}
          onClick=${o}
        >
          <${V} name="sun" />
          <${V} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Pr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,xr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",ua=new URLSearchParams(location.search).get("mode")||(Pr||!xr?"hls":"mse");function hn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Er(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return b("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return b("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function fn(e,a,t){let i=!1,s=!1,r=null,o=null,u=()=>{},c=setTimeout(()=>{if(!s)m(b("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},ua==="hls"?15000:12000),k=(l,v,w)=>{if(t)t(l,v,w)};k("",b("Menghubungkan"),b("Menghubungkan…"));let d=()=>{if(s||i)return;s=!0,clearTimeout(c),k("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)d()},e.onloadedmetadata=()=>{if(e.videoWidth>0)d()};let T=()=>{if(i)return;i=!0,clearTimeout(c);try{if(o)o.close()}catch(l){}try{if(r)r.close()}catch(l){}u()},m=(l)=>{if(i)return;i=!0,clearTimeout(c),k("error",b("Gagal"),Er(l||b("Gagal memuat video.")));try{if(o)o.close()}catch(v){}try{if(r)r.close()}catch(v){}u()};if(ua==="mse"){let l=a();o=new WebSocket(hn(l)),o.binaryType="arraybuffer";let v="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,w=new v;e.src=URL.createObjectURL(w);let g=null,E=!1,S=0,M=[],y=()=>{if(!g||g.updating||!M.length||i)return;let L=M.shift();S-=L.byteLength;try{g.appendBuffer(L)}catch(h){if(h.name==="QuotaExceededError")if(M.unshift(L),S+=L.byteLength,e.buffered.length)try{g.remove(0,Math.max(0,e.currentTime-10))}catch(B){}else m(b("Video tersendat."));else m(h.message||b("Gagal memutar video."))}},x=()=>{if(!g||g.updating||i)return;let L=e.buffered;if(!L.length)return;let h=e.currentTime-15;if(h>L.start(0)+5)try{g.remove(L.start(0),h)}catch(C){}},F=()=>{if(E||o.readyState!==1||w.readyState!=="open")return;E=!0;let L=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((h)=>v.isTypeSupported(`video/mp4; codecs="${h}"`));o.send(JSON.stringify({type:"mse",value:L.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},w.addEventListener("sourceopen",F,{once:!0}),o.onopen=F,o.onmessage=(L)=>{if(i)return;if(typeof L.data==="string"){let h;try{h=JSON.parse(L.data)}catch(C){return}if(h.type==="error")m(h.value||b("Gagal memuat video."));else if(h.type==="mse")try{g=w.addSourceBuffer(h.value),g.mode="segments",g.addEventListener("updateend",()=>{if(i)return;let C=e.buffered;if(C.length){let B=C.end(C.length-1);if(Math.abs(e.currentTime-B)>1.5)e.currentTime=Math.max(0,B-0.2)}x(),y()}),e.play().catch(()=>{}),y()}catch(C){m(C.message||b("Browser tidak mendukung pemutaran video ini."))}}else{let h=new Uint8Array(L.data);if(M.push(h),S+=h.byteLength,M.length>240||S>8388608)M.splice(0,Math.floor(M.length/2)),S=M.reduce((C,B)=>C+B.byteLength,0);y()}}}else if(ua==="hls")e.onerror=()=>m(b("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=a();o=new WebSocket(hn(l)),o.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let v=typeof r.addTransceiver==="function";if(v){let w=new MediaStream,g=r.addTransceiver("video",{direction:"recvonly"});w.addTrack(g.receiver.track);let E=r.addTransceiver("audio",{direction:"recvonly"});w.addTrack(E.receiver.track),e.srcObject=w}else r.onaddstream=(w)=>{e.srcObject=w.stream};o.onopen=async()=>{try{r.onicecandidate=(g)=>{if(g.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:g.candidate.candidate}))};let w=v?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(w),o.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(w){m(b("Gagal menghubungkan."))}},o.onmessage=async(w)=>{try{let g=JSON.parse(w.data);if(g.type==="webrtc/candidate")await r.addIceCandidate({candidate:g.value,sdpMid:"0"});else if(g.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:g.value});else if(g.type==="error")m(g.value||b("Gagal memuat video."))}catch(g){}}}if(o)o.onclose=()=>m(b("Koneksi terputus.")),o.onerror=()=>m(b("Gagal menghubungkan."));return T}var Mr=W.bind(q);function Ra({videoRef:e,streamKey:a,getName:t,paused:i,onState:s,retry:r,style:o,ariaLabel:u,muted:c}){let k=H(t);k.current=t;let d=H(s);d.current=s;let T=H(c!==!1);return T.current=c!==!1,O(()=>{let m=e.current;if(m)m.muted=c!==!1},[c]),O(()=>{let m=e.current;if(!m||i)return;m.muted=T.current;let l=fn(m,()=>k.current(),(v,w,g)=>{if(d.current)d.current(v,w,g)});return()=>{l()}},[a,i,r]),Mr`<video ref=${e} autoplay playsinline style=${o} aria-label=${u}></video>`}var rt=null;function it(e){rt=e}async function ot(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function bn(e,a){let t=await ot(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(rt)rt()}return t}async function re(e,a){let t=await bn(e,a),i={};try{i=await t.json()}catch(s){}if(!t.ok){let s=t.status===502||t.status===503||t.status===504?b("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||s);throw r.status=t.status,r}return i}var st=()=>ot("/api/auth/status").then((e)=>e.json()),kn=(e)=>re("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),vn=(e)=>re("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),yn=()=>ot("/api/auth/logout",{method:"POST"}).catch(()=>{}),$n=(e,a,t=!1)=>re("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),_n=()=>re("/api/streams"),wn=()=>re("/api/meta"),Tn=()=>re("/api/scan"),Sn=(e)=>re("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),lt=(e)=>bn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),Cn=(e)=>re("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Pn=(e,a,t,i)=>re("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),xn=(e)=>re("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var En=()=>re("/api/branding",{cache:"no-store"}),Mn=(e)=>re("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Rn=()=>re("/api/branding",{method:"DELETE"}),Ln=()=>re("/api/branding/background",{method:"DELETE"}),Bn=(e,a="image/jpeg")=>re("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),ut=()=>re("/api/recordings/settings"),dt=(e)=>re("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Dn=()=>re("/api/recordings/status");function La(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Ba=(e,a)=>{let t=new URLSearchParams({camera:e||"",date:a||""});return re("/api/recordings?"+t.toString())},Da=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),An=(e,a,t,i=4)=>re("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),da=()=>re("/api/update/status"),In=()=>re("/api/update/check",{method:"POST"}),Nn=()=>re("/api/update/apply",{method:"POST"}),On=(e)=>re("/api/fs/dirs?path="+encodeURIComponent(e||"")),jn=(e,a)=>re("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function Aa(e,a,t){let i=await ut(),s=new Set(e.concat([a])),r=new Set(i.cameras===null?s:i.cameras);if(t)r.add(a);else r.delete(a);let o=Array.from(s).every((u)=>r.has(u))?null:Array.from(r);return dt(Object.assign({},i,{cameras:o}))}var Ia=W.bind(q),Be="PointerEvent"in window;function Na({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:s,onOpen:r,onEdit:o,onDelete:u}){let{toast:c,askConfirm:k}=$e(ge),d=H(null),T=H(null),m=H(null),l=H(e.name);l.current=e.name;let[v,w]=f({state:"",label:b("Menghubungkan"),msg:""}),[g,E]=f(0),[S,M]=f(!1),[y,x]=f({s:1,x:0,y:0}),[F,L]=f(!1),[h,C]=f(!1),[B,U]=f(null),[R,A]=f(!1),J=H(null),X=H(null),ce=H(0),te=H(0),he=(p,P,G)=>{let D=T.current;if(!D)return{s:p,x:P,y:G};let Y=(p-1)*D.clientWidth/2,ie=(p-1)*D.clientHeight/2;return{s:p,x:Math.max(-Y,Math.min(Y,P)),y:Math.max(-ie,Math.min(ie,G))}},ne=(p)=>{let P=Math.max(1,Math.min(5,Math.round(p*100)/100));if(P===1)x({s:1,x:0,y:0});else x(he(P,y.x,y.y))},ke=(p,P,G,D)=>{if(y.s===1||p&&p.closest&&p.closest(".overlay, button"))return!1;return J.current={id:P,x:G,y:D,vx:y.x,vy:y.y,s:y.s},L(!0),!0},Z=(p,P,G)=>{let D=J.current;if(!D||p!==D.id)return;let Y=D.vx+(P-D.x),ie=D.vy+(G-D.y);x(he(D.s,Y,ie))},_e=(p)=>{let P=J.current;if(!P||p!==P.id)return;J.current=null,L(!1)},Q=(p)=>{if(!ke(p.target,p.pointerId,p.clientX,p.clientY))return;p.currentTarget.setPointerCapture(p.pointerId)},oe=(p)=>Z(p.pointerId,p.clientX,p.clientY),ee=(p)=>_e(p.pointerId),K=(p)=>{let P=p.touches[0];if(P&&ke(p.target,P.identifier,P.clientX,P.clientY))p.preventDefault()},z=(p)=>{let P=J.current;if(!P)return;for(let G=0;G<p.touches.length;G++){let D=p.touches[G];if(D.identifier===P.id){p.preventDefault(),Z(D.identifier,D.clientX,D.clientY);return}}},se=(p)=>{for(let P=0;P<p.changedTouches.length;P++)_e(p.changedTouches[P].identifier)},de=(p)=>{if(p.button!==0)return;if(!ke(p.target,-1,p.clientX,p.clientY))return;p.preventDefault();let P=(D)=>Z(-1,D.clientX,D.clientY),G=()=>{window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",G),_e(-1)};window.addEventListener("mousemove",P),window.addEventListener("mouseup",G)},ve=async(p,P)=>{try{let G=await An(l.current,p,P,4);if(G&&G.ok===!1)c(n("Gagal menggerakkan kamera: {reason}",{reason:n(G.error||b("tidak ada keterangan"))}))}catch(G){let D=G&&G.status?G.message||b("tidak ada keterangan"):b("server tidak bisa dihubungi");c(n("Gagal menggerakkan kamera: {reason}",{reason:n(D)}))}},me=()=>{let p=X.current;if(!p)return;let P=Math.max(0,500-(performance.now()-ce.current));if(X.current=null,U(null),window.clearTimeout(te.current),P>0)te.current=window.setTimeout(()=>ve(p,"stop"),P);else ve(p,"stop")},xe=(p)=>{if(window.clearTimeout(te.current),X.current===p)return;if(X.current){let P=X.current;X.current=null,U(null),ve(P,"stop")}X.current=p,ce.current=performance.now(),U(p),ve(p,"start")};O(()=>{let p=()=>me();window.addEventListener("blur",p);let P=()=>A(sa()===d.current);return document.addEventListener("fullscreenchange",P),document.addEventListener("webkitfullscreenchange",P),()=>{if(window.removeEventListener("blur",p),document.removeEventListener("fullscreenchange",P),document.removeEventListener("webkitfullscreenchange",P),window.clearTimeout(te.current),X.current){let G=X.current;X.current=null,ve(G,"stop")}}},[]);let Ne=()=>{if(h)me();C(!h)},Oe=()=>{let p=m.current;if(!p||!p.videoWidth)return;let P=document.createElement("canvas");P.width=p.videoWidth,P.height=p.videoHeight;let G=P.getContext("2d");if(!G)return;G.drawImage(p,0,0),P.toBlob((D)=>{if(!D)return;let Y=document.createElement("a"),ie=URL.createObjectURL(D),fe="download"in HTMLAnchorElement.prototype;if(Y.href=ie,Y.download=`${l.current}-${Date.now()}.jpg`,!fe)Y.target="_blank";Y.click(),setTimeout(()=>URL.revokeObjectURL(ie),fe?1000:1e4)},"image/jpeg",0.9)},Ae=()=>{let p=d.current;if(!p)return;if(sa()===p)Ta();else wa(p)},je=async()=>{let p=l.current;if(await k({title:n("Hapus kamera {name}?",{name:p}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(p)},ye=(p,P,G)=>Ia`<button
    type="button"
    key=${p}
    data-dir=${p}
    class=${B===p?"active":""}
    aria-label=${P}
    onPointerDown=${(D)=>{D.preventDefault(),D.currentTarget.setPointerCapture(D.pointerId),xe(p)}}
    onPointerUp=${me}
    onPointerCancel=${me}
    onLostPointerCapture=${me}
    onTouchStart=${Be?null:(D)=>{D.preventDefault(),xe(p)}}
    onTouchEnd=${Be?null:me}
    onTouchCancel=${Be?null:me}
    onMouseDown=${Be?null:(D)=>{if(D.button!==0)return;if(D.preventDefault(),X.current===p)return;xe(p);let Y=()=>{window.removeEventListener("mouseup",Y),me()};window.addEventListener("mouseup",Y)}}
    onKeyDown=${(D)=>{if((D.key==="Enter"||D.key===" ")&&!D.repeat)D.preventDefault(),xe(p)}}
    onKeyUp=${(D)=>{if(D.key==="Enter"||D.key===" ")me()}}
    onBlur=${me}
  >
    <${V} name=${G} />
  </button>`,N="cam"+(ua==="mse"?" mse":"")+(y.s>1?" zoomed":"")+(F?" dragging":"");return Ia`<article class=${N} data-name=${e.name} ref=${d}>
    <div
      class="stage"
      ref=${T}
      onPointerDown=${Q}
      onPointerMove=${oe}
      onPointerUp=${ee}
      onPointerCancel=${ee}
      onTouchStart=${Be?null:K}
      onTouchMove=${Be?null:z}
      onTouchEnd=${Be?null:se}
      onTouchCancel=${Be?null:se}
      onMouseDown=${Be?null:de}
    >
      <${Ra}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!S}
        getName=${()=>l.current}
        paused=${s}
        retry=${g}
        style=${`transform:translate(${y.x}px, ${y.y}px) scale(${y.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(p,P,G)=>w({state:p,label:P,msg:G||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>r(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+v.state}>${n(v.label)}</span>
          <span class="rec" hidden=${!i}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(S?" on":"")}
            aria-label=${S?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(S)}
            title=${n("Suara")}
            onClick=${()=>M(!S)}
          >
            <${V} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Oe}>
            <${V} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${R?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Ae}
          >
            <${V} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(v.msg?" show":"")}>
        <span class="msg-text">${n(v.msg)}</span>
        <button type="button" class="retry" hidden=${v.state!=="error"} onClick=${()=>E(g+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>ne(y.s-0.25)}>
          <${V} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>ne(1)}
        >
          ${y.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>ne(y.s+0.25)}>
          <${V} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${V} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${a&&Ia`<button type="button" class="btn ptz-toggle" aria-expanded=${String(h)} onClick=${Ne}>
          <${V} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>
          <${V} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${je}>
          <${V} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&Ia`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!h}>
        ${t&&ye("up-left",n("Kiri atas"),"upLeft")}
        ${ye("up",n("Atas"),"up")}
        ${t&&ye("up-right",n("Kanan atas"),"upRight")}
        ${ye("left",n("Kiri"),"left")}
        ${ye("right",n("Kanan"),"right")}
        ${t&&ye("down-left",n("Kiri bawah"),"downLeft")}
        ${ye("down",n("Bawah"),"down")}
        ${t&&ye("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var ct=W.bind(q),Fn=[{value:"",label:b("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Hn(e){if(!e)return b("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return b("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Gn({mode:e,editName:a,editMeta:t,prefill:i,streams:s,onClose:r,onSaved:o,onRenamed:u}){let{toast:c}=$e(ge),k=e==="edit"?a||"":"",[d,T]=f({name:k,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,l]=f(e==="edit"&&t?t.vendor:""),[v,w]=f({}),[g,E]=f(!1),[S,M]=f(null),[y,x]=f(0),[F,L]=f(!1),[h,C]=f(""),[B,U]=f("preview-state"),[R,A]=f({state:"",label:"",msg:""}),[J,X]=f(!1),[ce,te]=f(!1),[he,ne]=f({text:"",ok:!0}),ke=H(e==="add"&&i&&i.xaddr?i.xaddr:""),Z=H(null);Z.current=S;let _e=H(null),Q=H(null),oe=H({});oe.current.name=_e.current;let ee=(N,p)=>(P)=>{if(oe.current[N]=P,p)p.current=P};O(()=>{if(_e.current){if(_e.current.focus(),k)_e.current.select()}return()=>{if(Z.current&&Z.current.name)lt(Z.current.name)}},[]);let K=(N)=>{w((p)=>{if(!(N in p))return p;let P=Object.assign({},p);return delete P[N],P})},z=(N)=>{if(N&&Z.current&&Z.current.name)lt(Z.current.name);M(null),L(!1),C(""),U("preview-state"),A({state:"",label:"",msg:""})},se=(N,p)=>{if(T((P)=>{let G=Object.assign({},P);return G[N]=p,G}),K(N),Z.current)z(!0)},de=(N)=>{if(l(N),K("vendor"),N!=="ezviz")T((p)=>Object.assign({},p,{serial:""}));if(Z.current)z(!0)},ve=(N)=>{let p={},P=d.name.trim();if(N){let Ee=Hn(P);if(Ee)p.name=Ee}let G=d.ip.trim(),D=d.url.trim(),Y=d.serial.trim();if(Y&&!/^[A-Za-z0-9_-]{4,64}$/.test(Y))p.serial=b("Nomor seri tidak valid.");if(Y&&!m)p.vendor=b("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",fe="";if(D.indexOf("rtsp://")===0||D.indexOf("rtsps://")===0)ie=D;else if(D.indexOf("/")===0)fe=D;else if(D)p.url=b("Alamat video harus diawali rtsp:// atau /.");if(!G&&!ie&&!ke.current&&!p.url)p.ip=b("Isi IP kamera atau alamat video kamera.");if(Object.keys(p).length)return{errors:p};return{errors:p,body:{name:P,ip:G,user:d.user,pass:d.pass,url:ie,path:fe,xaddr:ke.current,vendor:m,serial:Y}}},me=(N)=>{w(N);let p=Object.keys(N)[0];if(p){let P=oe.current[p];if(P&&P.focus)P.focus()}},xe=async()=>{ne({text:"",ok:!0}),w({});let N=ve(!1);if(Object.keys(N.errors).length){me(N.errors);return}let p=d.name.trim()||"preview",P=Object.assign({},N.body,{name:p});z(!0),X(!0),L(!0),C("Menguji koneksi…"),U("preview-state");try{let G=await Sn(P),D={name:G.preview,brand:G.brand||"",model:G.model||""};Z.current=D,M(D),x((ie)=>ie+1);let Y=[D.brand,D.model].filter(Boolean).join(" ");C(Y?n("Terhubung: {camera}",{camera:Y}):n("Terhubung. Menunggu video…"))}catch(G){U("preview-state error"),C(G.message||b("Gagal menghubungkan."))}finally{X(!1)}},Ne=(N,p,P)=>{if(A({state:N,label:p,msg:P||""}),N==="live"){let G=Z.current,D=G?[G.brand,G.model].filter(Boolean).join(" "):"";U("preview-state ok"),C(D?n("Terhubung: {camera}",{camera:D}):n("Langsung"))}else if(N==="error")U("preview-state error"),C(P||b("Gagal menghubungkan."))},Oe=async(N)=>{N.preventDefault(),ne({text:"",ok:!0});let p=d.name.trim();if(k){let Y=Hn(p);if(Y){me({name:Y});return}let ie=d.serial.trim(),fe={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))fe.serial=b("Nomor seri tidak valid.");if(ie&&!m)fe.vendor=b("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(fe).length){me(fe);return}let Ee=m!==(t?.vendor||"")||ie!==(t?.serial||"");if(p===k&&!Ee){r();return}te(!0);try{await Pn(k,p,m,ie);let Fe=k;r(),c(p===k?n("Kamera {name} diperbarui",{name:p}):n("Kamera {old} diubah menjadi {name}",{old:Fe,name:p})),u(Fe,p)}catch(Fe){ne({text:Fe.message||b("Gagal menyimpan."),ok:!1})}finally{te(!1)}return}w({});let P=ve(!0);if(Object.keys(P.errors).length){me(P.errors);return}te(!0);let G=Z.current?Object.assign({},P.body,{preview:Z.current.name}):P.body,D=d.record;try{let Y=await Cn(G),ie=[Y.brand,Y.model].filter(Boolean).join(" "),fe="";try{await Aa(Object.keys(s),p,D)}catch(Ee){fe=Ee.message||b("tidak ada keterangan")}if(z(!0),r(),o(p),c(ie?n("Kamera {name} ditambahkan ({camera})",{name:p,camera:ie}):n("Kamera {name} ditambahkan",{name:p})),fe)c(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(fe)}))}catch(Y){if(B.indexOf("error")>=0)C(""),U("preview-state"),L(!1),M(null);ne({text:Y.message||b("Gagal menyimpan."),ok:!1})}finally{te(!1)}},Ae=m==="ezviz",je=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Fn.find((N)=>N.value===m)||{label:m}).label}):"",ye=(N)=>ct`<span class="field-error" data-error-for=${N} hidden=${!v[N]}>${n(v[N]||"")}</span>`;return ct`<${Le} onClose=${()=>{z(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${k?"editing":""} novalidate onSubmit=${Oe}>
      <div class="dialog-head">
        <h2 id="addTitle">${k?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{z(!0),r()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>${n("Nama kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ee("name",_e)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${v.name?"invalid":null}
            value=${d.name}
            onInput=${(N)=>se("name",N.currentTarget.value)}
          />
          ${ye("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${Pa}
            value=${m}
            options=${Fn.map((N)=>({value:N.value,label:n(N.label)}))}
            invalid=${!!v.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${de}
          />
          <span class="field-hint" id="vendorHint" hidden=${!je}>${je}</span>
          ${ye("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ae}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${ee("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${v.serial?"invalid":null}
            value=${d.serial}
            onInput=${(N)=>se("serial",N.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${ye("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ee("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${v.ip?"invalid":null}
            value=${d.ip}
            onInput=${(N)=>se("ip",N.currentTarget.value)}
          />
          ${ye("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${ee("user")}
            name="user"
            autocomplete="off"
            value=${d.user}
            onInput=${(N)=>se("user",N.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${ee("pass")}
              name="pass"
              type=${g?"text":"password"}
              autocomplete="off"
              value=${d.pass}
              onInput=${(N)=>se("pass",N.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(g)}
              title=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{E(!g),window.setTimeout(()=>{if(oe.current.pass)oe.current.pass.focus()},0)}}
            >
              <${Ca} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${ee("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${v.url?"invalid":null}
            value=${d.url}
            onInput=${(N)=>se("url",N.currentTarget.value)}
          />
          ${ye("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${d.record}
            onChange=${(N)=>T((p)=>Object.assign({},p,{record:N.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!F}>
        <div id="previewMount">
          ${S&&ct`<div class="preview-cam">
            <${Ra}
              videoRef=${Q}
              streamKey=${y}
              getName=${()=>Z.current?Z.current.name:""}
              retry=${y}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${Ne}
            />
            <span class=${"state "+R.state} hidden=${!R.label}>${n(R.label)}</span>
            <div class=${"msg"+(R.msg?" show":"")}>
              <span class="msg-text">${n(R.msg)}</span>
              <button type="button" class="retry" hidden=${R.state!=="error"} onClick=${xe}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${B} role="status" aria-live="polite">${n(h)}</p>
      </div>
      <p id="addResult" class=${"result "+(he.ok?"ok":"error")} role="status" hidden=${!he.text}>
        ${n(he.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{z(!0),r()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${J} onClick=${xe}>
          ${J?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${ce}>
          ${ce?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Je=W.bind(q);function Oa({segments:e,loading:a,error:t,activeId:i,showCamera:s,onPick:r}){if(a)return Je`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return Je`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return Je`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;return Je`<ul class="rec-list">
    ${e.map((o)=>Je`<li key=${o.id} class=${i===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(i===o.id?" active":"")}
          onClick=${()=>r(o)}
        >
           ${s&&Je`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Re(o.startedAt)}–${Re(o.endedAt)}</span>
             <span class="rec-size">${rn(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>${n("Unduh")}</a>
      </li>`)}
  </ul>`}var mt=W.bind(q),ja="PointerEvent"in window;function Un(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Fa({src:e,label:a,variant:t,onBackLive:i,onClose:s,toast:r}){let o=H(null),u=H(null),c=H(null),k=H(!1),[d,T]=f(!1),[m,l]=f(!1),[v,w]=f({text:"0:00 / 0:00",seek:0}),g=H(r);g.current=r,O(()=>{let h=u.current;if(!h||!e)return;h.muted=!1,l(!1),h.src=e,k.current=!1,w({text:"0:00 / 0:00",seek:0}),h.play().catch(()=>{});let C=()=>T(!h.paused),B=()=>l(h.muted),U=()=>{let A=`${Un(h.currentTime)} / ${Un(h.duration)}`;if(!k.current&&Number.isFinite(h.duration)&&h.duration>0){let J=Math.round(h.currentTime/h.duration*1000);w({text:A,seek:J})}else w((J)=>({text:A,seek:J.seek}))},R=()=>{let A=h.error&&h.error.code;if(A&&g.current)g.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:A}))};return h.addEventListener("play",C),h.addEventListener("pause",C),h.addEventListener("timeupdate",U),h.addEventListener("loadedmetadata",U),h.addEventListener("durationchange",U),h.addEventListener("volumechange",B),h.addEventListener("error",R),C(),B(),U(),()=>{h.removeEventListener("play",C),h.removeEventListener("pause",C),h.removeEventListener("timeupdate",U),h.removeEventListener("loadedmetadata",U),h.removeEventListener("durationchange",U),h.removeEventListener("volumechange",B),h.removeEventListener("error",R),h.pause(),h.removeAttribute("src"),h.load()}},[e]);let E=()=>{let h=u.current;if(!h)return;if(h.paused)h.play().catch(()=>{});else h.pause()},S=()=>{let h=u.current;if(!h)return;h.muted=!h.muted,l(h.muted)},M=()=>{if(sa()){Ta();return}let h=o.current&&o.current.closest(".cam-playback")||o.current;if(h)wa(h)},y=()=>{k.current=!0},x=(h)=>{let C=u.current,B=Number(h.currentTarget.value);if(w((U)=>({text:U.text,seek:B})),C&&Number.isFinite(C.duration)&&C.duration>0)C.currentTime=B/1000*C.duration},F=()=>{k.current=!1},L=mt`<input
    ref=${c}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(v.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${y}
    onInput=${x}
    onPointerUp=${F}
    onPointerCancel=${F}
    onTouchStart=${ja?null:y}
    onTouchEnd=${ja?null:F}
    onTouchCancel=${ja?null:F}
    onMouseDown=${ja?null:()=>{y();let h=()=>{window.removeEventListener("mouseup",h),F()};window.addEventListener("mouseup",h)}}
    onBlur=${F}
  />`;if(t==="cam")return mt`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${a||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${S}
            >
              <${V} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${M}>
              <${V} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${d?n("Jeda"):n("Putar")} onClick=${E}>
          <${V} name=${d?"pause":"play"} />
        </button>
        <span class="ptime">${v.text}</span>
        ${L}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return mt`<div class="player" ref=${o}>
    <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${d?n("Jeda"):n("Putar")} onClick=${E}>
        <${V} name=${d?"pause":"play"} />
      </button>
      <span class="ptime">${v.text}</span>
      ${L}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${S}
      >
        <${V} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${M}>
        <${V} name="full" />
      </button>
    </div>
  </div>`}var pt=W.bind(q);function Kn({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:s,initialDate:r="",recStatus:o,refreshStatus:u,recVersion:c,onBack:k,onEdit:d,onDelete:T}){let{toast:m}=$e(ge),[l,v]=f(r||Ce()),[w,g]=f([]),[E,S]=f(!0),[M,y]=f(""),[x,F]=f(null),[L,h]=f(null),C=H(null);O(()=>{v(r||Ce())},[r]),O(()=>{let Q=`#/cam/${e.name}?date=${encodeURIComponent(l||Ce())}`;if(location.hash!==Q)history.replaceState(null,"",Q)},[e.name,l]);let B=o&&o.cameras?o.cameras[e.name]:void 0,U=!!B&&B.state==="recording",R=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[A,J]=f(R);O(()=>{J(R)},[R,e.name]);let X=!!(o&&o.cameras),ce=!1,te="",he="rec-note";if(X)if(B&&B.state==="recording")ce=!1;else if(B&&B.state==="connecting")ce=!0,te=n("Menghubungkan perekam…");else if(B&&B.state==="error")ce=!0,te=n("Rekaman gagal: {reason}",{reason:n(B.error||b("tidak ada keterangan"))}),he="rec-note error";else ce=!0,te=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");O(()=>{let Q=!0,oe=async(K=!1)=>{if(!K)S(!0),y("");try{let z=await Ba(e.name,l||Ce());if(!Q)return;g(z.segments||[])}catch(z){if(!Q||K)return;g([]),y(z.message||b("tidak ada keterangan"))}finally{if(Q&&!K)S(!1)}};oe();let ee=La(()=>{oe(!0)});return()=>{Q=!1,ee()}},[e.name,l,c]),O(()=>{if(B&&B.state==="connecting"){let Q=setTimeout(()=>u(),1000);return()=>clearTimeout(Q)}},[o,e.name]),O(()=>{if(L&&C.current){let Q=C.current.getBoundingClientRect(),oe=window.innerHeight||document.documentElement.clientHeight,ee=0;if(Q.top<0)ee=Q.top;else if(Q.bottom>oe)ee=Math.min(Q.bottom-oe,Q.top);if(ee)window.scrollBy(0,ee)}},[L]);let ne=(Q)=>{h(null),F(null),v(Q)},ke=(Q)=>{F(Q.id),h(Q)},Z=()=>{h(null),F(null),u()},_e=async(Q)=>{let oe=Q.currentTarget.checked;J(oe);try{await Aa(s,e.name,oe),m(n(oe?b("Rekaman {name} diaktifkan"):b("Rekaman {name} dimatikan"),{name:e.name})),u(),setTimeout(()=>u(),1500)}catch(ee){J(!oe),m(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(ee.message||b("tidak ada keterangan"))}))}};return pt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${k}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!U}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!L}>
          ${!L&&pt`<${Na}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${U}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${d}
            onDelete=${T}
          />`}
        </div>
        ${L&&pt`<div ref=${C}>
          <${Fa}
            key=${L.id}
            src=${Da(L.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Re(L.startedAt),to:Re(L.endedAt)})}
            onBackLive=${Z}
            toast=${m}
          />
        </div>`}
      </div>
      <div class="cam-recordings">
        <div class="cam-rec-head">
          <h3>${n("Rekaman")}</h3>
          <div class="cam-rec-tools">
            <label class="rec-toggle">
              <input
                type="checkbox"
                id="camRecEnabled"
                checked=${A}
                onChange=${_e}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${xa} value=${l} ariaLabel=${n("Pilih tanggal")} onChange=${ne} />
          </div>
        </div>
        <p id="camRecNote" class=${he} hidden=${!ce}>${te}</p>
        <${Oa}
          segments=${w}
          loading=${E}
          error=${M}
          activeId=${x}
          showCamera=${!1}
          onPick=${ke}
        />
      </div>
    </div>
  </section>`}var gt=W.bind(q);function Vn({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",recVersion:s,onBack:r,onOpenSettings:o}){let{toast:u}=$e(ge),[c,k]=f(t),[d,T]=f(i||Ce()),[m,l]=f([]),[v,w]=f(!0),[g,E]=f(""),[S,M]=f(null),[y,x]=f(null),F=[{value:"",label:n("Semua kamera")}].concat(e.map((C)=>({value:C,label:C}))),L=e.join("|");O(()=>{k(t)},[t]),O(()=>{T(i||Ce())},[i]),O(()=>{if(!a||!c)return;if(e.indexOf(c)<0)k("")},[a,L,c]),O(()=>{let C=new URLSearchParams;if(c)C.set("camera",c);C.set("date",d||Ce());let B=`#/rekaman?${C.toString()}`;if(location.hash!==B)history.replaceState(null,"",B)},[c,d]),O(()=>{x(null),M(null);let C=!0,B=async(R=!1)=>{if(!R)w(!0),E("");try{let A=await Ba(c,d||Ce());if(!C)return;l(A.segments||[])}catch(A){if(!C||R)return;l([]),E(A.message||b("tidak ada keterangan"))}finally{if(C&&!R)w(!1)}};B();let U=La(()=>{B(!0)});return()=>{C=!1,U()}},[c,d,s]);let h=(C)=>{M(C.id),x(C)};return gt`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${r}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${o}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${Pa} value=${c} options=${F} ariaLabel=${n("Kamera")} onChange=${k} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${xa} value=${d} ariaLabel=${n("Pilih tanggal")} onChange=${T} />
          </div>
        </div>
        <${Oa}
          segments=${m}
          loading=${v}
          error=${g}
          activeId=${S}
          showCamera=${!c}
          onPick=${h}
        />
      </div>
      <div class=${"rec-right"+(y?" has-player":"")}>
        ${y?gt`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Re(y.startedAt),to:Re(y.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{x(null),M(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Fa}
                key=${y.id}
                src=${Da(y.id,!1)}
                variant="page"
                toast=${u}
              />`:gt`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var Ha=W.bind(q),zn={status:b("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Wn({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:s,statusError:r,devices:o,scanning:u}=e;return Ha`<${Le} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(s)}</p>
    <ul class="device-list">
      ${o.map((c)=>{let k=[c.onvif||c.ports&&c.ports.indexOf(8899)>=0?"ONVIF":"RTSP",c.ports&&c.ports.length?`port ${c.ports.join(", ")}`:""].filter(Boolean).join(", ");return Ha`<li class="device" key=${c.ip}>
          <div class="device-info">
            <span class="device-ip">${c.ip}</span>
            <span class="device-meta">${k}</span>
          </div>
          ${c.existing?Ha`<span class="badge">${n("Sudah ditambahkan ({name})",{name:c.existing})}</span>`:Ha`<button
                type="button"
                class="btn"
                onClick=${()=>i({ip:c.ip,xaddr:c.onvif?c.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${u} onClick=${a}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${t}>${n("Tutup")}</button>
    </div>
  <//>`}var ze=W.bind(q);function qn({initialPath:e,onClose:a,onChoose:t}){let[i,s]=f(""),[r,o]=f(null),[u,c]=f([]),[k,d]=f([]),[T,m]=f(""),[l,v]=f(""),[w,g]=f(""),[E,S]=f(!1),[M,y]=f(!0),x=async(h)=>{g(""),S(!1),y(!0);try{let C=await On(h||"");s(C.path),o(C.parent),m(C.path),d(C.shortcuts||[]),c(C.dirs||[]),v("")}catch(C){c([]),g(C.message||b("Gagal membuka folder.")),S(!0)}finally{y(!1)}};O(()=>{x(e||"")},[]);let F=async()=>{let h=l.trim();if(!h){g(b("Nama folder belum diisi.")),S(!0);return}try{let C=await jn(i,h);await x(C.path)}catch(C){g(C.message||b("Gagal membuat folder.")),S(!0)}},L=(h,C,B)=>ze`<li key=${h}>
      <button type="button" onClick=${C}>
        <span>${h}</span>
        ${B&&ze`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return ze`<${Le} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(h)=>{h.preventDefault(),x(T.trim())}}
    >
      <input
        value=${T}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(h)=>m(h.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${k.map((h)=>ze`<button key=${h.path} type="button" class="btn" onClick=${()=>x(h.path)}>${h.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${M?ze`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:ze`
            ${r?L("..",()=>x(r)):null}
            ${u.map((h)=>L(h.name,()=>x(h.path),!h.writable))}
            ${!r&&!u.length?ze`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${l}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(h)=>v(h.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${F}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(E?" error":"")} role="status" aria-live="polite">${n(w)}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${a}>${n("Batal")}</button>
      <button
        type="button"
        class="btn primary"
        onClick=${()=>{if(i)t(i);a()}}
      >
        ${n("Pilih folder ini")}
      </button>
    </div>
  <//>`}var Ga=W.bind(q);function Jn({streams:e,onSaved:a}){let{toast:t}=$e(ge),[i,s]=f(""),[r,o]=f("7"),[u,c]=f("30"),[k,d]=f("1"),[T,m]=f(new Set(e)),[l,v]=f(!0),[w,g]=f(!0),[E,S]=f(""),[M,y]=f(!1),[x,F]=f(!1),[L,h]=f(!1),C=e.join("|");O(()=>{let R=!0;return ut().then((A)=>{if(!R)return;s(A.dir||""),o(String(A.maxDays||7)),c(String(A.maxGB||30)),d(String(A.segmentMinutes||1)),v(A.cameras===null),m(new Set(A.cameras===null?e:A.cameras||[]))}).catch((A)=>{if(!R)return;S(A.message||b("Gagal memuat setelan rekaman.")),y(!0)}).finally(()=>{if(R)g(!1)}),()=>{R=!1}},[]),O(()=>{if(!l)return;m(new Set(C?C.split("|"):[]))},[C,l]);let B=(R,A)=>{v(!1),m((J)=>{let X=new Set(J);if(A)X.add(R);else X.delete(R);return X})},U=async()=>{S(""),y(!1);let R=e.every((A)=>T.has(A))?null:Array.from(T);F(!0);try{await dt({dir:i.trim(),maxDays:Number(r),maxGB:Number(u),segmentMinutes:Number(k),cameras:R}),t(n("Setelan rekaman disimpan")),a()}catch(A){S(A.message||b("Gagal menyimpan setelan rekaman.")),y(!0)}finally{F(!1)}};return Ga`<section id="recSettingsPage" class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Setelan rekaman")}</h2>
        <span class="page-sub">${n("Folder, retensi, durasi segmen, dan kamera yang direkam")}</span>
      </div>
    </div>
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${w||x} onClick=${()=>h(!0)}>
              ${n("Ganti folder")}
            </button>
          </div>
        </div>
        <label>
          ${n("Hapus rekaman setelah (hari)")}
          <input
            name="recDays"
            type="number"
            min="1"
            max="365"
            inputmode="numeric"
            value=${r}
            onInput=${(R)=>o(R.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Batas total ukuran rekaman (GB)")}
          <input
            name="recGB"
            type="number"
            min="1"
            max="10000"
            inputmode="numeric"
            value=${u}
            onInput=${(R)=>c(R.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Durasi tiap video rekaman (menit)")}
          <input
            name="recSeg"
            type="number"
            min="1"
            max="15"
            inputmode="numeric"
            value=${k}
            onInput=${(R)=>d(R.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((R)=>Ga`<label key=${R}>
              <input
                type="checkbox"
                value=${R}
                checked=${T.has(R)}
                onChange=${(A)=>B(R,A.currentTarget.checked)}
              />
              ${R}
            </label>`)}
          ${!e.length&&Ga`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(M?" error":"")} role="status" aria-live="polite">${n(E)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${w||x} onClick=${U}>
          ${x?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${L&&Ga`<${qn}
      initialPath=${i}
      onClose=${()=>h(!1)}
      onChoose=${(R)=>s(R)}
    />`}
  </section>`}var Rr=W.bind(q);function Zn({hasPassword:e,onClose:a,onSaved:t}){let{toast:i}=$e(ge),[s,r]=f(""),[o,u]=f(""),[c,k]=f(""),[d,T]=f(""),[m,l]=f(!0),[v,w]=f(!1),[g,E]=f(!1),S=async(M)=>{if(M.preventDefault(),T(""),e&&!g&&!s){T(b("Kata sandi saat ini belum diisi.")),l(!1);return}if(o.length<6){T(b("Kata sandi minimal 6 karakter.")),l(!1);return}if(o!==c){T(b("Kata sandi baru tidak sama.")),l(!1);return}w(!0);try{await $n(g?"":s,o,g),a(),i(n("Kata sandi diperbarui")),t()}catch(y){T(y.message||b("Gagal menyimpan.")),l(!1)}finally{w(!1)}};return Rr`<${Le} onClose=${a} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?n("Ubah kata sandi"):n("Buat kata sandi")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${S}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||g}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
            onInput=${(M)=>r(M.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{E(!g),T("")}}>
            ${g?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!g}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
        </div>
        <label class="wide">
          ${n("Kata sandi baru")}
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${o}
            onInput=${(M)=>u(M.currentTarget.value)}
          />
        </label>
        <label class="wide">
          ${n("Ulangi kata sandi baru")}
          <input
            name="confirm"
            type="password"
            autocomplete="new-password"
            required
            value=${c}
            onInput=${(M)=>k(M.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">${n("Dipakai saat membuka Sawang dari tunnel.")}</p>
      <p id="passMsg" class=${"result "+(m?"ok":"error")} role="status" hidden=${!d}>${n(d)}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${a}>${n("Batal")}</button>
        <button type="submit" class="btn primary" disabled=${v}>
          ${v?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>
  <//>`}var De=W.bind(q),Lr=[{label:b("Kertas"),value:""},{label:b("Hangat"),value:"#F5F0E6"},{label:b("Sejuk"),value:"#EDF3F8"},{label:b("Mawar"),value:"#F7EEF1"},{label:b("Gelap"),value:"#1F2933"}],ht=/^#[0-9A-Fa-f]{6}$/;function Yn({branding:e,contentOnly:a}){let t=Pe(e);return De`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${un(t)}
    aria-hidden="true"
  ></div>`}function Xn({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=$e(ge),s=Pe(e),[r,o]=f(s.name),[u,c]=f(s.label),[k,d]=f(s.backgroundColor),[T,m]=f({}),[l,v]=f(""),[w,g]=f(!1),[E,S]=f(!1),[M,y]=f(null),[x,F]=f(""),[L,h]=f(""),[C,B]=f(!1),U=H(null),R=H("");O(()=>{if(o(s.name),c(s.label),d(s.backgroundColor),m({}),v(""),g(!1),y(null),F(""),h(""),B(!1),R.current)URL.revokeObjectURL(R.current),R.current=""},[s.name,s.label,s.backgroundColor,s.hasImage,s.imageVersion]),O(()=>()=>{if(R.current)URL.revokeObjectURL(R.current)},[]);let A=s.hasImage&&!C,J=L||(A?nt(s):""),X=ht.test(k.trim())?k.trim().toUpperCase():qe,ce=`--brand-preview-color:${X};${J?`--brand-preview-image:url("${J}")`:""}`,te=(K)=>m((z)=>z[K]?Object.assign({},z,{[K]:""}):z),he=()=>{let K={},z=r.trim(),se=u.trim(),de=k.trim().toUpperCase();if(!z)K.name=b("Nama aplikasi wajib diisi.");else if(Array.from(z).length>at)K.name=b("Nama aplikasi maksimal 24 karakter.");if(Array.from(se).length>tt)K.label=b("Label lokasi maksimal 40 karakter.");if(de&&!ht.test(de))K.color=b("Warna latar harus format #RRGGBB.");return K},ne=()=>{if(R.current)URL.revokeObjectURL(R.current),R.current=""},ke=async(K)=>{let z=K.currentTarget,se=z.files&&z.files[0];if(z.value="",!se)return;te("image");try{let de=await cn(se,ht.test(k.trim())?k.trim():qe);ne();let ve=URL.createObjectURL(de);R.current=ve,y(de),F(se.name),h(ve),B(!1)}catch(de){m((ve)=>Object.assign({},ve,{image:de.message||b("Gambar gagal diproses.")}))}},Z=()=>{if(ne(),y(null),F(""),h(""),s.hasImage)B(!0);te("image")},_e=async()=>{let K=he();if(m(K),Object.keys(K).some((z)=>K[z]))return;S(!0),v(""),g(!1);try{if(M)await Bn(M,M.type||"image/jpeg");else if(C&&s.hasImage)await Ln();let z=await Mn({name:r.trim(),label:u.trim(),backgroundColor:k.trim().toUpperCase()});ne(),y(null),F(""),h(""),B(!1),a(z),t(n("Tampilan disimpan"))}catch(z){v(z.message||b("Gagal menyimpan tampilan.")),g(!0)}finally{S(!1)}},Q=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;S(!0),v(""),g(!1);try{let z=await Rn();ne(),y(null),F(""),h(""),B(!1),a(z),t(n("Tampilan dikembalikan ke default"))}catch(z){v(z.message||b("Gagal mengembalikan tampilan.")),g(!0)}finally{S(!1)}},oe=r.trim()||"Sawang",ee=u.trim();return De`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Tampilan")}</h2>
        <span class="page-sub">${n("Nama, label lokasi, dan latar aplikasi")}</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${E} onClick=${Q}>${n("Kembalikan default")}</button>
    </div>
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${at}
            autocomplete="off"
            class=${T.name?"invalid":""}
            value=${r}
            onInput=${(K)=>{o(K.currentTarget.value),te("name")}}
          />
          ${T.name&&De`<span class="field-error" role="alert">${n(T.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${tt}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${T.label?"invalid":""}
            value=${u}
            onInput=${(K)=>{c(K.currentTarget.value),te("label")}}
          />
          ${T.label&&De`<span class="field-error" role="alert">${n(T.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Lr.map((K)=>De`<button
                key=${K.value||"default"}
                type="button"
                class=${"brand-swatch"+(k.trim().toUpperCase()===K.value?" active":"")}
                style=${`background:${K.value||qe};color:${K.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(k.trim().toUpperCase()===K.value)}
                title=${n(K.label)}
                onClick=${()=>{d(K.value),te("color")}}
              ><span>${n(K.label)}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${T.color?"invalid":""}
            value=${k}
            onInput=${(K)=>{d(K.currentTarget.value),te("color")}}
          />
          ${T.color&&De`<span class="field-error" role="alert">${n(T.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${U}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${ke}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${E} onClick=${()=>U.current&&U.current.click()}>
              ${J?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${J&&De`<button type="button" class="btn del" disabled=${E} onClick=${Z}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${x||(A?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${T.image&&De`<span class="field-error" role="alert">${n(T.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(w?" error":"")} role="status" aria-live="polite">${n(l)}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${E} onClick=${_e}>
            ${E?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(J?" has-image":"")} style=${ce}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${V} name="brand" />
                <span class="brand-text">
                  <strong>${oe}</strong>
                  ${ee&&De`<small>${ee}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${X}`}></span>
                <span>${X}</span>
              </span>
            </div>
            <div class="brand-preview-tile">
              <span class="brand-preview-live">● Live</span>
            </div>
          </div>
        </div>
        <p class="brand-preview-note">${n("Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.")}</p>
      </div>
    </div>
  </section>`}var Ze=W.bind(q),Br=(e)=>new Date(e*1000).toLocaleString(Yt(),{dateStyle:"long",timeStyle:"short"}),Qn=(e)=>{if(e>=1e6)return(e/1e6).toFixed(1)+" MB";if(e>=1000)return Math.round(e/1000)+" KB";return e+" B"};function er(){let{askConfirm:e}=$e(ge),[a,t]=f(null),[i,s]=f(!1),[r,o]=f(""),[u,c]=f("");O(()=>{da().then(t).catch(()=>{})},[]),O(()=>{if(!u)return;let w=window.setInterval(async()=>{try{let{version:g}=await(await fetch("/api/version",{cache:"no-store"})).json();if(g!==u)return location.reload();let E=await da();if(t(E),E.state==="error")o(E.error||b("Pembaruan gagal. Coba lagi.")),c("")}catch{}},1500);return()=>window.clearInterval(w)},[u]);let k=async()=>{s(!0),o("");try{t(await In())}catch(w){o(w.message||b("Tidak dapat memeriksa pembaruan."))}finally{s(!1)}},d=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;o("");try{t(await Nn()),c(a.current)}catch(g){o(g.message||b("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return Ze`<section class="camera-page settings-page">
      <div class="page-head">
        <div class="page-title">
          <h2>${n("Pembaruan")}</h2>
        </div>
      </div>
      <div class="settings-panel">
        <p class="hint settings-hint">${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}</p>
      </div>
    </section>`;let T=!!u,m=T&&a.state==="downloading",l=m&&a.total&&a.total>0?Math.round((a.progress||0)/a.total*100):0,v=!T?"":m?a.total&&a.total>0?`${n("Mengunduh {version}…",{version:a.latest})} ${Qn(a.progress||0)} / ${Qn(a.total)} (${l}%)`:n("Mengunduh {version}…",{version:a.latest}):a.state==="verifying"?n("Memeriksa unduhan…"):n("Memulai ulang…");return Ze`<section class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Pembaruan")}</h2>
      </div>
    </div>
    <div class="settings-panel">
      <div class="upd-row">
        <div class="upd-info">
          <span class="upd-title">
            ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
          </span>
          <span class="upd-state">
            ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
          </span>
          ${a.checkedAt?Ze`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Br(a.checkedAt)})}</span>`:null}
        </div>
        <div class="upd-actions">
          <button type="button" class="btn" disabled=${i||T} onClick=${k}>
            ${i?n("Memeriksa…"):n("Periksa pembaruan")}
          </button>
          ${a.updateAvailable&&Ze`<button type="button" class="btn primary" disabled=${i||T} onClick=${d}>
            ${n("Perbarui ke {version}",{version:a.latest})}
          </button>`}
        </div>
      </div>
      ${v&&Ze`<div class="upd-progress-wrap">
        <p class="upd-progress" role="status">${v}</p>
        ${m&&a.total&&a.total>0&&Ze`<progress class="upd-progress-bar" value=${a.progress||0} max=${a.total}></progress>`}
      </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>
  </section>`}var we=W.bind(q);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function nr(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),s=new Date(a,t-1,i);return s.getFullYear()===a&&s.getMonth()===t-1&&s.getDate()===i?e:void 0}function ar(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),s=nr(i.get("date")),r=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(r)return{type:"cam",name:r[1],date:s};if(t==="/rekaman"){let o=i.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:s}}if(t==="/pengaturan-rekaman")return{type:"rec-settings"};if(t==="/tampilan")return{type:"branding"};if(t==="/pembaruan")return{type:"update"};return{type:"live"}}function Dr(){let[e,a]=f(null),[t,i]=f(!1),[s,r]=f("login"),[o,u]=f(!1),[c,k]=f([]),[d,T]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=f({}),[v,w]=f(""),[g,E]=f(ar()),[S,M]=f(!1),[y,x]=f(null),[F,L]=f(zn),h=H(0),[C,B]=f(null),[U,R]=f(""),[A,J]=f(!1),[X,ce]=f(0),[te,he]=f(!1),[ne,ke]=f(!1),[Z,_e]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Q,oe]=f(oa()),[ee,K]=f(()=>Pe(Ma)),z=H(0),se=H(new Map),de=H(g);de.current=g;let ve=H(c);ve.current=c;let me=H(y);me.current=y;let xe=H(0),Ne=H(null),Oe=H(!1),Ae=na((_)=>{R(_),window.clearTimeout(xe.current),xe.current=window.setTimeout(()=>R(""),3000)},[]),je=na((_)=>new Promise((I)=>{Ne.current=I,B(_)}),[]),ye=(_)=>{B(null);let I=Ne.current;if(Ne.current=null,I)I(_)},N=(_)=>{let I=se.current,ue=[],pe=new Set;for(let le of Object.keys(_)){pe.add(le);let Se=I.get(le);if(Se===void 0)Se=++z.current,I.set(le,Se);ue.push({id:Se,name:le})}for(let le of Array.from(I.keys()))if(!pe.has(le))I.delete(le);k(ue)},p=na(async()=>{try{let _=await Dn();l(_||{})}catch(_){}},[]),P=na(async()=>{w("");try{let _=await _n(),I=await wn().catch(()=>null);N(_||{}),T({ptz:new Set(Array.isArray(I&&I.ptz)?I.ptz:[]),diag:new Set(Array.isArray(I&&I.ptzDiag)?I.ptzDiag:[]),vendor:I&&I.vendor?I.vendor:{},serial:I&&I.serial?I.serial:{}}),M(!0),p()}catch(_){w(b("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[p]);O(()=>(it(()=>{i(!1),r("login")}),()=>it(null)),[]),O(()=>{if(!t)return;da().then((_)=>{he(!!_.supported),ke(!!_.supported&&!!_.updateAvailable)}).catch(()=>{})},[t]),O(()=>{let _=!0;return st().then((I)=>{if(!_)return;if(a(I),i(!!I.authed),r(I.setup?"setup":"login"),u(!0),I.authed)P()}).catch(()=>{if(!_)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),u(!0)}),()=>{_=!1}},[]),O(()=>{let _=()=>E(ar());return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]),O(()=>{if(!S||g.type!=="cam")return;if(!c.some((_)=>_.name===g.name))history.replaceState(null,"",location.pathname+location.search),E({type:"live"})},[g,c,S]),O(()=>{if(!t)return;p();let _=window.setInterval(p,3000);return()=>window.clearInterval(_)},[t,p]),O(()=>{let _=()=>{if(document.hidden){if(de.current.type!=="rec"&&ve.current.length)J(!0),Oe.current=!0;return}if(Oe.current){if(Oe.current=!1,J(!1),me.current)return;P()}};return document.addEventListener("visibilitychange",_),()=>document.removeEventListener("visibilitychange",_)},[P]),O(()=>{document.documentElement.dataset.theme=Z;let _=document.querySelector('meta[name="theme-color"]');if(_)_.setAttribute("content",Z==="dark"?"#1A1F27":"#EFF1EE")},[Z]),O(()=>{let _=!0;return En().then((I)=>{if(_)K(Pe(I))}).catch(()=>{}),()=>{_=!1}},[]),O(()=>{dn(ee)},[ee,Q]),O(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(xe.current)},[]);let G=async(_,I)=>{try{if(_==="setup")await vn(I);else await kn(I);let ue=await st().catch(()=>null);if(ue)a(ue),r(ue.setup?"setup":"login");return i(!0),await P(),null}catch(ue){return ue.message||b("Gagal masuk.")}},D=async()=>{await yn(),location.reload()},Y=()=>{let _=oa()==="en"?"id":"en";Xt(_),oe(_)},ie=()=>{let _=Z==="dark"?"light":"dark";_e(_);try{localStorage.setItem("sawang-theme",_)}catch(I){}},fe=(_)=>x({type:"add",prefill:_}),Ee=(_)=>x({type:"edit",name:_}),Fe=async()=>{let _=++h.current;L({status:b("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let I=await Tn();if(_!==h.current)return;let ue=I.devices||[],pe=I.subnet||n("jaringan lokal");L({devices:ue,scanning:!1,statusError:!1,status:ue.length?n("{count} perangkat ditemukan di {subnet}.",{count:ue.length,subnet:pe}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:pe})})}catch(I){if(_!==h.current)return;L({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(I.message||b("tidak ada keterangan"))})})}},ft=()=>{x({type:"scan"}),Fe()},rr=()=>{if(y&&y.type==="add"&&y.fromScan){x({type:"scan"});return}x(null)},ir=(_,I)=>{let ue=se.current.get(_);if(se.current.delete(_),ue!==void 0)se.current.set(I,ue);if(k((pe)=>pe.map((le)=>le.name===_?{id:le.id,name:I}:le)),T((pe)=>{let le=new Set(pe.ptz),Se=new Set(pe.diag),Xe=Object.assign({},pe.vendor),Qe=Object.assign({},pe.serial);if(le.delete(_))le.add(I);if(Se.delete(_))Se.add(I);if(_ in Xe)Xe[I]=Xe[_],delete Xe[_];if(_ in Qe)Qe[I]=Qe[_],delete Qe[_];return{ptz:le,diag:Se,vendor:Xe,serial:Qe}}),P(),de.current.type==="cam"&&de.current.name===_){let pe=location.hash.indexOf("?"),le=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${I}${le}`);let Se=nr(new URLSearchParams(le.slice(1)).get("date"));E({type:"cam",name:I,date:Se})}},or=async()=>{if(de.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),E({type:"live"});await P(),p()},bt=async(_)=>{try{if(await xn(_),Ae(n("Kamera {name} dihapus",{name:_})),se.current.delete(_),k((I)=>I.filter((ue)=>ue.name!==_)),T((I)=>{let ue=new Set(I.ptz),pe=new Set(I.diag),le=Object.assign({},I.vendor),Se=Object.assign({},I.serial);return ue.delete(_),pe.delete(_),delete le[_],delete Se[_],{ptz:ue,diag:pe,vendor:le,serial:Se}}),de.current.type==="cam"&&de.current.name===_)history.replaceState(null,"",location.pathname+location.search),E({type:"live"});p()}catch(I){Ae(n("Gagal menghapus kamera: {reason}",{reason:n(I.message||b("tidak ada keterangan"))}))}},sr=$a(()=>({toast:Ae,askConfirm:je}),[Ae,je]),kt=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let vt=we`<${Yn} branding=${ee} contentOnly=${t} />`;if(!t)return we`<${Me}>
      ${vt}
      <${pn} mode=${s} onAuth=${G} branding=${ee} onToggleLang=${Y} />
    <//>`;let Ye=g.type==="cam"?c.find((_)=>_.name===g.name):void 0,ca=c.map((_)=>_.name),yt={};for(let _ of ca)yt[_]=!0;let He=null;if(g.type==="branding")He=we`<${Xn}
      branding=${ee}
      onSaved=${(_)=>K(Pe(_))}
    />`;else if(g.type==="update")He=we`<${er} />`;else if(g.type==="rec-settings")He=we`<${Jn}
      streams=${ca}
      onSaved=${()=>{p(),ce((_)=>_+1)}}
    />`;else if(g.type==="rec")He=we`<${Vn}
      streams=${ca}
      streamsReady=${S}
      initialCamera=${g.camera||""}
      initialDate=${g.date||""}
      recVersion=${X}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(g.type==="cam"){if(Ye)He=we`<${Kn}
        key=${Ye.id}
        camera=${Ye}
        hasPtz=${d.ptz.has(Ye.name)}
        hasDiag=${d.diag.has(Ye.name)}
        paused=${A}
        streams=${ca}
        initialDate=${g.date||""}
        recStatus=${m}
        refreshStatus=${p}
        recVersion=${X}
        onBack=${()=>{location.hash=""}}
        onEdit=${Ee}
        onDelete=${bt}
      />`}else He=we`<${Me}>
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${c.length===0}>
        ${c.map((_)=>we`<${Na}
            key=${_.id}
            camera=${_}
            hasPtz=${d.ptz.has(_.name)}
            hasDiag=${d.diag.has(_.name)}
            recording=${!!(m.cameras&&m.cameras[_.name]&&m.cameras[_.name].state==="recording")}
            paused=${A}
            onOpen=${(I)=>{location.hash=`#/cam/${I}`}}
            onEdit=${Ee}
            onDelete=${bt}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!S||c.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${ft}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>fe()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return we`<${ge.Provider} value=${sr}>
    ${vt}
    <div class="app-shell">
      <${gn}
        empty=${S&&c.length===0}
        auth=${kt}
        theme=${Z}
        routeType=${g.type}
        brandName=${ee.name}
        brandLabel=${ee.label}
        onToggleTheme=${ie}
        onToggleLang=${Y}
        onHome=${()=>{location.hash=""}}
        onScan=${ft}
        onAdd=${()=>fe()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")E({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")E({type:"branding"});else location.hash="#/tampilan"}}
        onUpdate=${te?()=>{if(location.hash==="#/pembaruan")E({type:"update"});else location.hash="#/pembaruan"}:void 0}
        updateBadge=${ne}
        onPassword=${()=>x({type:"password"})}
        onLogout=${D}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!v}>${n(v)}</div>
        ${He}
      </div>
    ${y&&y.type==="scan"&&we`<${Wn}
      scan=${F}
      onScan=${Fe}
      onClose=${()=>x(null)}
      onAdd=${(_)=>x({type:"add",prefill:_,fromScan:!0})}
    />`}
    ${y&&(y.type==="add"||y.type==="edit")&&we`<${Gn}
      key=${y.type==="edit"?`edit:${y.name}`:"add"}
      mode=${y.type==="edit"?"edit":"add"}
      editName=${y.type==="edit"?y.name:void 0}
      editMeta=${y.type==="edit"?{vendor:d.vendor[y.name]||"",serial:d.serial[y.name]||""}:void 0}
      prefill=${y.type==="add"?y.prefill:void 0}
      streams=${yt}
      onClose=${rr}
      onSaved=${async(_)=>{x(null),await or(_)}}
      onRenamed=${ir}
    />`}
    ${y&&y.type==="password"&&we`<${Zn}
      hasPassword=${!!kt.hasPassword}
      onClose=${()=>x(null)}
      onSaved=${()=>a((_)=>_?Object.assign({},_,{hasPassword:!0}):_)}
    />`}
    ${C&&we`<${ln}
      title=${C.title}
      body=${C.body}
      okText=${C.ok}
      onClose=${ye}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!U}>${U}</div>
    </div>
  <//>`}function Ar(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}Ar();var tr=document.getElementById("root");if(tr)Lt(we`<${Dr} />`,tr);})();
