(()=>{var Z,un,Aa,Ie,Dt,it,dn,rt,pn,Ot,It,mn,Xe=Symbol.for("pv"),lt={},ct=[],Oa=/^m(i|n|o|s|text|space)$/,gn=Array.isArray,jt=ct.slice,je=Object.assign;function Oe(e){e&&e.parentNode&&e.remove()}function J(e,t,n){var r,s,a,o={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:o[a]=t[a];return l>2&&(o.children=l>3?jt.call(arguments,2):n),Ge(e,o,r,s,null)}function Ge(e,t,n,r,s){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Xe,__v:s||++un,__i:-1,__u:0};return!s&&Z.vnode&&Z.vnode(a),a}function Te(e){return e.children}function ot(e,t){this.props=e,this.context=t,this.__g=0}function He(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&He(e.__,e.__i+1)}function At(e){(8&e.__g||(e.__g|=8,Ie.push(e),it++))&&Dt==Z.debounceRendering||((Dt=Z.debounceRendering)||queueMicrotask)(fn)}function fn(){try{for(var e,t,n,r,s,a,o,l=1;Ie.length;)if(Z.__k&&Z.__k(),Ie.length>l&&Ie.sort(dn),e=Ie.shift(),l=Ie.length,e&&8&e.__g&&(s=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=je({constructor:Xe},t)).__v=t.__v+1,Z.vnode&&Z.vnode(n),Ht(s,n,t,e.__n,s.namespaceURI,32&t.__u?[r]:null,a,r||He(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,kn(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(u){return u&&(n.__e=u.__e)})}finally{(it=Ie.length)&&(Dt||queueMicrotask)(fn)}}function hn(e,t,n,r,s,a,o,l,u,v,c){var y,m,i,h,w,d,S,x=r.__k||ct;for(gn(t)||(t=[t]),u=ja(n,t,x,u,d=t.length),y=0;y<d;y++)(i=n.__k[y])!=null&&(m=~i.__i&&x[i.__i]||lt,i.__i=y,S=Ht(e,i,m,s,a,o,l,u,v,c),h=i.__e,(m.ref!=i.ref||8&m.__u)&&(m.ref&&Nt(m.ref,null,i,m),i.ref&&c.push(i.ref,i.__c||h,i)),w=w||h,!(4&i.__u)||i.__v&&u&&u==m.__e&&typeof i.type=="function"?typeof i.type=="function"&&S!==void 0?u=S:h&&(u=h.nextSibling):u=vn(i,u,e,!m.__v),m.__&&(m.__=m.__e=null),i.__u&=-21);return n.__e=w,u}function ja(e,t,n,r,s){var a,o,l,u,v,c,y,m,i,h=n.length,w=h,d=0,S=0,x=e.__k=Array(s);for(a=0;a<s;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[a]=Ge(null,o):gn(o)?o=x[a]=Ge(Te,{children:o}):o.constructor===Xe&&o.__b?o=x[a]=Ge(o.type,o.props,o.key,o.ref,o.__v):x[a]=o,u=a+d,o.__=e,o.__b=e.__b+1,l=null,~(v=o.__i=Ha(o,n,u,w))&&(w--,(l=n[v])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,v==u-1?d--:v==u+1?d++:v!=u&&(v>u?d--:d++,S=1)):(~v||(s>h?d--:s<h&&d++),typeof o.type!="function"&&(o.__u|=4))):x[a]=null;if(S){for(c=[],y=[],a=0;a<s;a++)if((o=x[a])&&16&o.__u){for(d=0,m=c.length;d<m;)c[i=d+m>>1]<o.__i?d=i+1:m=i;c[d]=o.__i,y[a]=d+1}for(d=c.length;a--;)y[a]&&(y[a]==d?d--:x[a].__u|=4)}if(w)for(a=0;a<h;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=He(l)),Ft(l,l));return r}function vn(e,t,n,r){var s,a,o,l,u;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(o=s[a])&&(o.__=e,t=vn(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=He(e))&&!t.parentNode&&(t=null),l=e.__e,u=t;u&&u.nodeType==8;)u=u.nextSibling;for(l!=u&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Ha(e,t,n,r){var s,{key:a,type:o}=e,l=t[n],u=l&&!(2&l.__u);if(l===null&&a==null||u&&a==l.key&&o==l.type)return n;if(r>(u?1:0)){for(s=n-1;s>=0;s--)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s;for(s=n+1;s<t.length;s++)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s}return-1}function cn(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function at(e,t,n,r,s){var a,o;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||cn(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||cn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(o=It[t]||(It[t]=Na(t)),(e.__a||(e.__a={}))[t]=Ot,a=t!=(t=t.replace(pn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Na(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[rt]==null)t[rt]=Ot++;else if(t[rt]<this.__a[e])return;return n(Z.event?Z.event(t):t)}}}function Ht(e,t,n,r,s,a,o,l,u,v){var c,y,m,i,h,w,d,S,x,T,b,C,A,P,p,_,R,F,M=t.type;if(t.constructor!==Xe)return null;128&n.__u&&(u=32&n.__u,c=n.__c.__z)&&(t.__u|=u,y=a=[],c.nodeType==8?l=st(c,a):a.push(c),l=a[0]||l),(c=Z.__b)&&c(t);e:if(typeof M=="function"){m=o.length;try{if(S=t.props,x=(c=M.prototype)&&c.render,T=(c=M.contextType)&&r[c.__c],b=c?T?T.props.value:c.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(x?t.__c=i=new M(S,b):(t.__c=i=new ot(S,b),i.constructor=M,i.render=Ua),T&&T.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),x&&(i.__s||(i.__s=i.state),M.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=je({},i.__s)),je(i.__s,M.getDerivedStateFromProps(S,i.__s)))),h=i.props,w=i.state,i.__v=t,n.__c){if(S!==h&&x&&!M.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(S,b),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(S,i.__s,b)===!1){t.__v!=n.__v&&(i.props=S,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(D){D&&(D.__=t)}),ct.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&o.push(i),l=He(n);break e}i.componentWillUpdate&&i.componentWillUpdate(S,i.__s,b),x&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,w,d)})}else x&&!M.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),x&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=b,i.props=S,i.__P=e,i.__g&=-5,C=Z.__r,A=x?1:25;do i.__g&=-9,C&&C(t),c=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--A);x&&(ct.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=je({},r,i.getChildContext())),x&&n.__c&&i.getSnapshotBeforeUpdate&&(d=i.getSnapshotBeforeUpdate(h,w)),P=c&&c.type===Te&&c.key==null?c.props.children:c,S.__P&&(c=l,s=(e=S.__P).namespaceURI,u=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(D){D&&Ft(D,D)}),n.__k=null),l=n.__k&&He(n,0)),l=hn(e,P,t,n,r,s,a,o,l,u,v),S.__P&&(t.__e=null,l=c),t.__u&=-161,y&&y.some(Oe),i.__h.length&&o.push(i),1&i.__g&&(i.__g&=-4)}catch(D){if(o.length=m,t.__v=null,u||a)if(D&&D.then){if(t.__u|=128|u,a){for(~(R=a.indexOf(l||void 0))||(R=a.length);(F=a[R-1])&&F.nodeType==8;)R--;for(;R<a.length;R++)if(F=a[R])if(a[R]=null,p){if(F==_)break}else{if(F.nodeType!=8)break;F.data.startsWith("$s")&&(_=st(p=F))}}if(!p){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;p=l}(c=st(p=t.__c.__z||(t.__c.__z=p)))?(t.__e=p,l=c):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Oe);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(q){q&&(q.__=t)}),D&&D.then||bn(t),(c=n.__c)&&c.__v!=t&&((t.__c=c).__v=t),Z.__e(D,t,n)}}else l=t.__e=Fa(n.__e,t,n,r,s,a,o,u,v,e);return(c=Z.diffed)&&c(t),l}function st(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function bn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(bn))}function kn(e,t,n){for(var r=0;r<n.length;)Nt(n[r++],n[r++],n[r++]);Z.__c&&Z.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){Z.__e(a,s.__v)}})}function Fa(e,t,n,r,s,a,o,l,u,v){var c,y,m,i,h,w,d,S,x=n.props||lt,{props:T,type:b}=t;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(c=0;c<a.length;c++)if((h=a[c])&&(b?h.localName==b:h.nodeType==3)){e=h,a[c]=null;break}}if(!e){if(S=v.ownerDocument||document,!b)return S.createTextNode(T);e=S.createElementNS(s,b,T.is?T:v),l&&(Z.__m&&Z.__m(t,a),l=!1),a=null}if(b){if(v=b=="template"&&e.content||e,a=b=="textarea"&&T.defaultValue!=null?null:a&&jt.call(v.childNodes),!l&&a)for(x={},c=0;c<e.attributes.length;c++)x[(h=e.attributes[c]).name]=h.value;for(c in x)h=x[c],c=="dangerouslySetInnerHTML"?m=h:c=="children"||(c in T)||c=="value"&&("defaultValue"in T)||c=="checked"&&("defaultChecked"in T)||at(e,c,null,h,s);for(c in T)h=T[c],c=="children"?i=h:c=="dangerouslySetInnerHTML"?y=h:c=="value"?w=h:c=="checked"?d=h:l&&typeof h!="function"||x[c]===h||at(e,c,h,x[c],s);y?(l||m&&(y.__html==m.__html||y.__html==e.innerHTML)||(e.innerHTML=y.__html),t.__k=[]):(m&&(e.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Oa.test(b))&&(s="http://www.w3.org/1999/xhtml"),hn(v,i,t,n,r,s,a,o,a?a[0]:n.__k&&He(n,0),l,u),a&&a.some(Oe)),l&&b!="textarea"||(c="value",b=="progress"&&w==null?e.removeAttribute(c):w==null||w===e[c]&&(b!="progress"||w)||at(e,c,w,x[c],s),c="checked",d!=null&&d!=e[c]&&at(e,c,d,x[c],s))}else x===T||l&&e.data==T||(e.data=T);return e}function Nt(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){Z.__e(s,n)}}function Ft(e,t,n){var r,s,a,o;if(Z.unmount&&Z.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||Nt(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Z.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ft(r[o],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(s=st(r,a=[]))&&(r==e.__e&&a.some(Oe),Oe(s),Oe(r)),Oe(e.__e)),e.__e=e.__c=e.__=null}function Ua(e,t,n){return this.constructor(e,n)}function yn(e,t){var n,r,s,a;Z.__&&Z.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ge(Te,{children:[e]}),s=[],a=[],Ht(t,t.__k,r||lt,lt,t.namespaceURI,r?null:t.firstChild?jt.call(t.childNodes):null,s,r?r.__e:t.firstChild,n,a),kn(s,t.__k,a),t.__k.props.children=null}function _n(e){function t(n){var r,s;return this.getChildContext||(r=new Set,(s={})[t.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(o){o.__g|=4,At(o)})},this.sub=function(a){r.add(a);var o=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),o&&o.call(a)}}),n.children}return t.__c="__cC"+mn++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function za(e){return e.children}function $n(e,t){return Ge(za,{__P:t,children:e})}Z={__e:function(e,t,n,r){for(var s,a,o;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,r||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(l){e=l}}throw it=0,e}},un=0,Aa=function(e){return e!=null&&e.constructor===Xe},ot.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=je({},this.state)),typeof e=="function"&&(e=e(je({},n),this.props)),e&&(je(n,e),this.__v&&(t&&this.__k.push(t),At(this)))},ot.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),At(this))},ot.prototype.render=Te,Ie=[],it=0,dn=function(e,t){return e.__v.__b-t.__v.__b},rt=Symbol(),pn=/(PointerCapture)$|Capture$/i,Ot=0,It={},mn=0;var Pn,be,wn,Ut=Object.is,Ze=0,Rn=[],ut=[],me=Z,{__r:xn,diffed:Sn,__c:En,unmount:Cn}=me;function dt(e){var t=Pn++;me.__h&&me.__h(be,t,Ze||e),Ze=0;var n=be.__H||(be.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function f(e){return Ze=1,Ga(Dn,e)}function Ga(e,t,n){var r,s=dt(2);return s.t=e,s.__c||(s.__=[n?n(t):Dn(void 0,t),function(a){var o=(s.__N||s.__)[0],l=s.t(o,a);Ut(o,l)||(s.__N=[l,s.__[1]],s.__c.setState({}))}],s.__c=be,be.__f||(be.__f=!0,be.shouldComponentUpdate=(r=be.shouldComponentUpdate,function(a,o,l){var u=this.__H;if(!u)return!0;var v=!1,c=this.props!=a;if(u.__.some(function(m){m.__N&&(v=!0,Ut(m.__[0],m.__N[0])||(c=!0))}),r){var y=r.call(this,a,o,l);return v?y||c:y}return!v||c}))),s.__}function H(e,t){var n=dt(3);!me.__s&&Bn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,be.__H.__h.push(n))}function j(e){return Ze=5,pt(function(){return{current:e}},[])}function pt(e,t){var n=dt(7);return Bn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Qe(e,t){return Ze=8,pt(function(){return e},t)}function ke(e){var t=be.context[e.__c],n=dt(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(be)),t.props.value):e.__}function Ln(e){for(var t,n=[],r=function(){try{Ye(t)}catch(s){e?me.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=ut.shift();)r();ut=n}function Ka(){var e;do for(Ln(1);e=Rn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ye),t.__h.some(zt),t.__h=[]}catch(n){t.__h=[],me.__e(n,e.__v)}}while(ut.length)}me.__k=Ln,me.__r=function(e){xn&&xn(e);var t=e.__c,n=t.__H;n&&(be==t?t.__h=[]:(n.__h.some(Ye),n.__h.some(zt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),be=t,Pn=0},me.diffed=function(e){Sn&&Sn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Tn(Rn.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),be=null},me.__c=function(e,t){t.some(function(n){try{n.__h.some(Ye),n.__h=n.__h.filter(function(r){return!r.__||zt(r)})}catch(r){n.__h=[function(){throw r}]}}),En&&En(e,t)},me.unmount=function(e){Cn&&Cn(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,Tn(ut.push(s))}else Ye(s)}catch(a){t=a}}),r.__H=void 0,t&&me.__e(t,r.__v))};var Mn=typeof requestAnimationFrame=="function";function Va(e){var t=function(){clearTimeout(n),Mn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Mn&&requestAnimationFrame(t)}function Tn(e){e!=1&&wn==me.requestAnimationFrame||((wn=me.requestAnimationFrame)||Va)(Ka)}function Ye(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function zt(e){e.__c=e.__()}function Bn(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Ut(n,e[r])})}function Dn(e,t){return typeof t=="function"?t(e):t}var An=function(e,t,n,r){var s;t[0]=0;for(var a=1;a<t.length;a++){var o=t[a++],l=t[a]?(t[0]|=o?1:2,n[t[a++]]):t[++a];o===3?r[0]=l:o===4?r[1]=Object.assign(r[1]||{},l):o===5?(r[1]=r[1]||{})[t[++a]]=l:o===6?r[1][t[++a]]+=l+"":o?(s=e.apply(l,An(e,l,n,["",null])),r.push(s),l[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):r.push(l)}return r},In=new Map;function W(e){var t=In.get(this);return t||(t=new Map,In.set(this,t)),(t=An(this,t.get(e)||(t.set(e,t=function(n){for(var r,s,a=1,o="",l="",u=[0],v=function(m){a===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,m,o):a===3&&(m||o)?(u.push(3,m,o),a=2):a===2&&o==="..."&&m?u.push(4,m,0):a===2&&o&&!m?u.push(5,0,!0,o):a>=5&&((o||!m&&a===5)&&(u.push(a,0,o,s),a=6),m&&(u.push(a,m,0,s),a=6)),o=""},c=0;c<n.length;c++){c&&(a===1&&v(),v(c));for(var y=0;y<n[c].length;y++)r=n[c][y],a===1?r==="<"?(v(),u=[u],a=3):o+=r:a===4?o==="--"&&r===">"?(a=1,o=""):o=r+o[0]:l?r===l?l="":o+=r:r==='"'||r==="'"?l=r:r===">"?(v(),a=1):a&&(r==="="?(a=5,s=o,o=""):r==="/"&&(a<5||n[c][y+1]===">")?(v(),a===3&&(u=u[0]),a=u,(u=u[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(v(),a=2):o+=r),a===3&&o==="!--"&&(a=4,u=u[0])}return v(),u}(e)),t),arguments,[])).length>1?t:t[0]}var ve=_n({toast:()=>{},askConfirm:async()=>!1});var N=W.bind(J),mt="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Se(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Pe(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function Fn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Un(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function et(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function gt(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{Un(n.call(t))}catch(a){}return}let s=t.tagName==="VIDEO"?t:t.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(a){}}function ft(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Un(t.call(e))}catch(n){}}var On={brand:N`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:N`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:N`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`},jn={soundOff:N`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function z({name:e}){if(On[e])return On[e];if(jn[e])return jn[e];return null}function ht(){return N`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ne=[],Hn=!1,qa='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function zn(e){if(!e)return[];return Array.from(e.querySelectorAll(qa)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function Wa(){if(Hn)return;Hn=!0,document.addEventListener("keydown",(e)=>{if(!Ne.length)return;let t=Ne[Ne.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=zn(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],s=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(a===s||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function Re({onClose:e,className:t,labelledBy:n,children:r}){let s=j(e);s.current=e;let a=j(null);return H(()=>{Wa();let o=document.activeElement,l={onClose:()=>s.current&&s.current(),card:a.current};Ne.push(l),document.body.classList.add("modal-open");let u=a.current;if(u&&(!document.activeElement||!u.contains(document.activeElement))){let v=zn(u)[0];if(v)v.focus();else u.focus()}return()=>{let v=Ne.indexOf(l);if(v>=0)Ne.splice(v,1);if(!Ne.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),N`<div
    class="modal-backdrop"
    onMouseDown=${(o)=>{if(o.target===o.currentTarget)e()}}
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
  </div>`}function vt({value:e,options:t,onChange:n,invalid:r,ariaLabel:s}){let[a,o]=f(!1),l=j(null),u=j(null),v=j(null),c=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return H(()=>{if(!a)return;let m=l.current,i=(d)=>{if(m&&!m.contains(d.target))o(!1)},h=(d)=>{if(d.key==="Escape"){if(o(!1),d.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(mt,i),document.addEventListener("keydown",h,!0);let w=u.current;if(w){let d=w.querySelector(".select-opt.active")||w.querySelector(".select-opt");if(d)d.focus()}return()=>{document.removeEventListener(mt,i),document.removeEventListener("keydown",h,!0)}},[a]),N`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!a){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let i=u.current;if(!i)return;let h=Array.from(i.querySelectorAll(".select-opt"));if(!h.length)return;let w=h.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),h[(w+1)%h.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),h[(w-1+h.length)%h.length].focus();else if(m.key==="Home")m.preventDefault(),h[0].focus();else if(m.key==="End")m.preventDefault(),h[h.length-1].focus();else if(m.key==="Tab")o(!1)}}>
    <button
      ref=${v}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${s||c.label}
      onClick=${()=>o(!a)}
    >
      <span class="select-label">${c.label}</span>
      <span class="select-caret" aria-hidden="true"><${z} name="chevron" /></span>
    </button>
    ${a&&N`<ul class="select-menu" role="listbox" ref=${u}>
      ${t.map((m)=>N`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(n(m.value),o(!1),v.current)v.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var Nn=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],Ja=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function bt({value:e,onChange:t,ariaLabel:n}){let[r,s]=f(!1),[a,o]=f(new Date),[l,u]=f({left:8,top:8}),v=j(null),c=j(null),y=j(null),m=(C)=>{let[A,P,p]=C.split("-");return`${p}/${P}/${A}`},i=()=>{if(r){s(!1);return}if(e){let[R,F]=e.split("-").map(Number);o(new Date(R,F-1,1))}else o(new Date);let C=y.current.getBoundingClientRect(),A=268,P=Math.min(Math.max(8,C.left),window.innerWidth-A-8),p=320,_=C.bottom+6+p>window.innerHeight-8?Math.max(8,C.top-p-6):C.bottom+6;u({left:P,top:_}),s(!0)},h=(C)=>{if(s(!1),t)t(C)};H(()=>{if(!r)return;let C=(P)=>{let p=v.current,_=c.current;if(p&&p.contains(P.target))return;if(_&&_.contains(P.target))return;s(!1)},A=(P)=>{if(P.key==="Escape")s(!1),P.stopPropagation()};return document.addEventListener(mt,C),document.addEventListener("keydown",A,!0),()=>{document.removeEventListener(mt,C),document.removeEventListener("keydown",A,!0)}},[r]);let w=a.getFullYear(),d=a.getMonth(),S=new Date(w,d,1).getDay(),x=new Date(w,d+1,0).getDate(),T=Se(),b=[];for(let C=0;C<S;C++)b.push(N`<span key=${"e"+C}></span>`);for(let C=1;C<=x;C++){let A=`${w}-${String(d+1).padStart(2,"0")}-${String(C).padStart(2,"0")}`;b.push(N`<button
      key=${A}
      type="button"
      class=${"date-day"+(A===T?" today":"")+(A===e?" selected":"")}
      aria-label=${`${C} ${Nn[d]} ${w}`}
      aria-current=${A===e?"date":null}
      onClick=${()=>h(A)}
    >
      ${String(C)}
    </button>`)}return N`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${y}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?m(e):"Pilih tanggal"}</span>
      <${z} name="calendar" />
    </button>
    ${r&&$n(N`<div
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
            onClick=${()=>o(new Date(w,d-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${Nn[d]} ${w}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>o(new Date(w,d+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${Ja.map((C)=>N`<span key=${C} class="date-dow">${C}</span>`)}
          ${b}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>h(Se())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Gn({title:e,body:t,okText:n,onClose:r}){return N`<${Re} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var yt={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},_t="#EFF1EE";var Gt=24,Kt=40;function Ee(e){let t=e||{};return{name:(t.name||yt.name).trim()||yt.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function Xa(e){let t=Ee(e);return t.label?`${t.name} · ${t.label}`:t.name}function Vt(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Kn(e){let t=Ee(e),n=[`--brand-bg-color:${t.backgroundColor||"#EFF1EE"}`],r=Vt(t);if(r)n.push(`--brand-bg-image:url("${r}")`);return n.join(";")}function kt(e,t,n){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",n)}function Vn(e){let t=Ee(e),n=Xa(t);document.title=n,kt("name","apple-mobile-web-app-title",t.name),kt("property","og:site_name",t.name),kt("property","og:title",`${n} — Pantau kamera rumah`),kt("name","twitter:title",`${n} — Pantau kamera rumah`)}function Ya(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error("Gambar tidak bisa dibaca.")),r.src=e})}function Za(e,t){return new Promise((n)=>{if(typeof e.toBlob!=="function"){n(null);return}e.toBlob((r)=>n(r),"image/jpeg",t)})}async function qn(e,t){let n=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(n)&&!((!n||n==="application/octet-stream")&&r))throw Error("Format gambar harus JPG, PNG, atau WebP.");if(!e.size)throw Error("Gambar kosong.");let s=URL.createObjectURL(e);try{let a=await Ya(s),o=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!o||!l)throw Error("Gambar tidak bisa dibaca.");let u=document.createElement("canvas"),v=u.getContext("2d");if(!v){if(e.size<=2097152)return e;throw Error("Gambar terlalu besar. Pilih gambar lain.")}let c=Math.min(1,1920/Math.max(o,l));u.width=Math.max(1,Math.round(o*c)),u.height=Math.max(1,Math.round(l*c));let y=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#EFF1EE";v.fillStyle=y,v.fillRect(0,0,u.width,u.height),v.drawImage(a,0,0,u.width,u.height);for(let m of[0.86,0.74,0.62]){let i=await Za(u,m);if(i&&i.size>0&&i.size<=2097152)return i}if(e.size<=2097152)return e;throw Error("Gambar terlalu besar setelah diperkecil. Pilih gambar lain.")}finally{URL.revokeObjectURL(s)}}var Wn=W.bind(J);function Jn({mode:e,onAuth:t,branding:n}){let r=Ee(n),[s,a]=f(""),[o,l]=f(""),[u,v]=f(!1),[c,y]=f(""),[m,i]=f(!1),h=j(null);H(()=>{if(a(""),l(""),v(!1),y(""),h.current)h.current.focus()},[e]);let w=async(S)=>{if(S.preventDefault(),y(""),e==="setup"){if(s.length<6){y("Kata sandi minimal 6 karakter.");return}if(s!==o){y("Kata sandi tidak sama.");return}}else if(!s){y("Kata sandi belum diisi.");return}i(!0);try{let x=await t(e,s);if(x)y(x||"Gagal masuk.")}finally{i(!1)}},d=e==="setup";return Wn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${w}>
      <div class="brand" title=${r.label?`${r.name} · ${r.label}`:r.name}>
        <${z} name="brand" />
        <span class="brand-text">
          <h1>${r.name}</h1>
          ${r.label&&Wn`<span class="brand-label">${r.label}</span>`}
        </span>
      </div>
      <h2 id="authTitle">${d?"Buat kata sandi":"Masuk"}</h2>
      <p id="authSub" class="auth-sub">
        ${d?"Kata sandi ini dipakai untuk membuka aplikasi.":"Masukkan kata sandi untuk membuka aplikasi."}
      </p>
      <label class="auth-field">
        Kata sandi
        <span class="pass-wrap">
          <input
            ref=${h}
            id="authPass"
            name="password"
            type=${u?"text":"password"}
            autocomplete=${d?"new-password":"current-password"}
            required
            value=${s}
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
            <${ht} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!d}>
        Ulangi kata sandi
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${o}
          onInput=${(S)=>l(S.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${m}>
        ${d?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${c}</p>
    </form>
  </div>`}var qt=W.bind(J);function Xn({empty:e,auth:t,theme:n,routeType:r,brandName:s,brandLabel:a,onToggleTheme:o,onHome:l,onScan:u,onAdd:v,onRecordings:c,onRecordingSettings:y,onBranding:m,onPassword:i,onLogout:h}){let w=n==="dark",[d,S]=f(!1);H(()=>{if(document.body.classList.toggle("nav-open",d),!d)return;let p=(_)=>{if(_.key==="Escape")S(!1)};return document.addEventListener("keydown",p),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",p)}},[d]),H(()=>{if(typeof window>"u"||typeof document>"u")return;let p=!1,_=0,R=0,F=(q)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let K=q.touches[0];if(!K)return;if(!d&&K.clientX>24)return;p=!0,_=K.clientX,R=K.clientY},M=(q)=>{if(!p)return;p=!1;let K=q.changedTouches[0];if(!K)return;let ie=K.clientX-_,X=K.clientY-R;if(Math.abs(X)>50||Math.abs(ie)<Math.abs(X)*1.5)return;if(!d&&ie>=60)S(!0);else if(d&&ie<=-60)S(!1)},D=()=>{p=!1};return document.addEventListener("touchstart",F,{passive:!0}),document.addEventListener("touchend",M,{passive:!0}),document.addEventListener("touchcancel",D,{passive:!0}),()=>{document.removeEventListener("touchstart",F),document.removeEventListener("touchend",M),document.removeEventListener("touchcancel",D)}},[d]);let x=(p)=>()=>{S(!1),p()},T=r==="live"||r==="cam",b=r==="rec",C=r==="rec-settings",A=r==="branding",P=a?`${s} · ${a}`:s;return qt`<${Te}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(d)}
        onClick=${()=>S(!0)}
      >
        <${z} name="menu" />
      </button>
      <div class="brand" title=${P}>
        <${z} name="brand" />
        <span class="brand-text">
          <h1>${s}</h1>
          ${a&&qt`<span class="brand-label">${a}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!d} onClick=${()=>S(!1)}></div>
    <aside class=${"sidebar"+(d?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand" title=${P}>
          <${z} name="brand" />
          <span class="brand-text">
            <h1>${s}</h1>
            ${a&&qt`<span class="brand-label">${a}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label="Tutup menu"
          title="Tutup menu"
          onClick=${()=>S(!1)}
        >
          <${z} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label="Pantau">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(T?" active":"")}
          aria-current=${T?"page":"false"}
          title="Live"
          onClick=${x(l)}
        >
          <${z} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(b?" active":"")}
          aria-current=${b?"page":"false"}
          title="Rekaman"
          onClick=${x(c)}
        >
          <${z} name="recordings" />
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
          onClick=${x(u)}
        >
          <${z} name="scan" />
          <span class="side-label">Pindai</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label="Tambah kamera"
          title="Tambah kamera"
          onClick=${x(v)}
        >
          <${z} name="add" />
          <span class="side-label">Tambah</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label="Aplikasi">
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(A?" active":"")}
          aria-current=${A?"page":"false"}
          aria-label="Tampilan aplikasi"
          title="Tampilan aplikasi"
          onClick=${x(m)}
        >
          <${z} name="appearance" />
          <span class="side-label">Tampilan</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(C?" active":"")}
          aria-current=${C?"page":"false"}
          aria-label="Setelan rekaman"
          title="Setelan rekaman"
          onClick=${x(y)}
        >
          <${z} name="settings" />
          <span class="side-label">Setelan<span class="side-label-extra"> rekaman</span></span>
        </button>
      </nav>
      <div class="side-foot">
        <button
          id="passBtn"
          type="button"
          class="logout-btn"
          aria-label="Ubah kata sandi"
          title="Ubah kata sandi"
          hidden=${!t.canChangePassword}
          onClick=${x(i)}
        >
          <${z} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label="Keluar"
          title="Keluar"
          hidden=${!t.protected}
          onClick=${x(h)}
        >
          <${z} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(w)}
          aria-label=${w?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${w?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${o}
        >
          <${z} name="sun" />
          <${z} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Qa=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,er=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",tt=new URLSearchParams(location.search).get("mode")||(Qa||!er?"hls":"mse");function Yn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function tr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Zn(e,t,n){let r=!1,s=!1,a=null,o=null,l=()=>{},u=setTimeout(()=>{if(!s)m("Tidak ada video.")},tt==="hls"?15000:12000),v=(i,h,w)=>{if(n)n(i,h,w)};v("","Menghubungkan","Menghubungkan…");let c=()=>{if(s||r)return;s=!0,clearTimeout(u),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let y=()=>{if(r)return;r=!0,clearTimeout(u);try{if(o)o.close()}catch(i){}try{if(a)a.close()}catch(i){}l()},m=(i)=>{if(r)return;r=!0,clearTimeout(u),v("error","Gagal",tr(i||"Gagal memuat video."));try{if(o)o.close()}catch(h){}try{if(a)a.close()}catch(h){}l()};if(tt==="mse"){let i=t();o=new WebSocket(Yn(i)),o.binaryType="arraybuffer";let h="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,w=new h;e.src=URL.createObjectURL(w);let d=null,S=!1,x=0,T=[],b=()=>{if(!d||d.updating||!T.length||r)return;let P=T.shift();x-=P.byteLength;try{d.appendBuffer(P)}catch(p){if(p.name==="QuotaExceededError")if(T.unshift(P),x+=P.byteLength,e.buffered.length)try{d.remove(0,Math.max(0,e.currentTime-10))}catch(R){}else m("Video tersendat.");else m(p.message||"Gagal memutar video.")}},C=()=>{if(!d||d.updating||r)return;let P=e.buffered;if(!P.length)return;let p=e.currentTime-15;if(p>P.start(0)+5)try{d.remove(P.start(0),p)}catch(_){}},A=()=>{if(S||o.readyState!==1||w.readyState!=="open")return;S=!0;let P=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((p)=>h.isTypeSupported(`video/mp4; codecs="${p}"`));o.send(JSON.stringify({type:"mse",value:P.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},w.addEventListener("sourceopen",A,{once:!0}),o.onopen=A,o.onmessage=(P)=>{if(r)return;if(typeof P.data==="string"){let p;try{p=JSON.parse(P.data)}catch(_){return}if(p.type==="error")m(p.value||"Gagal memuat video.");else if(p.type==="mse")try{d=w.addSourceBuffer(p.value),d.mode="segments",d.addEventListener("updateend",()=>{if(r)return;let _=e.buffered;if(_.length){let R=_.end(_.length-1);if(Math.abs(e.currentTime-R)>1.5)e.currentTime=Math.max(0,R-0.2)}C(),b()}),e.play().catch(()=>{}),b()}catch(_){m(_.message||"Browser tidak mendukung pemutaran video ini.")}}else{let p=new Uint8Array(P.data);if(T.push(p),x+=p.byteLength,T.length>240||x>8388608)T.splice(0,Math.floor(T.length/2)),x=T.reduce((_,R)=>_+R.byteLength,0);b()}}}else if(tt==="hls")e.onerror=()=>m("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();o=new WebSocket(Yn(i)),o.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let h=typeof a.addTransceiver==="function";if(h){let w=new MediaStream,d=a.addTransceiver("video",{direction:"recvonly"});w.addTrack(d.receiver.track);let S=a.addTransceiver("audio",{direction:"recvonly"});w.addTrack(S.receiver.track),e.srcObject=w}else a.onaddstream=(w)=>{e.srcObject=w.stream};o.onopen=async()=>{try{a.onicecandidate=(d)=>{if(d.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:d.candidate.candidate}))};let w=h?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(w),o.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(w){m("Gagal menghubungkan.")}},o.onmessage=async(w)=>{try{let d=JSON.parse(w.data);if(d.type==="webrtc/candidate")await a.addIceCandidate({candidate:d.value,sdpMid:"0"});else if(d.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:d.value});else if(d.type==="error")m(d.value||"Gagal memuat video.")}catch(d){}}}if(o)o.onclose=()=>m("Koneksi terputus."),o.onerror=()=>m("Gagal menghubungkan.");return y}var nr=W.bind(J);function $t({videoRef:e,streamKey:t,getName:n,paused:r,onState:s,retry:a,style:o,ariaLabel:l,muted:u}){let v=j(n);v.current=n;let c=j(s);c.current=s;let y=j(u!==!1);return y.current=u!==!1,H(()=>{let m=e.current;if(m)m.muted=u!==!1},[u]),H(()=>{let m=e.current;if(!m||r)return;m.muted=y.current;let i=Zn(m,()=>v.current(),(h,w,d)=>{if(c.current)c.current(h,w,d)});return()=>{i()}},[t,r,a]),nr`<video ref=${e} autoplay playsinline style=${o} aria-label=${l}></video>`}var Wt=null;function Jt(e){Wt=e}async function Xt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function Qn(e,t){let n=await Xt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Wt)Wt()}return n}async function re(e,t){let n=await Qn(e,t),r={};try{r=await n.json()}catch(s){}if(!n.ok){let s=n.status===502||n.status===503||n.status===504?"Server tidak bisa dihubungi lewat tunnel. Coba lagi.":`HTTP ${n.status}`,a=Error(r.error||s);throw a.status=n.status,a}return r}var Yt=()=>Xt("/api/auth/status").then((e)=>e.json()),ea=(e)=>re("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),ta=(e)=>re("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),na=()=>Xt("/api/auth/logout",{method:"POST"}).catch(()=>{}),aa=(e,t,n=!1)=>re("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:n})}),ra=()=>re("/api/streams"),oa=()=>re("/api/meta"),sa=()=>re("/api/scan"),ia=(e)=>re("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Zt=(e)=>Qn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),la=(e)=>re("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ca=(e,t,n,r)=>re("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:n,serial:r})}),ua=(e)=>re("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var da=()=>re("/api/branding",{cache:"no-store"}),pa=(e)=>re("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ma=()=>re("/api/branding",{method:"DELETE"}),ga=()=>re("/api/branding/background",{method:"DELETE"}),fa=(e,t="image/jpeg")=>re("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Qt=()=>re("/api/recordings/settings"),en=(e)=>re("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ha=()=>re("/api/recordings/status");function wt(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var xt=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return re("/api/recordings?"+n.toString())},St=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),va=(e,t,n,r=4)=>re("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),ba=(e)=>re("/api/fs/dirs?path="+encodeURIComponent(e||"")),ka=(e,t)=>re("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Et(e,t,n){let r=await Qt(),s=new Set(e.concat([t])),a=new Set(r.cameras===null?s:r.cameras);if(n)a.add(t);else a.delete(t);let o=Array.from(s).every((l)=>a.has(l))?null:Array.from(a);return en(Object.assign({},r,{cameras:o}))}var Ct=W.bind(J),Le="PointerEvent"in window;function Mt({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:s,onOpen:a,onEdit:o,onDelete:l}){let{toast:u,askConfirm:v}=ke(ve),c=j(null),y=j(null),m=j(null),i=j(e.name);i.current=e.name;let[h,w]=f({state:"",label:"Menghubungkan",msg:""}),[d,S]=f(0),[x,T]=f(!1),[b,C]=f({s:1,x:0,y:0}),[A,P]=f(!1),[p,_]=f(!1),[R,F]=f(null),[M,D]=f(!1),q=j(null),K=j(null),ie=j(0),X=j(0),_e=(g,E,O)=>{let L=y.current;if(!L)return{s:g,x:E,y:O};let Y=(g-1)*L.clientWidth/2,te=(g-1)*L.clientHeight/2;return{s:g,x:Math.max(-Y,Math.min(Y,E)),y:Math.max(-te,Math.min(te,O))}},ne=(g)=>{let E=Math.max(1,Math.min(5,Math.round(g*100)/100));if(E===1)C({s:1,x:0,y:0});else C(_e(E,b.x,b.y))},$e=(g,E,O,L)=>{if(b.s===1||g&&g.closest&&g.closest(".overlay, button"))return!1;return q.current={id:E,x:O,y:L,vx:b.x,vy:b.y,s:b.s},P(!0),!0},Q=(g,E,O)=>{let L=q.current;if(!L||g!==L.id)return;let Y=L.vx+(E-L.x),te=L.vy+(O-L.y);C(_e(L.s,Y,te))},le=(g)=>{let E=q.current;if(!E||g!==E.id)return;q.current=null,P(!1)},V=(g)=>{if(!$e(g.target,g.pointerId,g.clientX,g.clientY))return;g.currentTarget.setPointerCapture(g.pointerId)},ae=(g)=>Q(g.pointerId,g.clientX,g.clientY),ee=(g)=>le(g.pointerId),U=(g)=>{let E=g.touches[0];if(E&&$e(g.target,E.identifier,E.clientX,E.clientY))g.preventDefault()},G=(g)=>{let E=q.current;if(!E)return;for(let O=0;O<g.touches.length;O++){let L=g.touches[O];if(L.identifier===E.id){g.preventDefault(),Q(L.identifier,L.clientX,L.clientY);return}}},ce=(g)=>{for(let E=0;E<g.changedTouches.length;E++)le(g.changedTouches[E].identifier)},ge=(g)=>{if(g.button!==0)return;if(!$e(g.target,-1,g.clientX,g.clientY))return;g.preventDefault();let E=(L)=>Q(-1,L.clientX,L.clientY),O=()=>{window.removeEventListener("mousemove",E),window.removeEventListener("mouseup",O),le(-1)};window.addEventListener("mousemove",E),window.addEventListener("mouseup",O)},fe=async(g,E)=>{try{let O=await va(i.current,g,E,4);if(O&&O.ok===!1)u(`Gagal menggerakkan kamera: ${O.error||"tidak ada keterangan"}`)}catch(O){let L=O&&O.status?O.message||"tidak ada keterangan":"server tidak bisa dihubungi";u(`Gagal menggerakkan kamera: ${L}`)}},de=()=>{let g=K.current;if(!g)return;let E=Math.max(0,500-(performance.now()-ie.current));if(K.current=null,F(null),window.clearTimeout(X.current),E>0)X.current=window.setTimeout(()=>fe(g,"stop"),E);else fe(g,"stop")},Me=(g)=>{if(window.clearTimeout(X.current),K.current===g)return;if(K.current){let E=K.current;K.current=null,F(null),fe(E,"stop")}K.current=g,ie.current=performance.now(),F(g),fe(g,"start")};H(()=>{let g=()=>de();window.addEventListener("blur",g);let E=()=>D(et()===c.current);return document.addEventListener("fullscreenchange",E),document.addEventListener("webkitfullscreenchange",E),()=>{if(window.removeEventListener("blur",g),document.removeEventListener("fullscreenchange",E),document.removeEventListener("webkitfullscreenchange",E),window.clearTimeout(X.current),K.current){let O=K.current;K.current=null,fe(O,"stop")}}},[]);let we=()=>{if(p)de();_(!p)},Ce=()=>{let g=m.current;if(!g||!g.videoWidth)return;let E=document.createElement("canvas");E.width=g.videoWidth,E.height=g.videoHeight;let O=E.getContext("2d");if(!O)return;O.drawImage(g,0,0),E.toBlob((L)=>{if(!L)return;let Y=document.createElement("a"),te=URL.createObjectURL(L),pe="download"in HTMLAnchorElement.prototype;if(Y.href=te,Y.download=`${i.current}-${Date.now()}.jpg`,!pe)Y.target="_blank";Y.click(),setTimeout(()=>URL.revokeObjectURL(te),pe?1000:1e4)},"image/jpeg",0.9)},Ve=()=>{let g=c.current;if(!g)return;if(et()===g)ft();else gt(g)},Ue=async()=>{let g=i.current;if(await v({title:`Hapus kamera ${g}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(g)},he=(g,E,O)=>Ct`<button
    type="button"
    key=${g}
    data-dir=${g}
    class=${R===g?"active":""}
    aria-label=${E}
    onPointerDown=${(L)=>{L.preventDefault(),L.currentTarget.setPointerCapture(L.pointerId),Me(g)}}
    onPointerUp=${de}
    onPointerCancel=${de}
    onLostPointerCapture=${de}
    onTouchStart=${Le?null:(L)=>{L.preventDefault(),Me(g)}}
    onTouchEnd=${Le?null:de}
    onTouchCancel=${Le?null:de}
    onMouseDown=${Le?null:(L)=>{if(L.button!==0)return;if(L.preventDefault(),K.current===g)return;Me(g);let Y=()=>{window.removeEventListener("mouseup",Y),de()};window.addEventListener("mouseup",Y)}}
    onKeyDown=${(L)=>{if((L.key==="Enter"||L.key===" ")&&!L.repeat)L.preventDefault(),Me(g)}}
    onKeyUp=${(L)=>{if(L.key==="Enter"||L.key===" ")de()}}
    onBlur=${de}
  >
    <${z} name=${O} />
  </button>`,I="cam"+(tt==="mse"?" mse":"")+(b.s>1?" zoomed":"")+(A?" dragging":"");return Ct`<article class=${I} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${y}
      onPointerDown=${V}
      onPointerMove=${ae}
      onPointerUp=${ee}
      onPointerCancel=${ee}
      onTouchStart=${Le?null:U}
      onTouchMove=${Le?null:G}
      onTouchEnd=${Le?null:ce}
      onTouchCancel=${Le?null:ce}
      onMouseDown=${Le?null:ge}
    >
      <${$t}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!x}
        getName=${()=>i.current}
        paused=${s}
        retry=${d}
        style=${`transform:translate(${b.x}px, ${b.y}px) scale(${b.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(g,E,O)=>w({state:g,label:E,msg:O||""})}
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
            class=${"iconbtn sound"+(x?" on":"")}
            aria-label=${x?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(x)}
            title="Suara"
            onClick=${()=>T(!x)}
          >
            <${z} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Ce}>
            <${z} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${M?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${Ve}
          >
            <${z} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(h.msg?" show":"")}>
        <span class="msg-text">${h.msg}</span>
        <button type="button" class="retry" hidden=${h.state!=="error"} onClick=${()=>S(d+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>ne(b.s-0.25)}>
          <${z} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>ne(1)}
        >
          ${b.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>ne(b.s+0.25)}>
          <${z} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>
          <${z} name="detail" /><span>Detail</span>
        </button>
        ${t&&Ct`<button type="button" class="btn ptz-toggle" aria-expanded=${String(p)} onClick=${we}>
          <${z} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>
          <${z} name="edit" /><span>Ubah</span>
        </button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${Ue}>
          <${z} name="trash" /><span>Hapus</span>
        </button>
      </div>
      ${t&&Ct`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!p}>
        ${n&&he("up-left","Kiri atas","upLeft")}
        ${he("up","Atas","up")}
        ${n&&he("up-right","Kanan atas","upRight")}
        ${he("left","Kiri","left")}
        ${he("right","Kanan","right")}
        ${n&&he("down-left","Kiri bawah","downLeft")}
        ${he("down","Bawah","down")}
        ${n&&he("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var tn=W.bind(J),ya=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function _a(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function $a({mode:e,editName:t,editMeta:n,prefill:r,streams:s,onClose:a,onSaved:o,onRenamed:l}){let{toast:u}=ke(ve),v=e==="edit"?t||"":"",[c,y]=f({name:v,ip:e==="add"&&r&&r.ip?r.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&n?n.serial:"",record:!0}),[m,i]=f(e==="edit"&&n?n.vendor:""),[h,w]=f({}),[d,S]=f(!1),[x,T]=f(null),[b,C]=f(0),[A,P]=f(!1),[p,_]=f(""),[R,F]=f("preview-state"),[M,D]=f({state:"",label:"",msg:""}),[q,K]=f(!1),[ie,X]=f(!1),[_e,ne]=f({text:"",ok:!0}),$e=j(e==="add"&&r&&r.xaddr?r.xaddr:""),Q=j(null);Q.current=x;let le=j(null),V=j(null),ae=j({});ae.current.name=le.current;let ee=(I,g)=>(E)=>{if(ae.current[I]=E,g)g.current=E};H(()=>{if(le.current){if(le.current.focus(),v)le.current.select()}return()=>{if(Q.current&&Q.current.name)Zt(Q.current.name)}},[]);let U=(I)=>{w((g)=>{if(!(I in g))return g;let E=Object.assign({},g);return delete E[I],E})},G=(I)=>{if(I&&Q.current&&Q.current.name)Zt(Q.current.name);T(null),P(!1),_(""),F("preview-state"),D({state:"",label:"",msg:""})},ce=(I,g)=>{if(y((E)=>{let O=Object.assign({},E);return O[I]=g,O}),U(I),Q.current)G(!0)},ge=(I)=>{if(i(I),U("vendor"),I!=="ezviz")y((g)=>Object.assign({},g,{serial:""}));if(Q.current)G(!0)},fe=(I)=>{let g={},E=c.name.trim();if(I){let De=_a(E);if(De)g.name=De}let O=c.ip.trim(),L=c.url.trim(),Y=c.serial.trim();if(Y&&!/^[A-Za-z0-9_-]{4,64}$/.test(Y))g.serial="Nomor seri tidak valid.";if(Y&&!m)g.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let te="",pe="";if(L.indexOf("rtsp://")===0||L.indexOf("rtsps://")===0)te=L;else if(L.indexOf("/")===0)pe=L;else if(L)g.url="Alamat video harus diawali rtsp:// atau /.";if(!O&&!te&&!$e.current&&!g.url)g.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(g).length)return{errors:g};return{errors:g,body:{name:E,ip:O,user:c.user,pass:c.pass,url:te,path:pe,xaddr:$e.current,vendor:m,serial:Y}}},de=(I)=>{w(I);let g=Object.keys(I)[0];if(g){let E=ae.current[g];if(E&&E.focus)E.focus()}},Me=async()=>{ne({text:"",ok:!0}),w({});let I=fe(!1);if(Object.keys(I.errors).length){de(I.errors);return}let g=c.name.trim()||"preview",E=Object.assign({},I.body,{name:g});G(!0),K(!0),P(!0),_("Menguji koneksi…"),F("preview-state");try{let O=await ia(E),L={name:O.preview,brand:O.brand||"",model:O.model||""};Q.current=L,T(L),C((te)=>te+1);let Y=[L.brand,L.model].filter(Boolean).join(" ");_(Y?`Terhubung: ${Y}`:"Terhubung. Menunggu video…")}catch(O){F("preview-state error"),_(O.message||"Gagal menghubungkan.")}finally{K(!1)}},we=(I,g,E)=>{if(D({state:I,label:g,msg:E||""}),I==="live"){let O=Q.current,L=O?[O.brand,O.model].filter(Boolean).join(" "):"";F("preview-state ok"),_(L?`Terhubung: ${L}`:"Langsung")}else if(I==="error")F("preview-state error"),_(E||"Gagal menghubungkan.")},Ce=async(I)=>{I.preventDefault(),ne({text:"",ok:!0});let g=c.name.trim();if(v){let Y=_a(g);if(Y){de({name:Y});return}let te=c.serial.trim(),pe={};if(te&&!/^[A-Za-z0-9_-]{4,64}$/.test(te))pe.serial="Nomor seri tidak valid.";if(te&&!m)pe.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";if(Object.keys(pe).length){de(pe);return}let De=m!==(n?.vendor||"")||te!==(n?.serial||"");if(g===v&&!De){a();return}X(!0);try{await ca(v,g,m,te);let Ae=v;a(),u(g===v?`Kamera ${g} diperbarui`:`Kamera ${Ae} diubah menjadi ${g}`),l(Ae,g)}catch(Ae){ne({text:Ae.message||"Gagal menyimpan.",ok:!1})}finally{X(!1)}return}w({});let E=fe(!0);if(Object.keys(E.errors).length){de(E.errors);return}X(!0);let O=Q.current?Object.assign({},E.body,{preview:Q.current.name}):E.body,L=c.record;try{let Y=await la(O),te=[Y.brand,Y.model].filter(Boolean).join(" "),pe="";try{await Et(Object.keys(s),g,L)}catch(De){pe=De.message||"tidak ada keterangan"}if(G(!0),a(),o(g),u(te?`Kamera ${g} ditambahkan (${te})`:`Kamera ${g} ditambahkan`),pe)u(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${pe}`)}catch(Y){if(R.indexOf("error")>=0)_(""),F("preview-state"),P(!1),T(null);ne({text:Y.message||"Gagal menyimpan.",ok:!1})}finally{X(!1)}},Ve=m==="ezviz",Ue=m&&m!=="ezviz"?`${(ya.find((I)=>I.value===m)||{label:m}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",he=(I)=>tn`<span class="field-error" data-error-for=${I} hidden=${!h[I]}>${h[I]||""}</span>`;return tn`<${Re} onClose=${()=>{G(!0),a()}} labelledBy="addTitle">
    <form id="addForm" class=${v?"editing":""} novalidate onSubmit=${Ce}>
      <div class="dialog-head">
        <h2 id="addTitle">${v?"Ubah kamera":"Tambah kamera"}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Tutup"
          onClick=${()=>{G(!0),a()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>Nama kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ee("name",le)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder="contoh: teras"
            autocomplete="off"
            class=${h.name?"invalid":null}
            value=${c.name}
            onInput=${(I)=>ce("name",I.currentTarget.value)}
          />
          ${he("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">Merek kamera</span>
          <${vt}
            value=${m}
            options=${ya}
            invalid=${!!h.vendor}
            ariaLabel="Merek kamera"
            onChange=${ge}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Ue}>${Ue}</span>
          ${he("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ve}>
          Nomor seri kamera (SN)
          <input
            ref=${ee("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder="mis. E38485058"
            class=${h.serial?"invalid":null}
            value=${c.serial}
            onInput=${(I)=>ce("serial",I.currentTarget.value)}
          />
          <span class="field-hint">
            Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera
            sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.
          </span>
          ${he("serial")}
        </label>
        <label class="wide">
          <span>IP kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ee("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${h.ip?"invalid":null}
            value=${c.ip}
            onInput=${(I)=>ce("ip",I.currentTarget.value)}
          />
          ${he("ip")}
        </label>
        <label>
          Nama pengguna
          <input
            ref=${ee("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(I)=>ce("user",I.currentTarget.value)}
          />
        </label>
        <label>
          Kata sandi
          <span class="pass-wrap">
            <input
              ref=${ee("pass")}
              name="pass"
              type=${d?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(I)=>ce("pass",I.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${d?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(d)}
              title=${d?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{S(!d),window.setTimeout(()=>{if(ae.current.pass)ae.current.pass.focus()},0)}}
            >
              <${ht} />
            </button>
          </span>
        </label>
        <label class="wide">
          Alamat video kamera (opsional)
          <input
            ref=${ee("url")}
            name="url"
            placeholder="rtsp://... atau /live/ch0"
            autocomplete="off"
            class=${h.url?"invalid":null}
            value=${c.url}
            onInput=${(I)=>ce("url",I.currentTarget.value)}
          />
          ${he("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(I)=>y((g)=>Object.assign({},g,{record:I.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!A}>
        <div id="previewMount">
          ${x&&tn`<div class="preview-cam">
            <${$t}
              videoRef=${V}
              streamKey=${b}
              getName=${()=>Q.current?Q.current.name:""}
              retry=${b}
              ariaLabel="Pratinjau kamera"
              onState=${we}
            />
            <span class=${"state "+M.state} hidden=${!M.label}>${M.label}</span>
            <div class=${"msg"+(M.msg?" show":"")}>
              <span class="msg-text">${M.msg}</span>
              <button type="button" class="retry" hidden=${M.state!=="error"} onClick=${Me}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${R} role="status" aria-live="polite">${p}</p>
      </div>
      <p id="addResult" class=${"result "+(_e.ok?"ok":"error")} role="status" hidden=${!_e.text}>
        ${_e.text}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{G(!0),a()}}
        >
          Batal
        </button>
        <button id="addTest" type="button" class="btn" disabled=${q} onClick=${Me}>
          ${q?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${ie}>
          ${ie?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var Ke=W.bind(J);function Tt({segments:e,loading:t,error:n,activeId:r,showCamera:s,onPick:a}){if(t)return Ke`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return Ke`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return Ke`<p class="rec-empty">Belum ada rekaman pada tanggal ini.</p>`;return Ke`<ul class="rec-list">
    ${e.map((o)=>Ke`<li key=${o.id} class=${r===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===o.id?" active":"")}
          onClick=${()=>a(o)}
        >
           ${s&&Ke`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Pe(o.startedAt)}–${Pe(o.endedAt)}</span>
             <span class="rec-size">${Fn(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var nn=W.bind(J),Pt="PointerEvent"in window;function wa(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function Rt({src:e,label:t,variant:n,onBackLive:r,onClose:s,toast:a}){let o=j(null),l=j(null),u=j(null),v=j(!1),[c,y]=f(!1),[m,i]=f(!1),[h,w]=f({text:"0:00 / 0:00",seek:0}),d=j(a);d.current=a,H(()=>{let p=l.current;if(!p||!e)return;p.muted=!1,i(!1),p.src=e,v.current=!1,w({text:"0:00 / 0:00",seek:0}),p.play().catch(()=>{});let _=()=>y(!p.paused),R=()=>i(p.muted),F=()=>{let D=`${wa(p.currentTime)} / ${wa(p.duration)}`;if(!v.current&&Number.isFinite(p.duration)&&p.duration>0){let q=Math.round(p.currentTime/p.duration*1000);w({text:D,seek:q})}else w((q)=>({text:D,seek:q.seek}))},M=()=>{let D=p.error&&p.error.code;if(D&&d.current)d.current(`Rekaman tidak dapat diputar di browser ini (kode ${D}).`)};return p.addEventListener("play",_),p.addEventListener("pause",_),p.addEventListener("timeupdate",F),p.addEventListener("loadedmetadata",F),p.addEventListener("durationchange",F),p.addEventListener("volumechange",R),p.addEventListener("error",M),_(),R(),F(),()=>{p.removeEventListener("play",_),p.removeEventListener("pause",_),p.removeEventListener("timeupdate",F),p.removeEventListener("loadedmetadata",F),p.removeEventListener("durationchange",F),p.removeEventListener("volumechange",R),p.removeEventListener("error",M),p.pause(),p.removeAttribute("src"),p.load()}},[e]);let S=()=>{let p=l.current;if(!p)return;if(p.paused)p.play().catch(()=>{});else p.pause()},x=()=>{let p=l.current;if(!p)return;p.muted=!p.muted,i(p.muted)},T=()=>{if(et()){ft();return}let p=o.current&&o.current.closest(".cam-playback")||o.current;if(p)gt(p)},b=()=>{v.current=!0},C=(p)=>{let _=l.current,R=Number(p.currentTarget.value);if(w((F)=>({text:F.text,seek:R})),_&&Number.isFinite(_.duration)&&_.duration>0)_.currentTime=R/1000*_.duration},A=()=>{v.current=!1},P=nn`<input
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
    onPointerUp=${A}
    onPointerCancel=${A}
    onTouchStart=${Pt?null:b}
    onTouchEnd=${Pt?null:A}
    onTouchCancel=${Pt?null:A}
    onMouseDown=${Pt?null:()=>{b();let p=()=>{window.removeEventListener("mouseup",p),A()};window.addEventListener("mouseup",p)}}
    onBlur=${A}
  />`;if(n==="cam")return nn`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?"Nyalakan suara":"Bisukan"}
              onClick=${x}
            >
              <${z} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${T}>
              <${z} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?"Jeda":"Putar"} onClick=${S}>
          <${z} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${h.text}</span>
        ${P}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return nn`<div class="player" ref=${o}>
    <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?"Jeda":"Putar"} onClick=${S}>
        <${z} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${h.text}</span>
      ${P}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?"Nyalakan suara":"Bisukan"}
        onClick=${x}
      >
        <${z} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${T}>
        <${z} name="full" />
      </button>
    </div>
  </div>`}var an=W.bind(J);function xa({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:s,initialDate:a="",recStatus:o,refreshStatus:l,recVersion:u,onBack:v,onEdit:c,onDelete:y}){let{toast:m}=ke(ve),[i,h]=f(a||Se()),[w,d]=f([]),[S,x]=f(!0),[T,b]=f(""),[C,A]=f(null),[P,p]=f(null),_=j(null);H(()=>{h(a||Se())},[a]),H(()=>{let V=`#/cam/${e.name}?date=${encodeURIComponent(i||Se())}`;if(location.hash!==V)history.replaceState(null,"",V)},[e.name,i]);let R=o&&o.cameras?o.cameras[e.name]:void 0,F=!!R&&R.state==="recording",M=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[D,q]=f(M);H(()=>{q(M)},[M,e.name]);let K=!!(o&&o.cameras),ie=!1,X="",_e="rec-note";if(K)if(R&&R.state==="recording")ie=!1;else if(R&&R.state==="connecting")ie=!0,X="Menghubungkan perekam…";else if(R&&R.state==="error")ie=!0,X=`Rekaman gagal: ${R.error||"tidak ada keterangan"}`,_e="rec-note error";else ie=!0,X="Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.";H(()=>{let V=!0,ae=async(U=!1)=>{if(!U)x(!0),b("");try{let G=await xt(e.name,i||Se());if(!V)return;d(G.segments||[])}catch(G){if(!V||U)return;d([]),b(G.message||"tidak ada keterangan")}finally{if(V&&!U)x(!1)}};ae();let ee=wt(()=>{ae(!0)});return()=>{V=!1,ee()}},[e.name,i,u]),H(()=>{if(R&&R.state==="connecting"){let V=setTimeout(()=>l(),1000);return()=>clearTimeout(V)}},[o,e.name]),H(()=>{if(P&&_.current){let V=_.current.getBoundingClientRect(),ae=window.innerHeight||document.documentElement.clientHeight,ee=0;if(V.top<0)ee=V.top;else if(V.bottom>ae)ee=Math.min(V.bottom-ae,V.top);if(ee)window.scrollBy(0,ee)}},[P]);let ne=(V)=>{p(null),A(null),h(V)},$e=(V)=>{A(V.id),p(V)},Q=()=>{p(null),A(null),l()},le=async(V)=>{let ae=V.currentTarget.checked;q(ae);try{await Et(s,e.name,ae),m(ae?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),l(),setTimeout(()=>l(),1500)}catch(ee){q(!ae),m(`Gagal mengubah pengaturan rekaman: ${ee.message||"tidak ada keterangan"}`)}};return an`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${v}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!F}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!P}>
          ${!P&&an`<${Mt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${F}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${y}
          />`}
        </div>
        ${P&&an`<div ref=${_}>
          <${Rt}
            key=${P.id}
            src=${St(P.id,!1)}
            variant="cam"
            label=${`Memutar ${Pe(P.startedAt)}–${Pe(P.endedAt)}`}
            onBackLive=${Q}
            toast=${m}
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
                onChange=${le}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${bt} value=${i} ariaLabel="Pilih tanggal" onChange=${ne} />
          </div>
        </div>
        <p id="camRecNote" class=${_e} hidden=${!ie}>${X}</p>
        <${Tt}
          segments=${w}
          loading=${S}
          error=${T}
          activeId=${C}
          showCamera=${!1}
          onPick=${$e}
        />
      </div>
    </div>
  </section>`}var rn=W.bind(J);function Sa({streams:e,streamsReady:t=!0,initialCamera:n="",initialDate:r="",recVersion:s,onBack:a,onOpenSettings:o}){let{toast:l}=ke(ve),[u,v]=f(n),[c,y]=f(r||Se()),[m,i]=f([]),[h,w]=f(!0),[d,S]=f(""),[x,T]=f(null),[b,C]=f(null),A=[{value:"",label:"Semua kamera"}].concat(e.map((_)=>({value:_,label:_}))),P=e.join("|");return H(()=>{v(n)},[n]),H(()=>{y(r||Se())},[r]),H(()=>{if(!t||!u)return;if(e.indexOf(u)<0)v("")},[t,P,u]),H(()=>{let _=new URLSearchParams;if(u)_.set("camera",u);_.set("date",c||Se());let R=`#/rekaman?${_.toString()}`;if(location.hash!==R)history.replaceState(null,"",R)},[u,c]),H(()=>{C(null),T(null);let _=!0,R=async(M=!1)=>{if(!M)w(!0),S("");try{let D=await xt(u,c||Se());if(!_)return;i(D.segments||[])}catch(D){if(!_||M)return;i([]),S(D.message||"tidak ada keterangan")}finally{if(_&&!M)w(!1)}};R();let F=wt(()=>{R(!0)});return()=>{_=!1,F()}},[u,c,s]),rn`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${a}>← Semua kamera</button>
      <div class="page-title">
        <h2>Rekaman</h2>
        <span class="page-sub">Putar dan unduh hasil rekaman</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${o}>
        Setelan rekaman
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">Kamera</span>
            <${vt} value=${u} options=${A} ariaLabel="Kamera" onChange=${v} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${bt} value=${c} ariaLabel="Pilih tanggal" onChange=${y} />
          </div>
        </div>
        <${Tt}
          segments=${m}
          loading=${h}
          error=${d}
          activeId=${x}
          showCamera=${!u}
          onPick=${(_)=>{T(_.id),C(_)}}
        />
      </div>
      <div class=${"rec-right"+(b?" has-player":"")}>
        ${b?rn`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Pe(b.startedAt)}–${Pe(b.endedAt)}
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
              <${Rt}
                key=${b.id}
                src=${St(b.id,!1)}
                variant="page"
                toast=${l}
              />`:rn`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var Lt=W.bind(J),Ea={status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!1};function Ca({scan:e,onScan:t,onClose:n,onAdd:r}){let{status:s,statusError:a,devices:o,scanning:l}=e;return Lt`<${Re} onClose=${n} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${n}>×</button>
    </div>
    <p class=${"scan-status"+(a?" error":"")} role="status" aria-live="polite">${s}</p>
    <ul class="device-list">
      ${o.map((u)=>{let v=[u.onvif||u.ports&&u.ports.indexOf(8899)>=0?"ONVIF":"RTSP",u.ports&&u.ports.length?`port ${u.ports.join(", ")}`:""].filter(Boolean).join(", ");return Lt`<li class="device" key=${u.ip}>
          <div class="device-info">
            <span class="device-ip">${u.ip}</span>
            <span class="device-meta">${v}</span>
          </div>
          ${u.existing?Lt`<span class="badge">Sudah ditambahkan (${u.existing})</span>`:Lt`<button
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
  <//>`}var Fe=W.bind(J);function Ma({initialPath:e,onClose:t,onChoose:n}){let[r,s]=f(""),[a,o]=f(null),[l,u]=f([]),[v,c]=f([]),[y,m]=f(""),[i,h]=f(""),[w,d]=f(""),[S,x]=f(!1),[T,b]=f(!0),C=async(p)=>{d(""),x(!1),b(!0);try{let _=await ba(p||"");s(_.path),o(_.parent),m(_.path),c(_.shortcuts||[]),u(_.dirs||[]),h("")}catch(_){u([]),d(_.message||"Gagal membuka folder."),x(!0)}finally{b(!1)}};H(()=>{C(e||"")},[]);let A=async()=>{let p=i.trim();if(!p){d("Nama folder belum diisi."),x(!0);return}try{let _=await ka(r,p);await C(_.path)}catch(_){d(_.message||"Gagal membuat folder."),x(!0)}},P=(p,_,R)=>Fe`<li key=${p}>
      <button type="button" onClick=${_}>
        <span>${p}</span>
        ${R&&Fe`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Fe`<${Re} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(p)=>{p.preventDefault(),C(y.trim())}}
    >
      <input
        value=${y}
        placeholder="/Volumes/..."
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(p)=>m(p.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((p)=>Fe`<button key=${p.path} type="button" class="btn" onClick=${()=>C(p.path)}>${p.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${T?Fe`<li class="dir-empty">Memuat daftar folder…</li>`:Fe`
            ${a?P("..",()=>C(a)):null}
            ${l.map((p)=>P(p.name,()=>C(p.path),!p.writable))}
            ${!a&&!l.length?Fe`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${i}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(p)=>h(p.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${A}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(S?" error":"")} role="status" aria-live="polite">${w}</p>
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
  <//>`}var Bt=W.bind(J);function Ta({streams:e,onSaved:t}){let{toast:n}=ke(ve),[r,s]=f(""),[a,o]=f("7"),[l,u]=f("30"),[v,c]=f("1"),[y,m]=f(new Set(e)),[i,h]=f(!0),[w,d]=f(!0),[S,x]=f(""),[T,b]=f(!1),[C,A]=f(!1),[P,p]=f(!1),_=e.join("|");H(()=>{let M=!0;return Qt().then((D)=>{if(!M)return;s(D.dir||""),o(String(D.maxDays||7)),u(String(D.maxGB||30)),c(String(D.segmentMinutes||1)),h(D.cameras===null),m(new Set(D.cameras===null?e:D.cameras||[]))}).catch((D)=>{if(!M)return;x(D.message||"Gagal memuat setelan rekaman."),b(!0)}).finally(()=>{if(M)d(!1)}),()=>{M=!1}},[]),H(()=>{if(!i)return;m(new Set(_?_.split("|"):[]))},[_,i]);let R=(M,D)=>{h(!1),m((q)=>{let K=new Set(q);if(D)K.add(M);else K.delete(M);return K})},F=async()=>{x(""),b(!1);let M=e.every((D)=>y.has(D))?null:Array.from(y);A(!0);try{await en({dir:r.trim(),maxDays:Number(a),maxGB:Number(l),segmentMinutes:Number(v),cameras:M}),n("Setelan rekaman disimpan"),t()}catch(D){x(D.message||"Gagal menyimpan setelan rekaman."),b(!0)}finally{A(!1)}};return Bt`<section id="recSettingsPage" class="camera-page settings-page">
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
            <button type="button" class="btn" disabled=${w||C} onClick=${()=>p(!0)}>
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
            onInput=${(M)=>o(M.currentTarget.value)}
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
          ${e.map((M)=>Bt`<label key=${M}>
              <input
                type="checkbox"
                value=${M}
                checked=${y.has(M)}
                onChange=${(D)=>R(M,D.currentTarget.checked)}
              />
              ${M}
            </label>`)}
          ${!e.length&&Bt`<span class="rec-empty">Belum ada kamera.</span>`}
        </div>
        <p class="hint rec-hint">
          Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(T?" error":"")} role="status" aria-live="polite">${S}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${w||C} onClick=${F}>
          ${C?"Menyimpan…":"Simpan pengaturan"}
        </button>
      </div>
    </div>
    ${P&&Bt`<${Ma}
      initialPath=${r}
      onClose=${()=>p(!1)}
      onChoose=${(M)=>s(M)}
    />`}
  </section>`}var ar=W.bind(J);function Pa({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=ke(ve),[s,a]=f(""),[o,l]=f(""),[u,v]=f(""),[c,y]=f(""),[m,i]=f(!0),[h,w]=f(!1),[d,S]=f(!1);return ar`<${Re} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(T)=>{if(T.preventDefault(),y(""),e&&!d&&!s){y("Kata sandi saat ini belum diisi."),i(!1);return}if(o.length<6){y("Kata sandi minimal 6 karakter."),i(!1);return}if(o!==u){y("Kata sandi baru tidak sama."),i(!1);return}w(!0);try{await aa(d?"":s,o,d),t(),r("Kata sandi diperbarui"),n()}catch(b){y(b.message||"Gagal menyimpan."),i(!1)}finally{w(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||d}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
            onInput=${(T)=>a(T.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{S(!d),y("")}}>
            ${d?"Pakai kata sandi lama":"Lupa kata sandi lama?"}
          </button>
          <span class="pass-reset-note" hidden=${!d}>Mode reset — kata sandi lama tidak perlu diisi.</span>
        </div>
        <label class="wide">
          Kata sandi baru
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${o}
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
      <p id="passMsg" class=${"result "+(m?"ok":"error")} role="status" hidden=${!c}>${c}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${h}>
          ${h?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var Be=W.bind(J),rr=[{label:"Kertas",value:""},{label:"Hangat",value:"#F5F0E6"},{label:"Sejuk",value:"#EDF3F8"},{label:"Mawar",value:"#F7EEF1"},{label:"Gelap",value:"#1F2933"}],on=/^#[0-9A-Fa-f]{6}$/;function Ra({branding:e}){let t=Ee(e);return Be`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")}
    style=${Kn(t)}
    aria-hidden="true"
  ></div>`}function La({branding:e,onSaved:t}){let{toast:n,askConfirm:r}=ke(ve),s=Ee(e),[a,o]=f(s.name),[l,u]=f(s.label),[v,c]=f(s.backgroundColor),[y,m]=f({}),[i,h]=f(""),[w,d]=f(!1),[S,x]=f(!1),[T,b]=f(null),[C,A]=f(""),[P,p]=f(""),[_,R]=f(!1),F=j(null),M=j("");H(()=>{if(o(s.name),u(s.label),c(s.backgroundColor),m({}),h(""),d(!1),b(null),A(""),p(""),R(!1),M.current)URL.revokeObjectURL(M.current),M.current=""},[s.name,s.label,s.backgroundColor,s.hasImage,s.imageVersion]),H(()=>()=>{if(M.current)URL.revokeObjectURL(M.current)},[]);let D=s.hasImage&&!_,q=P||(D?Vt(s):""),K=on.test(v.trim())?v.trim().toUpperCase():_t,ie=`--brand-preview-color:${K};${q?`--brand-preview-image:url("${q}")`:""}`,X=(U)=>m((G)=>G[U]?Object.assign({},G,{[U]:""}):G),_e=()=>{let U={},G=a.trim(),ce=l.trim(),ge=v.trim().toUpperCase();if(!G)U.name="Nama aplikasi wajib diisi.";else if(Array.from(G).length>Gt)U.name="Nama aplikasi maksimal 24 karakter.";if(Array.from(ce).length>Kt)U.label="Label lokasi maksimal 40 karakter.";if(ge&&!on.test(ge))U.color="Warna latar harus format #RRGGBB.";return U},ne=()=>{if(M.current)URL.revokeObjectURL(M.current),M.current=""},$e=async(U)=>{let G=U.currentTarget,ce=G.files&&G.files[0];if(G.value="",!ce)return;X("image");try{let ge=await qn(ce,on.test(v.trim())?v.trim():_t);ne();let fe=URL.createObjectURL(ge);M.current=fe,b(ge),A(ce.name),p(fe),R(!1)}catch(ge){m((fe)=>Object.assign({},fe,{image:ge.message||"Gambar gagal diproses."}))}},Q=()=>{if(ne(),b(null),A(""),p(""),s.hasImage)R(!0);X("image")},le=async()=>{let U=_e();if(m(U),Object.keys(U).some((G)=>U[G]))return;x(!0),h(""),d(!1);try{if(T)await fa(T,T.type||"image/jpeg");else if(_&&s.hasImage)await ga();let G=await pa({name:a.trim(),label:l.trim(),backgroundColor:v.trim().toUpperCase()});ne(),b(null),A(""),p(""),R(!1),t(G),n("Tampilan disimpan")}catch(G){h(G.message||"Gagal menyimpan tampilan."),d(!0)}finally{x(!1)}},V=async()=>{if(!await r({title:"Kembalikan tampilan ke default?",body:"Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.",ok:"Kembalikan"}))return;x(!0),h(""),d(!1);try{let G=await ma();ne(),b(null),A(""),p(""),R(!1),t(G),n("Tampilan dikembalikan ke default")}catch(G){h(G.message||"Gagal mengembalikan tampilan."),d(!0)}finally{x(!1)}},ae=a.trim()||"Sawang",ee=l.trim();return Be`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Tampilan</h2>
        <span class="page-sub">Nama, label lokasi, dan latar aplikasi</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${S} onClick=${V}>Kembalikan default</button>
    </div>
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">Nama aplikasi*</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${Gt}
            autocomplete="off"
            class=${y.name?"invalid":""}
            value=${a}
            onInput=${(U)=>{o(U.currentTarget.value),X("name")}}
          />
          ${y.name&&Be`<span class="field-error" role="alert">${y.name}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">Label lokasi</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${Kt}
            autocomplete="off"
            placeholder="Contoh: Restoran A"
            class=${y.label?"invalid":""}
            value=${l}
            onInput=${(U)=>{u(U.currentTarget.value),X("label")}}
          />
          ${y.label&&Be`<span class="field-error" role="alert">${y.label}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">Warna latar</label>
          <div class="brand-swatches" role="group" aria-label="Pilihan warna latar">
            ${rr.map((U)=>Be`<button
                key=${U.value||"default"}
                type="button"
                class=${"brand-swatch"+(v.trim().toUpperCase()===U.value?" active":"")}
                style=${`background:${U.value||_t};color:${U.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(v.trim().toUpperCase()===U.value)}
                title=${U.label}
                onClick=${()=>{c(U.value),X("color")}}
              ><span>${U.label}</span></button>`)}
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
            value=${v}
            onInput=${(U)=>{c(U.currentTarget.value),X("color")}}
          />
          ${y.color&&Be`<span class="field-error" role="alert">${y.color}</span>`}
          <span class="field-hint">Dipakai jika gambar latar kosong.</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">Gambar latar</span>
          <input
            ref=${F}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Pilih gambar latar"
            onChange=${$e}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${S} onClick=${()=>F.current&&F.current.click()}>
              ${q?"Ganti gambar":"Pilih gambar"}
            </button>
            ${q&&Be`<button type="button" class="btn del" disabled=${S} onClick=${Q}>Hapus gambar</button>`}
            <span class="brand-image-state">
              ${C||(D?"Gambar aktif":"Belum ada gambar")}
            </span>
          </div>
          ${y.image&&Be`<span class="field-error" role="alert">${y.image}</span>`}
          <span class="field-hint">JPG, PNG, atau WebP · maks. 2 MB</span>
        </div>
        <p class=${"brand-msg"+(w?" error":"")} role="status" aria-live="polite">${i}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${S} onClick=${le}>
            ${S?"Menyimpan…":"Simpan perubahan"}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>Pratinjau</h3>
        <div class=${"brand-preview"+(q?" has-image":"")} style=${ie}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${z} name="brand" />
                <span class="brand-text">
                  <strong>${ae}</strong>
                  ${ee&&Be`<small>${ee}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title="Warna latar">
                <span class="brand-preview-color-dot" style=${`background:${K}`}></span>
                <span>${K}</span>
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
  </section>`}var ye=W.bind(J);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Ia(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,n,r]=e.split("-").map(Number),s=new Date(t,n-1,r);return s.getFullYear()===t&&s.getMonth()===n-1&&s.getDate()===r?e:void 0}function Ba(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),s=Ia(r.get("date")),a=n.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(a)return{type:"cam",name:a[1],date:s};if(n==="/rekaman"){let o=r.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:s}}if(n==="/pengaturan-rekaman")return{type:"rec-settings"};if(n==="/tampilan")return{type:"branding"};return{type:"live"}}function or(){let[e,t]=f(null),[n,r]=f(!1),[s,a]=f("login"),[o,l]=f(!1),[u,v]=f([]),[c,y]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,i]=f({}),[h,w]=f(""),[d,S]=f(Ba()),[x,T]=f(!1),[b,C]=f(null),[A,P]=f(Ea),p=j(0),[_,R]=f(null),[F,M]=f(""),[D,q]=f(!1),[K,ie]=f(0),[X,_e]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[ne,$e]=f(()=>Ee(yt)),Q=j(0),le=j(new Map),V=j(d);V.current=d;let ae=j(u);ae.current=u;let ee=j(b);ee.current=b;let U=j(0),G=j(null),ce=j(!1),ge=Qe((k)=>{M(k),window.clearTimeout(U.current),U.current=window.setTimeout(()=>M(""),3000)},[]),fe=Qe((k)=>new Promise((B)=>{G.current=B,R(k)}),[]),de=(k)=>{R(null);let B=G.current;if(G.current=null,B)B(k)},Me=(k)=>{let B=le.current,se=[],ue=new Set;for(let oe of Object.keys(k)){ue.add(oe);let xe=B.get(oe);if(xe===void 0)xe=++Q.current,B.set(oe,xe);se.push({id:xe,name:oe})}for(let oe of Array.from(B.keys()))if(!ue.has(oe))B.delete(oe);v(se)},we=Qe(async()=>{try{let k=await ha();i(k||{})}catch(k){}},[]),Ce=Qe(async()=>{w("");try{let k=await ra(),B=await oa().catch(()=>null);Me(k||{}),y({ptz:new Set(Array.isArray(B&&B.ptz)?B.ptz:[]),diag:new Set(Array.isArray(B&&B.ptzDiag)?B.ptzDiag:[]),vendor:B&&B.vendor?B.vendor:{},serial:B&&B.serial?B.serial:{}}),T(!0),we()}catch(k){w("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[we]);H(()=>(Jt(()=>{r(!1),a("login")}),()=>Jt(null)),[]),H(()=>{let k=!0;return Yt().then((B)=>{if(!k)return;if(t(B),r(!!B.authed),a(B.setup?"setup":"login"),l(!0),B.authed)Ce()}).catch(()=>{if(!k)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{k=!1}},[]),H(()=>{let k=()=>S(Ba());return window.addEventListener("hashchange",k),()=>window.removeEventListener("hashchange",k)},[]),H(()=>{if(!x||d.type!=="cam")return;if(!u.some((k)=>k.name===d.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[d,u,x]),H(()=>{if(!n)return;we();let k=window.setInterval(we,3000);return()=>window.clearInterval(k)},[n,we]),H(()=>{let k=()=>{if(document.hidden){if(V.current.type!=="rec"&&ae.current.length)q(!0),ce.current=!0;return}if(ce.current){if(ce.current=!1,q(!1),ee.current)return;Ce()}};return document.addEventListener("visibilitychange",k),()=>document.removeEventListener("visibilitychange",k)},[Ce]),H(()=>{document.documentElement.dataset.theme=X;let k=document.querySelector('meta[name="theme-color"]');if(k)k.setAttribute("content",X==="dark"?"#1A1F27":"#EFF1EE")},[X]),H(()=>{let k=!0;return da().then((B)=>{if(k)$e(Ee(B))}).catch(()=>{}),()=>{k=!1}},[]),H(()=>{Vn(ne)},[ne]),H(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(U.current)},[]);let Ve=async(k,B)=>{try{if(k==="setup")await ta(B);else await ea(B);let se=await Yt().catch(()=>null);if(se)t(se),a(se.setup?"setup":"login");return r(!0),await Ce(),null}catch(se){return se.message||"Gagal masuk."}},Ue=async()=>{await na(),location.reload()},he=()=>{let k=X==="dark"?"light":"dark";_e(k);try{localStorage.setItem("sawang-theme",k)}catch(B){}},I=(k)=>C({type:"add",prefill:k}),g=(k)=>C({type:"edit",name:k}),E=async()=>{let k=++p.current;P({status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!0});try{let B=await sa();if(k!==p.current)return;let se=B.devices||[],ue=B.subnet||"jaringan lokal";P({devices:se,scanning:!1,statusError:!1,status:se.length?`${se.length} perangkat ditemukan di ${ue}.`:`Tidak ada kamera ditemukan di ${ue||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`})}catch(B){if(k!==p.current)return;P({devices:[],scanning:!1,statusError:!0,status:`Gagal memindai: ${B.message||"tidak ada keterangan"}`})}},O=()=>{C({type:"scan"}),E()},L=()=>{if(b&&b.type==="add"&&b.fromScan){C({type:"scan"});return}C(null)},Y=(k,B)=>{let se=le.current.get(k);if(le.current.delete(k),se!==void 0)le.current.set(B,se);if(v((ue)=>ue.map((oe)=>oe.name===k?{id:oe.id,name:B}:oe)),y((ue)=>{let oe=new Set(ue.ptz),xe=new Set(ue.diag),We=Object.assign({},ue.vendor),Je=Object.assign({},ue.serial);if(oe.delete(k))oe.add(B);if(xe.delete(k))xe.add(B);if(k in We)We[B]=We[k],delete We[k];if(k in Je)Je[B]=Je[k],delete Je[k];return{ptz:oe,diag:xe,vendor:We,serial:Je}}),Ce(),V.current.type==="cam"&&V.current.name===k){let ue=location.hash.indexOf("?"),oe=ue>=0?location.hash.slice(ue):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${B}${oe}`);let xe=Ia(new URLSearchParams(oe.slice(1)).get("date"));S({type:"cam",name:B,date:xe})}},te=async()=>{if(V.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await Ce(),we()},pe=async(k)=>{try{if(await ua(k),ge(`Kamera ${k} dihapus`),le.current.delete(k),v((B)=>B.filter((se)=>se.name!==k)),y((B)=>{let se=new Set(B.ptz),ue=new Set(B.diag),oe=Object.assign({},B.vendor),xe=Object.assign({},B.serial);return se.delete(k),ue.delete(k),delete oe[k],delete xe[k],{ptz:se,diag:ue,vendor:oe,serial:xe}}),V.current.type==="cam"&&V.current.name===k)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});we()}catch(B){ge(`Gagal menghapus kamera: ${B.message||"tidak ada keterangan"}`)}},De=pt(()=>({toast:ge,askConfirm:fe}),[ge,fe]),Ae=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let sn=ye`<${Ra} branding=${ne} />`;if(!n)return ye`<${Te}>
      ${sn}
      <${Jn} mode=${s} onAuth=${Ve} branding=${ne} />
    <//>`;let qe=d.type==="cam"?u.find((k)=>k.name===d.name):void 0,nt=u.map((k)=>k.name),ln={};for(let k of nt)ln[k]=!0;let ze=null;if(d.type==="branding")ze=ye`<${La}
      branding=${ne}
      onSaved=${(k)=>$e(Ee(k))}
    />`;else if(d.type==="rec-settings")ze=ye`<${Ta}
      streams=${nt}
      onSaved=${()=>{we(),ie((k)=>k+1)}}
    />`;else if(d.type==="rec")ze=ye`<${Sa}
      streams=${nt}
      streamsReady=${x}
      initialCamera=${d.camera||""}
      initialDate=${d.date||""}
      recVersion=${K}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(d.type==="cam"){if(qe)ze=ye`<${xa}
        key=${qe.id}
        camera=${qe}
        hasPtz=${c.ptz.has(qe.name)}
        hasDiag=${c.diag.has(qe.name)}
        paused=${D}
        streams=${nt}
        initialDate=${d.date||""}
        recStatus=${m}
        refreshStatus=${we}
        recVersion=${K}
        onBack=${()=>{location.hash=""}}
        onEdit=${g}
        onDelete=${pe}
      />`}else ze=ye`<${Te}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${u.length===0}>
        ${u.map((k)=>ye`<${Mt}
            key=${k.id}
            camera=${k}
            hasPtz=${c.ptz.has(k.name)}
            hasDiag=${c.diag.has(k.name)}
            recording=${!!(m.cameras&&m.cameras[k.name]&&m.cameras[k.name].state==="recording")}
            paused=${D}
            onOpen=${(B)=>{location.hash=`#/cam/${B}`}}
            onEdit=${g}
            onDelete=${pe}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!x||u.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${O}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>I()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return ye`<${ve.Provider} value=${De}>
    ${sn}
    <div class="app-shell">
      <${Xn}
        empty=${x&&u.length===0}
        auth=${Ae}
        theme=${X}
        routeType=${d.type}
        brandName=${ne.name}
        brandLabel=${ne.label}
        onToggleTheme=${he}
        onHome=${()=>{location.hash=""}}
        onScan=${O}
        onAdd=${()=>I()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")S({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")S({type:"branding"});else location.hash="#/tampilan"}}
        onPassword=${()=>C({type:"password"})}
        onLogout=${Ue}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!h}>${h}</div>
        ${ze}
      </div>
    ${b&&b.type==="scan"&&ye`<${Ca}
      scan=${A}
      onScan=${E}
      onClose=${()=>C(null)}
      onAdd=${(k)=>C({type:"add",prefill:k,fromScan:!0})}
    />`}
    ${b&&(b.type==="add"||b.type==="edit")&&ye`<${$a}
      key=${b.type==="edit"?`edit:${b.name}`:"add"}
      mode=${b.type==="edit"?"edit":"add"}
      editName=${b.type==="edit"?b.name:void 0}
      editMeta=${b.type==="edit"?{vendor:c.vendor[b.name]||"",serial:c.serial[b.name]||""}:void 0}
      prefill=${b.type==="add"?b.prefill:void 0}
      streams=${ln}
      onClose=${L}
      onSaved=${async(k)=>{C(null),await te(k)}}
      onRenamed=${Y}
    />`}
    ${b&&b.type==="password"&&ye`<${Pa}
      hasPassword=${!!Ae.hasPassword}
      onClose=${()=>C(null)}
      onSaved=${()=>t((k)=>k?Object.assign({},k,{hasPassword:!0}):k)}
    />`}
    ${_&&ye`<${Gn}
      title=${_.title}
      body=${_.body}
      okText=${_.ok}
      onClose=${de}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!F}>${F}</div>
    </div>
  <//>`}function sr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}sr();var Da=document.getElementById("root");if(Da)yn(ye`<${or} />`,Da);})();
