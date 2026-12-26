(()=>{var Z,gn,Ka,De,Ot,ut,fn,it,hn,Nt,jt,bn,Ye=Symbol.for("pv"),dt={},pt=[],Va=/^m(i|n|o|s|text|space)$/,vn=Array.isArray,Ut=pt.slice,Oe=Object.assign;function Ie(e){e&&e.parentNode&&e.remove()}function q(e,t,n){var r,o,a,s={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?o=t[a]:s[a]=t[a];return l>2&&(s.children=l>3?Ut.call(arguments,2):n),Ke(e,s,r,o,null)}function Ke(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ye,__v:o||++gn,__i:-1,__u:0};return!o&&Z.vnode&&Z.vnode(a),a}function Ce(e){return e.children}function lt(e,t){this.props=e,this.context=t,this.__g=0}function je(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&je(e.__,e.__i+1)}function Ht(e){(8&e.__g||(e.__g|=8,De.push(e),ut++))&&Ot==Z.debounceRendering||((Ot=Z.debounceRendering)||queueMicrotask)(kn)}function kn(){try{for(var e,t,n,r,o,a,s,l=1;De.length;)if(Z.__k&&Z.__k(),De.length>l&&De.sort(fn),e=De.shift(),l=De.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,a=[],s=[],(n=Oe({constructor:Ye},t)).__v=t.__v+1,Z.vnode&&Z.vnode(n),Ft(o,n,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,a,r||je(t),32&t.__u,s),n.__v=t.__v,n.__.__k[n.__i]=n,wn(a,n,s),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(ut=De.length)&&(Ot||queueMicrotask)(kn)}}function yn(e,t,n,r,o,a,s,l,c,b,u){var y,d,i,h,w,p,E,_=r.__k||pt;for(vn(t)||(t=[t]),c=qa(n,t,_,c,p=t.length),y=0;y<p;y++)(i=n.__k[y])!=null&&(d=~i.__i&&_[i.__i]||dt,i.__i=y,E=Ft(e,i,d,o,a,s,l,c,b,u),h=i.__e,(d.ref!=i.ref||8&d.__u)&&(d.ref&&zt(d.ref,null,i,d),i.ref&&u.push(i.ref,i.__c||h,i)),w=w||h,!(4&i.__u)||i.__v&&c&&c==d.__e&&typeof i.type=="function"?typeof i.type=="function"&&E!==void 0?c=E:h&&(c=h.nextSibling):c=_n(i,c,e,!d.__v),d.__&&(d.__=d.__e=null),i.__u&=-21);return n.__e=w,c}function qa(e,t,n,r,o){var a,s,l,c,b,u,y,d,i,h=n.length,w=h,p=0,E=0,_=e.__k=Array(o);for(a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[a]=Ke(null,s):vn(s)?s=_[a]=Ke(Ce,{children:s}):s.constructor===Ye&&s.__b?s=_[a]=Ke(s.type,s.props,s.key,s.ref,s.__v):_[a]=s,c=a+p,s.__=e,s.__b=e.__b+1,l=null,~(b=s.__i=Wa(s,n,c,w))&&(w--,(l=n[b])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,b==c-1?p--:b==c+1?p++:b!=c&&(b>c?p--:p++,E=1)):(~b||(o>h?p--:o<h&&p++),typeof s.type!="function"&&(s.__u|=4))):_[a]=null;if(E){for(u=[],y=[],a=0;a<o;a++)if((s=_[a])&&16&s.__u){for(p=0,d=u.length;p<d;)u[i=p+d>>1]<s.__i?p=i+1:d=i;u[p]=s.__i,y[a]=p+1}for(p=u.length;a--;)y[a]&&(y[a]==p?p--:_[a].__u|=4)}if(w)for(a=0;a<h;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=je(l)),Gt(l,l));return r}function _n(e,t,n,r){var o,a,s,l,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(a=0;a<o.length;a++)(s=o[a])&&(s.__=e,t=_n(s,t,n,!1));return t}for(t&&!t.parentNode&&(t=je(e))&&!t.parentNode&&(t=null),l=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(l!=c&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Wa(e,t,n,r){var o,{key:a,type:s}=e,l=t[n],c=l&&!(2&l.__u);if(l===null&&a==null||c&&a==l.key&&s==l.type)return n;if(r>(c?1:0)){for(o=n-1;o>=0;o--)if((l=t[o])&&!(2&l.__u)&&a==l.key&&s==l.type)return o;for(o=n+1;o<t.length;o++)if((l=t[o])&&!(2&l.__u)&&a==l.key&&s==l.type)return o}return-1}function mn(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function ot(e,t,n,r,o){var a,s;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||mn(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||mn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(s=jt[t]||(jt[t]=Ja(t)),(e.__a||(e.__a={}))[t]=Nt,a=t!=(t=t.replace(hn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,s,a):e.removeEventListener(t,s,a));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Ja(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[it]==null)t[it]=Nt++;else if(t[it]<this.__a[e])return;return n(Z.event?Z.event(t):t)}}}function Ft(e,t,n,r,o,a,s,l,c,b){var u,y,d,i,h,w,p,E,_,T,v,C,H,P,m,x,L,I,M=t.type;if(t.constructor!==Ye)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,y=a=[],u.nodeType==8?l=ct(u,a):a.push(u),l=a[0]||l),(u=Z.__b)&&u(t);e:if(typeof M=="function"){d=s.length;try{if(E=t.props,_=(u=M.prototype)&&u.render,T=(u=M.contextType)&&r[u.__c],v=u?T?T.props.value:u.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(_?t.__c=i=new M(E,v):(t.__c=i=new lt(E,v),i.constructor=M,i.render=Ya),T&&T.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),_&&(i.__s||(i.__s=i.state),M.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=Oe({},i.__s)),Oe(i.__s,M.getDerivedStateFromProps(E,i.__s)))),h=i.props,w=i.state,i.__v=t,n.__c){if(E!==h&&_&&!M.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(E,v),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(E,i.__s,v)===!1){t.__v!=n.__v&&(i.props=E,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(D){D&&(D.__=t)}),pt.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&s.push(i),l=je(n);break e}i.componentWillUpdate&&i.componentWillUpdate(E,i.__s,v),_&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,w,p)})}else _&&!M.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),_&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=v,i.props=E,i.__P=e,i.__g&=-5,C=Z.__r,H=_?1:25;do i.__g&=-9,C&&C(t),u=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--H);_&&(pt.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=Oe({},r,i.getChildContext())),_&&n.__c&&i.getSnapshotBeforeUpdate&&(p=i.getSnapshotBeforeUpdate(h,w)),P=u&&u.type===Ce&&u.key==null?u.props.children:u,E.__P&&(u=l,o=(e=E.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(D){D&&Gt(D,D)}),n.__k=null),l=n.__k&&je(n,0)),l=yn(e,P,t,n,r,o,a,s,l,c,b),E.__P&&(t.__e=null,l=u),t.__u&=-161,y&&y.some(Ie),i.__h.length&&s.push(i),1&i.__g&&(i.__g&=-4)}catch(D){if(s.length=d,t.__v=null,c||a)if(D&&D.then){if(t.__u|=128|c,a){for(~(L=a.indexOf(l||void 0))||(L=a.length);(I=a[L-1])&&I.nodeType==8;)L--;for(;L<a.length;L++)if(I=a[L])if(a[L]=null,m){if(I==x)break}else{if(I.nodeType!=8)break;I.data.startsWith("$s")&&(x=ct(m=I))}}if(!m){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;m=l}(u=ct(m=t.__c.__z||(t.__c.__z=m)))?(t.__e=m,l=u):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Ie);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(W){W&&(W.__=t)}),D&&D.then||$n(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),Z.__e(D,t,n)}}else l=t.__e=Xa(n.__e,t,n,r,o,a,s,c,b,e);return(u=Z.diffed)&&u(t),l}function ct(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function $n(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some($n))}function wn(e,t,n){for(var r=0;r<n.length;)zt(n[r++],n[r++],n[r++]);Z.__c&&Z.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){Z.__e(a,o.__v)}})}function Xa(e,t,n,r,o,a,s,l,c,b){var u,y,d,i,h,w,p,E,_=n.props||dt,{props:T,type:v}=t;if(v=="svg"?o="http://www.w3.org/2000/svg":v=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a){for(u=0;u<a.length;u++)if((h=a[u])&&(v?h.localName==v:h.nodeType==3)){e=h,a[u]=null;break}}if(!e){if(E=b.ownerDocument||document,!v)return E.createTextNode(T);e=E.createElementNS(o,v,T.is?T:b),l&&(Z.__m&&Z.__m(t,a),l=!1),a=null}if(v){if(b=v=="template"&&e.content||e,a=v=="textarea"&&T.defaultValue!=null?null:a&&Ut.call(b.childNodes),!l&&a)for(_={},u=0;u<e.attributes.length;u++)_[(h=e.attributes[u]).name]=h.value;for(u in _)h=_[u],u=="dangerouslySetInnerHTML"?d=h:u=="children"||(u in T)||u=="value"&&("defaultValue"in T)||u=="checked"&&("defaultChecked"in T)||ot(e,u,null,h,o);for(u in T)h=T[u],u=="children"?i=h:u=="dangerouslySetInnerHTML"?y=h:u=="value"?w=h:u=="checked"?p=h:l&&typeof h!="function"||_[u]===h||ot(e,u,h,_[u],o);y?(l||d&&(y.__html==d.__html||y.__html==e.innerHTML)||(e.innerHTML=y.__html),t.__k=[]):(d&&(e.textContent=""),(v=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&Va.test(v))&&(o="http://www.w3.org/1999/xhtml"),yn(b,i,t,n,r,o,a,s,a?a[0]:n.__k&&je(n,0),l,c),a&&a.some(Ie)),l&&v!="textarea"||(u="value",v=="progress"&&w==null?e.removeAttribute(u):w==null||w===e[u]&&(v!="progress"||w)||ot(e,u,w,_[u],o),u="checked",p!=null&&p!=e[u]&&ot(e,u,p,_[u],o))}else _===T||l&&e.data==T||(e.data=T);return e}function zt(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){Z.__e(o,n)}}function Gt(e,t,n){var r,o,a,s;if(Z.unmount&&Z.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||zt(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Z.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&Gt(r[s],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(o=ct(r,a=[]))&&(r==e.__e&&a.some(Ie),Ie(o),Ie(r)),Ie(e.__e)),e.__e=e.__c=e.__=null}function Ya(e,t,n){return this.constructor(e,n)}function xn(e,t){var n,r,o,a;Z.__&&Z.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ke(Ce,{children:[e]}),o=[],a=[],Ft(t,t.__k,r||dt,dt,t.namespaceURI,r?null:t.firstChild?Ut.call(t.childNodes):null,o,r?r.__e:t.firstChild,n,a),wn(o,t.__k,a),t.__k.props.children=null}function Sn(e){function t(n){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(s){s.__g|=4,Ht(s)})},this.sub=function(a){r.add(a);var s=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),s&&s.call(a)}}),n.children}return t.__c="__cC"+bn++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function Za(e){return e.children}function En(e,t){return Ke(Za,{__P:t,children:e})}Z={__e:function(e,t,n,r){for(var o,a,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(a=o.constructor)&&a.getDerivedStateFromError)&&o.setState(a.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){e=l}}throw ut=0,e}},gn=0,Ka=function(e){return e!=null&&e.constructor===Ye},lt.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Oe({},this.state)),typeof e=="function"&&(e=e(Oe({},n),this.props)),e&&(Oe(n,e),this.__v&&(t&&this.__k.push(t),Ht(this)))},lt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ht(this))},lt.prototype.render=Ce,De=[],ut=0,fn=function(e,t){return e.__v.__b-t.__v.__b},it=Symbol(),hn=/(PointerCapture)$|Capture$/i,Nt=0,jt={},bn=0;var Dn,$e,Cn,Kt=Object.is,Qe=0,An=[],mt=[],he=Z,{__r:Mn,diffed:Tn,__c:Pn,unmount:Rn}=he;function gt(e){var t=Dn++;he.__h&&he.__h($e,t,Qe||e),Qe=0;var n=$e.__H||($e.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function f(e){return Qe=1,Qa(jn,e)}function Qa(e,t,n){var r,o=gt(2);return o.t=e,o.__c||(o.__=[n?n(t):jn(void 0,t),function(a){var s=(o.__N||o.__)[0],l=o.t(s,a);Kt(s,l)||(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(r=$e.shouldComponentUpdate,function(a,s,l){var c=this.__H;if(!c)return!0;var b=!1,u=this.props!=a;if(c.__.some(function(d){d.__N&&(b=!0,Kt(d.__[0],d.__N[0])||(u=!0))}),r){var y=r.call(this,a,s,l);return b?y||u:y}return!b||u}))),o.__}function O(e,t){var n=gt(3);!he.__s&&On(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,$e.__H.__h.push(n))}function j(e){return Qe=5,ft(function(){return{current:e}},[])}function ft(e,t){var n=gt(7);return On(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function et(e,t){return Qe=8,ft(function(){return e},t)}function be(e){var t=$e.context[e.__c],n=gt(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub($e)),t.props.value):e.__}function In(e){for(var t,n=[],r=function(){try{Ze(t)}catch(o){e?he.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},n.push(t))}};t=mt.shift();)r();mt=n}function er(){var e;do for(In(1);e=An.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ze),t.__h.some(Vt),t.__h=[]}catch(n){t.__h=[],he.__e(n,e.__v)}}while(mt.length)}he.__k=In,he.__r=function(e){Mn&&Mn(e);var t=e.__c,n=t.__H;n&&($e==t?t.__h=[]:(n.__h.some(Ze),n.__h.some(Vt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),$e=t,Dn=0},he.diffed=function(e){Tn&&Tn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Bn(An.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),$e=null},he.__c=function(e,t){t.some(function(n){try{n.__h.some(Ze),n.__h=n.__h.filter(function(r){return!r.__||Vt(r)})}catch(r){n.__h=[function(){throw r}]}}),Pn&&Pn(e,t)},he.unmount=function(e){Rn&&Rn(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}o.__P=n,Bn(mt.push(o))}else Ze(o)}catch(a){t=a}}),r.__H=void 0,t&&he.__e(t,r.__v))};var Ln=typeof requestAnimationFrame=="function";function tr(e){var t=function(){clearTimeout(n),Ln&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Ln&&requestAnimationFrame(t)}function Bn(e){e!=1&&Cn==he.requestAnimationFrame||((Cn=he.requestAnimationFrame)||tr)(er)}function Ze(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Vt(e){e.__c=e.__()}function On(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Kt(n,e[r])})}function jn(e,t){return typeof t=="function"?t(e):t}var Nn=function(e,t,n,r){var o;t[0]=0;for(var a=1;a<t.length;a++){var s=t[a++],l=t[a]?(t[0]|=s?1:2,n[t[a++]]):t[++a];s===3?r[0]=l:s===4?r[1]=Object.assign(r[1]||{},l):s===5?(r[1]=r[1]||{})[t[++a]]=l:s===6?r[1][t[++a]]+=l+"":s?(o=e.apply(l,Nn(e,l,n,["",null])),r.push(o),l[0]?t[0]|=2:(t[a-2]=0,t[a]=o)):r.push(l)}return r},Hn=new Map;function V(e){var t=Hn.get(this);return t||(t=new Map,Hn.set(this,t)),(t=Nn(this,t.get(e)||(t.set(e,t=function(n){for(var r,o,a=1,s="",l="",c=[0],b=function(d){a===1&&(d||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,d,s):a===3&&(d||s)?(c.push(3,d,s),a=2):a===2&&s==="..."&&d?c.push(4,d,0):a===2&&s&&!d?c.push(5,0,!0,s):a>=5&&((s||!d&&a===5)&&(c.push(a,0,s,o),a=6),d&&(c.push(a,d,0,o),a=6)),s=""},u=0;u<n.length;u++){u&&(a===1&&b(),b(u));for(var y=0;y<n[u].length;y++)r=n[u][y],a===1?r==="<"?(b(),c=[c],a=3):s+=r:a===4?s==="--"&&r===">"?(a=1,s=""):s=r+s[0]:l?r===l?l="":s+=r:r==='"'||r==="'"?l=r:r===">"?(b(),a=1):a&&(r==="="?(a=5,o=s,s=""):r==="/"&&(a<5||n[u][y+1]===">")?(b(),a===3&&(c=c[0]),a=c,(c=c[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(b(),a=2):s+=r),a===3&&s==="!--"&&(a=4,c=c[0])}return b(),c}(e)),t),arguments,[])).length>1?t:t[0]}var me=Sn({toast:()=>{},askConfirm:async()=>!1});var N=V.bind(q),ht="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function xe(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Me(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function Kn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Vn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function tt(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function bt(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{Vn(n.call(t))}catch(a){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(a){}}function vt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Vn(t.call(e))}catch(n){}}var Un={brand:N`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:N`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:N`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,update:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},Fn={soundOff:N`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function G({name:e}){if(Un[e])return Un[e];if(Fn[e])return Fn[e];return null}function kt(){return N`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var He=[],zn=!1,nr='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function qn(e){if(!e)return[];return Array.from(e.querySelectorAll(nr)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function ar(){if(zn)return;zn=!0,document.addEventListener("keydown",(e)=>{if(!He.length)return;let t=He[He.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=qn(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],o=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(a===o||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function Te({onClose:e,className:t,labelledBy:n,children:r}){let o=j(e);o.current=e;let a=j(null);return O(()=>{ar();let s=document.activeElement,l={onClose:()=>o.current&&o.current(),card:a.current};He.push(l),document.body.classList.add("modal-open");let c=a.current;if(c&&(!document.activeElement||!c.contains(document.activeElement))){let b=qn(c)[0];if(b)b.focus();else c.focus()}return()=>{let b=He.indexOf(l);if(b>=0)He.splice(b,1);if(!He.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),N`<div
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
  </div>`}function yt({value:e,options:t,onChange:n,invalid:r,ariaLabel:o}){let[a,s]=f(!1),l=j(null),c=j(null),b=j(null),u=t.find((d)=>d.value===e)||t[0]||{value:"",label:""};return O(()=>{if(!a)return;let d=l.current,i=(p)=>{if(d&&!d.contains(p.target))s(!1)},h=(p)=>{if(p.key==="Escape"){if(s(!1),p.stopPropagation(),b.current)b.current.focus()}};document.addEventListener(ht,i),document.addEventListener("keydown",h,!0);let w=c.current;if(w){let p=w.querySelector(".select-opt.active")||w.querySelector(".select-opt");if(p)p.focus()}return()=>{document.removeEventListener(ht,i),document.removeEventListener("keydown",h,!0)}},[a]),N`<div class="select-field" ref=${l} onKeyDown=${(d)=>{if(!a){if(d.key==="ArrowDown"||d.key==="ArrowUp")d.preventDefault(),s(!0);return}let i=c.current;if(!i)return;let h=Array.from(i.querySelectorAll(".select-opt"));if(!h.length)return;let w=h.indexOf(document.activeElement);if(d.key==="ArrowDown")d.preventDefault(),h[(w+1)%h.length].focus();else if(d.key==="ArrowUp")d.preventDefault(),h[(w-1+h.length)%h.length].focus();else if(d.key==="Home")d.preventDefault(),h[0].focus();else if(d.key==="End")d.preventDefault(),h[h.length-1].focus();else if(d.key==="Tab")s(!1)}}>
    <button
      ref=${b}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${o||u.label}
      onClick=${()=>s(!a)}
    >
      <span class="select-label">${u.label}</span>
      <span class="select-caret" aria-hidden="true"><${G} name="chevron" /></span>
    </button>
    ${a&&N`<ul class="select-menu" role="listbox" ref=${c}>
      ${t.map((d)=>N`<li key=${d.value}>
          <button
            type="button"
            class=${"select-opt"+(d.value===e?" active":"")}
            role="option"
            aria-selected=${String(d.value===e)}
            onClick=${()=>{if(n(d.value),s(!1),b.current)b.current.focus()}}
          >
            ${d.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var Gn=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],rr=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function _t({value:e,onChange:t,ariaLabel:n}){let[r,o]=f(!1),[a,s]=f(new Date),[l,c]=f({left:8,top:8}),b=j(null),u=j(null),y=j(null),d=(C)=>{let[H,P,m]=C.split("-");return`${m}/${P}/${H}`},i=()=>{if(r){o(!1);return}if(e){let[L,I]=e.split("-").map(Number);s(new Date(L,I-1,1))}else s(new Date);let C=y.current.getBoundingClientRect(),H=268,P=Math.min(Math.max(8,C.left),window.innerWidth-H-8),m=320,x=C.bottom+6+m>window.innerHeight-8?Math.max(8,C.top-m-6):C.bottom+6;c({left:P,top:x}),o(!0)},h=(C)=>{if(o(!1),t)t(C)};O(()=>{if(!r)return;let C=(P)=>{let m=b.current,x=u.current;if(m&&m.contains(P.target))return;if(x&&x.contains(P.target))return;o(!1)},H=(P)=>{if(P.key==="Escape")o(!1),P.stopPropagation()};return document.addEventListener(ht,C),document.addEventListener("keydown",H,!0),()=>{document.removeEventListener(ht,C),document.removeEventListener("keydown",H,!0)}},[r]);let w=a.getFullYear(),p=a.getMonth(),E=new Date(w,p,1).getDay(),_=new Date(w,p+1,0).getDate(),T=xe(),v=[];for(let C=0;C<E;C++)v.push(N`<span key=${"e"+C}></span>`);for(let C=1;C<=_;C++){let H=`${w}-${String(p+1).padStart(2,"0")}-${String(C).padStart(2,"0")}`;v.push(N`<button
      key=${H}
      type="button"
      class=${"date-day"+(H===T?" today":"")+(H===e?" selected":"")}
      aria-label=${`${C} ${Gn[p]} ${w}`}
      aria-current=${H===e?"date":null}
      onClick=${()=>h(H)}
    >
      ${String(C)}
    </button>`)}return N`<div class="date-field" ref=${b}>
    <button
      type="button"
      class="date-btn"
      ref=${y}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?d(e):"Pilih tanggal"}</span>
      <${G} name="calendar" />
    </button>
    ${r&&En(N`<div
        ref=${u}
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
            onClick=${()=>s(new Date(w,p-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${Gn[p]} ${w}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>s(new Date(w,p+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${rr.map((C)=>N`<span key=${C} class="date-dow">${C}</span>`)}
          ${v}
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
  <//>`}var wt={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},xt="#EFF1EE";var qt=24,Wt=40;function Se(e){let t=e||{};return{name:(t.name||wt.name).trim()||wt.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function sr(e){let t=Se(e);return t.label?`${t.name} · ${t.label}`:t.name}function Jt(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Jn(e){let t=Se(e),n=[`--brand-bg-color:${t.backgroundColor||"#EFF1EE"}`],r=Jt(t);if(r)n.push(`--brand-bg-image:url("${r}")`);return n.join(";")}function $t(e,t,n){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",n)}function Xn(e){let t=Se(e),n=sr(t);document.title=n,$t("name","apple-mobile-web-app-title",t.name),$t("property","og:site_name",t.name),$t("property","og:title",`${n} — Pantau kamera rumah`),$t("name","twitter:title",`${n} — Pantau kamera rumah`)}function or(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error("Gambar tidak bisa dibaca.")),r.src=e})}function ir(e,t){return new Promise((n)=>{if(typeof e.toBlob!=="function"){n(null);return}e.toBlob((r)=>n(r),"image/jpeg",t)})}async function Yn(e,t){let n=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(n)&&!((!n||n==="application/octet-stream")&&r))throw Error("Format gambar harus JPG, PNG, atau WebP.");if(!e.size)throw Error("Gambar kosong.");let o=URL.createObjectURL(e);try{let a=await or(o),s=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!s||!l)throw Error("Gambar tidak bisa dibaca.");let c=document.createElement("canvas"),b=c.getContext("2d");if(!b){if(e.size<=2097152)return e;throw Error("Gambar terlalu besar. Pilih gambar lain.")}let u=Math.min(1,1920/Math.max(s,l));c.width=Math.max(1,Math.round(s*u)),c.height=Math.max(1,Math.round(l*u));let y=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#EFF1EE";b.fillStyle=y,b.fillRect(0,0,c.width,c.height),b.drawImage(a,0,0,c.width,c.height);for(let d of[0.86,0.74,0.62]){let i=await ir(c,d);if(i&&i.size>0&&i.size<=2097152)return i}if(e.size<=2097152)return e;throw Error("Gambar terlalu besar setelah diperkecil. Pilih gambar lain.")}finally{URL.revokeObjectURL(o)}}var Zn=V.bind(q);function Qn({mode:e,onAuth:t,branding:n}){let r=Se(n),[o,a]=f(""),[s,l]=f(""),[c,b]=f(!1),[u,y]=f(""),[d,i]=f(!1),h=j(null);O(()=>{if(a(""),l(""),b(!1),y(""),h.current)h.current.focus()},[e]);let w=async(E)=>{if(E.preventDefault(),y(""),e==="setup"){if(o.length<6){y("Kata sandi minimal 6 karakter.");return}if(o!==s){y("Kata sandi tidak sama.");return}}else if(!o){y("Kata sandi belum diisi.");return}i(!0);try{let _=await t(e,o);if(_)y(_||"Gagal masuk.")}finally{i(!1)}},p=e==="setup";return Zn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${w}>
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
            type=${c?"text":"password"}
            autocomplete=${p?"new-password":"current-password"}
            required
            value=${o}
            onInput=${(E)=>a(E.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${c?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            aria-pressed=${String(c)}
            title=${c?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            onClick=${()=>b(!c)}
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
          onInput=${(E)=>l(E.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${d}>
        ${p?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${u}</p>
    </form>
  </div>`}var nt=V.bind(q);function ea({empty:e,auth:t,theme:n,routeType:r,brandName:o,brandLabel:a,onToggleTheme:s,onHome:l,onScan:c,onAdd:b,onRecordings:u,onRecordingSettings:y,onBranding:d,onUpdate:i,updateBadge:h,onPassword:w,onLogout:p}){let E=n==="dark",[_,T]=f(!1);O(()=>{if(document.body.classList.toggle("nav-open",_),!_)return;let I=(M)=>{if(M.key==="Escape")T(!1)};return document.addEventListener("keydown",I),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",I)}},[_]),O(()=>{if(typeof window>"u"||typeof document>"u")return;let I=!1,M=0,D=0,W=(Q)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let se=Q.touches[0];if(!se)return;if(!_&&se.clientX>24)return;I=!0,M=se.clientX,D=se.clientY},X=(Q)=>{if(!I)return;I=!1;let se=Q.changedTouches[0];if(!se)return;let oe=se.clientX-M,ve=se.clientY-D;if(Math.abs(ve)>50||Math.abs(oe)<Math.abs(ve)*1.5)return;if(!_&&oe>=60)T(!0);else if(_&&oe<=-60)T(!1)},ue=()=>{I=!1};return document.addEventListener("touchstart",W,{passive:!0}),document.addEventListener("touchend",X,{passive:!0}),document.addEventListener("touchcancel",ue,{passive:!0}),()=>{document.removeEventListener("touchstart",W),document.removeEventListener("touchend",X),document.removeEventListener("touchcancel",ue)}},[_]);let v=(I)=>()=>{T(!1),I()},C=r==="live"||r==="cam",H=r==="rec",P=r==="rec-settings",m=r==="branding",x=r==="update",L=a?`${o} · ${a}`:o;return nt`<${Ce}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(_)}
        onClick=${()=>T(!0)}
      >
        <${G} name="menu" />
      </button>
      <div class="brand" title=${L}>
        <${G} name="brand" />
        <span class="brand-text">
          <h1>${o}</h1>
          ${a&&nt`<span class="brand-label">${a}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!_} onClick=${()=>T(!1)}></div>
    <aside class=${"sidebar"+(_?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand" title=${L}>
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
          onClick=${v(l)}
        >
          <${G} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(H?" active":"")}
          aria-current=${H?"page":"false"}
          title="Rekaman"
          onClick=${v(u)}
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
          onClick=${v(c)}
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
          onClick=${v(b)}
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
          onClick=${v(d)}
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
          onClick=${v(y)}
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
          onClick=${v(i)}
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
          onClick=${v(w)}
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
          onClick=${v(p)}
        >
          <${G} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(E)}
          aria-label=${E?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${E?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${s}
        >
          <${G} name="sun" />
          <${G} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var lr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,cr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",at=new URLSearchParams(location.search).get("mode")||(lr||!cr?"hls":"mse");function ta(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function ur(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function na(e,t,n){let r=!1,o=!1,a=null,s=null,l=()=>{},c=setTimeout(()=>{if(!o)d("Tidak ada video.")},at==="hls"?15000:12000),b=(i,h,w)=>{if(n)n(i,h,w)};b("","Menghubungkan","Menghubungkan…");let u=()=>{if(o||r)return;o=!0,clearTimeout(c),b("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)u()},e.onloadedmetadata=()=>{if(e.videoWidth>0)u()};let y=()=>{if(r)return;r=!0,clearTimeout(c);try{if(s)s.close()}catch(i){}try{if(a)a.close()}catch(i){}l()},d=(i)=>{if(r)return;r=!0,clearTimeout(c),b("error","Gagal",ur(i||"Gagal memuat video."));try{if(s)s.close()}catch(h){}try{if(a)a.close()}catch(h){}l()};if(at==="mse"){let i=t();s=new WebSocket(ta(i)),s.binaryType="arraybuffer";let h="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,w=new h;e.src=URL.createObjectURL(w);let p=null,E=!1,_=0,T=[],v=()=>{if(!p||p.updating||!T.length||r)return;let P=T.shift();_-=P.byteLength;try{p.appendBuffer(P)}catch(m){if(m.name==="QuotaExceededError")if(T.unshift(P),_+=P.byteLength,e.buffered.length)try{p.remove(0,Math.max(0,e.currentTime-10))}catch(L){}else d("Video tersendat.");else d(m.message||"Gagal memutar video.")}},C=()=>{if(!p||p.updating||r)return;let P=e.buffered;if(!P.length)return;let m=e.currentTime-15;if(m>P.start(0)+5)try{p.remove(P.start(0),m)}catch(x){}},H=()=>{if(E||s.readyState!==1||w.readyState!=="open")return;E=!0;let P=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((m)=>h.isTypeSupported(`video/mp4; codecs="${m}"`));s.send(JSON.stringify({type:"mse",value:P.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},w.addEventListener("sourceopen",H,{once:!0}),s.onopen=H,s.onmessage=(P)=>{if(r)return;if(typeof P.data==="string"){let m;try{m=JSON.parse(P.data)}catch(x){return}if(m.type==="error")d(m.value||"Gagal memuat video.");else if(m.type==="mse")try{p=w.addSourceBuffer(m.value),p.mode="segments",p.addEventListener("updateend",()=>{if(r)return;let x=e.buffered;if(x.length){let L=x.end(x.length-1);if(Math.abs(e.currentTime-L)>1.5)e.currentTime=Math.max(0,L-0.2)}C(),v()}),e.play().catch(()=>{}),v()}catch(x){d(x.message||"Browser tidak mendukung pemutaran video ini.")}}else{let m=new Uint8Array(P.data);if(T.push(m),_+=m.byteLength,T.length>240||_>8388608)T.splice(0,Math.floor(T.length/2)),_=T.reduce((x,L)=>x+L.byteLength,0);v()}}}else if(at==="hls")e.onerror=()=>d("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();s=new WebSocket(ta(i)),s.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let h=typeof a.addTransceiver==="function";if(h){let w=new MediaStream,p=a.addTransceiver("video",{direction:"recvonly"});w.addTrack(p.receiver.track);let E=a.addTransceiver("audio",{direction:"recvonly"});w.addTrack(E.receiver.track),e.srcObject=w}else a.onaddstream=(w)=>{e.srcObject=w.stream};s.onopen=async()=>{try{a.onicecandidate=(p)=>{if(p.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:p.candidate.candidate}))};let w=h?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(w),s.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(w){d("Gagal menghubungkan.")}},s.onmessage=async(w)=>{try{let p=JSON.parse(w.data);if(p.type==="webrtc/candidate")await a.addIceCandidate({candidate:p.value,sdpMid:"0"});else if(p.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:p.value});else if(p.type==="error")d(p.value||"Gagal memuat video.")}catch(p){}}}if(s)s.onclose=()=>d("Koneksi terputus."),s.onerror=()=>d("Gagal menghubungkan.");return y}var dr=V.bind(q);function St({videoRef:e,streamKey:t,getName:n,paused:r,onState:o,retry:a,style:s,ariaLabel:l,muted:c}){let b=j(n);b.current=n;let u=j(o);u.current=o;let y=j(c!==!1);return y.current=c!==!1,O(()=>{let d=e.current;if(d)d.muted=c!==!1},[c]),O(()=>{let d=e.current;if(!d||r)return;d.muted=y.current;let i=na(d,()=>b.current(),(h,w,p)=>{if(u.current)u.current(h,w,p)});return()=>{i()}},[t,r,a]),dr`<video ref=${e} autoplay playsinline style=${s} aria-label=${l}></video>`}var Xt=null;function Yt(e){Xt=e}async function Zt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function aa(e,t){let n=await Zt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Xt)Xt()}return n}async function te(e,t){let n=await aa(e,t),r={};try{r=await n.json()}catch(o){}if(!n.ok){let o=n.status===502||n.status===503||n.status===504?"Server tidak bisa dihubungi lewat tunnel. Coba lagi.":`HTTP ${n.status}`,a=Error(r.error||o);throw a.status=n.status,a}return r}var Qt=()=>Zt("/api/auth/status").then((e)=>e.json()),ra=(e)=>te("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),sa=(e)=>te("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),oa=()=>Zt("/api/auth/logout",{method:"POST"}).catch(()=>{}),ia=(e,t,n=!1)=>te("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:n})}),la=()=>te("/api/streams"),ca=()=>te("/api/meta"),ua=()=>te("/api/scan"),da=(e)=>te("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),en=(e)=>aa("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),pa=(e)=>te("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ma=(e,t,n,r)=>te("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:n,serial:r})}),ga=(e)=>te("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var fa=()=>te("/api/branding",{cache:"no-store"}),ha=(e)=>te("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ba=()=>te("/api/branding",{method:"DELETE"}),va=()=>te("/api/branding/background",{method:"DELETE"}),ka=(e,t="image/jpeg")=>te("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),tn=()=>te("/api/recordings/settings"),nn=(e)=>te("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ya=()=>te("/api/recordings/status");function Et(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var Ct=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return te("/api/recordings?"+n.toString())},Mt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),_a=(e,t,n,r=4)=>te("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),rt=()=>te("/api/update/status"),$a=()=>te("/api/update/check",{method:"POST"}),wa=()=>te("/api/update/apply",{method:"POST"}),xa=(e)=>te("/api/fs/dirs?path="+encodeURIComponent(e||"")),Sa=(e,t)=>te("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Tt(e,t,n){let r=await tn(),o=new Set(e.concat([t])),a=new Set(r.cameras===null?o:r.cameras);if(n)a.add(t);else a.delete(t);let s=Array.from(o).every((l)=>a.has(l))?null:Array.from(a);return nn(Object.assign({},r,{cameras:s}))}var Pt=V.bind(q),Pe="PointerEvent"in window;function Rt({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:o,onOpen:a,onEdit:s,onDelete:l}){let{toast:c,askConfirm:b}=be(me),u=j(null),y=j(null),d=j(null),i=j(e.name);i.current=e.name;let[h,w]=f({state:"",label:"Menghubungkan",msg:""}),[p,E]=f(0),[_,T]=f(!1),[v,C]=f({s:1,x:0,y:0}),[H,P]=f(!1),[m,x]=f(!1),[L,I]=f(null),[M,D]=f(!1),W=j(null),X=j(null),ue=j(0),Q=j(0),se=(g,S,U)=>{let R=y.current;if(!R)return{s:g,x:S,y:U};let J=(g-1)*R.clientWidth/2,ee=(g-1)*R.clientHeight/2;return{s:g,x:Math.max(-J,Math.min(J,S)),y:Math.max(-ee,Math.min(ee,U))}},oe=(g)=>{let S=Math.max(1,Math.min(5,Math.round(g*100)/100));if(S===1)C({s:1,x:0,y:0});else C(se(S,v.x,v.y))},ve=(g,S,U,R)=>{if(v.s===1||g&&g.closest&&g.closest(".overlay, button"))return!1;return W.current={id:S,x:U,y:R,vx:v.x,vy:v.y,s:v.s},P(!0),!0},Y=(g,S,U)=>{let R=W.current;if(!R||g!==R.id)return;let J=R.vx+(S-R.x),ee=R.vy+(U-R.y);C(se(R.s,J,ee))},ke=(g)=>{let S=W.current;if(!S||g!==S.id)return;W.current=null,P(!1)},K=(g)=>{if(!ve(g.target,g.pointerId,g.clientX,g.clientY))return;g.currentTarget.setPointerCapture(g.pointerId)},ae=(g)=>Y(g.pointerId,g.clientX,g.clientY),re=(g)=>ke(g.pointerId),F=(g)=>{let S=g.touches[0];if(S&&ve(g.target,S.identifier,S.clientX,S.clientY))g.preventDefault()},z=(g)=>{let S=W.current;if(!S)return;for(let U=0;U<g.touches.length;U++){let R=g.touches[U];if(R.identifier===S.id){g.preventDefault(),Y(R.identifier,R.clientX,R.clientY);return}}},de=(g)=>{for(let S=0;S<g.changedTouches.length;S++)ke(g.changedTouches[S].identifier)},_e=(g)=>{if(g.button!==0)return;if(!ve(g.target,-1,g.clientX,g.clientY))return;g.preventDefault();let S=(R)=>Y(-1,R.clientX,R.clientY),U=()=>{window.removeEventListener("mousemove",S),window.removeEventListener("mouseup",U),ke(-1)};window.addEventListener("mousemove",S),window.addEventListener("mouseup",U)},ge=async(g,S)=>{try{let U=await _a(i.current,g,S,4);if(U&&U.ok===!1)c(`Gagal menggerakkan kamera: ${U.error||"tidak ada keterangan"}`)}catch(U){let R=U&&U.status?U.message||"tidak ada keterangan":"server tidak bisa dihubungi";c(`Gagal menggerakkan kamera: ${R}`)}},ce=()=>{let g=X.current;if(!g)return;let S=Math.max(0,500-(performance.now()-ue.current));if(X.current=null,I(null),window.clearTimeout(Q.current),S>0)Q.current=window.setTimeout(()=>ge(g,"stop"),S);else ge(g,"stop")},Ee=(g)=>{if(window.clearTimeout(Q.current),X.current===g)return;if(X.current){let S=X.current;X.current=null,I(null),ge(S,"stop")}X.current=g,ue.current=performance.now(),I(g),ge(g,"start")};O(()=>{let g=()=>ce();window.addEventListener("blur",g);let S=()=>D(tt()===u.current);return document.addEventListener("fullscreenchange",S),document.addEventListener("webkitfullscreenchange",S),()=>{if(window.removeEventListener("blur",g),document.removeEventListener("fullscreenchange",S),document.removeEventListener("webkitfullscreenchange",S),window.clearTimeout(Q.current),X.current){let U=X.current;X.current=null,ge(U,"stop")}}},[]);let Le=()=>{if(m)ce();x(!m)},Fe=()=>{let g=d.current;if(!g||!g.videoWidth)return;let S=document.createElement("canvas");S.width=g.videoWidth,S.height=g.videoHeight;let U=S.getContext("2d");if(!U)return;U.drawImage(g,0,0),S.toBlob((R)=>{if(!R)return;let J=document.createElement("a"),ee=URL.createObjectURL(R),fe="download"in HTMLAnchorElement.prototype;if(J.href=ee,J.download=`${i.current}-${Date.now()}.jpg`,!fe)J.target="_blank";J.click(),setTimeout(()=>URL.revokeObjectURL(ee),fe?1000:1e4)},"image/jpeg",0.9)},qe=()=>{let g=u.current;if(!g)return;if(tt()===g)vt();else bt(g)},ze=async()=>{let g=i.current;if(await b({title:`Hapus kamera ${g}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(g)},ne=(g,S,U)=>Pt`<button
    type="button"
    key=${g}
    data-dir=${g}
    class=${L===g?"active":""}
    aria-label=${S}
    onPointerDown=${(R)=>{R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),Ee(g)}}
    onPointerUp=${ce}
    onPointerCancel=${ce}
    onLostPointerCapture=${ce}
    onTouchStart=${Pe?null:(R)=>{R.preventDefault(),Ee(g)}}
    onTouchEnd=${Pe?null:ce}
    onTouchCancel=${Pe?null:ce}
    onMouseDown=${Pe?null:(R)=>{if(R.button!==0)return;if(R.preventDefault(),X.current===g)return;Ee(g);let J=()=>{window.removeEventListener("mouseup",J),ce()};window.addEventListener("mouseup",J)}}
    onKeyDown=${(R)=>{if((R.key==="Enter"||R.key===" ")&&!R.repeat)R.preventDefault(),Ee(g)}}
    onKeyUp=${(R)=>{if(R.key==="Enter"||R.key===" ")ce()}}
    onBlur=${ce}
  >
    <${G} name=${U} />
  </button>`,A="cam"+(at==="mse"?" mse":"")+(v.s>1?" zoomed":"")+(H?" dragging":"");return Pt`<article class=${A} data-name=${e.name} ref=${u}>
    <div
      class="stage"
      ref=${y}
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
        muted=${!_}
        getName=${()=>i.current}
        paused=${o}
        retry=${p}
        style=${`transform:translate(${v.x}px, ${v.y}px) scale(${v.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(g,S,U)=>w({state:g,label:S,msg:U||""})}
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
            class=${"iconbtn sound"+(_?" on":"")}
            aria-label=${_?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(_)}
            title="Suara"
            onClick=${()=>T(!_)}
          >
            <${G} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Fe}>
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
        <button type="button" class="retry" hidden=${h.state!=="error"} onClick=${()=>E(p+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>oe(v.s-0.25)}>
          <${G} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>oe(1)}
        >
          ${v.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>oe(v.s+0.25)}>
          <${G} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>
          <${G} name="detail" /><span>Detail</span>
        </button>
        ${t&&Pt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(m)} onClick=${Le}>
          <${G} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${G} name="edit" /><span>Ubah</span>
        </button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${ze}>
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
  </article>`}var an=V.bind(q),Ea=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Ca(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function Ma({mode:e,editName:t,editMeta:n,prefill:r,streams:o,onClose:a,onSaved:s,onRenamed:l}){let{toast:c}=be(me),b=e==="edit"?t||"":"",[u,y]=f({name:b,ip:e==="add"&&r&&r.ip?r.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&n?n.serial:"",record:!0}),[d,i]=f(e==="edit"&&n?n.vendor:""),[h,w]=f({}),[p,E]=f(!1),[_,T]=f(null),[v,C]=f(0),[H,P]=f(!1),[m,x]=f(""),[L,I]=f("preview-state"),[M,D]=f({state:"",label:"",msg:""}),[W,X]=f(!1),[ue,Q]=f(!1),[se,oe]=f({text:"",ok:!0}),ve=j(e==="add"&&r&&r.xaddr?r.xaddr:""),Y=j(null);Y.current=_;let ke=j(null),K=j(null),ae=j({});ae.current.name=ke.current;let re=(A,g)=>(S)=>{if(ae.current[A]=S,g)g.current=S};O(()=>{if(ke.current){if(ke.current.focus(),b)ke.current.select()}return()=>{if(Y.current&&Y.current.name)en(Y.current.name)}},[]);let F=(A)=>{w((g)=>{if(!(A in g))return g;let S=Object.assign({},g);return delete S[A],S})},z=(A)=>{if(A&&Y.current&&Y.current.name)en(Y.current.name);T(null),P(!1),x(""),I("preview-state"),D({state:"",label:"",msg:""})},de=(A,g)=>{if(y((S)=>{let U=Object.assign({},S);return U[A]=g,U}),F(A),Y.current)z(!0)},_e=(A)=>{if(i(A),F("vendor"),A!=="ezviz")y((g)=>Object.assign({},g,{serial:""}));if(Y.current)z(!0)},ge=(A)=>{let g={},S=u.name.trim();if(A){let Be=Ca(S);if(Be)g.name=Be}let U=u.ip.trim(),R=u.url.trim(),J=u.serial.trim();if(J&&!/^[A-Za-z0-9_-]{4,64}$/.test(J))g.serial="Nomor seri tidak valid.";if(J&&!d)g.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let ee="",fe="";if(R.indexOf("rtsp://")===0||R.indexOf("rtsps://")===0)ee=R;else if(R.indexOf("/")===0)fe=R;else if(R)g.url="Alamat video harus diawali rtsp:// atau /.";if(!U&&!ee&&!ve.current&&!g.url)g.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(g).length)return{errors:g};return{errors:g,body:{name:S,ip:U,user:u.user,pass:u.pass,url:ee,path:fe,xaddr:ve.current,vendor:d,serial:J}}},ce=(A)=>{w(A);let g=Object.keys(A)[0];if(g){let S=ae.current[g];if(S&&S.focus)S.focus()}},Ee=async()=>{oe({text:"",ok:!0}),w({});let A=ge(!1);if(Object.keys(A.errors).length){ce(A.errors);return}let g=u.name.trim()||"preview",S=Object.assign({},A.body,{name:g});z(!0),X(!0),P(!0),x("Menguji koneksi…"),I("preview-state");try{let U=await da(S),R={name:U.preview,brand:U.brand||"",model:U.model||""};Y.current=R,T(R),C((ee)=>ee+1);let J=[R.brand,R.model].filter(Boolean).join(" ");x(J?`Terhubung: ${J}`:"Terhubung. Menunggu video…")}catch(U){I("preview-state error"),x(U.message||"Gagal menghubungkan.")}finally{X(!1)}},Le=(A,g,S)=>{if(D({state:A,label:g,msg:S||""}),A==="live"){let U=Y.current,R=U?[U.brand,U.model].filter(Boolean).join(" "):"";I("preview-state ok"),x(R?`Terhubung: ${R}`:"Langsung")}else if(A==="error")I("preview-state error"),x(S||"Gagal menghubungkan.")},Fe=async(A)=>{A.preventDefault(),oe({text:"",ok:!0});let g=u.name.trim();if(b){let J=Ca(g);if(J){ce({name:J});return}let ee=u.serial.trim(),fe={};if(ee&&!/^[A-Za-z0-9_-]{4,64}$/.test(ee))fe.serial="Nomor seri tidak valid.";if(ee&&!d)fe.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";if(Object.keys(fe).length){ce(fe);return}let Be=d!==(n?.vendor||"")||ee!==(n?.serial||"");if(g===b&&!Be){a();return}Q(!0);try{await ma(b,g,d,ee);let Ge=b;a(),c(g===b?`Kamera ${g} diperbarui`:`Kamera ${Ge} diubah menjadi ${g}`),l(Ge,g)}catch(Ge){oe({text:Ge.message||"Gagal menyimpan.",ok:!1})}finally{Q(!1)}return}w({});let S=ge(!0);if(Object.keys(S.errors).length){ce(S.errors);return}Q(!0);let U=Y.current?Object.assign({},S.body,{preview:Y.current.name}):S.body,R=u.record;try{let J=await pa(U),ee=[J.brand,J.model].filter(Boolean).join(" "),fe="";try{await Tt(Object.keys(o),g,R)}catch(Be){fe=Be.message||"tidak ada keterangan"}if(z(!0),a(),s(g),c(ee?`Kamera ${g} ditambahkan (${ee})`:`Kamera ${g} ditambahkan`),fe)c(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${fe}`)}catch(J){if(L.indexOf("error")>=0)x(""),I("preview-state"),P(!1),T(null);oe({text:J.message||"Gagal menyimpan.",ok:!1})}finally{Q(!1)}},qe=d==="ezviz",ze=d&&d!=="ezviz"?`${(Ea.find((A)=>A.value===d)||{label:d}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",ne=(A)=>an`<span class="field-error" data-error-for=${A} hidden=${!h[A]}>${h[A]||""}</span>`;return an`<${Te} onClose=${()=>{z(!0),a()}} labelledBy="addTitle">
    <form id="addForm" class=${b?"editing":""} novalidate onSubmit=${Fe}>
      <div class="dialog-head">
        <h2 id="addTitle">${b?"Ubah kamera":"Tambah kamera"}</h2>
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
            value=${u.name}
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
          <span class="field-hint" id="vendorHint" hidden=${!ze}>${ze}</span>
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
            value=${u.serial}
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
            value=${u.ip}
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
            value=${u.user}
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
              value=${u.pass}
              onInput=${(A)=>de("pass",A.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${p?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(p)}
              title=${p?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{E(!p),window.setTimeout(()=>{if(ae.current.pass)ae.current.pass.focus()},0)}}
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
            value=${u.url}
            onInput=${(A)=>de("url",A.currentTarget.value)}
          />
          ${ne("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${u.record}
            onChange=${(A)=>y((g)=>Object.assign({},g,{record:A.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!H}>
        <div id="previewMount">
          ${_&&an`<div class="preview-cam">
            <${St}
              videoRef=${K}
              streamKey=${v}
              getName=${()=>Y.current?Y.current.name:""}
              retry=${v}
              ariaLabel="Pratinjau kamera"
              onState=${Le}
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
        <p id="previewState" class=${L} role="status" aria-live="polite">${m}</p>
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
  <//>`}var Ve=V.bind(q);function Lt({segments:e,loading:t,error:n,activeId:r,showCamera:o,onPick:a}){if(t)return Ve`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return Ve`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return Ve`<p class="rec-empty">Belum ada rekaman pada tanggal ini.</p>`;return Ve`<ul class="rec-list">
    ${e.map((s)=>Ve`<li key=${s.id} class=${r===s.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===s.id?" active":"")}
          onClick=${()=>a(s)}
        >
           ${o&&Ve`<span class="rec-cam" title=${s.camera}>${s.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Me(s.startedAt)}–${Me(s.endedAt)}</span>
             <span class="rec-size">${Kn(s.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${s.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var rn=V.bind(q),Bt="PointerEvent"in window;function Ta(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function Dt({src:e,label:t,variant:n,onBackLive:r,onClose:o,toast:a}){let s=j(null),l=j(null),c=j(null),b=j(!1),[u,y]=f(!1),[d,i]=f(!1),[h,w]=f({text:"0:00 / 0:00",seek:0}),p=j(a);p.current=a,O(()=>{let m=l.current;if(!m||!e)return;m.muted=!1,i(!1),m.src=e,b.current=!1,w({text:"0:00 / 0:00",seek:0}),m.play().catch(()=>{});let x=()=>y(!m.paused),L=()=>i(m.muted),I=()=>{let D=`${Ta(m.currentTime)} / ${Ta(m.duration)}`;if(!b.current&&Number.isFinite(m.duration)&&m.duration>0){let W=Math.round(m.currentTime/m.duration*1000);w({text:D,seek:W})}else w((W)=>({text:D,seek:W.seek}))},M=()=>{let D=m.error&&m.error.code;if(D&&p.current)p.current(`Rekaman tidak dapat diputar di browser ini (kode ${D}).`)};return m.addEventListener("play",x),m.addEventListener("pause",x),m.addEventListener("timeupdate",I),m.addEventListener("loadedmetadata",I),m.addEventListener("durationchange",I),m.addEventListener("volumechange",L),m.addEventListener("error",M),x(),L(),I(),()=>{m.removeEventListener("play",x),m.removeEventListener("pause",x),m.removeEventListener("timeupdate",I),m.removeEventListener("loadedmetadata",I),m.removeEventListener("durationchange",I),m.removeEventListener("volumechange",L),m.removeEventListener("error",M),m.pause(),m.removeAttribute("src"),m.load()}},[e]);let E=()=>{let m=l.current;if(!m)return;if(m.paused)m.play().catch(()=>{});else m.pause()},_=()=>{let m=l.current;if(!m)return;m.muted=!m.muted,i(m.muted)},T=()=>{if(tt()){vt();return}let m=s.current&&s.current.closest(".cam-playback")||s.current;if(m)bt(m)},v=()=>{b.current=!0},C=(m)=>{let x=l.current,L=Number(m.currentTarget.value);if(w((I)=>({text:I.text,seek:L})),x&&Number.isFinite(x.duration)&&x.duration>0)x.currentTime=L/1000*x.duration},H=()=>{b.current=!1},P=rn`<input
    ref=${c}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(h.seek)}
    aria-label="Posisi video"
    onPointerDown=${v}
    onInput=${C}
    onPointerUp=${H}
    onPointerCancel=${H}
    onTouchStart=${Bt?null:v}
    onTouchEnd=${Bt?null:H}
    onTouchCancel=${Bt?null:H}
    onMouseDown=${Bt?null:()=>{v();let m=()=>{window.removeEventListener("mouseup",m),H()};window.addEventListener("mouseup",m)}}
    onBlur=${H}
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
              onClick=${_}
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
        <button type="button" class="btn pplay" aria-label=${u?"Jeda":"Putar"} onClick=${E}>
          <${G} name=${u?"pause":"play"} />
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
      <button type="button" class="pbtn pplay" aria-label=${u?"Jeda":"Putar"} onClick=${E}>
        <${G} name=${u?"pause":"play"} />
      </button>
      <span class="ptime">${h.text}</span>
      ${P}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${d?"Nyalakan suara":"Bisukan"}
        onClick=${_}
      >
        <${G} name=${d?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${T}>
        <${G} name="full" />
      </button>
    </div>
  </div>`}var sn=V.bind(q);function Pa({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:o,initialDate:a="",recStatus:s,refreshStatus:l,recVersion:c,onBack:b,onEdit:u,onDelete:y}){let{toast:d}=be(me),[i,h]=f(a||xe()),[w,p]=f([]),[E,_]=f(!0),[T,v]=f(""),[C,H]=f(null),[P,m]=f(null),x=j(null);O(()=>{h(a||xe())},[a]),O(()=>{let K=`#/cam/${e.name}?date=${encodeURIComponent(i||xe())}`;if(location.hash!==K)history.replaceState(null,"",K)},[e.name,i]);let L=s&&s.cameras?s.cameras[e.name]:void 0,I=!!L&&L.state==="recording",M=!s||!s.settings?!0:s.settings.cameras===null||s.settings.cameras.indexOf(e.name)>=0,[D,W]=f(M);O(()=>{W(M)},[M,e.name]);let X=!!(s&&s.cameras),ue=!1,Q="",se="rec-note";if(X)if(L&&L.state==="recording")ue=!1;else if(L&&L.state==="connecting")ue=!0,Q="Menghubungkan perekam…";else if(L&&L.state==="error")ue=!0,Q=`Rekaman gagal: ${L.error||"tidak ada keterangan"}`,se="rec-note error";else ue=!0,Q="Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.";O(()=>{let K=!0,ae=async(F=!1)=>{if(!F)_(!0),v("");try{let z=await Ct(e.name,i||xe());if(!K)return;p(z.segments||[])}catch(z){if(!K||F)return;p([]),v(z.message||"tidak ada keterangan")}finally{if(K&&!F)_(!1)}};ae();let re=Et(()=>{ae(!0)});return()=>{K=!1,re()}},[e.name,i,c]),O(()=>{if(L&&L.state==="connecting"){let K=setTimeout(()=>l(),1000);return()=>clearTimeout(K)}},[s,e.name]),O(()=>{if(P&&x.current){let K=x.current.getBoundingClientRect(),ae=window.innerHeight||document.documentElement.clientHeight,re=0;if(K.top<0)re=K.top;else if(K.bottom>ae)re=Math.min(K.bottom-ae,K.top);if(re)window.scrollBy(0,re)}},[P]);let oe=(K)=>{m(null),H(null),h(K)},ve=(K)=>{H(K.id),m(K)},Y=()=>{m(null),H(null),l()},ke=async(K)=>{let ae=K.currentTarget.checked;W(ae);try{await Tt(o,e.name,ae),d(ae?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),l(),setTimeout(()=>l(),1500)}catch(re){W(!ae),d(`Gagal mengubah pengaturan rekaman: ${re.message||"tidak ada keterangan"}`)}};return sn`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${b}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!I}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!P}>
          ${!P&&sn`<${Rt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${I}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${u}
            onDelete=${y}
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
        <${Lt}
          segments=${w}
          loading=${E}
          error=${T}
          activeId=${C}
          showCamera=${!1}
          onPick=${ve}
        />
      </div>
    </div>
  </section>`}var on=V.bind(q);function Ra({streams:e,streamsReady:t=!0,initialCamera:n="",initialDate:r="",recVersion:o,onBack:a,onOpenSettings:s}){let{toast:l}=be(me),[c,b]=f(n),[u,y]=f(r||xe()),[d,i]=f([]),[h,w]=f(!0),[p,E]=f(""),[_,T]=f(null),[v,C]=f(null),H=[{value:"",label:"Semua kamera"}].concat(e.map((x)=>({value:x,label:x}))),P=e.join("|");return O(()=>{b(n)},[n]),O(()=>{y(r||xe())},[r]),O(()=>{if(!t||!c)return;if(e.indexOf(c)<0)b("")},[t,P,c]),O(()=>{let x=new URLSearchParams;if(c)x.set("camera",c);x.set("date",u||xe());let L=`#/rekaman?${x.toString()}`;if(location.hash!==L)history.replaceState(null,"",L)},[c,u]),O(()=>{C(null),T(null);let x=!0,L=async(M=!1)=>{if(!M)w(!0),E("");try{let D=await Ct(c,u||xe());if(!x)return;i(D.segments||[])}catch(D){if(!x||M)return;i([]),E(D.message||"tidak ada keterangan")}finally{if(x&&!M)w(!1)}};L();let I=Et(()=>{L(!0)});return()=>{x=!1,I()}},[c,u,o]),on`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${yt} value=${c} options=${H} ariaLabel="Kamera" onChange=${b} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${_t} value=${u} ariaLabel="Pilih tanggal" onChange=${y} />
          </div>
        </div>
        <${Lt}
          segments=${d}
          loading=${h}
          error=${p}
          activeId=${_}
          showCamera=${!c}
          onPick=${(x)=>{T(x.id),C(x)}}
        />
      </div>
      <div class=${"rec-right"+(v?" has-player":"")}>
        ${v?on`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Me(v.startedAt)}–${Me(v.endedAt)}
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
                key=${v.id}
                src=${Mt(v.id,!1)}
                variant="page"
                toast=${l}
              />`:on`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var At=V.bind(q),La={status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!1};function Ba({scan:e,onScan:t,onClose:n,onAdd:r}){let{status:o,statusError:a,devices:s,scanning:l}=e;return At`<${Te} onClose=${n} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${n}>×</button>
    </div>
    <p class=${"scan-status"+(a?" error":"")} role="status" aria-live="polite">${o}</p>
    <ul class="device-list">
      ${s.map((c)=>{let b=[c.onvif||c.ports&&c.ports.indexOf(8899)>=0?"ONVIF":"RTSP",c.ports&&c.ports.length?`port ${c.ports.join(", ")}`:""].filter(Boolean).join(", ");return At`<li class="device" key=${c.ip}>
          <div class="device-info">
            <span class="device-ip">${c.ip}</span>
            <span class="device-meta">${b}</span>
          </div>
          ${c.existing?At`<span class="badge">Sudah ditambahkan (${c.existing})</span>`:At`<button
                type="button"
                class="btn"
                onClick=${()=>r({ip:c.ip,xaddr:c.onvif?c.xaddr:""})}
              >
                Tambah
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${l} onClick=${t}>Pindai ulang</button>
      <button type="button" class="btn primary" onClick=${n}>Tutup</button>
    </div>
  <//>`}var Ne=V.bind(q);function Da({initialPath:e,onClose:t,onChoose:n}){let[r,o]=f(""),[a,s]=f(null),[l,c]=f([]),[b,u]=f([]),[y,d]=f(""),[i,h]=f(""),[w,p]=f(""),[E,_]=f(!1),[T,v]=f(!0),C=async(m)=>{p(""),_(!1),v(!0);try{let x=await xa(m||"");o(x.path),s(x.parent),d(x.path),u(x.shortcuts||[]),c(x.dirs||[]),h("")}catch(x){c([]),p(x.message||"Gagal membuka folder."),_(!0)}finally{v(!1)}};O(()=>{C(e||"")},[]);let H=async()=>{let m=i.trim();if(!m){p("Nama folder belum diisi."),_(!0);return}try{let x=await Sa(r,m);await C(x.path)}catch(x){p(x.message||"Gagal membuat folder."),_(!0)}},P=(m,x,L)=>Ne`<li key=${m}>
      <button type="button" onClick=${x}>
        <span>${m}</span>
        ${L&&Ne`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Ne`<${Te} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(m)=>{m.preventDefault(),C(y.trim())}}
    >
      <input
        value=${y}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(m)=>d(m.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${b.map((m)=>Ne`<button key=${m.path} type="button" class="btn" onClick=${()=>C(m.path)}>${m.name}</button>`)}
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
      <button type="button" class="btn" onClick=${H}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(E?" error":"")} role="status" aria-live="polite">${w}</p>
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
  <//>`}var It=V.bind(q);function Aa({streams:e,onSaved:t}){let{toast:n}=be(me),[r,o]=f(""),[a,s]=f("7"),[l,c]=f("30"),[b,u]=f("1"),[y,d]=f(new Set(e)),[i,h]=f(!0),[w,p]=f(!0),[E,_]=f(""),[T,v]=f(!1),[C,H]=f(!1),[P,m]=f(!1),x=e.join("|");O(()=>{let M=!0;return tn().then((D)=>{if(!M)return;o(D.dir||""),s(String(D.maxDays||7)),c(String(D.maxGB||30)),u(String(D.segmentMinutes||1)),h(D.cameras===null),d(new Set(D.cameras===null?e:D.cameras||[]))}).catch((D)=>{if(!M)return;_(D.message||"Gagal memuat setelan rekaman."),v(!0)}).finally(()=>{if(M)p(!1)}),()=>{M=!1}},[]),O(()=>{if(!i)return;d(new Set(x?x.split("|"):[]))},[x,i]);let L=(M,D)=>{h(!1),d((W)=>{let X=new Set(W);if(D)X.add(M);else X.delete(M);return X})},I=async()=>{_(""),v(!1);let M=e.every((D)=>y.has(D))?null:Array.from(y);H(!0);try{await nn({dir:r.trim(),maxDays:Number(a),maxGB:Number(l),segmentMinutes:Number(b),cameras:M}),n("Setelan rekaman disimpan"),t()}catch(D){_(D.message||"Gagal menyimpan setelan rekaman."),v(!0)}finally{H(!1)}};return It`<section id="recSettingsPage" class="camera-page settings-page">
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
            <button type="button" class="btn" disabled=${w||C} onClick=${()=>m(!0)}>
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
            onInput=${(M)=>c(M.currentTarget.value)}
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
            value=${b}
            onInput=${(M)=>u(M.currentTarget.value)}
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
                checked=${y.has(M)}
                onChange=${(D)=>L(M,D.currentTarget.checked)}
              />
              ${M}
            </label>`)}
          ${!e.length&&It`<span class="rec-empty">Belum ada kamera.</span>`}
        </div>
        <p class="hint rec-hint">
          Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(T?" error":"")} role="status" aria-live="polite">${E}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${w||C} onClick=${I}>
          ${C?"Menyimpan…":"Simpan pengaturan"}
        </button>
      </div>
    </div>
    ${P&&It`<${Da}
      initialPath=${r}
      onClose=${()=>m(!1)}
      onChoose=${(M)=>o(M)}
    />`}
  </section>`}var pr=V.bind(q);function Ia({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=be(me),[o,a]=f(""),[s,l]=f(""),[c,b]=f(""),[u,y]=f(""),[d,i]=f(!0),[h,w]=f(!1),[p,E]=f(!1);return pr`<${Te} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(T)=>{if(T.preventDefault(),y(""),e&&!p&&!o){y("Kata sandi saat ini belum diisi."),i(!1);return}if(s.length<6){y("Kata sandi minimal 6 karakter."),i(!1);return}if(s!==c){y("Kata sandi baru tidak sama."),i(!1);return}w(!0);try{await ia(p?"":o,s,p),t(),r("Kata sandi diperbarui"),n()}catch(v){y(v.message||"Gagal menyimpan."),i(!1)}finally{w(!1)}}}>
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
          <button type="button" class="pass-reset-link" onClick=${()=>{E(!p),y("")}}>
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
            value=${c}
            onInput=${(T)=>b(T.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">Dipakai saat membuka Sawang dari tunnel.</p>
      <p id="passMsg" class=${"result "+(d?"ok":"error")} role="status" hidden=${!u}>${u}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${h}>
          ${h?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var Re=V.bind(q),mr=[{label:"Kertas",value:""},{label:"Hangat",value:"#F5F0E6"},{label:"Sejuk",value:"#EDF3F8"},{label:"Mawar",value:"#F7EEF1"},{label:"Gelap",value:"#1F2933"}],ln=/^#[0-9A-Fa-f]{6}$/;function Oa({branding:e,contentOnly:t}){let n=Se(e);return Re`<div
    class=${"brand-bg"+(n.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${Jn(n)}
    aria-hidden="true"
  ></div>`}function ja({branding:e,onSaved:t}){let{toast:n,askConfirm:r}=be(me),o=Se(e),[a,s]=f(o.name),[l,c]=f(o.label),[b,u]=f(o.backgroundColor),[y,d]=f({}),[i,h]=f(""),[w,p]=f(!1),[E,_]=f(!1),[T,v]=f(null),[C,H]=f(""),[P,m]=f(""),[x,L]=f(!1),I=j(null),M=j("");O(()=>{if(s(o.name),c(o.label),u(o.backgroundColor),d({}),h(""),p(!1),v(null),H(""),m(""),L(!1),M.current)URL.revokeObjectURL(M.current),M.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),O(()=>()=>{if(M.current)URL.revokeObjectURL(M.current)},[]);let D=o.hasImage&&!x,W=P||(D?Jt(o):""),X=ln.test(b.trim())?b.trim().toUpperCase():xt,ue=`--brand-preview-color:${X};${W?`--brand-preview-image:url("${W}")`:""}`,Q=(F)=>d((z)=>z[F]?Object.assign({},z,{[F]:""}):z),se=()=>{let F={},z=a.trim(),de=l.trim(),_e=b.trim().toUpperCase();if(!z)F.name="Nama aplikasi wajib diisi.";else if(Array.from(z).length>qt)F.name="Nama aplikasi maksimal 24 karakter.";if(Array.from(de).length>Wt)F.label="Label lokasi maksimal 40 karakter.";if(_e&&!ln.test(_e))F.color="Warna latar harus format #RRGGBB.";return F},oe=()=>{if(M.current)URL.revokeObjectURL(M.current),M.current=""},ve=async(F)=>{let z=F.currentTarget,de=z.files&&z.files[0];if(z.value="",!de)return;Q("image");try{let _e=await Yn(de,ln.test(b.trim())?b.trim():xt);oe();let ge=URL.createObjectURL(_e);M.current=ge,v(_e),H(de.name),m(ge),L(!1)}catch(_e){d((ge)=>Object.assign({},ge,{image:_e.message||"Gambar gagal diproses."}))}},Y=()=>{if(oe(),v(null),H(""),m(""),o.hasImage)L(!0);Q("image")},ke=async()=>{let F=se();if(d(F),Object.keys(F).some((z)=>F[z]))return;_(!0),h(""),p(!1);try{if(T)await ka(T,T.type||"image/jpeg");else if(x&&o.hasImage)await va();let z=await ha({name:a.trim(),label:l.trim(),backgroundColor:b.trim().toUpperCase()});oe(),v(null),H(""),m(""),L(!1),t(z),n("Tampilan disimpan")}catch(z){h(z.message||"Gagal menyimpan tampilan."),p(!0)}finally{_(!1)}},K=async()=>{if(!await r({title:"Kembalikan tampilan ke default?",body:"Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.",ok:"Kembalikan"}))return;_(!0),h(""),p(!1);try{let z=await ba();oe(),v(null),H(""),m(""),L(!1),t(z),n("Tampilan dikembalikan ke default")}catch(z){h(z.message||"Gagal mengembalikan tampilan."),p(!0)}finally{_(!1)}},ae=a.trim()||"Sawang",re=l.trim();return Re`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Tampilan</h2>
        <span class="page-sub">Nama, label lokasi, dan latar aplikasi</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${E} onClick=${K}>Kembalikan default</button>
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
            class=${y.name?"invalid":""}
            value=${a}
            onInput=${(F)=>{s(F.currentTarget.value),Q("name")}}
          />
          ${y.name&&Re`<span class="field-error" role="alert">${y.name}</span>`}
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
            class=${y.label?"invalid":""}
            value=${l}
            onInput=${(F)=>{c(F.currentTarget.value),Q("label")}}
          />
          ${y.label&&Re`<span class="field-error" role="alert">${y.label}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">Warna latar</label>
          <div class="brand-swatches" role="group" aria-label="Pilihan warna latar">
            ${mr.map((F)=>Re`<button
                key=${F.value||"default"}
                type="button"
                class=${"brand-swatch"+(b.trim().toUpperCase()===F.value?" active":"")}
                style=${`background:${F.value||xt};color:${F.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(b.trim().toUpperCase()===F.value)}
                title=${F.label}
                onClick=${()=>{u(F.value),Q("color")}}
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
            class=${y.color?"invalid":""}
            value=${b}
            onInput=${(F)=>{u(F.currentTarget.value),Q("color")}}
          />
          ${y.color&&Re`<span class="field-error" role="alert">${y.color}</span>`}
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
            onChange=${ve}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${E} onClick=${()=>I.current&&I.current.click()}>
              ${W?"Ganti gambar":"Pilih gambar"}
            </button>
            ${W&&Re`<button type="button" class="btn del" disabled=${E} onClick=${Y}>Hapus gambar</button>`}
            <span class="brand-image-state">
              ${C||(D?"Gambar aktif":"Belum ada gambar")}
            </span>
          </div>
          ${y.image&&Re`<span class="field-error" role="alert">${y.image}</span>`}
          <span class="field-hint">JPG, PNG, atau WebP · maks. 2 MB</span>
        </div>
        <p class=${"brand-msg"+(w?" error":"")} role="status" aria-live="polite">${i}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${E} onClick=${ke}>
            ${E?"Menyimpan…":"Simpan perubahan"}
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
                  ${re&&Re`<small>${re}</small>`}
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
  </section>`}var Ue=V.bind(q);function gr(e){if(!e)return"";let t=new Date(e*1000),n=(r)=>String(r).padStart(2,"0");return`${n(t.getDate())}/${n(t.getMonth()+1)} ${n(t.getHours())}:${n(t.getMinutes())}`}function Ha(){let{askConfirm:e}=be(me),[t,n]=f(null),[r,o]=f(!1),[a,s]=f(""),[l,c]=f(!1),b=j(!1);O(()=>{rt().then(n).catch(()=>{})},[]),O(()=>{if(!t||!b.current)return;if(t.state==="error"){b.current=!1,s(t.error||"Pembaruan gagal."),c(!0);return}if(t.state==="restarting"){let h=window.setInterval(async()=>{try{if((await fetch("/api/health")).ok)window.clearInterval(h),location.reload()}catch{}},2000);return()=>window.clearInterval(h)}if(t.state==="downloading"||t.state==="verifying"){let h=window.setTimeout(async()=>{try{n(await rt())}catch{}},1000);return()=>window.clearTimeout(h)}},[t]);let u=async()=>{o(!0),s(""),c(!1);try{let h=await $a();if(n(h),h.updateAvailable)s(`Versi baru tersedia: ${h.latest}`);else s("Sudah versi terbaru.")}catch(h){s(h.message||"Gagal memeriksa pembaruan."),c(!0)}finally{o(!1)}},y=async()=>{if(!await e({title:"Perbarui aplikasi?",body:"Prosesnya beberapa menit. Aplikasi akan memulai ulang dirinya setelah selesai.",ok:"Perbarui"}))return;b.current=!0,s(""),c(!1);try{n(await wa())}catch(h){b.current=!1,s(h.message||"Gagal memulai pembaruan."),c(!0)}};if(!t)return null;if(!t.supported)return Ue`<section class="camera-page settings-page">
      <div class="page-head">
        <div class="page-title">
          <h2>Pembaruan</h2>
        </div>
      </div>
      <div class="settings-panel">
        <p class="hint settings-hint">Pembaruan mandiri tidak tersedia di perangkat ini. Perbarui lewat git pull dan docker compose up -d --build.</p>
      </div>
    </section>`;let d=r||t.state==="downloading"||t.state==="verifying"||t.state==="restarting",i=t.state==="downloading"?"Mengunduh versi baru…":t.state==="verifying"?"Memverifikasi…":t.state==="restarting"?"Memulai ulang aplikasi…":"";return Ue`<section class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Pembaruan</h2>
        <span class="page-sub">Versi aplikasi yang berjalan: ${t.current}</span>
      </div>
    </div>
    <div class="settings-panel">
      <div class="upd-row">
        <div class="upd-info">
          ${t.updateAvailable?Ue`<span class="upd-badge">Versi baru: ${t.latest}</span>`:Ue`<span class="upd-current">Tidak ada pembaruan yang diketahui.</span>`}
          ${t.checkedAt?Ue`<span class="upd-checked">Terakhir diperiksa ${gr(t.checkedAt)}</span>`:null}
        </div>
        <div class="upd-actions">
          <button type="button" class="btn" disabled=${d} onClick=${u}>
            ${r?"Memeriksa…":"Cek pembaruan"}
          </button>
          ${t.updateAvailable&&Ue`<button type="button" class="btn primary" disabled=${d} onClick=${y}>
            Perbarui sekarang
          </button>`}
        </div>
      </div>
      ${i&&Ue`<p class="upd-progress" role="status">${i}</p>`}
      <p class=${"settings-msg"+(l?" error":"")} role="status" aria-live="polite">${a}</p>
    </div>
  </section>`}var ye=V.bind(q);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Fa(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,n,r]=e.split("-").map(Number),o=new Date(t,n-1,r);return o.getFullYear()===t&&o.getMonth()===n-1&&o.getDate()===r?e:void 0}function Na(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),o=Fa(r.get("date")),a=n.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(a)return{type:"cam",name:a[1],date:o};if(n==="/rekaman"){let s=r.get("camera");return{type:"rec",camera:s&&/^[a-z0-9_-]{1,32}$/.test(s)?s:void 0,date:o}}if(n==="/pengaturan-rekaman")return{type:"rec-settings"};if(n==="/tampilan")return{type:"branding"};if(n==="/pembaruan")return{type:"update"};return{type:"live"}}function fr(){let[e,t]=f(null),[n,r]=f(!1),[o,a]=f("login"),[s,l]=f(!1),[c,b]=f([]),[u,y]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[d,i]=f({}),[h,w]=f(""),[p,E]=f(Na()),[_,T]=f(!1),[v,C]=f(null),[H,P]=f(La),m=j(0),[x,L]=f(null),[I,M]=f(""),[D,W]=f(!1),[X,ue]=f(0),[Q,se]=f(!1),[oe,ve]=f(!1),[Y,ke]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[K,ae]=f(()=>Se(wt)),re=j(0),F=j(new Map),z=j(p);z.current=p;let de=j(c);de.current=c;let _e=j(v);_e.current=v;let ge=j(0),ce=j(null),Ee=j(!1),Le=et((k)=>{M(k),window.clearTimeout(ge.current),ge.current=window.setTimeout(()=>M(""),3000)},[]),Fe=et((k)=>new Promise((B)=>{ce.current=B,L(k)}),[]),qe=(k)=>{L(null);let B=ce.current;if(ce.current=null,B)B(k)},ze=(k)=>{let B=F.current,le=[],pe=new Set;for(let ie of Object.keys(k)){pe.add(ie);let we=B.get(ie);if(we===void 0)we=++re.current,B.set(ie,we);le.push({id:we,name:ie})}for(let ie of Array.from(B.keys()))if(!pe.has(ie))B.delete(ie);b(le)},ne=et(async()=>{try{let k=await ya();i(k||{})}catch(k){}},[]),A=et(async()=>{w("");try{let k=await la(),B=await ca().catch(()=>null);ze(k||{}),y({ptz:new Set(Array.isArray(B&&B.ptz)?B.ptz:[]),diag:new Set(Array.isArray(B&&B.ptzDiag)?B.ptzDiag:[]),vendor:B&&B.vendor?B.vendor:{},serial:B&&B.serial?B.serial:{}}),T(!0),ne()}catch(k){w("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[ne]);O(()=>(Yt(()=>{r(!1),a("login")}),()=>Yt(null)),[]),O(()=>{if(!n)return;rt().then((k)=>{se(!!k.supported),ve(!!k.supported&&!!k.updateAvailable)}).catch(()=>{})},[n]),O(()=>{let k=!0;return Qt().then((B)=>{if(!k)return;if(t(B),r(!!B.authed),a(B.setup?"setup":"login"),l(!0),B.authed)A()}).catch(()=>{if(!k)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{k=!1}},[]),O(()=>{let k=()=>E(Na());return window.addEventListener("hashchange",k),()=>window.removeEventListener("hashchange",k)},[]),O(()=>{if(!_||p.type!=="cam")return;if(!c.some((k)=>k.name===p.name))history.replaceState(null,"",location.pathname+location.search),E({type:"live"})},[p,c,_]),O(()=>{if(!n)return;ne();let k=window.setInterval(ne,3000);return()=>window.clearInterval(k)},[n,ne]),O(()=>{let k=()=>{if(document.hidden){if(z.current.type!=="rec"&&de.current.length)W(!0),Ee.current=!0;return}if(Ee.current){if(Ee.current=!1,W(!1),_e.current)return;A()}};return document.addEventListener("visibilitychange",k),()=>document.removeEventListener("visibilitychange",k)},[A]),O(()=>{document.documentElement.dataset.theme=Y;let k=document.querySelector('meta[name="theme-color"]');if(k)k.setAttribute("content",Y==="dark"?"#1A1F27":"#EFF1EE")},[Y]),O(()=>{let k=!0;return fa().then((B)=>{if(k)ae(Se(B))}).catch(()=>{}),()=>{k=!1}},[]),O(()=>{Xn(K)},[K]),O(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(ge.current)},[]);let g=async(k,B)=>{try{if(k==="setup")await sa(B);else await ra(B);let le=await Qt().catch(()=>null);if(le)t(le),a(le.setup?"setup":"login");return r(!0),await A(),null}catch(le){return le.message||"Gagal masuk."}},S=async()=>{await oa(),location.reload()},U=()=>{let k=Y==="dark"?"light":"dark";ke(k);try{localStorage.setItem("sawang-theme",k)}catch(B){}},R=(k)=>C({type:"add",prefill:k}),J=(k)=>C({type:"edit",name:k}),ee=async()=>{let k=++m.current;P({status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!0});try{let B=await ua();if(k!==m.current)return;let le=B.devices||[],pe=B.subnet||"jaringan lokal";P({devices:le,scanning:!1,statusError:!1,status:le.length?`${le.length} perangkat ditemukan di ${pe}.`:`Tidak ada kamera ditemukan di ${pe||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`})}catch(B){if(k!==m.current)return;P({devices:[],scanning:!1,statusError:!0,status:`Gagal memindai: ${B.message||"tidak ada keterangan"}`})}},fe=()=>{C({type:"scan"}),ee()},Be=()=>{if(v&&v.type==="add"&&v.fromScan){C({type:"scan"});return}C(null)},Ge=(k,B)=>{let le=F.current.get(k);if(F.current.delete(k),le!==void 0)F.current.set(B,le);if(b((pe)=>pe.map((ie)=>ie.name===k?{id:ie.id,name:B}:ie)),y((pe)=>{let ie=new Set(pe.ptz),we=new Set(pe.diag),Je=Object.assign({},pe.vendor),Xe=Object.assign({},pe.serial);if(ie.delete(k))ie.add(B);if(we.delete(k))we.add(B);if(k in Je)Je[B]=Je[k],delete Je[k];if(k in Xe)Xe[B]=Xe[k],delete Xe[k];return{ptz:ie,diag:we,vendor:Je,serial:Xe}}),A(),z.current.type==="cam"&&z.current.name===k){let pe=location.hash.indexOf("?"),ie=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${B}${ie}`);let we=Fa(new URLSearchParams(ie.slice(1)).get("date"));E({type:"cam",name:B,date:we})}},za=async()=>{if(z.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),E({type:"live"});await A(),ne()},cn=async(k)=>{try{if(await ga(k),Le(`Kamera ${k} dihapus`),F.current.delete(k),b((B)=>B.filter((le)=>le.name!==k)),y((B)=>{let le=new Set(B.ptz),pe=new Set(B.diag),ie=Object.assign({},B.vendor),we=Object.assign({},B.serial);return le.delete(k),pe.delete(k),delete ie[k],delete we[k],{ptz:le,diag:pe,vendor:ie,serial:we}}),z.current.type==="cam"&&z.current.name===k)history.replaceState(null,"",location.pathname+location.search),E({type:"live"});ne()}catch(B){Le(`Gagal menghapus kamera: ${B.message||"tidak ada keterangan"}`)}},Ga=ft(()=>({toast:Le,askConfirm:Fe}),[Le,Fe]),un=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let dn=ye`<${Oa} branding=${K} contentOnly=${n} />`;if(!n)return ye`<${Ce}>
      ${dn}
      <${Qn} mode=${o} onAuth=${g} branding=${K} />
    <//>`;let We=p.type==="cam"?c.find((k)=>k.name===p.name):void 0,st=c.map((k)=>k.name),pn={};for(let k of st)pn[k]=!0;let Ae=null;if(p.type==="branding")Ae=ye`<${ja}
      branding=${K}
      onSaved=${(k)=>ae(Se(k))}
    />`;else if(p.type==="update")Ae=ye`<${Ha} />`;else if(p.type==="rec-settings")Ae=ye`<${Aa}
      streams=${st}
      onSaved=${()=>{ne(),ue((k)=>k+1)}}
    />`;else if(p.type==="rec")Ae=ye`<${Ra}
      streams=${st}
      streamsReady=${_}
      initialCamera=${p.camera||""}
      initialDate=${p.date||""}
      recVersion=${X}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(p.type==="cam"){if(We)Ae=ye`<${Pa}
        key=${We.id}
        camera=${We}
        hasPtz=${u.ptz.has(We.name)}
        hasDiag=${u.diag.has(We.name)}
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
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${c.length===0}>
        ${c.map((k)=>ye`<${Rt}
            key=${k.id}
            camera=${k}
            hasPtz=${u.ptz.has(k.name)}
            hasDiag=${u.diag.has(k.name)}
            recording=${!!(d.cameras&&d.cameras[k.name]&&d.cameras[k.name].state==="recording")}
            paused=${D}
            onOpen=${(B)=>{location.hash=`#/cam/${B}`}}
            onEdit=${J}
            onDelete=${cn}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||c.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${fe}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>R()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return ye`<${me.Provider} value=${Ga}>
    ${dn}
    <div class="app-shell">
      <${ea}
        empty=${_&&c.length===0}
        auth=${un}
        theme=${Y}
        routeType=${p.type}
        brandName=${K.name}
        brandLabel=${K.label}
        onToggleTheme=${U}
        onHome=${()=>{location.hash=""}}
        onScan=${fe}
        onAdd=${()=>R()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")E({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")E({type:"branding"});else location.hash="#/tampilan"}}
        onUpdate=${Q?()=>{if(location.hash==="#/pembaruan")E({type:"update"});else location.hash="#/pembaruan"}:void 0}
        updateBadge=${oe}
        onPassword=${()=>C({type:"password"})}
        onLogout=${S}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!h}>${h}</div>
        ${Ae}
      </div>
    ${v&&v.type==="scan"&&ye`<${Ba}
      scan=${H}
      onScan=${ee}
      onClose=${()=>C(null)}
      onAdd=${(k)=>C({type:"add",prefill:k,fromScan:!0})}
    />`}
    ${v&&(v.type==="add"||v.type==="edit")&&ye`<${Ma}
      key=${v.type==="edit"?`edit:${v.name}`:"add"}
      mode=${v.type==="edit"?"edit":"add"}
      editName=${v.type==="edit"?v.name:void 0}
      editMeta=${v.type==="edit"?{vendor:u.vendor[v.name]||"",serial:u.serial[v.name]||""}:void 0}
      prefill=${v.type==="add"?v.prefill:void 0}
      streams=${pn}
      onClose=${Be}
      onSaved=${async(k)=>{C(null),await za(k)}}
      onRenamed=${Ge}
    />`}
    ${v&&v.type==="password"&&ye`<${Ia}
      hasPassword=${!!un.hasPassword}
      onClose=${()=>C(null)}
      onSaved=${()=>t((k)=>k?Object.assign({},k,{hasPassword:!0}):k)}
    />`}
    ${x&&ye`<${Wn}
      title=${x.title}
      body=${x.body}
      okText=${x.ok}
      onClose=${qe}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!I}>${I}</div>
    </div>
  <//>`}function hr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}hr();var Ua=document.getElementById("root");if(Ua)xn(ye`<${fr} />`,Ua);})();
