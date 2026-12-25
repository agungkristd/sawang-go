(()=>{var Q,sn,Da,Ie,Pt,at,ln,et,cn,Bt,Lt,un,Ve=Symbol.for("pv"),rt={},ot=[],Ia=/^m(i|n|o|s|text|space)$/,dn=Array.isArray,Dt=ot.slice,Oe=Object.assign;function Ae(e){e&&e.parentNode&&e.remove()}function X(e,t,n){var r,s,a,o={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:o[a]=t[a];return l>2&&(o.children=l>3?Dt.call(arguments,2):n),ze(e,o,r,s,null)}function ze(e,t,n,r,s){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ve,__v:s||++sn,__i:-1,__u:0};return!s&&Q.vnode&&Q.vnode(a),a}function Te(e){return e.children}function tt(e,t){this.props=e,this.context=t,this.__g=0}function je(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&je(e.__,e.__i+1)}function Rt(e){(8&e.__g||(e.__g|=8,Ie.push(e),at++))&&Pt==Q.debounceRendering||((Pt=Q.debounceRendering)||queueMicrotask)(pn)}function pn(){try{for(var e,t,n,r,s,a,o,l=1;Ie.length;)if(Q.__k&&Q.__k(),Ie.length>l&&Ie.sort(ln),e=Ie.shift(),l=Ie.length,e&&8&e.__g&&(s=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Oe({constructor:Ve},t)).__v=t.__v+1,Q.vnode&&Q.vnode(n),It(s,n,t,e.__n,s.namespaceURI,32&t.__u?[r]:null,a,r||je(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,hn(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(at=Ie.length)&&(Pt||queueMicrotask)(pn)}}function mn(e,t,n,r,s,a,o,l,c,f,d){var k,m,i,v,y,p,S,_=r.__k||ot;for(dn(t)||(t=[t]),c=Aa(n,t,_,c,p=t.length),k=0;k<p;k++)(i=n.__k[k])!=null&&(m=~i.__i&&_[i.__i]||rt,i.__i=k,S=It(e,i,m,s,a,o,l,c,f,d),v=i.__e,(m.ref!=i.ref||8&m.__u)&&(m.ref&&At(m.ref,null,i,m),i.ref&&d.push(i.ref,i.__c||v,i)),y=y||v,!(4&i.__u)||i.__v&&c&&c==m.__e&&typeof i.type=="function"?typeof i.type=="function"&&S!==void 0?c=S:v&&(c=v.nextSibling):c=gn(i,c,e,!m.__v),m.__&&(m.__=m.__e=null),i.__u&=-21);return n.__e=y,c}function Aa(e,t,n,r,s){var a,o,l,c,f,d,k,m,i,v=n.length,y=v,p=0,S=0,_=e.__k=Array(s);for(a=0;a<s;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=_[a]=ze(null,o):dn(o)?o=_[a]=ze(Te,{children:o}):o.constructor===Ve&&o.__b?o=_[a]=ze(o.type,o.props,o.key,o.ref,o.__v):_[a]=o,c=a+p,o.__=e,o.__b=e.__b+1,l=null,~(f=o.__i=Oa(o,n,c,y))&&(y--,(l=n[f])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,f==c-1?p--:f==c+1?p++:f!=c&&(f>c?p--:p++,S=1)):(~f||(s>v?p--:s<v&&p++),typeof o.type!="function"&&(o.__u|=4))):_[a]=null;if(S){for(d=[],k=[],a=0;a<s;a++)if((o=_[a])&&16&o.__u){for(p=0,m=d.length;p<m;)d[i=p+m>>1]<o.__i?p=i+1:m=i;d[p]=o.__i,k[a]=p+1}for(p=d.length;a--;)k[a]&&(k[a]==p?p--:_[a].__u|=4)}if(y)for(a=0;a<v;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=je(l)),Ot(l,l));return r}function gn(e,t,n,r){var s,a,o,l,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(o=s[a])&&(o.__=e,t=gn(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=je(e))&&!t.parentNode&&(t=null),l=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(l!=c&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Oa(e,t,n,r){var s,{key:a,type:o}=e,l=t[n],c=l&&!(2&l.__u);if(l===null&&a==null||c&&a==l.key&&o==l.type)return n;if(r>(c?1:0)){for(s=n-1;s>=0;s--)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s;for(s=n+1;s<t.length;s++)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s}return-1}function on(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Qe(e,t,n,r,s){var a,o;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||on(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||on(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(o=Lt[t]||(Lt[t]=ja(t)),(e.__a||(e.__a={}))[t]=Bt,a=t!=(t=t.replace(cn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function ja(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[et]==null)t[et]=Bt++;else if(t[et]<this.__a[e])return;return n(Q.event?Q.event(t):t)}}}function It(e,t,n,r,s,a,o,l,c,f){var d,k,m,i,v,y,p,S,_,P,b,E,I,L,u,w,M,U,T=t.type;if(t.constructor!==Ve)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,k=a=[],d.nodeType==8?l=nt(d,a):a.push(d),l=a[0]||l),(d=Q.__b)&&d(t);e:if(typeof T=="function"){m=o.length;try{if(S=t.props,_=(d=T.prototype)&&d.render,P=(d=T.contextType)&&r[d.__c],b=d?P?P.props.value:d.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(_?t.__c=i=new T(S,b):(t.__c=i=new tt(S,b),i.constructor=T,i.render=Ha),P&&P.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),_&&(i.__s||(i.__s=i.state),T.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=Oe({},i.__s)),Oe(i.__s,T.getDerivedStateFromProps(S,i.__s)))),v=i.props,y=i.state,i.__v=t,n.__c){if(S!==v&&_&&!T.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(S,b),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(S,i.__s,b)===!1){t.__v!=n.__v&&(i.props=S,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(D){D&&(D.__=t)}),ot.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&o.push(i),l=je(n);break e}i.componentWillUpdate&&i.componentWillUpdate(S,i.__s,b),_&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(v,y,p)})}else _&&!T.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),_&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=b,i.props=S,i.__P=e,i.__g&=-5,E=Q.__r,I=_?1:25;do i.__g&=-9,E&&E(t),d=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--I);_&&(ot.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=Oe({},r,i.getChildContext())),_&&n.__c&&i.getSnapshotBeforeUpdate&&(p=i.getSnapshotBeforeUpdate(v,y)),L=d&&d.type===Te&&d.key==null?d.props.children:d,S.__P&&(d=l,s=(e=S.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(D){D&&Ot(D,D)}),n.__k=null),l=n.__k&&je(n,0)),l=mn(e,L,t,n,r,s,a,o,l,c,f),S.__P&&(t.__e=null,l=d),t.__u&=-161,k&&k.some(Ae),i.__h.length&&o.push(i),1&i.__g&&(i.__g&=-4)}catch(D){if(o.length=m,t.__v=null,c||a)if(D&&D.then){if(t.__u|=128|c,a){for(~(M=a.indexOf(l||void 0))||(M=a.length);(U=a[M-1])&&U.nodeType==8;)M--;for(;M<a.length;M++)if(U=a[M])if(a[M]=null,u){if(U==w)break}else{if(U.nodeType!=8)break;U.data.startsWith("$s")&&(w=nt(u=U))}}if(!u){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;u=l}(d=nt(u=t.__c.__z||(t.__c.__z=u)))?(t.__e=u,l=d):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Ae);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(W){W&&(W.__=t)}),D&&D.then||fn(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),Q.__e(D,t,n)}}else l=t.__e=Na(n.__e,t,n,r,s,a,o,c,f,e);return(d=Q.diffed)&&d(t),l}function nt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function fn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(fn))}function hn(e,t,n){for(var r=0;r<n.length;)At(n[r++],n[r++],n[r++]);Q.__c&&Q.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){Q.__e(a,s.__v)}})}function Na(e,t,n,r,s,a,o,l,c,f){var d,k,m,i,v,y,p,S,_=n.props||rt,{props:P,type:b}=t;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(d=0;d<a.length;d++)if((v=a[d])&&(b?v.localName==b:v.nodeType==3)){e=v,a[d]=null;break}}if(!e){if(S=f.ownerDocument||document,!b)return S.createTextNode(P);e=S.createElementNS(s,b,P.is?P:f),l&&(Q.__m&&Q.__m(t,a),l=!1),a=null}if(b){if(f=b=="template"&&e.content||e,a=b=="textarea"&&P.defaultValue!=null?null:a&&Dt.call(f.childNodes),!l&&a)for(_={},d=0;d<e.attributes.length;d++)_[(v=e.attributes[d]).name]=v.value;for(d in _)v=_[d],d=="dangerouslySetInnerHTML"?m=v:d=="children"||(d in P)||d=="value"&&("defaultValue"in P)||d=="checked"&&("defaultChecked"in P)||Qe(e,d,null,v,s);for(d in P)v=P[d],d=="children"?i=v:d=="dangerouslySetInnerHTML"?k=v:d=="value"?y=v:d=="checked"?p=v:l&&typeof v!="function"||_[d]===v||Qe(e,d,v,_[d],s);k?(l||m&&(k.__html==m.__html||k.__html==e.innerHTML)||(e.innerHTML=k.__html),t.__k=[]):(m&&(e.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Ia.test(b))&&(s="http://www.w3.org/1999/xhtml"),mn(f,i,t,n,r,s,a,o,a?a[0]:n.__k&&je(n,0),l,c),a&&a.some(Ae)),l&&b!="textarea"||(d="value",b=="progress"&&y==null?e.removeAttribute(d):y==null||y===e[d]&&(b!="progress"||y)||Qe(e,d,y,_[d],s),d="checked",p!=null&&p!=e[d]&&Qe(e,d,p,_[d],s))}else _===P||l&&e.data==P||(e.data=P);return e}function At(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){Q.__e(s,n)}}function Ot(e,t,n){var r,s,a,o;if(Q.unmount&&Q.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||At(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Q.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ot(r[o],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(s=nt(r,a=[]))&&(r==e.__e&&a.some(Ae),Ae(s),Ae(r)),Ae(e.__e)),e.__e=e.__c=e.__=null}function Ha(e,t,n){return this.constructor(e,n)}function vn(e,t){var n,r,s,a;Q.__&&Q.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=ze(Te,{children:[e]}),s=[],a=[],It(t,t.__k,r||rt,rt,t.namespaceURI,r?null:t.firstChild?Dt.call(t.childNodes):null,s,r?r.__e:t.firstChild,n,a),hn(s,t.__k,a),t.__k.props.children=null}function bn(e){function t(n){var r,s;return this.getChildContext||(r=new Set,(s={})[t.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(o){o.__g|=4,Rt(o)})},this.sub=function(a){r.add(a);var o=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),o&&o.call(a)}}),n.children}return t.__c="__cC"+un++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function Fa(e){return e.children}function kn(e,t){return ze(Fa,{__P:t,children:e})}Q={__e:function(e,t,n,r){for(var s,a,o;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,r||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(l){e=l}}throw at=0,e}},sn=0,Da=function(e){return e!=null&&e.constructor===Ve},tt.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Oe({},this.state)),typeof e=="function"&&(e=e(Oe({},n),this.props)),e&&(Oe(n,e),this.__v&&(t&&this.__k.push(t),Rt(this)))},tt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Rt(this))},tt.prototype.render=Te,Ie=[],at=0,ln=function(e,t){return e.__v.__b-t.__v.__b},et=Symbol(),cn=/(PointerCapture)$|Capture$/i,Bt=0,Lt={},un=0;var Cn,ke,yn,jt=Object.is,We=0,Mn=[],st=[],ue=Q,{__r:_n,diffed:$n,__c:wn,unmount:xn}=ue;function it(e){var t=Cn++;ue.__h&&ue.__h(ke,t,We||e),We=0;var n=ke.__H||(ke.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function g(e){return We=1,Ua(Ln,e)}function Ua(e,t,n){var r,s=it(2);return s.t=e,s.__c||(s.__=[n?n(t):Ln(void 0,t),function(a){var o=(s.__N||s.__)[0],l=s.t(o,a);jt(o,l)||(s.__N=[l,s.__[1]],s.__c.setState({}))}],s.__c=ke,ke.__f||(ke.__f=!0,ke.shouldComponentUpdate=(r=ke.shouldComponentUpdate,function(a,o,l){var c=this.__H;if(!c)return!0;var f=!1,d=this.props!=a;if(c.__.some(function(m){m.__N&&(f=!0,jt(m.__[0],m.__N[0])||(d=!0))}),r){var k=r.call(this,a,o,l);return f?k||d:k}return!f||d}))),s.__}function j(e,t){var n=it(3);!ue.__s&&Pn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,ke.__H.__h.push(n))}function A(e){return We=5,lt(function(){return{current:e}},[])}function lt(e,t){var n=it(7);return Pn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(e,t){return We=8,lt(function(){return e},t)}function ye(e){var t=ke.context[e.__c],n=it(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(ke)),t.props.value):e.__}function Tn(e){for(var t,n=[],r=function(){try{qe(t)}catch(s){e?ue.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=st.shift();)r();st=n}function za(){var e;do for(Tn(1);e=Mn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(qe),t.__h.some(Nt),t.__h=[]}catch(n){t.__h=[],ue.__e(n,e.__v)}}while(st.length)}ue.__k=Tn,ue.__r=function(e){_n&&_n(e);var t=e.__c,n=t.__H;n&&(ke==t?t.__h=[]:(n.__h.some(qe),n.__h.some(Nt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),ke=t,Cn=0},ue.diffed=function(e){$n&&$n(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&En(Mn.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),ke=null},ue.__c=function(e,t){t.some(function(n){try{n.__h.some(qe),n.__h=n.__h.filter(function(r){return!r.__||Nt(r)})}catch(r){n.__h=[function(){throw r}]}}),wn&&wn(e,t)},ue.unmount=function(e){xn&&xn(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,En(st.push(s))}else qe(s)}catch(a){t=a}}),r.__H=void 0,t&&ue.__e(t,r.__v))};var Sn=typeof requestAnimationFrame=="function";function Ga(e){var t=function(){clearTimeout(n),Sn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Sn&&requestAnimationFrame(t)}function En(e){e!=1&&yn==ue.requestAnimationFrame||((yn=ue.requestAnimationFrame)||Ga)(za)}function qe(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Nt(e){e.__c=e.__()}function Pn(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!jt(n,e[r])})}function Ln(e,t){return typeof t=="function"?t(e):t}var Bn=function(e,t,n,r){var s;t[0]=0;for(var a=1;a<t.length;a++){var o=t[a++],l=t[a]?(t[0]|=o?1:2,n[t[a++]]):t[++a];o===3?r[0]=l:o===4?r[1]=Object.assign(r[1]||{},l):o===5?(r[1]=r[1]||{})[t[++a]]=l:o===6?r[1][t[++a]]+=l+"":o?(s=e.apply(l,Bn(e,l,n,["",null])),r.push(s),l[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):r.push(l)}return r},Rn=new Map;function J(e){var t=Rn.get(this);return t||(t=new Map,Rn.set(this,t)),(t=Bn(this,t.get(e)||(t.set(e,t=function(n){for(var r,s,a=1,o="",l="",c=[0],f=function(m){a===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,m,o):a===3&&(m||o)?(c.push(3,m,o),a=2):a===2&&o==="..."&&m?c.push(4,m,0):a===2&&o&&!m?c.push(5,0,!0,o):a>=5&&((o||!m&&a===5)&&(c.push(a,0,o,s),a=6),m&&(c.push(a,m,0,s),a=6)),o=""},d=0;d<n.length;d++){d&&(a===1&&f(),f(d));for(var k=0;k<n[d].length;k++)r=n[d][k],a===1?r==="<"?(f(),c=[c],a=3):o+=r:a===4?o==="--"&&r===">"?(a=1,o=""):o=r+o[0]:l?r===l?l="":o+=r:r==='"'||r==="'"?l=r:r===">"?(f(),a=1):a&&(r==="="?(a=5,s=o,o=""):r==="/"&&(a<5||n[d][k+1]===">")?(f(),a===3&&(c=c[0]),a=c,(c=c[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(f(),a=2):o+=r),a===3&&o==="!--"&&(a=4,c=c[0])}return f(),c}(e)),t),arguments,[])).length>1?t:t[0]}var me=bn({toast:()=>{},askConfirm:async()=>!1});var N=J.bind(X),ct="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function we(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Pe(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function jn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Nn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function Xe(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function ut(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{Nn(n.call(t))}catch(a){}return}let s=t.tagName==="VIDEO"?t:t.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(a){}}function dt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Nn(t.call(e))}catch(n){}}var Dn={brand:N`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:N`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:N`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:N`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:N`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:N`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`},In={soundOff:N`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:N`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function K({name:e}){if(Dn[e])return Dn[e];if(In[e])return In[e];return null}function pt(){return N`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ne=[],An=!1,Ka='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Hn(e){if(!e)return[];return Array.from(e.querySelectorAll(Ka)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function Va(){if(An)return;An=!0,document.addEventListener("keydown",(e)=>{if(!Ne.length)return;let t=Ne[Ne.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=Hn(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],s=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(a===s||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function Le({onClose:e,className:t,labelledBy:n,children:r}){let s=A(e);s.current=e;let a=A(null);return j(()=>{Va();let o=document.activeElement,l={onClose:()=>s.current&&s.current(),card:a.current};Ne.push(l),document.body.classList.add("modal-open");let c=a.current;if(c&&(!document.activeElement||!c.contains(document.activeElement))){let f=Hn(c)[0];if(f)f.focus();else c.focus()}return()=>{let f=Ne.indexOf(l);if(f>=0)Ne.splice(f,1);if(!Ne.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),N`<div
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
  </div>`}function mt({value:e,options:t,onChange:n,invalid:r,ariaLabel:s}){let[a,o]=g(!1),l=A(null),c=A(null),f=A(null),d=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return j(()=>{if(!a)return;let m=l.current,i=(p)=>{if(m&&!m.contains(p.target))o(!1)},v=(p)=>{if(p.key==="Escape"){if(o(!1),p.stopPropagation(),f.current)f.current.focus()}};document.addEventListener(ct,i),document.addEventListener("keydown",v,!0);let y=c.current;if(y){let p=y.querySelector(".select-opt.active")||y.querySelector(".select-opt");if(p)p.focus()}return()=>{document.removeEventListener(ct,i),document.removeEventListener("keydown",v,!0)}},[a]),N`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!a){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let i=c.current;if(!i)return;let v=Array.from(i.querySelectorAll(".select-opt"));if(!v.length)return;let y=v.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),v[(y+1)%v.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),v[(y-1+v.length)%v.length].focus();else if(m.key==="Home")m.preventDefault(),v[0].focus();else if(m.key==="End")m.preventDefault(),v[v.length-1].focus();else if(m.key==="Tab")o(!1)}}>
    <button
      ref=${f}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${s||d.label}
      onClick=${()=>o(!a)}
    >
      <span class="select-label">${d.label}</span>
      <span class="select-caret" aria-hidden="true"><${K} name="chevron" /></span>
    </button>
    ${a&&N`<ul class="select-menu" role="listbox" ref=${c}>
      ${t.map((m)=>N`<li key=${m.value}>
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
  </div>`}var On=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],qa=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function gt({value:e,onChange:t,ariaLabel:n}){let[r,s]=g(!1),[a,o]=g(new Date),[l,c]=g({left:8,top:8}),f=A(null),d=A(null),k=A(null),m=(E)=>{let[I,L,u]=E.split("-");return`${u}/${L}/${I}`},i=()=>{if(r){s(!1);return}if(e){let[M,U]=e.split("-").map(Number);o(new Date(M,U-1,1))}else o(new Date);let E=k.current.getBoundingClientRect(),I=268,L=Math.min(Math.max(8,E.left),window.innerWidth-I-8),u=320,w=E.bottom+6+u>window.innerHeight-8?Math.max(8,E.top-u-6):E.bottom+6;c({left:L,top:w}),s(!0)},v=(E)=>{if(s(!1),t)t(E)};j(()=>{if(!r)return;let E=(L)=>{let u=f.current,w=d.current;if(u&&u.contains(L.target))return;if(w&&w.contains(L.target))return;s(!1)},I=(L)=>{if(L.key==="Escape")s(!1),L.stopPropagation()};return document.addEventListener(ct,E),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener(ct,E),document.removeEventListener("keydown",I,!0)}},[r]);let y=a.getFullYear(),p=a.getMonth(),S=new Date(y,p,1).getDay(),_=new Date(y,p+1,0).getDate(),P=we(),b=[];for(let E=0;E<S;E++)b.push(N`<span key=${"e"+E}></span>`);for(let E=1;E<=_;E++){let I=`${y}-${String(p+1).padStart(2,"0")}-${String(E).padStart(2,"0")}`;b.push(N`<button
      key=${I}
      type="button"
      class=${"date-day"+(I===P?" today":"")+(I===e?" selected":"")}
      aria-label=${`${E} ${On[p]} ${y}`}
      aria-current=${I===e?"date":null}
      onClick=${()=>v(I)}
    >
      ${String(E)}
    </button>`)}return N`<div class="date-field" ref=${f}>
    <button
      type="button"
      class="date-btn"
      ref=${k}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?m(e):"Pilih tanggal"}</span>
      <${K} name="calendar" />
    </button>
    ${r&&kn(N`<div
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
            onClick=${()=>o(new Date(y,p-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${On[p]} ${y}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>o(new Date(y,p+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${qa.map((E)=>N`<span key=${E} class="date-dow">${E}</span>`)}
          ${b}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>v(we())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Fn({title:e,body:t,okText:n,onClose:r}){return N`<${Le} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var ht={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},vt="#EFF1EE";var Ht=24,Ft=40;function xe(e){let t=e||{};return{name:(t.name||ht.name).trim()||ht.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function Wa(e){let t=xe(e);return t.label?`${t.name} · ${t.label}`:t.name}function Ut(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Un(e){let t=xe(e),n=[`--brand-bg-color:${t.backgroundColor||"#EFF1EE"}`],r=Ut(t);if(r)n.push(`--brand-bg-image:url("${r}")`);return n.join(";")}function ft(e,t,n){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",n)}function zn(e){let t=xe(e),n=Wa(t);document.title=n,ft("name","apple-mobile-web-app-title",t.name),ft("property","og:site_name",t.name),ft("property","og:title",`${n} — Pantau kamera rumah`),ft("name","twitter:title",`${n} — Pantau kamera rumah`)}function Ja(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error("Gambar tidak bisa dibaca.")),r.src=e})}function Xa(e,t){return new Promise((n)=>{if(typeof e.toBlob!=="function"){n(null);return}e.toBlob((r)=>n(r),"image/jpeg",t)})}async function Gn(e,t){let n=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(n)&&!((!n||n==="application/octet-stream")&&r))throw Error("Format gambar harus JPG, PNG, atau WebP.");if(!e.size)throw Error("Gambar kosong.");let s=URL.createObjectURL(e);try{let a=await Ja(s),o=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!o||!l)throw Error("Gambar tidak bisa dibaca.");let c=document.createElement("canvas"),f=c.getContext("2d");if(!f){if(e.size<=2097152)return e;throw Error("Gambar terlalu besar. Pilih gambar lain.")}let d=Math.min(1,1920/Math.max(o,l));c.width=Math.max(1,Math.round(o*d)),c.height=Math.max(1,Math.round(l*d));let k=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#EFF1EE";f.fillStyle=k,f.fillRect(0,0,c.width,c.height),f.drawImage(a,0,0,c.width,c.height);for(let m of[0.86,0.74,0.62]){let i=await Xa(c,m);if(i&&i.size>0&&i.size<=2097152)return i}if(e.size<=2097152)return e;throw Error("Gambar terlalu besar setelah diperkecil. Pilih gambar lain.")}finally{URL.revokeObjectURL(s)}}var Kn=J.bind(X);function Vn({mode:e,onAuth:t,branding:n}){let r=xe(n),[s,a]=g(""),[o,l]=g(""),[c,f]=g(!1),[d,k]=g(""),[m,i]=g(!1),v=A(null);j(()=>{if(a(""),l(""),f(!1),k(""),v.current)v.current.focus()},[e]);let y=async(S)=>{if(S.preventDefault(),k(""),e==="setup"){if(s.length<6){k("Kata sandi minimal 6 karakter.");return}if(s!==o){k("Kata sandi tidak sama.");return}}else if(!s){k("Kata sandi belum diisi.");return}i(!0);try{let _=await t(e,s);if(_)k(_||"Gagal masuk.")}finally{i(!1)}},p=e==="setup";return Kn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${y}>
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
            value=${s}
            onInput=${(S)=>a(S.currentTarget.value)}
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
          onInput=${(S)=>l(S.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${m}>
        ${p?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${d}</p>
    </form>
  </div>`}var zt=J.bind(X);function qn({empty:e,auth:t,theme:n,routeType:r,brandName:s,brandLabel:a,onToggleTheme:o,onHome:l,onScan:c,onAdd:f,onRecordings:d,onRecordingSettings:k,onBranding:m,onPassword:i,onLogout:v}){let y=n==="dark",[p,S]=g(!1);j(()=>{if(document.body.classList.toggle("nav-open",p),!p)return;let u=(w)=>{if(w.key==="Escape")S(!1)};return document.addEventListener("keydown",u),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",u)}},[p]),j(()=>{if(typeof window>"u"||typeof document>"u")return;let u=!1,w=0,M=0,U=(W)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let q=W.touches[0];if(!q)return;if(!p&&q.clientX>24)return;u=!0,w=q.clientX,M=q.clientY},T=(W)=>{if(!u)return;u=!1;let q=W.changedTouches[0];if(!q)return;let ae=q.clientX-w,Y=q.clientY-M;if(Math.abs(Y)>50||Math.abs(ae)<Math.abs(Y)*1.5)return;if(!p&&ae>=60)S(!0);else if(p&&ae<=-60)S(!1)},D=()=>{u=!1};return document.addEventListener("touchstart",U,{passive:!0}),document.addEventListener("touchend",T,{passive:!0}),document.addEventListener("touchcancel",D,{passive:!0}),()=>{document.removeEventListener("touchstart",U),document.removeEventListener("touchend",T),document.removeEventListener("touchcancel",D)}},[p]);let _=(u)=>()=>{S(!1),u()},P=r==="live"||r==="cam",b=r==="rec",E=r==="rec-settings",I=r==="branding",L=a?`${s} · ${a}`:s;return zt`<${Te}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(p)}
        onClick=${()=>S(!0)}
      >
        <${K} name="menu" />
      </button>
      <div class="brand" title=${L}>
        <${K} name="brand" />
        <span class="brand-text">
          <h1>${s}</h1>
          ${a&&zt`<span class="brand-label">${a}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!p} onClick=${()=>S(!1)}></div>
    <aside class=${"sidebar"+(p?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand" title=${L}>
          <${K} name="brand" />
          <span class="brand-text">
            <h1>${s}</h1>
            ${a&&zt`<span class="brand-label">${a}</span>`}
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
          <${K} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label="Pantau">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(P?" active":"")}
          aria-current=${P?"page":"false"}
          title="Live"
          onClick=${_(l)}
        >
          <${K} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(b?" active":"")}
          aria-current=${b?"page":"false"}
          title="Rekaman"
          onClick=${_(d)}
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
          onClick=${_(c)}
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
          onClick=${_(f)}
        >
          <${K} name="add" />
          <span class="side-label">Tambah</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label="Aplikasi">
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(I?" active":"")}
          aria-current=${I?"page":"false"}
          aria-label="Tampilan aplikasi"
          title="Tampilan aplikasi"
          onClick=${_(m)}
        >
          <${K} name="appearance" />
          <span class="side-label">Tampilan</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(E?" active":"")}
          aria-current=${E?"page":"false"}
          aria-label="Setelan rekaman"
          title="Setelan rekaman"
          onClick=${_(k)}
        >
          <${K} name="settings" />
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
          onClick=${_(i)}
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
          onClick=${_(v)}
        >
          <${K} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(y)}
          aria-label=${y?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${y?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${o}
        >
          <${K} name="sun" />
          <${K} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Ya=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Za=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",Ye=new URLSearchParams(location.search).get("mode")||(Ya||!Za?"hls":"mse");function Wn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Qa(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Jn(e,t,n){let r=!1,s=!1,a=null,o=null,l=()=>{},c=setTimeout(()=>{if(!s)m("Tidak ada video.")},Ye==="hls"?15000:12000),f=(i,v,y)=>{if(n)n(i,v,y)};f("","Menghubungkan","Menghubungkan…");let d=()=>{if(s||r)return;s=!0,clearTimeout(c),f("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)d()},e.onloadedmetadata=()=>{if(e.videoWidth>0)d()};let k=()=>{if(r)return;r=!0,clearTimeout(c);try{if(o)o.close()}catch(i){}try{if(a)a.close()}catch(i){}l()},m=(i)=>{if(r)return;r=!0,clearTimeout(c),f("error","Gagal",Qa(i||"Gagal memuat video."));try{if(o)o.close()}catch(v){}try{if(a)a.close()}catch(v){}l()};if(Ye==="mse"){let i=t();o=new WebSocket(Wn(i)),o.binaryType="arraybuffer";let v="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,y=new v;e.src=URL.createObjectURL(y);let p=null,S=!1,_=0,P=[],b=()=>{if(!p||p.updating||!P.length||r)return;let L=P.shift();_-=L.byteLength;try{p.appendBuffer(L)}catch(u){if(u.name==="QuotaExceededError")if(P.unshift(L),_+=L.byteLength,e.buffered.length)try{p.remove(0,Math.max(0,e.currentTime-10))}catch(M){}else m("Video tersendat.");else m(u.message||"Gagal memutar video.")}},E=()=>{if(!p||p.updating||r)return;let L=e.buffered;if(!L.length)return;let u=e.currentTime-15;if(u>L.start(0)+5)try{p.remove(L.start(0),u)}catch(w){}},I=()=>{if(S||o.readyState!==1||y.readyState!=="open")return;S=!0;let L=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((u)=>v.isTypeSupported(`video/mp4; codecs="${u}"`));o.send(JSON.stringify({type:"mse",value:L.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},y.addEventListener("sourceopen",I,{once:!0}),o.onopen=I,o.onmessage=(L)=>{if(r)return;if(typeof L.data==="string"){let u;try{u=JSON.parse(L.data)}catch(w){return}if(u.type==="error")m(u.value||"Gagal memuat video.");else if(u.type==="mse")try{p=y.addSourceBuffer(u.value),p.mode="segments",p.addEventListener("updateend",()=>{if(r)return;let w=e.buffered;if(w.length){let M=w.end(w.length-1);if(Math.abs(e.currentTime-M)>1.5)e.currentTime=Math.max(0,M-0.2)}E(),b()}),e.play().catch(()=>{}),b()}catch(w){m(w.message||"Browser tidak mendukung pemutaran video ini.")}}else{let u=new Uint8Array(L.data);if(P.push(u),_+=u.byteLength,P.length>240||_>8388608)P.splice(0,Math.floor(P.length/2)),_=P.reduce((w,M)=>w+M.byteLength,0);b()}}}else if(Ye==="hls")e.onerror=()=>m("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();o=new WebSocket(Wn(i)),o.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let v=typeof a.addTransceiver==="function";if(v){let y=new MediaStream,p=a.addTransceiver("video",{direction:"recvonly"});y.addTrack(p.receiver.track);let S=a.addTransceiver("audio",{direction:"recvonly"});y.addTrack(S.receiver.track),e.srcObject=y}else a.onaddstream=(y)=>{e.srcObject=y.stream};o.onopen=async()=>{try{a.onicecandidate=(p)=>{if(p.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:p.candidate.candidate}))};let y=v?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(y),o.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(y){m("Gagal menghubungkan.")}},o.onmessage=async(y)=>{try{let p=JSON.parse(y.data);if(p.type==="webrtc/candidate")await a.addIceCandidate({candidate:p.value,sdpMid:"0"});else if(p.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:p.value});else if(p.type==="error")m(p.value||"Gagal memuat video.")}catch(p){}}}if(o)o.onclose=()=>m("Koneksi terputus."),o.onerror=()=>m("Gagal menghubungkan.");return k}var er=J.bind(X);function bt({videoRef:e,streamKey:t,getName:n,paused:r,onState:s,retry:a,style:o,ariaLabel:l,muted:c}){let f=A(n);f.current=n;let d=A(s);d.current=s;let k=A(c!==!1);return k.current=c!==!1,j(()=>{let m=e.current;if(m)m.muted=c!==!1},[c]),j(()=>{let m=e.current;if(!m||r)return;m.muted=k.current;let i=Jn(m,()=>f.current(),(v,y,p)=>{if(d.current)d.current(v,y,p)});return()=>{i()}},[t,r,a]),er`<video ref=${e} autoplay playsinline style=${o} aria-label=${l}></video>`}var Gt=null;function Kt(e){Gt=e}async function Vt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function Xn(e,t){let n=await Vt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Gt)Gt()}return n}async function ne(e,t){let n=await Xn(e,t),r={};try{r=await n.json()}catch(s){}if(!n.ok){let s=n.status===502||n.status===503||n.status===504?"Server tidak bisa dihubungi lewat tunnel. Coba lagi.":`HTTP ${n.status}`,a=Error(r.error||s);throw a.status=n.status,a}return r}var qt=()=>Vt("/api/auth/status").then((e)=>e.json()),Yn=(e)=>ne("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Zn=(e)=>ne("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Qn=()=>Vt("/api/auth/logout",{method:"POST"}).catch(()=>{}),ea=(e,t,n=!1)=>ne("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:n})}),ta=()=>ne("/api/streams"),na=()=>ne("/api/meta"),aa=()=>ne("/api/scan"),ra=(e)=>ne("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Wt=(e)=>Xn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),oa=(e)=>ne("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),sa=(e,t)=>ne("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t})}),ia=(e)=>ne("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var la=()=>ne("/api/branding",{cache:"no-store"}),ca=(e)=>ne("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ua=()=>ne("/api/branding",{method:"DELETE"}),da=()=>ne("/api/branding/background",{method:"DELETE"}),pa=(e,t="image/jpeg")=>ne("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Jt=()=>ne("/api/recordings/settings"),Xt=(e)=>ne("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ma=()=>ne("/api/recordings/status");function kt(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var yt=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return ne("/api/recordings?"+n.toString())},_t=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),ga=(e,t,n,r=4)=>ne("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),fa=(e)=>ne("/api/fs/dirs?path="+encodeURIComponent(e||"")),ha=(e,t)=>ne("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function $t(e,t,n){let r=await Jt(),s=new Set(e.concat([t])),a=new Set(r.cameras===null?s:r.cameras);if(n)a.add(t);else a.delete(t);let o=Array.from(s).every((l)=>a.has(l))?null:Array.from(a);return Xt(Object.assign({},r,{cameras:o}))}var wt=J.bind(X),Re="PointerEvent"in window;function xt({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:s,onOpen:a,onEdit:o,onDelete:l}){let{toast:c,askConfirm:f}=ye(me),d=A(null),k=A(null),m=A(null),i=A(e.name);i.current=e.name;let[v,y]=g({state:"",label:"Menghubungkan",msg:""}),[p,S]=g(0),[_,P]=g(!1),[b,E]=g({s:1,x:0,y:0}),[I,L]=g(!1),[u,w]=g(!1),[M,U]=g(null),[T,D]=g(!1),W=A(null),q=A(null),ae=A(0),Y=A(0),ve=(h,C,O)=>{let R=k.current;if(!R)return{s:h,x:C,y:O};let Z=(h-1)*R.clientWidth/2,de=(h-1)*R.clientHeight/2;return{s:h,x:Math.max(-Z,Math.min(Z,C)),y:Math.max(-de,Math.min(de,O))}},re=(h)=>{let C=Math.max(1,Math.min(5,Math.round(h*100)/100));if(C===1)E({s:1,x:0,y:0});else E(ve(C,b.x,b.y))},ee=(h,C,O,R)=>{if(b.s===1||h&&h.closest&&h.closest(".overlay, button"))return!1;return W.current={id:C,x:O,y:R,vx:b.x,vy:b.y,s:b.s},L(!0),!0},ge=(h,C,O)=>{let R=W.current;if(!R||h!==R.id)return;let Z=R.vx+(C-R.x),de=R.vy+(O-R.y);E(ve(R.s,Z,de))},fe=(h)=>{let C=W.current;if(!C||h!==C.id)return;W.current=null,L(!1)},G=(h)=>{if(!ee(h.target,h.pointerId,h.clientX,h.clientY))return;h.currentTarget.setPointerCapture(h.pointerId)},te=(h)=>ge(h.pointerId,h.clientX,h.clientY),oe=(h)=>fe(h.pointerId),H=(h)=>{let C=h.touches[0];if(C&&ee(h.target,C.identifier,C.clientX,C.clientY))h.preventDefault()},V=(h)=>{let C=W.current;if(!C)return;for(let O=0;O<h.touches.length;O++){let R=h.touches[O];if(R.identifier===C.id){h.preventDefault(),ge(R.identifier,R.clientX,R.clientY);return}}},be=(h)=>{for(let C=0;C<h.changedTouches.length;C++)fe(h.changedTouches[C].identifier)},le=(h)=>{if(h.button!==0)return;if(!ee(h.target,-1,h.clientX,h.clientY))return;h.preventDefault();let C=(R)=>ge(-1,R.clientX,R.clientY),O=()=>{window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",O),fe(-1)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",O)},ce=async(h,C)=>{try{let O=await ga(i.current,h,C,4);if(O&&O.ok===!1)c(`Gagal menggerakkan kamera: ${O.error||"tidak ada keterangan"}`)}catch(O){let R=O&&O.status?O.message||"tidak ada keterangan":"server tidak bisa dihubungi";c(`Gagal menggerakkan kamera: ${R}`)}},he=()=>{let h=q.current;if(!h)return;let C=Math.max(0,500-(performance.now()-ae.current));if(q.current=null,U(null),window.clearTimeout(Y.current),C>0)Y.current=window.setTimeout(()=>ce(h,"stop"),C);else ce(h,"stop")},De=(h)=>{if(window.clearTimeout(Y.current),q.current===h)return;if(q.current){let C=q.current;q.current=null,U(null),ce(C,"stop")}q.current=h,ae.current=performance.now(),U(h),ce(h,"start")};j(()=>{let h=()=>he();window.addEventListener("blur",h);let C=()=>D(Xe()===d.current);return document.addEventListener("fullscreenchange",C),document.addEventListener("webkitfullscreenchange",C),()=>{if(window.removeEventListener("blur",h),document.removeEventListener("fullscreenchange",C),document.removeEventListener("webkitfullscreenchange",C),window.clearTimeout(Y.current),q.current){let O=q.current;q.current=null,ce(O,"stop")}}},[]);let $e=()=>{if(u)he();w(!u)},Ce=()=>{let h=m.current;if(!h||!h.videoWidth)return;let C=document.createElement("canvas");C.width=h.videoWidth,C.height=h.videoHeight;let O=C.getContext("2d");if(!O)return;O.drawImage(h,0,0),C.toBlob((R)=>{if(!R)return;let Z=document.createElement("a"),de=URL.createObjectURL(R),Se="download"in HTMLAnchorElement.prototype;if(Z.href=de,Z.download=`${i.current}-${Date.now()}.jpg`,!Se)Z.target="_blank";Z.click(),setTimeout(()=>URL.revokeObjectURL(de),Se?1000:1e4)},"image/jpeg",0.9)},Fe=()=>{let h=d.current;if(!h)return;if(Xe()===h)dt();else ut(h)},Me=async()=>{let h=i.current;if(await f({title:`Hapus kamera ${h}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(h)},B=(h,C,O)=>wt`<button
    type="button"
    key=${h}
    data-dir=${h}
    class=${M===h?"active":""}
    aria-label=${C}
    onPointerDown=${(R)=>{R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),De(h)}}
    onPointerUp=${he}
    onPointerCancel=${he}
    onLostPointerCapture=${he}
    onTouchStart=${Re?null:(R)=>{R.preventDefault(),De(h)}}
    onTouchEnd=${Re?null:he}
    onTouchCancel=${Re?null:he}
    onMouseDown=${Re?null:(R)=>{if(R.button!==0)return;if(R.preventDefault(),q.current===h)return;De(h);let Z=()=>{window.removeEventListener("mouseup",Z),he()};window.addEventListener("mouseup",Z)}}
    onKeyDown=${(R)=>{if((R.key==="Enter"||R.key===" ")&&!R.repeat)R.preventDefault(),De(h)}}
    onKeyUp=${(R)=>{if(R.key==="Enter"||R.key===" ")he()}}
    onBlur=${he}
  >
    <${K} name=${O} />
  </button>`,z="cam"+(Ye==="mse"?" mse":"")+(b.s>1?" zoomed":"")+(I?" dragging":"");return wt`<article class=${z} data-name=${e.name} ref=${d}>
    <div
      class="stage"
      ref=${k}
      onPointerDown=${G}
      onPointerMove=${te}
      onPointerUp=${oe}
      onPointerCancel=${oe}
      onTouchStart=${Re?null:H}
      onTouchMove=${Re?null:V}
      onTouchEnd=${Re?null:be}
      onTouchCancel=${Re?null:be}
      onMouseDown=${Re?null:le}
    >
      <${bt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>i.current}
        paused=${s}
        retry=${p}
        style=${`transform:translate(${b.x}px, ${b.y}px) scale(${b.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(h,C,O)=>y({state:h,label:C,msg:O||""})}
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
            class=${"iconbtn sound"+(_?" on":"")}
            aria-label=${_?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(_)}
            title="Suara"
            onClick=${()=>P(!_)}
          >
            <${K} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Ce}>
            <${K} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${T?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${Fe}
          >
            <${K} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(v.msg?" show":"")}>
        <span class="msg-text">${v.msg}</span>
        <button type="button" class="retry" hidden=${v.state!=="error"} onClick=${()=>S(p+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>re(b.s-0.25)}>
          <${K} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>re(1)}
        >
          ${b.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>re(b.s+0.25)}>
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
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${Me}>
          <${K} name="trash" /><span>Hapus</span>
        </button>
      </div>
      ${t&&wt`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!u}>
        ${n&&B("up-left","Kiri atas","upLeft")}
        ${B("up","Atas","up")}
        ${n&&B("up-right","Kanan atas","upRight")}
        ${B("left","Kiri","left")}
        ${B("right","Kanan","right")}
        ${n&&B("down-left","Kiri bawah","downLeft")}
        ${B("down","Bawah","down")}
        ${n&&B("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var Yt=J.bind(X),va=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function ba(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function ka({mode:e,editName:t,prefill:n,streams:r,onClose:s,onSaved:a,onRenamed:o}){let{toast:l}=ye(me),c=e==="edit"?t||"":"",[f,d]=g({name:c,ip:e==="add"&&n&&n.ip?n.ip:"",user:"",pass:"",url:"",serial:"",record:!0}),[k,m]=g(""),[i,v]=g({}),[y,p]=g(!1),[S,_]=g(null),[P,b]=g(0),[E,I]=g(!1),[L,u]=g(""),[w,M]=g("preview-state"),[U,T]=g({state:"",label:"",msg:""}),[D,W]=g(!1),[q,ae]=g(!1),[Y,ve]=g({text:"",ok:!0}),re=A(e==="add"&&n&&n.xaddr?n.xaddr:""),ee=A(null);ee.current=S;let ge=A(null),fe=A(null),G=A({});G.current.name=ge.current;let te=(B,z)=>(h)=>{if(G.current[B]=h,z)z.current=h};j(()=>{if(ge.current){if(ge.current.focus(),c)ge.current.select()}return()=>{if(ee.current&&ee.current.name)Wt(ee.current.name)}},[]);let oe=(B)=>{v((z)=>{if(!(B in z))return z;let h=Object.assign({},z);return delete h[B],h})},H=(B)=>{if(B&&ee.current&&ee.current.name)Wt(ee.current.name);_(null),I(!1),u(""),M("preview-state"),T({state:"",label:"",msg:""})},V=(B,z)=>{if(d((h)=>{let C=Object.assign({},h);return C[B]=z,C}),oe(B),ee.current)H(!0)},be=(B)=>{if(m(B),oe("vendor"),B!=="ezviz")d((z)=>Object.assign({},z,{serial:""}));if(ee.current)H(!0)},le=(B)=>{let z={},h=f.name.trim();if(B){let Se=ba(h);if(Se)z.name=Se}let C=f.ip.trim(),O=f.url.trim(),R=f.serial.trim();if(R&&!/^[A-Za-z0-9_-]{4,64}$/.test(R))z.serial="Nomor seri tidak valid.";if(R&&!k)z.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let Z="",de="";if(O.indexOf("rtsp://")===0||O.indexOf("rtsps://")===0)Z=O;else if(O.indexOf("/")===0)de=O;else if(O)z.url="Alamat video harus diawali rtsp:// atau /.";if(!C&&!Z&&!re.current&&!z.url)z.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(z).length)return{errors:z};return{errors:z,body:{name:h,ip:C,user:f.user,pass:f.pass,url:Z,path:de,xaddr:re.current,vendor:k,serial:R}}},ce=(B)=>{v(B);let z=Object.keys(B)[0];if(z){let h=G.current[z];if(h&&h.focus)h.focus()}},he=async()=>{ve({text:"",ok:!0}),v({});let B=le(!1);if(Object.keys(B.errors).length){ce(B.errors);return}let z=f.name.trim()||"preview",h=Object.assign({},B.body,{name:z});H(!0),W(!0),I(!0),u("Menguji koneksi…"),M("preview-state");try{let C=await ra(h),O={name:C.preview,brand:C.brand||"",model:C.model||""};ee.current=O,_(O),b((Z)=>Z+1);let R=[O.brand,O.model].filter(Boolean).join(" ");u(R?`Terhubung: ${R}`:"Terhubung. Menunggu video…")}catch(C){M("preview-state error"),u(C.message||"Gagal menghubungkan.")}finally{W(!1)}},De=(B,z,h)=>{if(T({state:B,label:z,msg:h||""}),B==="live"){let C=ee.current,O=C?[C.brand,C.model].filter(Boolean).join(" "):"";M("preview-state ok"),u(O?`Terhubung: ${O}`:"Langsung")}else if(B==="error")M("preview-state error"),u(h||"Gagal menghubungkan.")},$e=async(B)=>{B.preventDefault(),ve({text:"",ok:!0});let z=f.name.trim();if(c){let R=ba(z);if(R){ce({name:R});return}if(z===c){s();return}ae(!0);try{await sa(c,z);let Z=c;s(),l(`Kamera ${Z} diubah menjadi ${z}`),o(Z,z)}catch(Z){ve({text:Z.message||"Gagal menyimpan.",ok:!1})}finally{ae(!1)}return}v({});let h=le(!0);if(Object.keys(h.errors).length){ce(h.errors);return}ae(!0);let C=ee.current?Object.assign({},h.body,{preview:ee.current.name}):h.body,O=f.record;try{let R=await oa(C),Z=[R.brand,R.model].filter(Boolean).join(" "),de="";try{await $t(Object.keys(r),z,O)}catch(Se){de=Se.message||"tidak ada keterangan"}if(H(!0),s(),a(z),l(Z?`Kamera ${z} ditambahkan (${Z})`:`Kamera ${z} ditambahkan`),de)l(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${de}`)}catch(R){if(w.indexOf("error")>=0)u(""),M("preview-state"),I(!1),_(null);ve({text:R.message||"Gagal menyimpan.",ok:!1})}finally{ae(!1)}},Ce=k==="ezviz",Fe=k&&k!=="ezviz"?`${(va.find((B)=>B.value===k)||{label:k}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",Me=(B)=>Yt`<span class="field-error" data-error-for=${B} hidden=${!i[B]}>${i[B]||""}</span>`;return Yt`<${Le} onClose=${()=>{H(!0),s()}} labelledBy="addTitle">
    <form id="addForm" class=${c?"editing":""} novalidate onSubmit=${$e}>
      <div class="dialog-head">
        <h2 id="addTitle">${c?"Ubah kamera":"Tambah kamera"}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Tutup"
          onClick=${()=>{H(!0),s()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>Nama kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${te("name",ge)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder="contoh: teras"
            autocomplete="off"
            class=${i.name?"invalid":null}
            value=${f.name}
            onInput=${(B)=>V("name",B.currentTarget.value)}
          />
          ${Me("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">Merek kamera</span>
          <${mt}
            value=${k}
            options=${va}
            invalid=${!!i.vendor}
            ariaLabel="Merek kamera"
            onChange=${be}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${Me("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ce}>
          Nomor seri kamera (SN)
          <input
            ref=${te("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder="mis. E38485058"
            class=${i.serial?"invalid":null}
            value=${f.serial}
            onInput=${(B)=>V("serial",B.currentTarget.value)}
          />
          <span class="field-hint">
            Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera
            sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.
          </span>
          ${Me("serial")}
        </label>
        <label class="wide">
          <span>IP kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${te("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${i.ip?"invalid":null}
            value=${f.ip}
            onInput=${(B)=>V("ip",B.currentTarget.value)}
          />
          ${Me("ip")}
        </label>
        <label>
          Nama pengguna
          <input
            ref=${te("user")}
            name="user"
            autocomplete="off"
            value=${f.user}
            onInput=${(B)=>V("user",B.currentTarget.value)}
          />
        </label>
        <label>
          Kata sandi
          <span class="pass-wrap">
            <input
              ref=${te("pass")}
              name="pass"
              type=${y?"text":"password"}
              autocomplete="off"
              value=${f.pass}
              onInput=${(B)=>V("pass",B.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${y?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(y)}
              title=${y?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{p(!y),window.setTimeout(()=>{if(G.current.pass)G.current.pass.focus()},0)}}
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
            class=${i.url?"invalid":null}
            value=${f.url}
            onInput=${(B)=>V("url",B.currentTarget.value)}
          />
          ${Me("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${f.record}
            onChange=${(B)=>d((z)=>Object.assign({},z,{record:B.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!E}>
        <div id="previewMount">
          ${S&&Yt`<div class="preview-cam">
            <${bt}
              videoRef=${fe}
              streamKey=${P}
              getName=${()=>ee.current?ee.current.name:""}
              retry=${P}
              ariaLabel="Pratinjau kamera"
              onState=${De}
            />
            <span class=${"state "+U.state} hidden=${!U.label}>${U.label}</span>
            <div class=${"msg"+(U.msg?" show":"")}>
              <span class="msg-text">${U.msg}</span>
              <button type="button" class="retry" hidden=${U.state!=="error"} onClick=${he}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${w} role="status" aria-live="polite">${L}</p>
      </div>
      <p id="addResult" class=${"result "+(Y.ok?"ok":"error")} role="status" hidden=${!Y.text}>
        ${Y.text}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{H(!0),s()}}
        >
          Batal
        </button>
        <button id="addTest" type="button" class="btn" disabled=${D} onClick=${he}>
          ${D?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${q}>
          ${q?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var Ge=J.bind(X);function St({segments:e,loading:t,error:n,activeId:r,showCamera:s,onPick:a}){if(t)return Ge`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return Ge`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return Ge`<p class="rec-empty">Belum ada rekaman pada tanggal ini.</p>`;return Ge`<ul class="rec-list">
    ${e.map((o)=>Ge`<li key=${o.id} class=${r===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===o.id?" active":"")}
          onClick=${()=>a(o)}
        >
           ${s&&Ge`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Pe(o.startedAt)}–${Pe(o.endedAt)}</span>
             <span class="rec-size">${jn(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var Zt=J.bind(X),Et="PointerEvent"in window;function ya(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function Ct({src:e,label:t,variant:n,onBackLive:r,onClose:s,toast:a}){let o=A(null),l=A(null),c=A(null),f=A(!1),[d,k]=g(!1),[m,i]=g(!1),[v,y]=g({text:"0:00 / 0:00",seek:0}),p=A(a);p.current=a,j(()=>{let u=l.current;if(!u||!e)return;u.muted=!1,i(!1),u.src=e,f.current=!1,y({text:"0:00 / 0:00",seek:0}),u.play().catch(()=>{});let w=()=>k(!u.paused),M=()=>i(u.muted),U=()=>{let D=`${ya(u.currentTime)} / ${ya(u.duration)}`;if(!f.current&&Number.isFinite(u.duration)&&u.duration>0){let W=Math.round(u.currentTime/u.duration*1000);y({text:D,seek:W})}else y((W)=>({text:D,seek:W.seek}))},T=()=>{let D=u.error&&u.error.code;if(D&&p.current)p.current(`Rekaman tidak dapat diputar di browser ini (kode ${D}).`)};return u.addEventListener("play",w),u.addEventListener("pause",w),u.addEventListener("timeupdate",U),u.addEventListener("loadedmetadata",U),u.addEventListener("durationchange",U),u.addEventListener("volumechange",M),u.addEventListener("error",T),w(),M(),U(),()=>{u.removeEventListener("play",w),u.removeEventListener("pause",w),u.removeEventListener("timeupdate",U),u.removeEventListener("loadedmetadata",U),u.removeEventListener("durationchange",U),u.removeEventListener("volumechange",M),u.removeEventListener("error",T),u.pause(),u.removeAttribute("src"),u.load()}},[e]);let S=()=>{let u=l.current;if(!u)return;if(u.paused)u.play().catch(()=>{});else u.pause()},_=()=>{let u=l.current;if(!u)return;u.muted=!u.muted,i(u.muted)},P=()=>{if(Xe()){dt();return}let u=o.current&&o.current.closest(".cam-playback")||o.current;if(u)ut(u)},b=()=>{f.current=!0},E=(u)=>{let w=l.current,M=Number(u.currentTarget.value);if(y((U)=>({text:U.text,seek:M})),w&&Number.isFinite(w.duration)&&w.duration>0)w.currentTime=M/1000*w.duration},I=()=>{f.current=!1},L=Zt`<input
    ref=${c}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(v.seek)}
    aria-label="Posisi video"
    onPointerDown=${b}
    onInput=${E}
    onPointerUp=${I}
    onPointerCancel=${I}
    onTouchStart=${Et?null:b}
    onTouchEnd=${Et?null:I}
    onTouchCancel=${Et?null:I}
    onMouseDown=${Et?null:()=>{b();let u=()=>{window.removeEventListener("mouseup",u),I()};window.addEventListener("mouseup",u)}}
    onBlur=${I}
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
              onClick=${_}
            >
              <${K} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${P}>
              <${K} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${S}>
          <${K} name=${d?"pause":"play"} />
        </button>
        <span class="ptime">${v.text}</span>
        ${L}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return Zt`<div class="player" ref=${o}>
    <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${S}>
        <${K} name=${d?"pause":"play"} />
      </button>
      <span class="ptime">${v.text}</span>
      ${L}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?"Nyalakan suara":"Bisukan"}
        onClick=${_}
      >
        <${K} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${P}>
        <${K} name="full" />
      </button>
    </div>
  </div>`}var Qt=J.bind(X);function _a({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:s,initialDate:a="",recStatus:o,refreshStatus:l,recVersion:c,onBack:f,onEdit:d,onDelete:k}){let{toast:m}=ye(me),[i,v]=g(a||we()),[y,p]=g([]),[S,_]=g(!0),[P,b]=g(""),[E,I]=g(null),[L,u]=g(null),w=A(null);j(()=>{v(a||we())},[a]),j(()=>{let G=`#/cam/${e.name}?date=${encodeURIComponent(i||we())}`;if(location.hash!==G)history.replaceState(null,"",G)},[e.name,i]);let M=o&&o.cameras?o.cameras[e.name]:void 0,U=!!M&&M.state==="recording",T=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[D,W]=g(T);j(()=>{W(T)},[T,e.name]);let q=!!(o&&o.cameras),ae=!1,Y="",ve="rec-note";if(q)if(M&&M.state==="recording")ae=!1;else if(M&&M.state==="connecting")ae=!0,Y="Menghubungkan perekam…";else if(M&&M.state==="error")ae=!0,Y=`Rekaman gagal: ${M.error||"tidak ada keterangan"}`,ve="rec-note error";else ae=!0,Y="Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.";j(()=>{let G=!0,te=async(H=!1)=>{if(!H)_(!0),b("");try{let V=await yt(e.name,i||we());if(!G)return;p(V.segments||[])}catch(V){if(!G||H)return;p([]),b(V.message||"tidak ada keterangan")}finally{if(G&&!H)_(!1)}};te();let oe=kt(()=>{te(!0)});return()=>{G=!1,oe()}},[e.name,i,c]),j(()=>{if(M&&M.state==="connecting"){let G=setTimeout(()=>l(),1000);return()=>clearTimeout(G)}},[o,e.name]),j(()=>{if(L&&w.current){let G=w.current.getBoundingClientRect(),te=window.innerHeight||document.documentElement.clientHeight,oe=0;if(G.top<0)oe=G.top;else if(G.bottom>te)oe=Math.min(G.bottom-te,G.top);if(oe)window.scrollBy(0,oe)}},[L]);let re=(G)=>{u(null),I(null),v(G)},ee=(G)=>{I(G.id),u(G)},ge=()=>{u(null),I(null),l()},fe=async(G)=>{let te=G.currentTarget.checked;W(te);try{await $t(s,e.name,te),m(te?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),l(),setTimeout(()=>l(),1500)}catch(oe){W(!te),m(`Gagal mengubah pengaturan rekaman: ${oe.message||"tidak ada keterangan"}`)}};return Qt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${f}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!U}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!L}>
          ${!L&&Qt`<${xt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${U}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${d}
            onDelete=${k}
          />`}
        </div>
        ${L&&Qt`<div ref=${w}>
          <${Ct}
            key=${L.id}
            src=${_t(L.id,!1)}
            variant="cam"
            label=${`Memutar ${Pe(L.startedAt)}–${Pe(L.endedAt)}`}
            onBackLive=${ge}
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
                onChange=${fe}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${gt} value=${i} ariaLabel="Pilih tanggal" onChange=${re} />
          </div>
        </div>
        <p id="camRecNote" class=${ve} hidden=${!ae}>${Y}</p>
        <${St}
          segments=${y}
          loading=${S}
          error=${P}
          activeId=${E}
          showCamera=${!1}
          onPick=${ee}
        />
      </div>
    </div>
  </section>`}var en=J.bind(X);function $a({streams:e,streamsReady:t=!0,initialCamera:n="",initialDate:r="",recVersion:s,onBack:a,onOpenSettings:o}){let{toast:l}=ye(me),[c,f]=g(n),[d,k]=g(r||we()),[m,i]=g([]),[v,y]=g(!0),[p,S]=g(""),[_,P]=g(null),[b,E]=g(null),I=[{value:"",label:"Semua kamera"}].concat(e.map((w)=>({value:w,label:w}))),L=e.join("|");return j(()=>{f(n)},[n]),j(()=>{k(r||we())},[r]),j(()=>{if(!t||!c)return;if(e.indexOf(c)<0)f("")},[t,L,c]),j(()=>{let w=new URLSearchParams;if(c)w.set("camera",c);w.set("date",d||we());let M=`#/rekaman?${w.toString()}`;if(location.hash!==M)history.replaceState(null,"",M)},[c,d]),j(()=>{E(null),P(null);let w=!0,M=async(T=!1)=>{if(!T)y(!0),S("");try{let D=await yt(c,d||we());if(!w)return;i(D.segments||[])}catch(D){if(!w||T)return;i([]),S(D.message||"tidak ada keterangan")}finally{if(w&&!T)y(!1)}};M();let U=kt(()=>{M(!0)});return()=>{w=!1,U()}},[c,d,s]),en`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${mt} value=${c} options=${I} ariaLabel="Kamera" onChange=${f} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${gt} value=${d} ariaLabel="Pilih tanggal" onChange=${k} />
          </div>
        </div>
        <${St}
          segments=${m}
          loading=${v}
          error=${p}
          activeId=${_}
          showCamera=${!c}
          onPick=${(w)=>{P(w.id),E(w)}}
        />
      </div>
      <div class=${"rec-right"+(b?" has-player":"")}>
        ${b?en`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Pe(b.startedAt)}–${Pe(b.endedAt)}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{E(null),P(null)}}
                >
                  Tutup pemutaran
                </button>
              </div>
              <${Ct}
                key=${b.id}
                src=${_t(b.id,!1)}
                variant="page"
                toast=${l}
              />`:en`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var Mt=J.bind(X),wa={status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!1};function xa({scan:e,onScan:t,onClose:n,onAdd:r}){let{status:s,statusError:a,devices:o,scanning:l}=e;return Mt`<${Le} onClose=${n} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${n}>×</button>
    </div>
    <p class=${"scan-status"+(a?" error":"")} role="status" aria-live="polite">${s}</p>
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
  <//>`}var He=J.bind(X);function Sa({initialPath:e,onClose:t,onChoose:n}){let[r,s]=g(""),[a,o]=g(null),[l,c]=g([]),[f,d]=g([]),[k,m]=g(""),[i,v]=g(""),[y,p]=g(""),[S,_]=g(!1),[P,b]=g(!0),E=async(u)=>{p(""),_(!1),b(!0);try{let w=await fa(u||"");s(w.path),o(w.parent),m(w.path),d(w.shortcuts||[]),c(w.dirs||[]),v("")}catch(w){c([]),p(w.message||"Gagal membuka folder."),_(!0)}finally{b(!1)}};j(()=>{E(e||"")},[]);let I=async()=>{let u=i.trim();if(!u){p("Nama folder belum diisi."),_(!0);return}try{let w=await ha(r,u);await E(w.path)}catch(w){p(w.message||"Gagal membuat folder."),_(!0)}},L=(u,w,M)=>He`<li key=${u}>
      <button type="button" onClick=${w}>
        <span>${u}</span>
        ${M&&He`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return He`<${Le} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(u)=>{u.preventDefault(),E(k.trim())}}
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
      ${f.map((u)=>He`<button key=${u.path} type="button" class="btn" onClick=${()=>E(u.path)}>${u.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${P?He`<li class="dir-empty">Memuat daftar folder…</li>`:He`
            ${a?L("..",()=>E(a)):null}
            ${l.map((u)=>L(u.name,()=>E(u.path),!u.writable))}
            ${!a&&!l.length?He`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${i}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(u)=>v(u.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${I}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(S?" error":"")} role="status" aria-live="polite">${y}</p>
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
  <//>`}var Tt=J.bind(X);function Ea({streams:e,onSaved:t}){let{toast:n}=ye(me),[r,s]=g(""),[a,o]=g("7"),[l,c]=g("30"),[f,d]=g("1"),[k,m]=g(new Set(e)),[i,v]=g(!0),[y,p]=g(!0),[S,_]=g(""),[P,b]=g(!1),[E,I]=g(!1),[L,u]=g(!1),w=e.join("|");j(()=>{let T=!0;return Jt().then((D)=>{if(!T)return;s(D.dir||""),o(String(D.maxDays||7)),c(String(D.maxGB||30)),d(String(D.segmentMinutes||1)),v(D.cameras===null),m(new Set(D.cameras===null?e:D.cameras||[]))}).catch((D)=>{if(!T)return;_(D.message||"Gagal memuat setelan rekaman."),b(!0)}).finally(()=>{if(T)p(!1)}),()=>{T=!1}},[]),j(()=>{if(!i)return;m(new Set(w?w.split("|"):[]))},[w,i]);let M=(T,D)=>{v(!1),m((W)=>{let q=new Set(W);if(D)q.add(T);else q.delete(T);return q})},U=async()=>{_(""),b(!1);let T=e.every((D)=>k.has(D))?null:Array.from(k);I(!0);try{await Xt({dir:r.trim(),maxDays:Number(a),maxGB:Number(l),segmentMinutes:Number(f),cameras:T}),n("Setelan rekaman disimpan"),t()}catch(D){_(D.message||"Gagal menyimpan setelan rekaman."),b(!0)}finally{I(!1)}};return Tt`<section id="recSettingsPage" class="camera-page settings-page">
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
            <button type="button" class="btn" disabled=${y||E} onClick=${()=>u(!0)}>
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
            onInput=${(T)=>o(T.currentTarget.value)}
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
            onInput=${(T)=>c(T.currentTarget.value)}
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
            value=${f}
            onInput=${(T)=>d(T.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">Kamera yang direkam</span>
        <div class="rec-cams">
          ${e.map((T)=>Tt`<label key=${T}>
              <input
                type="checkbox"
                value=${T}
                checked=${k.has(T)}
                onChange=${(D)=>M(T,D.currentTarget.checked)}
              />
              ${T}
            </label>`)}
          ${!e.length&&Tt`<span class="rec-empty">Belum ada kamera.</span>`}
        </div>
        <p class="hint rec-hint">
          Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(P?" error":"")} role="status" aria-live="polite">${S}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${y||E} onClick=${U}>
          ${E?"Menyimpan…":"Simpan pengaturan"}
        </button>
      </div>
    </div>
    ${L&&Tt`<${Sa}
      initialPath=${r}
      onClose=${()=>u(!1)}
      onChoose=${(T)=>s(T)}
    />`}
  </section>`}var tr=J.bind(X);function Ca({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=ye(me),[s,a]=g(""),[o,l]=g(""),[c,f]=g(""),[d,k]=g(""),[m,i]=g(!0),[v,y]=g(!1),[p,S]=g(!1);return tr`<${Le} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(P)=>{if(P.preventDefault(),k(""),e&&!p&&!s){k("Kata sandi saat ini belum diisi."),i(!1);return}if(o.length<6){k("Kata sandi minimal 6 karakter."),i(!1);return}if(o!==c){k("Kata sandi baru tidak sama."),i(!1);return}y(!0);try{await ea(p?"":s,o,p),t(),r("Kata sandi diperbarui"),n()}catch(b){k(b.message||"Gagal menyimpan."),i(!1)}finally{y(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||p}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
            onInput=${(P)=>a(P.currentTarget.value)}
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
            value=${o}
            onInput=${(P)=>l(P.currentTarget.value)}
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
            onInput=${(P)=>f(P.currentTarget.value)}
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
  <//>`}var Be=J.bind(X),nr=[{label:"Kertas",value:""},{label:"Hangat",value:"#F5F0E6"},{label:"Sejuk",value:"#EDF3F8"},{label:"Mawar",value:"#F7EEF1"},{label:"Gelap",value:"#1F2933"}],tn=/^#[0-9A-Fa-f]{6}$/;function Ma({branding:e}){let t=xe(e);return Be`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")}
    style=${Un(t)}
    aria-hidden="true"
  ></div>`}function Ta({branding:e,onSaved:t}){let{toast:n,askConfirm:r}=ye(me),s=xe(e),[a,o]=g(s.name),[l,c]=g(s.label),[f,d]=g(s.backgroundColor),[k,m]=g({}),[i,v]=g(""),[y,p]=g(!1),[S,_]=g(!1),[P,b]=g(null),[E,I]=g(""),[L,u]=g(""),[w,M]=g(!1),U=A(null),T=A("");j(()=>{if(o(s.name),c(s.label),d(s.backgroundColor),m({}),v(""),p(!1),b(null),I(""),u(""),M(!1),T.current)URL.revokeObjectURL(T.current),T.current=""},[s.name,s.label,s.backgroundColor,s.hasImage,s.imageVersion]),j(()=>()=>{if(T.current)URL.revokeObjectURL(T.current)},[]);let D=s.hasImage&&!w,W=L||(D?Ut(s):""),q=tn.test(f.trim())?f.trim().toUpperCase():vt,ae=`--brand-preview-color:${q};${W?`--brand-preview-image:url("${W}")`:""}`,Y=(H)=>m((V)=>V[H]?Object.assign({},V,{[H]:""}):V),ve=()=>{let H={},V=a.trim(),be=l.trim(),le=f.trim().toUpperCase();if(!V)H.name="Nama aplikasi wajib diisi.";else if(Array.from(V).length>Ht)H.name="Nama aplikasi maksimal 24 karakter.";if(Array.from(be).length>Ft)H.label="Label lokasi maksimal 40 karakter.";if(le&&!tn.test(le))H.color="Warna latar harus format #RRGGBB.";return H},re=()=>{if(T.current)URL.revokeObjectURL(T.current),T.current=""},ee=async(H)=>{let V=H.currentTarget,be=V.files&&V.files[0];if(V.value="",!be)return;Y("image");try{let le=await Gn(be,tn.test(f.trim())?f.trim():vt);re();let ce=URL.createObjectURL(le);T.current=ce,b(le),I(be.name),u(ce),M(!1)}catch(le){m((ce)=>Object.assign({},ce,{image:le.message||"Gambar gagal diproses."}))}},ge=()=>{if(re(),b(null),I(""),u(""),s.hasImage)M(!0);Y("image")},fe=async()=>{let H=ve();if(m(H),Object.keys(H).some((V)=>H[V]))return;_(!0),v(""),p(!1);try{if(P)await pa(P,P.type||"image/jpeg");else if(w&&s.hasImage)await da();let V=await ca({name:a.trim(),label:l.trim(),backgroundColor:f.trim().toUpperCase()});re(),b(null),I(""),u(""),M(!1),t(V),n("Tampilan disimpan")}catch(V){v(V.message||"Gagal menyimpan tampilan."),p(!0)}finally{_(!1)}},G=async()=>{if(!await r({title:"Kembalikan tampilan ke default?",body:"Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.",ok:"Kembalikan"}))return;_(!0),v(""),p(!1);try{let V=await ua();re(),b(null),I(""),u(""),M(!1),t(V),n("Tampilan dikembalikan ke default")}catch(V){v(V.message||"Gagal mengembalikan tampilan."),p(!0)}finally{_(!1)}},te=a.trim()||"Sawang",oe=l.trim();return Be`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>Tampilan</h2>
        <span class="page-sub">Nama, label lokasi, dan latar aplikasi</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${S} onClick=${G}>Kembalikan default</button>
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
            onInput=${(H)=>{o(H.currentTarget.value),Y("name")}}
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
            onInput=${(H)=>{c(H.currentTarget.value),Y("label")}}
          />
          ${k.label&&Be`<span class="field-error" role="alert">${k.label}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">Warna latar</label>
          <div class="brand-swatches" role="group" aria-label="Pilihan warna latar">
            ${nr.map((H)=>Be`<button
                key=${H.value||"default"}
                type="button"
                class=${"brand-swatch"+(f.trim().toUpperCase()===H.value?" active":"")}
                style=${`background:${H.value||vt};color:${H.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(f.trim().toUpperCase()===H.value)}
                title=${H.label}
                onClick=${()=>{d(H.value),Y("color")}}
              ><span>${H.label}</span></button>`)}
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
            onInput=${(H)=>{d(H.currentTarget.value),Y("color")}}
          />
          ${k.color&&Be`<span class="field-error" role="alert">${k.color}</span>`}
          <span class="field-hint">Dipakai jika gambar latar kosong.</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">Gambar latar</span>
          <input
            ref=${U}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Pilih gambar latar"
            onChange=${ee}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${S} onClick=${()=>U.current&&U.current.click()}>
              ${W?"Ganti gambar":"Pilih gambar"}
            </button>
            ${W&&Be`<button type="button" class="btn del" disabled=${S} onClick=${ge}>Hapus gambar</button>`}
            <span class="brand-image-state">
              ${E||(D?"Gambar aktif":"Belum ada gambar")}
            </span>
          </div>
          ${k.image&&Be`<span class="field-error" role="alert">${k.image}</span>`}
          <span class="field-hint">JPG, PNG, atau WebP · maks. 2 MB</span>
        </div>
        <p class=${"brand-msg"+(y?" error":"")} role="status" aria-live="polite">${i}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${S} onClick=${fe}>
            ${S?"Menyimpan…":"Simpan perubahan"}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>Pratinjau</h3>
        <div class=${"brand-preview"+(W?" has-image":"")} style=${ae}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${K} name="brand" />
                <span class="brand-text">
                  <strong>${te}</strong>
                  ${oe&&Be`<small>${oe}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title="Warna latar">
                <span class="brand-preview-color-dot" style=${`background:${q}`}></span>
                <span>${q}</span>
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
  </section>`}var _e=J.bind(X);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Ra(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,n,r]=e.split("-").map(Number),s=new Date(t,n-1,r);return s.getFullYear()===t&&s.getMonth()===n-1&&s.getDate()===r?e:void 0}function Pa(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),n=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),s=Ra(r.get("date")),a=n.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(a)return{type:"cam",name:a[1],date:s};if(n==="/rekaman"){let o=r.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:s}}if(n==="/pengaturan-rekaman")return{type:"rec-settings"};if(n==="/tampilan")return{type:"branding"};return{type:"live"}}function ar(){let[e,t]=g(null),[n,r]=g(!1),[s,a]=g("login"),[o,l]=g(!1),[c,f]=g([]),[d,k]=g({ptz:new Set,diag:new Set}),[m,i]=g({}),[v,y]=g(""),[p,S]=g(Pa()),[_,P]=g(!1),[b,E]=g(null),[I,L]=g(wa),u=A(0),[w,M]=g(null),[U,T]=g(""),[D,W]=g(!1),[q,ae]=g(0),[Y,ve]=g(document.documentElement.dataset.theme==="dark"?"dark":"light"),[re,ee]=g(()=>xe(ht)),ge=A(0),fe=A(new Map),G=A(p);G.current=p;let te=A(c);te.current=c;let oe=A(b);oe.current=b;let H=A(0),V=A(null),be=A(!1),le=Je((x)=>{T(x),window.clearTimeout(H.current),H.current=window.setTimeout(()=>T(""),3000)},[]),ce=Je((x)=>new Promise((F)=>{V.current=F,M(x)}),[]),he=(x)=>{M(null);let F=V.current;if(V.current=null,F)F(x)},De=(x)=>{let F=fe.current,se=[],pe=new Set;for(let ie of Object.keys(x)){pe.add(ie);let Ee=F.get(ie);if(Ee===void 0)Ee=++ge.current,F.set(ie,Ee);se.push({id:Ee,name:ie})}for(let ie of Array.from(F.keys()))if(!pe.has(ie))F.delete(ie);f(se)},$e=Je(async()=>{try{let x=await ma();i(x||{})}catch(x){}},[]),Ce=Je(async()=>{y("");try{let x=await ta(),F=await na().catch(()=>null);De(x||{}),k({ptz:new Set(Array.isArray(F&&F.ptz)?F.ptz:[]),diag:new Set(Array.isArray(F&&F.ptzDiag)?F.ptzDiag:[])}),P(!0),$e()}catch(x){y("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[$e]);j(()=>(Kt(()=>{r(!1),a("login")}),()=>Kt(null)),[]),j(()=>{let x=!0;return qt().then((F)=>{if(!x)return;if(t(F),r(!!F.authed),a(F.setup?"setup":"login"),l(!0),F.authed)Ce()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{x=!1}},[]),j(()=>{let x=()=>S(Pa());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),j(()=>{if(!_||p.type!=="cam")return;if(!c.some((x)=>x.name===p.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[p,c,_]),j(()=>{if(!n)return;$e();let x=window.setInterval($e,3000);return()=>window.clearInterval(x)},[n,$e]),j(()=>{let x=()=>{if(document.hidden){if(G.current.type!=="rec"&&te.current.length)W(!0),be.current=!0;return}if(be.current){if(be.current=!1,W(!1),oe.current)return;Ce()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[Ce]),j(()=>{document.documentElement.dataset.theme=Y;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",Y==="dark"?"#1A1F27":"#EFF1EE")},[Y]),j(()=>{let x=!0;return la().then((F)=>{if(x)ee(xe(F))}).catch(()=>{}),()=>{x=!1}},[]),j(()=>{zn(re)},[re]),j(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(H.current)},[]);let Fe=async(x,F)=>{try{if(x==="setup")await Zn(F);else await Yn(F);let se=await qt().catch(()=>null);if(se)t(se),a(se.setup?"setup":"login");return r(!0),await Ce(),null}catch(se){return se.message||"Gagal masuk."}},Me=async()=>{await Qn(),location.reload()},B=()=>{let x=Y==="dark"?"light":"dark";ve(x);try{localStorage.setItem("sawang-theme",x)}catch(F){}},z=(x)=>E({type:"add",prefill:x}),h=(x)=>E({type:"edit",name:x}),C=async()=>{let x=++u.current;L({status:"Memindai jaringan…",statusError:!1,devices:[],scanning:!0});try{let F=await aa();if(x!==u.current)return;let se=F.devices||[],pe=F.subnet||"jaringan lokal";L({devices:se,scanning:!1,statusError:!1,status:se.length?`${se.length} perangkat ditemukan di ${pe}.`:`Tidak ada kamera ditemukan di ${pe||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`})}catch(F){if(x!==u.current)return;L({devices:[],scanning:!1,statusError:!0,status:`Gagal memindai: ${F.message||"tidak ada keterangan"}`})}},O=()=>{E({type:"scan"}),C()},R=()=>{if(b&&b.type==="add"&&b.fromScan){E({type:"scan"});return}E(null)},Z=(x,F)=>{let se=fe.current.get(x);if(fe.current.delete(x),se!==void 0)fe.current.set(F,se);if(f((pe)=>pe.map((ie)=>ie.name===x?{id:ie.id,name:F}:ie)),k((pe)=>{let ie=new Set(pe.ptz),Ee=new Set(pe.diag);if(ie.delete(x))ie.add(F);if(Ee.delete(x))Ee.add(F);return{ptz:ie,diag:Ee}}),G.current.type==="cam"&&G.current.name===x){let pe=location.hash.indexOf("?"),ie=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${F}${ie}`);let Ee=Ra(new URLSearchParams(ie.slice(1)).get("date"));S({type:"cam",name:F,date:Ee})}},de=async()=>{if(G.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await Ce(),$e()},Se=async(x)=>{try{if(await ia(x),le(`Kamera ${x} dihapus`),fe.current.delete(x),f((F)=>F.filter((se)=>se.name!==x)),k((F)=>{let se=new Set(F.ptz),pe=new Set(F.diag);return se.delete(x),pe.delete(x),{ptz:se,diag:pe}}),G.current.type==="cam"&&G.current.name===x)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});$e()}catch(F){le(`Gagal menghapus kamera: ${F.message||"tidak ada keterangan"}`)}},Ba=lt(()=>({toast:le,askConfirm:ce}),[le,ce]),nn=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let an=_e`<${Ma} branding=${re} />`;if(!n)return _e`<${Te}>
      ${an}
      <${Vn} mode=${s} onAuth=${Fe} branding=${re} />
    <//>`;let Ke=p.type==="cam"?c.find((x)=>x.name===p.name):void 0,Ze=c.map((x)=>x.name),rn={};for(let x of Ze)rn[x]=!0;let Ue=null;if(p.type==="branding")Ue=_e`<${Ta}
      branding=${re}
      onSaved=${(x)=>ee(xe(x))}
    />`;else if(p.type==="rec-settings")Ue=_e`<${Ea}
      streams=${Ze}
      onSaved=${()=>{$e(),ae((x)=>x+1)}}
    />`;else if(p.type==="rec")Ue=_e`<${$a}
      streams=${Ze}
      streamsReady=${_}
      initialCamera=${p.camera||""}
      initialDate=${p.date||""}
      recVersion=${q}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(p.type==="cam"){if(Ke)Ue=_e`<${_a}
        key=${Ke.id}
        camera=${Ke}
        hasPtz=${d.ptz.has(Ke.name)}
        hasDiag=${d.diag.has(Ke.name)}
        paused=${D}
        streams=${Ze}
        initialDate=${p.date||""}
        recStatus=${m}
        refreshStatus=${$e}
        recVersion=${q}
        onBack=${()=>{location.hash=""}}
        onEdit=${h}
        onDelete=${Se}
      />`}else Ue=_e`<${Te}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${c.length===0}>
        ${c.map((x)=>_e`<${xt}
            key=${x.id}
            camera=${x}
            hasPtz=${d.ptz.has(x.name)}
            hasDiag=${d.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${D}
            onOpen=${(F)=>{location.hash=`#/cam/${F}`}}
            onEdit=${h}
            onDelete=${Se}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||c.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${O}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>z()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return _e`<${me.Provider} value=${Ba}>
    ${an}
    <div class="app-shell">
      <${qn}
        empty=${_&&c.length===0}
        auth=${nn}
        theme=${Y}
        routeType=${p.type}
        brandName=${re.name}
        brandLabel=${re.label}
        onToggleTheme=${B}
        onHome=${()=>{location.hash=""}}
        onScan=${O}
        onAdd=${()=>z()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")S({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")S({type:"branding"});else location.hash="#/tampilan"}}
        onPassword=${()=>E({type:"password"})}
        onLogout=${Me}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!v}>${v}</div>
        ${Ue}
      </div>
    ${b&&b.type==="scan"&&_e`<${xa}
      scan=${I}
      onScan=${C}
      onClose=${()=>E(null)}
      onAdd=${(x)=>E({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${b&&(b.type==="add"||b.type==="edit")&&_e`<${ka}
      key=${b.type==="edit"?`edit:${b.name}`:"add"}
      mode=${b.type==="edit"?"edit":"add"}
      editName=${b.type==="edit"?b.name:void 0}
      prefill=${b.type==="add"?b.prefill:void 0}
      streams=${rn}
      onClose=${R}
      onSaved=${async(x)=>{E(null),await de(x)}}
      onRenamed=${Z}
    />`}
    ${b&&b.type==="password"&&_e`<${Ca}
      hasPassword=${!!nn.hasPassword}
      onClose=${()=>E(null)}
      onSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`}
    ${w&&_e`<${Fn}
      title=${w.title}
      body=${w.body}
      okText=${w.ok}
      onClose=${he}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!U}>${U}</div>
    </div>
  <//>`}function rr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}rr();var La=document.getElementById("root");if(La)vn(_e`<${ar} />`,La);})();
