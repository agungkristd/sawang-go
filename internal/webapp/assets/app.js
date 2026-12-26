(()=>{var Z,gn,Va,De,Ot,ut,fn,it,hn,Nt,jt,vn,Ye=Symbol.for("pv"),dt={},pt=[],qa=/^m(i|n|o|s|text|space)$/,bn=Array.isArray,Ut=pt.slice,Oe=Object.assign;function Ie(e){e&&e.parentNode&&e.remove()}function q(e,t,n){var r,o,a,s={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?o=t[a]:s[a]=t[a];return l>2&&(s.children=l>3?Ut.call(arguments,2):n),Ge(e,s,r,o,null)}function Ge(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ye,__v:o||++gn,__i:-1,__u:0};return!o&&Z.vnode&&Z.vnode(a),a}function Ce(e){return e.children}function lt(e,t){this.props=e,this.context=t,this.__g=0}function je(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&je(e.__,e.__i+1)}function Ht(e){(8&e.__g||(e.__g|=8,De.push(e),ut++))&&Ot==Z.debounceRendering||((Ot=Z.debounceRendering)||queueMicrotask)(kn)}function kn(){try{for(var e,t,n,r,o,a,s,l=1;De.length;)if(Z.__k&&Z.__k(),De.length>l&&De.sort(fn),e=De.shift(),l=De.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,a=[],s=[],(n=Oe({constructor:Ye},t)).__v=t.__v+1,Z.vnode&&Z.vnode(n),Ft(o,n,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,a,r||je(t),32&t.__u,s),n.__v=t.__v,n.__.__k[n.__i]=n,wn(a,n,s),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(u){return u&&(n.__e=u.__e)})}finally{(ut=De.length)&&(Ot||queueMicrotask)(kn)}}function yn(e,t,n,r,o,a,s,l,u,v,c){var k,d,i,h,_,p,S,w=r.__k||pt;for(bn(t)||(t=[t]),u=Wa(n,t,w,u,p=t.length),k=0;k<p;k++)(i=n.__k[k])!=null&&(d=~i.__i&&w[i.__i]||dt,i.__i=k,S=Ft(e,i,d,o,a,s,l,u,v,c),h=i.__e,(d.ref!=i.ref||8&d.__u)&&(d.ref&&zt(d.ref,null,i,d),i.ref&&c.push(i.ref,i.__c||h,i)),_=_||h,!(4&i.__u)||i.__v&&u&&u==d.__e&&typeof i.type=="function"?typeof i.type=="function"&&S!==void 0?u=S:h&&(u=h.nextSibling):u=_n(i,u,e,!d.__v),d.__&&(d.__=d.__e=null),i.__u&=-21);return n.__e=_,u}function Wa(e,t,n,r,o){var a,s,l,u,v,c,k,d,i,h=n.length,_=h,p=0,S=0,w=e.__k=Array(o);for(a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=w[a]=Ge(null,s):bn(s)?s=w[a]=Ge(Ce,{children:s}):s.constructor===Ye&&s.__b?s=w[a]=Ge(s.type,s.props,s.key,s.ref,s.__v):w[a]=s,u=a+p,s.__=e,s.__b=e.__b+1,l=null,~(v=s.__i=Ja(s,n,u,_))&&(_--,(l=n[v])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,v==u-1?p--:v==u+1?p++:v!=u&&(v>u?p--:p++,S=1)):(~v||(o>h?p--:o<h&&p++),typeof s.type!="function"&&(s.__u|=4))):w[a]=null;if(S){for(c=[],k=[],a=0;a<o;a++)if((s=w[a])&&16&s.__u){for(p=0,d=c.length;p<d;)c[i=p+d>>1]<s.__i?p=i+1:d=i;c[p]=s.__i,k[a]=p+1}for(p=c.length;a--;)k[a]&&(k[a]==p?p--:w[a].__u|=4)}if(_)for(a=0;a<h;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=je(l)),Gt(l,l));return r}function _n(e,t,n,r){var o,a,s,l,u;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(a=0;a<o.length;a++)(s=o[a])&&(s.__=e,t=_n(s,t,n,!1));return t}for(t&&!t.parentNode&&(t=je(e))&&!t.parentNode&&(t=null),l=e.__e,u=t;u&&u.nodeType==8;)u=u.nextSibling;for(l!=u&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Ja(e,t,n,r){var o,{key:a,type:s}=e,l=t[n],u=l&&!(2&l.__u);if(l===null&&a==null||u&&a==l.key&&s==l.type)return n;if(r>(u?1:0)){for(o=n-1;o>=0;o--)if((l=t[o])&&!(2&l.__u)&&a==l.key&&s==l.type)return o;for(o=n+1;o<t.length;o++)if((l=t[o])&&!(2&l.__u)&&a==l.key&&s==l.type)return o}return-1}function mn(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function ot(e,t,n,r,o){var a,s;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||mn(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||mn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(s=jt[t]||(jt[t]=Xa(t)),(e.__a||(e.__a={}))[t]=Nt,a=t!=(t=t.replace(hn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,s,a):e.removeEventListener(t,s,a));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Xa(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[it]==null)t[it]=Nt++;else if(t[it]<this.__a[e])return;return n(Z.event?Z.event(t):t)}}}function Ft(e,t,n,r,o,a,s,l,u,v){var c,k,d,i,h,_,p,S,w,T,b,C,j,P,m,x,R,I,M=t.type;if(t.constructor!==Ye)return null;128&n.__u&&(u=32&n.__u,c=n.__c.__z)&&(t.__u|=u,k=a=[],c.nodeType==8?l=ct(c,a):a.push(c),l=a[0]||l),(c=Z.__b)&&c(t);e:if(typeof M=="function"){d=s.length;try{if(S=t.props,w=(c=M.prototype)&&c.render,T=(c=M.contextType)&&r[c.__c],b=c?T?T.props.value:c.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(w?t.__c=i=new M(S,b):(t.__c=i=new lt(S,b),i.constructor=M,i.render=Za),T&&T.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),w&&(i.__s||(i.__s=i.state),M.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=Oe({},i.__s)),Oe(i.__s,M.getDerivedStateFromProps(S,i.__s)))),h=i.props,_=i.state,i.__v=t,n.__c){if(S!==h&&w&&!M.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(S,b),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(S,i.__s,b)===!1){t.__v!=n.__v&&(i.props=S,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(D){D&&(D.__=t)}),pt.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&s.push(i),l=je(n);break e}i.componentWillUpdate&&i.componentWillUpdate(S,i.__s,b),w&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,_,p)})}else w&&!M.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),w&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=b,i.props=S,i.__P=e,i.__g&=-5,C=Z.__r,j=w?1:25;do i.__g&=-9,C&&C(t),c=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--j);w&&(pt.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=Oe({},r,i.getChildContext())),w&&n.__c&&i.getSnapshotBeforeUpdate&&(p=i.getSnapshotBeforeUpdate(h,_)),P=c&&c.type===Ce&&c.key==null?c.props.children:c,S.__P&&(c=l,o=(e=S.__P).namespaceURI,u=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(D){D&&Gt(D,D)}),n.__k=null),l=n.__k&&je(n,0)),l=yn(e,P,t,n,r,o,a,s,l,u,v),S.__P&&(t.__e=null,l=c),t.__u&=-161,k&&k.some(Ie),i.__h.length&&s.push(i),1&i.__g&&(i.__g&=-4)}catch(D){if(s.length=d,t.__v=null,u||a)if(D&&D.then){if(t.__u|=128|u,a){for(~(R=a.indexOf(l||void 0))||(R=a.length);(I=a[R-1])&&I.nodeType==8;)R--;for(;R<a.length;R++)if(I=a[R])if(a[R]=null,m){if(I==x)break}else{if(I.nodeType!=8)break;I.data.startsWith("$s")&&(x=ct(m=I))}}if(!m){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;m=l}(c=ct(m=t.__c.__z||(t.__c.__z=m)))?(t.__e=m,l=c):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Ie);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(W){W&&(W.__=t)}),D&&D.then||$n(t),(c=n.__c)&&c.__v!=t&&((t.__c=c).__v=t),Z.__e(D,t,n)}}else l=t.__e=Ya(n.__e,t,n,r,o,a,s,u,v,e);return(c=Z.diffed)&&c(t),l}function ct(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function $n(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some($n))}function wn(e,t,n){for(var r=0;r<n.length;)zt(n[r++],n[r++],n[r++]);Z.__c&&Z.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){Z.__e(a,o.__v)}})}function Ya(e,t,n,r,o,a,s,l,u,v){var c,k,d,i,h,_,p,S,w=n.props||dt,{props:T,type:b}=t;if(b=="svg"?o="http://www.w3.org/2000/svg":b=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a){for(c=0;c<a.length;c++)if((h=a[c])&&(b?h.localName==b:h.nodeType==3)){e=h,a[c]=null;break}}if(!e){if(S=v.ownerDocument||document,!b)return S.createTextNode(T);e=S.createElementNS(o,b,T.is?T:v),l&&(Z.__m&&Z.__m(t,a),l=!1),a=null}if(b){if(v=b=="template"&&e.content||e,a=b=="textarea"&&T.defaultValue!=null?null:a&&Ut.call(v.childNodes),!l&&a)for(w={},c=0;c<e.attributes.length;c++)w[(h=e.attributes[c]).name]=h.value;for(c in w)h=w[c],c=="dangerouslySetInnerHTML"?d=h:c=="children"||(c in T)||c=="value"&&("defaultValue"in T)||c=="checked"&&("defaultChecked"in T)||ot(e,c,null,h,o);for(c in T)h=T[c],c=="children"?i=h:c=="dangerouslySetInnerHTML"?k=h:c=="value"?_=h:c=="checked"?p=h:l&&typeof h!="function"||w[c]===h||ot(e,c,h,w[c],o);k?(l||d&&(k.__html==d.__html||k.__html==e.innerHTML)||(e.innerHTML=k.__html),t.__k=[]):(d&&(e.textContent=""),(b=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&qa.test(b))&&(o="http://www.w3.org/1999/xhtml"),yn(v,i,t,n,r,o,a,s,a?a[0]:n.__k&&je(n,0),l,u),a&&a.some(Ie)),l&&b!="textarea"||(c="value",b=="progress"&&_==null?e.removeAttribute(c):_==null||_===e[c]&&(b!="progress"||_)||ot(e,c,_,w[c],o),c="checked",p!=null&&p!=e[c]&&ot(e,c,p,w[c],o))}else w===T||l&&e.data==T||(e.data=T);return e}function zt(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){Z.__e(o,n)}}function Gt(e,t,n){var r,o,a,s;if(Z.unmount&&Z.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||zt(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Z.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&Gt(r[s],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(o=ct(r,a=[]))&&(r==e.__e&&a.some(Ie),Ie(o),Ie(r)),Ie(e.__e)),e.__e=e.__c=e.__=null}function Za(e,t,n){return this.constructor(e,n)}function xn(e,t){var n,r,o,a;Z.__&&Z.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ge(Ce,{children:[e]}),o=[],a=[],Ft(t,t.__k,r||dt,dt,t.namespaceURI,r?null:t.firstChild?Ut.call(t.childNodes):null,o,r?r.__e:t.firstChild,n,a),wn(o,t.__k,a),t.__k.props.children=null}function Sn(e){function t(n){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(s){s.__g|=4,Ht(s)})},this.sub=function(a){r.add(a);var s=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),s&&s.call(a)}}),n.children}return t.__c="__cC"+vn++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function Qa(e){return e.children}function En(e,t){return Ge(Qa,{__P:t,children:e})}Z={__e:function(e,t,n,r){for(var o,a,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(a=o.constructor)&&a.getDerivedStateFromError)&&o.setState(a.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){e=l}}throw ut=0,e}},gn=0,Va=function(e){return e!=null&&e.constructor===Ye},lt.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Oe({},this.state)),typeof e=="function"&&(e=e(Oe({},n),this.props)),e&&(Oe(n,e),this.__v&&(t&&this.__k.push(t),Ht(this)))},lt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ht(this))},lt.prototype.render=Ce,De=[],ut=0,fn=function(e,t){return e.__v.__b-t.__v.__b},it=Symbol(),hn=/(PointerCapture)$|Capture$/i,Nt=0,jt={},vn=0;var Dn,$e,Cn,Kt=Object.is,Qe=0,An=[],mt=[],he=Z,{__r:Mn,diffed:Tn,__c:Pn,unmount:Ln}=he;function gt(e){var t=Dn++;he.__h&&he.__h($e,t,Qe||e),Qe=0;var n=$e.__H||($e.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function f(e){return Qe=1,er(jn,e)}function er(e,t,n){var r,o=gt(2);return o.t=e,o.__c||(o.__=[n?n(t):jn(void 0,t),function(a){var s=(o.__N||o.__)[0],l=o.t(s,a);Kt(s,l)||(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(r=$e.shouldComponentUpdate,function(a,s,l){var u=this.__H;if(!u)return!0;var v=!1,c=this.props!=a;if(u.__.some(function(d){d.__N&&(v=!0,Kt(d.__[0],d.__N[0])||(c=!0))}),r){var k=r.call(this,a,s,l);return v?k||c:k}return!v||c}))),o.__}function O(e,t){var n=gt(3);!he.__s&&On(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,$e.__H.__h.push(n))}function H(e){return Qe=5,ft(function(){return{current:e}},[])}function ft(e,t){var n=gt(7);return On(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function et(e,t){return Qe=8,ft(function(){return e},t)}function ve(e){var t=$e.context[e.__c],n=gt(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub($e)),t.props.value):e.__}function In(e){for(var t,n=[],r=function(){try{Ze(t)}catch(o){e?he.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},n.push(t))}};t=mt.shift();)r();mt=n}function tr(){var e;do for(In(1);e=An.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ze),t.__h.some(Vt),t.__h=[]}catch(n){t.__h=[],he.__e(n,e.__v)}}while(mt.length)}he.__k=In,he.__r=function(e){Mn&&Mn(e);var t=e.__c,n=t.__H;n&&($e==t?t.__h=[]:(n.__h.some(Ze),n.__h.some(Vt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),$e=t,Dn=0},he.diffed=function(e){Tn&&Tn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Bn(An.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),$e=null},he.__c=function(e,t){t.some(function(n){try{n.__h.some(Ze),n.__h=n.__h.filter(function(r){return!r.__||Vt(r)})}catch(r){n.__h=[function(){throw r}]}}),Pn&&Pn(e,t)},he.unmount=function(e){Ln&&Ln(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}o.__P=n,Bn(mt.push(o))}else Ze(o)}catch(a){t=a}}),r.__H=void 0,t&&he.__e(t,r.__v))};var Rn=typeof requestAnimationFrame=="function";function nr(e){var t=function(){clearTimeout(n),Rn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Rn&&requestAnimationFrame(t)}function Bn(e){e!=1&&Cn==he.requestAnimationFrame||((Cn=he.requestAnimationFrame)||nr)(tr)}function Ze(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Vt(e){e.__c=e.__()}function On(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Kt(n,e[r])})}function jn(e,t){return typeof t=="function"?t(e):t}var Nn=function(e,t,n,r){var o;t[0]=0;for(var a=1;a<t.length;a++){var s=t[a++],l=t[a]?(t[0]|=s?1:2,n[t[a++]]):t[++a];s===3?r[0]=l:s===4?r[1]=Object.assign(r[1]||{},l):s===5?(r[1]=r[1]||{})[t[++a]]=l:s===6?r[1][t[++a]]+=l+"":s?(o=e.apply(l,Nn(e,l,n,["",null])),r.push(o),l[0]?t[0]|=2:(t[a-2]=0,t[a]=o)):r.push(l)}return r},Hn=new Map;function V(e){var t=Hn.get(this);return t||(t=new Map,Hn.set(this,t)),(t=Nn(this,t.get(e)||(t.set(e,t=function(n){for(var r,o,a=1,s="",l="",u=[0],v=function(d){a===1&&(d||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,d,s):a===3&&(d||s)?(u.push(3,d,s),a=2):a===2&&s==="..."&&d?u.push(4,d,0):a===2&&s&&!d?u.push(5,0,!0,s):a>=5&&((s||!d&&a===5)&&(u.push(a,0,s,o),a=6),d&&(u.push(a,d,0,o),a=6)),s=""},c=0;c<n.length;c++){c&&(a===1&&v(),v(c));for(var k=0;k<n[c].length;k++)r=n[c][k],a===1?r==="<"?(v(),u=[u],a=3):s+=r:a===4?s==="--"&&r===">"?(a=1,s=""):s=r+s[0]:l?r===l?l="":s+=r:r==='"'||r==="'"?l=r:r===">"?(v(),a=1):a&&(r==="="?(a=5,o=s,s=""):r==="/"&&(a<5||n[c][k+1]===">")?(v(),a===3&&(u=u[0]),a=u,(u=u[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(v(),a=2):s+=r),a===3&&s==="!--"&&(a=4,u=u[0])}return v(),u}(e)),t),arguments,[])).length>1?t:t[0]}var me=Sn({toast:()=>{},askConfirm:async()=>!1});var N=V.bind(q),ht="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function xe(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Me(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function Kn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Vn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function tt(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function vt(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{Vn(n.call(t))}catch(a){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(a){}}function bt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Vn(t.call(e))}catch(n){}}var Un={brand:N`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:N`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:N`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,update:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},Fn={soundOff:N`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function G({name:e}){if(Un[e])return Un[e];if(Fn[e])return Fn[e];return null}function kt(){return N`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var He=[],zn=!1,ar='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function qn(e){if(!e)return[];return Array.from(e.querySelectorAll(ar)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function rr(){if(zn)return;zn=!0,document.addEventListener("keydown",(e)=>{if(!He.length)return;let t=He[He.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=qn(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],o=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(a===o||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function Te({onClose:e,className:t,labelledBy:n,children:r}){let o=H(e);o.current=e;let a=H(null);return O(()=>{rr();let s=document.activeElement,l={onClose:()=>o.current&&o.current(),card:a.current};He.push(l),document.body.classList.add("modal-open");let u=a.current;if(u&&(!document.activeElement||!u.contains(document.activeElement))){let v=qn(u)[0];if(v)v.focus();else u.focus()}return()=>{let v=He.indexOf(l);if(v>=0)He.splice(v,1);if(!He.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),N`<div
    class="modal-backdrop"
    onMouseDown=${(s)=>{if(s.target===s.currentTarget)e()}}
  >
    <div
      ref=${a}
      class=${"modal-card "+(t||"")}
      role="dialog"
      aria-modal="true"
      aria-labelledby=${n}
      tabIndex=${-1}
    >
      ${r}
    </div>
  </div>`}function yt({value:e,options:t,onChange:n,invalid:r,ariaLabel:o}){let[a,s]=f(!1),l=H(null),u=H(null),v=H(null),c=t.find((d)=>d.value===e)||t[0]||{value:"",label:""};return O(()=>{if(!a)return;let d=l.current,i=(p)=>{if(d&&!d.contains(p.target))s(!1)},h=(p)=>{if(p.key==="Escape"){if(s(!1),p.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(ht,i),document.addEventListener("keydown",h,!0);let _=u.current;if(_){let p=_.querySelector(".select-opt.active")||_.querySelector(".select-opt");if(p)p.focus()}return()=>{document.removeEventListener(ht,i),document.removeEventListener("keydown",h,!0)}},[a]),N`<div class="select-field" ref=${l} onKeyDown=${(d)=>{if(!a){if(d.key==="ArrowDown"||d.key==="ArrowUp")d.preventDefault(),s(!0);return}let i=u.current;if(!i)return;let h=Array.from(i.querySelectorAll(".select-opt"));if(!h.length)return;let _=h.indexOf(document.activeElement);if(d.key==="ArrowDown")d.preventDefault(),h[(_+1)%h.length].focus();else if(d.key==="ArrowUp")d.preventDefault(),h[(_-1+h.length)%h.length].focus();else if(d.key==="Home")d.preventDefault(),h[0].focus();else if(d.key==="End")d.preventDefault(),h[h.length-1].focus();else if(d.key==="Tab")s(!1)}}>
    <button
      ref=${v}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${o||c.label}
      onClick=${()=>s(!a)}
    >
      <span class="select-label">${c.label}</span>
      <span class="select-caret" aria-hidden="true"><${G} name="chevron" /></span>
    </button>
    ${a&&N`<ul class="select-menu" role="listbox" ref=${u}>
      ${t.map((d)=>N`<li key=${d.value}>
          <button
            type="button"
            class=${"select-opt"+(d.value===e?" active":"")}
            role="option"
            aria-selected=${String(d.value===e)}
            onClick=${()=>{if(n(d.value),s(!1),v.current)v.current.focus()}}
          >
            ${d.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var Gn=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],sr=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function _t({value:e,onChange:t,ariaLabel:n}){let[r,o]=f(!1),[a,s]=f(new Date),[l,u]=f({left:8,top:8}),v=H(null),c=H(null),k=H(null),d=(C)=>{let[j,P,m]=C.split("-");return`${m}/${P}/${j}`},i=()=>{if(r){o(!1);return}if(e){let[R,I]=e.split("-").map(Number);s(new Date(R,I-1,1))}else s(new Date);let C=k.current.getBoundingClientRect(),j=268,P=Math.min(Math.max(8,C.left),window.innerWidth-j-8),m=320,x=C.bottom+6+m>window.innerHeight-8?Math.max(8,C.top-m-6):C.bottom+6;u({left:P,top:x}),o(!0)},h=(C)=>{if(o(!1),t)t(C)};O(()=>{if(!r)return;let C=(P)=>{let m=v.current,x=c.current;if(m&&m.contains(P.target))return;if(x&&x.contains(P.target))return;o(!1)},j=(P)=>{if(P.key==="Escape")o(!1),P.stopPropagation()};return document.addEventListener(ht,C),document.addEventListener("keydown",j,!0),()=>{document.removeEventListener(ht,C),document.removeEventListener("keydown",j,!0)}},[r]);let _=a.getFullYear(),p=a.getMonth(),S=new Date(_,p,1).getDay(),w=new Date(_,p+1,0).getDate(),T=xe(),b=[];for(let C=0;C<S;C++)b.push(N`<span key=${"e"+C}></span>`);for(let C=1;C<=w;C++){let j=`${_}-${String(p+1).padStart(2,"0")}-${String(C).padStart(2,"0")}`;b.push(N`<button
      key=${j}
      type="button"
      class=${"date-day"+(j===T?" today":"")+(j===e?" selected":"")}
      aria-label=${`${C} ${Gn[p]} ${_}`}
      aria-current=${j===e?"date":null}
      onClick=${()=>h(j)}
    >
      ${String(C)}
    </button>`)}return N`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${k}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?d(e):"Pilih tanggal"}</span>
      <${G} name="calendar" />
    </button>
    ${r&&En(N`<div
        ref=${c}
        class="date-pop"
        role="dialog"
        aria-label="Pilih tanggal"
        style=${`left:${l.left}px;top:${l.top}px`}
      >
        <div class="date-head">
          <button
            type="button"
            class="date-nav"
            aria-label="Bulan sebelumnya"
            onClick=${()=>s(new Date(_,p-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${Gn[p]} ${_}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>s(new Date(_,p+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${sr.map((C)=>N`<span key=${C} class="date-dow">${C}</span>`)}
          ${b}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>h(xe())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Wn({title:e,body:t,okText:n,onClose:r}){return N`<${Te} onClose=${()=>r(!1)} labelledBy="confirmTitle">
    <div class="dialog-head">
      <h2 id="confirmTitle">${e}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${()=>r(!1)}>
        ×
      </button>
    </div>
    <p class="confirm-body">${t}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${()=>r(!1)}>
        Batal
      </button>
      <button type="button" class="btn danger" onClick=${()=>r(!0)}>
        ${n||"Hapus"}
      </button>
    </div>
  <//>`}var wt={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},xt="#EFF1EE";var qt=24,Wt=40;function Se(e){let t=e||{};return{name:(t.name||wt.name).trim()||wt.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function or(e){let t=Se(e);return t.label?`${t.name} · ${t.label}`:t.name}function Jt(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Jn(e){let t=Se(e),n=[`--brand-bg-color:${t.backgroundColor||"#EFF1EE"}`],r=Jt(t);if(r)n.push(`--brand-bg-image:url("${r}")`);return n.join(";")}function $t(e,t,n){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",n)}function Xn(e){let t=Se(e),n=or(t);document.title=n,$t("name","apple-mobile-web-app-title",t.name),$t("property","og:site_name",t.name),$t("property","og:title",`${n} — Pantau kamera rumah`),$t("name","twitter:title",`${n} — Pantau kamera rumah`)}function ir(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error("Gambar tidak bisa dibaca.")),r.src=e})}function lr(e,t){return new Promise((n)=>{if(typeof e.toBlob!=="function"){n(null);return}e.toBlob((r)=>n(r),"image/jpeg",t)})}async function Yn(e,t){let n=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(n)&&!((!n||n==="application/octet-stream")&&r))throw Error("Format gambar harus JPG, PNG, atau WebP.");if(!e.size)throw Error("Gambar kosong.");let o=URL.createObjectURL(e);try{let a=await ir(o),s=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!s||!l)throw Error("Gambar tidak bisa dibaca.");let u=document.createElement("canvas"),v=u.getContext("2d");if(!v){if(e.size<=2097152)return e;throw Error("Gambar terlalu besar. Pilih gambar lain.")}let c=Math.min(1,1920/Math.max(s,l));u.width=Math.max(1,Math.round(s*c)),u.height=Math.max(1,Math.round(l*c));let k=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#EFF1EE";v.fillStyle=k,v.fillRect(0,0,u.width,u.height),v.drawImage(a,0,0,u.width,u.height);for(let d of[0.86,0.74,0.62]){let i=await lr(u,d);if(i&&i.size>0&&i.size<=2097152)return i}if(e.size<=2097152)return e;throw Error("Gambar terlalu besar setelah diperkecil. Pilih gambar lain.")}finally{URL.revokeObjectURL(o)}}var Zn=V.bind(q);function Qn({mode:e,onAuth:t,branding:n}){let r=Se(n),[o,a]=f(""),[s,l]=f(""),[u,v]=f(!1),[c,k]=f(""),[d,i]=f(!1),h=H(null);O(()=>{if(a(""),l(""),v(!1),k(""),h.current)h.current.focus()},[e]);let _=async(S)=>{if(S.preventDefault(),k(""),e==="setup"){if(o.length<6){k("Kata sandi minimal 6 karakter.");return}if(o!==s){k("Kata sandi tidak sama.");return}}else if(!o){k("Kata sandi belum diisi.");return}i(!0);try{let w=await t(e,o);if(w)k(w||"Gagal masuk.")}finally{i(!1)}},p=e==="setup";return Zn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${_}>
      <div class="brand" title=${r.label?`${r.name} · ${r.label}`:r.name}>
        <${G} name="brand" />
        <span class="brand-text">
          <h1>${r.name}</h1>
          ${r.label&&Zn`<span class="brand-label">${r.label}</span>`}
        </span>
      </div>
      <h2 id="authTitle">${p?"Buat kata sandi":"Masuk"}</h2>
      <p id="authSub" class="auth-sub">
        ${p?"Kata sandi ini dipakai untuk membuka aplikasi.":"Masukkan kata sandi untuk membuka aplikasi."}
      </p>
      <label class="auth-field">
        Kata sandi
        <span class="pass-wrap">
          <input
            ref=${h}
            id="authPass"
            name="password"
            type=${u?"text":"password"}
            autocomplete=${p?"new-password":"current-password"}
            required
            value=${o}
            onInput=${(S)=>a(S.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${u?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            aria-pressed=${String(u)}
            title=${u?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            onClick=${()=>v(!u)}
          >
            <${kt} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!p}>
        Ulangi kata sandi
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${s}
          onInput=${(S)=>l(S.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${d}>
        ${p?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${c}</p>
    </form>
  </div>`}var nt=V.bind(q);function ea({empty:e,auth:t,theme:n,routeType:r,brandName:o,brandLabel:a,onToggleTheme:s,onHome:l,onScan:u,onAdd:v,onRecordings:c,onRecordingSettings:k,onBranding:d,onUpdate:i,updateBadge:h,onPassword:_,onLogout:p}){let S=n==="dark",[w,T]=f(!1);O(()=>{if(document.body.classList.toggle("nav-open",w),!w)return;let I=(M)=>{if(M.key==="Escape")T(!1)};return document.addEventListener("keydown",I),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",I)}},[w]),O(()=>{if(typeof window>"u"||typeof document>"u")return;let I=!1,M=0,D=0,W=(Q)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let se=Q.touches[0];if(!se)return;if(!w&&se.clientX>24)return;I=!0,M=se.clientX,D=se.clientY},X=(Q)=>{if(!I)return;I=!1;let se=Q.changedTouches[0];if(!se)return;let oe=se.clientX-M,be=se.clientY-D;if(Math.abs(be)>50||Math.abs(oe)<Math.abs(be)*1.5)return;if(!w&&oe>=60)T(!0);else if(w&&oe<=-60)T(!1)},ue=()=>{I=!1};return document.addEventListener("touchstart",W,{passive:!0}),document.addEventListener("touchend",X,{passive:!0}),document.addEventListener("touchcancel",ue,{passive:!0}),()=>{document.removeEventListener("touchstart",W),document.removeEventListener("touchend",X),document.removeEventListener("touchcancel",ue)}},[w]);let b=(I)=>()=>{T(!1),I()},C=r==="live"||r==="cam",j=r==="rec",P=r==="rec-settings",m=r==="branding",x=r==="update",R=a?`${o} · ${a}`:o;return nt`<${Ce}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(w)}
        onClick=${()=>T(!0)}
      >
        <${G} name="menu" />
      </button>
      <div class="brand" title=${R}>
        <${G} name="brand" />
        <span class="brand-text">
          <h1>${o}</h1>
          ${a&&nt`<span class="brand-label">${a}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!w} onClick=${()=>T(!1)}></div>
    <aside class=${"sidebar"+(w?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand" title=${R}>
          <${G} name="brand" />
          <span class="brand-text">
            <h1>${o}</h1>
            ${a&&nt`<span class="brand-label">${a}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label="Tutup menu"
          title="Tutup menu"
          onClick=${()=>T(!1)}
        >
          <${G} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label="Pantau">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(C?" active":"")}
          aria-current=${C?"page":"false"}
          title="Live"
          onClick=${b(l)}
        >
          <${G} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(j?" active":"")}
          aria-current=${j?"page":"false"}
          title="Rekaman"
          onClick=${b(c)}
        >
          <${G} name="recordings" />
          <span class="side-label">Rekaman</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-secondary" aria-label="Kelola kamera">
        <button
          id="scanBtn"
          type="button"
          class=${"btn side-link"+(e?" primary":"")}
          aria-label="Pindai jaringan"
          title="Pindai jaringan"
          onClick=${b(u)}
        >
          <${G} name="scan" />
          <span class="side-label">Pindai</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label="Tambah kamera"
          title="Tambah kamera"
          onClick=${b(v)}
        >
          <${G} name="add" />
          <span class="side-label">Tambah</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label="Aplikasi">
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(m?" active":"")}
          aria-current=${m?"page":"false"}
          aria-label="Tampilan aplikasi"
          title="Tampilan aplikasi"
          onClick=${b(d)}
        >
          <${G} name="appearance" />
          <span class="side-label">Tampilan</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(P?" active":"")}
          aria-current=${P?"page":"false"}
          aria-label="Setelan rekaman"
          title="Setelan rekaman"
          onClick=${b(k)}
        >
          <${G} name="settings" />
          <span class="side-label">Setelan<span class="side-label-extra"> rekaman</span></span>
        </button>
        ${i&&nt`<button
          id="updateBtn"
          type="button"
          class=${"btn side-link"+(x?" active":"")}
          aria-current=${x?"page":"false"}
          aria-label="Pembaruan aplikasi"
          title="Pembaruan aplikasi"
          onClick=${b(i)}
        >
          <${G} name="update" />
          <span class="side-label">Pembaruan</span>
          ${h&&nt`<span class="upd-dot" aria-label="Ada pembaruan"></span>`}
        </button>`}
      </nav>
      <div class="side-foot">
        <button
          id="passBtn"
          type="button"
          class="logout-btn"
          aria-label="Ubah kata sandi"
          title="Ubah kata sandi"
          hidden=${!t.canChangePassword}
          onClick=${b(_)}
        >
          <${G} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label="Keluar"
          title="Keluar"
          hidden=${!t.protected}
          onClick=${b(p)}
        >
          <${G} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(S)}
          aria-label=${S?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${S?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${s}
        >
          <${G} name="sun" />
          <${G} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var cr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ur=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",at=new URLSearchParams(location.search).get("mode")||(cr||!ur?"hls":"mse");function ta(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function dr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function na(e,t,n){let r=!1,o=!1,a=null,s=null,l=()=>{},u=setTimeout(()=>{if(!o)d("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.")},at==="hls"?15000:12000),v=(i,h,_)=>{if(n)n(i,h,_)};v("","Menghubungkan","Menghubungkan…");let c=()=>{if(o||r)return;o=!0,clearTimeout(u),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let k=()=>{if(r)return;r=!0,clearTimeout(u);try{if(s)s.close()}catch(i){}try{if(a)a.close()}catch(i){}l()},d=(i)=>{if(r)return;r=!0,clearTimeout(u),v("error","Gagal",dr(i||"Gagal memuat video."));try{if(s)s.close()}catch(h){}try{if(a)a.close()}catch(h){}l()};if(at==="mse"){let i=t();s=new WebSocket(ta(i)),s.binaryType="arraybuffer";let h="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,_=new h;e.src=URL.createObjectURL(_);let p=null,S=!1,w=0,T=[],b=()=>{if(!p||p.updating||!T.length||r)return;let P=T.shift();w-=P.byteLength;try{p.appendBuffer(P)}catch(m){if(m.name==="QuotaExceededError")if(T.unshift(P),w+=P.byteLength,e.buffered.length)try{p.remove(0,Math.max(0,e.currentTime-10))}catch(R){}else d("Video tersendat.");else d(m.message||"Gagal memutar video.")}},C=()=>{if(!p||p.updating||r)return;let P=e.buffered;if(!P.length)return;let m=e.currentTime-15;if(m>P.start(0)+5)try{p.remove(P.start(0),m)}catch(x){}},j=()=>{if(S||s.readyState!==1||_.readyState!=="open")return;S=!0;let P=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((m)=>h.isTypeSupported(`video/mp4; codecs="${m}"`));s.send(JSON.stringify({type:"mse",value:P.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},_.addEventListener("sourceopen",j,{once:!0}),s.onopen=j,s.onmessage=(P)=>{if(r)return;if(typeof P.data==="string"){let m;try{m=JSON.parse(P.data)}catch(x){return}if(m.type==="error")d(m.value||"Gagal memuat video.");else if(m.type==="mse")try{p=_.addSourceBuffer(m.value),p.mode="segments",p.addEventListener("updateend",()=>{if(r)return;let x=e.buffered;if(x.length){let R=x.end(x.length-1);if(Math.abs(e.currentTime-R)>1.5)e.currentTime=Math.max(0,R-0.2)}C(),b()}),e.play().catch(()=>{}),b()}catch(x){d(x.message||"Browser tidak mendukung pemutaran video ini.")}}else{let m=new Uint8Array(P.data);if(T.push(m),w+=m.byteLength,T.length>240||w>8388608)T.splice(0,Math.floor(T.length/2)),w=T.reduce((x,R)=>x+R.byteLength,0);b()}}}else if(at==="hls")e.onerror=()=>d("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();s=new WebSocket(ta(i)),s.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let h=typeof a.addTransceiver==="function";if(h){let _=new MediaStream,p=a.addTransceiver("video",{direction:"recvonly"});_.addTrack(p.receiver.track);let S=a.addTransceiver("audio",{direction:"recvonly"});_.addTrack(S.receiver.track),e.srcObject=_}else a.onaddstream=(_)=>{e.srcObject=_.stream};s.onopen=async()=>{try{a.onicecandidate=(p)=>{if(p.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:p.candidate.candidate}))};let _=h?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(_),s.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(_){d("Gagal menghubungkan.")}},s.onmessage=async(_)=>{try{let p=JSON.parse(_.data);if(p.type==="webrtc/candidate")await a.addIceCandidate({candidate:p.value,sdpMid:"0"});else if(p.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:p.value});else if(p.type==="error")d(p.value||"Gagal memuat video.")}catch(p){}}}if(s)s.onclose=()=>d("Koneksi terputus."),s.onerror=()=>d("Gagal menghubungkan.");return k}var pr=V.bind(q);function St({videoRef:e,streamKey:t,getName:n,paused:r,onState:o,retry:a,style:s,ariaLabel:l,muted:u}){let v=H(n);v.current=n;let c=H(o);c.current=o;let k=H(u!==!1);return k.current=u!==!1,O(()=>{let d=e.current;if(d)d.muted=u!==!1},[u]),O(()=>{let d=e.current;if(!d||r)return;d.muted=k.current;let i=na(d,()=>v.current(),(h,_,p)=>{if(c.current)c.current(h,_,p)});return()=>{i()}},[t,r,a]),pr`<video ref=${e} autoplay playsinline style=${s} aria-label=${l}></video>`}var Xt=null;function Yt(e){Xt=e}async function Zt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function aa(e,t){let n=await Zt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Xt)Xt()}return n}async function te(e,t){let n=await aa(e,t),r={};try{r=await n.json()}catch(o){}if(!n.ok){let o=n.status===502||n.status===503||n.status===504?"Server tidak bisa dihubungi lewat tunnel. Coba lagi.":`HTTP ${n.status}`,a=Error(r.error||o);throw a.status=n.status,a}return r}var Qt=()=>Zt("/api/auth/status").then((e)=>e.json()),ra=(e)=>te("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),sa=(e)=>te("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),oa=()=>Zt("/api/auth/logout",{method:"POST"}).catch(()=>{}),ia=(e,t,n=!1)=>te("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:n})}),la=()=>te("/api/streams"),ca=()=>te("/api/meta"),ua=()=>te("/api/scan"),da=(e)=>te("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),en=(e)=>aa("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),pa=(e)=>te("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ma=(e,t,n,r)=>te("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:n,serial:r})}),ga=(e)=>te("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var fa=()=>te("/api/branding",{cache:"no-store"}),ha=(e)=>te("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),va=()=>te("/api/branding",{method:"DELETE"}),ba=()=>te("/api/branding/background",{method:"DELETE"}),ka=(e,t="image/jpeg")=>te("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),tn=()=>te("/api/recordings/settings"),nn=(e)=>te("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ya=()=>te("/api/recordings/status");function Et(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var Ct=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return te("/api/recordings?"+n.toString())},Mt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),_a=(e,t,n,r=4)=>te("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),rt=()=>te("/api/update/status"),$a=()=>te("/api/update/check",{method:"POST"}),wa=()=>te("/api/update/apply",{method:"POST"}),xa=(e)=>te("/api/fs/dirs?path="+encodeURIComponent(e||"")),Sa=(e,t)=>te("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Tt(e,t,n){let r=await tn(),o=new Set(e.concat([t])),a=new Set(r.cameras===null?o:r.cameras);if(n)a.add(t);else a.delete(t);let s=Array.from(o).every((l)=>a.has(l))?null:Array.from(a);return nn(Object.assign({},r,{cameras:s}))}var Pt=V.bind(q),Pe="PointerEvent"in window;function Lt({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:o,onOpen:a,onEdit:s,onDelete:l}){let{toast:u,askConfirm:v}=ve(me),c=H(null),k=H(null),d=H(null),i=H(e.name);i.current=e.name;let[h,_]=f({state:"",label:"Menghubungkan",msg:""}),[p,S]=f(0),[w,T]=f(!1),[b,C]=f({s:1,x:0,y:0}),[j,P]=f(!1),[m,x]=f(!1),[R,I]=f(null),[M,D]=f(!1),W=H(null),X=H(null),ue=H(0),Q=H(0),se=(g,E,U)=>{let L=k.current;if(!L)return{s:g,x:E,y:U};let J=(g-1)*L.clientWidth/2,ee=(g-1)*L.clientHeight/2;return{s:g,x:Math.max(-J,Math.min(J,E)),y:Math.max(-ee,Math.min(ee,U))}},oe=(g)=>{let E=Math.max(1,Math.min(5,Math.round(g*100)/100));if(E===1)C({s:1,x:0,y:0});else C(se(E,b.x,b.y))},be=(g,E,U,L)=>{if(b.s===1||g&&g.closest&&g.closest(".overlay, button"))return!1;return W.current={id:E,x:U,y:L,vx:b.x,vy:b.y,s:b.s},P(!0),!0},Y=(g,E,U)=>{let L=W.current;if(!L||g!==L.id)return;let J=L.vx+(E-L.x),ee=L.vy+(U-L.y);C(se(L.s,J,ee))},ke=(g)=>{let E=W.current;if(!E||g!==E.id)return;W.current=null,P(!1)},K=(g)=>{if(!be(g.target,g.pointerId,g.clientX,g.clientY))return;g.currentTarget.setPointerCapture(g.pointerId)},ae=(g)=>Y(g.pointerId,g.clientX,g.clientY),re=(g)=>ke(g.pointerId),F=(g)=>{let E=g.touches[0];if(E&&be(g.target,E.identifier,E.clientX,E.clientY))g.preventDefault()},z=(g)=>{let E=W.current;if(!E)return;for(let U=0;U<g.touches.length;U++){let L=g.touches[U];if(L.identifier===E.id){g.preventDefault(),Y(L.identifier,L.clientX,L.clientY);return}}},de=(g)=>{for(let E=0;E<g.changedTouches.length;E++)ke(g.changedTouches[E].identifier)},_e=(g)=>{if(g.button!==0)return;if(!be(g.target,-1,g.clientX,g.clientY))return;g.preventDefault();let E=(L)=>Y(-1,L.clientX,L.clientY),U=()=>{window.removeEventListener("mousemove",E),window.removeEventListener("mouseup",U),ke(-1)};window.addEventListener("mousemove",E),window.addEventListener("mouseup",U)},ge=async(g,E)=>{try{let U=await _a(i.current,g,E,4);if(U&&U.ok===!1)u(`Gagal menggerakkan kamera: ${U.error||"tidak ada keterangan"}`)}catch(U){let L=U&&U.status?U.message||"tidak ada keterangan":"server tidak bisa dihubungi";u(`Gagal menggerakkan kamera: ${L}`)}},ce=()=>{let g=X.current;if(!g)return;let E=Math.max(0,500-(performance.now()-ue.current));if(X.current=null,I(null),window.clearTimeout(Q.current),E>0)Q.current=window.setTimeout(()=>ge(g,"stop"),E);else ge(g,"stop")},Ee=(g)=>{if(window.clearTimeout(Q.current),X.current===g)return;if(X.current){let E=X.current;X.current=null,I(null),ge(E,"stop")}X.current=g,ue.current=performance.now(),I(g),ge(g,"start")};O(()=>{let g=()=>ce();window.addEventListener("blur",g);let E=()=>D(tt()===c.current);return document.addEventListener("fullscreenchange",E),document.addEventListener("webkitfullscreenchange",E),()=>{if(window.removeEventListener("blur",g),document.removeEventListener("fullscreenchange",E),document.removeEventListener("webkitfullscreenchange",E),window.clearTimeout(Q.current),X.current){let U=X.current;X.current=null,ge(U,"stop")}}},[]);let Re=()=>{if(m)ce();x(!m)},Ue=()=>{let g=d.current;if(!g||!g.videoWidth)return;let E=document.createElement("canvas");E.width=g.videoWidth,E.height=g.videoHeight;let U=E.getContext("2d");if(!U)return;U.drawImage(g,0,0),E.toBlob((L)=>{if(!L)return;let J=document.createElement("a"),ee=URL.createObjectURL(L),fe="download"in HTMLAnchorElement.prototype;if(J.href=ee,J.download=`${i.current}-${Date.now()}.jpg`,!fe)J.target="_blank";J.click(),setTimeout(()=>URL.revokeObjectURL(ee),fe?1000:1e4)},"image/jpeg",0.9)},qe=()=>{let g=c.current;if(!g)return;if(tt()===g)bt();else vt(g)},Fe=async()=>{let g=i.current;if(await v({title:`Hapus kamera ${g}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(g)},ne=(g,E,U)=>Pt`<button
    type="button"
    key=${g}
    data-dir=${g}
    class=${R===g?"active":""}
    aria-label=${E}
    onPointerDown=${(L)=>{L.preventDefault(),L.currentTarget.setPointerCapture(L.pointerId),Ee(g)}}
    onPointerUp=${ce}
    onPointerCancel=${ce}
    onLostPointerCapture=${ce}
    onTouchStart=${Pe?null:(L)=>{L.preventDefault(),Ee(g)}}
    onTouchEnd=${Pe?null:ce}
    onTouchCancel=${Pe?null:ce}
    onMouseDown=${Pe?null:(L)=>{if(L.button!==0)return;if(L.preventDefault(),X.current===g)return;Ee(g);let J=()=>{window.removeEventListener("mouseup",J),ce()};window.addEventListener("mouseup",J)}}
    onKeyDown=${(L)=>{if((L.key==="Enter"||L.key===" ")&&!L.repeat)L.preventDefault(),Ee(g)}}
    onKeyUp=${(L)=>{if(L.key==="Enter"||L.key===" ")ce()}}
    onBlur=${ce}
  >
    <${G} name=${U} />
  </button>`,A="cam"+(at==="mse"?" mse":"")+(b.s>1?" zoomed":"")+(j?" dragging":"");return Pt`<article class=${A} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${k}
      onPointerDown=${K}
      onPointerMove=${ae}
      onPointerUp=${re}
      onPointerCancel=${re}
      onTouchStart=${Pe?null:F}
      onTouchMove=${Pe?null:z}
      onTouchEnd=${Pe?null:de}
      onTouchCancel=${Pe?null:de}
      onMouseDown=${Pe?null:_e}
    >
      <${St}
        videoRef=${d}
        streamKey=${e.id}
        muted=${!w}
        getName=${()=>i.current}
        paused=${o}
        retry=${p}
        style=${`transform:translate(${b.x}px, ${b.y}px) scale(${b.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(g,E,U)=>_({state:g,label:E,msg:U||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title="Buka detail kamera" onClick=${()=>a(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+h.state}>${h.label}</span>
          <span class="rec" hidden=${!r}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(w?" on":"")}
            aria-label=${w?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(w)}
            title="Suara"
            onClick=${()=>T(!w)}
          >
            <${G} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Ue}>
            <${G} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${M?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${qe}
          >
            <${G} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(h.msg?" show":"")}>
        <span class="msg-text">${h.msg}</span>
        <button type="button" class="retry" hidden=${h.state!=="error"} onClick=${()=>S(p+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>oe(b.s-0.25)}>
          <${G} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>oe(1)}
        >
          ${b.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>oe(b.s+0.25)}>
          <${G} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>
          <${G} name="detail" /><span>Detail</span>
        </button>
        ${t&&Pt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(m)} onClick=${Re}>
          <${G} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${G} name="edit" /><span>Ubah</span>
        </button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${Fe}>
          <${G} name="trash" /><span>Hapus</span>
        </button>
      </div>
      ${t&&Pt`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!m}>
        ${n&&ne("up-left","Kiri atas","upLeft")}
        ${ne("up","Atas","up")}
        ${n&&ne("up-right","Kanan atas","upRight")}
        ${ne("left","Kiri","left")}
        ${ne("right","Kanan","right")}
        ${n&&ne("down-left","Kiri bawah","downLeft")}
        ${ne("down","Bawah","down")}
        ${n&&ne("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var an=V.bind(q),Ea=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Ca(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function Ma({mode:e,editName:t,editMeta:n,prefill:r,streams:o,onClose:a,onSaved:s,onRenamed:l}){let{toast:u}=ve(me),v=e==="edit"?t||"":"",[c,k]=f({name:v,ip:e==="add"&&r&&r.ip?r.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&n?n.serial:"",record:!0}),[d,i]=f(e==="edit"&&n?n.vendor:""),[h,_]=f({}),[p,S]=f(!1),[w,T]=f(null),[b,C]=f(0),[j,P]=f(!1),[m,x]=f(""),[R,I]=f("preview-state"),[M,D]=f({state:"",label:"",msg:""}),[W,X]=f(!1),[ue,Q]=f(!1),[se,oe]=f({text:"",ok:!0}),be=H(e==="add"&&r&&r.xaddr?r.xaddr:""),Y=H(null);Y.current=w;let ke=H(null),K=H(null),ae=H({});ae.current.name=ke.current;let re=(A,g)=>(E)=>{if(ae.current[A]=E,g)g.current=E};O(()=>{if(ke.current){if(ke.current.focus(),v)ke.current.select()}return()=>{if(Y.current&&Y.current.name)en(Y.current.name)}},[]);let F=(A)=>{_((g)=>{if(!(A in g))return g;let E=Object.assign({},g);return delete E[A],E})},z=(A)=>{if(A&&Y.current&&Y.current.name)en(Y.current.name);T(null),P(!1),x(""),I("preview-state"),D({state:"",label:"",msg:""})},de=(A,g)=>{if(k((E)=>{let U=Object.assign({},E);return U[A]=g,U}),F(A),Y.current)z(!0)},_e=(A)=>{if(i(A),F("vendor"),A!=="ezviz")k((g)=>Object.assign({},g,{serial:""}));if(Y.current)z(!0)},ge=(A)=>{let g={},E=c.name.trim();if(A){let Be=Ca(E);if(Be)g.name=Be}let U=c.ip.trim(),L=c.url.trim(),J=c.serial.trim();if(J&&!/^[A-Za-z0-9_-]{4,64}$/.test(J))g.serial="Nomor seri tidak valid.";if(J&&!d)g.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let ee="",fe="";if(L.indexOf("rtsp://")===0||L.indexOf("rtsps://")===0)ee=L;else if(L.indexOf("/")===0)fe=L;else if(L)g.url="Alamat video harus diawali rtsp:// atau /.";if(!U&&!ee&&!be.current&&!g.url)g.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(g).length)return{errors:g};return{errors:g,body:{name:E,ip:U,user:c.user,pass:c.pass,url:ee,path:fe,xaddr:be.current,vendor:d,serial:J}}},ce=(A)=>{_(A);let g=Object.keys(A)[0];if(g){let E=ae.current[g];if(E&&E.focus)E.focus()}},Ee=async()=>{oe({text:"",ok:!0}),_({});let A=ge(!1);if(Object.keys(A.errors).length){ce(A.errors);return}let g=c.name.trim()||"preview",E=Object.assign({},A.body,{name:g});z(!0),X(!0),P(!0),x("Menguji koneksi…"),I("preview-state");try{let U=await da(E),L={name:U.preview,brand:U.brand||"",model:U.model||""};Y.current=L,T(L),C((ee)=>ee+1);let J=[L.brand,L.model].filter(Boolean).join(" ");x(J?`Terhubung: ${J}`:"Terhubung. Menunggu video…")}catch(U){I("preview-state error"),x(U.message||"Gagal menghubungkan.")}finally{X(!1)}},Re=(A,g,E)=>{if(D({state:A,label:g,msg:E||""}),A==="live"){let U=Y.current,L=U?[U.brand,U.model].filter(Boolean).join(" "):"";I("preview-state ok"),x(L?`Terhubung: ${L}`:"Langsung")}else if(A==="error")I("preview-state error"),x(E||"Gagal menghubungkan.")},Ue=async(A)=>{A.preventDefault(),oe({text:"",ok:!0});let g=c.name.trim();if(v){let J=Ca(g);if(J){ce({name:J});return}let ee=c.serial.trim(),fe={};if(ee&&!/^[A-Za-z0-9_-]{4,64}$/.test(ee))fe.serial="Nomor seri tidak valid.";if(ee&&!d)fe.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";if(Object.keys(fe).length){ce(fe);return}let Be=d!==(n?.vendor||"")||ee!==(n?.serial||"");if(g===v&&!Be){a();return}Q(!0);try{await ma(v,g,d,ee);let ze=v;a(),u(g===v?`Kamera ${g} diperbarui`:`Kamera ${ze} diubah menjadi ${g}`),l(ze,g)}catch(ze){oe({text:ze.message||"Gagal menyimpan.",ok:!1})}finally{Q(!1)}return}_({});let E=ge(!0);if(Object.keys(E.errors).length){ce(E.errors);return}Q(!0);let U=Y.current?Object.assign({},E.body,{preview:Y.current.name}):E.body,L=c.record;try{let J=await pa(U),ee=[J.brand,J.model].filter(Boolean).join(" "),fe="";try{await Tt(Object.keys(o),g,L)}catch(Be){fe=Be.message||"tidak ada keterangan"}if(z(!0),a(),s(g),u(ee?`Kamera ${g} ditambahkan (${ee})`:`Kamera ${g} ditambahkan`),fe)u(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${fe}`)}catch(J){if(R.indexOf("error")>=0)x(""),I("preview-state"),P(!1),T(null);oe({text:J.message||"Gagal menyimpan.",ok:!1})}finally{Q(!1)}},qe=d==="ezviz",Fe=d&&d!=="ezviz"?`${(Ea.find((A)=>A.value===d)||{label:d}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",ne=(A)=>an`<span class="field-error" data-error-for=${A} hidden=${!h[A]}>${h[A]||""}</span>`;return an`<${Te} onClose=${()=>{z(!0),a()}} labelledBy="addTitle">
    <form id="addForm" class=${v?"editing":""} novalidate onSubmit=${Ue}>
      <div class="dialog-head">
        <h2 id="addTitle">${v?"Ubah kamera":"Tambah kamera"}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Tutup"
          onClick=${()=>{z(!0),a()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>Nama kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${re("name",ke)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder="contoh: teras"
            autocomplete="off"
            class=${h.name?"invalid":null}
            value=${c.name}
            onInput=${(A)=>de("name",A.currentTarget.value)}
          />
          ${ne("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">Merek kamera</span>
          <${yt}
            value=${d}
            options=${Ea}
            invalid=${!!h.vendor}
            ariaLabel="Merek kamera"
            onChange=${_e}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${ne("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!qe}>
          Nomor seri kamera (SN)
          <input
            ref=${re("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder="mis. E38485058"
            class=${h.serial?"invalid":null}
            value=${c.serial}
            onInput=${(A)=>de("serial",A.currentTarget.value)}
          />
          <span class="field-hint">
            Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera
            sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.
          </span>
          ${ne("serial")}
        </label>
        <label class="wide">
          <span>IP kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${re("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${h.ip?"invalid":null}
            value=${c.ip}
            onInput=${(A)=>de("ip",A.currentTarget.value)}
          />
          ${ne("ip")}
        </label>
        <label>
          Nama pengguna
          <input
            ref=${re("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(A)=>de("user",A.currentTarget.value)}
          />
        </label>
        <label>
          Kata sandi
          <span class="pass-wrap">
            <input
              ref=${re("pass")}
              name="pass"
              type=${p?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(A)=>de("pass",A.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${p?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(p)}
              title=${p?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{S(!p),window.setTimeout(()=>{if(ae.current.pass)ae.current.pass.focus()},0)}}
            >
              <${kt} />
            </button>
          </span>
        </label>
        <label class="wide">
          Alamat video kamera (opsional)
          <input
            ref=${re("url")}
            name="url"
            placeholder="rtsp://... atau /live/ch0"
            autocomplete="off"
            class=${h.url?"invalid":null}
            value=${c.url}
            onInput=${(A)=>de("url",A.currentTarget.value)}
          />
          ${ne("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(A)=>k((g)=>Object.assign({},g,{record:A.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!j}>
        <div id="previewMount">
          ${w&&an`<div class="preview-cam">
            <${St}
              videoRef=${K}
              streamKey=${b}
              getName=${()=>Y.current?Y.current.name:""}
              retry=${b}
              ariaLabel="Pratinjau kamera"
              onState=${Re}
            />
            <span class=${"state "+M.state} hidden=${!M.label}>${M.label}</span>
            <div class=${"msg"+(M.msg?" show":"")}>
              <span class="msg-text">${M.msg}</span>
              <button type="button" class="retry" hidden=${M.state!=="error"} onClick=${Ee}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${R} role="status" aria-live="polite">${m}</p>
      </div>
      <p id="addResult" class=${"result "+(se.ok?"ok":"error")} role="status" hidden=${!se.text}>
        ${se.text}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{z(!0),a()}}
        >
          Batal
        </button>
        <button id="addTest" type="button" class="btn" disabled=${W} onClick=${Ee}>
          ${W?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${ue}>
          ${ue?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var Ke=V.bind(q);function Rt({segments:e,loading:t,error:n,activeId:r,showCamera:o,onPick:a}){if(t)return Ke`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return Ke`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return Ke`<p class="rec-empty">Belum ada rekaman pada tanggal ini.</p>`;return Ke`<ul class="rec-list">
    ${e.map((s)=>Ke`<li key=${s.id} class=${r===s.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===s.id?" active":"")}
          onClick=${()=>a(s)}
        >
           ${o&&Ke`<span class="rec-cam" title=${s.camera}>${s.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Me(s.startedAt)}–${Me(s.endedAt)}</span>
             <span class="rec-size">${Kn(s.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${s.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var rn=V.bind(q),Bt="PointerEvent"in window;function Ta(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function Dt({src:e,label:t,variant:n,onBackLive:r,onClose:o,toast:a}){let s=H(null),l=H(null),u=H(null),v=H(!1),[c,k]=f(!1),[d,i]=f(!1),[h,_]=f({text:"0:00 / 0:00",seek:0}),p=H(a);p.current=a,O(()=>{let m=l.current;if(!m||!e)return;m.muted=!1,i(!1),m.src=e,v.current=!1,_({text:"0:00 / 0:00",seek:0}),m.play().catch(()=>{});let x=()=>k(!m.paused),R=()=>i(m.muted),I=()=>{let D=`${Ta(m.currentTime)} / ${Ta(m.duration)}`;if(!v.current&&Number.isFinite(m.duration)&&m.duration>0){let W=Math.round(m.currentTime/m.duration*1000);_({text:D,seek:W})}else _((W)=>({text:D,seek:W.seek}))},M=()=>{let D=m.error&&m.error.code;if(D&&p.current)p.current(`Rekaman tidak dapat diputar di browser ini (kode ${D}).`)};return m.addEventListener("play",x),m.addEventListener("pause",x),m.addEventListener("timeupdate",I),m.addEventListener("loadedmetadata",I),m.addEventListener("durationchange",I),m.addEventListener("volumechange",R),m.addEventListener("error",M),x(),R(),I(),()=>{m.removeEventListener("play",x),m.removeEventListener("pause",x),m.removeEventListener("timeupdate",I),m.removeEventListener("loadedmetadata",I),m.removeEventListener("durationchange",I),m.removeEventListener("volumechange",R),m.removeEventListener("error",M),m.pause(),m.removeAttribute("src"),m.load()}},[e]);let S=()=>{let m=l.current;if(!m)return;if(m.paused)m.play().catch(()=>{});else m.pause()},w=()=>{let m=l.current;if(!m)return;m.muted=!m.muted,i(m.muted)},T=()=>{if(tt()){bt();return}let m=s.current&&s.current.closest(".cam-playback")||s.current;if(m)vt(m)},b=()=>{v.current=!0},C=(m)=>{let x=l.current,R=Number(m.currentTarget.value);if(_((I)=>({text:I.text,seek:R})),x&&Number.isFinite(x.duration)&&x.duration>0)x.currentTime=R/1000*x.duration},j=()=>{v.current=!1},P=rn`<input
    ref=${u}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(h.seek)}
    aria-label="Posisi video"
    onPointerDown=${b}
    onInput=${C}
    onPointerUp=${j}
    onPointerCancel=${j}
    onTouchStart=${Bt?null:b}
    onTouchEnd=${Bt?null:j}
    onTouchCancel=${Bt?null:j}
    onMouseDown=${Bt?null:()=>{b();let m=()=>{window.removeEventListener("mouseup",m),j()};window.addEventListener("mouseup",m)}}
    onBlur=${j}
  />`;if(n==="cam")return rn`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${d?"Nyalakan suara":"Bisukan"}
              onClick=${w}
            >
              <${G} name=${d?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${T}>
              <${G} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?"Jeda":"Putar"} onClick=${S}>
          <${G} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${h.text}</span>
        ${P}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return rn`<div class="player" ref=${s}>
    <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?"Jeda":"Putar"} onClick=${S}>
        <${G} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${h.text}</span>
      ${P}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${d?"Nyalakan suara":"Bisukan"}
        onClick=${w}
      >
        <${G} name=${d?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${T}>
        <${G} name="full" />
      </button>
    </div>
  </div>`}var sn=V.bind(q);function Pa({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:o,initialDate:a="",recStatus:s,refreshStatus:l,recVersion:u,onBack:v,onEdit:c,onDelete:k}){let{toast:d}=ve(me),[i,h]=f(a||xe()),[_,p]=f([]),[S,w]=f(!0),[T,b]=f(""),[C,j]=f(null),[P,m]=f(null),x=H(null);O(()=>{h(a||xe())},[a]),O(()=>{let K=`#/cam/${e.name}?date=${encodeURIComponent(i||xe())}`;if(location.hash!==K)history.replaceState(null,"",K)},[e.name,i]);let R=s&&s.cameras?s.cameras[e.name]:void 0,I=!!R&&R.state==="recording",M=!s||!s.settings?!0:s.settings.cameras===null||s.settings.cameras.indexOf(e.name)>=0,[D,W]=f(M);O(()=>{W(M)},[M,e.name]);let X=!!(s&&s.cameras),ue=!1,Q="",se="rec-note";if(X)if(R&&R.state==="recording")ue=!1;else if(R&&R.state==="connecting")ue=!0,Q="Menghubungkan perekam…";else if(R&&R.state==="error")ue=!0,Q=`Rekaman gagal: ${R.error||"tidak ada keterangan"}`,se="rec-note error";else ue=!0,Q="Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.";O(()=>{let K=!0,ae=async(F=!1)=>{if(!F)w(!0),b("");try{let z=await Ct(e.name,i||xe());if(!K)return;p(z.segments||[])}catch(z){if(!K||F)return;p([]),b(z.message||"tidak ada keterangan")}finally{if(K&&!F)w(!1)}};ae();let re=Et(()=>{ae(!0)});return()=>{K=!1,re()}},[e.name,i,u]),O(()=>{if(R&&R.state==="connecting"){let K=setTimeout(()=>l(),1000);return()=>clearTimeout(K)}},[s,e.name]),O(()=>{if(P&&x.current){let K=x.current.getBoundingClientRect(),ae=window.innerHeight||document.documentElement.clientHeight,re=0;if(K.top<0)re=K.top;else if(K.bottom>ae)re=Math.min(K.bottom-ae,K.top);if(re)window.scrollBy(0,re)}},[P]);let oe=(K)=>{m(null),j(null),h(K)},be=(K)=>{j(K.id),m(K)},Y=()=>{m(null),j(null),l()},ke=async(K)=>{let ae=K.currentTarget.checked;W(ae);try{await Tt(o,e.name,ae),d(ae?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),l(),setTimeout(()=>l(),1500)}catch(re){W(!ae),d(`Gagal mengubah pengaturan rekaman: ${re.message||"tidak ada keterangan"}`)}};return sn`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${v}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!I}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!P}>
          ${!P&&sn`<${Lt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${I}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${k}
          />`}
        </div>
        ${P&&sn`<div ref=${x}>
          <${Dt}
            key=${P.id}
            src=${Mt(P.id,!1)}
            variant="cam"
            label=${`Memutar ${Me(P.startedAt)}–${Me(P.endedAt)}`}
            onBackLive=${Y}
            toast=${d}
          />
        </div>`}
      </div>
      <div class="cam-recordings">
        <div class="cam-rec-head">
          <h3>Rekaman</h3>
          <div class="cam-rec-tools">
            <label class="rec-toggle">
              <input
                type="checkbox"
                id="camRecEnabled"
                checked=${D}
                onChange=${ke}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${_t} value=${i} ariaLabel="Pilih tanggal" onChange=${oe} />
          </div>
        </div>
        <p id="camRecNote" class=${se} hidden=${!ue}>${Q}</p>
        <${Rt}
          segments=${_}
          loading=${S}
          error=${T}
          activeId=${C}
          showCamera=${!1}
          onPick=${be}
        />
      </div>
    </div>
  </section>`}var on=V.bind(q);function La({streams:e,streamsReady:t=!0,initialCamera:n="",initialDate:r="",recVersion:o,onBack:a,onOpenSettings:s}){let{toast:l}=ve(me),[u,v]=f(n),[c,k]=f(r||xe()),[d,i]=f([]),[h,_]=f(!0),[p,S]=f(""),[w,T]=f(null),[b,C]=f(null),j=[{value:"",label:"Semua kamera"}].concat(e.map((x)=>({value:x,label:x}))),P=e.join("|");return O(()=>{v(n)},[n]),O(()=>{k(r||xe())},[r]),O(()=>{if(!t||!u)return;if(e.indexOf(u)<0)v("")},[t,P,u]),O(()=>{let x=new URLSearchParams;if(u)x.set("camera",u);x.set("date",c||xe());let R=`#/rekaman?${x.toString()}`;if(location.hash!==R)history.replaceState(null,"",R)},[u,c]),O(()=>{C(null),T(null);let x=!0,R=async(M=!1)=>{if(!M)_(!0),S("");try{let D=await Ct(u,c||xe());if(!x)return;i(D.segments||[])}catch(D){if(!x||M)return;i([]),S(D.message||"tidak ada keterangan")}finally{if(x&&!M)_(!1)}};R();let I=Et(()=>{R(!0)});return()=>{x=!1,I()}},[u,c,o]),on`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${a}>← Semua kamera</button>
      <div class="page-title">
        <h2>Rekaman</h2>
        <span class="page-sub">Putar dan unduh hasil rekaman</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${s}>
        Setelan rekaman
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">Kamera</span>
            <${yt} value=${u} options=${j} ariaLabel="Kamera" onChange=${v} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${_t} value=${c} ariaLabel="Pilih tanggal" onChange=${k} />
          </div>
        </div>
        <${Rt}
          segments=${d}
          loading=${h}
          error=${p}
          activeId=${w}
          showCamera=${!u}
          onPick=${(x)=>{T(x.id),C(x)}}
        />
      </div>
      <div class=${"rec-right"+(b?" has-player":"")}>
        ${b?on`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Me(b.startedAt)}–${Me(b.endedAt)}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{C(null),T(null)}}
                >
                  Tutup pemutaran
                </button>
              </div>
              <${Dt}
                key=${b.id}
                src=${Mt(b.id,!1)}
                variant="page"
                toast=${l}
              />`:on`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var At=V.bind(q),Ra={status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!1};function Ba({scan:e,onScan:t,onClose:n,onAdd:r}){let{status:o,statusError:a,devices:s,scanning:l}=e;return At`<${Te} onClose=${n} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${n}>×</button>
    </div>
    <p class=${"scan-status"+(a?" error":"")} role="status" aria-live="polite">${o}</p>
    <ul class="device-list">
      ${s.map((u)=>{let v=[u.onvif||u.ports&&u.ports.indexOf(8899)>=0?"ONVIF":"RTSP",u.ports&&u.ports.length?`port ${u.ports.join(", ")}`:""].filter(Boolean).join(", ");return At`<li class="device" key=${u.ip}>
          <div class="device-info">
            <span class="device-ip">${u.ip}</span>
            <span class="device-meta">${v}</span>
          </div>
          ${u.existing?At`<span class="badge">Sudah ditambahkan (${u.existing})</span>`:At`<button
                type="button"
                class="btn"
                onClick=${()=>r({ip:u.ip,xaddr:u.onvif?u.xaddr:""})}
              >
                Tambah
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${l} onClick=${t}>Pindai ulang</button>
      <button type="button" class="btn primary" onClick=${n}>Tutup</button>
    </div>
  <//>`}var Ne=V.bind(q);function Da({initialPath:e,onClose:t,onChoose:n}){let[r,o]=f(""),[a,s]=f(null),[l,u]=f([]),[v,c]=f([]),[k,d]=f(""),[i,h]=f(""),[_,p]=f(""),[S,w]=f(!1),[T,b]=f(!0),C=async(m)=>{p(""),w(!1),b(!0);try{let x=await xa(m||"");o(x.path),s(x.parent),d(x.path),c(x.shortcuts||[]),u(x.dirs||[]),h("")}catch(x){u([]),p(x.message||"Gagal membuka folder."),w(!0)}finally{b(!1)}};O(()=>{C(e||"")},[]);let j=async()=>{let m=i.trim();if(!m){p("Nama folder belum diisi."),w(!0);return}try{let x=await Sa(r,m);await C(x.path)}catch(x){p(x.message||"Gagal membuat folder."),w(!0)}},P=(m,x,R)=>Ne`<li key=${m}>
      <button type="button" onClick=${x}>
        <span>${m}</span>
        ${R&&Ne`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Ne`<${Te} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(m)=>{m.preventDefault(),C(k.trim())}}
    >
      <input
        value=${k}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(m)=>d(m.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((m)=>Ne`<button key=${m.path} type="button" class="btn" onClick=${()=>C(m.path)}>${m.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${T?Ne`<li class="dir-empty">Memuat daftar folder…</li>`:Ne`
            ${a?P("..",()=>C(a)):null}
            ${l.map((m)=>P(m.name,()=>C(m.path),!m.writable))}
            ${!a&&!l.length?Ne`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${i}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(m)=>h(m.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${j}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(S?" error":"")} role="status" aria-live="polite">${_}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>Batal</button>
      <button
        type="button"
        class="btn primary"
        onClick=${()=>{if(r)n(r);t()}}
      >
        Pilih folder ini
      </button>
    </div>
  <//>`}var It=V.bind(q);function Aa({streams:e,onSaved:t}){let{toast:n}=ve(me),[r,o]=f(""),[a,s]=f("7"),[l,u]=f("30"),[v,c]=f("1"),[k,d]=f(new Set(e)),[i,h]=f(!0),[_,p]=f(!0),[S,w]=f(""),[T,b]=f(!1),[C,j]=f(!1),[P,m]=f(!1),x=e.join("|");O(()=>{let M=!0;return tn().then((D)=>{if(!M)return;o(D.dir||""),s(String(D.maxDays||7)),u(String(D.maxGB||30)),c(String(D.segmentMinutes||1)),h(D.cameras===null),d(new Set(D.cameras===null?e:D.cameras||[]))}).catch((D)=>{if(!M)return;w(D.message||"Gagal memuat setelan rekaman."),b(!0)}).finally(()=>{if(M)p(!1)}),()=>{M=!1}},[]),O(()=>{if(!i)return;d(new Set(x?x.split("|"):[]))},[x,i]);let R=(M,D)=>{h(!1),d((W)=>{let X=new Set(W);if(D)X.add(M);else X.delete(M);return X})},I=async()=>{w(""),b(!1);let M=e.every((D)=>k.has(D))?null:Array.from(k);j(!0);try{await nn({dir:r.trim(),maxDays:Number(a),maxGB:Number(l),segmentMinutes:Number(v),cameras:M}),n("Setelan rekaman disimpan"),t()}catch(D){w(D.message||"Gagal menyimpan setelan rekaman."),b(!0)}finally{j(!1)}};return It`<section id="recSettingsPage" class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Setelan rekaman</h2>
        <span class="page-sub">Folder, retensi, durasi segmen, dan kamera yang direkam</span>
      </div>
    </div>
    <div class="settings-panel">
      <p class="hint settings-hint">Berlaku untuk semua kamera.</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">Folder rekaman</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label="Folder rekaman" value=${r} />
            <button type="button" class="btn" disabled=${_||C} onClick=${()=>m(!0)}>
              Ganti folder
            </button>
          </div>
        </div>
        <label>
          Hapus rekaman setelah (hari)
          <input
            name="recDays"
            type="number"
            min="1"
            max="365"
            inputmode="numeric"
            value=${a}
            onInput=${(M)=>s(M.currentTarget.value)}
          />
        </label>
        <label>
          Batas total ukuran rekaman (GB)
          <input
            name="recGB"
            type="number"
            min="1"
            max="10000"
            inputmode="numeric"
            value=${l}
            onInput=${(M)=>u(M.currentTarget.value)}
          />
        </label>
        <label>
          Durasi tiap video rekaman (menit)
          <input
            name="recSeg"
            type="number"
            min="1"
            max="15"
            inputmode="numeric"
            value=${v}
            onInput=${(M)=>c(M.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">Kamera yang direkam</span>
        <div class="rec-cams">
          ${e.map((M)=>It`<label key=${M}>
              <input
                type="checkbox"
                value=${M}
                checked=${k.has(M)}
                onChange=${(D)=>R(M,D.currentTarget.checked)}
              />
              ${M}
            </label>`)}
          ${!e.length&&It`<span class="rec-empty">Belum ada kamera.</span>`}
        </div>
        <p class="hint rec-hint">
          Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(T?" error":"")} role="status" aria-live="polite">${S}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${_||C} onClick=${I}>
          ${C?"Menyimpan…":"Simpan pengaturan"}
        </button>
      </div>
    </div>
    ${P&&It`<${Da}
      initialPath=${r}
      onClose=${()=>m(!1)}
      onChoose=${(M)=>o(M)}
    />`}
  </section>`}var mr=V.bind(q);function Ia({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=ve(me),[o,a]=f(""),[s,l]=f(""),[u,v]=f(""),[c,k]=f(""),[d,i]=f(!0),[h,_]=f(!1),[p,S]=f(!1);return mr`<${Te} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(T)=>{if(T.preventDefault(),k(""),e&&!p&&!o){k("Kata sandi saat ini belum diisi."),i(!1);return}if(s.length<6){k("Kata sandi minimal 6 karakter."),i(!1);return}if(s!==u){k("Kata sandi baru tidak sama."),i(!1);return}_(!0);try{await ia(p?"":o,s,p),t(),r("Kata sandi diperbarui"),n()}catch(b){k(b.message||"Gagal menyimpan."),i(!1)}finally{_(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||p}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${o}
            onInput=${(T)=>a(T.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{S(!p),k("")}}>
            ${p?"Pakai kata sandi lama":"Lupa kata sandi lama?"}
          </button>
          <span class="pass-reset-note" hidden=${!p}>Mode reset — kata sandi lama tidak perlu diisi.</span>
        </div>
        <label class="wide">
          Kata sandi baru
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${s}
            onInput=${(T)=>l(T.currentTarget.value)}
          />
        </label>
        <label class="wide">
          Ulangi kata sandi baru
          <input
            name="confirm"
            type="password"
            autocomplete="new-password"
            required
            value=${u}
            onInput=${(T)=>v(T.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">Dipakai saat membuka Sawang dari tunnel.</p>
      <p id="passMsg" class=${"result "+(d?"ok":"error")} role="status" hidden=${!c}>${c}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${h}>
          ${h?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var Le=V.bind(q),gr=[{label:"Kertas",value:""},{label:"Hangat",value:"#F5F0E6"},{label:"Sejuk",value:"#EDF3F8"},{label:"Mawar",value:"#F7EEF1"},{label:"Gelap",value:"#1F2933"}],ln=/^#[0-9A-Fa-f]{6}$/;function Oa({branding:e,contentOnly:t}){let n=Se(e);return Le`<div
    class=${"brand-bg"+(n.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${Jn(n)}
    aria-hidden="true"
  ></div>`}function ja({branding:e,onSaved:t}){let{toast:n,askConfirm:r}=ve(me),o=Se(e),[a,s]=f(o.name),[l,u]=f(o.label),[v,c]=f(o.backgroundColor),[k,d]=f({}),[i,h]=f(""),[_,p]=f(!1),[S,w]=f(!1),[T,b]=f(null),[C,j]=f(""),[P,m]=f(""),[x,R]=f(!1),I=H(null),M=H("");O(()=>{if(s(o.name),u(o.label),c(o.backgroundColor),d({}),h(""),p(!1),b(null),j(""),m(""),R(!1),M.current)URL.revokeObjectURL(M.current),M.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),O(()=>()=>{if(M.current)URL.revokeObjectURL(M.current)},[]);let D=o.hasImage&&!x,W=P||(D?Jt(o):""),X=ln.test(v.trim())?v.trim().toUpperCase():xt,ue=`--brand-preview-color:${X};${W?`--brand-preview-image:url("${W}")`:""}`,Q=(F)=>d((z)=>z[F]?Object.assign({},z,{[F]:""}):z),se=()=>{let F={},z=a.trim(),de=l.trim(),_e=v.trim().toUpperCase();if(!z)F.name="Nama aplikasi wajib diisi.";else if(Array.from(z).length>qt)F.name="Nama aplikasi maksimal 24 karakter.";if(Array.from(de).length>Wt)F.label="Label lokasi maksimal 40 karakter.";if(_e&&!ln.test(_e))F.color="Warna latar harus format #RRGGBB.";return F},oe=()=>{if(M.current)URL.revokeObjectURL(M.current),M.current=""},be=async(F)=>{let z=F.currentTarget,de=z.files&&z.files[0];if(z.value="",!de)return;Q("image");try{let _e=await Yn(de,ln.test(v.trim())?v.trim():xt);oe();let ge=URL.createObjectURL(_e);M.current=ge,b(_e),j(de.name),m(ge),R(!1)}catch(_e){d((ge)=>Object.assign({},ge,{image:_e.message||"Gambar gagal diproses."}))}},Y=()=>{if(oe(),b(null),j(""),m(""),o.hasImage)R(!0);Q("image")},ke=async()=>{let F=se();if(d(F),Object.keys(F).some((z)=>F[z]))return;w(!0),h(""),p(!1);try{if(T)await ka(T,T.type||"image/jpeg");else if(x&&o.hasImage)await ba();let z=await ha({name:a.trim(),label:l.trim(),backgroundColor:v.trim().toUpperCase()});oe(),b(null),j(""),m(""),R(!1),t(z),n("Tampilan disimpan")}catch(z){h(z.message||"Gagal menyimpan tampilan."),p(!0)}finally{w(!1)}},K=async()=>{if(!await r({title:"Kembalikan tampilan ke default?",body:"Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.",ok:"Kembalikan"}))return;w(!0),h(""),p(!1);try{let z=await va();oe(),b(null),j(""),m(""),R(!1),t(z),n("Tampilan dikembalikan ke default")}catch(z){h(z.message||"Gagal mengembalikan tampilan."),p(!0)}finally{w(!1)}},ae=a.trim()||"Sawang",re=l.trim();return Le`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Tampilan</h2>
        <span class="page-sub">Nama, label lokasi, dan latar aplikasi</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${S} onClick=${K}>Kembalikan default</button>
    </div>
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">Nama aplikasi*</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${qt}
            autocomplete="off"
            class=${k.name?"invalid":""}
            value=${a}
            onInput=${(F)=>{s(F.currentTarget.value),Q("name")}}
          />
          ${k.name&&Le`<span class="field-error" role="alert">${k.name}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">Label lokasi</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${Wt}
            autocomplete="off"
            placeholder="Contoh: Restoran A"
            class=${k.label?"invalid":""}
            value=${l}
            onInput=${(F)=>{u(F.currentTarget.value),Q("label")}}
          />
          ${k.label&&Le`<span class="field-error" role="alert">${k.label}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">Warna latar</label>
          <div class="brand-swatches" role="group" aria-label="Pilihan warna latar">
            ${gr.map((F)=>Le`<button
                key=${F.value||"default"}
                type="button"
                class=${"brand-swatch"+(v.trim().toUpperCase()===F.value?" active":"")}
                style=${`background:${F.value||xt};color:${F.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(v.trim().toUpperCase()===F.value)}
                title=${F.label}
                onClick=${()=>{c(F.value),Q("color")}}
              ><span>${F.label}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${k.color?"invalid":""}
            value=${v}
            onInput=${(F)=>{c(F.currentTarget.value),Q("color")}}
          />
          ${k.color&&Le`<span class="field-error" role="alert">${k.color}</span>`}
          <span class="field-hint">Dipakai jika gambar latar kosong.</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">Gambar latar</span>
          <input
            ref=${I}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Pilih gambar latar"
            onChange=${be}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${S} onClick=${()=>I.current&&I.current.click()}>
              ${W?"Ganti gambar":"Pilih gambar"}
            </button>
            ${W&&Le`<button type="button" class="btn del" disabled=${S} onClick=${Y}>Hapus gambar</button>`}
            <span class="brand-image-state">
              ${C||(D?"Gambar aktif":"Belum ada gambar")}
            </span>
          </div>
          ${k.image&&Le`<span class="field-error" role="alert">${k.image}</span>`}
          <span class="field-hint">JPG, PNG, atau WebP · maks. 2 MB</span>
        </div>
        <p class=${"brand-msg"+(_?" error":"")} role="status" aria-live="polite">${i}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${S} onClick=${ke}>
            ${S?"Menyimpan…":"Simpan perubahan"}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>Pratinjau</h3>
        <div class=${"brand-preview"+(W?" has-image":"")} style=${ue}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${G} name="brand" />
                <span class="brand-text">
                  <strong>${ae}</strong>
                  ${re&&Le`<small>${re}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title="Warna latar">
                <span class="brand-preview-color-dot" style=${`background:${X}`}></span>
                <span>${X}</span>
              </span>
            </div>
            <div class="brand-preview-tile">
              <span class="brand-preview-live">● Live</span>
            </div>
          </div>
        </div>
        <p class="brand-preview-note">Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.</p>
      </div>
    </div>
  </section>`}var Ve=V.bind(q),fr=(e)=>new Date(e*1000).toLocaleString("id-ID",{dateStyle:"long",timeStyle:"short"}),Ha=(e)=>{if(e>=1e6)return(e/1e6).toFixed(1)+" MB";if(e>=1000)return Math.round(e/1000)+" KB";return e+" B"};function Na(){let{askConfirm:e}=ve(me),[t,n]=f(null),[r,o]=f(!1),[a,s]=f(""),[l,u]=f("");O(()=>{rt().then(n).catch(()=>{})},[]),O(()=>{if(!l)return;let _=window.setInterval(async()=>{try{let{version:p}=await(await fetch("/api/version",{cache:"no-store"})).json();if(p!==l)return location.reload();let S=await rt();if(n(S),S.state==="error")s(S.error||"Pembaruan gagal. Coba lagi."),u("")}catch{}},1500);return()=>window.clearInterval(_)},[l]);let v=async()=>{o(!0),s("");try{n(await $a())}catch(_){s(_.message||"Tidak dapat memeriksa pembaruan.")}finally{o(!1)}},c=async()=>{if(!t)return;if(!await e({title:`Perbarui ke ${t.latest}?`,body:"Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.",ok:"Perbarui"}))return;s("");try{n(await wa()),u(t.current)}catch(p){s(p.message||"Pembaruan gagal. Coba lagi.")}};if(!t)return null;if(!t.supported)return Ve`<section class="camera-page settings-page">
      <div class="page-head">
        <div class="page-title">
          <h2>Pembaruan</h2>
        </div>
      </div>
      <div class="settings-panel">
        <p class="hint settings-hint">Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.</p>
      </div>
    </section>`;let k=!!l,d=k&&t.state==="downloading",i=d&&t.total&&t.total>0?Math.round((t.progress||0)/t.total*100):0,h=!k?"":d?t.total&&t.total>0?`Mengunduh ${t.latest}… ${Ha(t.progress||0)} / ${Ha(t.total)} (${i}%)`:`Mengunduh ${t.latest}…`:t.state==="verifying"?"Memeriksa unduhan…":"Memulai ulang…";return Ve`<section class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Pembaruan</h2>
      </div>
    </div>
    <div class="settings-panel">
      <div class="upd-row">
        <div class="upd-info">
          <span class="upd-title">
            ${t.updateAvailable?`Sawang ${t.latest} tersedia`:`Sawang ${t.current}`}
          </span>
          <span class="upd-state">
            ${t.updateAvailable?`Versi terpasang: ${t.current}`:t.checkedAt?"Anda menggunakan versi terbaru.":"Pembaruan belum pernah diperiksa."}
          </span>
          ${t.checkedAt?Ve`<span class="upd-checked">Terakhir diperiksa ${fr(t.checkedAt)}</span>`:null}
        </div>
        <div class="upd-actions">
          <button type="button" class="btn" disabled=${r||k} onClick=${v}>
            ${r?"Memeriksa…":"Periksa pembaruan"}
          </button>
          ${t.updateAvailable&&Ve`<button type="button" class="btn primary" disabled=${r||k} onClick=${c}>
            Perbarui ke ${t.latest}
          </button>`}
        </div>
      </div>
      ${h&&Ve`<div class="upd-progress-wrap">
        <p class="upd-progress" role="status">${h}</p>
        ${d&&t.total&&t.total>0&&Ve`<progress class="upd-progress-bar" value=${t.progress||0} max=${t.total}></progress>`}
      </div>`}
      <p class=${"settings-msg"+(a?" error":"")} role="status" aria-live="polite">${a}</p>
    </div>
  </section>`}var ye=V.bind(q);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function za(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,n,r]=e.split("-").map(Number),o=new Date(t,n-1,r);return o.getFullYear()===t&&o.getMonth()===n-1&&o.getDate()===r?e:void 0}function Ua(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),o=za(r.get("date")),a=n.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(a)return{type:"cam",name:a[1],date:o};if(n==="/rekaman"){let s=r.get("camera");return{type:"rec",camera:s&&/^[a-z0-9_-]{1,32}$/.test(s)?s:void 0,date:o}}if(n==="/pengaturan-rekaman")return{type:"rec-settings"};if(n==="/tampilan")return{type:"branding"};if(n==="/pembaruan")return{type:"update"};return{type:"live"}}function hr(){let[e,t]=f(null),[n,r]=f(!1),[o,a]=f("login"),[s,l]=f(!1),[u,v]=f([]),[c,k]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[d,i]=f({}),[h,_]=f(""),[p,S]=f(Ua()),[w,T]=f(!1),[b,C]=f(null),[j,P]=f(Ra),m=H(0),[x,R]=f(null),[I,M]=f(""),[D,W]=f(!1),[X,ue]=f(0),[Q,se]=f(!1),[oe,be]=f(!1),[Y,ke]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[K,ae]=f(()=>Se(wt)),re=H(0),F=H(new Map),z=H(p);z.current=p;let de=H(u);de.current=u;let _e=H(b);_e.current=b;let ge=H(0),ce=H(null),Ee=H(!1),Re=et((y)=>{M(y),window.clearTimeout(ge.current),ge.current=window.setTimeout(()=>M(""),3000)},[]),Ue=et((y)=>new Promise((B)=>{ce.current=B,R(y)}),[]),qe=(y)=>{R(null);let B=ce.current;if(ce.current=null,B)B(y)},Fe=(y)=>{let B=F.current,le=[],pe=new Set;for(let ie of Object.keys(y)){pe.add(ie);let we=B.get(ie);if(we===void 0)we=++re.current,B.set(ie,we);le.push({id:we,name:ie})}for(let ie of Array.from(B.keys()))if(!pe.has(ie))B.delete(ie);v(le)},ne=et(async()=>{try{let y=await ya();i(y||{})}catch(y){}},[]),A=et(async()=>{_("");try{let y=await la(),B=await ca().catch(()=>null);Fe(y||{}),k({ptz:new Set(Array.isArray(B&&B.ptz)?B.ptz:[]),diag:new Set(Array.isArray(B&&B.ptzDiag)?B.ptzDiag:[]),vendor:B&&B.vendor?B.vendor:{},serial:B&&B.serial?B.serial:{}}),T(!0),ne()}catch(y){_("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[ne]);O(()=>(Yt(()=>{r(!1),a("login")}),()=>Yt(null)),[]),O(()=>{if(!n)return;rt().then((y)=>{se(!!y.supported),be(!!y.supported&&!!y.updateAvailable)}).catch(()=>{})},[n]),O(()=>{let y=!0;return Qt().then((B)=>{if(!y)return;if(t(B),r(!!B.authed),a(B.setup?"setup":"login"),l(!0),B.authed)A()}).catch(()=>{if(!y)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{y=!1}},[]),O(()=>{let y=()=>S(Ua());return window.addEventListener("hashchange",y),()=>window.removeEventListener("hashchange",y)},[]),O(()=>{if(!w||p.type!=="cam")return;if(!u.some((y)=>y.name===p.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[p,u,w]),O(()=>{if(!n)return;ne();let y=window.setInterval(ne,3000);return()=>window.clearInterval(y)},[n,ne]),O(()=>{let y=()=>{if(document.hidden){if(z.current.type!=="rec"&&de.current.length)W(!0),Ee.current=!0;return}if(Ee.current){if(Ee.current=!1,W(!1),_e.current)return;A()}};return document.addEventListener("visibilitychange",y),()=>document.removeEventListener("visibilitychange",y)},[A]),O(()=>{document.documentElement.dataset.theme=Y;let y=document.querySelector('meta[name="theme-color"]');if(y)y.setAttribute("content",Y==="dark"?"#1A1F27":"#EFF1EE")},[Y]),O(()=>{let y=!0;return fa().then((B)=>{if(y)ae(Se(B))}).catch(()=>{}),()=>{y=!1}},[]),O(()=>{Xn(K)},[K]),O(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(ge.current)},[]);let g=async(y,B)=>{try{if(y==="setup")await sa(B);else await ra(B);let le=await Qt().catch(()=>null);if(le)t(le),a(le.setup?"setup":"login");return r(!0),await A(),null}catch(le){return le.message||"Gagal masuk."}},E=async()=>{await oa(),location.reload()},U=()=>{let y=Y==="dark"?"light":"dark";ke(y);try{localStorage.setItem("sawang-theme",y)}catch(B){}},L=(y)=>C({type:"add",prefill:y}),J=(y)=>C({type:"edit",name:y}),ee=async()=>{let y=++m.current;P({status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!0});try{let B=await ua();if(y!==m.current)return;let le=B.devices||[],pe=B.subnet||"jaringan lokal";P({devices:le,scanning:!1,statusError:!1,status:le.length?`${le.length} perangkat ditemukan di ${pe}.`:`Tidak ada kamera ditemukan di ${pe||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`})}catch(B){if(y!==m.current)return;P({devices:[],scanning:!1,statusError:!0,status:`Gagal memindai: ${B.message||"tidak ada keterangan"}`})}},fe=()=>{C({type:"scan"}),ee()},Be=()=>{if(b&&b.type==="add"&&b.fromScan){C({type:"scan"});return}C(null)},ze=(y,B)=>{let le=F.current.get(y);if(F.current.delete(y),le!==void 0)F.current.set(B,le);if(v((pe)=>pe.map((ie)=>ie.name===y?{id:ie.id,name:B}:ie)),k((pe)=>{let ie=new Set(pe.ptz),we=new Set(pe.diag),Je=Object.assign({},pe.vendor),Xe=Object.assign({},pe.serial);if(ie.delete(y))ie.add(B);if(we.delete(y))we.add(B);if(y in Je)Je[B]=Je[y],delete Je[y];if(y in Xe)Xe[B]=Xe[y],delete Xe[y];return{ptz:ie,diag:we,vendor:Je,serial:Xe}}),A(),z.current.type==="cam"&&z.current.name===y){let pe=location.hash.indexOf("?"),ie=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${B}${ie}`);let we=za(new URLSearchParams(ie.slice(1)).get("date"));S({type:"cam",name:B,date:we})}},Ga=async()=>{if(z.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await A(),ne()},cn=async(y)=>{try{if(await ga(y),Re(`Kamera ${y} dihapus`),F.current.delete(y),v((B)=>B.filter((le)=>le.name!==y)),k((B)=>{let le=new Set(B.ptz),pe=new Set(B.diag),ie=Object.assign({},B.vendor),we=Object.assign({},B.serial);return le.delete(y),pe.delete(y),delete ie[y],delete we[y],{ptz:le,diag:pe,vendor:ie,serial:we}}),z.current.type==="cam"&&z.current.name===y)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});ne()}catch(B){Re(`Gagal menghapus kamera: ${B.message||"tidak ada keterangan"}`)}},Ka=ft(()=>({toast:Re,askConfirm:Ue}),[Re,Ue]),un=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let dn=ye`<${Oa} branding=${K} contentOnly=${n} />`;if(!n)return ye`<${Ce}>
      ${dn}
      <${Qn} mode=${o} onAuth=${g} branding=${K} />
    <//>`;let We=p.type==="cam"?u.find((y)=>y.name===p.name):void 0,st=u.map((y)=>y.name),pn={};for(let y of st)pn[y]=!0;let Ae=null;if(p.type==="branding")Ae=ye`<${ja}
      branding=${K}
      onSaved=${(y)=>ae(Se(y))}
    />`;else if(p.type==="update")Ae=ye`<${Na} />`;else if(p.type==="rec-settings")Ae=ye`<${Aa}
      streams=${st}
      onSaved=${()=>{ne(),ue((y)=>y+1)}}
    />`;else if(p.type==="rec")Ae=ye`<${La}
      streams=${st}
      streamsReady=${w}
      initialCamera=${p.camera||""}
      initialDate=${p.date||""}
      recVersion=${X}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(p.type==="cam"){if(We)Ae=ye`<${Pa}
        key=${We.id}
        camera=${We}
        hasPtz=${c.ptz.has(We.name)}
        hasDiag=${c.diag.has(We.name)}
        paused=${D}
        streams=${st}
        initialDate=${p.date||""}
        recStatus=${d}
        refreshStatus=${ne}
        recVersion=${X}
        onBack=${()=>{location.hash=""}}
        onEdit=${J}
        onDelete=${cn}
      />`}else Ae=ye`<${Ce}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${u.length===0}>
        ${u.map((y)=>ye`<${Lt}
            key=${y.id}
            camera=${y}
            hasPtz=${c.ptz.has(y.name)}
            hasDiag=${c.diag.has(y.name)}
            recording=${!!(d.cameras&&d.cameras[y.name]&&d.cameras[y.name].state==="recording")}
            paused=${D}
            onOpen=${(B)=>{location.hash=`#/cam/${B}`}}
            onEdit=${J}
            onDelete=${cn}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!w||u.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${fe}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>L()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return ye`<${me.Provider} value=${Ka}>
    ${dn}
    <div class="app-shell">
      <${ea}
        empty=${w&&u.length===0}
        auth=${un}
        theme=${Y}
        routeType=${p.type}
        brandName=${K.name}
        brandLabel=${K.label}
        onToggleTheme=${U}
        onHome=${()=>{location.hash=""}}
        onScan=${fe}
        onAdd=${()=>L()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")S({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")S({type:"branding"});else location.hash="#/tampilan"}}
        onUpdate=${Q?()=>{if(location.hash==="#/pembaruan")S({type:"update"});else location.hash="#/pembaruan"}:void 0}
        updateBadge=${oe}
        onPassword=${()=>C({type:"password"})}
        onLogout=${E}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!h}>${h}</div>
        ${Ae}
      </div>
    ${b&&b.type==="scan"&&ye`<${Ba}
      scan=${j}
      onScan=${ee}
      onClose=${()=>C(null)}
      onAdd=${(y)=>C({type:"add",prefill:y,fromScan:!0})}
    />`}
    ${b&&(b.type==="add"||b.type==="edit")&&ye`<${Ma}
      key=${b.type==="edit"?`edit:${b.name}`:"add"}
      mode=${b.type==="edit"?"edit":"add"}
      editName=${b.type==="edit"?b.name:void 0}
      editMeta=${b.type==="edit"?{vendor:c.vendor[b.name]||"",serial:c.serial[b.name]||""}:void 0}
      prefill=${b.type==="add"?b.prefill:void 0}
      streams=${pn}
      onClose=${Be}
      onSaved=${async(y)=>{C(null),await Ga(y)}}
      onRenamed=${ze}
    />`}
    ${b&&b.type==="password"&&ye`<${Ia}
      hasPassword=${!!un.hasPassword}
      onClose=${()=>C(null)}
      onSaved=${()=>t((y)=>y?Object.assign({},y,{hasPassword:!0}):y)}
    />`}
    ${x&&ye`<${Wn}
      title=${x.title}
      body=${x.body}
      okText=${x.ok}
      onClose=${qe}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!I}>${I}</div>
    </div>
  <//>`}function vr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}vr();var Fa=document.getElementById("root");if(Fa)xn(ye`<${hr} />`,Fa);})();
