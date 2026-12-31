(()=>{var se,Xa,ni,Ve,da,Mt,Qa,Ct,en,pa,ca,tn,mt=Symbol.for("pv"),Rt={},Bt=[],ri=/^m(i|n|o|s|text|space)$/,an=Array.isArray,ga=Bt.slice,Ze=Object.assign;function Je(e){e&&e.parentNode&&e.remove()}function z(e,t,a){var r,o,i,s={},u=arguments.length;for(i in t)i=="key"?r=t[i]:i=="ref"&&typeof e!="function"?o=t[i]:s[i]=t[i];return u>2&&(s.children=u>3?ga.call(arguments,2):a),nt(e,s,r,o,null)}function nt(e,t,a,r,o){var i={type:e,props:t,key:a,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:mt,__v:o||++Xa,__i:-1,__u:0};return!o&&se.vnode&&se.vnode(i),i}function Ne(e){return e.children}function Et(e,t){this.props=e,this.context=t,this.__g=0}function Ye(e,t){if(t!=null){for(var a;t<e.__k.length;t++)if((a=e.__k[t])&&a.__e)return a.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ye(e.__,e.__i+1)}function ma(e){(8&e.__g||(e.__g|=8,Ve.push(e),Mt++))&&da==se.debounceRendering||((da=se.debounceRendering)||queueMicrotask)(nn)}function nn(){try{for(var e,t,a,r,o,i,s,u=1;Ve.length;)if(se.__k&&se.__k(),Ve.length>u&&Ve.sort(Qa),e=Ve.shift(),u=Ve.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,i=[],s=[],(a=Ze({constructor:mt},t)).__v=t.__v+1,se.vnode&&se.vnode(a),ha(o,a,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,i,r||Ye(t),32&t.__u,s),a.__v=t.__v,a.__.__k[a.__i]=a,ln(i,a,s),t.__=t.__e=null,a.__e!=r))for(;(a=a.__)&&a.__c&&!a.props.__P;)a.__e=null,a.__k.some(function(d){return d&&(a.__e=d.__e)})}finally{(Mt=Ve.length)&&(da||queueMicrotask)(nn)}}function rn(e,t,a,r,o,i,s,u,d,h,c){var v,m,l,p,b,y,_,w=r.__k||Bt;for(an(t)||(t=[t]),d=ii(a,t,w,d,y=t.length),v=0;v<y;v++)(l=a.__k[v])!=null&&(m=~l.__i&&w[l.__i]||Rt,l.__i=v,_=ha(e,l,m,o,i,s,u,d,h,c),p=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&fa(m.ref,null,l,m),l.ref&&c.push(l.ref,l.__c||p,l)),b=b||p,!(4&l.__u)||l.__v&&d&&d==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&_!==void 0?d=_:p&&(d=p.nextSibling):d=on(l,d,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return a.__e=b,d}function ii(e,t,a,r,o){var i,s,u,d,h,c,v,m,l,p=a.length,b=p,y=0,_=0,w=e.__k=Array(o);for(i=0;i<o;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=w[i]=nt(null,s):an(s)?s=w[i]=nt(Ne,{children:s}):s.constructor===mt&&s.__b?s=w[i]=nt(s.type,s.props,s.key,s.ref,s.__v):w[i]=s,d=i+y,s.__=e,s.__b=e.__b+1,u=null,~(h=s.__i=oi(s,a,d,b))&&(b--,(u=a[h])&&(u.__u|=2)),u&&u.__v?(s.__u|=16,h==d-1?y--:h==d+1?y++:h!=d&&(h>d?y--:y++,_=1)):(~h||(o>p?y--:o<p&&y++),typeof s.type!="function"&&(s.__u|=4))):w[i]=null;if(_){for(c=[],v=[],i=0;i<o;i++)if((s=w[i])&&16&s.__u){for(y=0,m=c.length;y<m;)c[l=y+m>>1]<s.__i?y=l+1:m=l;c[y]=s.__i,v[i]=y+1}for(y=c.length;i--;)v[i]&&(v[i]==y?y--:w[i].__u|=4)}if(b)for(i=0;i<p;i++)!(u=a[i])||2&u.__u||(u.__e==r&&(r=Ye(u)),ba(u,u));return r}function on(e,t,a,r){var o,i,s,u,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(i=0;i<o.length;i++)(s=o[i])&&(s.__=e,t=on(s,t,a,!1));return t}for(t&&!t.parentNode&&(t=Ye(e))&&!t.parentNode&&(t=null),u=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(u!=d&&(!r&&a.moveBefore&&u.parentNode?a.moveBefore(u,t):a.insertBefore(u,t||null)),t=u;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function oi(e,t,a,r){var o,{key:i,type:s}=e,u=t[a],d=u&&!(2&u.__u);if(u===null&&i==null||d&&i==u.key&&s==u.type)return a;if(r>(d?1:0)){for(o=a-1;o>=0;o--)if((u=t[o])&&!(2&u.__u)&&i==u.key&&s==u.type)return o;for(o=a+1;o<t.length;o++)if((u=t[o])&&!(2&u.__u)&&i==u.key&&s==u.type)return o}return-1}function Ya(e,t,a){a==null&&(a=""),t[0]=="-"?e.setProperty(t,a):e[t]=a}function xt(e,t,a,r,o){var i,s;if(t=="style")if(typeof a=="string")e.style.cssText=a;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)a&&t in a||Ya(e.style,t);if(a)for(t in a)r&&a[t]===r[t]||Ya(e.style,t,a[t])}else if(t[0]=="o"&&t[1]=="n")typeof a!="function"&&(a=null),(e.__e||(e.__e={}))[t]=a,a&&typeof r=="function"||(s=ca[t]||(ca[t]=si(t)),(e.__a||(e.__a={}))[t]=pa,i=t!=(t=t.replace(en,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),a?e.addEventListener(t,s,i):e.removeEventListener(t,s,i));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=a==null?"":a)}catch(u){}if(typeof a=="function")return;a==null||a===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&a==1?"":a)}}function si(e){return function(t){var a=this.__e;if(a){if(a=a[e],t[Ct]==null)t[Ct]=pa++;else if(t[Ct]<this.__a[e])return;return a(se.event?se.event(t):t)}}}function ha(e,t,a,r,o,i,s,u,d,h){var c,v,m,l,p,b,y,_,w,P,E,R,L,I,g,T,C,A,N=t.type;if(t.constructor!==mt)return null;128&a.__u&&(d=32&a.__u,c=a.__c.__z)&&(t.__u|=d,v=i=[],c.nodeType==8?u=Lt(c,i):i.push(c),u=i[0]||u),(c=se.__b)&&c(t);e:if(typeof N=="function"){m=s.length;try{if(_=t.props,w=(c=N.prototype)&&c.render,P=(c=N.contextType)&&r[c.__c],E=c?P?P.props.value:c.__:r,(l=a.__c)?(t.__c=l,2&l.__g&&(l.__g|=1)):(w?t.__c=l=new N(_,E):(t.__c=l=new Et(_,E),l.constructor=N,l.render=ui),P&&P.sub(l),l.state||(l.state={}),l.__n=r,l.__g|=8,l.__h=[],l.__k=[]),w&&(l.__s||(l.__s=l.state),N.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=Ze({},l.__s)),Ze(l.__s,N.getDerivedStateFromProps(_,l.__s)))),p=l.props,b=l.state,l.__v=t,a.__c){if(_!==p&&w&&!N.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(_,E),t.__v==a.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(_,l.__s,E)===!1){t.__v!=a.__v&&(l.props=_,l.state=l.__s,l.__g&=-9),t.__e=a.__e,t.__k=a.__k,t.__k.some(function(J){J&&(J.__=t)}),Bt.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&s.push(l),u=Ye(a);break e}l.componentWillUpdate&&l.componentWillUpdate(_,l.__s,E),w&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(p,b,y)})}else w&&!N.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),w&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=E,l.props=_,l.__P=e,l.__g&=-5,R=se.__r,L=w?1:25;do l.__g&=-9,R&&R(t),c=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--L);w&&(Bt.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(r=Ze({},r,l.getChildContext())),w&&a.__c&&l.getSnapshotBeforeUpdate&&(y=l.getSnapshotBeforeUpdate(p,b)),I=c&&c.type===Ne&&c.key==null?c.props.children:c,_.__P&&(c=u,o=(e=_.__P).namespaceURI,d=i=null,a.props&&a.props.__P!=e&&(a.__k.some(function(J){J&&ba(J,J)}),a.__k=null),u=a.__k&&Ye(a,0)),u=rn(e,I,t,a,r,o,i,s,u,d,h),_.__P&&(t.__e=null,u=c),t.__u&=-161,v&&v.some(Je),l.__h.length&&s.push(l),1&l.__g&&(l.__g&=-4)}catch(J){if(s.length=m,t.__v=null,d||i)if(J&&J.then){if(t.__u|=128|d,i){for(~(C=i.indexOf(u||void 0))||(C=i.length);(A=i[C-1])&&A.nodeType==8;)C--;for(;C<i.length;C++)if(A=i[C])if(i[C]=null,g){if(A==T)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(T=Lt(g=A))}}if(!g){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;g=u}(c=Lt(g=t.__c.__z||(t.__c.__z=g)))?(t.__e=g,u=c):t.__e=u,u=u&&u.nextSibling}else i&&i.some(Je);else t.__e=a.__e;t.__k||(t.__k=a.__k||[]),t.__k.some(function(te){te&&(te.__=t)}),J&&J.then||sn(t),(c=a.__c)&&c.__v!=t&&((t.__c=c).__v=t),se.__e(J,t,a)}}else u=t.__e=li(a.__e,t,a,r,o,i,s,d,h,e);return(c=se.diffed)&&c(t),u}function Lt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var a=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))a++;else if(e.data.startsWith("/$s")&&!--a)return e}t&&t.push(e)}}function sn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(sn))}function ln(e,t,a){for(var r=0;r<a.length;)fa(a[r++],a[r++],a[r++]);se.__c&&se.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(i){i.call(o)})}catch(i){se.__e(i,o.__v)}})}function li(e,t,a,r,o,i,s,u,d,h){var c,v,m,l,p,b,y,_,w=a.props||Rt,{props:P,type:E}=t;if(E=="svg"?o="http://www.w3.org/2000/svg":E=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i){for(c=0;c<i.length;c++)if((p=i[c])&&(E?p.localName==E:p.nodeType==3)){e=p,i[c]=null;break}}if(!e){if(_=h.ownerDocument||document,!E)return _.createTextNode(P);e=_.createElementNS(o,E,P.is?P:h),u&&(se.__m&&se.__m(t,i),u=!1),i=null}if(E){if(h=E=="template"&&e.content||e,i=E=="textarea"&&P.defaultValue!=null?null:i&&ga.call(h.childNodes),!u&&i)for(w={},c=0;c<e.attributes.length;c++)w[(p=e.attributes[c]).name]=p.value;for(c in w)p=w[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in P)||c=="value"&&("defaultValue"in P)||c=="checked"&&("defaultChecked"in P)||xt(e,c,null,p,o);for(c in P)p=P[c],c=="children"?l=p:c=="dangerouslySetInnerHTML"?v=p:c=="value"?b=p:c=="checked"?y=p:u&&typeof p!="function"||w[c]===p||xt(e,c,p,w[c],o);v?(u||m&&(v.__html==m.__html||v.__html==e.innerHTML)||(e.innerHTML=v.__html),t.__k=[]):(m&&(e.textContent=""),(E=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&ri.test(E))&&(o="http://www.w3.org/1999/xhtml"),rn(h,l,t,a,r,o,i,s,i?i[0]:a.__k&&Ye(a,0),u,d),i&&i.some(Je)),u&&E!="textarea"||(c="value",E=="progress"&&b==null?e.removeAttribute(c):b==null||b===e[c]&&(E!="progress"||b)||xt(e,c,b,w[c],o),c="checked",y!=null&&y!=e[c]&&xt(e,c,y,w[c],o))}else w===P||u&&e.data==P||(e.data=P);return e}function fa(e,t,a,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){se.__e(o,a)}}function ba(e,t,a){var r,o,i,s;if(se.unmount&&se.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||fa(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(u){se.__e(u,t)}r.__P=r.__n=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&ba(r[s],t,typeof e.type!="function"||a&&!e.props.__P);a||((r=e.__c)&&(r=r.__z)&&(o=Lt(r,i=[]))&&(r==e.__e&&i.some(Je),Je(o),Je(r)),Je(e.__e)),e.__e=e.__c=e.__=null}function ui(e,t,a){return this.constructor(e,a)}function un(e,t){var a,r,o,i;se.__&&se.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(a=e&&32&e.__u)?null:t.__k,t.__k=nt(Ne,{children:[e]}),o=[],i=[],ha(t,t.__k,r||Rt,Rt,t.namespaceURI,r?null:t.firstChild?ga.call(t.childNodes):null,o,r?r.__e:t.firstChild,a,i),ln(o,t.__k,i),t.__k.props.children=null}function dn(e){function t(a){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&r.forEach(function(s){s.__g|=4,ma(s)})},this.sub=function(i){r.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){r.delete(i),s&&s.call(i)}}),a.children}return t.__c="__cC"+tn++,t.__=e,t.Provider=(t.Consumer=function(a,r){return a.children(r)}).contextType=t,t}function di(e){return e.children}function cn(e,t){return nt(di,{__P:t,children:e})}se={__e:function(e,t,a,r){for(var o,i,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(i=o.constructor)&&i.getDerivedStateFromError)&&o.setState(i.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(u){e=u}}throw Mt=0,e}},Xa=0,ni=function(e){return e!=null&&e.constructor===mt},Et.prototype.setState=function(e,t){var a=this.__s;a&&a!=this.state||(a=this.__s=Ze({},this.state)),typeof e=="function"&&(e=e(Ze({},a),this.props)),e&&(Ze(a,e),this.__v&&(t&&this.__k.push(t),ma(this)))},Et.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ma(this))},Et.prototype.render=Ne,Ve=[],Mt=0,Qa=function(e,t){return e.__v.__b-t.__v.__b},Ct=Symbol(),en=/(PointerCapture)$|Capture$/i,pa=0,ca={},tn=0;var vn,xe,mn,ka=Object.is,gt=0,yn=[],At=[],ye=se,{__r:pn,diffed:gn,__c:hn,unmount:fn}=ye;function ht(e){var t=vn++;ye.__h&&ye.__h(xe,t,gt||e),gt=0;var a=xe.__H||(xe.__H={__:[],__h:[]});return a.__[t]||(a.__[t]={})}function f(e){return gt=1,ci(_n,e)}function ci(e,t,a){var r,o=ht(2);return o.t=e,o.__c||(o.__=[a?a(t):_n(void 0,t),function(i){var s=(o.__N||o.__)[0],u=o.t(s,i);ka(s,u)||(o.__N=[u,o.__[1]],o.__c.setState({}))}],o.__c=xe,xe.__f||(xe.__f=!0,xe.shouldComponentUpdate=(r=xe.shouldComponentUpdate,function(i,s,u){var d=this.__H;if(!d)return!0;var h=!1,c=this.props!=i;if(d.__.some(function(m){m.__N&&(h=!0,ka(m.__[0],m.__N[0])||(c=!0))}),r){var v=r.call(this,i,s,u);return h?v||c:v}return!h||c}))),o.__}function B(e,t){var a=ht(3);!ye.__s&&ya(a.__H,t)&&(a.__P=!0,a.__=e,a.u=t,xe.__H.__h.push(a))}function $n(e,t){var a=ht(4);!ye.__s&&ya(a.__H,t)&&(a.__P=!1,a.__=e,a.u=t,xe.__h.push(a))}function O(e){return gt=5,rt(function(){return{current:e}},[])}function rt(e,t){var a=ht(7);return ya(a.__H,t)&&(a.__=e(),a.__H=t),a.__}function ft(e,t){return gt=8,rt(function(){return e},t)}function $e(e){var t=xe.context[e.__c],a=ht(9);return a.c=e,t?(a.__==null&&(a.__=!0,t.sub(xe)),t.props.value):e.__}function wn(e){for(var t,a=[],r=function(){try{pt(t)}catch(o){e?ye.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},a.push(t))}};t=At.shift();)r();At=a}function mi(){var e;do for(wn(1);e=yn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(pt),t.__h.some(va),t.__h=[]}catch(a){t.__h=[],ye.__e(a,e.__v)}}while(At.length)}ye.__k=wn,ye.__r=function(e){pn&&pn(e);var t=e.__c,a=t.__H;a&&(xe==t?t.__h=[]:(a.__h.some(pt),a.__h.some(va)),a.__h=[],a.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),xe=t,vn=0},ye.diffed=function(e){gn&&gn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&kn(yn.push(t)),t.__H.__.some(function(a){a.u&&(a.__H=a.u)})),xe=null},ye.__c=function(e,t){t.some(function(a){try{a.__h.some(pt),a.__h=a.__h.filter(function(r){return!r.__||va(r)})}catch(r){a.__h=[function(){throw r}]}}),hn&&hn(e,t)},ye.unmount=function(e){fn&&fn(e);var t,a,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(a===void 0){for(a=e.__;a&&(!a.__c||!a.__c.__P);)a=a.__;a=a&&a.__c}o.__P=a,kn(At.push(o))}else pt(o)}catch(i){t=i}}),r.__H=void 0,t&&ye.__e(t,r.__v))};var bn=typeof requestAnimationFrame=="function";function pi(e){var t=function(){clearTimeout(a),bn&&cancelAnimationFrame(r),setTimeout(e)},a=setTimeout(t,35),r=bn&&requestAnimationFrame(t)}function kn(e){e!=1&&mn==ye.requestAnimationFrame||((mn=ye.requestAnimationFrame)||pi)(mi)}function pt(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function va(e){e.__c=e.__()}function ya(e,t){return!e||e.length!=t.length||t.some(function(a,r){return!ka(a,e[r])})}function _n(e,t){return typeof t=="function"?t(e):t}var Sn=function(e,t,a,r){var o;t[0]=0;for(var i=1;i<t.length;i++){var s=t[i++],u=t[i]?(t[0]|=s?1:2,a[t[i++]]):t[++i];s===3?r[0]=u:s===4?r[1]=Object.assign(r[1]||{},u):s===5?(r[1]=r[1]||{})[t[++i]]=u:s===6?r[1][t[++i]]+=u+"":s?(o=e.apply(u,Sn(e,u,a,["",null])),r.push(o),u[0]?t[0]|=2:(t[i-2]=0,t[i]=o)):r.push(u)}return r},Tn=new Map;function K(e){var t=Tn.get(this);return t||(t=new Map,Tn.set(this,t)),(t=Sn(this,t.get(e)||(t.set(e,t=function(a){for(var r,o,i=1,s="",u="",d=[0],h=function(m){i===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):i===3&&(m||s)?(d.push(3,m,s),i=2):i===2&&s==="..."&&m?d.push(4,m,0):i===2&&s&&!m?d.push(5,0,!0,s):i>=5&&((s||!m&&i===5)&&(d.push(i,0,s,o),i=6),m&&(d.push(i,m,0,o),i=6)),s=""},c=0;c<a.length;c++){c&&(i===1&&h(),h(c));for(var v=0;v<a[c].length;v++)r=a[c][v],i===1?r==="<"?(h(),d=[d],i=3):s+=r:i===4?s==="--"&&r===">"?(i=1,s=""):s=r+s[0]:u?r===u?u="":s+=r:r==='"'||r==="'"?u=r:r===">"?(h(),i=1):i&&(r==="="?(i=5,o=s,s=""):r==="/"&&(i<5||a[c][v+1]===">")?(h(),i===3&&(d=d[0]),i=d,(d=d[0]).push(2,0,i),i=0):r===" "||r==="\t"||r===`
`||r==="\r"?(h(),i=2):s+=r),i===3&&s==="!--"&&(i=4,d=d[0])}return h(),d}(e)),t),arguments,[])).length>1?t:t[0]}var ke=dn({toast:()=>{},askConfirm:async()=>!1});var bt={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.":"Used when opening Sawang through the tunnel. After a change, every device that signed in through the tunnel must sign in again.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380.":"For a V380 without RTSP: enter the camera ID as the username, and the camera password from the V380 app.","Kamera V380 menolak login (kode {code}).":"The V380 camera refused the login (code {code}).","Video kamera belum tersambung. Coba lagi sebentar lagi.":"The camera video is not connected yet. Try again in a moment.","Isi nama pengguna dengan ID kamera V380.":"Enter the V380 camera ID as the username.","Kamera V380 sedang sibuk. Coba lagi sebentar lagi.":"The V380 camera is busy. Try again in a moment.","Kamera V380 ini memakai enkripsi yang belum didukung.":"This V380 camera uses encryption that is not supported yet.","Kamera V380 ini memakai H.265 yang belum didukung.":"This V380 camera uses H.265, which is not supported yet.","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Rekam kamera":"Record cameras","Kualitas video live":"Live video quality","Otomatis (hemat di HP)":"Automatic (lighter on phones)","Kualitas tinggi":"High quality","Selalu hemat":"Always light","Rekaman berjalan untuk kamera yang dipilih.":"Recording runs for the selected cameras.","Rekaman mati. Tidak ada video baru yang disimpan.":"Recording is off. No new video is saved.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","terpakai ({percent})":"used ({percent})","0 = simpan selamanya.":"0 = keep forever.","0 = tanpa batas, hapus terlama hanya saat disk penuh.":"0 = no limit, the oldest is deleted only when the disk is full.","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Logo aplikasi":"App logo","Pilih logo aplikasi":"Choose the app logo","Pilih logo":"Choose logo","Ganti logo":"Change logo","Hapus logo":"Remove logo","Logo aktif":"Logo active","Logo bawaan":"Built-in logo","Nama aplikasi, label lokasi, logo, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, logo, color, and background image will be restored to the original appearance.","Belum ada logo.":"There is no logo yet.","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Alamat ini tidak dikenal. Buka Sawang lewat alamat IP-nya.":"This address is not known. Open Sawang by its IP address.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Halaman {page}":"Page {page}","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Ke halaman":"Go to page","Zona waktu tidak valid.":"The timezone is not valid.","Memuat ulang…":"Reloading…","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 0–365 hari.":"Recordings must be kept for 0–365 days.","Batas ukuran harus 0–10000 GB.":"The size limit must be 0–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var Pn="sawang-lang";function gi(){try{return localStorage.getItem(Pn)==="en"?"en":"id"}catch(e){return"id"}}var kt=gi();function xn(){if(typeof document<"u")document.documentElement.lang=kt}xn();var Xe=()=>kt,Dt=()=>kt==="en"?"en-GB":"id-ID";function Cn(e){kt=e,xn();try{localStorage.setItem(Pn,e)}catch(t){}}var En=(e,t)=>e.replace(/\{(\w+)\}/g,(a,r)=>(r in t)?String(t[r]):a),$a=null;function hi(e){if(!$a)$a=Object.keys(bt).filter((t)=>t.indexOf("{")>=0).map((t)=>{let a=[],r=t.split(/\{(\w+)\}/).map((o,i)=>{if(i%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return a.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${r}$`),names:a,en:bt[t]}});for(let t of $a){let a=e.match(t.re);if(!a)continue;let r={};return t.names.forEach((o,i)=>{r[o]=a[i+1]}),En(t.en,r)}return null}function n(e,t){let a=e;if(kt==="en"&&e)a=(Object.prototype.hasOwnProperty.call(bt,e)?bt[e]:null)||(t?null:hi(e))||e;return t?En(a,t):a}var k=(e)=>e;var Ut={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:"",hasLogo:!1,logoVersion:""},yt="#EFF1EE",vt=2097152,wa=24,_a=40;function Be(e){let t=e||{};return{name:(t.name||Ut.name).trim()||Ut.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||"",hasLogo:!!t.hasLogo,logoVersion:t.logoVersion||""}}function fi(e){let t=Be(e);return t.label?`${t.name} · ${t.label}`:t.name}function Ta(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Nt(e){if(!e.hasLogo||!e.logoVersion)return"";return`/api/branding/logo?v=${encodeURIComponent(e.logoVersion)}`}function Ln(e){let t=Be(e),a=t.backgroundColor?[`--brand-bg-color:${t.backgroundColor}`]:[],r=Ta(t);if(r)a.push(`--brand-bg-image:url("${r}")`);return a.join(";")}function It(e,t,a){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",a)}function Mn(e){let t=Be(e),a=fi(t);document.title=a,It("name","apple-mobile-web-app-title",t.name),It("property","og:site_name",t.name),It("property","og:title",n("{title} — Pantau kamera rumah",{title:a})),It("name","twitter:title",n("{title} — Pantau kamera rumah",{title:a}))}function bi(e){return new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(k("Gambar tidak bisa dibaca."))),r.src=e})}function ki(e,t){return new Promise((a)=>{if(typeof e.toBlob!=="function"){a(null);return}e.toBlob((r)=>a(r),"image/jpeg",t)})}async function Rn(e,t){let a=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(a)&&!((!a||a==="application/octet-stream")&&r))throw Error(k("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(k("Gambar kosong."));let o=URL.createObjectURL(e);try{let i=await bi(o),s=i.naturalWidth||i.width,u=i.naturalHeight||i.height;if(!s||!u)throw Error(k("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),h=d.getContext("2d");if(!h){if(e.size<=vt)return e;throw Error(k("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,u));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(u*c));let v=/^#[0-9A-Fa-f]{6}$/.test(t)?t:yt;h.fillStyle=v,h.fillRect(0,0,d.width,d.height),h.drawImage(i,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let l=await ki(d,m);if(l&&l.size>0&&l.size<=vt)return l}if(e.size<=vt)return e;throw Error(k("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var j=K.bind(z),Ot="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ae(e=new Date){let t=(a)=>String(a).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Ge(e){let t=new Date(e),a=(r)=>String(r).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}function De(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Un(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function $t(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Nn(){let e=document;return navigator.standalone!==!0&&!!(e.fullscreenEnabled||e.webkitFullscreenEnabled)}function jt(e){let t=e,a=t.requestFullscreen||t.webkitRequestFullscreen;if(a){try{Un(a.call(t))}catch(i){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(i){}}function Ht(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Un(t.call(e))}catch(a){}}var Bn={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},An={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function ee({name:e}){if(Bn[e])return Bn[e];if(An[e])return An[e];return null}function wt({branding:e}){let t=Nt(e);if(t)return j`<img class="brand-mark brand-logo" src=${t} alt="" aria-hidden="true" />`;return j`<${ee} name="brand" />`}function On({onToggle:e}){let t=Xe()==="en";return j`<button
    type="button"
    class="lang-toggle"
    lang=${t?"id":"en"}
    aria-label=${t?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${t?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${t?"":"on"}>ID</span><span class=${t?"on":""}>EN</span>
  </button>`}function Ft(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Qe=[],Dn=!1,vi='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function jn(e){if(!e)return[];return Array.from(e.querySelectorAll(vi)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function yi(){if(Dn)return;Dn=!0,document.addEventListener("keydown",(e)=>{if(!Qe.length)return;let t=Qe[Qe.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let a=jn(t.card);if(!a.length){e.preventDefault(),t.card.focus();return}let r=a[0],o=a[a.length-1],i=document.activeElement;if(e.shiftKey&&(i===r||!t.card.contains(i)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(i===o||!t.card.contains(i)))e.preventDefault(),r.focus()},!0)}function et({onClose:e,className:t,labelledBy:a,children:r}){let o=O(e);o.current=e;let i=O(null);return B(()=>{yi();let s=document.activeElement,u={onClose:()=>o.current&&o.current(),card:i.current};Qe.push(u),document.body.classList.add("modal-open");let d=i.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let h=jn(d)[0];if(h)h.focus();else d.focus()}return()=>{let h=Qe.indexOf(u);if(h>=0)Qe.splice(h,1);if(!Qe.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),j`<div
    class="modal-backdrop"
    onMouseDown=${(s)=>{if(s.target===s.currentTarget)e()}}
  >
    <div
      ref=${i}
      class=${"modal-card "+(t||"")}
      role="dialog"
      aria-modal="true"
      aria-labelledby=${a}
      tabIndex=${-1}
    >
      ${r}
    </div>
  </div>`}function it({value:e,options:t,onChange:a,invalid:r,ariaLabel:o}){let[i,s]=f(!1),u=O(null),d=O(null),h=O(null),c=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return B(()=>{if(!i)return;let m=u.current,l=(y)=>{if(m&&!m.contains(y.target))s(!1)},p=(y)=>{if(y.key==="Escape"){if(s(!1),y.stopPropagation(),h.current)h.current.focus()}};document.addEventListener(Ot,l),document.addEventListener("keydown",p,!0);let b=d.current;if(b){let y=b.querySelector(".select-opt.active")||b.querySelector(".select-opt");if(y)y.focus()}return()=>{document.removeEventListener(Ot,l),document.removeEventListener("keydown",p,!0)}},[i]),j`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!i){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let l=d.current;if(!l)return;let p=Array.from(l.querySelectorAll(".select-opt"));if(!p.length)return;let b=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(b+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(b-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
    <button
      ref=${h}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(i)}
      aria-label=${o||c.label}
      onClick=${()=>s(!i)}
    >
      <span class="select-label">${c.label}</span>
      <span class="select-caret" aria-hidden="true"><${ee} name="chevron" /></span>
    </button>
    ${i&&j`<ul class="select-menu" role="listbox" ref=${d}>
      ${t.map((m)=>j`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(a(m.value),s(!1),h.current)h.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var In=[k("Januari"),k("Februari"),k("Maret"),k("April"),k("Mei"),k("Juni"),k("Juli"),k("Agustus"),k("September"),k("Oktober"),k("November"),k("Desember")],$i=[k("Min"),k("Sen"),k("Sel"),k("Rab"),k("Kam"),k("Jum"),k("Sab")];function Gt({value:e,onChange:t,ariaLabel:a,days:r}){let[o,i]=f(!1),[s,u]=f(new Date),[d,h]=f({left:8,top:8}),c=O(null),v=O(null),m=O(null),l=(L)=>{let[I,g,T]=L.split("-");return`${T}/${g}/${I}`},p=()=>{if(o){i(!1);return}if(e){let[A,N]=e.split("-").map(Number);u(new Date(A,N-1,1))}else u(new Date);let L=m.current.getBoundingClientRect(),I=268,g=Math.min(Math.max(8,L.left),window.innerWidth-I-8),T=320,C=L.bottom+6+T>window.innerHeight-8?Math.max(8,L.top-T-6):L.bottom+6;h({left:g,top:C}),i(!0)},b=(L)=>{if(i(!1),t)t(L)};B(()=>{if(!o)return;let L=(g)=>{let T=c.current,C=v.current;if(T&&T.contains(g.target))return;if(C&&C.contains(g.target))return;i(!1)},I=(g)=>{if(g.key==="Escape")i(!1),g.stopPropagation()};return document.addEventListener(Ot,L),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener(Ot,L),document.removeEventListener("keydown",I,!0)}},[o]);let y=s.getFullYear(),_=s.getMonth(),w=new Date(y,_,1).getDay(),P=new Date(y,_+1,0).getDate(),E=Ae(),R=[];for(let L=0;L<w;L++)R.push(j`<span key=${"e"+L}></span>`);for(let L=1;L<=P;L++){let I=`${y}-${String(_+1).padStart(2,"0")}-${String(L).padStart(2,"0")}`;R.push(j`<button
      key=${I}
      type="button"
      class=${"date-day"+(I===E?" today":"")+(I===e?" selected":"")+(r?r.indexOf(I)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${L} ${n(In[_])} ${y}`+(r&&r.indexOf(I)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${I===e?"date":null}
      onClick=${()=>b(I)}
    >
      ${String(L)}
    </button>`)}return j`<div class="date-field" ref=${c}>
    <button
      type="button"
      class="date-btn"
      ref=${m}
      aria-haspopup="dialog"
      aria-label=${a||n("Pilih tanggal")}
      aria-expanded=${String(o)}
      onClick=${p}
    >
      <span class="date-label">${e?l(e):n("Pilih tanggal")}</span>
      <${ee} name="calendar" />
    </button>
    ${o&&cn(j`<div
        ref=${v}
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
            onClick=${()=>u(new Date(y,_-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(In[_])} ${y}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>u(new Date(y,_+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${$i.map((L)=>j`<span key=${L} class="date-dow">${n(L)}</span>`)}
          ${R}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>b(Ae())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Hn({title:e,body:t,okText:a,onClose:r}){return j`<${et} onClose=${()=>r(!1)} labelledBy="confirmTitle">
    <div class="dialog-head">
      <h2 id="confirmTitle">${e}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${()=>r(!1)}>
        ×
      </button>
    </div>
    <p class="confirm-body">${t}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${()=>r(!1)}>
        ${n("Batal")}
      </button>
      <button type="button" class="btn danger" onClick=${()=>r(!0)}>
        ${a||n("Hapus")}
      </button>
    </div>
  <//>`}var Fn=K.bind(z);function Gn({mode:e,onAuth:t,branding:a,onToggleLang:r}){let o=Be(a),[i,s]=f(""),[u,d]=f(""),[h,c]=f(!1),[v,m]=f(""),[l,p]=f(!1),b=O(null);B(()=>{if(s(""),d(""),c(!1),m(""),b.current)b.current.focus()},[e]);let y=async(w)=>{if(w.preventDefault(),m(""),e==="setup"){if(i.length<6){m(k("Kata sandi minimal 6 karakter."));return}if(i!==u){m(k("Kata sandi tidak sama."));return}}else if(!i){m(k("Kata sandi belum diisi."));return}p(!0);try{let P=await t(e,i);if(P)m(P||k("Gagal masuk."))}finally{p(!1)}},_=e==="setup";return Fn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${y}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${wt} branding=${o} />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&Fn`<span class="brand-label">${o.label}</span>`}
        </span>
        <${On} onToggle=${r} />
      </div>
      <h2 id="authTitle">${_?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${_?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${b}
            id="authPass"
            name="password"
            type=${h?"text":"password"}
            autocomplete=${_?"new-password":"current-password"}
            required
            value=${i}
            onInput=${(w)=>s(w.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            aria-pressed=${String(h)}
            title=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            onClick=${()=>c(!h)}
          >
            <${Ft} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!_}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${u}
          onInput=${(w)=>d(w.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${l}>
        ${_?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(v)}</p>
    </form>
  </div>`}var Kt=K.bind(z);function Kn({empty:e,routeType:t,brandName:a,brandLabel:r,branding:o,onHome:i,onScan:s,onAdd:u,onRecordings:d,onSettings:h,updateBadge:c,canLogout:v,onLogout:m}){let[l,p]=f(!1);B(()=>{if(document.body.classList.toggle("nav-open",l),!l)return;let P=(E)=>{if(E.key==="Escape")p(!1)};return document.addEventListener("keydown",P),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",P)}},[l]),B(()=>{if(typeof window>"u"||typeof document>"u")return;let P=!1,E=0,R=0,L=(T)=>{if(!window.matchMedia("(max-width: 760px)").matches||document.body.classList.contains("cam-full"))return;let C=T.touches[0];if(!C)return;if(!l&&C.clientX>24)return;P=!0,E=C.clientX,R=C.clientY},I=(T)=>{if(!P)return;P=!1;let C=T.changedTouches[0];if(!C)return;let A=C.clientX-E,N=C.clientY-R;if(Math.abs(N)>50||Math.abs(A)<Math.abs(N)*1.5)return;if(!l&&A>=60)p(!0);else if(l&&A<=-60)p(!1)},g=()=>{P=!1};return document.addEventListener("touchstart",L,{passive:!0}),document.addEventListener("touchend",I,{passive:!0}),document.addEventListener("touchcancel",g,{passive:!0}),()=>{document.removeEventListener("touchstart",L),document.removeEventListener("touchend",I),document.removeEventListener("touchcancel",g)}},[l]);let b=(P)=>()=>{p(!1),P()},y=t==="live"||t==="cam",_=t==="rec",w=r?`${a} · ${r}`:a;return Kt`<${Ne}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label=${n("Buka menu")}
        title=${n("Buka menu")}
        aria-expanded=${String(l)}
        onClick=${()=>p(!0)}
      >
        <${ee} name="menu" />
      </button>
      <div class="brand" title=${w}>
        <${wt} branding=${o} />
        <span class="brand-text">
          <h1>${a}</h1>
          ${r&&Kt`<span class="brand-label">${r}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!l} onClick=${()=>p(!1)}></div>
    <aside class=${"sidebar"+(l?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${w}>
          <${wt} branding=${o} />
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
          onClick=${()=>p(!1)}
        >
          <${ee} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(y?" active":"")}
          aria-current=${y?"page":"false"}
          title="Live"
          onClick=${b(i)}
        >
          <${ee} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(_?" active":"")}
          aria-current=${_?"page":"false"}
          title=${n("Rekaman")}
          onClick=${b(d)}
        >
          <${ee} name="recordings" />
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
          onClick=${b(s)}
        >
          <${ee} name="scan" />
          <span class="side-label">${n("Pindai")}</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label=${n("Tambah kamera")}
          title=${n("Tambah kamera")}
          onClick=${b(u)}
        >
          <${ee} name="add" />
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
          onClick=${b(h)}
        >
          <${ee} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${c&&Kt`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${v&&Kt`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${b(m)}>
          <${ee} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var wi=K.bind(z),_i=navigator.maxTouchPoints>0,Ti=0.55,Si=96,Sa=60,Pi=".cam.zoomed, .cam.is-full, .ptz, .modal-backdrop, .nav-backdrop, .sidebar, .date-pop, .select-menu, input";function xi(e){if(document.body.classList.contains("nav-open"))return!1;if(window.scrollY>0||e.closest(Pi))return!1;for(let t=e;t&&t!==document.body;t=t.parentElement)if(t.scrollTop>0)return!1;return!0}function Vn(){let[e,t]=f(0),[a,r]=f(!1);if(B(()=>{if(!_i)return;let i=document.documentElement,s=null,u=0,d=(l)=>{u=l,i.style.setProperty("--pull",`${l}px`),i.classList.toggle("pulling",l>0),t(l)},h=()=>{if(s=null,document.removeEventListener("touchmove",v),u)d(0)},c=(l)=>{h();let p=l.touches[0];if(l.touches.length===1&&xi(l.target))s={x:p.clientX,y:p.clientY},document.addEventListener("touchmove",v,{passive:!1})},v=(l)=>{if(!s)return;let p=Math.abs(l.touches[0].clientX-s.x),b=l.touches[0].clientY-s.y;if(l.touches.length>1||!u&&(b<=0||p>b))return h();l.preventDefault(),d(Math.min(Si,Math.max(0,b*Ti)))},m=()=>{if(document.removeEventListener("touchmove",v),u<Sa)return h();s=null,d(Sa),r(!0),location.reload()};return document.addEventListener("touchstart",c,{passive:!0}),document.addEventListener("touchend",m),document.addEventListener("touchcancel",h),()=>{h(),document.removeEventListener("touchstart",c),document.removeEventListener("touchend",m),document.removeEventListener("touchcancel",h)}},[]),!e)return null;let o=Math.min(1,e/Sa);return wi`<div
    class=${"pull-refresh"+(o===1?" ready":"")+(a?" loading":"")}
    role="status"
    aria-label=${a?n("Memuat ulang…"):void 0}
  >
    <span style=${`opacity:${o};transform:scale(${0.6+o*0.4}) rotate(${o*270}deg)`}>
      <${ee} name="update" />
    </span>
  </div>`}var Ci={moov:!0,trak:!0,mdia:!0,minf:!0,stbl:!0};function Vt(e){let t=[],a=0;while(a+8<=e.length){let o=new DataView(e.buffer,e.byteOffset+a,e.length-a).getUint32(0),i=ze(e,a+4);if(o<8||a+o>e.length)break;let s=new Uint8Array(e.subarray(a+8,a+o)),u={type:i,payload:s};if(Ci[i])u.children=Vt(s);t.push(u),a+=o}return t}function zt(e){let t=[],a=0;for(let i of e){let s=i.children?zt(i.children):i.payload,u=new Uint8Array(8);new DataView(u.buffer).setUint32(0,s.length+8),u.set(new TextEncoder().encode(i.type),4),t.push(u,s),a+=8+s.length}let r=new Uint8Array(a),o=0;for(let i of t)r.set(i,o),o+=i.length;return r}function ze(e,t){return String.fromCharCode(e[t],e[t+1],e[t+2],e[t+3])}function We(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],r=0;while(r+8<=e.length){let o=t.getUint32(r);if(o<8||r+o>e.length)break;a.push({type:ze(e,r+4),start:r,size:o}),r+=o}return a}function Pa(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],r=0;while(r+8<=e.length){let o=t.getUint32(r);if(o<8||r+o>e.length)break;a.push({type:ze(e,r+4),start:r,size:o}),r+=o}return a}class zn{b;pos=0;constructor(e){this.b=e}bit(){let e=this.b[this.pos>>3]>>7-(this.pos&7)&1;return this.pos++,e}bits(e){let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return t}ue(){let e=0;while(this.bit()===0)e++;let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return(1<<e)-1+t}se(){let e=this.ue();return e%2===1?(e+1)/2:-(e/2)}}function Ei(e){let t=[];for(let a=0;a<e.length;a++){if(a>=2&&e[a]===3&&e[a-1]===0&&e[a-2]===0)continue;t.push(e[a])}return new Uint8Array(t)}function Wn(e){if(e.length<4)return null;let t=Ei(e),a=new zn(t.subarray(1)),r=a.bits(8);a.bits(8),a.bits(8),a.ue();let o=1;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(r)){if(o=a.ue(),o===3)a.bit();if(a.ue(),a.ue(),a.bit(),a.bit())for(let _=0;_<(o!==3?8:12);_++){if(!a.bit())continue;let w=8,P=8,E=_<6?16:64;for(let R=0;R<E;R++){if(P!==0)P=(w+a.se()+256)%256;w=P===0?w:P}}}a.ue();let i=a.ue();if(i===0)a.ue();else if(i===1){a.bit(),a.se(),a.se();let _=a.ue();for(let w=0;w<_;w++)a.se()}a.ue(),a.bit();let s=a.ue()+1,u=a.ue()+1,d=a.bit();if(!d)a.bit();a.bit();let h=0,c=0,v=0,m=0;if(a.bit())h=a.ue(),c=a.ue(),v=a.ue(),m=a.ue();let l=o===1||o===2?2:1,p=o===1?2:1,b=s*16-(h+c)*l,y=(2-d)*u*16-(v+m)*p*(2-d);return b>0&&y>0?{width:b,height:y}:null}function qn(e,t){let a=new DataView(e.buffer,e.byteOffset,e.byteLength),r=t==="hvc1"||t==="hev1",o={},i=8;while(i+4<=e.length){let s=a.getUint32(i);if(s===0||i+4+s>e.length)break;let u=e.slice(i+4,i+4+s),d=r?u[0]>>1&63:u[0]&31;if(r?d===33:d===7)o.sps=u;else if(r?d===34:d===8)o.pps=u;i+=4+s}return o}function Jn(e,t){let a=Vt(e),r=a.find((o)=>o.type==="moov");if(!r?.children)return e;for(let o of r.children){if(o.type!=="trak"||!o.children)continue;let i=o.children.find((T)=>T.type==="mdia"),s=o.children.find((T)=>T.type==="tkhd");if(!i?.children||!s)continue;let u=i.children.find((T)=>T.type==="hdlr");if(!u||ze(u.payload,8)!=="vide")continue;let c=i.children.find((T)=>T.type==="minf")?.children?.find((T)=>T.type==="stbl")?.children?.find((T)=>T.type==="stsd");if(!c)continue;let v=c.payload;if(v.length<16)continue;let l=new DataView(v.buffer,v.byteOffset,v.byteLength).getUint32(8),p=ze(v,12);if(p!=="avc1"&&p!=="hev1"&&p!=="hvc1"||l<86||8+l>v.length)continue;let b=v.slice(16,8+l),y=Vt(b.subarray(78)),_=null,w="";for(let T of y){if(T.type==="avcC"&&t?.sps&&t?.pps){let{sps:C,pps:A}=t,N=new Uint8Array(8+C.length+1+2+A.length);N[0]=1,N[1]=C[1],N[2]=C[2],N[3]=C[3],N[4]=255,N[5]=225,N[6]=C.length>>8&255,N[7]=C.length&255,N.set(C,8);let J=8+C.length;N[J]=1,N[J+1]=A.length>>8&255,N[J+2]=A.length&255,N.set(A,J+3),T.payload=N,_=Wn(C)}if(T.type==="hvcC"&&p==="hev1"&&T.payload.length>22&&T.payload[22]>0)w="hvc1"}let P=zt(y),E=new Uint8Array(78+P.length);if(E.set(b.subarray(0,78),0),E.set(P,78),_){let T=new DataView(E.buffer,E.byteOffset,E.byteLength);T.setUint16(24,_.width),T.setUint16(26,_.height);let C=new DataView(s.payload.buffer,s.payload.byteOffset,s.payload.byteLength);C.setUint32(s.payload.length-8,_.width*65536),C.setUint32(s.payload.length-4,_.height*65536)}let R=w||p,L=new Uint8Array(8+E.length);new DataView(L.buffer).setUint32(0,L.length),L.set(new TextEncoder().encode(R),4),L.set(E,8);let I=v.subarray(8+l),g=new Uint8Array(8+L.length+I.length);g.set(v.subarray(0,8),0),g.set(L,8),g.set(I,8+L.length),c.payload=g}return zt(a)}function Zn(e){let t={videoTrackId:null,audioTrackId:null,videoCodec:""},a=new DataView(e.buffer,e.byteOffset,e.byteLength);for(let r of We(e.subarray(8))){if(r.type!=="trak")continue;let o=8+r.start,i=e.subarray(o+8,o+r.size),s=0,u="",d="";for(let h of We(i))if(h.type==="tkhd"){let c=i[h.start+8];s=a.getUint32(o+8+h.start+(c===1?28:20))}else if(h.type==="mdia"){let c=i.subarray(h.start+8,h.start+h.size);for(let v of We(c))if(v.type==="hdlr")u=ze(c,v.start+16);else if(v.type==="minf"){let m=c.subarray(v.start+8,v.start+v.size);for(let l of We(m)){if(l.type!=="stbl")continue;let p=m.subarray(l.start+8,l.start+l.size);for(let b of We(p))if(b.type==="stsd")d=ze(p,b.start+20)}}}if(u==="vide")t.videoTrackId=s,t.videoCodec=d;else if(u==="soun")t.audioTrackId=s}return t}function Yn(e,t,a,r){let o=new DataView(e.buffer,e.byteOffset,e.byteLength),i=0,s=e.subarray(8);for(let c of We(s)){if(c.type!=="traf")continue;let v=s.subarray(c.start+8,c.start+c.size);for(let m of We(v))if(m.type==="tfhd")i=o.getUint32(8+c.start+8+m.start+12)}if(i!==a)return!1;let u=new DataView(t.buffer,t.byteOffset,t.byteLength),d=r==="hvc1"||r==="hev1",h=8;while(h+4<=t.length){let c=u.getUint32(h);if(c===0||h+4+c>t.length)break;let v=t[h+4],m=d?v>>1&63:v&31;if(d?m===19||m===20||m===21:m===5)return!0;h+=4+c}return!1}var Li=60,xa=(e,t)=>{let a=Pa(e).find((r)=>r.type===t);return a?e.subarray(a.start,a.start+a.size):null};function Xn(){let e=[],t=null,a=!1;return(r)=>{if(a)return[r];if(e.push(r),e.length===1){let i=xa(r,"moov"),s=i&&Zn(i);if(!s||s.videoCodec!=="avc1")a=!0;else t=s.videoTrackId}else{let i=xa(r,"moof"),s=xa(r,"mdat");if(i&&s&&t!==null&&Yn(i,s,t,"avc1")){let u=qn(s,"avc1");if(u.sps&&u.pps)e[0]=Jn(e[0],u);a=!0}else if(e.length>Li)a=!0}if(!a)return[];let o=e;return e=[],o}}function Ca(){try{let e=localStorage.getItem("sawang-live-quality");return e==="high"||e==="low"?e:"auto"}catch{return"auto"}}function Qn(e){try{localStorage.setItem("sawang-live-quality",e)}catch{}}function Ea(){let e=Ca();if(e==="low")return!0;if(e==="high")return!1;try{return window.matchMedia("(max-width: 760px), (pointer: coarse)").matches}catch{return!1}}var Mi=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ri=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",_t=new URLSearchParams(location.search).get("mode")||(Mi||!Ri?"hls":"mse");function er(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`+(Ea()?"&low=1":"")}function Bi(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return k("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return k("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function tr(e,t,a){let r=!1,o=!1,i=null,s=null,u=()=>{},d=setTimeout(()=>{if(!o)m(k("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},_t==="hls"?15000:12000),h=(l,p,b)=>{if(a)a(l,p,b)};h("",k("Menghubungkan"),k("Menghubungkan…"));let c=()=>{if(o||r)return;o=!0,clearTimeout(d),h("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let v=()=>{if(r)return;r=!0,clearTimeout(d);try{if(s)s.close()}catch(l){}try{if(i)i.close()}catch(l){}u()},m=(l)=>{if(r)return;r=!0,clearTimeout(d),h("error",k("Gagal"),Bi(l||k("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(i)i.close()}catch(p){}u()};if(_t==="mse"){let l=t();s=new WebSocket(er(l)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,b=new p;e.src=URL.createObjectURL(b);let y=null,_=!1,w=0,P=[],E=Xn(),R=()=>{if(!y||y.updating||!P.length||r)return;let g=P.shift();w-=g.byteLength;try{y.appendBuffer(g)}catch(T){if(T.name==="QuotaExceededError")if(P.unshift(g),w+=g.byteLength,e.buffered.length)try{y.remove(0,Math.max(0,e.currentTime-10))}catch(A){}else m(k("Video tersendat."));else m(T.message||k("Gagal memutar video."))}},L=()=>{if(!y||y.updating||r)return;let g=e.buffered;if(!g.length)return;let T=e.currentTime-15;if(T>g.start(0)+5)try{y.remove(g.start(0),T)}catch(C){}},I=()=>{if(_||s.readyState!==1||b.readyState!=="open")return;_=!0;let g=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((T)=>p.isTypeSupported(`video/mp4; codecs="${T}"`));s.send(JSON.stringify({type:"mse",value:g.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},b.addEventListener("sourceopen",I,{once:!0}),s.onopen=I,s.onmessage=(g)=>{if(r)return;if(typeof g.data==="string"){let T;try{T=JSON.parse(g.data)}catch(C){return}if(T.type==="error")m(T.value||k("Gagal memuat video."));else if(T.type==="mse")try{y=b.addSourceBuffer(T.value),y.mode="segments",y.addEventListener("updateend",()=>{if(r)return;let C=e.buffered;if(C.length){let A=C.end(C.length-1);if(Math.abs(e.currentTime-A)>1.5)e.currentTime=Math.max(0,A-0.2)}L(),R()}),e.play().catch(()=>{}),R()}catch(C){m(C.message||k("Browser tidak mendukung pemutaran video ini."))}}else{for(let T of E(new Uint8Array(g.data)))P.push(T),w+=T.byteLength;if(P.length>240||w>8388608)P.splice(0,Math.floor(P.length/2)),w=P.reduce((T,C)=>T+C.byteLength,0);R()}}}else if(_t==="hls")e.onerror=()=>m(k("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`+(Ea()?"&low=1":""),e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=t();s=new WebSocket(er(l)),s.binaryType="arraybuffer",i=new RTCPeerConnection({iceServers:[]});let p=typeof i.addTransceiver==="function";if(p){let b=new MediaStream,y=i.addTransceiver("video",{direction:"recvonly"});b.addTrack(y.receiver.track);let _=i.addTransceiver("audio",{direction:"recvonly"});b.addTrack(_.receiver.track),e.srcObject=b}else i.onaddstream=(b)=>{e.srcObject=b.stream};s.onopen=async()=>{try{i.onicecandidate=(y)=>{if(y.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:y.candidate.candidate}))};let b=p?await i.createOffer():await i.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await i.setLocalDescription(b),s.send(JSON.stringify({type:"webrtc/offer",value:i.localDescription.sdp}))}catch(b){m(k("Gagal menghubungkan."))}},s.onmessage=async(b)=>{try{let y=JSON.parse(b.data);if(y.type==="webrtc/candidate")await i.addIceCandidate({candidate:y.value,sdpMid:"0"});else if(y.type==="webrtc/answer")await i.setRemoteDescription({type:"answer",sdp:y.value});else if(y.type==="error")m(y.value||k("Gagal memuat video."))}catch(y){}}}if(s)s.onclose=()=>m(k("Koneksi terputus.")),s.onerror=()=>m(k("Gagal menghubungkan."));return v}var Ai=K.bind(z);function Wt({videoRef:e,streamKey:t,getName:a,paused:r,onState:o,retry:i,style:s,ariaLabel:u,muted:d}){let h=O(a);h.current=a;let c=O(o);c.current=o;let v=O(d!==!1);return v.current=d!==!1,B(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),B(()=>{let m=e.current;if(!m||r)return;m.muted=v.current;let l=tr(m,()=>h.current(),(p,b,y)=>{if(c.current)c.current(p,b,y)});return()=>{l()}},[t,r,i]),Ai`<video ref=${e} autoplay playsinline style=${s} aria-label=${u}></video>`}var La=null;function Ma(e){La=e}async function Ra(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function ar(e,t){let a=await Ra(e,t);if(a.status===401&&e.indexOf("/api/auth/")!==0){if(La)La()}return a}async function re(e,t){let a=await ar(e,t),r={};try{r=await a.json()}catch(o){}if(!a.ok){let o=a.status===502||a.status===503||a.status===504?k("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${a.status}`,i=Error(r.error||o);throw i.status=a.status,i}return r}var Ba=()=>Ra("/api/auth/status").then((e)=>e.json()),nr=(e)=>re("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),rr=(e)=>re("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),ir=()=>Ra("/api/auth/logout",{method:"POST"}).catch(()=>{}),or=(e,t,a=!1)=>re("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:a})}),sr=()=>re("/api/streams"),lr=()=>re("/api/meta"),ur=()=>re("/api/scan"),dr=(e)=>re("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Aa=(e)=>ar("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),cr=(e)=>re("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),mr=(e,t,a,r)=>re("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:a,serial:r})}),pr=(e)=>re("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var gr=()=>re("/api/branding",{cache:"no-store"}),hr=(e)=>re("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),fr=()=>re("/api/branding",{method:"DELETE"}),br=()=>re("/api/branding/background",{method:"DELETE"}),kr=(e,t="image/jpeg")=>re("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),vr=()=>re("/api/branding/logo",{method:"DELETE"}),yr=(e,t="image/png")=>re("/api/branding/logo",{method:"PUT",headers:{"Content-Type":t},body:e}),Da=()=>re("/api/recordings/settings"),Ia=(e)=>re("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),$r=()=>re("/api/recordings/status"),wr=()=>re("/api/recordings/usage"),_r=(e)=>re("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function ot(e){if("EventSource"in window){let a=new EventSource("/api/recordings/events");return a.addEventListener("refresh",e),()=>a.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var qt=(e,t)=>{let[a,r,o]=t.split("-").map(Number),i=new URLSearchParams({camera:e||"",from:String(new Date(a,r-1,o).getTime()),to:String(new Date(a,r-1,o+1).getTime())});return re("/api/recordings?"+i.toString())},Tr=(e)=>{let t=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return re("/api/recordings/days?"+t.toString())},Jt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),Sr=(e,t,a,r=4)=>re("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:a,speed:r})}),Tt=()=>re("/api/update/status"),Pr=()=>re("/api/update/check",{method:"POST"}),xr=()=>re("/api/update/apply",{method:"POST"}),Cr=(e)=>re("/api/fs/dirs?path="+encodeURIComponent(e||"")),Er=(e,t)=>re("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Zt(e,t,a){let r=await Da(),o=new Set(e.concat([t])),i=new Set(r.cameras===null?o:r.cameras);if(a)i.add(t);else i.delete(t);let s=Array.from(o).every((u)=>i.has(u))?null:Array.from(i);return Ia(Object.assign({},r,{enabled:a?!0:r.enabled,cameras:s}))}var Yt=()=>re("/api/adb"),Lr=()=>re("/api/adb/open",{method:"POST"});var Xt=K.bind(z),Ke="PointerEvent"in window;function Qt({camera:e,hasPtz:t,hasDiag:a,recording:r,paused:o,onOpen:i,onEdit:s,onDelete:u}){let{toast:d,askConfirm:h}=$e(ke),c=O(null),v=O(null),m=O(null),l=O(e.name);l.current=e.name;let[p,b]=f({state:"",label:k("Menghubungkan"),msg:""}),[y,_]=f(0),[w,P]=f(!1),[E,R]=f({s:1,x:0,y:0}),[L,I]=f(!1),[g,T]=f(!1),[C,A]=f(null),[N,J]=f(!1),[te,ae]=f(!0),[F,X]=f(!1),me=N||F,ue=O(null),pe=O(null),q=O(null),le=O(0),Ce=O(0),Te=(S,M,Y)=>{let V=v.current;if(!V)return{s:S,x:M,y:Y};let Pe=(S-1)*V.clientWidth/2,Fe=(S-1)*V.clientHeight/2;return{s:S,x:Math.max(-Pe,Math.min(Pe,M)),y:Math.max(-Fe,Math.min(Fe,Y))}},we=(S)=>{let M=Math.max(1,Math.min(5,Math.round(S*100)/100));if(M===1)R({s:1,x:0,y:0});else R(Te(M,E.x,E.y))},de=(S,M,Y,V)=>{if(E.s===1||S&&S.closest&&S.closest(".overlay, button"))return!1;return pe.current={id:M,x:Y,y:V,vx:E.x,vy:E.y,s:E.s},I(!0),!0},Z=(S,M,Y)=>{let V=pe.current;if(!V||S!==V.id)return;let Pe=V.vx+(M-V.x),Fe=V.vy+(Y-V.y);R(Te(V.s,Pe,Fe))},ie=(S)=>{let M=pe.current;if(!M||S!==M.id)return;pe.current=null,I(!1)},he=(S)=>{if(!de(S.target,S.pointerId,S.clientX,S.clientY))return;S.currentTarget.setPointerCapture(S.pointerId)},ce=(S)=>Z(S.pointerId,S.clientX,S.clientY),_e=(S)=>ie(S.pointerId),Re=(S)=>{let M=S.touches[0];if(M&&de(S.target,M.identifier,M.clientX,M.clientY))S.preventDefault()},He=(S)=>{let M=pe.current;if(!M)return;for(let Y=0;Y<S.touches.length;Y++){let V=S.touches[Y];if(V.identifier===M.id){S.preventDefault(),Z(V.identifier,V.clientX,V.clientY);return}}},je=(S)=>{for(let M=0;M<S.changedTouches.length;M++)ie(S.changedTouches[M].identifier)},Ie=(S)=>{if(S.button!==0)return;if(!de(S.target,-1,S.clientX,S.clientY))return;S.preventDefault();let M=(V)=>Z(-1,V.clientX,V.clientY),Y=()=>{window.removeEventListener("mousemove",M),window.removeEventListener("mouseup",Y),ie(-1)};window.addEventListener("mousemove",M),window.addEventListener("mouseup",Y)},Se=async(S,M)=>{try{let Y=await Sr(l.current,S,M,4);if(Y&&Y.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(Y.error||k("tidak ada keterangan"))}))}catch(Y){let V=Y&&Y.status?Y.message||k("tidak ada keterangan"):k("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(V)}))}},ge=()=>{let S=q.current;if(!S)return;let M=Math.max(0,500-(performance.now()-le.current));if(q.current=null,A(null),window.clearTimeout(Ce.current),M>0)Ce.current=window.setTimeout(()=>Se(S,"stop"),M);else Se(S,"stop")},U=(S)=>{if(window.clearTimeout(Ce.current),q.current===S)return;if(q.current){let M=q.current;q.current=null,A(null),Se(M,"stop")}q.current=S,le.current=performance.now(),A(S),Se(S,"start")};B(()=>{let S=()=>ge();window.addEventListener("blur",S);let M=()=>J($t()===c.current);return document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",M),()=>{if(window.removeEventListener("blur",S),document.removeEventListener("fullscreenchange",M),document.removeEventListener("webkitfullscreenchange",M),window.clearTimeout(Ce.current),q.current){let Y=q.current;q.current=null,Se(Y,"stop")}}},[]),B(()=>{let S=c.current;if(!S||typeof IntersectionObserver!=="function")return;let M=new IntersectionObserver((Y)=>{for(let V of Y)ae(V.isIntersecting)},{rootMargin:"200px"});return M.observe(S),()=>M.disconnect()},[]),$n(()=>{if(!F){if(ue.current!==null)window.scrollTo(0,ue.current);ue.current=null;return}let S=(M)=>{if(M.key==="Escape")X(!1)};return document.body.classList.add("cam-full"),document.addEventListener("keydown",S),()=>{document.body.classList.remove("cam-full"),document.removeEventListener("keydown",S)}},[F]);let W=()=>{if(g)ge();T(!g)},Q=()=>{let S=m.current;if(!S||!S.videoWidth)return;let M=document.createElement("canvas");M.width=S.videoWidth,M.height=S.videoHeight;let Y=M.getContext("2d");if(!Y)return;Y.drawImage(S,0,0),M.toBlob((V)=>{if(!V)return;let Pe=document.createElement("a"),Fe=URL.createObjectURL(V),St="download"in HTMLAnchorElement.prototype;if(Pe.href=Fe,Pe.download=`${l.current}-${Date.now()}.jpg`,!St)Pe.target="_blank";Pe.click(),setTimeout(()=>URL.revokeObjectURL(Fe),St?1000:1e4)},"image/jpeg",0.9)},oe=()=>{let S=c.current;if(!S)return;if(F)X(!1);else if($t()===S)Ht();else if(Nn())jt(S);else ue.current=window.scrollY,X(!0)},H=async()=>{let S=l.current;if(await h({title:n("Hapus kamera {name}?",{name:S}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(S)},G=(S,M,Y)=>Xt`<button
    type="button"
    key=${S}
    data-dir=${S}
    class=${C===S?"active":""}
    aria-label=${M}
    onPointerDown=${(V)=>{V.preventDefault(),V.currentTarget.setPointerCapture(V.pointerId),U(S)}}
    onPointerUp=${ge}
    onPointerCancel=${ge}
    onLostPointerCapture=${ge}
    onTouchStart=${Ke?null:(V)=>{V.preventDefault(),U(S)}}
    onTouchEnd=${Ke?null:ge}
    onTouchCancel=${Ke?null:ge}
    onMouseDown=${Ke?null:(V)=>{if(V.button!==0)return;if(V.preventDefault(),q.current===S)return;U(S);let Pe=()=>{window.removeEventListener("mouseup",Pe),ge()};window.addEventListener("mouseup",Pe)}}
    onKeyDown=${(V)=>{if((V.key==="Enter"||V.key===" ")&&!V.repeat)V.preventDefault(),U(S)}}
    onKeyUp=${(V)=>{if(V.key==="Enter"||V.key===" ")ge()}}
    onBlur=${ge}
  >
    <${ee} name=${Y} />
  </button>`,ne="cam"+(_t==="mse"?" mse":"")+(me?" is-full":"")+(F?" in-page":"")+(E.s>1?" zoomed":"")+(L?" dragging":"");return Xt`<article class=${ne} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${v}
      onPointerDown=${he}
      onPointerMove=${ce}
      onPointerUp=${_e}
      onPointerCancel=${_e}
      onTouchStart=${Ke?null:Re}
      onTouchMove=${Ke?null:He}
      onTouchEnd=${Ke?null:je}
      onTouchCancel=${Ke?null:je}
      onMouseDown=${Ke?null:Ie}
    >
      <${Wt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!w}
        getName=${()=>l.current}
        paused=${o||!te}
        retry=${y}
        style=${`transform:translate(${E.x}px, ${E.y}px) scale(${E.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(S,M,Y)=>b({state:S,label:M,msg:Y||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>i(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+p.state}>${n(p.label)}</span>
          <span class="rec" hidden=${!r}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(w?" on":"")}
            aria-label=${w?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(w)}
            title=${n("Suara")}
            onClick=${()=>P(!w)}
          >
            <${ee} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Q}>
            <${ee} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${me?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${oe}
          >
            <${ee} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(p.msg?" show":"")}>
        <span class="msg-text">${n(p.msg)}</span>
        <button type="button" class="retry" hidden=${p.state!=="error"} onClick=${()=>_(y+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>we(E.s-0.25)}>
          <${ee} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>we(1)}
        >
          ${E.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>we(E.s+0.25)}>
          <${ee} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" aria-label=${n("Detail")} title=${n("Detail")} onClick=${()=>i(e.name)}>
          <${ee} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${t&&Xt`<button type="button" class="btn ptz-toggle" aria-label="PTZ" title="PTZ" aria-expanded=${String(g)} onClick=${W}>
          <${ee} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" aria-label=${n("Ubah")} title=${n("Ubah")} onClick=${()=>s(e.name)}>
          <${ee} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} title=${n("Hapus kamera")} onClick=${H}>
          <${ee} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${t&&Xt`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!g}>
        ${a&&G("up-left",n("Kiri atas"),"upLeft")}
        ${G("up",n("Atas"),"up")}
        ${a&&G("up-right",n("Kanan atas"),"upRight")}
        ${G("left",n("Kiri"),"left")}
        ${G("right",n("Kanan"),"right")}
        ${a&&G("down-left",n("Kiri bawah"),"downLeft")}
        ${G("down",n("Bawah"),"down")}
        ${a&&G("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var Ua=K.bind(z),Mr=[{value:"",label:k("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Rr(e){if(!e)return k("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return k("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Br({mode:e,editName:t,editMeta:a,prefill:r,streams:o,onClose:i,onSaved:s,onRenamed:u}){let{toast:d}=$e(ke),h=e==="edit"?t||"":"",[c,v]=f({name:h,ip:e==="add"&&r&&r.ip?r.ip:"",user:e==="add"&&r?.user||"",pass:"",url:"",serial:e==="edit"&&a?a.serial:"",record:!0}),[m,l]=f((e==="edit"?a?.vendor:r?.vendor)||""),[p,b]=f({}),[y,_]=f(!1),[w,P]=f(null),[E,R]=f(0),[L,I]=f(!1),[g,T]=f(""),[C,A]=f("preview-state"),[N,J]=f({state:"",label:"",msg:""}),[te,ae]=f(!1),[F,X]=f(!1),[me,ue]=f({text:"",ok:!0}),pe=O(e==="add"&&r&&r.xaddr?r.xaddr:""),q=O(null);q.current=w;let le=O(null),Ce=O(null),Te=O({});Te.current.name=le.current;let we=(U,W)=>(Q)=>{if(Te.current[U]=Q,W)W.current=Q};B(()=>{if(le.current){if(le.current.focus(),h)le.current.select()}return()=>{if(q.current&&q.current.name)Aa(q.current.name)}},[]);let de=(U)=>{b((W)=>{if(!(U in W))return W;let Q=Object.assign({},W);return delete Q[U],Q})},Z=(U)=>{if(U&&q.current&&q.current.name)Aa(q.current.name);P(null),I(!1),T(""),A("preview-state"),J({state:"",label:"",msg:""})},ie=(U,W)=>{if(v((Q)=>{let oe=Object.assign({},Q);return oe[U]=W,oe}),de(U),q.current)Z(!0)},he=(U)=>{if(l(U),de("vendor"),U!=="ezviz")v((W)=>Object.assign({},W,{serial:""}));if(q.current)Z(!0)},ce=(U)=>{let W={},Q=c.name.trim();if(U){let M=Rr(Q);if(M)W.name=M}let oe=c.ip.trim(),H=c.url.trim(),G=c.serial.trim();if(G&&!/^[A-Za-z0-9_-]{4,64}$/.test(G))W.serial=k("Nomor seri tidak valid.");if(G&&!m)W.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");let ne="",S="";if(H.indexOf("rtsp://")===0||H.indexOf("rtsps://")===0)ne=H;else if(H.indexOf("/")===0)S=H;else if(H)W.url=k("Alamat video harus diawali rtsp:// atau /.");if(!oe&&!ne&&!pe.current&&!W.url)W.ip=k("Isi IP kamera atau alamat video kamera.");if(Object.keys(W).length)return{errors:W};return{errors:W,body:{name:Q,ip:oe,user:c.user,pass:c.pass,url:ne,path:S,xaddr:pe.current,vendor:m,serial:G}}},_e=(U)=>{b(U);let W=Object.keys(U)[0];if(W){let Q=Te.current[W];if(Q&&Q.focus)Q.focus()}},Re=async()=>{ue({text:"",ok:!0}),b({});let U=ce(!1);if(Object.keys(U.errors).length){_e(U.errors);return}let W=c.name.trim()||"preview",Q=Object.assign({},U.body,{name:W});Z(!0),ae(!0),I(!0),T("Menguji koneksi…"),A("preview-state");try{let oe=await dr(Q),H={name:oe.preview,brand:oe.brand||"",model:oe.model||""};q.current=H,P(H),R((ne)=>ne+1);let G=[H.brand,H.model].filter(Boolean).join(" ");T(G?n("Terhubung: {camera}",{camera:G}):n("Terhubung. Menunggu video…"))}catch(oe){A("preview-state error"),T(oe.message||k("Gagal menghubungkan."))}finally{ae(!1)}},He=(U,W,Q)=>{if(J({state:U,label:W,msg:Q||""}),U==="live"){let oe=q.current,H=oe?[oe.brand,oe.model].filter(Boolean).join(" "):"";A("preview-state ok"),T(H?n("Terhubung: {camera}",{camera:H}):n("Langsung"))}else if(U==="error")A("preview-state error"),T(Q||k("Gagal menghubungkan."))},je=async(U)=>{U.preventDefault(),ue({text:"",ok:!0});let W=c.name.trim();if(h){let G=Rr(W);if(G){_e({name:G});return}let ne=c.serial.trim(),S={};if(ne&&!/^[A-Za-z0-9_-]{4,64}$/.test(ne))S.serial=k("Nomor seri tidak valid.");if(ne&&!m)S.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(S).length){_e(S);return}let M=m!==(a?.vendor||"")||ne!==(a?.serial||"");if(W===h&&!M){i();return}X(!0);try{await mr(h,W,m,ne);let Y=h;i(),d(W===h?n("Kamera {name} diperbarui",{name:W}):n("Kamera {old} diubah menjadi {name}",{old:Y,name:W})),u(Y,W)}catch(Y){ue({text:Y.message||k("Gagal menyimpan."),ok:!1})}finally{X(!1)}return}b({});let Q=ce(!0);if(Object.keys(Q.errors).length){_e(Q.errors);return}X(!0);let oe=q.current?Object.assign({},Q.body,{preview:q.current.name}):Q.body,H=c.record;try{let G=await cr(oe),ne=[G.brand,G.model].filter(Boolean).join(" "),S="";try{await Zt(Object.keys(o),W,H)}catch(M){S=M.message||k("tidak ada keterangan")}if(Z(!0),i(),s(W),d(ne?n("Kamera {name} ditambahkan ({camera})",{name:W,camera:ne}):n("Kamera {name} ditambahkan",{name:W})),S)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(S)}))}catch(G){if(C.indexOf("error")>=0)T(""),A("preview-state"),I(!1),P(null);ue({text:G.message||k("Gagal menyimpan."),ok:!1})}finally{X(!1)}},Ie=m==="ezviz",Se=m==="v380"?n("Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380."):m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Mr.find((U)=>U.value===m)||{label:m}).label}):"",ge=(U)=>Ua`<span class="field-error" data-error-for=${U} hidden=${!p[U]}>${n(p[U]||"")}</span>`;return Ua`<${et} onClose=${()=>{Z(!0),i()}} labelledBy="addTitle">
    <form id="addForm" class=${h?"editing":""} novalidate onSubmit=${je}>
      <div class="dialog-head">
        <h2 id="addTitle">${h?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{Z(!0),i()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>${n("Nama kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${we("name",le)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${p.name?"invalid":null}
            value=${c.name}
            onInput=${(U)=>ie("name",U.currentTarget.value)}
          />
          ${ge("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${it}
            value=${m}
            options=${Mr.map((U)=>({value:U.value,label:n(U.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${he}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Se}>${Se}</span>
          ${ge("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ie}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${we("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(U)=>ie("serial",U.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${ge("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${we("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${p.ip?"invalid":null}
            value=${c.ip}
            onInput=${(U)=>ie("ip",U.currentTarget.value)}
          />
          ${ge("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${we("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(U)=>ie("user",U.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${we("pass")}
              name="pass"
              type=${y?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(U)=>ie("pass",U.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(y)}
              title=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{_(!y),window.setTimeout(()=>{if(Te.current.pass)Te.current.pass.focus()},0)}}
            >
              <${Ft} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${we("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${p.url?"invalid":null}
            value=${c.url}
            onInput=${(U)=>ie("url",U.currentTarget.value)}
          />
          ${ge("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(U)=>v((W)=>Object.assign({},W,{record:U.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!L}>
        <div id="previewMount">
          ${w&&Ua`<div class="preview-cam">
            <${Wt}
              videoRef=${Ce}
              streamKey=${E}
              getName=${()=>q.current?q.current.name:""}
              retry=${E}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${He}
            />
            <span class=${"state "+N.state} hidden=${!N.label}>${n(N.label)}</span>
            <div class=${"msg"+(N.msg?" show":"")}>
              <span class="msg-text">${n(N.msg)}</span>
              <button type="button" class="retry" hidden=${N.state!=="error"} onClick=${Re}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${C} role="status" aria-live="polite">${n(g)}</p>
      </div>
      <p id="addResult" class=${"result "+(me.ok?"ok":"error")} role="status" hidden=${!me.text}>
        ${n(me.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{Z(!0),i()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${te} onClick=${Re}>
          ${te?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${F}>
          ${F?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var ea=K.bind(z),Ar=7;function Di(e,t){if(t<=Ar)return Array.from({length:t},(a,r)=>r+1);if(e<=4)return[1,2,3,4,5,0,t];if(e>=t-3)return[1,0,t-4,t-3,t-2,t-1,t];return[1,0,e-1,e,e+1,0,t]}function Dr({page:e,pages:t,onPage:a}){let r=(o)=>{o.preventDefault();let i=o.currentTarget.elements.namedItem("page"),s=Math.floor(Number(i.value));if(i.value="",s>=1)a(Math.min(s,t))};return ea`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
    <div class="pager-row">
      <button type="button" class="pager-btn" aria-label=${n("Halaman sebelumnya")} disabled=${e===1} onClick=${()=>a(e-1)}>‹</button>
      ${Di(e,t).map((o,i)=>o?ea`<button
              key=${o}
              type="button"
              class=${"pager-btn"+(o===e?" active":"")}
              aria-label=${n("Halaman {page}",{page:o})}
              aria-current=${o===e?"page":void 0}
              onClick=${()=>a(o)}
            >
              ${o}
            </button>`:ea`<span key=${"gap"+i} class="pager-gap" aria-hidden="true">…</span>`)}
      <button type="button" class="pager-btn" aria-label=${n("Halaman berikutnya")} disabled=${e===t} onClick=${()=>a(e+1)}>›</button>
    </div>
    ${t>Ar&&ea`<form class="pager-jump" onSubmit=${r}>
      <label>${n("Ke halaman")} <input name="page" type="number" inputmode="numeric" min="1" max=${t} required /></label>
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>`}
  </nav>`}var qe=K.bind(z),ta=15,tt={hour:"",page:1};function Ir(e){let t=e.get("hour")||"",a=e.get("page")||"";return{hour:/^([01]\d|2[0-3])$/.test(t)?t:"",page:/^[1-9]\d{0,4}$/.test(a)?Number(a):1}}function aa(e,{hour:t,page:a}){if(t)e.set("hour",t);if(a>1)e.set("page",String(a))}function Ii(e){let t=new Date(e.startedAt).getHours(),a=new Date(e.endedAt).getHours(),r=[t];for(let o=t+1;o<=(a<t?23:a);o++)r.push(o);return r}function na({segments:e,loading:t,error:a,activeId:r,showCamera:o,position:i,onPosition:s,onPick:u}){let{hour:d,page:h}=i,c=rt(()=>{let b=new Map;for(let y of e)for(let _ of Ii(y)){let w=String(_).padStart(2,"0"),P=b.get(w);if(P)P.push(y);else b.set(w,[y])}return b},[e]);if(t)return qe`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(a)return qe`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(a)})}</p>`;if(!e.length)return qe`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let v=c.get(d)||e,m=Math.ceil(v.length/ta),l=Math.min(h,m),p=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((b)=>({value:b,label:`${b}:00–${b}:59 (${c.get(b).length})`})));return qe`<${Ne}>
    ${e.length>ta&&qe`<div class="rec-hour">
      <${it}
        value=${c.has(d)?d:""}
        options=${p}
        ariaLabel=${n("Pilih jam")}
        onChange=${(b)=>s({hour:b,page:1})}
      />
    </div>`}
    <ul class="rec-list" key=${d+"/"+l}>
      ${v.slice((l-1)*ta,l*ta).map((b)=>qe`<li key=${b.id} class=${r===b.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(r===b.id?" active":"")}
            onClick=${()=>u(b)}
          >
            ${o&&qe`<span class="rec-cam" title=${b.camera}>${b.camera}</span>`}
            <span class="rec-when">
              <span class="rec-range">${Ge(b.startedAt)}–${Ge(b.endedAt)}</span>
              <span class="rec-size">${De(b.bytes)}</span>
            </span>
          </button>
          <a class="rec-dl" href=${`/api/recordings/file?id=${b.id}&dl=1`}>${n("Unduh")}</a>
        </li>`)}
    </ul>
    ${m>1&&qe`<${Dr} page=${l} pages=${m} onPage=${(b)=>s({hour:d,page:b})} />`}
  <//>`}var Ui=K.bind(z);function ra(e,t){let[a,r]=f(null);return B(()=>{let o=!0;return Tr(e).then((i)=>o&&r(i.days||[])).catch(()=>o&&r(null)),()=>{o=!1}},[e,t]),a}var Ur=(e)=>{let[t,a,r]=e.split("-").map(Number);return new Date(t,a-1,r).toLocaleDateString(Dt(),{day:"numeric",month:"short",year:"numeric"})};function ia({days:e}){if(!e||!e.length)return null;let t=Ur(e[0]),a=Ur(e[e.length-1]);return Ui`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:t}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:t,to:a,count:e.length})}
  </p>`}var Na=K.bind(z),oa="PointerEvent"in window;function Nr(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function sa({src:e,label:t,variant:a,onBackLive:r,onClose:o,toast:i}){let s=O(null),u=O(null),d=O(null),h=O(!1),[c,v]=f(!1),[m,l]=f(!1),[p,b]=f({text:"0:00 / 0:00",seek:0}),y=O(i);y.current=i,B(()=>{let g=u.current;if(!g||!e)return;g.muted=!1,l(!1),g.src=e,h.current=!1,b({text:"0:00 / 0:00",seek:0}),g.play().catch(()=>{});let T=()=>v(!g.paused),C=()=>l(g.muted),A=()=>{let J=`${Nr(g.currentTime)} / ${Nr(g.duration)}`;if(!h.current&&Number.isFinite(g.duration)&&g.duration>0){let te=Math.round(g.currentTime/g.duration*1000);b({text:J,seek:te})}else b((te)=>({text:J,seek:te.seek}))},N=()=>{let J=g.error&&g.error.code;if(J&&y.current)y.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:J}))};return g.addEventListener("play",T),g.addEventListener("pause",T),g.addEventListener("timeupdate",A),g.addEventListener("loadedmetadata",A),g.addEventListener("durationchange",A),g.addEventListener("volumechange",C),g.addEventListener("error",N),T(),C(),A(),()=>{g.removeEventListener("play",T),g.removeEventListener("pause",T),g.removeEventListener("timeupdate",A),g.removeEventListener("loadedmetadata",A),g.removeEventListener("durationchange",A),g.removeEventListener("volumechange",C),g.removeEventListener("error",N),g.pause(),g.removeAttribute("src"),g.load()}},[e]);let _=()=>{let g=u.current;if(!g)return;if(g.paused)g.play().catch(()=>{});else g.pause()},w=()=>{let g=u.current;if(!g)return;g.muted=!g.muted,l(g.muted)},P=()=>{if($t()){Ht();return}let g=s.current&&s.current.closest(".cam-playback")||s.current;if(g)jt(g)},E=()=>{h.current=!0},R=(g)=>{let T=u.current,C=Number(g.currentTarget.value);if(b((A)=>({text:A.text,seek:C})),T&&Number.isFinite(T.duration)&&T.duration>0)T.currentTime=C/1000*T.duration},L=()=>{h.current=!1},I=Na`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${E}
    onInput=${R}
    onPointerUp=${L}
    onPointerCancel=${L}
    onTouchStart=${oa?null:E}
    onTouchEnd=${oa?null:L}
    onTouchCancel=${oa?null:L}
    onMouseDown=${oa?null:()=>{E();let g=()=>{window.removeEventListener("mouseup",g),L()};window.addEventListener("mouseup",g)}}
    onBlur=${L}
  />`;if(a==="cam")return Na`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${u} playsinline aria-label=${t||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${w}
            >
              <${ee} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${P}>
              <${ee} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${_}>
          <${ee} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${I}
        <button type="button" class="btn pb-live" onClick=${r}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return Na`<div class="player" ref=${s}>
    <video ref=${u} playsinline aria-label=${t||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${_}>
        <${ee} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
      ${I}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${w}
      >
        <${ee} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${P}>
        <${ee} name="full" />
      </button>
    </div>
  </div>`}var Oa=K.bind(z);function Or({camera:e,hasPtz:t,hasDiag:a,paused:r,streams:o,initialDate:i="",initialPosition:s=tt,recStatus:u,refreshStatus:d,recVersion:h,onBack:c,onEdit:v,onDelete:m}){let{toast:l}=$e(ke),[p,b]=f(i||Ae()),[y,_]=f(s),[w,P]=f([]),[E,R]=f(!0),[L,I]=f(""),[g,T]=f(null),[C,A]=f(null),N=ra(e.name,`${h}/${p}/${w.length>0}`),J=O(null);B(()=>{b(i||Ae()),_(s)},[s]),B(()=>{let Z=new URLSearchParams({date:p||Ae()});aa(Z,y);let ie=`#/cam/${e.name}?${Z.toString()}`;if(location.hash!==ie)history.replaceState(null,"",ie)},[e.name,p,y]);let te=u&&u.cameras?u.cameras[e.name]:void 0,ae=!!te&&te.state==="recording",F=!u||!u.settings?!0:u.settings.cameras===null||u.settings.cameras.indexOf(e.name)>=0,[X,me]=f(F);B(()=>{me(F)},[F,e.name]);let ue=!!(u&&u.cameras),pe=!1,q="",le="rec-note";if(ue)if(te&&te.state==="recording")pe=!1;else if(te&&te.state==="connecting")pe=!0,q=n("Menghubungkan perekam…");else if(te&&te.state==="error")pe=!0,q=n("Rekaman gagal: {reason}",{reason:n(te.error||k("tidak ada keterangan"))}),le="rec-note error";else pe=!0,q=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");B(()=>{let Z=!0,ie=async(ce=!1)=>{if(!ce)R(!0),I("");try{let _e=await qt(e.name,p||Ae());if(!Z)return;P(_e.segments||[])}catch(_e){if(!Z||ce)return;P([]),I(_e.message||k("tidak ada keterangan"))}finally{if(Z&&!ce)R(!1)}};ie();let he=ot(()=>{ie(!0)});return()=>{Z=!1,he()}},[e.name,p,h]),B(()=>{if(te&&te.state==="connecting"){let Z=setTimeout(()=>d(),1000);return()=>clearTimeout(Z)}},[u,e.name]),B(()=>{if(C&&J.current){let Z=J.current.getBoundingClientRect(),ie=window.innerHeight||document.documentElement.clientHeight,he=0;if(Z.top<0)he=Z.top;else if(Z.bottom>ie)he=Math.min(Z.bottom-ie,Z.top);if(he)window.scrollBy(0,he)}},[C]);let Ce=(Z)=>{A(null),T(null),b(Z),_(tt)},Te=(Z)=>{T(Z.id),A(Z)},we=()=>{A(null),T(null),d()},de=async(Z)=>{let ie=Z.currentTarget.checked;me(ie);try{await Zt(o,e.name,ie),l(n(ie?k("Rekaman {name} diaktifkan"):k("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(he){me(!ie),l(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(he.message||k("tidak ada keterangan"))}))}};return Oa`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${c}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!ae}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!C}>
          ${!C&&Oa`<${Qt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${a}
            recording=${ae}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${v}
            onDelete=${m}
          />`}
        </div>
        ${C&&Oa`<div ref=${J}>
          <${sa}
            key=${C.id}
            src=${Jt(C.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Ge(C.startedAt),to:Ge(C.endedAt)})}
            onBackLive=${we}
            toast=${l}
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
                checked=${X}
                onChange=${de}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${Gt} value=${p} ariaLabel=${n("Pilih tanggal")} days=${N} onChange=${Ce} />
          </div>
        </div>
        <${ia} days=${N} />
        <p id="camRecNote" class=${le} hidden=${!pe}>${q}</p>
        <${na}
          segments=${w}
          loading=${E}
          error=${L}
          activeId=${g}
          showCamera=${!1}
          position=${y}
          onPosition=${_}
          onPick=${Te}
        />
      </div>
    </div>
  </section>`}var ja=K.bind(z);function jr({streams:e,streamsReady:t=!0,initialCamera:a="",initialDate:r="",initialPosition:o=tt,recVersion:i,onBack:s,onOpenSettings:u}){let{toast:d}=$e(ke),[h,c]=f(a),[v,m]=f(r||Ae()),[l,p]=f(o),[b,y]=f([]),[_,w]=f(!0),[P,E]=f(""),[R,L]=f(null),[I,g]=f(null),T=ra(h,`${i}/${v}/${b.length>0}`),C=[{value:"",label:n("Semua kamera")}].concat(e.map((ae)=>({value:ae,label:ae}))),A=e.join("|");B(()=>{c(a),m(r||Ae()),p(o)},[o]),B(()=>{if(!t||!h)return;if(e.indexOf(h)<0)c("")},[t,A,h]),B(()=>{let ae=new URLSearchParams;if(h)ae.set("camera",h);ae.set("date",v||Ae()),aa(ae,l);let F=`#/rekaman?${ae.toString()}`;if(location.hash!==F)history.replaceState(null,"",F)},[h,v,l]),B(()=>{g(null),L(null);let ae=!0,F=async(me=!1)=>{if(!me)w(!0),E("");try{let ue=await qt(h,v||Ae());if(!ae)return;y(ue.segments||[])}catch(ue){if(!ae||me)return;y([]),E(ue.message||k("tidak ada keterangan"))}finally{if(ae&&!me)w(!1)}};F();let X=ot(()=>{F(!0)});return()=>{ae=!1,X()}},[h,v,i]);let N=(ae)=>{c(ae),p(tt)},J=(ae)=>{m(ae),p(tt)},te=(ae)=>{L(ae.id),g(ae)};return ja`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${s}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${u}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${it} value=${h} options=${C} ariaLabel=${n("Kamera")} onChange=${N} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Gt} value=${v} ariaLabel=${n("Pilih tanggal")} days=${T} onChange=${J} />
          </div>
        </div>
        <${ia} days=${T} />
        <${na}
          segments=${b}
          loading=${_}
          error=${P}
          activeId=${R}
          showCamera=${!h}
          position=${l}
          onPosition=${p}
          onPick=${te}
        />
      </div>
      <div class=${"rec-right"+(I?" has-player":"")}>
        ${I?ja`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Ge(I.startedAt),to:Ge(I.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{g(null),L(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${sa}
                key=${I.id}
                src=${Jt(I.id,!1)}
                variant="page"
                toast=${d}
              />`:ja`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var la=K.bind(z),Hr={status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Fr({scan:e,onScan:t,onClose:a,onAdd:r}){let{status:o,statusError:i,devices:s,scanning:u}=e;return la`<${et} onClose=${a} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <p class=${"scan-status"+(i?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let h=[d.v380?`V380, ID ${d.v380}`:d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return la`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${h}</span>
          </div>
          ${d.existing?la`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:la`<button
                type="button"
                class="btn"
                onClick=${()=>r(d.v380?{ip:d.ip,vendor:"v380",user:String(d.v380)}:{ip:d.ip,xaddr:d.onvif?d.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${u} onClick=${t}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${a}>${n("Tutup")}</button>
    </div>
  <//>`}var Ha=K.bind(z);function Gr(){let[e,t]=f(null),[a,r]=f(!1),[o,i]=f("");B(()=>{Yt().then(t).catch(()=>t({}))},[]);let s=async()=>{r(!0),i("");try{await Lr(),t({supported:!0,open:!0})}catch(u){i(u.message||k("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{r(!1)}};if(!e)return null;if(!e.supported)return Ha`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return Ha`<div id="adbPanel" class="settings-panel">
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
    ${o&&Ha`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Ee=K.bind(z),Ni=[{label:k("Kertas"),value:""},{label:k("Hangat"),value:"#F5F0E6"},{label:k("Sejuk"),value:"#EDF3F8"},{label:k("Mawar"),value:"#F7EEF1"},{label:k("Gelap"),value:"#1F2933"}],Fa=/^#[0-9A-Fa-f]{6}$/;function Kr({branding:e,contentOnly:t}){let a=Be(e);return Ee`<div
    class=${"brand-bg"+(a.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${Ln(a)}
    aria-hidden="true"
  ></div>`}function Vr({branding:e,onSaved:t}){let{toast:a,askConfirm:r}=$e(ke),o=Be(e),[i,s]=f(o.name),[u,d]=f(o.label),[h,c]=f(o.backgroundColor),[v,m]=f({}),[l,p]=f(""),[b,y]=f(!1),[_,w]=f(!1),[P,E]=f(null),[R,L]=f(""),[I,g]=f(""),[T,C]=f(!1),[A,N]=f(null),[J,te]=f(""),[ae,F]=f(""),[X,me]=f(!1),ue=O(null),pe=O(null),q=O(""),le=O("");B(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),y(!1),E(null),L(""),g(""),C(!1),N(null),te(""),F(""),me(!1),q.current)URL.revokeObjectURL(q.current),q.current="";if(le.current)URL.revokeObjectURL(le.current),le.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion,o.hasLogo,o.logoVersion]),B(()=>()=>{if(q.current)URL.revokeObjectURL(q.current);if(le.current)URL.revokeObjectURL(le.current)},[]);let Ce=o.hasImage&&!T,Te=o.hasLogo&&!X,we=!!ae||Te,de=I||(Ce?Ta(o):""),Z=ae||(Te?Nt(o):""),ie=Fa.test(h.trim())?h.trim().toUpperCase():yt,he=`--brand-preview-color:${ie};${de?`--brand-preview-image:url("${de}")`:""}`,ce=(H)=>m((G)=>G[H]?Object.assign({},G,{[H]:""}):G),_e=()=>{let H={},G=i.trim(),ne=u.trim(),S=h.trim().toUpperCase();if(!G)H.name=k("Nama aplikasi wajib diisi.");else if(Array.from(G).length>wa)H.name=k("Nama aplikasi maksimal 24 karakter.");if(Array.from(ne).length>_a)H.label=k("Label lokasi maksimal 40 karakter.");if(S&&!Fa.test(S))H.color=k("Warna latar harus format #RRGGBB.");return H},Re=()=>{if(q.current)URL.revokeObjectURL(q.current),q.current=""},He=async(H)=>{let G=H.currentTarget,ne=G.files&&G.files[0];if(G.value="",!ne)return;ce("image");try{let S=await Rn(ne,Fa.test(h.trim())?h.trim():yt);Re();let M=URL.createObjectURL(S);q.current=M,E(S),L(ne.name),g(M),C(!1)}catch(S){m((M)=>Object.assign({},M,{image:S.message||k("Gambar gagal diproses.")}))}},je=()=>{if(Re(),E(null),L(""),g(""),o.hasImage)C(!0);ce("image")},Ie=()=>{if(le.current)URL.revokeObjectURL(le.current),le.current=""},Se=(H)=>{let G=H.currentTarget,ne=G.files&&G.files[0];if(G.value="",!ne)return;if(ce("logo"),!["image/jpeg","image/png","image/webp"].includes(ne.type)){m((M)=>Object.assign({},M,{logo:k("Format gambar harus JPG, PNG, atau WebP.")}));return}if(ne.size>vt){m((M)=>Object.assign({},M,{logo:k("Ukuran gambar maksimal 2 MB.")}));return}Ie();let S=URL.createObjectURL(ne);le.current=S,N(ne),te(ne.name),F(S),me(!1)},ge=()=>{if(Ie(),N(null),te(""),F(""),o.hasLogo)me(!0);ce("logo")},U=async()=>{let H=_e();if(m(H),Object.keys(H).some((G)=>H[G]))return;w(!0),p(""),y(!1);try{if(P)await kr(P,P.type||"image/jpeg");else if(T&&o.hasImage)await br();if(A)await yr(A,A.type||"image/png");else if(X&&o.hasLogo)await vr();let G=await hr({name:i.trim(),label:u.trim(),backgroundColor:h.trim().toUpperCase()});Re(),E(null),L(""),g(""),C(!1),Ie(),N(null),te(""),F(""),me(!1),t(G),a(n("Tampilan disimpan"))}catch(G){p(G.message||k("Gagal menyimpan tampilan.")),y(!0)}finally{w(!1)}},W=async()=>{if(!await r({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, logo, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;w(!0),p(""),y(!1);try{let G=await fr();Re(),E(null),L(""),g(""),C(!1),t(G),a(n("Tampilan dikembalikan ke default"))}catch(G){p(G.message||k("Gagal mengembalikan tampilan.")),y(!0)}finally{w(!1)}},Q=i.trim()||"Sawang",oe=u.trim();return Ee`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${wa}
            autocomplete="off"
            class=${v.name?"invalid":""}
            value=${i}
            onInput=${(H)=>{s(H.currentTarget.value),ce("name")}}
          />
          ${v.name&&Ee`<span class="field-error" role="alert">${n(v.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${_a}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${v.label?"invalid":""}
            value=${u}
            onInput=${(H)=>{d(H.currentTarget.value),ce("label")}}
          />
          ${v.label&&Ee`<span class="field-error" role="alert">${n(v.label)}</span>`}
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Logo aplikasi")}</span>
          <input
            ref=${pe}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih logo aplikasi")}
            onChange=${Se}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${_} onClick=${()=>pe.current&&pe.current.click()}>
              ${we?n("Ganti logo"):n("Pilih logo")}
            </button>
            ${we&&Ee`<button type="button" class="btn del" disabled=${_} onClick=${ge}>${n("Hapus logo")}</button>`}
            <span class="brand-image-state">
              ${J||(o.hasLogo&&!X?n("Logo aktif"):n("Logo bawaan"))}
            </span>
          </div>
          ${v.logo&&Ee`<span class="field-error" role="alert">${n(v.logo)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Ni.map((H)=>Ee`<button
                key=${H.value||"default"}
                type="button"
                class=${"brand-swatch"+(h.trim().toUpperCase()===H.value?" active":"")}
                style=${`background:${H.value||yt};color:${H.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(h.trim().toUpperCase()===H.value)}
                title=${n(H.label)}
                onClick=${()=>{c(H.value),ce("color")}}
              ><span>${n(H.label)}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${v.color?"invalid":""}
            value=${h}
            onInput=${(H)=>{c(H.currentTarget.value),ce("color")}}
          />
          ${v.color&&Ee`<span class="field-error" role="alert">${n(v.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${ue}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${He}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${_} onClick=${()=>ue.current&&ue.current.click()}>
              ${de?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${de&&Ee`<button type="button" class="btn del" disabled=${_} onClick=${je}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${R||(Ce?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${v.image&&Ee`<span class="field-error" role="alert">${n(v.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(b?" error":"")} role="status" aria-live="polite">${n(l)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${_} onClick=${W}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${_} onClick=${U}>
            ${_?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(de?" has-image":"")} style=${he}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                ${Z?Ee`<img class="brand-mark brand-logo" src=${Z} alt="" aria-hidden="true" />`:Ee`<${ee} name="brand" />`}
                <span class="brand-text">
                  <strong>${Q}</strong>
                  ${oe&&Ee`<small>${oe}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${ie}`}></span>
                <span>${ie}</span>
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
  </div>`}var Oi=K.bind(z);function zr({hasPassword:e,onSaved:t}){let{toast:a}=$e(ke),[r,o]=f(""),[i,s]=f(""),[u,d]=f(""),[h,c]=f(""),[v,m]=f(!0),[l,p]=f(!1),[b,y]=f(!1);return Oi`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(w)=>{if(w.preventDefault(),c(""),e&&!b&&!r){c(k("Kata sandi saat ini belum diisi.")),m(!1);return}if(i.length<6){c(k("Kata sandi minimal 6 karakter.")),m(!1);return}if(i!==u){c(k("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await or(b?"":r,i,b),o(""),s(""),d(""),y(!1),a(n("Kata sandi diperbarui")),t()}catch(P){c(P.message||k("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||b}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${r}
            onInput=${(w)=>o(w.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{y(!b),c("")}}>
            ${b?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!b}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
        </div>
        <label class="wide">
          ${n("Kata sandi baru")}
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${i}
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
            value=${u}
            onInput=${(w)=>d(w.currentTarget.value)}
          />
        </label>
      </div>
      <p id="passMsg" class=${"result "+(v?"ok":"error")} role="status" hidden=${!h}>${n(h)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${l}>
          ${l?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var at=K.bind(z);function Wr({initialPath:e,onClose:t,onChoose:a}){let[r,o]=f(""),[i,s]=f(null),[u,d]=f([]),[h,c]=f([]),[v,m]=f(""),[l,p]=f(""),[b,y]=f(""),[_,w]=f(!1),[P,E]=f(!0),R=async(g)=>{y(""),w(!1),E(!0);try{let T=await Cr(g||"");o(T.path),s(T.parent),m(T.path),c(T.shortcuts||[]),d(T.dirs||[]),p("")}catch(T){d([]),y(T.message||k("Gagal membuka folder.")),w(!0)}finally{E(!1)}};B(()=>{R(e||"")},[]);let L=async()=>{let g=l.trim();if(!g){y(k("Nama folder belum diisi.")),w(!0);return}try{let T=await Er(r,g);await R(T.path)}catch(T){y(T.message||k("Gagal membuat folder.")),w(!0)}},I=(g,T,C)=>at`<li key=${g}>
      <button type="button" onClick=${T}>
        <span>${g}</span>
        ${C&&at`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return at`<${et} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(g)=>{g.preventDefault(),R(v.trim())}}
    >
      <input
        value=${v}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(g)=>m(g.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${h.map((g)=>at`<button key=${g.path} type="button" class="btn" onClick=${()=>R(g.path)}>${g.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${P?at`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:at`
            ${i?I("..",()=>R(i)):null}
            ${u.map((g)=>I(g.name,()=>R(g.path),!g.writable))}
            ${!i&&!u.length?at`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${l}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(g)=>p(g.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${L}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(_?" error":"")} role="status" aria-live="polite">${n(b)}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>${n("Batal")}</button>
      <button
        type="button"
        class="btn primary"
        onClick=${()=>{if(r)a(r);t()}}
      >
        ${n("Pilih folder ini")}
      </button>
    </div>
  <//>`}var Oe=K.bind(z),ji=536870912,Hi=6;function qr({streams:e,version:t}){let{toast:a,askConfirm:r}=$e(ke),[o,i]=f(""),[s,u]=f(0),[d,h]=f(null),[c,v]=f("");B(()=>{let g=!0,T=()=>wr().then((A)=>{if(!g)return;h(A),v("")}).catch((A)=>{if(g)v(A.message||k("Gagal memuat pemakaian penyimpanan."))});T();let C=ot(T);return()=>{g=!1,C()}},[t,s]);let m=async(g,T)=>{if(!await r({title:n("Hapus semua rekaman {name}?",{name:g}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:De(T)}),ok:n("Hapus rekaman")}))return;i(g);try{await _r(g),a(n("Rekaman {name} dihapus",{name:g}))}catch(A){a(n("Gagal menghapus rekaman: {reason}",{reason:n(A.message||k("tidak ada keterangan"))}))}finally{i(""),u((A)=>A+1)}};if(!d&&!c)return null;let l=d?d.totalBytes:0,p=d?d.limitBytes:0,b=p===0,y=`${Math.round(p/1e9)} GB`,_=b?Number.POSITIVE_INFINITY:Math.max(0,p-l),w=d&&d.disk?Math.max(0,d.disk.free-ji):_,P=Math.min(_,w),E=b?l+(Number.isFinite(P)?P:0):p,R=E>0?l/E*100:0,L=l>0&&R<1?"<1%":`${Math.min(100,Math.round(R))}%`,I=(g)=>`usage-c${g%Hi}`;return Oe`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Oe`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Oe`<div class="usage-body">
      <p class="usage-total">
        <strong>${De(l)}</strong> ${b?n("terpakai ({percent})",{percent:L}):n("terpakai dari batas {limit} ({percent})",{limit:y,percent:L})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((g,T)=>Oe`<span
            key=${g.name}
            class=${I(T)}
            style=${`width:${E>0?Math.min(100,g.bytes/E*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((g,T)=>Oe`<li key=${g.name}>
            <i class=${"usage-dot "+I(T)}></i>
            <span class="usage-name">
              ${e.indexOf(g.name)>=0?n("Rekaman {name}",{name:g.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:g.name})}
            </span>
            ${e.indexOf(g.name)<0&&Oe`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(g.name,g.bytes)}>
              ${o===g.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${De(g.bytes)}</span>
          </li>`)}
        ${d.folderOk&&Number.isFinite(P)&&Oe`<li key="left">
          <i class="usage-dot"></i>
          <span class="usage-name">${n("Ruang tersisa untuk rekaman")}</span>
          <span class="usage-size">${De(P)}</span>
        </li>`}
      </ul>
      ${d.folderOk&&Oe`<p class="usage-note">${n("Rekaman terlama otomatis dihapus saat penyimpanan penuh.")}</p>`}
      ${d.disk&&Oe`<p class="usage-note">
        ${n("Disk tempat rekaman: {free} kosong dari kapasitas {total}.",{free:De(d.disk.free),total:De(d.disk.total)})}
        ${!b&&w<_&&Oe` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:y})}`}
      </p>`}
      ${!d.folderOk&&Oe`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var ua=K.bind(z);function Jr({streams:e,onSaved:t}){let{toast:a}=$e(ke),[r,o]=f(!0),[i,s]=f(""),[u,d]=f("7"),[h,c]=f("30"),[v,m]=f("1"),[l,p]=f(new Set(e)),[b,y]=f(!0),[_,w]=f(!0),[P,E]=f(""),[R,L]=f(!1),[I,g]=f(!1),[T,C]=f(!1),[A,N]=f(0),J=e.join("|");B(()=>{let F=!0;return Da().then((X)=>{if(!F)return;o(X.enabled!==!1),s(X.dir||""),d(String(X.maxDays??7)),c(String(X.maxGB??30)),m(String(X.segmentMinutes||1)),y(X.cameras===null),p(new Set(X.cameras===null?e:X.cameras||[]))}).catch((X)=>{if(!F)return;E(X.message||k("Gagal memuat setelan rekaman.")),L(!0)}).finally(()=>{if(F)w(!1)}),()=>{F=!1}},[]),B(()=>{if(!b)return;p(new Set(J?J.split("|"):[]))},[J,b]);let te=(F,X)=>{y(!1),p((me)=>{let ue=new Set(me);if(X)ue.add(F);else ue.delete(F);return ue})},ae=async()=>{E(""),L(!1);let F=e.every((X)=>l.has(X))?null:Array.from(l);g(!0);try{await Ia({enabled:r,dir:i.trim(),maxDays:Number(u),maxGB:Number(h),segmentMinutes:Number(v),cameras:F}),a(n("Setelan rekaman disimpan")),N((X)=>X+1),t()}catch(X){E(X.message||k("Gagal menyimpan setelan rekaman.")),L(!0)}finally{g(!1)}};return ua`<div id="recSettingsPage">
    <${qr} streams=${e} version=${A} />
    <div class="settings-panel">
      <div class="rec-master">
        <label class="rec-toggle">
          <span>${n("Rekam kamera")}</span>
          <input
            type="checkbox"
            id="recEnabled"
            checked=${r}
            onChange=${(F)=>o(F.currentTarget.checked)}
          />
        </label>
        <p class="hint rec-hint">
          ${r?n("Rekaman berjalan untuk kamera yang dipilih."):n("Rekaman mati. Tidak ada video baru yang disimpan.")}
        </p>
      </div>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${_||I} onClick=${()=>C(!0)}>
              ${n("Ganti folder")}
            </button>
          </div>
        </div>
        <label>
          ${n("Hapus rekaman setelah (hari)")}
          <input
            name="recDays"
            type="number"
            min="0"
            max="365"
            inputmode="numeric"
            value=${u}
            onInput=${(F)=>d(F.currentTarget.value)}
          />
          <span class="hint">${n("0 = simpan selamanya.")}</span>
        </label>
        <label>
          ${n("Batas total ukuran rekaman (GB)")}
          <input
            name="recGB"
            type="number"
            min="0"
            max="10000"
            inputmode="numeric"
            value=${h}
            onInput=${(F)=>c(F.currentTarget.value)}
          />
          <span class="hint">${n("0 = tanpa batas, hapus terlama hanya saat disk penuh.")}</span>
        </label>
        <label>
          ${n("Durasi tiap video rekaman (menit)")}
          <input
            name="recSeg"
            type="number"
            min="1"
            max="15"
            inputmode="numeric"
            value=${v}
            onInput=${(F)=>m(F.currentTarget.value)}
          />
        </label>
      </div>
      <div class=${"rec-cams-field"+(r?"":" off")}>
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((F)=>ua`<label key=${F}>
              <input
                type="checkbox"
                value=${F}
                checked=${l.has(F)}
                disabled=${!r}
                onChange=${(X)=>te(F,X.currentTarget.checked)}
              />
              ${F}
            </label>`)}
          ${!e.length&&ua`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(R?" error":"")} role="status" aria-live="polite">${n(P)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${_||I} onClick=${ae}>
          ${I?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${T&&ua`<${Wr}
      initialPath=${i}
      onClose=${()=>C(!1)}
      onChoose=${(F)=>s(F)}
    />`}
  </div>`}var Ga=K.bind(z),Fi=[k("Unduh pembaruan"),k("Periksa berkas"),k("Pasang")],Gi=60000;function Zr({status:e,done:t}){let a=t?3:e.state==="restarting"?2:e.state==="verifying"?1:0,r=e.total&&e.total>0?e.total:0,o=e.progress||0,i=r?Math.min(100,Math.round(o/r*100)):0,[s,u]=f(!1);B(()=>{if(u(!1),a!==2)return;let v=window.setTimeout(()=>u(!0),Gi);return()=>window.clearTimeout(v)},[a]);let d=e.latest,h=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][a],c=[r?n("{done} dari {total}",{done:De(o),total:De(r)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][a];return Ga`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${h}</span>
      ${a===0&&r?Ga`<span class="upd-percent">${i}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Fi.map((v,m)=>{let l=m<a?"done":m===a?"active":"",p=m===0&&a===0&&r>0;return Ga`<li key=${v} class=${l} aria-current=${l==="active"?"step":null}>
          <span
            class=${"upd-track"+(l==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?i:null}
            aria-label=${p?n(v):null}
          ><span style=${p?`width:${i}%`:null}></span></span>
          <span class="upd-step">${l==="done"?"✓ ":""}${n(v)}</span>
        </li>`})}
    </ol>
  </div>`}var st=K.bind(z),Ki=(e)=>new Date(e*1000).toLocaleString(Dt(),{dateStyle:"long",timeStyle:"short"}),Vi=500;function Yr(){let{askConfirm:e}=$e(ke),[t,a]=f(null),[r,o]=f(!1),[i,s]=f(""),[u,d]=f(""),[h,c]=f(!1);B(()=>{Tt().then((p)=>{if(a(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),B(()=>{if(!u)return;let p=0,b=!0,y=async()=>{try{let{version:_}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!b)return;if(_!==u){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let w=await Tt();if(!b)return;if(w.state==="error"){a(w),s(w.error||k("Pembaruan gagal. Coba lagi.")),d("");return}if(w.state!=="idle")a(w)}catch(_){if(!b)return;a((w)=>w&&(w.state==="verifying"||!!w.total&&w.progress===w.total)?Object.assign({},w,{state:"restarting"}):w)}p=window.setTimeout(y,Vi)};return y(),()=>{b=!1,window.clearTimeout(p)}},[u]);let v=async()=>{o(!0),s("");try{a(await Pr())}catch(p){s(p.message||k("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!t)return;if(!await e({title:n("Perbarui ke {version}?",{version:t.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{a(await xr()),d(t.current)}catch(b){s(b.message||k("Pembaruan gagal. Coba lagi."))}};if(!t)return null;if(!t.supported)return st`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return st`<div class="settings-panel">
      ${!!u?st`<${Zr} status=${t} done=${h} />`:st`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${t.updateAvailable?n("Sawang {version} tersedia",{version:t.latest}):`Sawang ${t.current}`}
              </span>
              <span class="upd-state">
                ${t.updateAvailable?n("Versi terpasang: {version}",{version:t.current}):t.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${t.checkedAt?st`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Ki(t.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${r} onClick=${v}>
                ${r?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${t.updateAvailable&&st`<button type="button" class="btn primary" disabled=${r} onClick=${m}>
                ${n("Perbarui ke {version}",{version:t.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(i?" error":"")} role="status" aria-live="polite">${n(i)}</p>
    </div>`}var Le=K.bind(z),Va=[{id:"recording",path:"rekaman",icon:"recordings",label:k("Rekaman"),note:k("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:k("Tampilan"),note:k("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:k("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:k("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:k("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:k("ADB"),note:""}];function Xr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let t=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return t&&{tab:Va.find((a)=>a.path===t[1])?.id}}function Ka({name:e,legend:t,options:a,value:r,onChange:o}){return Le`<div class="settings-panel choice" role="radiogroup" aria-label=${t}>
    <span class="field-label">${t}</span>
    ${a.map((i)=>Le`<label key=${i.value} lang=${e==="lang"?i.value:void 0}>
        <input type="radio" name=${e} value=${i.value} checked=${r===i.value} onChange=${()=>o(i.value)} />
        <span>${i.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function Qr({tab:e,streams:t,branding:a,theme:r,auth:o,updateSupported:i,updateBadge:s,onRecordingSaved:u,onBrandingSaved:d,onTheme:h,onLang:c,onPasswordSaved:v}){let[m,l]=f(!1),[p,b]=f(()=>Ca());B(()=>{Yt().then((P)=>l(!!P.supported)).catch(()=>{})},[]),B(()=>window.scrollTo(0,0),[e]);let y={password:!o.canChangePassword,update:!i,adb:!m},_=Va.find((P)=>P.id===(e||"recording")),w;if(_.id==="recording")w=Le`<${Jr} streams=${t} onSaved=${u} />`;else if(_.id==="appearance")w=Le`<${Ka}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${r}
        onChange=${h}
      />
      <${Ka}
        name="liveQuality"
        legend=${n("Kualitas video live")}
        options=${[{value:"auto",label:n("Otomatis (hemat di HP)")},{value:"high",label:n("Kualitas tinggi")},{value:"low",label:n("Selalu hemat")}]}
        value=${p}
        onChange=${(P)=>{Qn(P),b(P)}}
      />
      <${Vr} branding=${a} onSaved=${d} />`;else if(_.id==="language")w=Le`<${Ka}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${Xe()}
      onChange=${c}
    />`;else if(_.id==="password")w=o.canChangePassword?Le`<${zr} hasPassword=${!!o.hasPassword} onSaved=${v} />`:Le`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(_.id==="update")w=Le`<${Yr} />`;else w=Le`<${Gr} />`;return Le`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${Va.filter((P)=>!y[P.id]).map((P)=>Le`<a
              key=${P.id}
              href=${"#/setelan/"+P.path}
              class=${"settings-link"+(P.id===_.id?" active":"")}
              aria-current=${P.id===_.id?"page":void 0}
            >
              <${ee} name=${P.icon} />
              <span>${n(P.label)}</span>
              ${P.id==="update"&&s&&Le`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(_.label)}</h3>
            ${_.note&&Le`<span class="page-sub">${n(_.note)}</span>`}
          </div>
        </div>
        ${w}
      </div>
    </div>
  </section>`}var Me=K.bind(z);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function zi(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,a,r]=e.split("-").map(Number),o=new Date(t,a-1,r);return o.getFullYear()===t&&o.getMonth()===a-1&&o.getDate()===r?e:void 0}function za(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),a=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),o=zi(r.get("date")),i=Ir(r),s=a.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(s)return{type:"cam",name:s[1],date:o,position:i};if(a==="/rekaman"){let d=r.get("camera");return{type:"rec",camera:d&&/^[a-z0-9_-]{1,32}$/.test(d)?d:void 0,date:o,position:i}}let u=Xr(a);if(u)return{type:"settings",tab:u.tab};return{type:"live"}}function Wi(){let[e,t]=f(null),[a,r]=f(!1),[o,i]=f("login"),[s,u]=f(!1),[d,h]=f([]),[c,v]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=f({}),p=O({}),[b,y]=f(""),[_,w]=f(za()),[P,E]=f(!1),[R,L]=f(null),[I,g]=f(Hr),T=O(0),[C,A]=f(null),[N,J]=f(""),[te,ae]=f(!1),[F,X]=f(0),[me,ue]=f(!1),[pe,q]=f(!1),[le,Ce]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Te,we]=f(Xe()),[de,Z]=f(()=>Be(Ut)),ie=O(0),he=O(new Map),ce=O(_);ce.current=_;let _e=O(d);_e.current=d;let Re=O(R);Re.current=R;let He=O(0),je=O(null),Ie=O(!1),Se=ft((x)=>{J(x),window.clearTimeout(He.current),He.current=window.setTimeout(()=>J(""),3000)},[]),ge=ft((x)=>new Promise((D)=>{je.current=D,A(x)}),[]),U=(x)=>{A(null);let D=je.current;if(je.current=null,D)D(x)},W=(x)=>{let D=he.current,fe=[],ve=new Set;for(let be of Object.keys(x)){ve.add(be);let Ue=D.get(be);if(Ue===void 0)Ue=++ie.current,D.set(be,Ue);fe.push({id:Ue,name:be})}for(let be of Array.from(D.keys()))if(!ve.has(be))D.delete(be);h(fe)},Q=ft(async()=>{try{let D=await $r()||{};if(JSON.stringify(D)===JSON.stringify(p.current))return;p.current=D,l(D)}catch(x){}},[]),oe=ft(async()=>{y("");try{let x=await sr(),D=await lr().catch(()=>null);W(x||{}),v({ptz:new Set(Array.isArray(D&&D.ptz)?D.ptz:[]),diag:new Set(Array.isArray(D&&D.ptzDiag)?D.ptzDiag:[]),vendor:D&&D.vendor?D.vendor:{},serial:D&&D.serial?D.serial:{}}),E(!0),Q()}catch(x){y(k("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[Q]);B(()=>(Ma(()=>{r(!1),i("login")}),()=>Ma(null)),[]),B(()=>{if(!a)return;Tt().then((x)=>{ue(!!x.supported),q(!!x.supported&&!!x.updateAvailable)}).catch(()=>{})},[a]),B(()=>{let x=!0;return Ba().then((D)=>{if(!x)return;if(t(D),r(!!D.authed),i(D.setup?"setup":"login"),u(!0),D.authed)oe()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),i("login"),u(!0)}),()=>{x=!1}},[]),B(()=>{let x=()=>w(za());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),B(()=>{if(!P||_.type!=="cam")return;if(!d.some((x)=>x.name===_.name))history.replaceState(null,"",location.pathname+location.search),w({type:"live"})},[_,d,P]),B(()=>{if(!a)return;Q();let x=window.setInterval(Q,3000);return()=>window.clearInterval(x)},[a,Q]),B(()=>{let x=()=>{if(document.hidden){if(ce.current.type!=="rec"&&_e.current.length)ae(!0),Ie.current=!0;return}if(Ie.current){if(Ie.current=!1,ae(!1),Re.current)return;oe()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[oe]),B(()=>{document.documentElement.dataset.theme=le;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",le==="dark"?"#1A1F27":"#EFF1EE")},[le]),B(()=>{let x=!0;return gr().then((D)=>{if(x)Z(Be(D))}).catch(()=>{}),()=>{x=!1}},[]),B(()=>{Mn(de)},[de,Te]),B(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(He.current)},[]);let H=async(x,D)=>{try{if(x==="setup")await rr(D);else await nr(D);let fe=await Ba().catch(()=>null);if(fe)t(fe),i(fe.setup?"setup":"login");return r(!0),await oe(),null}catch(fe){return fe.message||k("Gagal masuk.")}},G=async()=>{await ir(),location.reload()},ne=(x)=>{Cn(x),we(x)},S=(x)=>{Ce(x);try{localStorage.setItem("sawang-theme",x)}catch(D){}},M=(x)=>L({type:"add",prefill:x}),Y=(x)=>L({type:"edit",name:x}),V=async()=>{let x=++T.current;g({status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let D=await ur();if(x!==T.current)return;let fe=D.devices||[],ve=D.subnet||n("jaringan lokal");g({devices:fe,scanning:!1,statusError:!1,status:fe.length?n("{count} perangkat ditemukan di {subnet}.",{count:fe.length,subnet:ve}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:ve})})}catch(D){if(x!==T.current)return;g({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(D.message||k("tidak ada keterangan"))})})}},Pe=()=>{L({type:"scan"}),V()},Fe=()=>{if(R&&R.type==="add"&&R.fromScan){L({type:"scan"});return}L(null)},St=(x,D)=>{let fe=he.current.get(x);if(he.current.delete(x),fe!==void 0)he.current.set(D,fe);if(h((ve)=>ve.map((be)=>be.name===x?{id:be.id,name:D}:be)),v((ve)=>{let be=new Set(ve.ptz),Ue=new Set(ve.diag),dt=Object.assign({},ve.vendor),ct=Object.assign({},ve.serial);if(be.delete(x))be.add(D);if(Ue.delete(x))Ue.add(D);if(x in dt)dt[D]=dt[x],delete dt[x];if(x in ct)ct[D]=ct[x],delete ct[x];return{ptz:be,diag:Ue,vendor:dt,serial:ct}}),oe(),ce.current.type==="cam"&&ce.current.name===x){let ve=location.hash.indexOf("?"),be=ve>=0?location.hash.slice(ve):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${D}${be}`),w(za())}},ti=async()=>{if(ce.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),w({type:"live"});await oe(),Q()},Wa=async(x)=>{try{if(await pr(x),Se(n("Kamera {name} dihapus",{name:x})),he.current.delete(x),h((D)=>D.filter((fe)=>fe.name!==x)),v((D)=>{let fe=new Set(D.ptz),ve=new Set(D.diag),be=Object.assign({},D.vendor),Ue=Object.assign({},D.serial);return fe.delete(x),ve.delete(x),delete be[x],delete Ue[x],{ptz:fe,diag:ve,vendor:be,serial:Ue}}),ce.current.type==="cam"&&ce.current.name===x)history.replaceState(null,"",location.pathname+location.search),w({type:"live"});Q()}catch(D){Se(n("Gagal menghapus kamera: {reason}",{reason:n(D.message||k("tidak ada keterangan"))}))}},ai=rt(()=>({toast:Se,askConfirm:ge}),[Se,ge]),qa=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let Ja=Me`<${Kr} branding=${de} contentOnly=${a} />`;if(!a)return Me`<${Ne}>
      ${Ja}
      <${Gn} mode=${o} onAuth=${H} branding=${de} onToggleLang=${()=>ne(Xe()==="en"?"id":"en")} />
    <//>`;let lt=_.type==="cam"?d.find((x)=>x.name===_.name):void 0,Pt=d.map((x)=>x.name),Za={};for(let x of Pt)Za[x]=!0;let ut=null;if(_.type==="settings")ut=Me`<${Qr}
      tab=${_.tab}
      streams=${Pt}
      branding=${de}
      theme=${le}
      auth=${qa}
      updateSupported=${me}
      updateBadge=${pe}
      onRecordingSaved=${()=>{Q(),X((x)=>x+1)}}
      onBrandingSaved=${(x)=>Z(Be(x))}
      onTheme=${S}
      onLang=${ne}
      onPasswordSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`;else if(_.type==="rec")ut=Me`<${jr}
      streams=${Pt}
      streamsReady=${P}
      initialCamera=${_.camera||""}
      initialDate=${_.date||""}
      initialPosition=${_.position}
      recVersion=${F}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(_.type==="cam"){if(lt)ut=Me`<${Or}
        key=${lt.id}
        camera=${lt}
        hasPtz=${c.ptz.has(lt.name)}
        hasDiag=${c.diag.has(lt.name)}
        paused=${te}
        streams=${Pt}
        initialDate=${_.date||""}
      initialPosition=${_.position}
        recStatus=${m}
        refreshStatus=${Q}
        recVersion=${F}
        onBack=${()=>{location.hash=""}}
        onEdit=${Y}
        onDelete=${Wa}
      />`}else ut=Me`<${Ne}>
      ${de.label&&Me`<h2 class="live-label"><${ee} name="location" /><span>${de.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((x)=>Me`<${Qt}
            key=${x.id}
            camera=${x}
            hasPtz=${c.ptz.has(x.name)}
            hasDiag=${c.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${te}
            onOpen=${(D)=>{location.hash=`#/cam/${D}`}}
            onEdit=${Y}
            onDelete=${Wa}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!P||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${Pe}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>M()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Me`<${ke.Provider} value=${ai}>
    ${Ja}
    <${Vn} />
    <div class="app-shell">
      <${Kn}
        empty=${P&&d.length===0}
        routeType=${_.type}
        brandName=${de.name}
        brandLabel=${de.label}
        branding=${de}
        onHome=${()=>{location.hash=""}}
        onScan=${Pe}
        onAdd=${()=>M()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${pe}
        canLogout=${qa.protected}
        onLogout=${G}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!b}>${n(b)}</div>
        ${ut}
      </div>
    ${R&&R.type==="scan"&&Me`<${Fr}
      scan=${I}
      onScan=${V}
      onClose=${()=>L(null)}
      onAdd=${(x)=>L({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${R&&(R.type==="add"||R.type==="edit")&&Me`<${Br}
      key=${R.type==="edit"?`edit:${R.name}`:"add"}
      mode=${R.type==="edit"?"edit":"add"}
      editName=${R.type==="edit"?R.name:void 0}
      editMeta=${R.type==="edit"?{vendor:c.vendor[R.name]||"",serial:c.serial[R.name]||""}:void 0}
      prefill=${R.type==="add"?R.prefill:void 0}
      streams=${Za}
      onClose=${Fe}
      onSaved=${async(x)=>{L(null),await ti(x)}}
      onRenamed=${St}
    />`}
    ${C&&Me`<${Hn}
      title=${C.title}
      body=${C.body}
      okText=${C.ok}
      onClose=${U}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!N}>${N}</div>
    </div>
  <//>`}function qi(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}qi();var ei=document.getElementById("root");if(ei)un(Me`<${Wi} />`,ei);})();
