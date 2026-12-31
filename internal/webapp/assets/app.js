(()=>{var ie,Va,Jr,je,ia,xt,za,Tt,Wa,la,oa,qa,dt=Symbol.for("pv"),Ct={},Et=[],Zr=/^m(i|n|o|s|text|space)$/,Ja=Array.isArray,ua=Et.slice,qe=Object.assign;function We(e){e&&e.parentNode&&e.remove()}function W(e,t,a){var i,o,r,s={},l=arguments.length;for(r in t)r=="key"?i=t[r]:r=="ref"&&typeof e!="function"?o=t[r]:s[r]=t[r];return l>2&&(s.children=l>3?ua.call(arguments,2):a),tt(e,s,i,o,null)}function tt(e,t,a,i,o){var r={type:e,props:t,key:a,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:dt,__v:o||++Va,__i:-1,__u:0};return!o&&ie.vnode&&ie.vnode(r),r}function Be(e){return e.children}function St(e,t){this.props=e,this.context=t,this.__g=0}function Je(e,t){if(t!=null){for(var a;t<e.__k.length;t++)if((a=e.__k[t])&&a.__e)return a.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Je(e.__,e.__i+1)}function sa(e){(8&e.__g||(e.__g|=8,je.push(e),xt++))&&ia==ie.debounceRendering||((ia=ie.debounceRendering)||queueMicrotask)(Za)}function Za(){try{for(var e,t,a,i,o,r,s,l=1;je.length;)if(ie.__k&&ie.__k(),je.length>l&&je.sort(za),e=je.shift(),l=je.length,e&&8&e.__g&&(o=e.__P)&&(i=(t=e.__v).__e,r=[],s=[],(a=qe({constructor:dt},t)).__v=t.__v+1,ie.vnode&&ie.vnode(a),da(o,a,t,e.__n,o.namespaceURI,32&t.__u?[i]:null,r,i||Je(t),32&t.__u,s),a.__v=t.__v,a.__.__k[a.__i]=a,en(r,a,s),t.__=t.__e=null,a.__e!=i))for(;(a=a.__)&&a.__c&&!a.props.__P;)a.__e=null,a.__k.some(function(d){return d&&(a.__e=d.__e)})}finally{(xt=je.length)&&(ia||queueMicrotask)(Za)}}function Ya(e,t,a,i,o,r,s,l,d,g,c){var y,m,u,p,f,h,T,w=i.__k||Et;for(Ja(t)||(t=[t]),d=Yr(a,t,w,d,h=t.length),y=0;y<h;y++)(u=a.__k[y])!=null&&(m=~u.__i&&w[u.__i]||Ct,u.__i=y,T=da(e,u,m,o,r,s,l,d,g,c),p=u.__e,(m.ref!=u.ref||8&m.__u)&&(m.ref&&ca(m.ref,null,u,m),u.ref&&c.push(u.ref,u.__c||p,u)),f=f||p,!(4&u.__u)||u.__v&&d&&d==m.__e&&typeof u.type=="function"?typeof u.type=="function"&&T!==void 0?d=T:p&&(d=p.nextSibling):d=Xa(u,d,e,!m.__v),m.__&&(m.__=m.__e=null),u.__u&=-21);return a.__e=f,d}function Yr(e,t,a,i,o){var r,s,l,d,g,c,y,m,u,p=a.length,f=p,h=0,T=0,w=e.__k=Array(o);for(r=0;r<o;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=w[r]=tt(null,s):Ja(s)?s=w[r]=tt(Be,{children:s}):s.constructor===dt&&s.__b?s=w[r]=tt(s.type,s.props,s.key,s.ref,s.__v):w[r]=s,d=r+h,s.__=e,s.__b=e.__b+1,l=null,~(g=s.__i=Xr(s,a,d,f))&&(f--,(l=a[g])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,g==d-1?h--:g==d+1?h++:g!=d&&(g>d?h--:h++,T=1)):(~g||(o>p?h--:o<p&&h++),typeof s.type!="function"&&(s.__u|=4))):w[r]=null;if(T){for(c=[],y=[],r=0;r<o;r++)if((s=w[r])&&16&s.__u){for(h=0,m=c.length;h<m;)c[u=h+m>>1]<s.__i?h=u+1:m=u;c[h]=s.__i,y[r]=h+1}for(h=c.length;r--;)y[r]&&(y[r]==h?h--:w[r].__u|=4)}if(f)for(r=0;r<p;r++)!(l=a[r])||2&l.__u||(l.__e==i&&(i=Je(l)),ma(l,l));return i}function Xa(e,t,a,i){var o,r,s,l,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(r=0;r<o.length;r++)(s=o[r])&&(s.__=e,t=Xa(s,t,a,!1));return t}for(t&&!t.parentNode&&(t=Je(e))&&!t.parentNode&&(t=null),l=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(l!=d&&(!i&&a.moveBefore&&l.parentNode?a.moveBefore(l,t):a.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Xr(e,t,a,i){var o,{key:r,type:s}=e,l=t[a],d=l&&!(2&l.__u);if(l===null&&r==null||d&&r==l.key&&s==l.type)return a;if(i>(d?1:0)){for(o=a-1;o>=0;o--)if((l=t[o])&&!(2&l.__u)&&r==l.key&&s==l.type)return o;for(o=a+1;o<t.length;o++)if((l=t[o])&&!(2&l.__u)&&r==l.key&&s==l.type)return o}return-1}function Ka(e,t,a){a==null&&(a=""),t[0]=="-"?e.setProperty(t,a):e[t]=a}function _t(e,t,a,i,o){var r,s;if(t=="style")if(typeof a=="string")e.style.cssText=a;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)a&&t in a||Ka(e.style,t);if(a)for(t in a)i&&a[t]===i[t]||Ka(e.style,t,a[t])}else if(t[0]=="o"&&t[1]=="n")typeof a!="function"&&(a=null),(e.__e||(e.__e={}))[t]=a,a&&typeof i=="function"||(s=oa[t]||(oa[t]=Qr(t)),(e.__a||(e.__a={}))[t]=la,r=t!=(t=t.replace(Wa,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),a?e.addEventListener(t,s,r):e.removeEventListener(t,s,r));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=a==null?"":a)}catch(l){}if(typeof a=="function")return;a==null||a===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&a==1?"":a)}}function Qr(e){return function(t){var a=this.__e;if(a){if(a=a[e],t[Tt]==null)t[Tt]=la++;else if(t[Tt]<this.__a[e])return;return a(ie.event?ie.event(t):t)}}}function da(e,t,a,i,o,r,s,l,d,g){var c,y,m,u,p,f,h,T,w,M,P,U,C,R,k,_,E,D,I=t.type;if(t.constructor!==dt)return null;128&a.__u&&(d=32&a.__u,c=a.__c.__z)&&(t.__u|=d,y=r=[],c.nodeType==8?l=Pt(c,r):r.push(c),l=r[0]||l),(c=ie.__b)&&c(t);e:if(typeof I=="function"){m=s.length;try{if(T=t.props,w=(c=I.prototype)&&c.render,M=(c=I.contextType)&&i[c.__c],P=c?M?M.props.value:c.__:i,(u=a.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(w?t.__c=u=new I(T,P):(t.__c=u=new St(T,P),u.constructor=I,u.render=ti),M&&M.sub(u),u.state||(u.state={}),u.__n=i,u.__g|=8,u.__h=[],u.__k=[]),w&&(u.__s||(u.__s=u.state),I.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=qe({},u.__s)),qe(u.__s,I.getDerivedStateFromProps(T,u.__s)))),p=u.props,f=u.state,u.__v=t,a.__c){if(T!==p&&w&&!I.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(T,P),t.__v==a.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(T,u.__s,P)===!1){t.__v!=a.__v&&(u.props=T,u.state=u.__s,u.__g&=-9),t.__e=a.__e,t.__k=a.__k,t.__k.some(function(J){J&&(J.__=t)}),Et.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&s.push(u),l=Je(a);break e}u.componentWillUpdate&&u.componentWillUpdate(T,u.__s,P),w&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(p,f,h)})}else w&&!I.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),w&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=P,u.props=T,u.__P=e,u.__g&=-5,U=ie.__r,C=w?1:25;do u.__g&=-9,U&&U(t),c=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--C);w&&(Et.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(i=qe({},i,u.getChildContext())),w&&a.__c&&u.getSnapshotBeforeUpdate&&(h=u.getSnapshotBeforeUpdate(p,f)),R=c&&c.type===Be&&c.key==null?c.props.children:c,T.__P&&(c=l,o=(e=T.__P).namespaceURI,d=r=null,a.props&&a.props.__P!=e&&(a.__k.some(function(J){J&&ma(J,J)}),a.__k=null),l=a.__k&&Je(a,0)),l=Ya(e,R,t,a,i,o,r,s,l,d,g),T.__P&&(t.__e=null,l=c),t.__u&=-161,y&&y.some(We),u.__h.length&&s.push(u),1&u.__g&&(u.__g&=-4)}catch(J){if(s.length=m,t.__v=null,d||r)if(J&&J.then){if(t.__u|=128|d,r){for(~(E=r.indexOf(l||void 0))||(E=r.length);(D=r[E-1])&&D.nodeType==8;)E--;for(;E<r.length;E++)if(D=r[E])if(r[E]=null,k){if(D==_)break}else{if(D.nodeType!=8)break;D.data.startsWith("$s")&&(_=Pt(k=D))}}if(!k){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;k=l}(c=Pt(k=t.__c.__z||(t.__c.__z=k)))?(t.__e=k,l=c):t.__e=l,l=l&&l.nextSibling}else r&&r.some(We);else t.__e=a.__e;t.__k||(t.__k=a.__k||[]),t.__k.some(function(A){A&&(A.__=t)}),J&&J.then||Qa(t),(c=a.__c)&&c.__v!=t&&((t.__c=c).__v=t),ie.__e(J,t,a)}}else l=t.__e=ei(a.__e,t,a,i,o,r,s,d,g,e);return(c=ie.diffed)&&c(t),l}function Pt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var a=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))a++;else if(e.data.startsWith("/$s")&&!--a)return e}t&&t.push(e)}}function Qa(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Qa))}function en(e,t,a){for(var i=0;i<a.length;)ca(a[i++],a[i++],a[i++]);ie.__c&&ie.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(r){r.call(o)})}catch(r){ie.__e(r,o.__v)}})}function ei(e,t,a,i,o,r,s,l,d,g){var c,y,m,u,p,f,h,T,w=a.props||Ct,{props:M,type:P}=t;if(P=="svg"?o="http://www.w3.org/2000/svg":P=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((p=r[c])&&(P?p.localName==P:p.nodeType==3)){e=p,r[c]=null;break}}if(!e){if(T=g.ownerDocument||document,!P)return T.createTextNode(M);e=T.createElementNS(o,P,M.is?M:g),l&&(ie.__m&&ie.__m(t,r),l=!1),r=null}if(P){if(g=P=="template"&&e.content||e,r=P=="textarea"&&M.defaultValue!=null?null:r&&ua.call(g.childNodes),!l&&r)for(w={},c=0;c<e.attributes.length;c++)w[(p=e.attributes[c]).name]=p.value;for(c in w)p=w[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in M)||c=="value"&&("defaultValue"in M)||c=="checked"&&("defaultChecked"in M)||_t(e,c,null,p,o);for(c in M)p=M[c],c=="children"?u=p:c=="dangerouslySetInnerHTML"?y=p:c=="value"?f=p:c=="checked"?h=p:l&&typeof p!="function"||w[c]===p||_t(e,c,p,w[c],o);y?(l||m&&(y.__html==m.__html||y.__html==e.innerHTML)||(e.innerHTML=y.__html),t.__k=[]):(m&&(e.textContent=""),(P=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&Zr.test(P))&&(o="http://www.w3.org/1999/xhtml"),Ya(g,u,t,a,i,o,r,s,r?r[0]:a.__k&&Je(a,0),l,d),r&&r.some(We)),l&&P!="textarea"||(c="value",P=="progress"&&f==null?e.removeAttribute(c):f==null||f===e[c]&&(P!="progress"||f)||_t(e,c,f,w[c],o),c="checked",h!=null&&h!=e[c]&&_t(e,c,h,w[c],o))}else w===M||l&&e.data==M||(e.data=M);return e}function ca(e,t,a,i){try{typeof e=="function"?t?t.__x=e(t)||1:i&&(i=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){ie.__e(o,a)}}function ma(e,t,a){var i,o,r,s;if(ie.unmount&&ie.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||ca(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(l){ie.__e(l,t)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&ma(i[s],t,typeof e.type!="function"||a&&!e.props.__P);a||((i=e.__c)&&(i=i.__z)&&(o=Pt(i,r=[]))&&(i==e.__e&&r.some(We),We(o),We(i)),We(e.__e)),e.__e=e.__c=e.__=null}function ti(e,t,a){return this.constructor(e,a)}function tn(e,t){var a,i,o,r;ie.__&&ie.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(a=e&&32&e.__u)?null:t.__k,t.__k=tt(Be,{children:[e]}),o=[],r=[],da(t,t.__k,i||Ct,Ct,t.namespaceURI,i?null:t.firstChild?ua.call(t.childNodes):null,o,i?i.__e:t.firstChild,a,r),en(o,t.__k,r),t.__k.props.children=null}function an(e){function t(a){var i,o;return this.getChildContext||(i=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(s){s.__g|=4,sa(s)})},this.sub=function(r){i.add(r);var s=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),s&&s.call(r)}}),a.children}return t.__c="__cC"+qa++,t.__=e,t.Provider=(t.Consumer=function(a,i){return a.children(i)}).contextType=t,t}function ai(e){return e.children}function nn(e,t){return tt(ai,{__P:t,children:e})}ie={__e:function(e,t,a,i){for(var o,r,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(r=o.constructor)&&r.getDerivedStateFromError)&&o.setState(r.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,i||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){e=l}}throw xt=0,e}},Va=0,Jr=function(e){return e!=null&&e.constructor===dt},St.prototype.setState=function(e,t){var a=this.__s;a&&a!=this.state||(a=this.__s=qe({},this.state)),typeof e=="function"&&(e=e(qe({},a),this.props)),e&&(qe(a,e),this.__v&&(t&&this.__k.push(t),sa(this)))},St.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),sa(this))},St.prototype.render=Be,je=[],xt=0,za=function(e,t){return e.__v.__b-t.__v.__b},Tt=Symbol(),Wa=/(PointerCapture)$|Capture$/i,la=0,oa={},qa=0;var mn,_e,rn,pa=Object.is,mt=0,pn=[],Mt=[],fe=ie,{__r:on,diffed:sn,__c:ln,unmount:un}=fe;function pt(e){var t=mn++;fe.__h&&fe.__h(_e,t,mt||e),mt=0;var a=_e.__H||(_e.__H={__:[],__h:[]});return a.__[t]||(a.__[t]={})}function b(e){return mt=1,ni(fn,e)}function ni(e,t,a){var i,o=pt(2);return o.t=e,o.__c||(o.__=[a?a(t):fn(void 0,t),function(r){var s=(o.__N||o.__)[0],l=o.t(s,r);pa(s,l)||(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=_e,_e.__f||(_e.__f=!0,_e.shouldComponentUpdate=(i=_e.shouldComponentUpdate,function(r,s,l){var d=this.__H;if(!d)return!0;var g=!1,c=this.props!=r;if(d.__.some(function(m){m.__N&&(g=!0,pa(m.__[0],m.__N[0])||(c=!0))}),i){var y=i.call(this,r,s,l);return g?y||c:y}return!g||c}))),o.__}function B(e,t){var a=pt(3);!fe.__s&&ha(a.__H,t)&&(a.__P=!0,a.__=e,a.u=t,_e.__H.__h.push(a))}function gn(e,t){var a=pt(4);!fe.__s&&ha(a.__H,t)&&(a.__P=!1,a.__=e,a.u=t,_e.__h.push(a))}function V(e){return mt=5,at(function(){return{current:e}},[])}function at(e,t){var a=pt(7);return ha(a.__H,t)&&(a.__=e(),a.__H=t),a.__}function gt(e,t){return mt=8,at(function(){return e},t)}function be(e){var t=_e.context[e.__c],a=pt(9);return a.c=e,t?(a.__==null&&(a.__=!0,t.sub(_e)),t.props.value):e.__}function hn(e){for(var t,a=[],i=function(){try{ct(t)}catch(o){e?fe.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},a.push(t))}};t=Mt.shift();)i();Mt=a}function ri(){var e;do for(hn(1);e=pn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(ct),t.__h.some(ga),t.__h=[]}catch(a){t.__h=[],fe.__e(a,e.__v)}}while(Mt.length)}fe.__k=hn,fe.__r=function(e){on&&on(e);var t=e.__c,a=t.__H;a&&(_e==t?t.__h=[]:(a.__h.some(ct),a.__h.some(ga)),a.__h=[],a.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),_e=t,mn=0},fe.diffed=function(e){sn&&sn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&cn(pn.push(t)),t.__H.__.some(function(a){a.u&&(a.__H=a.u)})),_e=null},fe.__c=function(e,t){t.some(function(a){try{a.__h.some(ct),a.__h=a.__h.filter(function(i){return!i.__||ga(i)})}catch(i){a.__h=[function(){throw i}]}}),ln&&ln(e,t)},fe.unmount=function(e){un&&un(e);var t,a,i=e.__c;i&&i.__H&&(i.__H.__.some(function(o){try{if(o.__P&&o.__c){if(a===void 0){for(a=e.__;a&&(!a.__c||!a.__c.__P);)a=a.__;a=a&&a.__c}o.__P=a,cn(Mt.push(o))}else ct(o)}catch(r){t=r}}),i.__H=void 0,t&&fe.__e(t,i.__v))};var dn=typeof requestAnimationFrame=="function";function ii(e){var t=function(){clearTimeout(a),dn&&cancelAnimationFrame(i),setTimeout(e)},a=setTimeout(t,35),i=dn&&requestAnimationFrame(t)}function cn(e){e!=1&&rn==fe.requestAnimationFrame||((rn=fe.requestAnimationFrame)||ii)(ri)}function ct(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function ga(e){e.__c=e.__()}function ha(e,t){return!e||e.length!=t.length||t.some(function(a,i){return!pa(a,e[i])})}function fn(e,t){return typeof t=="function"?t(e):t}var kn=function(e,t,a,i){var o;t[0]=0;for(var r=1;r<t.length;r++){var s=t[r++],l=t[r]?(t[0]|=s?1:2,a[t[r++]]):t[++r];s===3?i[0]=l:s===4?i[1]=Object.assign(i[1]||{},l):s===5?(i[1]=i[1]||{})[t[++r]]=l:s===6?i[1][t[++r]]+=l+"":s?(o=e.apply(l,kn(e,l,a,["",null])),i.push(o),l[0]?t[0]|=2:(t[r-2]=0,t[r]=o)):i.push(l)}return i},bn=new Map;function z(e){var t=bn.get(this);return t||(t=new Map,bn.set(this,t)),(t=kn(this,t.get(e)||(t.set(e,t=function(a){for(var i,o,r=1,s="",l="",d=[0],g=function(m){r===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):r===3&&(m||s)?(d.push(3,m,s),r=2):r===2&&s==="..."&&m?d.push(4,m,0):r===2&&s&&!m?d.push(5,0,!0,s):r>=5&&((s||!m&&r===5)&&(d.push(r,0,s,o),r=6),m&&(d.push(r,m,0,o),r=6)),s=""},c=0;c<a.length;c++){c&&(r===1&&g(),g(c));for(var y=0;y<a[c].length;y++)i=a[c][y],r===1?i==="<"?(g(),d=[d],r=3):s+=i:r===4?s==="--"&&i===">"?(r=1,s=""):s=i+s[0]:l?i===l?l="":s+=i:i==='"'||i==="'"?l=i:i===">"?(g(),r=1):r&&(i==="="?(r=5,o=s,s=""):i==="/"&&(r<5||a[c][y+1]===">")?(g(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(g(),r=2):s+=i),r===3&&s==="!--"&&(r=4,d=d[0])}return g(),d}(e)),t),arguments,[])).length>1?t:t[0]}var ge=an({toast:()=>{},askConfirm:async()=>!1});var ht={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.":"Used when opening Sawang through the tunnel. After a change, every device that signed in through the tunnel must sign in again.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380.":"For a V380 without RTSP: enter the camera ID as the username, and the camera password from the V380 app.","Kamera V380 menolak login (kode {code}).":"The V380 camera refused the login (code {code}).","Video kamera belum tersambung. Coba lagi sebentar lagi.":"The camera video is not connected yet. Try again in a moment.","Isi nama pengguna dengan ID kamera V380.":"Enter the V380 camera ID as the username.","Kamera V380 sedang sibuk. Coba lagi sebentar lagi.":"The V380 camera is busy. Try again in a moment.","Kamera V380 ini memakai enkripsi yang belum didukung.":"This V380 camera uses encryption that is not supported yet.","Kamera V380 ini memakai H.265 yang belum didukung.":"This V380 camera uses H.265, which is not supported yet.","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Alamat ini tidak dikenal. Buka Sawang lewat alamat IP-nya.":"This address is not known. Open Sawang by its IP address.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Halaman {page}":"Page {page}","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Ke halaman":"Go to page","Zona waktu tidak valid.":"The timezone is not valid.","Memuat ulang…":"Reloading…","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var vn="sawang-lang";function oi(){try{return localStorage.getItem(vn)==="en"?"en":"id"}catch(e){return"id"}}var ft=oi();function yn(){if(typeof document<"u")document.documentElement.lang=ft}yn();var Ze=()=>ft,Lt=()=>ft==="en"?"en-GB":"id-ID";function $n(e){ft=e,yn();try{localStorage.setItem(vn,e)}catch(t){}}var wn=(e,t)=>e.replace(/\{(\w+)\}/g,(a,i)=>(i in t)?String(t[i]):a),fa=null;function si(e){if(!fa)fa=Object.keys(ht).filter((t)=>t.indexOf("{")>=0).map((t)=>{let a=[],i=t.split(/\{(\w+)\}/).map((o,r)=>{if(r%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return a.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:a,en:ht[t]}});for(let t of fa){let a=e.match(t.re);if(!a)continue;let i={};return t.names.forEach((o,r)=>{i[o]=a[r+1]}),wn(t.en,i)}return null}function n(e,t){let a=e;if(ft==="en"&&e)a=(Object.prototype.hasOwnProperty.call(ht,e)?ht[e]:null)||(t?null:si(e))||e;return t?wn(a,t):a}var v=(e)=>e;var K=z.bind(W),Rt="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function xe(e=new Date){let t=(a)=>String(a).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Oe(e){let t=new Date(e),a=(i)=>String(i).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}function Ce(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function xn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function bt(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Cn(){let e=document;return navigator.standalone!==!0&&!!(e.fullscreenEnabled||e.webkitFullscreenEnabled)}function Bt(e){let t=e,a=t.requestFullscreen||t.webkitRequestFullscreen;if(a){try{xn(a.call(t))}catch(r){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(r){}}function At(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{xn(t.call(e))}catch(a){}}var _n={brand:K`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:K`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:K`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:K`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:K`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:K`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:K`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:K`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:K`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},Tn={soundOff:K`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:K`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function Y({name:e}){if(_n[e])return _n[e];if(Tn[e])return Tn[e];return null}function En({onToggle:e}){let t=Ze()==="en";return K`<button
    type="button"
    class="lang-toggle"
    lang=${t?"id":"en"}
    aria-label=${t?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${t?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${t?"":"on"}>ID</span><span class=${t?"on":""}>EN</span>
  </button>`}function Dt(){return K`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ye=[],Sn=!1,li='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Mn(e){if(!e)return[];return Array.from(e.querySelectorAll(li)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function ui(){if(Sn)return;Sn=!0,document.addEventListener("keydown",(e)=>{if(!Ye.length)return;let t=Ye[Ye.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let a=Mn(t.card);if(!a.length){e.preventDefault(),t.card.focus();return}let i=a[0],o=a[a.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!t.card.contains(r)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(r===o||!t.card.contains(r)))e.preventDefault(),i.focus()},!0)}function Xe({onClose:e,className:t,labelledBy:a,children:i}){let o=V(e);o.current=e;let r=V(null);return B(()=>{ui();let s=document.activeElement,l={onClose:()=>o.current&&o.current(),card:r.current};Ye.push(l),document.body.classList.add("modal-open");let d=r.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let g=Mn(d)[0];if(g)g.focus();else d.focus()}return()=>{let g=Ye.indexOf(l);if(g>=0)Ye.splice(g,1);if(!Ye.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),K`<div
    class="modal-backdrop"
    onMouseDown=${(s)=>{if(s.target===s.currentTarget)e()}}
  >
    <div
      ref=${r}
      class=${"modal-card "+(t||"")}
      role="dialog"
      aria-modal="true"
      aria-labelledby=${a}
      tabIndex=${-1}
    >
      ${i}
    </div>
  </div>`}function nt({value:e,options:t,onChange:a,invalid:i,ariaLabel:o}){let[r,s]=b(!1),l=V(null),d=V(null),g=V(null),c=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return B(()=>{if(!r)return;let m=l.current,u=(h)=>{if(m&&!m.contains(h.target))s(!1)},p=(h)=>{if(h.key==="Escape"){if(s(!1),h.stopPropagation(),g.current)g.current.focus()}};document.addEventListener(Rt,u),document.addEventListener("keydown",p,!0);let f=d.current;if(f){let h=f.querySelector(".select-opt.active")||f.querySelector(".select-opt");if(h)h.focus()}return()=>{document.removeEventListener(Rt,u),document.removeEventListener("keydown",p,!0)}},[r]),K`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let u=d.current;if(!u)return;let p=Array.from(u.querySelectorAll(".select-opt"));if(!p.length)return;let f=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(f+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(f-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
    <button
      ref=${g}
      type="button"
      class=${"select-btn"+(i?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(r)}
      aria-label=${o||c.label}
      onClick=${()=>s(!r)}
    >
      <span class="select-label">${c.label}</span>
      <span class="select-caret" aria-hidden="true"><${Y} name="chevron" /></span>
    </button>
    ${r&&K`<ul class="select-menu" role="listbox" ref=${d}>
      ${t.map((m)=>K`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(a(m.value),s(!1),g.current)g.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var Pn=[v("Januari"),v("Februari"),v("Maret"),v("April"),v("Mei"),v("Juni"),v("Juli"),v("Agustus"),v("September"),v("Oktober"),v("November"),v("Desember")],di=[v("Min"),v("Sen"),v("Sel"),v("Rab"),v("Kam"),v("Jum"),v("Sab")];function It({value:e,onChange:t,ariaLabel:a,days:i}){let[o,r]=b(!1),[s,l]=b(new Date),[d,g]=b({left:8,top:8}),c=V(null),y=V(null),m=V(null),u=(C)=>{let[R,k,_]=C.split("-");return`${_}/${k}/${R}`},p=()=>{if(o){r(!1);return}if(e){let[D,I]=e.split("-").map(Number);l(new Date(D,I-1,1))}else l(new Date);let C=m.current.getBoundingClientRect(),R=268,k=Math.min(Math.max(8,C.left),window.innerWidth-R-8),_=320,E=C.bottom+6+_>window.innerHeight-8?Math.max(8,C.top-_-6):C.bottom+6;g({left:k,top:E}),r(!0)},f=(C)=>{if(r(!1),t)t(C)};B(()=>{if(!o)return;let C=(k)=>{let _=c.current,E=y.current;if(_&&_.contains(k.target))return;if(E&&E.contains(k.target))return;r(!1)},R=(k)=>{if(k.key==="Escape")r(!1),k.stopPropagation()};return document.addEventListener(Rt,C),document.addEventListener("keydown",R,!0),()=>{document.removeEventListener(Rt,C),document.removeEventListener("keydown",R,!0)}},[o]);let h=s.getFullYear(),T=s.getMonth(),w=new Date(h,T,1).getDay(),M=new Date(h,T+1,0).getDate(),P=xe(),U=[];for(let C=0;C<w;C++)U.push(K`<span key=${"e"+C}></span>`);for(let C=1;C<=M;C++){let R=`${h}-${String(T+1).padStart(2,"0")}-${String(C).padStart(2,"0")}`;U.push(K`<button
      key=${R}
      type="button"
      class=${"date-day"+(R===P?" today":"")+(R===e?" selected":"")+(i?i.indexOf(R)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${C} ${n(Pn[T])} ${h}`+(i&&i.indexOf(R)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${R===e?"date":null}
      onClick=${()=>f(R)}
    >
      ${String(C)}
    </button>`)}return K`<div class="date-field" ref=${c}>
    <button
      type="button"
      class="date-btn"
      ref=${m}
      aria-haspopup="dialog"
      aria-label=${a||n("Pilih tanggal")}
      aria-expanded=${String(o)}
      onClick=${p}
    >
      <span class="date-label">${e?u(e):n("Pilih tanggal")}</span>
      <${Y} name="calendar" />
    </button>
    ${o&&nn(K`<div
        ref=${y}
        class="date-pop"
        role="dialog"
        aria-label=${n("Pilih tanggal")}
        style=${`left:${d.left}px;top:${d.top}px`}
      >
        <div class="date-head">
          <button
            type="button"
            class="date-nav"
            aria-label=${n("Bulan sebelumnya")}
            onClick=${()=>l(new Date(h,T-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(Pn[T])} ${h}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>l(new Date(h,T+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${di.map((C)=>K`<span key=${C} class="date-dow">${n(C)}</span>`)}
          ${U}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>f(xe())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Ln({title:e,body:t,okText:a,onClose:i}){return K`<${Xe} onClose=${()=>i(!1)} labelledBy="confirmTitle">
    <div class="dialog-head">
      <h2 id="confirmTitle">${e}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${()=>i(!1)}>
        ×
      </button>
    </div>
    <p class="confirm-body">${t}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${()=>i(!1)}>
        ${n("Batal")}
      </button>
      <button type="button" class="btn danger" onClick=${()=>i(!0)}>
        ${a||n("Hapus")}
      </button>
    </div>
  <//>`}var Nt={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},kt="#EFF1EE",ba=2097152,ka=24,va=40;function Ee(e){let t=e||{};return{name:(t.name||Nt.name).trim()||Nt.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function ci(e){let t=Ee(e);return t.label?`${t.name} · ${t.label}`:t.name}function ya(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Rn(e){let t=Ee(e),a=t.backgroundColor?[`--brand-bg-color:${t.backgroundColor}`]:[],i=ya(t);if(i)a.push(`--brand-bg-image:url("${i}")`);return a.join(";")}function Ut(e,t,a){let i=document.querySelector(`meta[${e}="${t}"]`);if(i)i.setAttribute("content",a)}function Bn(e){let t=Ee(e),a=ci(t);document.title=a,Ut("name","apple-mobile-web-app-title",t.name),Ut("property","og:site_name",t.name),Ut("property","og:title",n("{title} — Pantau kamera rumah",{title:a})),Ut("name","twitter:title",n("{title} — Pantau kamera rumah",{title:a}))}function mi(e){return new Promise((t,a)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>a(Error(v("Gambar tidak bisa dibaca."))),i.src=e})}function pi(e,t){return new Promise((a)=>{if(typeof e.toBlob!=="function"){a(null);return}e.toBlob((i)=>a(i),"image/jpeg",t)})}async function An(e,t){let a=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(a)&&!((!a||a==="application/octet-stream")&&i))throw Error(v("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(v("Gambar kosong."));let o=URL.createObjectURL(e);try{let r=await mi(o),s=r.naturalWidth||r.width,l=r.naturalHeight||r.height;if(!s||!l)throw Error(v("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),g=d.getContext("2d");if(!g){if(e.size<=ba)return e;throw Error(v("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,l));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(l*c));let y=/^#[0-9A-Fa-f]{6}$/.test(t)?t:kt;g.fillStyle=y,g.fillRect(0,0,d.width,d.height),g.drawImage(r,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let u=await pi(d,m);if(u&&u.size>0&&u.size<=ba)return u}if(e.size<=ba)return e;throw Error(v("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var Dn=z.bind(W);function In({mode:e,onAuth:t,branding:a,onToggleLang:i}){let o=Ee(a),[r,s]=b(""),[l,d]=b(""),[g,c]=b(!1),[y,m]=b(""),[u,p]=b(!1),f=V(null);B(()=>{if(s(""),d(""),c(!1),m(""),f.current)f.current.focus()},[e]);let h=async(w)=>{if(w.preventDefault(),m(""),e==="setup"){if(r.length<6){m(v("Kata sandi minimal 6 karakter."));return}if(r!==l){m(v("Kata sandi tidak sama."));return}}else if(!r){m(v("Kata sandi belum diisi."));return}p(!0);try{let M=await t(e,r);if(M)m(M||v("Gagal masuk."))}finally{p(!1)}},T=e==="setup";return Dn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${h}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${Y} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&Dn`<span class="brand-label">${o.label}</span>`}
        </span>
        <${En} onToggle=${i} />
      </div>
      <h2 id="authTitle">${T?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${T?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${f}
            id="authPass"
            name="password"
            type=${g?"text":"password"}
            autocomplete=${T?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(w)=>s(w.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            aria-pressed=${String(g)}
            title=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            onClick=${()=>c(!g)}
          >
            <${Dt} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!T}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${l}
          onInput=${(w)=>d(w.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${u}>
        ${T?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(y)}</p>
    </form>
  </div>`}var Ot=z.bind(W);function Un({empty:e,routeType:t,brandName:a,brandLabel:i,onHome:o,onScan:r,onAdd:s,onRecordings:l,onSettings:d,updateBadge:g,canLogout:c,onLogout:y}){let[m,u]=b(!1);B(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let w=(M)=>{if(M.key==="Escape")u(!1)};return document.addEventListener("keydown",w),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",w)}},[m]),B(()=>{if(typeof window>"u"||typeof document>"u")return;let w=!1,M=0,P=0,U=(k)=>{if(!window.matchMedia("(max-width: 760px)").matches||document.body.classList.contains("cam-full"))return;let _=k.touches[0];if(!_)return;if(!m&&_.clientX>24)return;w=!0,M=_.clientX,P=_.clientY},C=(k)=>{if(!w)return;w=!1;let _=k.changedTouches[0];if(!_)return;let E=_.clientX-M,D=_.clientY-P;if(Math.abs(D)>50||Math.abs(E)<Math.abs(D)*1.5)return;if(!m&&E>=60)u(!0);else if(m&&E<=-60)u(!1)},R=()=>{w=!1};return document.addEventListener("touchstart",U,{passive:!0}),document.addEventListener("touchend",C,{passive:!0}),document.addEventListener("touchcancel",R,{passive:!0}),()=>{document.removeEventListener("touchstart",U),document.removeEventListener("touchend",C),document.removeEventListener("touchcancel",R)}},[m]);let p=(w)=>()=>{u(!1),w()},f=t==="live"||t==="cam",h=t==="rec",T=i?`${a} · ${i}`:a;return Ot`<${Be}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label=${n("Buka menu")}
        title=${n("Buka menu")}
        aria-expanded=${String(m)}
        onClick=${()=>u(!0)}
      >
        <${Y} name="menu" />
      </button>
      <div class="brand" title=${T}>
        <${Y} name="brand" />
        <span class="brand-text">
          <h1>${a}</h1>
          ${i&&Ot`<span class="brand-label">${i}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>u(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${T}>
          <${Y} name="brand" />
          <span class="brand-text">
            <h1>${a}</h1>
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label=${n("Tutup menu")}
          title=${n("Tutup menu")}
          onClick=${()=>u(!1)}
        >
          <${Y} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(f?" active":"")}
          aria-current=${f?"page":"false"}
          title="Live"
          onClick=${p(o)}
        >
          <${Y} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(h?" active":"")}
          aria-current=${h?"page":"false"}
          title=${n("Rekaman")}
          onClick=${p(l)}
        >
          <${Y} name="recordings" />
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
          onClick=${p(r)}
        >
          <${Y} name="scan" />
          <span class="side-label">${n("Pindai")}</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label=${n("Tambah kamera")}
          title=${n("Tambah kamera")}
          onClick=${p(s)}
        >
          <${Y} name="add" />
          <span class="side-label">${n("Tambah")}</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label=${n("Aplikasi")}>
        <button
          id="settingsBtn"
          type="button"
          class=${"btn side-link"+(t==="settings"?" active":"")}
          aria-current=${t==="settings"?"page":"false"}
          title=${n("Setelan")}
          onClick=${p(d)}
        >
          <${Y} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${g&&Ot`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&Ot`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${p(y)}>
          <${Y} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var gi=z.bind(W),hi=navigator.maxTouchPoints>0,fi=0.55,bi=96,$a=60,ki=".cam.zoomed, .cam.is-full, .ptz, .modal-backdrop, .sidebar, .date-pop, .select-menu, input";function vi(e){if(window.scrollY>0||e.closest(ki))return!1;for(let t=e;t&&t!==document.body;t=t.parentElement)if(t.scrollTop>0)return!1;return!0}function Nn(){let[e,t]=b(0),[a,i]=b(!1);if(B(()=>{if(!hi)return;let r=document.documentElement,s=null,l=0,d=(u)=>{l=u,r.style.setProperty("--pull",`${u}px`),r.classList.toggle("pulling",u>0),t(u)},g=()=>{if(s=null,l)d(0)},c=(u)=>{g();let p=u.touches[0];if(u.touches.length===1&&vi(u.target))s={x:p.clientX,y:p.clientY}},y=(u)=>{if(!s)return;let p=Math.abs(u.touches[0].clientX-s.x),f=u.touches[0].clientY-s.y;if(u.touches.length>1||!l&&(f<=0||p>f))return g();u.preventDefault(),d(Math.min(bi,Math.max(0,f*fi)))},m=()=>{if(l<$a)return g();s=null,d($a),i(!0),location.reload()};return document.addEventListener("touchstart",c,{passive:!0}),document.addEventListener("touchmove",y,{passive:!1}),document.addEventListener("touchend",m),document.addEventListener("touchcancel",g),()=>{g(),document.removeEventListener("touchstart",c),document.removeEventListener("touchmove",y),document.removeEventListener("touchend",m),document.removeEventListener("touchcancel",g)}},[]),!e)return null;let o=Math.min(1,e/$a);return gi`<div
    class=${"pull-refresh"+(o===1?" ready":"")+(a?" loading":"")}
    role="status"
    aria-label=${a?n("Memuat ulang…"):void 0}
  >
    <span style=${`opacity:${o};transform:scale(${0.6+o*0.4}) rotate(${o*270}deg)`}>
      <${Y} name="update" />
    </span>
  </div>`}var yi={moov:!0,trak:!0,mdia:!0,minf:!0,stbl:!0};function Ht(e){let t=[],a=0;while(a+8<=e.length){let o=new DataView(e.buffer,e.byteOffset+a,e.length-a).getUint32(0),r=Ge(e,a+4);if(o<8||a+o>e.length)break;let s=new Uint8Array(e.subarray(a+8,a+o)),l={type:r,payload:s};if(yi[r])l.children=Ht(s);t.push(l),a+=o}return t}function Ft(e){let t=[],a=0;for(let r of e){let s=r.children?Ft(r.children):r.payload,l=new Uint8Array(8);new DataView(l.buffer).setUint32(0,s.length+8),l.set(new TextEncoder().encode(r.type),4),t.push(l,s),a+=8+s.length}let i=new Uint8Array(a),o=0;for(let r of t)i.set(r,o),o+=r.length;return i}function Ge(e,t){return String.fromCharCode(e[t],e[t+1],e[t+2],e[t+3])}function Ke(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],i=0;while(i+8<=e.length){let o=t.getUint32(i);if(o<8||i+o>e.length)break;a.push({type:Ge(e,i+4),start:i,size:o}),i+=o}return a}function wa(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],i=0;while(i+8<=e.length){let o=t.getUint32(i);if(o<8||i+o>e.length)break;a.push({type:Ge(e,i+4),start:i,size:o}),i+=o}return a}class On{b;pos=0;constructor(e){this.b=e}bit(){let e=this.b[this.pos>>3]>>7-(this.pos&7)&1;return this.pos++,e}bits(e){let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return t}ue(){let e=0;while(this.bit()===0)e++;let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return(1<<e)-1+t}se(){let e=this.ue();return e%2===1?(e+1)/2:-(e/2)}}function $i(e){let t=[];for(let a=0;a<e.length;a++){if(a>=2&&e[a]===3&&e[a-1]===0&&e[a-2]===0)continue;t.push(e[a])}return new Uint8Array(t)}function Hn(e){if(e.length<4)return null;let t=$i(e),a=new On(t.subarray(1)),i=a.bits(8);a.bits(8),a.bits(8),a.ue();let o=1;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(i)){if(o=a.ue(),o===3)a.bit();if(a.ue(),a.ue(),a.bit(),a.bit())for(let T=0;T<(o!==3?8:12);T++){if(!a.bit())continue;let w=8,M=8,P=T<6?16:64;for(let U=0;U<P;U++){if(M!==0)M=(w+a.se()+256)%256;w=M===0?w:M}}}a.ue();let r=a.ue();if(r===0)a.ue();else if(r===1){a.bit(),a.se(),a.se();let T=a.ue();for(let w=0;w<T;w++)a.se()}a.ue(),a.bit();let s=a.ue()+1,l=a.ue()+1,d=a.bit();if(!d)a.bit();a.bit();let g=0,c=0,y=0,m=0;if(a.bit())g=a.ue(),c=a.ue(),y=a.ue(),m=a.ue();let u=o===1||o===2?2:1,p=o===1?2:1,f=s*16-(g+c)*u,h=(2-d)*l*16-(y+m)*p*(2-d);return f>0&&h>0?{width:f,height:h}:null}function Fn(e,t){let a=new DataView(e.buffer,e.byteOffset,e.byteLength),i=t==="hvc1"||t==="hev1",o={},r=8;while(r+4<=e.length){let s=a.getUint32(r);if(s===0||r+4+s>e.length)break;let l=e.slice(r+4,r+4+s),d=i?l[0]>>1&63:l[0]&31;if(i?d===33:d===7)o.sps=l;else if(i?d===34:d===8)o.pps=l;r+=4+s}return o}function jn(e,t){let a=Ht(e),i=a.find((o)=>o.type==="moov");if(!i?.children)return e;for(let o of i.children){if(o.type!=="trak"||!o.children)continue;let r=o.children.find((_)=>_.type==="mdia"),s=o.children.find((_)=>_.type==="tkhd");if(!r?.children||!s)continue;let l=r.children.find((_)=>_.type==="hdlr");if(!l||Ge(l.payload,8)!=="vide")continue;let c=r.children.find((_)=>_.type==="minf")?.children?.find((_)=>_.type==="stbl")?.children?.find((_)=>_.type==="stsd");if(!c)continue;let y=c.payload;if(y.length<16)continue;let u=new DataView(y.buffer,y.byteOffset,y.byteLength).getUint32(8),p=Ge(y,12);if(p!=="avc1"&&p!=="hev1"&&p!=="hvc1"||u<86||8+u>y.length)continue;let f=y.slice(16,8+u),h=Ht(f.subarray(78)),T=null,w="";for(let _ of h){if(_.type==="avcC"&&t?.sps&&t?.pps){let{sps:E,pps:D}=t,I=new Uint8Array(8+E.length+1+2+D.length);I[0]=1,I[1]=E[1],I[2]=E[2],I[3]=E[3],I[4]=255,I[5]=225,I[6]=E.length>>8&255,I[7]=E.length&255,I.set(E,8);let J=8+E.length;I[J]=1,I[J+1]=D.length>>8&255,I[J+2]=D.length&255,I.set(D,J+3),_.payload=I,T=Hn(E)}if(_.type==="hvcC"&&p==="hev1"&&_.payload.length>22&&_.payload[22]>0)w="hvc1"}let M=Ft(h),P=new Uint8Array(78+M.length);if(P.set(f.subarray(0,78),0),P.set(M,78),T){let _=new DataView(P.buffer,P.byteOffset,P.byteLength);_.setUint16(24,T.width),_.setUint16(26,T.height);let E=new DataView(s.payload.buffer,s.payload.byteOffset,s.payload.byteLength);E.setUint32(s.payload.length-8,T.width*65536),E.setUint32(s.payload.length-4,T.height*65536)}let U=w||p,C=new Uint8Array(8+P.length);new DataView(C.buffer).setUint32(0,C.length),C.set(new TextEncoder().encode(U),4),C.set(P,8);let R=y.subarray(8+u),k=new Uint8Array(8+C.length+R.length);k.set(y.subarray(0,8),0),k.set(C,8),k.set(R,8+C.length),c.payload=k}return Ft(a)}function Gn(e){let t={videoTrackId:null,audioTrackId:null,videoCodec:""},a=new DataView(e.buffer,e.byteOffset,e.byteLength);for(let i of Ke(e.subarray(8))){if(i.type!=="trak")continue;let o=8+i.start,r=e.subarray(o+8,o+i.size),s=0,l="",d="";for(let g of Ke(r))if(g.type==="tkhd"){let c=r[g.start+8];s=a.getUint32(o+8+g.start+(c===1?28:20))}else if(g.type==="mdia"){let c=r.subarray(g.start+8,g.start+g.size);for(let y of Ke(c))if(y.type==="hdlr")l=Ge(c,y.start+16);else if(y.type==="minf"){let m=c.subarray(y.start+8,y.start+y.size);for(let u of Ke(m)){if(u.type!=="stbl")continue;let p=m.subarray(u.start+8,u.start+u.size);for(let f of Ke(p))if(f.type==="stsd")d=Ge(p,f.start+20)}}}if(l==="vide")t.videoTrackId=s,t.videoCodec=d;else if(l==="soun")t.audioTrackId=s}return t}function Kn(e,t,a,i){let o=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,s=e.subarray(8);for(let c of Ke(s)){if(c.type!=="traf")continue;let y=s.subarray(c.start+8,c.start+c.size);for(let m of Ke(y))if(m.type==="tfhd")r=o.getUint32(8+c.start+8+m.start+12)}if(r!==a)return!1;let l=new DataView(t.buffer,t.byteOffset,t.byteLength),d=i==="hvc1"||i==="hev1",g=8;while(g+4<=t.length){let c=l.getUint32(g);if(c===0||g+4+c>t.length)break;let y=t[g+4],m=d?y>>1&63:y&31;if(d?m===19||m===20||m===21:m===5)return!0;g+=4+c}return!1}var wi=60,_a=(e,t)=>{let a=wa(e).find((i)=>i.type===t);return a?e.subarray(a.start,a.start+a.size):null};function Vn(){let e=[],t=null,a=!1;return(i)=>{if(a)return[i];if(e.push(i),e.length===1){let r=_a(i,"moov"),s=r&&Gn(r);if(!s||s.videoCodec!=="avc1")a=!0;else t=s.videoTrackId}else{let r=_a(i,"moof"),s=_a(i,"mdat");if(r&&s&&t!==null&&Kn(r,s,t,"avc1")){let l=Fn(s,"avc1");if(l.sps&&l.pps)e[0]=jn(e[0],l);a=!0}else if(e.length>wi)a=!0}if(!a)return[];let o=e;return e=[],o}}var _i=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ti=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",vt=new URLSearchParams(location.search).get("mode")||(_i||!Ti?"hls":"mse");function zn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Si(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return v("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return v("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Wn(e,t,a){let i=!1,o=!1,r=null,s=null,l=()=>{},d=setTimeout(()=>{if(!o)m(v("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},vt==="hls"?15000:12000),g=(u,p,f)=>{if(a)a(u,p,f)};g("",v("Menghubungkan"),v("Menghubungkan…"));let c=()=>{if(o||i)return;o=!0,clearTimeout(d),g("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let y=()=>{if(i)return;i=!0,clearTimeout(d);try{if(s)s.close()}catch(u){}try{if(r)r.close()}catch(u){}l()},m=(u)=>{if(i)return;i=!0,clearTimeout(d),g("error",v("Gagal"),Si(u||v("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(r)r.close()}catch(p){}l()};if(vt==="mse"){let u=t();s=new WebSocket(zn(u)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,f=new p;e.src=URL.createObjectURL(f);let h=null,T=!1,w=0,M=[],P=Vn(),U=()=>{if(!h||h.updating||!M.length||i)return;let k=M.shift();w-=k.byteLength;try{h.appendBuffer(k)}catch(_){if(_.name==="QuotaExceededError")if(M.unshift(k),w+=k.byteLength,e.buffered.length)try{h.remove(0,Math.max(0,e.currentTime-10))}catch(D){}else m(v("Video tersendat."));else m(_.message||v("Gagal memutar video."))}},C=()=>{if(!h||h.updating||i)return;let k=e.buffered;if(!k.length)return;let _=e.currentTime-15;if(_>k.start(0)+5)try{h.remove(k.start(0),_)}catch(E){}},R=()=>{if(T||s.readyState!==1||f.readyState!=="open")return;T=!0;let k=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((_)=>p.isTypeSupported(`video/mp4; codecs="${_}"`));s.send(JSON.stringify({type:"mse",value:k.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},f.addEventListener("sourceopen",R,{once:!0}),s.onopen=R,s.onmessage=(k)=>{if(i)return;if(typeof k.data==="string"){let _;try{_=JSON.parse(k.data)}catch(E){return}if(_.type==="error")m(_.value||v("Gagal memuat video."));else if(_.type==="mse")try{h=f.addSourceBuffer(_.value),h.mode="segments",h.addEventListener("updateend",()=>{if(i)return;let E=e.buffered;if(E.length){let D=E.end(E.length-1);if(Math.abs(e.currentTime-D)>1.5)e.currentTime=Math.max(0,D-0.2)}C(),U()}),e.play().catch(()=>{}),U()}catch(E){m(E.message||v("Browser tidak mendukung pemutaran video ini."))}}else{for(let _ of P(new Uint8Array(k.data)))M.push(_),w+=_.byteLength;if(M.length>240||w>8388608)M.splice(0,Math.floor(M.length/2)),w=M.reduce((_,E)=>_+E.byteLength,0);U()}}}else if(vt==="hls")e.onerror=()=>m(v("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let u=t();s=new WebSocket(zn(u)),s.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let p=typeof r.addTransceiver==="function";if(p){let f=new MediaStream,h=r.addTransceiver("video",{direction:"recvonly"});f.addTrack(h.receiver.track);let T=r.addTransceiver("audio",{direction:"recvonly"});f.addTrack(T.receiver.track),e.srcObject=f}else r.onaddstream=(f)=>{e.srcObject=f.stream};s.onopen=async()=>{try{r.onicecandidate=(h)=>{if(h.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:h.candidate.candidate}))};let f=p?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(f),s.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(f){m(v("Gagal menghubungkan."))}},s.onmessage=async(f)=>{try{let h=JSON.parse(f.data);if(h.type==="webrtc/candidate")await r.addIceCandidate({candidate:h.value,sdpMid:"0"});else if(h.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:h.value});else if(h.type==="error")m(h.value||v("Gagal memuat video."))}catch(h){}}}if(s)s.onclose=()=>m(v("Koneksi terputus.")),s.onerror=()=>m(v("Gagal menghubungkan."));return y}var Pi=z.bind(W);function jt({videoRef:e,streamKey:t,getName:a,paused:i,onState:o,retry:r,style:s,ariaLabel:l,muted:d}){let g=V(a);g.current=a;let c=V(o);c.current=o;let y=V(d!==!1);return y.current=d!==!1,B(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),B(()=>{let m=e.current;if(!m||i)return;m.muted=y.current;let u=Wn(m,()=>g.current(),(p,f,h)=>{if(c.current)c.current(p,f,h)});return()=>{u()}},[t,i,r]),Pi`<video ref=${e} autoplay playsinline style=${s} aria-label=${l}></video>`}var Ta=null;function Sa(e){Ta=e}async function Pa(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function qn(e,t){let a=await Pa(e,t);if(a.status===401&&e.indexOf("/api/auth/")!==0){if(Ta)Ta()}return a}async function ae(e,t){let a=await qn(e,t),i={};try{i=await a.json()}catch(o){}if(!a.ok){let o=a.status===502||a.status===503||a.status===504?v("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${a.status}`,r=Error(i.error||o);throw r.status=a.status,r}return i}var xa=()=>Pa("/api/auth/status").then((e)=>e.json()),Jn=(e)=>ae("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Zn=(e)=>ae("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Yn=()=>Pa("/api/auth/logout",{method:"POST"}).catch(()=>{}),Xn=(e,t,a=!1)=>ae("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:a})}),Qn=()=>ae("/api/streams"),er=()=>ae("/api/meta"),tr=()=>ae("/api/scan"),ar=(e)=>ae("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Ca=(e)=>qn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),nr=(e)=>ae("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),rr=(e,t,a,i)=>ae("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:a,serial:i})}),ir=(e)=>ae("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var or=()=>ae("/api/branding",{cache:"no-store"}),sr=(e)=>ae("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),lr=()=>ae("/api/branding",{method:"DELETE"}),ur=()=>ae("/api/branding/background",{method:"DELETE"}),dr=(e,t="image/jpeg")=>ae("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Ea=()=>ae("/api/recordings/settings"),Ma=(e)=>ae("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),cr=()=>ae("/api/recordings/status"),mr=()=>ae("/api/recordings/usage"),pr=(e)=>ae("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function rt(e){if("EventSource"in window){let a=new EventSource("/api/recordings/events");return a.addEventListener("refresh",e),()=>a.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var Gt=(e,t)=>{let[a,i,o]=t.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(a,i-1,o).getTime()),to:String(new Date(a,i-1,o+1).getTime())});return ae("/api/recordings?"+r.toString())},gr=(e)=>{let t=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return ae("/api/recordings/days?"+t.toString())},Kt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),hr=(e,t,a,i=4)=>ae("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:a,speed:i})}),yt=()=>ae("/api/update/status"),fr=()=>ae("/api/update/check",{method:"POST"}),br=()=>ae("/api/update/apply",{method:"POST"}),kr=(e)=>ae("/api/fs/dirs?path="+encodeURIComponent(e||"")),vr=(e,t)=>ae("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Vt(e,t,a){let i=await Ea(),o=new Set(e.concat([t])),r=new Set(i.cameras===null?o:i.cameras);if(a)r.add(t);else r.delete(t);let s=Array.from(o).every((l)=>r.has(l))?null:Array.from(r);return Ma(Object.assign({},i,{cameras:s}))}var zt=()=>ae("/api/adb"),yr=()=>ae("/api/adb/open",{method:"POST"});var Wt=z.bind(W),He="PointerEvent"in window;function qt({camera:e,hasPtz:t,hasDiag:a,recording:i,paused:o,onOpen:r,onEdit:s,onDelete:l}){let{toast:d,askConfirm:g}=be(ge),c=V(null),y=V(null),m=V(null),u=V(e.name);u.current=e.name;let[p,f]=b({state:"",label:v("Menghubungkan"),msg:""}),[h,T]=b(0),[w,M]=b(!1),[P,U]=b({s:1,x:0,y:0}),[C,R]=b(!1),[k,_]=b(!1),[E,D]=b(null),[I,J]=b(!1),[A,O]=b(!1),le=I||A,oe=V(null),ue=V(null),te=V(null),ye=V(0),ee=V(0),$e=(S,L,q)=>{let G=y.current;if(!G)return{s:S,x:L,y:q};let ce=(S-1)*G.clientWidth/2,Ie=(S-1)*G.clientHeight/2;return{s:S,x:Math.max(-ce,Math.min(ce,L)),y:Math.max(-Ie,Math.min(Ie,q))}},Me=(S)=>{let L=Math.max(1,Math.min(5,Math.round(S*100)/100));if(L===1)U({s:1,x:0,y:0});else U($e(L,P.x,P.y))},we=(S,L,q,G)=>{if(P.s===1||S&&S.closest&&S.closest(".overlay, button"))return!1;return ue.current={id:L,x:q,y:G,vx:P.x,vy:P.y,s:P.s},R(!0),!0},se=(S,L,q)=>{let G=ue.current;if(!G||S!==G.id)return;let ce=G.vx+(L-G.x),Ie=G.vy+(q-G.y);U($e(G.s,ce,Ie))},Z=(S)=>{let L=ue.current;if(!L||S!==L.id)return;ue.current=null,R(!1)},H=(S)=>{if(!we(S.target,S.pointerId,S.clientX,S.clientY))return;S.currentTarget.setPointerCapture(S.pointerId)},X=(S)=>se(S.pointerId,S.clientX,S.clientY),ne=(S)=>Z(S.pointerId),ve=(S)=>{let L=S.touches[0];if(L&&we(S.target,L.identifier,L.clientX,L.clientY))S.preventDefault()},Te=(S)=>{let L=ue.current;if(!L)return;for(let q=0;q<S.touches.length;q++){let G=S.touches[q];if(G.identifier===L.id){S.preventDefault(),se(G.identifier,G.clientX,G.clientY);return}}},Ue=(S)=>{for(let L=0;L<S.changedTouches.length;L++)Z(S.changedTouches[L].identifier)},ze=(S)=>{if(S.button!==0)return;if(!we(S.target,-1,S.clientX,S.clientY))return;S.preventDefault();let L=(G)=>se(-1,G.clientX,G.clientY),q=()=>{window.removeEventListener("mousemove",L),window.removeEventListener("mouseup",q),Z(-1)};window.addEventListener("mousemove",L),window.addEventListener("mouseup",q)},Le=async(S,L)=>{try{let q=await hr(u.current,S,L,4);if(q&&q.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(q.error||v("tidak ada keterangan"))}))}catch(q){let G=q&&q.status?q.message||v("tidak ada keterangan"):v("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(G)}))}},ke=()=>{let S=te.current;if(!S)return;let L=Math.max(0,500-(performance.now()-ye.current));if(te.current=null,D(null),window.clearTimeout(ee.current),L>0)ee.current=window.setTimeout(()=>Le(S,"stop"),L);else Le(S,"stop")},De=(S)=>{if(window.clearTimeout(ee.current),te.current===S)return;if(te.current){let L=te.current;te.current=null,D(null),Le(L,"stop")}te.current=S,ye.current=performance.now(),D(S),Le(S,"start")};B(()=>{let S=()=>ke();window.addEventListener("blur",S);let L=()=>J(bt()===c.current);return document.addEventListener("fullscreenchange",L),document.addEventListener("webkitfullscreenchange",L),()=>{if(window.removeEventListener("blur",S),document.removeEventListener("fullscreenchange",L),document.removeEventListener("webkitfullscreenchange",L),window.clearTimeout(ee.current),te.current){let q=te.current;te.current=null,Le(q,"stop")}}},[]),gn(()=>{if(!A){if(oe.current!==null)window.scrollTo(0,oe.current);oe.current=null;return}let S=(L)=>{if(L.key==="Escape")O(!1)};return document.body.classList.add("cam-full"),document.addEventListener("keydown",S),()=>{document.body.classList.remove("cam-full"),document.removeEventListener("keydown",S)}},[A]);let Ne=()=>{if(k)ke();_(!k)},F=()=>{let S=m.current;if(!S||!S.videoWidth)return;let L=document.createElement("canvas");L.width=S.videoWidth,L.height=S.videoHeight;let q=L.getContext("2d");if(!q)return;q.drawImage(S,0,0),L.toBlob((G)=>{if(!G)return;let ce=document.createElement("a"),Ie=URL.createObjectURL(G),$t="download"in HTMLAnchorElement.prototype;if(ce.href=Ie,ce.download=`${u.current}-${Date.now()}.jpg`,!$t)ce.target="_blank";ce.click(),setTimeout(()=>URL.revokeObjectURL(Ie),$t?1000:1e4)},"image/jpeg",0.9)},j=()=>{let S=c.current;if(!S)return;if(A)O(!1);else if(bt()===S)At();else if(Cn())Bt(S);else oe.current=window.scrollY,O(!0)},Q=async()=>{let S=u.current;if(await g({title:n("Hapus kamera {name}?",{name:S}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await l(S)},re=(S,L,q)=>Wt`<button
    type="button"
    key=${S}
    data-dir=${S}
    class=${E===S?"active":""}
    aria-label=${L}
    onPointerDown=${(G)=>{G.preventDefault(),G.currentTarget.setPointerCapture(G.pointerId),De(S)}}
    onPointerUp=${ke}
    onPointerCancel=${ke}
    onLostPointerCapture=${ke}
    onTouchStart=${He?null:(G)=>{G.preventDefault(),De(S)}}
    onTouchEnd=${He?null:ke}
    onTouchCancel=${He?null:ke}
    onMouseDown=${He?null:(G)=>{if(G.button!==0)return;if(G.preventDefault(),te.current===S)return;De(S);let ce=()=>{window.removeEventListener("mouseup",ce),ke()};window.addEventListener("mouseup",ce)}}
    onKeyDown=${(G)=>{if((G.key==="Enter"||G.key===" ")&&!G.repeat)G.preventDefault(),De(S)}}
    onKeyUp=${(G)=>{if(G.key==="Enter"||G.key===" ")ke()}}
    onBlur=${ke}
  >
    <${Y} name=${q} />
  </button>`,de="cam"+(vt==="mse"?" mse":"")+(le?" is-full":"")+(A?" in-page":"")+(P.s>1?" zoomed":"")+(C?" dragging":"");return Wt`<article class=${de} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${y}
      onPointerDown=${H}
      onPointerMove=${X}
      onPointerUp=${ne}
      onPointerCancel=${ne}
      onTouchStart=${He?null:ve}
      onTouchMove=${He?null:Te}
      onTouchEnd=${He?null:Ue}
      onTouchCancel=${He?null:Ue}
      onMouseDown=${He?null:ze}
    >
      <${jt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!w}
        getName=${()=>u.current}
        paused=${o}
        retry=${h}
        style=${`transform:translate(${P.x}px, ${P.y}px) scale(${P.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(S,L,q)=>f({state:S,label:L,msg:q||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>r(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+p.state}>${n(p.label)}</span>
          <span class="rec" hidden=${!i}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(w?" on":"")}
            aria-label=${w?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(w)}
            title=${n("Suara")}
            onClick=${()=>M(!w)}
          >
            <${Y} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${F}>
            <${Y} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${le?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${j}
          >
            <${Y} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(p.msg?" show":"")}>
        <span class="msg-text">${n(p.msg)}</span>
        <button type="button" class="retry" hidden=${p.state!=="error"} onClick=${()=>T(h+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>Me(P.s-0.25)}>
          <${Y} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>Me(1)}
        >
          ${P.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>Me(P.s+0.25)}>
          <${Y} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" aria-label=${n("Detail")} title=${n("Detail")} onClick=${()=>r(e.name)}>
          <${Y} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${t&&Wt`<button type="button" class="btn ptz-toggle" aria-label="PTZ" title="PTZ" aria-expanded=${String(k)} onClick=${Ne}>
          <${Y} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" aria-label=${n("Ubah")} title=${n("Ubah")} onClick=${()=>s(e.name)}>
          <${Y} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} title=${n("Hapus kamera")} onClick=${Q}>
          <${Y} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${t&&Wt`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!k}>
        ${a&&re("up-left",n("Kiri atas"),"upLeft")}
        ${re("up",n("Atas"),"up")}
        ${a&&re("up-right",n("Kanan atas"),"upRight")}
        ${re("left",n("Kiri"),"left")}
        ${re("right",n("Kanan"),"right")}
        ${a&&re("down-left",n("Kiri bawah"),"downLeft")}
        ${re("down",n("Bawah"),"down")}
        ${a&&re("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var La=z.bind(W),$r=[{value:"",label:v("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function wr(e){if(!e)return v("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return v("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function _r({mode:e,editName:t,editMeta:a,prefill:i,streams:o,onClose:r,onSaved:s,onRenamed:l}){let{toast:d}=be(ge),g=e==="edit"?t||"":"",[c,y]=b({name:g,ip:e==="add"&&i&&i.ip?i.ip:"",user:e==="add"&&i?.user||"",pass:"",url:"",serial:e==="edit"&&a?a.serial:"",record:!0}),[m,u]=b((e==="edit"?a?.vendor:i?.vendor)||""),[p,f]=b({}),[h,T]=b(!1),[w,M]=b(null),[P,U]=b(0),[C,R]=b(!1),[k,_]=b(""),[E,D]=b("preview-state"),[I,J]=b({state:"",label:"",msg:""}),[A,O]=b(!1),[le,oe]=b(!1),[ue,te]=b({text:"",ok:!0}),ye=V(e==="add"&&i&&i.xaddr?i.xaddr:""),ee=V(null);ee.current=w;let $e=V(null),Me=V(null),we=V({});we.current.name=$e.current;let se=(F,j)=>(Q)=>{if(we.current[F]=Q,j)j.current=Q};B(()=>{if($e.current){if($e.current.focus(),g)$e.current.select()}return()=>{if(ee.current&&ee.current.name)Ca(ee.current.name)}},[]);let Z=(F)=>{f((j)=>{if(!(F in j))return j;let Q=Object.assign({},j);return delete Q[F],Q})},H=(F)=>{if(F&&ee.current&&ee.current.name)Ca(ee.current.name);M(null),R(!1),_(""),D("preview-state"),J({state:"",label:"",msg:""})},X=(F,j)=>{if(y((Q)=>{let re=Object.assign({},Q);return re[F]=j,re}),Z(F),ee.current)H(!0)},ne=(F)=>{if(u(F),Z("vendor"),F!=="ezviz")y((j)=>Object.assign({},j,{serial:""}));if(ee.current)H(!0)},ve=(F)=>{let j={},Q=c.name.trim();if(F){let G=wr(Q);if(G)j.name=G}let re=c.ip.trim(),de=c.url.trim(),S=c.serial.trim();if(S&&!/^[A-Za-z0-9_-]{4,64}$/.test(S))j.serial=v("Nomor seri tidak valid.");if(S&&!m)j.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");let L="",q="";if(de.indexOf("rtsp://")===0||de.indexOf("rtsps://")===0)L=de;else if(de.indexOf("/")===0)q=de;else if(de)j.url=v("Alamat video harus diawali rtsp:// atau /.");if(!re&&!L&&!ye.current&&!j.url)j.ip=v("Isi IP kamera atau alamat video kamera.");if(Object.keys(j).length)return{errors:j};return{errors:j,body:{name:Q,ip:re,user:c.user,pass:c.pass,url:L,path:q,xaddr:ye.current,vendor:m,serial:S}}},Te=(F)=>{f(F);let j=Object.keys(F)[0];if(j){let Q=we.current[j];if(Q&&Q.focus)Q.focus()}},Ue=async()=>{te({text:"",ok:!0}),f({});let F=ve(!1);if(Object.keys(F.errors).length){Te(F.errors);return}let j=c.name.trim()||"preview",Q=Object.assign({},F.body,{name:j});H(!0),O(!0),R(!0),_("Menguji koneksi…"),D("preview-state");try{let re=await ar(Q),de={name:re.preview,brand:re.brand||"",model:re.model||""};ee.current=de,M(de),U((L)=>L+1);let S=[de.brand,de.model].filter(Boolean).join(" ");_(S?n("Terhubung: {camera}",{camera:S}):n("Terhubung. Menunggu video…"))}catch(re){D("preview-state error"),_(re.message||v("Gagal menghubungkan."))}finally{O(!1)}},ze=(F,j,Q)=>{if(J({state:F,label:j,msg:Q||""}),F==="live"){let re=ee.current,de=re?[re.brand,re.model].filter(Boolean).join(" "):"";D("preview-state ok"),_(de?n("Terhubung: {camera}",{camera:de}):n("Langsung"))}else if(F==="error")D("preview-state error"),_(Q||v("Gagal menghubungkan."))},Le=async(F)=>{F.preventDefault(),te({text:"",ok:!0});let j=c.name.trim();if(g){let S=wr(j);if(S){Te({name:S});return}let L=c.serial.trim(),q={};if(L&&!/^[A-Za-z0-9_-]{4,64}$/.test(L))q.serial=v("Nomor seri tidak valid.");if(L&&!m)q.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(q).length){Te(q);return}let G=m!==(a?.vendor||"")||L!==(a?.serial||"");if(j===g&&!G){r();return}oe(!0);try{await rr(g,j,m,L);let ce=g;r(),d(j===g?n("Kamera {name} diperbarui",{name:j}):n("Kamera {old} diubah menjadi {name}",{old:ce,name:j})),l(ce,j)}catch(ce){te({text:ce.message||v("Gagal menyimpan."),ok:!1})}finally{oe(!1)}return}f({});let Q=ve(!0);if(Object.keys(Q.errors).length){Te(Q.errors);return}oe(!0);let re=ee.current?Object.assign({},Q.body,{preview:ee.current.name}):Q.body,de=c.record;try{let S=await nr(re),L=[S.brand,S.model].filter(Boolean).join(" "),q="";try{await Vt(Object.keys(o),j,de)}catch(G){q=G.message||v("tidak ada keterangan")}if(H(!0),r(),s(j),d(L?n("Kamera {name} ditambahkan ({camera})",{name:j,camera:L}):n("Kamera {name} ditambahkan",{name:j})),q)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(q)}))}catch(S){if(E.indexOf("error")>=0)_(""),D("preview-state"),R(!1),M(null);te({text:S.message||v("Gagal menyimpan."),ok:!1})}finally{oe(!1)}},ke=m==="ezviz",De=m==="v380"?n("Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380."):m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:($r.find((F)=>F.value===m)||{label:m}).label}):"",Ne=(F)=>La`<span class="field-error" data-error-for=${F} hidden=${!p[F]}>${n(p[F]||"")}</span>`;return La`<${Xe} onClose=${()=>{H(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${g?"editing":""} novalidate onSubmit=${Le}>
      <div class="dialog-head">
        <h2 id="addTitle">${g?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{H(!0),r()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>${n("Nama kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${se("name",$e)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${p.name?"invalid":null}
            value=${c.name}
            onInput=${(F)=>X("name",F.currentTarget.value)}
          />
          ${Ne("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${nt}
            value=${m}
            options=${$r.map((F)=>({value:F.value,label:n(F.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${ne}
          />
          <span class="field-hint" id="vendorHint" hidden=${!De}>${De}</span>
          ${Ne("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!ke}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${se("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(F)=>X("serial",F.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${Ne("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${se("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${p.ip?"invalid":null}
            value=${c.ip}
            onInput=${(F)=>X("ip",F.currentTarget.value)}
          />
          ${Ne("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${se("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(F)=>X("user",F.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${se("pass")}
              name="pass"
              type=${h?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(F)=>X("pass",F.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(h)}
              title=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{T(!h),window.setTimeout(()=>{if(we.current.pass)we.current.pass.focus()},0)}}
            >
              <${Dt} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${se("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${p.url?"invalid":null}
            value=${c.url}
            onInput=${(F)=>X("url",F.currentTarget.value)}
          />
          ${Ne("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(F)=>y((j)=>Object.assign({},j,{record:F.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!C}>
        <div id="previewMount">
          ${w&&La`<div class="preview-cam">
            <${jt}
              videoRef=${Me}
              streamKey=${P}
              getName=${()=>ee.current?ee.current.name:""}
              retry=${P}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${ze}
            />
            <span class=${"state "+I.state} hidden=${!I.label}>${n(I.label)}</span>
            <div class=${"msg"+(I.msg?" show":"")}>
              <span class="msg-text">${n(I.msg)}</span>
              <button type="button" class="retry" hidden=${I.state!=="error"} onClick=${Ue}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${E} role="status" aria-live="polite">${n(k)}</p>
      </div>
      <p id="addResult" class=${"result "+(ue.ok?"ok":"error")} role="status" hidden=${!ue.text}>
        ${n(ue.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{H(!0),r()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${A} onClick=${Ue}>
          ${A?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${le}>
          ${le?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Jt=z.bind(W),Tr=7;function xi(e,t){if(t<=Tr)return Array.from({length:t},(a,i)=>i+1);if(e<=4)return[1,2,3,4,5,0,t];if(e>=t-3)return[1,0,t-4,t-3,t-2,t-1,t];return[1,0,e-1,e,e+1,0,t]}function Sr({page:e,pages:t,onPage:a}){let i=(o)=>{o.preventDefault();let r=o.currentTarget.elements.namedItem("page"),s=Math.floor(Number(r.value));if(r.value="",s>=1)a(Math.min(s,t))};return Jt`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
    <div class="pager-row">
      <button type="button" class="pager-btn" aria-label=${n("Halaman sebelumnya")} disabled=${e===1} onClick=${()=>a(e-1)}>‹</button>
      ${xi(e,t).map((o,r)=>o?Jt`<button
              key=${o}
              type="button"
              class=${"pager-btn"+(o===e?" active":"")}
              aria-label=${n("Halaman {page}",{page:o})}
              aria-current=${o===e?"page":void 0}
              onClick=${()=>a(o)}
            >
              ${o}
            </button>`:Jt`<span key=${"gap"+r} class="pager-gap" aria-hidden="true">…</span>`)}
      <button type="button" class="pager-btn" aria-label=${n("Halaman berikutnya")} disabled=${e===t} onClick=${()=>a(e+1)}>›</button>
    </div>
    ${t>Tr&&Jt`<form class="pager-jump" onSubmit=${i}>
      <label>${n("Ke halaman")} <input name="page" type="number" inputmode="numeric" min="1" max=${t} required /></label>
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>`}
  </nav>`}var Ve=z.bind(W),Zt=15,Qe={hour:"",page:1};function Pr(e){let t=e.get("hour")||"",a=e.get("page")||"";return{hour:/^([01]\d|2[0-3])$/.test(t)?t:"",page:/^[1-9]\d{0,4}$/.test(a)?Number(a):1}}function Yt(e,{hour:t,page:a}){if(t)e.set("hour",t);if(a>1)e.set("page",String(a))}function Ci(e){let t=new Date(e.startedAt).getHours(),a=new Date(e.endedAt).getHours(),i=[t];for(let o=t+1;o<=(a<t?23:a);o++)i.push(o);return i}function Xt({segments:e,loading:t,error:a,activeId:i,showCamera:o,position:r,onPosition:s,onPick:l}){let{hour:d,page:g}=r,c=at(()=>{let f=new Map;for(let h of e)for(let T of Ci(h)){let w=String(T).padStart(2,"0"),M=f.get(w);if(M)M.push(h);else f.set(w,[h])}return f},[e]);if(t)return Ve`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(a)return Ve`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(a)})}</p>`;if(!e.length)return Ve`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let y=c.get(d)||e,m=Math.ceil(y.length/Zt),u=Math.min(g,m),p=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((f)=>({value:f,label:`${f}:00–${f}:59 (${c.get(f).length})`})));return Ve`<${Be}>
    ${e.length>Zt&&Ve`<div class="rec-hour">
      <${nt}
        value=${c.has(d)?d:""}
        options=${p}
        ariaLabel=${n("Pilih jam")}
        onChange=${(f)=>s({hour:f,page:1})}
      />
    </div>`}
    <ul class="rec-list" key=${d+"/"+u}>
      ${y.slice((u-1)*Zt,u*Zt).map((f)=>Ve`<li key=${f.id} class=${i===f.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(i===f.id?" active":"")}
            onClick=${()=>l(f)}
          >
            ${o&&Ve`<span class="rec-cam" title=${f.camera}>${f.camera}</span>`}
            <span class="rec-when">
              <span class="rec-range">${Oe(f.startedAt)}–${Oe(f.endedAt)}</span>
              <span class="rec-size">${Ce(f.bytes)}</span>
            </span>
          </button>
          <a class="rec-dl" href=${`/api/recordings/file?id=${f.id}&dl=1`}>${n("Unduh")}</a>
        </li>`)}
    </ul>
    ${m>1&&Ve`<${Sr} page=${u} pages=${m} onPage=${(f)=>s({hour:d,page:f})} />`}
  <//>`}var Ei=z.bind(W);function Qt(e,t){let[a,i]=b(null);return B(()=>{let o=!0;return gr(e).then((r)=>o&&i(r.days||[])).catch(()=>o&&i(null)),()=>{o=!1}},[e,t]),a}var xr=(e)=>{let[t,a,i]=e.split("-").map(Number);return new Date(t,a-1,i).toLocaleDateString(Lt(),{day:"numeric",month:"short",year:"numeric"})};function ea({days:e}){if(!e||!e.length)return null;let t=xr(e[0]),a=xr(e[e.length-1]);return Ei`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:t}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:t,to:a,count:e.length})}
  </p>`}var Ra=z.bind(W),ta="PointerEvent"in window;function Cr(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function aa({src:e,label:t,variant:a,onBackLive:i,onClose:o,toast:r}){let s=V(null),l=V(null),d=V(null),g=V(!1),[c,y]=b(!1),[m,u]=b(!1),[p,f]=b({text:"0:00 / 0:00",seek:0}),h=V(r);h.current=r,B(()=>{let k=l.current;if(!k||!e)return;k.muted=!1,u(!1),k.src=e,g.current=!1,f({text:"0:00 / 0:00",seek:0}),k.play().catch(()=>{});let _=()=>y(!k.paused),E=()=>u(k.muted),D=()=>{let J=`${Cr(k.currentTime)} / ${Cr(k.duration)}`;if(!g.current&&Number.isFinite(k.duration)&&k.duration>0){let A=Math.round(k.currentTime/k.duration*1000);f({text:J,seek:A})}else f((A)=>({text:J,seek:A.seek}))},I=()=>{let J=k.error&&k.error.code;if(J&&h.current)h.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:J}))};return k.addEventListener("play",_),k.addEventListener("pause",_),k.addEventListener("timeupdate",D),k.addEventListener("loadedmetadata",D),k.addEventListener("durationchange",D),k.addEventListener("volumechange",E),k.addEventListener("error",I),_(),E(),D(),()=>{k.removeEventListener("play",_),k.removeEventListener("pause",_),k.removeEventListener("timeupdate",D),k.removeEventListener("loadedmetadata",D),k.removeEventListener("durationchange",D),k.removeEventListener("volumechange",E),k.removeEventListener("error",I),k.pause(),k.removeAttribute("src"),k.load()}},[e]);let T=()=>{let k=l.current;if(!k)return;if(k.paused)k.play().catch(()=>{});else k.pause()},w=()=>{let k=l.current;if(!k)return;k.muted=!k.muted,u(k.muted)},M=()=>{if(bt()){At();return}let k=s.current&&s.current.closest(".cam-playback")||s.current;if(k)Bt(k)},P=()=>{g.current=!0},U=(k)=>{let _=l.current,E=Number(k.currentTarget.value);if(f((D)=>({text:D.text,seek:E})),_&&Number.isFinite(_.duration)&&_.duration>0)_.currentTime=E/1000*_.duration},C=()=>{g.current=!1},R=Ra`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${P}
    onInput=${U}
    onPointerUp=${C}
    onPointerCancel=${C}
    onTouchStart=${ta?null:P}
    onTouchEnd=${ta?null:C}
    onTouchCancel=${ta?null:C}
    onMouseDown=${ta?null:()=>{P();let k=()=>{window.removeEventListener("mouseup",k),C()};window.addEventListener("mouseup",k)}}
    onBlur=${C}
  />`;if(a==="cam")return Ra`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${w}
            >
              <${Y} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${M}>
              <${Y} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${T}>
          <${Y} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${R}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return Ra`<div class="player" ref=${s}>
    <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${T}>
        <${Y} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
      ${R}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${w}
      >
        <${Y} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${M}>
        <${Y} name="full" />
      </button>
    </div>
  </div>`}var Ba=z.bind(W);function Er({camera:e,hasPtz:t,hasDiag:a,paused:i,streams:o,initialDate:r="",initialPosition:s=Qe,recStatus:l,refreshStatus:d,recVersion:g,onBack:c,onEdit:y,onDelete:m}){let{toast:u}=be(ge),[p,f]=b(r||xe()),[h,T]=b(s),[w,M]=b([]),[P,U]=b(!0),[C,R]=b(""),[k,_]=b(null),[E,D]=b(null),I=Qt(e.name,`${g}/${p}/${w.length>0}`),J=V(null);B(()=>{f(r||xe()),T(s)},[s]),B(()=>{let H=new URLSearchParams({date:p||xe()});Yt(H,h);let X=`#/cam/${e.name}?${H.toString()}`;if(location.hash!==X)history.replaceState(null,"",X)},[e.name,p,h]);let A=l&&l.cameras?l.cameras[e.name]:void 0,O=!!A&&A.state==="recording",le=!l||!l.settings?!0:l.settings.cameras===null||l.settings.cameras.indexOf(e.name)>=0,[oe,ue]=b(le);B(()=>{ue(le)},[le,e.name]);let te=!!(l&&l.cameras),ye=!1,ee="",$e="rec-note";if(te)if(A&&A.state==="recording")ye=!1;else if(A&&A.state==="connecting")ye=!0,ee=n("Menghubungkan perekam…");else if(A&&A.state==="error")ye=!0,ee=n("Rekaman gagal: {reason}",{reason:n(A.error||v("tidak ada keterangan"))}),$e="rec-note error";else ye=!0,ee=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");B(()=>{let H=!0,X=async(ve=!1)=>{if(!ve)U(!0),R("");try{let Te=await Gt(e.name,p||xe());if(!H)return;M(Te.segments||[])}catch(Te){if(!H||ve)return;M([]),R(Te.message||v("tidak ada keterangan"))}finally{if(H&&!ve)U(!1)}};X();let ne=rt(()=>{X(!0)});return()=>{H=!1,ne()}},[e.name,p,g]),B(()=>{if(A&&A.state==="connecting"){let H=setTimeout(()=>d(),1000);return()=>clearTimeout(H)}},[l,e.name]),B(()=>{if(E&&J.current){let H=J.current.getBoundingClientRect(),X=window.innerHeight||document.documentElement.clientHeight,ne=0;if(H.top<0)ne=H.top;else if(H.bottom>X)ne=Math.min(H.bottom-X,H.top);if(ne)window.scrollBy(0,ne)}},[E]);let Me=(H)=>{D(null),_(null),f(H),T(Qe)},we=(H)=>{_(H.id),D(H)},se=()=>{D(null),_(null),d()},Z=async(H)=>{let X=H.currentTarget.checked;ue(X);try{await Vt(o,e.name,X),u(n(X?v("Rekaman {name} diaktifkan"):v("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(ne){ue(!X),u(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(ne.message||v("tidak ada keterangan"))}))}};return Ba`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${c}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!O}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!E}>
          ${!E&&Ba`<${qt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${a}
            recording=${O}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${y}
            onDelete=${m}
          />`}
        </div>
        ${E&&Ba`<div ref=${J}>
          <${aa}
            key=${E.id}
            src=${Kt(E.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Oe(E.startedAt),to:Oe(E.endedAt)})}
            onBackLive=${se}
            toast=${u}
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
                checked=${oe}
                onChange=${Z}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${It} value=${p} ariaLabel=${n("Pilih tanggal")} days=${I} onChange=${Me} />
          </div>
        </div>
        <${ea} days=${I} />
        <p id="camRecNote" class=${$e} hidden=${!ye}>${ee}</p>
        <${Xt}
          segments=${w}
          loading=${P}
          error=${C}
          activeId=${k}
          showCamera=${!1}
          position=${h}
          onPosition=${T}
          onPick=${we}
        />
      </div>
    </div>
  </section>`}var Aa=z.bind(W);function Mr({streams:e,streamsReady:t=!0,initialCamera:a="",initialDate:i="",initialPosition:o=Qe,recVersion:r,onBack:s,onOpenSettings:l}){let{toast:d}=be(ge),[g,c]=b(a),[y,m]=b(i||xe()),[u,p]=b(o),[f,h]=b([]),[T,w]=b(!0),[M,P]=b(""),[U,C]=b(null),[R,k]=b(null),_=Qt(g,`${r}/${y}/${f.length>0}`),E=[{value:"",label:n("Semua kamera")}].concat(e.map((O)=>({value:O,label:O}))),D=e.join("|");B(()=>{c(a),m(i||xe()),p(o)},[o]),B(()=>{if(!t||!g)return;if(e.indexOf(g)<0)c("")},[t,D,g]),B(()=>{let O=new URLSearchParams;if(g)O.set("camera",g);O.set("date",y||xe()),Yt(O,u);let le=`#/rekaman?${O.toString()}`;if(location.hash!==le)history.replaceState(null,"",le)},[g,y,u]),B(()=>{k(null),C(null);let O=!0,le=async(ue=!1)=>{if(!ue)w(!0),P("");try{let te=await Gt(g,y||xe());if(!O)return;h(te.segments||[])}catch(te){if(!O||ue)return;h([]),P(te.message||v("tidak ada keterangan"))}finally{if(O&&!ue)w(!1)}};le();let oe=rt(()=>{le(!0)});return()=>{O=!1,oe()}},[g,y,r]);let I=(O)=>{c(O),p(Qe)},J=(O)=>{m(O),p(Qe)},A=(O)=>{C(O.id),k(O)};return Aa`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${s}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${l}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${nt} value=${g} options=${E} ariaLabel=${n("Kamera")} onChange=${I} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${It} value=${y} ariaLabel=${n("Pilih tanggal")} days=${_} onChange=${J} />
          </div>
        </div>
        <${ea} days=${_} />
        <${Xt}
          segments=${f}
          loading=${T}
          error=${M}
          activeId=${U}
          showCamera=${!g}
          position=${u}
          onPosition=${p}
          onPick=${A}
        />
      </div>
      <div class=${"rec-right"+(R?" has-player":"")}>
        ${R?Aa`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Oe(R.startedAt),to:Oe(R.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{k(null),C(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${aa}
                key=${R.id}
                src=${Kt(R.id,!1)}
                variant="page"
                toast=${d}
              />`:Aa`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var na=z.bind(W),Lr={status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Rr({scan:e,onScan:t,onClose:a,onAdd:i}){let{status:o,statusError:r,devices:s,scanning:l}=e;return na`<${Xe} onClose=${a} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let g=[d.v380?`V380, ID ${d.v380}`:d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return na`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${g}</span>
          </div>
          ${d.existing?na`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:na`<button
                type="button"
                class="btn"
                onClick=${()=>i(d.v380?{ip:d.ip,vendor:"v380",user:String(d.v380)}:{ip:d.ip,xaddr:d.onvif?d.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${l} onClick=${t}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${a}>${n("Tutup")}</button>
    </div>
  <//>`}var Da=z.bind(W);function Br(){let[e,t]=b(null),[a,i]=b(!1),[o,r]=b("");B(()=>{zt().then(t).catch(()=>t({}))},[]);let s=async()=>{i(!0),r("");try{await yr(),t({supported:!0,open:!0})}catch(l){r(l.message||v("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{i(!1)}};if(!e)return null;if(!e.supported)return Da`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return Da`<div id="adbPanel" class="settings-panel">
    <div class="upd-row">
      <div class="upd-info">
        <span class="upd-title">${n("Akses ADB")}</span>
        <span class="upd-state" role="status">
          ${a?n("Layar TV akan menampilkan menu Pengaturan selama beberapa detik."):e.open?n("Terbuka di {address}",{address:`${location.hostname}:5555`}):n("Tertutup")}
        </span>
        <span class="upd-checked">${n("Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.")}</span>
      </div>
      <div class="upd-actions">
        <button type="button" class="btn primary" disabled=${a||e.open} onClick=${s}>
          ${a?n("Membuka…"):e.open?n("ADB sudah terbuka"):n("Buka ADB")}
        </button>
      </div>
    </div>
    ${o&&Da`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Fe=z.bind(W),Mi=[{label:v("Kertas"),value:""},{label:v("Hangat"),value:"#F5F0E6"},{label:v("Sejuk"),value:"#EDF3F8"},{label:v("Mawar"),value:"#F7EEF1"},{label:v("Gelap"),value:"#1F2933"}],Ia=/^#[0-9A-Fa-f]{6}$/;function Ar({branding:e,contentOnly:t}){let a=Ee(e);return Fe`<div
    class=${"brand-bg"+(a.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${Rn(a)}
    aria-hidden="true"
  ></div>`}function Dr({branding:e,onSaved:t}){let{toast:a,askConfirm:i}=be(ge),o=Ee(e),[r,s]=b(o.name),[l,d]=b(o.label),[g,c]=b(o.backgroundColor),[y,m]=b({}),[u,p]=b(""),[f,h]=b(!1),[T,w]=b(!1),[M,P]=b(null),[U,C]=b(""),[R,k]=b(""),[_,E]=b(!1),D=V(null),I=V("");B(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),h(!1),P(null),C(""),k(""),E(!1),I.current)URL.revokeObjectURL(I.current),I.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),B(()=>()=>{if(I.current)URL.revokeObjectURL(I.current)},[]);let J=o.hasImage&&!_,A=R||(J?ya(o):""),O=Ia.test(g.trim())?g.trim().toUpperCase():kt,le=`--brand-preview-color:${O};${A?`--brand-preview-image:url("${A}")`:""}`,oe=(Z)=>m((H)=>H[Z]?Object.assign({},H,{[Z]:""}):H),ue=()=>{let Z={},H=r.trim(),X=l.trim(),ne=g.trim().toUpperCase();if(!H)Z.name=v("Nama aplikasi wajib diisi.");else if(Array.from(H).length>ka)Z.name=v("Nama aplikasi maksimal 24 karakter.");if(Array.from(X).length>va)Z.label=v("Label lokasi maksimal 40 karakter.");if(ne&&!Ia.test(ne))Z.color=v("Warna latar harus format #RRGGBB.");return Z},te=()=>{if(I.current)URL.revokeObjectURL(I.current),I.current=""},ye=async(Z)=>{let H=Z.currentTarget,X=H.files&&H.files[0];if(H.value="",!X)return;oe("image");try{let ne=await An(X,Ia.test(g.trim())?g.trim():kt);te();let ve=URL.createObjectURL(ne);I.current=ve,P(ne),C(X.name),k(ve),E(!1)}catch(ne){m((ve)=>Object.assign({},ve,{image:ne.message||v("Gambar gagal diproses.")}))}},ee=()=>{if(te(),P(null),C(""),k(""),o.hasImage)E(!0);oe("image")},$e=async()=>{let Z=ue();if(m(Z),Object.keys(Z).some((H)=>Z[H]))return;w(!0),p(""),h(!1);try{if(M)await dr(M,M.type||"image/jpeg");else if(_&&o.hasImage)await ur();let H=await sr({name:r.trim(),label:l.trim(),backgroundColor:g.trim().toUpperCase()});te(),P(null),C(""),k(""),E(!1),t(H),a(n("Tampilan disimpan"))}catch(H){p(H.message||v("Gagal menyimpan tampilan.")),h(!0)}finally{w(!1)}},Me=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;w(!0),p(""),h(!1);try{let H=await lr();te(),P(null),C(""),k(""),E(!1),t(H),a(n("Tampilan dikembalikan ke default"))}catch(H){p(H.message||v("Gagal mengembalikan tampilan.")),h(!0)}finally{w(!1)}},we=r.trim()||"Sawang",se=l.trim();return Fe`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${ka}
            autocomplete="off"
            class=${y.name?"invalid":""}
            value=${r}
            onInput=${(Z)=>{s(Z.currentTarget.value),oe("name")}}
          />
          ${y.name&&Fe`<span class="field-error" role="alert">${n(y.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${va}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${y.label?"invalid":""}
            value=${l}
            onInput=${(Z)=>{d(Z.currentTarget.value),oe("label")}}
          />
          ${y.label&&Fe`<span class="field-error" role="alert">${n(y.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Mi.map((Z)=>Fe`<button
                key=${Z.value||"default"}
                type="button"
                class=${"brand-swatch"+(g.trim().toUpperCase()===Z.value?" active":"")}
                style=${`background:${Z.value||kt};color:${Z.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(g.trim().toUpperCase()===Z.value)}
                title=${n(Z.label)}
                onClick=${()=>{c(Z.value),oe("color")}}
              ><span>${n(Z.label)}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${y.color?"invalid":""}
            value=${g}
            onInput=${(Z)=>{c(Z.currentTarget.value),oe("color")}}
          />
          ${y.color&&Fe`<span class="field-error" role="alert">${n(y.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${D}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${ye}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${T} onClick=${()=>D.current&&D.current.click()}>
              ${A?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${A&&Fe`<button type="button" class="btn del" disabled=${T} onClick=${ee}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${U||(J?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${y.image&&Fe`<span class="field-error" role="alert">${n(y.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(f?" error":"")} role="status" aria-live="polite">${n(u)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${T} onClick=${Me}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${T} onClick=${$e}>
            ${T?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(A?" has-image":"")} style=${le}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${Y} name="brand" />
                <span class="brand-text">
                  <strong>${we}</strong>
                  ${se&&Fe`<small>${se}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${O}`}></span>
                <span>${O}</span>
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
  </div>`}var Li=z.bind(W);function Ir({hasPassword:e,onSaved:t}){let{toast:a}=be(ge),[i,o]=b(""),[r,s]=b(""),[l,d]=b(""),[g,c]=b(""),[y,m]=b(!0),[u,p]=b(!1),[f,h]=b(!1);return Li`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(w)=>{if(w.preventDefault(),c(""),e&&!f&&!i){c(v("Kata sandi saat ini belum diisi.")),m(!1);return}if(r.length<6){c(v("Kata sandi minimal 6 karakter.")),m(!1);return}if(r!==l){c(v("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await Xn(f?"":i,r,f),o(""),s(""),d(""),h(!1),a(n("Kata sandi diperbarui")),t()}catch(M){c(M.message||v("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||f}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${i}
            onInput=${(w)=>o(w.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{h(!f),c("")}}>
            ${f?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!f}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
        </div>
        <label class="wide">
          ${n("Kata sandi baru")}
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${r}
            onInput=${(w)=>s(w.currentTarget.value)}
          />
        </label>
        <label class="wide">
          ${n("Ulangi kata sandi baru")}
          <input
            name="confirm"
            type="password"
            autocomplete="new-password"
            required
            value=${l}
            onInput=${(w)=>d(w.currentTarget.value)}
          />
        </label>
      </div>
      <p id="passMsg" class=${"result "+(y?"ok":"error")} role="status" hidden=${!g}>${n(g)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${u}>
          ${u?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var et=z.bind(W);function Ur({initialPath:e,onClose:t,onChoose:a}){let[i,o]=b(""),[r,s]=b(null),[l,d]=b([]),[g,c]=b([]),[y,m]=b(""),[u,p]=b(""),[f,h]=b(""),[T,w]=b(!1),[M,P]=b(!0),U=async(k)=>{h(""),w(!1),P(!0);try{let _=await kr(k||"");o(_.path),s(_.parent),m(_.path),c(_.shortcuts||[]),d(_.dirs||[]),p("")}catch(_){d([]),h(_.message||v("Gagal membuka folder.")),w(!0)}finally{P(!1)}};B(()=>{U(e||"")},[]);let C=async()=>{let k=u.trim();if(!k){h(v("Nama folder belum diisi.")),w(!0);return}try{let _=await vr(i,k);await U(_.path)}catch(_){h(_.message||v("Gagal membuat folder.")),w(!0)}},R=(k,_,E)=>et`<li key=${k}>
      <button type="button" onClick=${_}>
        <span>${k}</span>
        ${E&&et`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return et`<${Xe} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(k)=>{k.preventDefault(),U(y.trim())}}
    >
      <input
        value=${y}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(k)=>m(k.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${g.map((k)=>et`<button key=${k.path} type="button" class="btn" onClick=${()=>U(k.path)}>${k.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${M?et`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:et`
            ${r?R("..",()=>U(r)):null}
            ${l.map((k)=>R(k.name,()=>U(k.path),!k.writable))}
            ${!r&&!l.length?et`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${u}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(k)=>p(k.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${C}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(T?" error":"")} role="status" aria-live="polite">${n(f)}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>${n("Batal")}</button>
      <button
        type="button"
        class="btn primary"
        onClick=${()=>{if(i)a(i);t()}}
      >
        ${n("Pilih folder ini")}
      </button>
    </div>
  <//>`}var Ae=z.bind(W),Ri=536870912,Bi=6;function Nr({streams:e,version:t}){let{toast:a,askConfirm:i}=be(ge),[o,r]=b(""),[s,l]=b(0),[d,g]=b(null),[c,y]=b("");B(()=>{let C=!0,R=()=>mr().then((_)=>{if(!C)return;g(_),y("")}).catch((_)=>{if(C)y(_.message||v("Gagal memuat pemakaian penyimpanan."))});R();let k=rt(R);return()=>{C=!1,k()}},[t,s]);let m=async(C,R)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:C}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Ce(R)}),ok:n("Hapus rekaman")}))return;r(C);try{await pr(C),a(n("Rekaman {name} dihapus",{name:C}))}catch(_){a(n("Gagal menghapus rekaman: {reason}",{reason:n(_.message||v("tidak ada keterangan"))}))}finally{r(""),l((_)=>_+1)}};if(!d&&!c)return null;let u=d?d.totalBytes:0,p=d?d.limitBytes:0,f=`${Math.round(p/1e9)} GB`,h=Math.max(0,p-u),T=d&&d.disk?Math.max(0,d.disk.free-Ri):h,w=Math.min(h,T),M=p>0?u/p*100:0,P=u>0&&M<1?"<1%":`${Math.min(100,Math.round(M))}%`,U=(C)=>`usage-c${C%Bi}`;return Ae`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Ae`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Ae`<div class="usage-body">
      <p class="usage-total">
        <strong>${Ce(u)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:f,percent:P})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((C,R)=>Ae`<span
            key=${C.name}
            class=${U(R)}
            style=${`width:${p>0?Math.min(100,C.bytes/p*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((C,R)=>Ae`<li key=${C.name}>
            <i class=${"usage-dot "+U(R)}></i>
            <span class="usage-name">
              ${e.indexOf(C.name)>=0?n("Rekaman {name}",{name:C.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:C.name})}
            </span>
            ${e.indexOf(C.name)<0&&Ae`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(C.name,C.bytes)}>
              ${o===C.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Ce(C.bytes)}</span>
          </li>`)}
        ${d.folderOk&&Ae`<li key="left">
          <i class="usage-dot"></i>
          <span class="usage-name">${n("Ruang tersisa untuk rekaman")}</span>
          <span class="usage-size">${Ce(w)}</span>
        </li>`}
      </ul>
      ${d.folderOk&&Ae`<p class="usage-note">${n("Rekaman terlama otomatis dihapus saat penyimpanan penuh.")}</p>`}
      ${d.disk&&Ae`<p class="usage-note">
        ${n("Disk tempat rekaman: {free} kosong dari kapasitas {total}.",{free:Ce(d.disk.free),total:Ce(d.disk.total)})}
        ${T<h&&Ae` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:f})}`}
      </p>`}
      ${!d.folderOk&&Ae`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var ra=z.bind(W);function Or({streams:e,onSaved:t}){let{toast:a}=be(ge),[i,o]=b(""),[r,s]=b("7"),[l,d]=b("30"),[g,c]=b("1"),[y,m]=b(new Set(e)),[u,p]=b(!0),[f,h]=b(!0),[T,w]=b(""),[M,P]=b(!1),[U,C]=b(!1),[R,k]=b(!1),[_,E]=b(0),D=e.join("|");B(()=>{let A=!0;return Ea().then((O)=>{if(!A)return;o(O.dir||""),s(String(O.maxDays||7)),d(String(O.maxGB||30)),c(String(O.segmentMinutes||1)),p(O.cameras===null),m(new Set(O.cameras===null?e:O.cameras||[]))}).catch((O)=>{if(!A)return;w(O.message||v("Gagal memuat setelan rekaman.")),P(!0)}).finally(()=>{if(A)h(!1)}),()=>{A=!1}},[]),B(()=>{if(!u)return;m(new Set(D?D.split("|"):[]))},[D,u]);let I=(A,O)=>{p(!1),m((le)=>{let oe=new Set(le);if(O)oe.add(A);else oe.delete(A);return oe})},J=async()=>{w(""),P(!1);let A=e.every((O)=>y.has(O))?null:Array.from(y);C(!0);try{await Ma({dir:i.trim(),maxDays:Number(r),maxGB:Number(l),segmentMinutes:Number(g),cameras:A}),a(n("Setelan rekaman disimpan")),E((O)=>O+1),t()}catch(O){w(O.message||v("Gagal menyimpan setelan rekaman.")),P(!0)}finally{C(!1)}};return ra`<div id="recSettingsPage">
    <${Nr} streams=${e} version=${_} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${f||U} onClick=${()=>k(!0)}>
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
            onInput=${(A)=>s(A.currentTarget.value)}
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
            value=${l}
            onInput=${(A)=>d(A.currentTarget.value)}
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
            value=${g}
            onInput=${(A)=>c(A.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((A)=>ra`<label key=${A}>
              <input
                type="checkbox"
                value=${A}
                checked=${y.has(A)}
                onChange=${(O)=>I(A,O.currentTarget.checked)}
              />
              ${A}
            </label>`)}
          ${!e.length&&ra`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(M?" error":"")} role="status" aria-live="polite">${n(T)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${f||U} onClick=${J}>
          ${U?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${R&&ra`<${Ur}
      initialPath=${i}
      onClose=${()=>k(!1)}
      onChoose=${(A)=>o(A)}
    />`}
  </div>`}var Ua=z.bind(W),Ai=[v("Unduh pembaruan"),v("Periksa berkas"),v("Pasang")],Di=60000;function Hr({status:e,done:t}){let a=t?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,o=e.progress||0,r=i?Math.min(100,Math.round(o/i*100)):0,[s,l]=b(!1);B(()=>{if(l(!1),a!==2)return;let y=window.setTimeout(()=>l(!0),Di);return()=>window.clearTimeout(y)},[a]);let d=e.latest,g=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][a],c=[i?n("{done} dari {total}",{done:Ce(o),total:Ce(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][a];return Ua`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${g}</span>
      ${a===0&&i?Ua`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Ai.map((y,m)=>{let u=m<a?"done":m===a?"active":"",p=m===0&&a===0&&i>0;return Ua`<li key=${y} class=${u} aria-current=${u==="active"?"step":null}>
          <span
            class=${"upd-track"+(u==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?r:null}
            aria-label=${p?n(y):null}
          ><span style=${p?`width:${r}%`:null}></span></span>
          <span class="upd-step">${u==="done"?"✓ ":""}${n(y)}</span>
        </li>`})}
    </ol>
  </div>`}var it=z.bind(W),Ii=(e)=>new Date(e*1000).toLocaleString(Lt(),{dateStyle:"long",timeStyle:"short"}),Ui=500;function Fr(){let{askConfirm:e}=be(ge),[t,a]=b(null),[i,o]=b(!1),[r,s]=b(""),[l,d]=b(""),[g,c]=b(!1);B(()=>{yt().then((p)=>{if(a(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),B(()=>{if(!l)return;let p=0,f=!0,h=async()=>{try{let{version:T}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!f)return;if(T!==l){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let w=await yt();if(!f)return;if(w.state==="error"){a(w),s(w.error||v("Pembaruan gagal. Coba lagi.")),d("");return}if(w.state!=="idle")a(w)}catch(T){if(!f)return;a((w)=>w&&(w.state==="verifying"||!!w.total&&w.progress===w.total)?Object.assign({},w,{state:"restarting"}):w)}p=window.setTimeout(h,Ui)};return h(),()=>{f=!1,window.clearTimeout(p)}},[l]);let y=async()=>{o(!0),s("");try{a(await fr())}catch(p){s(p.message||v("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!t)return;if(!await e({title:n("Perbarui ke {version}?",{version:t.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{a(await br()),d(t.current)}catch(f){s(f.message||v("Pembaruan gagal. Coba lagi."))}};if(!t)return null;if(!t.supported)return it`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return it`<div class="settings-panel">
      ${!!l?it`<${Hr} status=${t} done=${g} />`:it`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${t.updateAvailable?n("Sawang {version} tersedia",{version:t.latest}):`Sawang ${t.current}`}
              </span>
              <span class="upd-state">
                ${t.updateAvailable?n("Versi terpasang: {version}",{version:t.current}):t.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${t.checkedAt?it`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Ii(t.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${y}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${t.updateAvailable&&it`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:t.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>`}var Se=z.bind(W),Na=[{id:"recording",path:"rekaman",icon:"recordings",label:v("Rekaman"),note:v("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:v("Tampilan"),note:v("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:v("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:v("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:v("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:v("ADB"),note:""}];function Gr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let t=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return t&&{tab:Na.find((a)=>a.path===t[1])?.id}}function jr({name:e,legend:t,options:a,value:i,onChange:o}){return Se`<div class="settings-panel choice" role="radiogroup" aria-label=${t}>
    <span class="field-label">${t}</span>
    ${a.map((r)=>Se`<label key=${r.value} lang=${e==="lang"?r.value:void 0}>
        <input type="radio" name=${e} value=${r.value} checked=${i===r.value} onChange=${()=>o(r.value)} />
        <span>${r.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function Kr({tab:e,streams:t,branding:a,theme:i,auth:o,updateSupported:r,updateBadge:s,onRecordingSaved:l,onBrandingSaved:d,onTheme:g,onLang:c,onPasswordSaved:y}){let[m,u]=b(!1);B(()=>{zt().then((T)=>u(!!T.supported)).catch(()=>{})},[]),B(()=>window.scrollTo(0,0),[e]);let p={password:!o.canChangePassword,update:!r,adb:!m},f=Na.find((T)=>T.id===(e||"recording")),h;if(f.id==="recording")h=Se`<${Or} streams=${t} onSaved=${l} />`;else if(f.id==="appearance")h=Se`<${jr}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${i}
        onChange=${g}
      />
      <${Dr} branding=${a} onSaved=${d} />`;else if(f.id==="language")h=Se`<${jr}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${Ze()}
      onChange=${c}
    />`;else if(f.id==="password")h=o.canChangePassword?Se`<${Ir} hasPassword=${!!o.hasPassword} onSaved=${y} />`:Se`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(f.id==="update")h=Se`<${Fr} />`;else h=Se`<${Br} />`;return Se`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${Na.filter((T)=>!p[T.id]).map((T)=>Se`<a
              key=${T.id}
              href=${"#/setelan/"+T.path}
              class=${"settings-link"+(T.id===f.id?" active":"")}
              aria-current=${T.id===f.id?"page":void 0}
            >
              <${Y} name=${T.icon} />
              <span>${n(T.label)}</span>
              ${T.id==="update"&&s&&Se`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(f.label)}</h3>
            ${f.note&&Se`<span class="page-sub">${n(f.note)}</span>`}
          </div>
        </div>
        ${h}
      </div>
    </div>
  </section>`}var Pe=z.bind(W);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Ni(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,a,i]=e.split("-").map(Number),o=new Date(t,a-1,i);return o.getFullYear()===t&&o.getMonth()===a-1&&o.getDate()===i?e:void 0}function Oa(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),a=t>=0?e.slice(0,t):e,i=new URLSearchParams(t>=0?e.slice(t+1):""),o=Ni(i.get("date")),r=Pr(i),s=a.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(s)return{type:"cam",name:s[1],date:o,position:r};if(a==="/rekaman"){let d=i.get("camera");return{type:"rec",camera:d&&/^[a-z0-9_-]{1,32}$/.test(d)?d:void 0,date:o,position:r}}let l=Gr(a);if(l)return{type:"settings",tab:l.tab};return{type:"live"}}function Oi(){let[e,t]=b(null),[a,i]=b(!1),[o,r]=b("login"),[s,l]=b(!1),[d,g]=b([]),[c,y]=b({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,u]=b({}),[p,f]=b(""),[h,T]=b(Oa()),[w,M]=b(!1),[P,U]=b(null),[C,R]=b(Lr),k=V(0),[_,E]=b(null),[D,I]=b(""),[J,A]=b(!1),[O,le]=b(0),[oe,ue]=b(!1),[te,ye]=b(!1),[ee,$e]=b(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Me,we]=b(Ze()),[se,Z]=b(()=>Ee(Nt)),H=V(0),X=V(new Map),ne=V(h);ne.current=h;let ve=V(d);ve.current=d;let Te=V(P);Te.current=P;let Ue=V(0),ze=V(null),Le=V(!1),ke=gt((x)=>{I(x),window.clearTimeout(Ue.current),Ue.current=window.setTimeout(()=>I(""),3000)},[]),De=gt((x)=>new Promise((N)=>{ze.current=N,E(x)}),[]),Ne=(x)=>{E(null);let N=ze.current;if(ze.current=null,N)N(x)},F=(x)=>{let N=X.current,me=[],he=new Set;for(let pe of Object.keys(x)){he.add(pe);let Re=N.get(pe);if(Re===void 0)Re=++H.current,N.set(pe,Re);me.push({id:Re,name:pe})}for(let pe of Array.from(N.keys()))if(!he.has(pe))N.delete(pe);g(me)},j=gt(async()=>{try{let x=await cr();u(x||{})}catch(x){}},[]),Q=gt(async()=>{f("");try{let x=await Qn(),N=await er().catch(()=>null);F(x||{}),y({ptz:new Set(Array.isArray(N&&N.ptz)?N.ptz:[]),diag:new Set(Array.isArray(N&&N.ptzDiag)?N.ptzDiag:[]),vendor:N&&N.vendor?N.vendor:{},serial:N&&N.serial?N.serial:{}}),M(!0),j()}catch(x){f(v("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[j]);B(()=>(Sa(()=>{i(!1),r("login")}),()=>Sa(null)),[]),B(()=>{if(!a)return;yt().then((x)=>{ue(!!x.supported),ye(!!x.supported&&!!x.updateAvailable)}).catch(()=>{})},[a]),B(()=>{let x=!0;return xa().then((N)=>{if(!x)return;if(t(N),i(!!N.authed),r(N.setup?"setup":"login"),l(!0),N.authed)Q()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),l(!0)}),()=>{x=!1}},[]),B(()=>{let x=()=>T(Oa());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),B(()=>{if(!w||h.type!=="cam")return;if(!d.some((x)=>x.name===h.name))history.replaceState(null,"",location.pathname+location.search),T({type:"live"})},[h,d,w]),B(()=>{if(!a)return;j();let x=window.setInterval(j,3000);return()=>window.clearInterval(x)},[a,j]),B(()=>{let x=()=>{if(document.hidden){if(ne.current.type!=="rec"&&ve.current.length)A(!0),Le.current=!0;return}if(Le.current){if(Le.current=!1,A(!1),Te.current)return;Q()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[Q]),B(()=>{document.documentElement.dataset.theme=ee;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",ee==="dark"?"#1A1F27":"#EFF1EE")},[ee]),B(()=>{let x=!0;return or().then((N)=>{if(x)Z(Ee(N))}).catch(()=>{}),()=>{x=!1}},[]),B(()=>{Bn(se)},[se,Me]),B(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(Ue.current)},[]);let re=async(x,N)=>{try{if(x==="setup")await Zn(N);else await Jn(N);let me=await xa().catch(()=>null);if(me)t(me),r(me.setup?"setup":"login");return i(!0),await Q(),null}catch(me){return me.message||v("Gagal masuk.")}},de=async()=>{await Yn(),location.reload()},S=(x)=>{$n(x),we(x)},L=(x)=>{$e(x);try{localStorage.setItem("sawang-theme",x)}catch(N){}},q=(x)=>U({type:"add",prefill:x}),G=(x)=>U({type:"edit",name:x}),ce=async()=>{let x=++k.current;R({status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let N=await tr();if(x!==k.current)return;let me=N.devices||[],he=N.subnet||n("jaringan lokal");R({devices:me,scanning:!1,statusError:!1,status:me.length?n("{count} perangkat ditemukan di {subnet}.",{count:me.length,subnet:he}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:he})})}catch(N){if(x!==k.current)return;R({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(N.message||v("tidak ada keterangan"))})})}},Ie=()=>{U({type:"scan"}),ce()},$t=()=>{if(P&&P.type==="add"&&P.fromScan){U({type:"scan"});return}U(null)},zr=(x,N)=>{let me=X.current.get(x);if(X.current.delete(x),me!==void 0)X.current.set(N,me);if(g((he)=>he.map((pe)=>pe.name===x?{id:pe.id,name:N}:pe)),y((he)=>{let pe=new Set(he.ptz),Re=new Set(he.diag),lt=Object.assign({},he.vendor),ut=Object.assign({},he.serial);if(pe.delete(x))pe.add(N);if(Re.delete(x))Re.add(N);if(x in lt)lt[N]=lt[x],delete lt[x];if(x in ut)ut[N]=ut[x],delete ut[x];return{ptz:pe,diag:Re,vendor:lt,serial:ut}}),Q(),ne.current.type==="cam"&&ne.current.name===x){let he=location.hash.indexOf("?"),pe=he>=0?location.hash.slice(he):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${N}${pe}`),T(Oa())}},Wr=async()=>{if(ne.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),T({type:"live"});await Q(),j()},Ha=async(x)=>{try{if(await ir(x),ke(n("Kamera {name} dihapus",{name:x})),X.current.delete(x),g((N)=>N.filter((me)=>me.name!==x)),y((N)=>{let me=new Set(N.ptz),he=new Set(N.diag),pe=Object.assign({},N.vendor),Re=Object.assign({},N.serial);return me.delete(x),he.delete(x),delete pe[x],delete Re[x],{ptz:me,diag:he,vendor:pe,serial:Re}}),ne.current.type==="cam"&&ne.current.name===x)history.replaceState(null,"",location.pathname+location.search),T({type:"live"});j()}catch(N){ke(n("Gagal menghapus kamera: {reason}",{reason:n(N.message||v("tidak ada keterangan"))}))}},qr=at(()=>({toast:ke,askConfirm:De}),[ke,De]),Fa=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let ja=Pe`<${Ar} branding=${se} contentOnly=${a} />`;if(!a)return Pe`<${Be}>
      ${ja}
      <${In} mode=${o} onAuth=${re} branding=${se} onToggleLang=${()=>S(Ze()==="en"?"id":"en")} />
    <//>`;let ot=h.type==="cam"?d.find((x)=>x.name===h.name):void 0,wt=d.map((x)=>x.name),Ga={};for(let x of wt)Ga[x]=!0;let st=null;if(h.type==="settings")st=Pe`<${Kr}
      tab=${h.tab}
      streams=${wt}
      branding=${se}
      theme=${ee}
      auth=${Fa}
      updateSupported=${oe}
      updateBadge=${te}
      onRecordingSaved=${()=>{j(),le((x)=>x+1)}}
      onBrandingSaved=${(x)=>Z(Ee(x))}
      onTheme=${L}
      onLang=${S}
      onPasswordSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`;else if(h.type==="rec")st=Pe`<${Mr}
      streams=${wt}
      streamsReady=${w}
      initialCamera=${h.camera||""}
      initialDate=${h.date||""}
      initialPosition=${h.position}
      recVersion=${O}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(h.type==="cam"){if(ot)st=Pe`<${Er}
        key=${ot.id}
        camera=${ot}
        hasPtz=${c.ptz.has(ot.name)}
        hasDiag=${c.diag.has(ot.name)}
        paused=${J}
        streams=${wt}
        initialDate=${h.date||""}
      initialPosition=${h.position}
        recStatus=${m}
        refreshStatus=${j}
        recVersion=${O}
        onBack=${()=>{location.hash=""}}
        onEdit=${G}
        onDelete=${Ha}
      />`}else st=Pe`<${Be}>
      ${se.label&&Pe`<h2 class="live-label"><${Y} name="location" /><span>${se.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((x)=>Pe`<${qt}
            key=${x.id}
            camera=${x}
            hasPtz=${c.ptz.has(x.name)}
            hasDiag=${c.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${J}
            onOpen=${(N)=>{location.hash=`#/cam/${N}`}}
            onEdit=${G}
            onDelete=${Ha}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!w||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${Ie}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>q()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Pe`<${ge.Provider} value=${qr}>
    ${ja}
    <${Nn} />
    <div class="app-shell">
      <${Un}
        empty=${w&&d.length===0}
        routeType=${h.type}
        brandName=${se.name}
        brandLabel=${se.label}
        onHome=${()=>{location.hash=""}}
        onScan=${Ie}
        onAdd=${()=>q()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${te}
        canLogout=${Fa.protected}
        onLogout=${de}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!p}>${n(p)}</div>
        ${st}
      </div>
    ${P&&P.type==="scan"&&Pe`<${Rr}
      scan=${C}
      onScan=${ce}
      onClose=${()=>U(null)}
      onAdd=${(x)=>U({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${P&&(P.type==="add"||P.type==="edit")&&Pe`<${_r}
      key=${P.type==="edit"?`edit:${P.name}`:"add"}
      mode=${P.type==="edit"?"edit":"add"}
      editName=${P.type==="edit"?P.name:void 0}
      editMeta=${P.type==="edit"?{vendor:c.vendor[P.name]||"",serial:c.serial[P.name]||""}:void 0}
      prefill=${P.type==="add"?P.prefill:void 0}
      streams=${Ga}
      onClose=${$t}
      onSaved=${async(x)=>{U(null),await Wr(x)}}
      onRenamed=${zr}
    />`}
    ${_&&Pe`<${Ln}
      title=${_.title}
      body=${_.body}
      okText=${_.ok}
      onClose=${Ne}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!D}>${D}</div>
    </div>
  <//>`}function Hi(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}Hi();var Vr=document.getElementById("root");if(Vr)tn(Pe`<${Oi} />`,Vr);})();
