(()=>{var Y,sn,Da,Ie,Pt,at,ln,et,cn,Bt,Lt,un,Ve=Symbol.for("pv"),rt={},ot=[],Ia=/^m(i|n|o|s|text|space)$/,dn=Array.isArray,Dt=ot.slice,Oe=Object.assign;function Ae(e){e&&e.parentNode&&e.remove()}function J(e,t,n){var r,i,a,o={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?i=t[a]:o[a]=t[a];return l>2&&(o.children=l>3?Dt.call(arguments,2):n),Ue(e,o,r,i,null)}function Ue(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ve,__v:i||++sn,__i:-1,__u:0};return!i&&Y.vnode&&Y.vnode(a),a}function Ee(e){return e.children}function tt(e,t){this.props=e,this.context=t,this.__g=0}function je(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&je(e.__,e.__i+1)}function Rt(e){(8&e.__g||(e.__g|=8,Ie.push(e),at++))&&Pt==Y.debounceRendering||((Pt=Y.debounceRendering)||queueMicrotask)(pn)}function pn(){try{for(var e,t,n,r,i,a,o,l=1;Ie.length;)if(Y.__k&&Y.__k(),Ie.length>l&&Ie.sort(ln),e=Ie.shift(),l=Ie.length,e&&8&e.__g&&(i=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Oe({constructor:Ve},t)).__v=t.__v+1,Y.vnode&&Y.vnode(n),It(i,n,t,e.__n,i.namespaceURI,32&t.__u?[r]:null,a,r||je(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,hn(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(at=Ie.length)&&(Pt||queueMicrotask)(pn)}}function mn(e,t,n,r,i,a,o,l,c,f,d){var k,m,s,v,b,p,w,E=r.__k||ot;for(dn(t)||(t=[t]),c=Aa(n,t,E,c,p=t.length),k=0;k<p;k++)(s=n.__k[k])!=null&&(m=~s.__i&&E[s.__i]||rt,s.__i=k,w=It(e,s,m,i,a,o,l,c,f,d),v=s.__e,(m.ref!=s.ref||8&m.__u)&&(m.ref&&At(m.ref,null,s,m),s.ref&&d.push(s.ref,s.__c||v,s)),b=b||v,!(4&s.__u)||s.__v&&c&&c==m.__e&&typeof s.type=="function"?typeof s.type=="function"&&w!==void 0?c=w:v&&(c=v.nextSibling):c=fn(s,c,e,!m.__v),m.__&&(m.__=m.__e=null),s.__u&=-21);return n.__e=b,c}function Aa(e,t,n,r,i){var a,o,l,c,f,d,k,m,s,v=n.length,b=v,p=0,w=0,E=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=E[a]=Ue(null,o):dn(o)?o=E[a]=Ue(Ee,{children:o}):o.constructor===Ve&&o.__b?o=E[a]=Ue(o.type,o.props,o.key,o.ref,o.__v):E[a]=o,c=a+p,o.__=e,o.__b=e.__b+1,l=null,~(f=o.__i=Oa(o,n,c,b))&&(b--,(l=n[f])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,f==c-1?p--:f==c+1?p++:f!=c&&(f>c?p--:p++,w=1)):(~f||(i>v?p--:i<v&&p++),typeof o.type!="function"&&(o.__u|=4))):E[a]=null;if(w){for(d=[],k=[],a=0;a<i;a++)if((o=E[a])&&16&o.__u){for(p=0,m=d.length;p<m;)d[s=p+m>>1]<o.__i?p=s+1:m=s;d[p]=o.__i,k[a]=p+1}for(p=d.length;a--;)k[a]&&(k[a]==p?p--:E[a].__u|=4)}if(b)for(a=0;a<v;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=je(l)),Ot(l,l));return r}function fn(e,t,n,r){var i,a,o,l,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=fn(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=je(e))&&!t.parentNode&&(t=null),l=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(l!=c&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Oa(e,t,n,r){var i,{key:a,type:o}=e,l=t[n],c=l&&!(2&l.__u);if(l===null&&a==null||c&&a==l.key&&o==l.type)return n;if(r>(c?1:0)){for(i=n-1;i>=0;i--)if((l=t[i])&&!(2&l.__u)&&a==l.key&&o==l.type)return i;for(i=n+1;i<t.length;i++)if((l=t[i])&&!(2&l.__u)&&a==l.key&&o==l.type)return i}return-1}function on(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Qe(e,t,n,r,i){var a,o;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||on(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||on(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(o=Lt[t]||(Lt[t]=ja(t)),(e.__a||(e.__a={}))[t]=Bt,a=t!=(t=t.replace(cn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function ja(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[et]==null)t[et]=Bt++;else if(t[et]<this.__a[e])return;return n(Y.event?Y.event(t):t)}}}function It(e,t,n,r,i,a,o,l,c,f){var d,k,m,s,v,b,p,w,E,B,_,S,L,T,u,y,M,A,z=t.type;if(t.constructor!==Ve)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,k=a=[],d.nodeType==8?l=nt(d,a):a.push(d),l=a[0]||l),(d=Y.__b)&&d(t);e:if(typeof z=="function"){m=o.length;try{if(w=t.props,E=(d=z.prototype)&&d.render,B=(d=z.contextType)&&r[d.__c],_=d?B?B.props.value:d.__:r,(s=n.__c)?(t.__c=s,2&s.__g&&(s.__g|=1)):(E?t.__c=s=new z(w,_):(t.__c=s=new tt(w,_),s.constructor=z,s.render=Ha),B&&B.sub(s),s.state||(s.state={}),s.__n=r,s.__g|=8,s.__h=[],s.__k=[]),E&&(s.__s||(s.__s=s.state),z.getDerivedStateFromProps&&(s.__s==s.state&&(s.__s=Oe({},s.__s)),Oe(s.__s,z.getDerivedStateFromProps(w,s.__s)))),v=s.props,b=s.state,s.__v=t,n.__c){if(w!==v&&E&&!z.getDerivedStateFromProps&&s.componentWillReceiveProps&&s.componentWillReceiveProps(w,_),t.__v==n.__v&&!(8&s.__g)||!(4&s.__g)&&s.shouldComponentUpdate&&s.shouldComponentUpdate(w,s.__s,_)===!1){t.__v!=n.__v&&(s.props=w,s.state=s.__s,s.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(F){F&&(F.__=t)}),ot.push.apply(s.__h,s.__k),s.__k=[],s.__h.length&&o.push(s),l=je(n);break e}s.componentWillUpdate&&s.componentWillUpdate(w,s.__s,_),E&&s.componentDidUpdate&&s.__h.push(function(){s.componentDidUpdate(v,b,p)})}else E&&!z.getDerivedStateFromProps&&s.componentWillMount&&s.componentWillMount(),E&&s.componentDidMount&&s.__h.push(s.componentDidMount);s.context=_,s.props=w,s.__P=e,s.__g&=-5,S=Y.__r,L=E?1:25;do s.__g&=-9,S&&S(t),d=s.render(s.props,s.state=s.__s,s.context);while(8&s.__g&&--L);E&&(ot.push.apply(s.__h,s.__k),s.__k=[]),s.state=s.__s,s.getChildContext&&(r=Oe({},r,s.getChildContext())),E&&n.__c&&s.getSnapshotBeforeUpdate&&(p=s.getSnapshotBeforeUpdate(v,b)),T=d&&d.type===Ee&&d.key==null?d.props.children:d,w.__P&&(d=l,i=(e=w.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(F){F&&Ot(F,F)}),n.__k=null),l=n.__k&&je(n,0)),l=mn(e,T,t,n,r,i,a,o,l,c,f),w.__P&&(t.__e=null,l=d),t.__u&=-161,k&&k.some(Ae),s.__h.length&&o.push(s),1&s.__g&&(s.__g&=-4)}catch(F){if(o.length=m,t.__v=null,c||a)if(F&&F.then){if(t.__u|=128|c,a){for(~(M=a.indexOf(l||void 0))||(M=a.length);(A=a[M-1])&&A.nodeType==8;)M--;for(;M<a.length;M++)if(A=a[M])if(a[M]=null,u){if(A==y)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(y=nt(u=A))}}if(!u){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;u=l}(d=nt(u=t.__c.__z||(t.__c.__z=u)))?(t.__e=u,l=d):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Ae);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(W){W&&(W.__=t)}),F&&F.then||gn(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),Y.__e(F,t,n)}}else l=t.__e=Na(n.__e,t,n,r,i,a,o,c,f,e);return(d=Y.diffed)&&d(t),l}function nt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function gn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(gn))}function hn(e,t,n){for(var r=0;r<n.length;)At(n[r++],n[r++],n[r++]);Y.__c&&Y.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i)})}catch(a){Y.__e(a,i.__v)}})}function Na(e,t,n,r,i,a,o,l,c,f){var d,k,m,s,v,b,p,w,E=n.props||rt,{props:B,type:_}=t;if(_=="svg"?i="http://www.w3.org/2000/svg":_=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a){for(d=0;d<a.length;d++)if((v=a[d])&&(_?v.localName==_:v.nodeType==3)){e=v,a[d]=null;break}}if(!e){if(w=f.ownerDocument||document,!_)return w.createTextNode(B);e=w.createElementNS(i,_,B.is?B:f),l&&(Y.__m&&Y.__m(t,a),l=!1),a=null}if(_){if(f=_=="template"&&e.content||e,a=_=="textarea"&&B.defaultValue!=null?null:a&&Dt.call(f.childNodes),!l&&a)for(E={},d=0;d<e.attributes.length;d++)E[(v=e.attributes[d]).name]=v.value;for(d in E)v=E[d],d=="dangerouslySetInnerHTML"?m=v:d=="children"||(d in B)||d=="value"&&("defaultValue"in B)||d=="checked"&&("defaultChecked"in B)||Qe(e,d,null,v,i);for(d in B)v=B[d],d=="children"?s=v:d=="dangerouslySetInnerHTML"?k=v:d=="value"?b=v:d=="checked"?p=v:l&&typeof v!="function"||E[d]===v||Qe(e,d,v,E[d],i);k?(l||m&&(k.__html==m.__html||k.__html==e.innerHTML)||(e.innerHTML=k.__html),t.__k=[]):(m&&(e.textContent=""),(_=="foreignObject"||i=="http://www.w3.org/1998/Math/MathML"&&Ia.test(_))&&(i="http://www.w3.org/1999/xhtml"),mn(f,s,t,n,r,i,a,o,a?a[0]:n.__k&&je(n,0),l,c),a&&a.some(Ae)),l&&_!="textarea"||(d="value",_=="progress"&&b==null?e.removeAttribute(d):b==null||b===e[d]&&(_!="progress"||b)||Qe(e,d,b,E[d],i),d="checked",p!=null&&p!=e[d]&&Qe(e,d,p,E[d],i))}else E===B||l&&e.data==B||(e.data=B);return e}function At(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(i){Y.__e(i,n)}}function Ot(e,t,n){var r,i,a,o;if(Y.unmount&&Y.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||At(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Y.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ot(r[o],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=nt(r,a=[]))&&(r==e.__e&&a.some(Ae),Ae(i),Ae(r)),Ae(e.__e)),e.__e=e.__c=e.__=null}function Ha(e,t,n){return this.constructor(e,n)}function vn(e,t){var n,r,i,a;Y.__&&Y.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ue(Ee,{children:[e]}),i=[],a=[],It(t,t.__k,r||rt,rt,t.namespaceURI,r?null:t.firstChild?Dt.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),hn(i,t.__k,a),t.__k.props.children=null}function bn(e){function t(n){var r,i;return this.getChildContext||(r=new Set,(i={})[t.__c]=this,this.getChildContext=function(){return i},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(o){o.__g|=4,Rt(o)})},this.sub=function(a){r.add(a);var o=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),o&&o.call(a)}}),n.children}return t.__c="__cC"+un++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function Fa(e){return e.children}function _n(e,t){return Ue(Fa,{__P:t,children:e})}Y={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(l){e=l}}throw at=0,e}},sn=0,Da=function(e){return e!=null&&e.constructor===Ve},tt.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Oe({},this.state)),typeof e=="function"&&(e=e(Oe({},n),this.props)),e&&(Oe(n,e),this.__v&&(t&&this.__k.push(t),Rt(this)))},tt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Rt(this))},tt.prototype.render=Ee,Ie=[],at=0,ln=function(e,t){return e.__v.__b-t.__v.__b},et=Symbol(),cn=/(PointerCapture)$|Capture$/i,Bt=0,Lt={},un=0;var Cn,_e,yn,jt=Object.is,We=0,Mn=[],it=[],ue=Y,{__r:kn,diffed:$n,__c:wn,unmount:xn}=ue;function st(e){var t=Cn++;ue.__h&&ue.__h(_e,t,We||e),We=0;var n=_e.__H||(_e.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function g(e){return We=1,Ua(Ln,e)}function Ua(e,t,n){var r,i=st(2);return i.t=e,i.__c||(i.__=[n?n(t):Ln(void 0,t),function(a){var o=(i.__N||i.__)[0],l=i.t(o,a);jt(o,l)||(i.__N=[l,i.__[1]],i.__c.setState({}))}],i.__c=_e,_e.__f||(_e.__f=!0,_e.shouldComponentUpdate=(r=_e.shouldComponentUpdate,function(a,o,l){var c=this.__H;if(!c)return!0;var f=!1,d=this.props!=a;if(c.__.some(function(m){m.__N&&(f=!0,jt(m.__[0],m.__N[0])||(d=!0))}),r){var k=r.call(this,a,o,l);return f?k||d:k}return!f||d}))),i.__}function O(e,t){var n=st(3);!ue.__s&&Pn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,_e.__H.__h.push(n))}function D(e){return We=5,lt(function(){return{current:e}},[])}function lt(e,t){var n=st(7);return Pn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(e,t){return We=8,lt(function(){return e},t)}function ye(e){var t=_e.context[e.__c],n=st(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(_e)),t.props.value):e.__}function Tn(e){for(var t,n=[],r=function(){try{qe(t)}catch(i){e?ue.__e(i,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw i},n.push(t))}};t=it.shift();)r();it=n}function za(){var e;do for(Tn(1);e=Mn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(qe),t.__h.some(Nt),t.__h=[]}catch(n){t.__h=[],ue.__e(n,e.__v)}}while(it.length)}ue.__k=Tn,ue.__r=function(e){kn&&kn(e);var t=e.__c,n=t.__H;n&&(_e==t?t.__h=[]:(n.__h.some(qe),n.__h.some(Nt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),_e=t,Cn=0},ue.diffed=function(e){$n&&$n(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Sn(Mn.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),_e=null},ue.__c=function(e,t){t.some(function(n){try{n.__h.some(qe),n.__h=n.__h.filter(function(r){return!r.__||Nt(r)})}catch(r){n.__h=[function(){throw r}]}}),wn&&wn(e,t)},ue.unmount=function(e){xn&&xn(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(i){try{if(i.__P&&i.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}i.__P=n,Sn(it.push(i))}else qe(i)}catch(a){t=a}}),r.__H=void 0,t&&ue.__e(t,r.__v))};var En=typeof requestAnimationFrame=="function";function Ga(e){var t=function(){clearTimeout(n),En&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=En&&requestAnimationFrame(t)}function Sn(e){e!=1&&yn==ue.requestAnimationFrame||((yn=ue.requestAnimationFrame)||Ga)(za)}function qe(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Nt(e){e.__c=e.__()}function Pn(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!jt(n,e[r])})}function Ln(e,t){return typeof t=="function"?t(e):t}var Bn=function(e,t,n,r){var i;t[0]=0;for(var a=1;a<t.length;a++){var o=t[a++],l=t[a]?(t[0]|=o?1:2,n[t[a++]]):t[++a];o===3?r[0]=l:o===4?r[1]=Object.assign(r[1]||{},l):o===5?(r[1]=r[1]||{})[t[++a]]=l:o===6?r[1][t[++a]]+=l+"":o?(i=e.apply(l,Bn(e,l,n,["",null])),r.push(i),l[0]?t[0]|=2:(t[a-2]=0,t[a]=i)):r.push(l)}return r},Rn=new Map;function q(e){var t=Rn.get(this);return t||(t=new Map,Rn.set(this,t)),(t=Bn(this,t.get(e)||(t.set(e,t=function(n){for(var r,i,a=1,o="",l="",c=[0],f=function(m){a===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,m,o):a===3&&(m||o)?(c.push(3,m,o),a=2):a===2&&o==="..."&&m?c.push(4,m,0):a===2&&o&&!m?c.push(5,0,!0,o):a>=5&&((o||!m&&a===5)&&(c.push(a,0,o,i),a=6),m&&(c.push(a,m,0,i),a=6)),o=""},d=0;d<n.length;d++){d&&(a===1&&f(),f(d));for(var k=0;k<n[d].length;k++)r=n[d][k],a===1?r==="<"?(f(),c=[c],a=3):o+=r:a===4?o==="--"&&r===">"?(a=1,o=""):o=r+o[0]:l?r===l?l="":o+=r:r==='"'||r==="'"?l=r:r===">"?(f(),a=1):a&&(r==="="?(a=5,i=o,o=""):r==="/"&&(a<5||n[d][k+1]===">")?(f(),a===3&&(c=c[0]),a=c,(c=c[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(f(),a=2):o+=r),a===3&&o==="!--"&&(a=4,c=c[0])}return f(),c}(e)),t),arguments,[])).length>1?t:t[0]}var me=bn({toast:()=>{},askConfirm:async()=>!1});var j=q.bind(J),ct="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function we(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Le(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function jn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Nn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function Xe(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function ut(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{Nn(n.call(t))}catch(a){}return}let i=t.tagName==="VIDEO"?t:t.querySelector("video");if(i&&i.webkitEnterFullscreen)try{i.webkitEnterFullscreen()}catch(a){}}function dt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Nn(t.call(e))}catch(n){}}var Dn={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:j`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:j`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`},In={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function K({name:e}){if(Dn[e])return Dn[e];if(In[e])return In[e];return null}function pt(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ne=[],An=!1,Ka='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Hn(e){if(!e)return[];return Array.from(e.querySelectorAll(Ka)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function Va(){if(An)return;An=!0,document.addEventListener("keydown",(e)=>{if(!Ne.length)return;let t=Ne[Ne.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=Hn(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],i=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),i.focus();else if(!e.shiftKey&&(a===i||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function Se({onClose:e,className:t,labelledBy:n,children:r}){let i=D(e);i.current=e;let a=D(null);return O(()=>{Va();let o=document.activeElement,l={onClose:()=>i.current&&i.current(),card:a.current};Ne.push(l),document.body.classList.add("modal-open");let c=a.current;if(c&&(!document.activeElement||!c.contains(document.activeElement))){let f=Hn(c)[0];if(f)f.focus();else c.focus()}return()=>{let f=Ne.indexOf(l);if(f>=0)Ne.splice(f,1);if(!Ne.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),j`<div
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
  </div>`}function mt({value:e,options:t,onChange:n,invalid:r,ariaLabel:i}){let[a,o]=g(!1),l=D(null),c=D(null),f=D(null),d=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return O(()=>{if(!a)return;let m=l.current,s=(p)=>{if(m&&!m.contains(p.target))o(!1)},v=(p)=>{if(p.key==="Escape"){if(o(!1),p.stopPropagation(),f.current)f.current.focus()}};document.addEventListener(ct,s),document.addEventListener("keydown",v,!0);let b=c.current;if(b){let p=b.querySelector(".select-opt.active")||b.querySelector(".select-opt");if(p)p.focus()}return()=>{document.removeEventListener(ct,s),document.removeEventListener("keydown",v,!0)}},[a]),j`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!a){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let s=c.current;if(!s)return;let v=Array.from(s.querySelectorAll(".select-opt"));if(!v.length)return;let b=v.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),v[(b+1)%v.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),v[(b-1+v.length)%v.length].focus();else if(m.key==="Home")m.preventDefault(),v[0].focus();else if(m.key==="End")m.preventDefault(),v[v.length-1].focus();else if(m.key==="Tab")o(!1)}}>
    <button
      ref=${f}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${i||d.label}
      onClick=${()=>o(!a)}
    >
      <span class="select-label">${d.label}</span>
      <span class="select-caret" aria-hidden="true"><${K} name="chevron" /></span>
    </button>
    ${a&&j`<ul class="select-menu" role="listbox" ref=${c}>
      ${t.map((m)=>j`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(n(m.value),o(!1),f.current)f.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var On=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],qa=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function ft({value:e,onChange:t,ariaLabel:n}){let[r,i]=g(!1),[a,o]=g(new Date),[l,c]=g({left:8,top:8}),f=D(null),d=D(null),k=D(null),m=(S)=>{let[L,T,u]=S.split("-");return`${u}/${T}/${L}`},s=()=>{if(r){i(!1);return}if(e){let[M,A]=e.split("-").map(Number);o(new Date(M,A-1,1))}else o(new Date);let S=k.current.getBoundingClientRect(),L=268,T=Math.min(Math.max(8,S.left),window.innerWidth-L-8),u=320,y=S.bottom+6+u>window.innerHeight-8?Math.max(8,S.top-u-6):S.bottom+6;c({left:T,top:y}),i(!0)},v=(S)=>{if(i(!1),t)t(S)};O(()=>{if(!r)return;let S=(T)=>{let u=f.current,y=d.current;if(u&&u.contains(T.target))return;if(y&&y.contains(T.target))return;i(!1)},L=(T)=>{if(T.key==="Escape")i(!1),T.stopPropagation()};return document.addEventListener(ct,S),document.addEventListener("keydown",L,!0),()=>{document.removeEventListener(ct,S),document.removeEventListener("keydown",L,!0)}},[r]);let b=a.getFullYear(),p=a.getMonth(),w=new Date(b,p,1).getDay(),E=new Date(b,p+1,0).getDate(),B=we(),_=[];for(let S=0;S<w;S++)_.push(j`<span key=${"e"+S}></span>`);for(let S=1;S<=E;S++){let L=`${b}-${String(p+1).padStart(2,"0")}-${String(S).padStart(2,"0")}`;_.push(j`<button
      key=${L}
      type="button"
      class=${"date-day"+(L===B?" today":"")+(L===e?" selected":"")}
      aria-label=${`${S} ${On[p]} ${b}`}
      aria-current=${L===e?"date":null}
      onClick=${()=>v(L)}
    >
      ${String(S)}
    </button>`)}return j`<div class="date-field" ref=${f}>
    <button
      type="button"
      class="date-btn"
      ref=${k}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${s}
    >
      <span class="date-label">${e?m(e):"Pilih tanggal"}</span>
      <${K} name="calendar" />
    </button>
    ${r&&_n(j`<div
        ref=${d}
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
            onClick=${()=>o(new Date(b,p-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${On[p]} ${b}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>o(new Date(b,p+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${qa.map((S)=>j`<span key=${S} class="date-dow">${S}</span>`)}
          ${_}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>v(we())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Fn({title:e,body:t,okText:n,onClose:r}){return j`<${Se} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var ht={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},vt="#EFF1EE";var Ht=24,Ft=40;function xe(e){let t=e||{};return{name:(t.name||ht.name).trim()||ht.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function Wa(e){let t=xe(e);return t.label?`${t.name} · ${t.label}`:t.name}function Ut(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Un(e){let t=xe(e),n=[`--brand-bg-color:${t.backgroundColor||"#EFF1EE"}`],r=Ut(t);if(r)n.push(`--brand-bg-image:url("${r}")`);return n.join(";")}function gt(e,t,n){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",n)}function zn(e){let t=xe(e),n=Wa(t);document.title=n,gt("name","apple-mobile-web-app-title",t.name),gt("property","og:site_name",t.name),gt("property","og:title",`${n} — Pantau kamera rumah`),gt("name","twitter:title",`${n} — Pantau kamera rumah`)}function Ja(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error("Gambar tidak bisa dibaca.")),r.src=e})}function Xa(e,t){return new Promise((n)=>{if(typeof e.toBlob!=="function"){n(null);return}e.toBlob((r)=>n(r),"image/jpeg",t)})}async function Gn(e,t){let n=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(n)&&!((!n||n==="application/octet-stream")&&r))throw Error("Format gambar harus JPG, PNG, atau WebP.");if(!e.size)throw Error("Gambar kosong.");let i=URL.createObjectURL(e);try{let a=await Ja(i),o=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!o||!l)throw Error("Gambar tidak bisa dibaca.");let c=document.createElement("canvas"),f=c.getContext("2d");if(!f){if(e.size<=2097152)return e;throw Error("Gambar terlalu besar. Pilih gambar lain.")}let d=Math.min(1,1920/Math.max(o,l));c.width=Math.max(1,Math.round(o*d)),c.height=Math.max(1,Math.round(l*d));let k=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#EFF1EE";f.fillStyle=k,f.fillRect(0,0,c.width,c.height),f.drawImage(a,0,0,c.width,c.height);for(let m of[0.86,0.74,0.62]){let s=await Xa(c,m);if(s&&s.size>0&&s.size<=2097152)return s}if(e.size<=2097152)return e;throw Error("Gambar terlalu besar setelah diperkecil. Pilih gambar lain.")}finally{URL.revokeObjectURL(i)}}var Kn=q.bind(J);function Vn({mode:e,onAuth:t,branding:n}){let r=xe(n),[i,a]=g(""),[o,l]=g(""),[c,f]=g(!1),[d,k]=g(""),[m,s]=g(!1),v=D(null);O(()=>{if(a(""),l(""),f(!1),k(""),v.current)v.current.focus()},[e]);let b=async(w)=>{if(w.preventDefault(),k(""),e==="setup"){if(i.length<6){k("Kata sandi minimal 6 karakter.");return}if(i!==o){k("Kata sandi tidak sama.");return}}else if(!i){k("Kata sandi belum diisi.");return}s(!0);try{let E=await t(e,i);if(E)k(E||"Gagal masuk.")}finally{s(!1)}},p=e==="setup";return Kn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${b}>
      <div class="brand" title=${r.label?`${r.name} · ${r.label}`:r.name}>
        <${K} name="brand" />
        <span class="brand-text">
          <h1>${r.name}</h1>
          ${r.label&&Kn`<span class="brand-label">${r.label}</span>`}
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
            ref=${v}
            id="authPass"
            name="password"
            type=${c?"text":"password"}
            autocomplete=${p?"new-password":"current-password"}
            required
            value=${i}
            onInput=${(w)=>a(w.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${c?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            aria-pressed=${String(c)}
            title=${c?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            onClick=${()=>f(!c)}
          >
            <${pt} />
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
          value=${o}
          onInput=${(w)=>l(w.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${m}>
        ${p?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${d}</p>
    </form>
  </div>`}var zt=q.bind(J);function qn({empty:e,auth:t,theme:n,routeType:r,brandName:i,brandLabel:a,onToggleTheme:o,onHome:l,onScan:c,onAdd:f,onRecordings:d,onBranding:k,onPassword:m,onLogout:s}){let v=n==="dark",[b,p]=g(!1);O(()=>{if(document.body.classList.toggle("nav-open",b),!b)return;let L=(T)=>{if(T.key==="Escape")p(!1)};return document.addEventListener("keydown",L),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",L)}},[b]),O(()=>{if(typeof window>"u"||typeof document>"u")return;let L=!1,T=0,u=0,y=(z)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let F=z.touches[0];if(!F)return;if(!b&&F.clientX>24)return;L=!0,T=F.clientX,u=F.clientY},M=(z)=>{if(!L)return;L=!1;let F=z.changedTouches[0];if(!F)return;let W=F.clientX-T,Z=F.clientY-u;if(Math.abs(Z)>50||Math.abs(W)<Math.abs(Z)*1.5)return;if(!b&&W>=60)p(!0);else if(b&&W<=-60)p(!1)},A=()=>{L=!1};return document.addEventListener("touchstart",y,{passive:!0}),document.addEventListener("touchend",M,{passive:!0}),document.addEventListener("touchcancel",A,{passive:!0}),()=>{document.removeEventListener("touchstart",y),document.removeEventListener("touchend",M),document.removeEventListener("touchcancel",A)}},[b]);let w=(L)=>()=>{p(!1),L()},E=r==="live"||r==="cam",B=r==="rec",_=r==="branding",S=a?`${i} · ${a}`:i;return zt`<${Ee}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(b)}
        onClick=${()=>p(!0)}
      >
        <${K} name="menu" />
      </button>
      <div class="brand" title=${S}>
        <${K} name="brand" />
        <span class="brand-text">
          <h1>${i}</h1>
          ${a&&zt`<span class="brand-label">${a}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!b} onClick=${()=>p(!1)}></div>
    <aside class=${"sidebar"+(b?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand" title=${S}>
          <${K} name="brand" />
          <span class="brand-text">
            <h1>${i}</h1>
            ${a&&zt`<span class="brand-label">${a}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label="Tutup menu"
          title="Tutup menu"
          onClick=${()=>p(!1)}
        >
          <${K} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label="Pantau">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(E?" active":"")}
          aria-current=${E?"page":"false"}
          title="Live"
          onClick=${w(l)}
        >
          <${K} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(B?" active":"")}
          aria-current=${B?"page":"false"}
          title="Rekaman"
          onClick=${w(d)}
        >
          <${K} name="recordings" />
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
          onClick=${w(c)}
        >
          <${K} name="scan" />
          <span class="side-label">Pindai</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label="Tambah kamera"
          title="Tambah kamera"
          onClick=${w(f)}
        >
          <${K} name="add" />
          <span class="side-label">Tambah</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label="Aplikasi">
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(_?" active":"")}
          aria-current=${_?"page":"false"}
          aria-label="Tampilan aplikasi"
          title="Tampilan aplikasi"
          onClick=${w(k)}
        >
          <${K} name="appearance" />
          <span class="side-label">Tampilan</span>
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
          onClick=${w(m)}
        >
          <${K} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label="Keluar"
          title="Keluar"
          hidden=${!t.protected}
          onClick=${w(s)}
        >
          <${K} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(v)}
          aria-label=${v?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${v?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${o}
        >
          <${K} name="sun" />
          <${K} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Ya=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Za=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",Ye=new URLSearchParams(location.search).get("mode")||(Ya||!Za?"hls":"mse");function Wn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Qa(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Jn(e,t,n){let r=!1,i=!1,a=null,o=null,l=()=>{},c=setTimeout(()=>{if(!i)m("Tidak ada video.")},Ye==="hls"?15000:12000),f=(s,v,b)=>{if(n)n(s,v,b)};f("","Menghubungkan","Menghubungkan…");let d=()=>{if(i||r)return;i=!0,clearTimeout(c),f("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)d()},e.onloadedmetadata=()=>{if(e.videoWidth>0)d()};let k=()=>{if(r)return;r=!0,clearTimeout(c);try{if(o)o.close()}catch(s){}try{if(a)a.close()}catch(s){}l()},m=(s)=>{if(r)return;r=!0,clearTimeout(c),f("error","Gagal",Qa(s||"Gagal memuat video."));try{if(o)o.close()}catch(v){}try{if(a)a.close()}catch(v){}l()};if(Ye==="mse"){let s=t();o=new WebSocket(Wn(s)),o.binaryType="arraybuffer";let v="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,b=new v;e.src=URL.createObjectURL(b);let p=null,w=!1,E=0,B=[],_=()=>{if(!p||p.updating||!B.length||r)return;let T=B.shift();E-=T.byteLength;try{p.appendBuffer(T)}catch(u){if(u.name==="QuotaExceededError")if(B.unshift(T),E+=T.byteLength,e.buffered.length)try{p.remove(0,Math.max(0,e.currentTime-10))}catch(M){}else m("Video tersendat.");else m(u.message||"Gagal memutar video.")}},S=()=>{if(!p||p.updating||r)return;let T=e.buffered;if(!T.length)return;let u=e.currentTime-15;if(u>T.start(0)+5)try{p.remove(T.start(0),u)}catch(y){}},L=()=>{if(w||o.readyState!==1||b.readyState!=="open")return;w=!0;let T=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((u)=>v.isTypeSupported(`video/mp4; codecs="${u}"`));o.send(JSON.stringify({type:"mse",value:T.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},b.addEventListener("sourceopen",L,{once:!0}),o.onopen=L,o.onmessage=(T)=>{if(r)return;if(typeof T.data==="string"){let u;try{u=JSON.parse(T.data)}catch(y){return}if(u.type==="error")m(u.value||"Gagal memuat video.");else if(u.type==="mse")try{p=b.addSourceBuffer(u.value),p.mode="segments",p.addEventListener("updateend",()=>{if(r)return;let y=e.buffered;if(y.length){let M=y.end(y.length-1);if(Math.abs(e.currentTime-M)>1.5)e.currentTime=Math.max(0,M-0.2)}S(),_()}),e.play().catch(()=>{}),_()}catch(y){m(y.message||"Browser tidak mendukung pemutaran video ini.")}}else{let u=new Uint8Array(T.data);if(B.push(u),E+=u.byteLength,B.length>240||E>8388608)B.splice(0,Math.floor(B.length/2)),E=B.reduce((y,M)=>y+M.byteLength,0);_()}}}else if(Ye==="hls")e.onerror=()=>m("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let s=t();o=new WebSocket(Wn(s)),o.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let v=typeof a.addTransceiver==="function";if(v){let b=new MediaStream,p=a.addTransceiver("video",{direction:"recvonly"});b.addTrack(p.receiver.track);let w=a.addTransceiver("audio",{direction:"recvonly"});b.addTrack(w.receiver.track),e.srcObject=b}else a.onaddstream=(b)=>{e.srcObject=b.stream};o.onopen=async()=>{try{a.onicecandidate=(p)=>{if(p.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:p.candidate.candidate}))};let b=v?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(b),o.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(b){m("Gagal menghubungkan.")}},o.onmessage=async(b)=>{try{let p=JSON.parse(b.data);if(p.type==="webrtc/candidate")await a.addIceCandidate({candidate:p.value,sdpMid:"0"});else if(p.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:p.value});else if(p.type==="error")m(p.value||"Gagal memuat video.")}catch(p){}}}if(o)o.onclose=()=>m("Koneksi terputus."),o.onerror=()=>m("Gagal menghubungkan.");return k}var er=q.bind(J);function bt({videoRef:e,streamKey:t,getName:n,paused:r,onState:i,retry:a,style:o,ariaLabel:l,muted:c}){let f=D(n);f.current=n;let d=D(i);d.current=i;let k=D(c!==!1);return k.current=c!==!1,O(()=>{let m=e.current;if(m)m.muted=c!==!1},[c]),O(()=>{let m=e.current;if(!m||r)return;m.muted=k.current;let s=Jn(m,()=>f.current(),(v,b,p)=>{if(d.current)d.current(v,b,p)});return()=>{s()}},[t,r,a]),er`<video ref=${e} autoplay playsinline style=${o} aria-label=${l}></video>`}var Gt=null;function Kt(e){Gt=e}async function Vt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function Xn(e,t){let n=await Vt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Gt)Gt()}return n}async function ne(e,t){let n=await Xn(e,t),r={};try{r=await n.json()}catch(i){}if(!n.ok){let i=Error(r.error||`HTTP ${n.status}`);throw i.status=n.status,i}return r}var qt=()=>Vt("/api/auth/status").then((e)=>e.json()),Yn=(e)=>ne("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Zn=(e)=>ne("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Qn=()=>Vt("/api/auth/logout",{method:"POST"}).catch(()=>{}),ea=(e,t)=>ne("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t})}),ta=()=>ne("/api/streams"),na=()=>ne("/api/meta"),aa=()=>ne("/api/scan"),ra=(e)=>ne("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Wt=(e)=>Xn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),oa=(e)=>ne("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ia=(e,t)=>ne("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t})}),sa=(e)=>ne("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var la=()=>ne("/api/branding",{cache:"no-store"}),ca=(e)=>ne("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ua=()=>ne("/api/branding",{method:"DELETE"}),da=()=>ne("/api/branding/background",{method:"DELETE"}),pa=(e,t="image/jpeg")=>ne("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Jt=()=>ne("/api/recordings/settings"),Xt=(e)=>ne("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ma=()=>ne("/api/recordings/status");function _t(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var yt=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return ne("/api/recordings?"+n.toString())},kt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),fa=(e,t,n,r=4)=>ne("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),ga=(e)=>ne("/api/fs/dirs?path="+encodeURIComponent(e||"")),ha=(e,t)=>ne("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function $t(e,t,n){let r=await Jt(),i=new Set(e.concat([t])),a=new Set(r.cameras===null?i:r.cameras);if(n)a.add(t);else a.delete(t);let o=Array.from(i).every((l)=>a.has(l))?null:Array.from(a);return Xt(Object.assign({},r,{cameras:o}))}var wt=q.bind(J),Re="PointerEvent"in window;function xt({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:i,onOpen:a,onEdit:o,onDelete:l}){let{toast:c,askConfirm:f}=ye(me),d=D(null),k=D(null),m=D(null),s=D(e.name);s.current=e.name;let[v,b]=g({state:"",label:"Menghubungkan",msg:""}),[p,w]=g(0),[E,B]=g(!1),[_,S]=g({s:1,x:0,y:0}),[L,T]=g(!1),[u,y]=g(!1),[M,A]=g(null),[z,F]=g(!1),W=D(null),Z=D(null),se=D(0),Q=D(0),ve=(h,C,I)=>{let P=k.current;if(!P)return{s:h,x:C,y:I};let X=(h-1)*P.clientWidth/2,de=(h-1)*P.clientHeight/2;return{s:h,x:Math.max(-X,Math.min(X,C)),y:Math.max(-de,Math.min(de,I))}},ae=(h)=>{let C=Math.max(1,Math.min(5,Math.round(h*100)/100));if(C===1)S({s:1,x:0,y:0});else S(ve(C,_.x,_.y))},ee=(h,C,I,P)=>{if(_.s===1||h&&h.closest&&h.closest(".overlay, button"))return!1;return W.current={id:C,x:I,y:P,vx:_.x,vy:_.y,s:_.s},T(!0),!0},fe=(h,C,I)=>{let P=W.current;if(!P||h!==P.id)return;let X=P.vx+(C-P.x),de=P.vy+(I-P.y);S(ve(P.s,X,de))},ge=(h)=>{let C=W.current;if(!C||h!==C.id)return;W.current=null,T(!1)},G=(h)=>{if(!ee(h.target,h.pointerId,h.clientX,h.clientY))return;h.currentTarget.setPointerCapture(h.pointerId)},te=(h)=>fe(h.pointerId,h.clientX,h.clientY),re=(h)=>ge(h.pointerId),N=(h)=>{let C=h.touches[0];if(C&&ee(h.target,C.identifier,C.clientX,C.clientY))h.preventDefault()},V=(h)=>{let C=W.current;if(!C)return;for(let I=0;I<h.touches.length;I++){let P=h.touches[I];if(P.identifier===C.id){h.preventDefault(),fe(P.identifier,P.clientX,P.clientY);return}}},be=(h)=>{for(let C=0;C<h.changedTouches.length;C++)ge(h.changedTouches[C].identifier)},le=(h)=>{if(h.button!==0)return;if(!ee(h.target,-1,h.clientX,h.clientY))return;h.preventDefault();let C=(P)=>fe(-1,P.clientX,P.clientY),I=()=>{window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",I),ge(-1)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",I)},ce=async(h,C)=>{try{let I=await fa(s.current,h,C,4);if(I&&I.ok===!1)c(`Gagal menggerakkan kamera: ${I.error||"tidak ada keterangan"}`)}catch(I){let P=I&&I.status?I.message||"tidak ada keterangan":"server tidak bisa dihubungi";c(`Gagal menggerakkan kamera: ${P}`)}},he=()=>{let h=Z.current;if(!h)return;let C=Math.max(0,500-(performance.now()-se.current));if(Z.current=null,A(null),window.clearTimeout(Q.current),C>0)Q.current=window.setTimeout(()=>ce(h,"stop"),C);else ce(h,"stop")},De=(h)=>{if(window.clearTimeout(Q.current),Z.current===h)return;if(Z.current){let C=Z.current;Z.current=null,A(null),ce(C,"stop")}Z.current=h,se.current=performance.now(),A(h),ce(h,"start")};O(()=>{let h=()=>he();window.addEventListener("blur",h);let C=()=>F(Xe()===d.current);return document.addEventListener("fullscreenchange",C),document.addEventListener("webkitfullscreenchange",C),()=>{if(window.removeEventListener("blur",h),document.removeEventListener("fullscreenchange",C),document.removeEventListener("webkitfullscreenchange",C),window.clearTimeout(Q.current),Z.current){let I=Z.current;Z.current=null,ce(I,"stop")}}},[]);let $e=()=>{if(u)he();y(!u)},Te=()=>{let h=m.current;if(!h||!h.videoWidth)return;let C=document.createElement("canvas");C.width=h.videoWidth,C.height=h.videoHeight;let I=C.getContext("2d");if(!I)return;I.drawImage(h,0,0),C.toBlob((P)=>{if(!P)return;let X=document.createElement("a"),de=URL.createObjectURL(P),Ce="download"in HTMLAnchorElement.prototype;if(X.href=de,X.download=`${s.current}-${Date.now()}.jpg`,!Ce)X.target="_blank";X.click(),setTimeout(()=>URL.revokeObjectURL(de),Ce?1000:1e4)},"image/jpeg",0.9)},Fe=()=>{let h=d.current;if(!h)return;if(Xe()===h)dt();else ut(h)},Pe=async()=>{let h=s.current;if(await f({title:`Hapus kamera ${h}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(h)},R=(h,C,I)=>wt`<button
    type="button"
    key=${h}
    data-dir=${h}
    class=${M===h?"active":""}
    aria-label=${C}
    onPointerDown=${(P)=>{P.preventDefault(),P.currentTarget.setPointerCapture(P.pointerId),De(h)}}
    onPointerUp=${he}
    onPointerCancel=${he}
    onLostPointerCapture=${he}
    onTouchStart=${Re?null:(P)=>{P.preventDefault(),De(h)}}
    onTouchEnd=${Re?null:he}
    onTouchCancel=${Re?null:he}
    onMouseDown=${Re?null:(P)=>{if(P.button!==0)return;if(P.preventDefault(),Z.current===h)return;De(h);let X=()=>{window.removeEventListener("mouseup",X),he()};window.addEventListener("mouseup",X)}}
    onKeyDown=${(P)=>{if((P.key==="Enter"||P.key===" ")&&!P.repeat)P.preventDefault(),De(h)}}
    onKeyUp=${(P)=>{if(P.key==="Enter"||P.key===" ")he()}}
    onBlur=${he}
  >
    <${K} name=${I} />
  </button>`,U="cam"+(Ye==="mse"?" mse":"")+(_.s>1?" zoomed":"")+(L?" dragging":"");return wt`<article class=${U} data-name=${e.name} ref=${d}>
    <div
      class="stage"
      ref=${k}
      onPointerDown=${G}
      onPointerMove=${te}
      onPointerUp=${re}
      onPointerCancel=${re}
      onTouchStart=${Re?null:N}
      onTouchMove=${Re?null:V}
      onTouchEnd=${Re?null:be}
      onTouchCancel=${Re?null:be}
      onMouseDown=${Re?null:le}
    >
      <${bt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!E}
        getName=${()=>s.current}
        paused=${i}
        retry=${p}
        style=${`transform:translate(${_.x}px, ${_.y}px) scale(${_.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(h,C,I)=>b({state:h,label:C,msg:I||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title="Buka detail kamera" onClick=${()=>a(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+v.state}>${v.label}</span>
          <span class="rec" hidden=${!r}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(E?" on":"")}
            aria-label=${E?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(E)}
            title="Suara"
            onClick=${()=>B(!E)}
          >
            <${K} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Te}>
            <${K} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${z?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${Fe}
          >
            <${K} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(v.msg?" show":"")}>
        <span class="msg-text">${v.msg}</span>
        <button type="button" class="retry" hidden=${v.state!=="error"} onClick=${()=>w(p+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>ae(_.s-0.25)}>
          <${K} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>ae(1)}
        >
          ${_.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>ae(_.s+0.25)}>
          <${K} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>
          <${K} name="detail" /><span>Detail</span>
        </button>
        ${t&&wt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(u)} onClick=${$e}>
          <${K} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>
          <${K} name="edit" /><span>Ubah</span>
        </button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${Pe}>
          <${K} name="trash" /><span>Hapus</span>
        </button>
      </div>
      ${t&&wt`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!u}>
        ${n&&R("up-left","Kiri atas","upLeft")}
        ${R("up","Atas","up")}
        ${n&&R("up-right","Kanan atas","upRight")}
        ${R("left","Kiri","left")}
        ${R("right","Kanan","right")}
        ${n&&R("down-left","Kiri bawah","downLeft")}
        ${R("down","Bawah","down")}
        ${n&&R("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var Yt=q.bind(J),va=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function ba(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function _a({mode:e,editName:t,prefill:n,streams:r,onClose:i,onSaved:a,onRenamed:o}){let{toast:l}=ye(me),c=e==="edit"?t||"":"",[f,d]=g({name:c,ip:e==="add"&&n&&n.ip?n.ip:"",user:"",pass:"",url:"",serial:"",record:!0}),[k,m]=g(""),[s,v]=g({}),[b,p]=g(!1),[w,E]=g(null),[B,_]=g(0),[S,L]=g(!1),[T,u]=g(""),[y,M]=g("preview-state"),[A,z]=g({state:"",label:"",msg:""}),[F,W]=g(!1),[Z,se]=g(!1),[Q,ve]=g({text:"",ok:!0}),ae=D(e==="add"&&n&&n.xaddr?n.xaddr:""),ee=D(null);ee.current=w;let fe=D(null),ge=D(null),G=D({});G.current.name=fe.current;let te=(R,U)=>(h)=>{if(G.current[R]=h,U)U.current=h};O(()=>{if(fe.current){if(fe.current.focus(),c)fe.current.select()}return()=>{if(ee.current&&ee.current.name)Wt(ee.current.name)}},[]);let re=(R)=>{v((U)=>{if(!(R in U))return U;let h=Object.assign({},U);return delete h[R],h})},N=(R)=>{if(R&&ee.current&&ee.current.name)Wt(ee.current.name);E(null),L(!1),u(""),M("preview-state"),z({state:"",label:"",msg:""})},V=(R,U)=>{if(d((h)=>{let C=Object.assign({},h);return C[R]=U,C}),re(R),ee.current)N(!0)},be=(R)=>{if(m(R),re("vendor"),R!=="ezviz")d((U)=>Object.assign({},U,{serial:""}));if(ee.current)N(!0)},le=(R)=>{let U={},h=f.name.trim();if(R){let Ce=ba(h);if(Ce)U.name=Ce}let C=f.ip.trim(),I=f.url.trim(),P=f.serial.trim();if(P&&!/^[A-Za-z0-9_-]{4,64}$/.test(P))U.serial="Nomor seri tidak valid.";if(P&&!k)U.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let X="",de="";if(I.indexOf("rtsp://")===0||I.indexOf("rtsps://")===0)X=I;else if(I.indexOf("/")===0)de=I;else if(I)U.url="Alamat video harus diawali rtsp:// atau /.";if(!C&&!X&&!ae.current&&!U.url)U.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(U).length)return{errors:U};return{errors:U,body:{name:h,ip:C,user:f.user,pass:f.pass,url:X,path:de,xaddr:ae.current,vendor:k,serial:P}}},ce=(R)=>{v(R);let U=Object.keys(R)[0];if(U){let h=G.current[U];if(h&&h.focus)h.focus()}},he=async()=>{ve({text:"",ok:!0}),v({});let R=le(!1);if(Object.keys(R.errors).length){ce(R.errors);return}let U=f.name.trim()||"preview",h=Object.assign({},R.body,{name:U});N(!0),W(!0),L(!0),u("Menguji koneksi…"),M("preview-state");try{let C=await ra(h),I={name:C.preview,brand:C.brand||"",model:C.model||""};ee.current=I,E(I),_((X)=>X+1);let P=[I.brand,I.model].filter(Boolean).join(" ");u(P?`Terhubung: ${P}`:"Terhubung. Menunggu video…")}catch(C){M("preview-state error"),u(C.message||"Gagal menghubungkan.")}finally{W(!1)}},De=(R,U,h)=>{if(z({state:R,label:U,msg:h||""}),R==="live"){let C=ee.current,I=C?[C.brand,C.model].filter(Boolean).join(" "):"";M("preview-state ok"),u(I?`Terhubung: ${I}`:"Langsung")}else if(R==="error")M("preview-state error"),u(h||"Gagal menghubungkan.")},$e=async(R)=>{R.preventDefault(),ve({text:"",ok:!0});let U=f.name.trim();if(c){let P=ba(U);if(P){ce({name:P});return}if(U===c){i();return}se(!0);try{await ia(c,U);let X=c;i(),l(`Kamera ${X} diubah menjadi ${U}`),o(X,U)}catch(X){ve({text:X.message||"Gagal menyimpan.",ok:!1})}finally{se(!1)}return}v({});let h=le(!0);if(Object.keys(h.errors).length){ce(h.errors);return}se(!0);let C=ee.current?Object.assign({},h.body,{preview:ee.current.name}):h.body,I=f.record;try{let P=await oa(C),X=[P.brand,P.model].filter(Boolean).join(" "),de="";try{await $t(Object.keys(r),U,I)}catch(Ce){de=Ce.message||"tidak ada keterangan"}if(N(!0),i(),a(U),l(X?`Kamera ${U} ditambahkan (${X})`:`Kamera ${U} ditambahkan`),de)l(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${de}`)}catch(P){if(y.indexOf("error")>=0)u(""),M("preview-state"),L(!1),E(null);ve({text:P.message||"Gagal menyimpan.",ok:!1})}finally{se(!1)}},Te=k==="ezviz",Fe=k&&k!=="ezviz"?`${(va.find((R)=>R.value===k)||{label:k}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",Pe=(R)=>Yt`<span class="field-error" data-error-for=${R} hidden=${!s[R]}>${s[R]||""}</span>`;return Yt`<${Se} onClose=${()=>{N(!0),i()}} labelledBy="addTitle">
    <form id="addForm" class=${c?"editing":""} novalidate onSubmit=${$e}>
      <div class="dialog-head">
        <h2 id="addTitle">${c?"Ubah kamera":"Tambah kamera"}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Tutup"
          onClick=${()=>{N(!0),i()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>Nama kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${te("name",fe)}
            name="name"
            required
            pattern="[a-z0-9_-]{1,32}"
            placeholder="contoh: teras"
            autocomplete="off"
            class=${s.name?"invalid":null}
            value=${f.name}
            onInput=${(R)=>V("name",R.currentTarget.value)}
          />
          ${Pe("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">Merek kamera</span>
          <${mt}
            value=${k}
            options=${va}
            invalid=${!!s.vendor}
            ariaLabel="Merek kamera"
            onChange=${be}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${Pe("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Te}>
          Nomor seri kamera (SN)
          <input
            ref=${te("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder="mis. E38485058"
            class=${s.serial?"invalid":null}
            value=${f.serial}
            onInput=${(R)=>V("serial",R.currentTarget.value)}
          />
          <span class="field-hint">
            Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera
            sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.
          </span>
          ${Pe("serial")}
        </label>
        <label class="wide">
          <span>IP kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${te("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${s.ip?"invalid":null}
            value=${f.ip}
            onInput=${(R)=>V("ip",R.currentTarget.value)}
          />
          ${Pe("ip")}
        </label>
        <label>
          Nama pengguna
          <input
            ref=${te("user")}
            name="user"
            autocomplete="off"
            value=${f.user}
            onInput=${(R)=>V("user",R.currentTarget.value)}
          />
        </label>
        <label>
          Kata sandi
          <span class="pass-wrap">
            <input
              ref=${te("pass")}
              name="pass"
              type=${b?"text":"password"}
              autocomplete="off"
              value=${f.pass}
              onInput=${(R)=>V("pass",R.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${b?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(b)}
              title=${b?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{p(!b),window.setTimeout(()=>{if(G.current.pass)G.current.pass.focus()},0)}}
            >
              <${pt} />
            </button>
          </span>
        </label>
        <label class="wide">
          Alamat video kamera (opsional)
          <input
            ref=${te("url")}
            name="url"
            placeholder="rtsp://... atau /live/ch0"
            autocomplete="off"
            class=${s.url?"invalid":null}
            value=${f.url}
            onInput=${(R)=>V("url",R.currentTarget.value)}
          />
          ${Pe("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${f.record}
            onChange=${(R)=>d((U)=>Object.assign({},U,{record:R.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!S}>
        <div id="previewMount">
          ${w&&Yt`<div class="preview-cam">
            <${bt}
              videoRef=${ge}
              streamKey=${B}
              getName=${()=>ee.current?ee.current.name:""}
              retry=${B}
              ariaLabel="Pratinjau kamera"
              onState=${De}
            />
            <span class=${"state "+A.state} hidden=${!A.label}>${A.label}</span>
            <div class=${"msg"+(A.msg?" show":"")}>
              <span class="msg-text">${A.msg}</span>
              <button type="button" class="retry" hidden=${A.state!=="error"} onClick=${he}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${y} role="status" aria-live="polite">${T}</p>
      </div>
      <p id="addResult" class=${"result "+(Q.ok?"ok":"error")} role="status" hidden=${!Q.text}>
        ${Q.text}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{N(!0),i()}}
        >
          Batal
        </button>
        <button id="addTest" type="button" class="btn" disabled=${F} onClick=${he}>
          ${F?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${Z}>
          ${Z?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var ze=q.bind(J);function Et({segments:e,loading:t,error:n,activeId:r,showCamera:i,onPick:a}){if(t)return ze`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return ze`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return ze`<p class="rec-empty">Belum ada rekaman pada tanggal ini.</p>`;return ze`<ul class="rec-list">
    ${e.map((o)=>ze`<li key=${o.id} class=${r===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===o.id?" active":"")}
          onClick=${()=>a(o)}
        >
           ${i&&ze`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Le(o.startedAt)}–${Le(o.endedAt)}</span>
             <span class="rec-size">${jn(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var Zt=q.bind(J),St="PointerEvent"in window;function ya(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function Ct({src:e,label:t,variant:n,onBackLive:r,onClose:i,toast:a}){let o=D(null),l=D(null),c=D(null),f=D(!1),[d,k]=g(!1),[m,s]=g(!1),[v,b]=g({text:"0:00 / 0:00",seek:0}),p=D(a);p.current=a,O(()=>{let u=l.current;if(!u||!e)return;u.muted=!1,s(!1),u.src=e,f.current=!1,b({text:"0:00 / 0:00",seek:0}),u.play().catch(()=>{});let y=()=>k(!u.paused),M=()=>s(u.muted),A=()=>{let F=`${ya(u.currentTime)} / ${ya(u.duration)}`;if(!f.current&&Number.isFinite(u.duration)&&u.duration>0){let W=Math.round(u.currentTime/u.duration*1000);b({text:F,seek:W})}else b((W)=>({text:F,seek:W.seek}))},z=()=>{let F=u.error&&u.error.code;if(F&&p.current)p.current(`Rekaman tidak dapat diputar di browser ini (kode ${F}).`)};return u.addEventListener("play",y),u.addEventListener("pause",y),u.addEventListener("timeupdate",A),u.addEventListener("loadedmetadata",A),u.addEventListener("durationchange",A),u.addEventListener("volumechange",M),u.addEventListener("error",z),y(),M(),A(),()=>{u.removeEventListener("play",y),u.removeEventListener("pause",y),u.removeEventListener("timeupdate",A),u.removeEventListener("loadedmetadata",A),u.removeEventListener("durationchange",A),u.removeEventListener("volumechange",M),u.removeEventListener("error",z),u.pause(),u.removeAttribute("src"),u.load()}},[e]);let w=()=>{let u=l.current;if(!u)return;if(u.paused)u.play().catch(()=>{});else u.pause()},E=()=>{let u=l.current;if(!u)return;u.muted=!u.muted,s(u.muted)},B=()=>{if(Xe()){dt();return}let u=o.current&&o.current.closest(".cam-playback")||o.current;if(u)ut(u)},_=()=>{f.current=!0},S=(u)=>{let y=l.current,M=Number(u.currentTarget.value);if(b((A)=>({text:A.text,seek:M})),y&&Number.isFinite(y.duration)&&y.duration>0)y.currentTime=M/1000*y.duration},L=()=>{f.current=!1},T=Zt`<input
    ref=${c}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(v.seek)}
    aria-label="Posisi video"
    onPointerDown=${_}
    onInput=${S}
    onPointerUp=${L}
    onPointerCancel=${L}
    onTouchStart=${St?null:_}
    onTouchEnd=${St?null:L}
    onTouchCancel=${St?null:L}
    onMouseDown=${St?null:()=>{_();let u=()=>{window.removeEventListener("mouseup",u),L()};window.addEventListener("mouseup",u)}}
    onBlur=${L}
  />`;if(n==="cam")return Zt`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?"Nyalakan suara":"Bisukan"}
              onClick=${E}
            >
              <${K} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${B}>
              <${K} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${w}>
          <${K} name=${d?"pause":"play"} />
        </button>
        <span class="ptime">${v.text}</span>
        ${T}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return Zt`<div class="player" ref=${o}>
    <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${w}>
        <${K} name=${d?"pause":"play"} />
      </button>
      <span class="ptime">${v.text}</span>
      ${T}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?"Nyalakan suara":"Bisukan"}
        onClick=${E}
      >
        <${K} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${B}>
        <${K} name="full" />
      </button>
    </div>
  </div>`}var Qt=q.bind(J);function ka({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:i,initialDate:a="",recStatus:o,refreshStatus:l,recVersion:c,onBack:f,onEdit:d,onDelete:k}){let{toast:m}=ye(me),[s,v]=g(a||we()),[b,p]=g([]),[w,E]=g(!0),[B,_]=g(""),[S,L]=g(null),[T,u]=g(null),y=D(null);O(()=>{v(a||we())},[a]),O(()=>{let G=`#/cam/${e.name}?date=${encodeURIComponent(s||we())}`;if(location.hash!==G)history.replaceState(null,"",G)},[e.name,s]);let M=o&&o.cameras?o.cameras[e.name]:void 0,A=!!M&&M.state==="recording",z=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[F,W]=g(z);O(()=>{W(z)},[z,e.name]);let Z=!!(o&&o.cameras),se=!1,Q="",ve="rec-note";if(Z)if(M&&M.state==="recording")se=!1;else if(M&&M.state==="connecting")se=!0,Q="Menghubungkan perekam…";else if(M&&M.state==="error")se=!0,Q=`Rekaman gagal: ${M.error||"tidak ada keterangan"}`,ve="rec-note error";else se=!0,Q="Rekaman mati untuk kamera ini. Aktifkan di Pengaturan rekaman.";O(()=>{let G=!0,te=async(N=!1)=>{if(!N)E(!0),_("");try{let V=await yt(e.name,s||we());if(!G)return;p(V.segments||[])}catch(V){if(!G||N)return;p([]),_(V.message||"tidak ada keterangan")}finally{if(G&&!N)E(!1)}};te();let re=_t(()=>{te(!0)});return()=>{G=!1,re()}},[e.name,s,c]),O(()=>{if(M&&M.state==="connecting"){let G=setTimeout(()=>l(),1000);return()=>clearTimeout(G)}},[o,e.name]),O(()=>{if(T&&y.current){let G=y.current.getBoundingClientRect(),te=window.innerHeight||document.documentElement.clientHeight,re=0;if(G.top<0)re=G.top;else if(G.bottom>te)re=Math.min(G.bottom-te,G.top);if(re)window.scrollBy(0,re)}},[T]);let ae=(G)=>{u(null),L(null),v(G)},ee=(G)=>{L(G.id),u(G)},fe=()=>{u(null),L(null),l()},ge=async(G)=>{let te=G.currentTarget.checked;W(te);try{await $t(i,e.name,te),m(te?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),l(),setTimeout(()=>l(),1500)}catch(re){W(!te),m(`Gagal mengubah pengaturan rekaman: ${re.message||"tidak ada keterangan"}`)}};return Qt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${f}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!A}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!T}>
          ${!T&&Qt`<${xt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${A}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${d}
            onDelete=${k}
          />`}
        </div>
        ${T&&Qt`<div ref=${y}>
          <${Ct}
            key=${T.id}
            src=${kt(T.id,!1)}
            variant="cam"
            label=${`Memutar ${Le(T.startedAt)}–${Le(T.endedAt)}`}
            onBackLive=${fe}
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
                checked=${F}
                onChange=${ge}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${ft} value=${s} ariaLabel="Pilih tanggal" onChange=${ae} />
          </div>
        </div>
        <p id="camRecNote" class=${ve} hidden=${!se}>${Q}</p>
        <${Et}
          segments=${b}
          loading=${w}
          error=${B}
          activeId=${S}
          showCamera=${!1}
          onPick=${ee}
        />
      </div>
    </div>
  </section>`}var en=q.bind(J);function $a({streams:e,streamsReady:t=!0,initialCamera:n="",initialDate:r="",recVersion:i,onBack:a,onOpenSettings:o}){let{toast:l}=ye(me),[c,f]=g(n),[d,k]=g(r||we()),[m,s]=g([]),[v,b]=g(!0),[p,w]=g(""),[E,B]=g(null),[_,S]=g(null),L=[{value:"",label:"Semua kamera"}].concat(e.map((y)=>({value:y,label:y}))),T=e.join("|");return O(()=>{f(n)},[n]),O(()=>{k(r||we())},[r]),O(()=>{if(!t||!c)return;if(e.indexOf(c)<0)f("")},[t,T,c]),O(()=>{let y=new URLSearchParams;if(c)y.set("camera",c);y.set("date",d||we());let M=`#/rekaman?${y.toString()}`;if(location.hash!==M)history.replaceState(null,"",M)},[c,d]),O(()=>{S(null),B(null);let y=!0,M=async(z=!1)=>{if(!z)b(!0),w("");try{let F=await yt(c,d||we());if(!y)return;s(F.segments||[])}catch(F){if(!y||z)return;s([]),w(F.message||"tidak ada keterangan")}finally{if(y&&!z)b(!1)}};M();let A=_t(()=>{M(!0)});return()=>{y=!1,A()}},[c,d,i]),en`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${a}>← Semua kamera</button>
      <div class="page-title">
        <h2>Rekaman</h2>
        <span class="page-sub">Putar dan unduh hasil rekaman</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${o}>
        Pengaturan rekaman
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">Kamera</span>
            <${mt} value=${c} options=${L} ariaLabel="Kamera" onChange=${f} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${ft} value=${d} ariaLabel="Pilih tanggal" onChange=${k} />
          </div>
        </div>
        <${Et}
          segments=${m}
          loading=${v}
          error=${p}
          activeId=${E}
          showCamera=${!c}
          onPick=${(y)=>{B(y.id),S(y)}}
        />
      </div>
      <div class=${"rec-right"+(_?" has-player":"")}>
        ${_?en`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Le(_.startedAt)}–${Le(_.endedAt)}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{S(null),B(null)}}
                >
                  Tutup pemutaran
                </button>
              </div>
              <${Ct}
                key=${_.id}
                src=${kt(_.id,!1)}
                variant="page"
                toast=${l}
              />`:en`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var Mt=q.bind(J),wa={status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!1};function xa({scan:e,onScan:t,onClose:n,onAdd:r}){let{status:i,statusError:a,devices:o,scanning:l}=e;return Mt`<${Se} onClose=${n} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${n}>×</button>
    </div>
    <p class=${"scan-status"+(a?" error":"")} role="status" aria-live="polite">${i}</p>
    <ul class="device-list">
      ${o.map((c)=>{let f=[c.onvif||c.ports&&c.ports.indexOf(8899)>=0?"ONVIF":"RTSP",c.ports&&c.ports.length?`port ${c.ports.join(", ")}`:""].filter(Boolean).join(", ");return Mt`<li class="device" key=${c.ip}>
          <div class="device-info">
            <span class="device-ip">${c.ip}</span>
            <span class="device-meta">${f}</span>
          </div>
          ${c.existing?Mt`<span class="badge">Sudah ditambahkan (${c.existing})</span>`:Mt`<button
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
  <//>`}var He=q.bind(J);function Ea({initialPath:e,onClose:t,onChoose:n}){let[r,i]=g(""),[a,o]=g(null),[l,c]=g([]),[f,d]=g([]),[k,m]=g(""),[s,v]=g(""),[b,p]=g(""),[w,E]=g(!1),[B,_]=g(!0),S=async(u)=>{p(""),E(!1),_(!0);try{let y=await ga(u||"");i(y.path),o(y.parent),m(y.path),d(y.shortcuts||[]),c(y.dirs||[]),v("")}catch(y){c([]),p(y.message||"Gagal membuka folder."),E(!0)}finally{_(!1)}};O(()=>{S(e||"")},[]);let L=async()=>{let u=s.trim();if(!u){p("Nama folder belum diisi."),E(!0);return}try{let y=await ha(r,u);await S(y.path)}catch(y){p(y.message||"Gagal membuat folder."),E(!0)}},T=(u,y,M)=>He`<li key=${u}>
      <button type="button" onClick=${y}>
        <span>${u}</span>
        ${M&&He`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return He`<${Se} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(u)=>{u.preventDefault(),S(k.trim())}}
    >
      <input
        value=${k}
        placeholder="/Volumes/..."
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(u)=>m(u.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${f.map((u)=>He`<button key=${u.path} type="button" class="btn" onClick=${()=>S(u.path)}>${u.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${B?He`<li class="dir-empty">Memuat daftar folder…</li>`:He`
            ${a?T("..",()=>S(a)):null}
            ${l.map((u)=>T(u.name,()=>S(u.path),!u.writable))}
            ${!a&&!l.length?He`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${s}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(u)=>v(u.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${L}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(w?" error":"")} role="status" aria-live="polite">${b}</p>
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
  <//>`}var Tt=q.bind(J);function Sa({streams:e,onClose:t,onSaved:n}){let{toast:r}=ye(me),[i,a]=g(""),[o,l]=g("7"),[c,f]=g("30"),[d,k]=g("1"),[m,s]=g(new Set(e)),[v,b]=g(""),[p,w]=g(!1),[E,B]=g(!1),[_,S]=g(!1);O(()=>{let u=!0;return Jt().then((y)=>{if(!u)return;a(y.dir||""),l(String(y.maxDays||7)),f(String(y.maxGB||30)),k(String(y.segmentMinutes||1)),s(new Set(y.cameras===null?e:y.cameras||[]))}).catch((y)=>{if(!u)return;b(y.message||"Gagal memuat pengaturan."),w(!0)}),()=>{u=!1}},[]);let L=(u,y)=>{s((M)=>{let A=new Set(M);if(y)A.add(u);else A.delete(u);return A})},T=async()=>{b(""),w(!1);let u=e.every((y)=>m.has(y))?null:Array.from(m);B(!0);try{await Xt({dir:i.trim(),maxDays:Number(o),maxGB:Number(c),segmentMinutes:Number(d),cameras:u}),t(),r("Pengaturan rekaman disimpan"),n()}catch(y){b(y.message||"Gagal menyimpan pengaturan."),w(!0)}finally{B(!1)}};return Tt`<${Ee}>
    <${Se} onClose=${t} labelledBy="setTitle">
    <div class="dialog-head">
      <h2 id="setTitle">Pengaturan rekaman</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <p class="hint set-hint">Berlaku untuk semua kamera.</p>
    <div class="form-grid rec-grid">
      <div class="rec-dir-field">
        <span class="field-label">Folder rekaman</span>
        <div class="rec-dir-row">
          <input name="recDir" readonly aria-label="Folder rekaman" value=${i} />
          <button type="button" class="btn" onClick=${()=>S(!0)}>Ganti folder</button>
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
          value=${o}
          onInput=${(u)=>l(u.currentTarget.value)}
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
          value=${c}
          onInput=${(u)=>f(u.currentTarget.value)}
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
          value=${d}
          onInput=${(u)=>k(u.currentTarget.value)}
        />
      </label>
    </div>
    <div class="rec-cams-field">
      <span class="field-label">Kamera yang direkam</span>
      <div class="rec-cams">
        ${e.map((u)=>Tt`<label key=${u}>
            <input
              type="checkbox"
              value=${u}
              checked=${m.has(u)}
              onChange=${(y)=>L(u,y.currentTarget.checked)}
            />
            ${u}
          </label>`)}
        ${!e.length&&Tt`<span class="rec-empty">Belum ada kamera.</span>`}
      </div>
      <p class="hint rec-hint">
        Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
      </p>
    </div>
    <p class=${"rec-msg set-msg"+(p?" error":"")} role="status" aria-live="polite">${v}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>Batal</button>
      <button type="button" class="btn primary" disabled=${E} onClick=${T}>Simpan pengaturan</button>
    </div>
  <//>
  ${_&&Tt`<${Ea}
    initialPath=${i}
    onClose=${()=>S(!1)}
    onChoose=${(u)=>a(u)}
  />`}
  <//>`}var tr=q.bind(J);function Ca({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=ye(me),[i,a]=g(""),[o,l]=g(""),[c,f]=g(""),[d,k]=g(""),[m,s]=g(!0),[v,b]=g(!1);return tr`<${Se} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(w)=>{if(w.preventDefault(),k(""),e&&!i){k("Kata sandi saat ini belum diisi."),s(!1);return}if(o.length<6){k("Kata sandi minimal 6 karakter."),s(!1);return}if(o!==c){k("Kata sandi baru tidak sama."),s(!1);return}b(!0);try{await ea(i,o),t(),r("Kata sandi diperbarui"),n()}catch(E){k(E.message||"Gagal menyimpan."),s(!1)}finally{b(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${i}
            onInput=${(w)=>a(w.currentTarget.value)}
          />
        </label>
        <label class="wide">
          Kata sandi baru
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${o}
            onInput=${(w)=>l(w.currentTarget.value)}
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
            onInput=${(w)=>f(w.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">Dipakai saat membuka Sawang dari tunnel.</p>
      <p id="passMsg" class=${"result "+(m?"ok":"error")} role="status" hidden=${!d}>${d}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${v}>
          ${v?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var Be=q.bind(J),nr=[{label:"Kertas",value:""},{label:"Hangat",value:"#F5F0E6"},{label:"Sejuk",value:"#EDF3F8"},{label:"Mawar",value:"#F7EEF1"},{label:"Gelap",value:"#1F2933"}],tn=/^#[0-9A-Fa-f]{6}$/;function Ma({branding:e}){let t=xe(e);return Be`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")}
    style=${Un(t)}
    aria-hidden="true"
  ></div>`}function Ta({branding:e,onSaved:t}){let{toast:n,askConfirm:r}=ye(me),i=xe(e),[a,o]=g(i.name),[l,c]=g(i.label),[f,d]=g(i.backgroundColor),[k,m]=g({}),[s,v]=g(""),[b,p]=g(!1),[w,E]=g(!1),[B,_]=g(null),[S,L]=g(""),[T,u]=g(""),[y,M]=g(!1),A=D(null),z=D("");O(()=>{if(o(i.name),c(i.label),d(i.backgroundColor),m({}),v(""),p(!1),_(null),L(""),u(""),M(!1),z.current)URL.revokeObjectURL(z.current),z.current=""},[i.name,i.label,i.backgroundColor,i.hasImage,i.imageVersion]),O(()=>()=>{if(z.current)URL.revokeObjectURL(z.current)},[]);let F=i.hasImage&&!y,W=T||(F?Ut(i):""),Z=tn.test(f.trim())?f.trim().toUpperCase():vt,se=`--brand-preview-color:${Z};${W?`--brand-preview-image:url("${W}")`:""}`,Q=(N)=>m((V)=>V[N]?Object.assign({},V,{[N]:""}):V),ve=()=>{let N={},V=a.trim(),be=l.trim(),le=f.trim().toUpperCase();if(!V)N.name="Nama aplikasi wajib diisi.";else if(Array.from(V).length>Ht)N.name="Nama aplikasi maksimal 24 karakter.";if(Array.from(be).length>Ft)N.label="Label lokasi maksimal 40 karakter.";if(le&&!tn.test(le))N.color="Warna latar harus format #RRGGBB.";return N},ae=()=>{if(z.current)URL.revokeObjectURL(z.current),z.current=""},ee=async(N)=>{let V=N.currentTarget,be=V.files&&V.files[0];if(V.value="",!be)return;Q("image");try{let le=await Gn(be,tn.test(f.trim())?f.trim():vt);ae();let ce=URL.createObjectURL(le);z.current=ce,_(le),L(be.name),u(ce),M(!1)}catch(le){m((ce)=>Object.assign({},ce,{image:le.message||"Gambar gagal diproses."}))}},fe=()=>{if(ae(),_(null),L(""),u(""),i.hasImage)M(!0);Q("image")},ge=async()=>{let N=ve();if(m(N),Object.keys(N).some((V)=>N[V]))return;E(!0),v(""),p(!1);try{if(B)await pa(B,B.type||"image/jpeg");else if(y&&i.hasImage)await da();let V=await ca({name:a.trim(),label:l.trim(),backgroundColor:f.trim().toUpperCase()});ae(),_(null),L(""),u(""),M(!1),t(V),n("Tampilan disimpan")}catch(V){v(V.message||"Gagal menyimpan tampilan."),p(!0)}finally{E(!1)}},G=async()=>{if(!await r({title:"Kembalikan tampilan ke default?",body:"Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.",ok:"Kembalikan"}))return;E(!0),v(""),p(!1);try{let V=await ua();ae(),_(null),L(""),u(""),M(!1),t(V),n("Tampilan dikembalikan ke default")}catch(V){v(V.message||"Gagal mengembalikan tampilan."),p(!0)}finally{E(!1)}},te=a.trim()||"Sawang",re=l.trim();return Be`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Tampilan</h2>
        <span class="page-sub">Nama, label lokasi, dan latar aplikasi</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${w} onClick=${G}>Kembalikan default</button>
    </div>
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">Nama aplikasi*</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${Ht}
            autocomplete="off"
            class=${k.name?"invalid":""}
            value=${a}
            onInput=${(N)=>{o(N.currentTarget.value),Q("name")}}
          />
          ${k.name&&Be`<span class="field-error" role="alert">${k.name}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">Label lokasi</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${Ft}
            autocomplete="off"
            placeholder="Contoh: Restoran A"
            class=${k.label?"invalid":""}
            value=${l}
            onInput=${(N)=>{c(N.currentTarget.value),Q("label")}}
          />
          ${k.label&&Be`<span class="field-error" role="alert">${k.label}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">Warna latar</label>
          <div class="brand-swatches" role="group" aria-label="Pilihan warna latar">
            ${nr.map((N)=>Be`<button
                key=${N.value||"default"}
                type="button"
                class=${"brand-swatch"+(f.trim().toUpperCase()===N.value?" active":"")}
                style=${`background:${N.value||vt};color:${N.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(f.trim().toUpperCase()===N.value)}
                title=${N.label}
                onClick=${()=>{d(N.value),Q("color")}}
              ><span>${N.label}</span></button>`)}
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
            value=${f}
            onInput=${(N)=>{d(N.currentTarget.value),Q("color")}}
          />
          ${k.color&&Be`<span class="field-error" role="alert">${k.color}</span>`}
          <span class="field-hint">Dipakai jika gambar latar kosong.</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">Gambar latar</span>
          <input
            ref=${A}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Pilih gambar latar"
            onChange=${ee}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${w} onClick=${()=>A.current&&A.current.click()}>
              ${W?"Ganti gambar":"Pilih gambar"}
            </button>
            ${W&&Be`<button type="button" class="btn del" disabled=${w} onClick=${fe}>Hapus gambar</button>`}
            <span class="brand-image-state">
              ${S||(F?"Gambar aktif":"Belum ada gambar")}
            </span>
          </div>
          ${k.image&&Be`<span class="field-error" role="alert">${k.image}</span>`}
          <span class="field-hint">JPG, PNG, atau WebP · maks. 2 MB</span>
        </div>
        <p class=${"brand-msg"+(b?" error":"")} role="status" aria-live="polite">${s}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${w} onClick=${ge}>
            ${w?"Menyimpan…":"Simpan perubahan"}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>Pratinjau</h3>
        <div class=${"brand-preview"+(W?" has-image":"")} style=${se}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${K} name="brand" />
                <span class="brand-text">
                  <strong>${te}</strong>
                  ${re&&Be`<small>${re}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title="Warna latar">
                <span class="brand-preview-color-dot" style=${`background:${Z}`}></span>
                <span>${Z}</span>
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
  </section>`}var ke=q.bind(J);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Ra(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,n,r]=e.split("-").map(Number),i=new Date(t,n-1,r);return i.getFullYear()===t&&i.getMonth()===n-1&&i.getDate()===r?e:void 0}function Pa(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),i=Ra(r.get("date")),a=n.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(a)return{type:"cam",name:a[1],date:i};if(n==="/rekaman"){let o=r.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:i}}if(n==="/tampilan")return{type:"branding"};return{type:"live"}}function ar(){let[e,t]=g(null),[n,r]=g(!1),[i,a]=g("login"),[o,l]=g(!1),[c,f]=g([]),[d,k]=g({ptz:new Set,diag:new Set}),[m,s]=g({}),[v,b]=g(""),[p,w]=g(Pa()),[E,B]=g(!1),[_,S]=g(null),[L,T]=g(wa),u=D(0),[y,M]=g(null),[A,z]=g(""),[F,W]=g(!1),[Z,se]=g(0),[Q,ve]=g(document.documentElement.dataset.theme==="dark"?"dark":"light"),[ae,ee]=g(()=>xe(ht)),fe=D(0),ge=D(new Map),G=D(p);G.current=p;let te=D(c);te.current=c;let re=D(_);re.current=_;let N=D(0),V=D(null),be=D(!1),le=Je((x)=>{z(x),window.clearTimeout(N.current),N.current=window.setTimeout(()=>z(""),3000)},[]),ce=Je((x)=>new Promise((H)=>{V.current=H,M(x)}),[]),he=(x)=>{M(null);let H=V.current;if(V.current=null,H)H(x)},De=(x)=>{let H=ge.current,oe=[],pe=new Set;for(let ie of Object.keys(x)){pe.add(ie);let Me=H.get(ie);if(Me===void 0)Me=++fe.current,H.set(ie,Me);oe.push({id:Me,name:ie})}for(let ie of Array.from(H.keys()))if(!pe.has(ie))H.delete(ie);f(oe)},$e=Je(async()=>{try{let x=await ma();s(x||{})}catch(x){}},[]),Te=Je(async()=>{b("");try{let x=await ta(),H=await na().catch(()=>null);De(x||{}),k({ptz:new Set(Array.isArray(H&&H.ptz)?H.ptz:[]),diag:new Set(Array.isArray(H&&H.ptzDiag)?H.ptzDiag:[])}),B(!0),$e()}catch(x){b("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[$e]);O(()=>(Kt(()=>{r(!1),a("login")}),()=>Kt(null)),[]),O(()=>{let x=!0;return qt().then((H)=>{if(!x)return;if(t(H),r(!!H.authed),a(H.setup?"setup":"login"),l(!0),H.authed)Te()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{x=!1}},[]),O(()=>{let x=()=>w(Pa());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),O(()=>{if(!E||p.type!=="cam")return;if(!c.some((x)=>x.name===p.name))history.replaceState(null,"",location.pathname+location.search),w({type:"live"})},[p,c,E]),O(()=>{if(!n)return;$e();let x=window.setInterval($e,3000);return()=>window.clearInterval(x)},[n,$e]),O(()=>{let x=()=>{if(document.hidden){if(G.current.type!=="rec"&&te.current.length)W(!0),be.current=!0;return}if(be.current){if(be.current=!1,W(!1),re.current)return;Te()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[Te]),O(()=>{document.documentElement.dataset.theme=Q;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",Q==="dark"?"#1A1F27":"#EFF1EE")},[Q]),O(()=>{let x=!0;return la().then((H)=>{if(x)ee(xe(H))}).catch(()=>{}),()=>{x=!1}},[]),O(()=>{zn(ae)},[ae]),O(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(N.current)},[]);let Fe=async(x,H)=>{try{if(x==="setup")await Zn(H);else await Yn(H);let oe=await qt().catch(()=>null);if(oe)t(oe),a(oe.setup?"setup":"login");return r(!0),await Te(),null}catch(oe){return oe.message||"Gagal masuk."}},Pe=async()=>{await Qn(),location.reload()},R=()=>{let x=Q==="dark"?"light":"dark";ve(x);try{localStorage.setItem("sawang-theme",x)}catch(H){}},U=(x)=>S({type:"add",prefill:x}),h=(x)=>S({type:"edit",name:x}),C=async()=>{let x=++u.current;T({status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!0});try{let H=await aa();if(x!==u.current)return;let oe=H.devices||[],pe=H.subnet||"jaringan lokal";T({devices:oe,scanning:!1,statusError:!1,status:oe.length?`${oe.length} perangkat ditemukan di ${pe}.`:`Tidak ada kamera ditemukan di ${pe||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`})}catch(H){if(x!==u.current)return;T({devices:[],scanning:!1,statusError:!0,status:`Gagal memindai: ${H.message||"tidak ada keterangan"}`})}},I=()=>{S({type:"scan"}),C()},P=()=>{if(_&&_.type==="add"&&_.fromScan){S({type:"scan"});return}S(null)},X=(x,H)=>{let oe=ge.current.get(x);if(ge.current.delete(x),oe!==void 0)ge.current.set(H,oe);if(f((pe)=>pe.map((ie)=>ie.name===x?{id:ie.id,name:H}:ie)),k((pe)=>{let ie=new Set(pe.ptz),Me=new Set(pe.diag);if(ie.delete(x))ie.add(H);if(Me.delete(x))Me.add(H);return{ptz:ie,diag:Me}}),G.current.type==="cam"&&G.current.name===x){let pe=location.hash.indexOf("?"),ie=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${H}${ie}`);let Me=Ra(new URLSearchParams(ie.slice(1)).get("date"));w({type:"cam",name:H,date:Me})}},de=async()=>{if(G.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),w({type:"live"});await Te(),$e()},Ce=async(x)=>{try{if(await sa(x),le(`Kamera ${x} dihapus`),ge.current.delete(x),f((H)=>H.filter((oe)=>oe.name!==x)),k((H)=>{let oe=new Set(H.ptz),pe=new Set(H.diag);return oe.delete(x),pe.delete(x),{ptz:oe,diag:pe}}),G.current.type==="cam"&&G.current.name===x)history.replaceState(null,"",location.pathname+location.search),w({type:"live"});$e()}catch(H){le(`Gagal menghapus kamera: ${H.message||"tidak ada keterangan"}`)}},Ba=lt(()=>({toast:le,askConfirm:ce}),[le,ce]),nn=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let an=ke`<${Ma} branding=${ae} />`;if(!n)return ke`<${Ee}>
      ${an}
      <${Vn} mode=${i} onAuth=${Fe} branding=${ae} />
    <//>`;let Ge=p.type==="cam"?c.find((x)=>x.name===p.name):void 0,Ze=c.map((x)=>x.name),rn={};for(let x of Ze)rn[x]=!0;let Ke=null;if(p.type==="branding")Ke=ke`<${Ta}
      branding=${ae}
      onSaved=${(x)=>ee(xe(x))}
    />`;else if(p.type==="rec")Ke=ke`<${$a}
      streams=${Ze}
      streamsReady=${E}
      initialCamera=${p.camera||""}
      initialDate=${p.date||""}
      recVersion=${Z}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>S({type:"settings"})}
    />`;else if(p.type==="cam"){if(Ge)Ke=ke`<${ka}
        key=${Ge.id}
        camera=${Ge}
        hasPtz=${d.ptz.has(Ge.name)}
        hasDiag=${d.diag.has(Ge.name)}
        paused=${F}
        streams=${Ze}
        initialDate=${p.date||""}
        recStatus=${m}
        refreshStatus=${$e}
        recVersion=${Z}
        onBack=${()=>{location.hash=""}}
        onEdit=${h}
        onDelete=${Ce}
      />`}else Ke=ke`<${Ee}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${c.length===0}>
        ${c.map((x)=>ke`<${xt}
            key=${x.id}
            camera=${x}
            hasPtz=${d.ptz.has(x.name)}
            hasDiag=${d.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${F}
            onOpen=${(H)=>{location.hash=`#/cam/${H}`}}
            onEdit=${h}
            onDelete=${Ce}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!E||c.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${I}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>U()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return ke`<${me.Provider} value=${Ba}>
    ${an}
    <div class="app-shell">
      <${qn}
        empty=${E&&c.length===0}
        auth=${nn}
        theme=${Q}
        routeType=${p.type}
        brandName=${ae.name}
        brandLabel=${ae.label}
        onToggleTheme=${R}
        onHome=${()=>{location.hash=""}}
        onScan=${I}
        onAdd=${()=>U()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")w({type:"branding"});else location.hash="#/tampilan"}}
        onPassword=${()=>S({type:"password"})}
        onLogout=${Pe}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!v}>${v}</div>
        ${Ke}
      </div>
    ${_&&_.type==="scan"&&ke`<${xa}
      scan=${L}
      onScan=${C}
      onClose=${()=>S(null)}
      onAdd=${(x)=>S({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${_&&(_.type==="add"||_.type==="edit")&&ke`<${_a}
      key=${_.type==="edit"?`edit:${_.name}`:"add"}
      mode=${_.type==="edit"?"edit":"add"}
      editName=${_.type==="edit"?_.name:void 0}
      prefill=${_.type==="add"?_.prefill:void 0}
      streams=${rn}
      onClose=${P}
      onSaved=${async(x)=>{S(null),await de(x)}}
      onRenamed=${X}
    />`}
    ${_&&_.type==="settings"&&ke`<${Sa}
      streams=${Ze}
      onClose=${()=>S(null)}
      onSaved=${()=>{$e(),se((x)=>x+1)}}
    />`}
    ${_&&_.type==="password"&&ke`<${Ca}
      hasPassword=${!!nn.hasPassword}
      onClose=${()=>S(null)}
      onSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`}
    ${y&&ke`<${Fn}
      title=${y.title}
      body=${y.body}
      okText=${y.ok}
      onClose=${he}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!A}>${A}</div>
    </div>
  <//>`}function rr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}rr();var La=document.getElementById("root");if(La)vn(ke`<${ar} />`,La);})();
