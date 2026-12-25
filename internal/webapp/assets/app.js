(()=>{var q,zt,na,Me,yt,Xe,Kt,qe,Ut,wt,kt,Vt,Fe=Symbol.for("pv"),Ye={},Ze=[],aa=/^m(i|n|o|s|text|space)$/,Gt=Array.isArray,xt=Ze.slice,Le=Object.assign;function Pe(e){e&&e.parentNode&&e.remove()}function U(e,t,n){var r,s,a,o={},c=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:o[a]=t[a];return c>2&&(o.children=c>3?xt.call(arguments,2):n),Oe(e,o,r,s,null)}function Oe(e,t,n,r,s){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Fe,__v:s||++zt,__i:-1,__u:0};return!s&&q.vnode&&q.vnode(a),a}function $e(e){return e.children}function We(e,t){this.props=e,this.context=t,this.__g=0}function Re(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Re(e.__,e.__i+1)}function $t(e){(8&e.__g||(e.__g|=8,Me.push(e),Xe++))&&yt==q.debounceRendering||((yt=q.debounceRendering)||queueMicrotask)(qt)}function qt(){try{for(var e,t,n,r,s,a,o,c=1;Me.length;)if(q.__k&&q.__k(),Me.length>c&&Me.sort(Kt),e=Me.shift(),c=Me.length,e&&8&e.__g&&(s=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Le({constructor:Fe},t)).__v=t.__v+1,q.vnode&&q.vnode(n),St(s,n,t,e.__n,s.namespaceURI,32&t.__u?[r]:null,a,r||Re(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,Yt(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(p){return p&&(n.__e=p.__e)})}finally{(Xe=Me.length)&&(yt||queueMicrotask)(qt)}}function Wt(e,t,n,r,s,a,o,c,p,v,d){var b,u,i,h,_,f,w,E=r.__k||Ze;for(Gt(t)||(t=[t]),p=ra(n,t,E,p,f=t.length),b=0;b<f;b++)(i=n.__k[b])!=null&&(u=~i.__i&&E[i.__i]||Ye,i.__i=b,w=St(e,i,u,s,a,o,c,p,v,d),h=i.__e,(u.ref!=i.ref||8&u.__u)&&(u.ref&&Et(u.ref,null,i,u),i.ref&&d.push(i.ref,i.__c||h,i)),_=_||h,!(4&i.__u)||i.__v&&p&&p==u.__e&&typeof i.type=="function"?typeof i.type=="function"&&w!==void 0?p=w:h&&(p=h.nextSibling):p=Jt(i,p,e,!u.__v),u.__&&(u.__=u.__e=null),i.__u&=-21);return n.__e=_,p}function ra(e,t,n,r,s){var a,o,c,p,v,d,b,u,i,h=n.length,_=h,f=0,w=0,E=e.__k=Array(s);for(a=0;a<s;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=E[a]=Oe(null,o):Gt(o)?o=E[a]=Oe($e,{children:o}):o.constructor===Fe&&o.__b?o=E[a]=Oe(o.type,o.props,o.key,o.ref,o.__v):E[a]=o,p=a+f,o.__=e,o.__b=e.__b+1,c=null,~(v=o.__i=oa(o,n,p,_))&&(_--,(c=n[v])&&(c.__u|=2)),c&&c.__v?(o.__u|=16,v==p-1?f--:v==p+1?f++:v!=p&&(v>p?f--:f++,w=1)):(~v||(s>h?f--:s<h&&f++),typeof o.type!="function"&&(o.__u|=4))):E[a]=null;if(w){for(d=[],b=[],a=0;a<s;a++)if((o=E[a])&&16&o.__u){for(f=0,u=d.length;f<u;)d[i=f+u>>1]<o.__i?f=i+1:u=i;d[f]=o.__i,b[a]=f+1}for(f=d.length;a--;)b[a]&&(b[a]==f?f--:E[a].__u|=4)}if(_)for(a=0;a<h;a++)!(c=n[a])||2&c.__u||(c.__e==r&&(r=Re(c)),Ct(c,c));return r}function Jt(e,t,n,r){var s,a,o,c,p;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(o=s[a])&&(o.__=e,t=Jt(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=Re(e))&&!t.parentNode&&(t=null),c=e.__e,p=t;p&&p.nodeType==8;)p=p.nextSibling;for(c!=p&&(!r&&n.moveBefore&&c.parentNode?n.moveBefore(c,t):n.insertBefore(c,t||null)),t=c;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function oa(e,t,n,r){var s,{key:a,type:o}=e,c=t[n],p=c&&!(2&c.__u);if(c===null&&a==null||p&&a==c.key&&o==c.type)return n;if(r>(p?1:0)){for(s=n-1;s>=0;s--)if((c=t[s])&&!(2&c.__u)&&a==c.key&&o==c.type)return s;for(s=n+1;s<t.length;s++)if((c=t[s])&&!(2&c.__u)&&a==c.key&&o==c.type)return s}return-1}function Nt(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Ge(e,t,n,r,s){var a,o;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Nt(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||Nt(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(o=kt[t]||(kt[t]=sa(t)),(e.__a||(e.__a={}))[t]=wt,a=t!=(t=t.replace(Ut,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(c){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function sa(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[qe]==null)t[qe]=wt++;else if(t[qe]<this.__a[e])return;return n(q.event?q.event(t):t)}}}function St(e,t,n,r,s,a,o,c,p,v){var d,b,u,i,h,_,f,w,E,R,x,S,P,L,l,k,A,j,X=t.type;if(t.constructor!==Fe)return null;128&n.__u&&(p=32&n.__u,d=n.__c.__z)&&(t.__u|=p,b=a=[],d.nodeType==8?c=Je(d,a):a.push(d),c=a[0]||c),(d=q.__b)&&d(t);e:if(typeof X=="function"){u=o.length;try{if(w=t.props,E=(d=X.prototype)&&d.render,R=(d=X.contextType)&&r[d.__c],x=d?R?R.props.value:d.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(E?t.__c=i=new X(w,x):(t.__c=i=new We(w,x),i.constructor=X,i.render=la),R&&R.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),E&&(i.__s||(i.__s=i.state),X.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=Le({},i.__s)),Le(i.__s,X.getDerivedStateFromProps(w,i.__s)))),h=i.props,_=i.state,i.__v=t,n.__c){if(w!==h&&E&&!X.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(w,x),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(w,i.__s,x)===!1){t.__v!=n.__v&&(i.props=w,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(V){V&&(V.__=t)}),Ze.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&o.push(i),c=Re(n);break e}i.componentWillUpdate&&i.componentWillUpdate(w,i.__s,x),E&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,_,f)})}else E&&!X.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),E&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=x,i.props=w,i.__P=e,i.__g&=-5,S=q.__r,P=E?1:25;do i.__g&=-9,S&&S(t),d=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--P);E&&(Ze.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=Le({},r,i.getChildContext())),E&&n.__c&&i.getSnapshotBeforeUpdate&&(f=i.getSnapshotBeforeUpdate(h,_)),L=d&&d.type===$e&&d.key==null?d.props.children:d,w.__P&&(d=c,s=(e=w.__P).namespaceURI,p=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(V){V&&Ct(V,V)}),n.__k=null),c=n.__k&&Re(n,0)),c=Wt(e,L,t,n,r,s,a,o,c,p,v),w.__P&&(t.__e=null,c=d),t.__u&=-161,b&&b.some(Pe),i.__h.length&&o.push(i),1&i.__g&&(i.__g&=-4)}catch(V){if(o.length=u,t.__v=null,p||a)if(V&&V.then){if(t.__u|=128|p,a){for(~(A=a.indexOf(c||void 0))||(A=a.length);(j=a[A-1])&&j.nodeType==8;)A--;for(;A<a.length;A++)if(j=a[A])if(a[A]=null,l){if(j==k)break}else{if(j.nodeType!=8)break;j.data.startsWith("$s")&&(k=Je(l=j))}}if(!l){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;l=c}(d=Je(l=t.__c.__z||(t.__c.__z=l)))?(t.__e=l,c=d):t.__e=c,c=c&&c.nextSibling}else a&&a.some(Pe);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(J){J&&(J.__=t)}),V&&V.then||Xt(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),q.__e(V,t,n)}}else c=t.__e=ia(n.__e,t,n,r,s,a,o,p,v,e);return(d=q.diffed)&&d(t),c}function Je(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Xt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Xt))}function Yt(e,t,n){for(var r=0;r<n.length;)Et(n[r++],n[r++],n[r++]);q.__c&&q.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){q.__e(a,s.__v)}})}function ia(e,t,n,r,s,a,o,c,p,v){var d,b,u,i,h,_,f,w,E=n.props||Ye,{props:R,type:x}=t;if(x=="svg"?s="http://www.w3.org/2000/svg":x=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(d=0;d<a.length;d++)if((h=a[d])&&(x?h.localName==x:h.nodeType==3)){e=h,a[d]=null;break}}if(!e){if(w=v.ownerDocument||document,!x)return w.createTextNode(R);e=w.createElementNS(s,x,R.is?R:v),c&&(q.__m&&q.__m(t,a),c=!1),a=null}if(x){if(v=x=="template"&&e.content||e,a=x=="textarea"&&R.defaultValue!=null?null:a&&xt.call(v.childNodes),!c&&a)for(E={},d=0;d<e.attributes.length;d++)E[(h=e.attributes[d]).name]=h.value;for(d in E)h=E[d],d=="dangerouslySetInnerHTML"?u=h:d=="children"||(d in R)||d=="value"&&("defaultValue"in R)||d=="checked"&&("defaultChecked"in R)||Ge(e,d,null,h,s);for(d in R)h=R[d],d=="children"?i=h:d=="dangerouslySetInnerHTML"?b=h:d=="value"?_=h:d=="checked"?f=h:c&&typeof h!="function"||E[d]===h||Ge(e,d,h,E[d],s);b?(c||u&&(b.__html==u.__html||b.__html==e.innerHTML)||(e.innerHTML=b.__html),t.__k=[]):(u&&(e.textContent=""),(x=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&aa.test(x))&&(s="http://www.w3.org/1999/xhtml"),Wt(v,i,t,n,r,s,a,o,a?a[0]:n.__k&&Re(n,0),c,p),a&&a.some(Pe)),c&&x!="textarea"||(d="value",x=="progress"&&_==null?e.removeAttribute(d):_==null||_===e[d]&&(x!="progress"||_)||Ge(e,d,_,E[d],s),d="checked",f!=null&&f!=e[d]&&Ge(e,d,f,E[d],s))}else E===R||c&&e.data==R||(e.data=R);return e}function Et(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){q.__e(s,n)}}function Ct(e,t,n){var r,s,a,o;if(q.unmount&&q.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||Et(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(c){q.__e(c,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ct(r[o],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(s=Je(r,a=[]))&&(r==e.__e&&a.some(Pe),Pe(s),Pe(r)),Pe(e.__e)),e.__e=e.__c=e.__=null}function la(e,t,n){return this.constructor(e,n)}function Zt(e,t){var n,r,s,a;q.__&&q.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Oe($e,{children:[e]}),s=[],a=[],St(t,t.__k,r||Ye,Ye,t.namespaceURI,r?null:t.firstChild?xt.call(t.childNodes):null,s,r?r.__e:t.firstChild,n,a),Yt(s,t.__k,a),t.__k.props.children=null}function Qt(e){function t(n){var r,s;return this.getChildContext||(r=new Set,(s={})[t.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(o){o.__g|=4,$t(o)})},this.sub=function(a){r.add(a);var o=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),o&&o.call(a)}}),n.children}return t.__c="__cC"+Vt++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function ca(e){return e.children}function en(e,t){return Oe(ca,{__P:t,children:e})}q={__e:function(e,t,n,r){for(var s,a,o;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,r||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(c){e=c}}throw Xe=0,e}},zt=0,na=function(e){return e!=null&&e.constructor===Fe},We.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Le({},this.state)),typeof e=="function"&&(e=e(Le({},n),this.props)),e&&(Le(n,e),this.__v&&(t&&this.__k.push(t),$t(this)))},We.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),$t(this))},We.prototype.render=$e,Me=[],Xe=0,Kt=function(e,t){return e.__v.__b-t.__v.__b},qe=Symbol(),Ut=/(PointerCapture)$|Capture$/i,wt=0,kt={},Vt=0;var cn,de,tn,Mt=Object.is,ze=0,un=[],Qe=[],ne=q,{__r:nn,diffed:an,__c:rn,unmount:on}=ne;function et(e){var t=cn++;ne.__h&&ne.__h(de,t,ze||e),ze=0;var n=de.__H||(de.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function g(e){return ze=1,ua(mn,e)}function ua(e,t,n){var r,s=et(2);return s.t=e,s.__c||(s.__=[n?n(t):mn(void 0,t),function(a){var o=(s.__N||s.__)[0],c=s.t(o,a);Mt(o,c)||(s.__N=[c,s.__[1]],s.__c.setState({}))}],s.__c=de,de.__f||(de.__f=!0,de.shouldComponentUpdate=(r=de.shouldComponentUpdate,function(a,o,c){var p=this.__H;if(!p)return!0;var v=!1,d=this.props!=a;if(p.__.some(function(u){u.__N&&(v=!0,Mt(u.__[0],u.__N[0])||(d=!0))}),r){var b=r.call(this,a,o,c);return v?b||d:b}return!v||d}))),s.__}function F(e,t){var n=et(3);!ne.__s&&pn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,de.__H.__h.push(n))}function I(e){return ze=5,tt(function(){return{current:e}},[])}function tt(e,t){var n=et(7);return pn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Ke(e,t){return ze=8,tt(function(){return e},t)}function fe(e){var t=de.context[e.__c],n=et(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(de)),t.props.value):e.__}function dn(e){for(var t,n=[],r=function(){try{Ne(t)}catch(s){e?ne.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=Qe.shift();)r();Qe=n}function da(){var e;do for(dn(1);e=un.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ne),t.__h.some(Tt),t.__h=[]}catch(n){t.__h=[],ne.__e(n,e.__v)}}while(Qe.length)}ne.__k=dn,ne.__r=function(e){nn&&nn(e);var t=e.__c,n=t.__H;n&&(de==t?t.__h=[]:(n.__h.some(Ne),n.__h.some(Tt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),de=t,cn=0},ne.diffed=function(e){an&&an(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&ln(un.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),de=null},ne.__c=function(e,t){t.some(function(n){try{n.__h.some(Ne),n.__h=n.__h.filter(function(r){return!r.__||Tt(r)})}catch(r){n.__h=[function(){throw r}]}}),rn&&rn(e,t)},ne.unmount=function(e){on&&on(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,ln(Qe.push(s))}else Ne(s)}catch(a){t=a}}),r.__H=void 0,t&&ne.__e(t,r.__v))};var sn=typeof requestAnimationFrame=="function";function pa(e){var t=function(){clearTimeout(n),sn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=sn&&requestAnimationFrame(t)}function ln(e){e!=1&&tn==ne.requestAnimationFrame||((tn=ne.requestAnimationFrame)||pa)(da)}function Ne(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Tt(e){e.__c=e.__()}function pn(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Mt(n,e[r])})}function mn(e,t){return typeof t=="function"?t(e):t}var hn=function(e,t,n,r){var s;t[0]=0;for(var a=1;a<t.length;a++){var o=t[a++],c=t[a]?(t[0]|=o?1:2,n[t[a++]]):t[++a];o===3?r[0]=c:o===4?r[1]=Object.assign(r[1]||{},c):o===5?(r[1]=r[1]||{})[t[++a]]=c:o===6?r[1][t[++a]]+=c+"":o?(s=e.apply(c,hn(e,c,n,["",null])),r.push(s),c[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):r.push(c)}return r},fn=new Map;function z(e){var t=fn.get(this);return t||(t=new Map,fn.set(this,t)),(t=hn(this,t.get(e)||(t.set(e,t=function(n){for(var r,s,a=1,o="",c="",p=[0],v=function(u){a===1&&(u||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?p.push(0,u,o):a===3&&(u||o)?(p.push(3,u,o),a=2):a===2&&o==="..."&&u?p.push(4,u,0):a===2&&o&&!u?p.push(5,0,!0,o):a>=5&&((o||!u&&a===5)&&(p.push(a,0,o,s),a=6),u&&(p.push(a,u,0,s),a=6)),o=""},d=0;d<n.length;d++){d&&(a===1&&v(),v(d));for(var b=0;b<n[d].length;b++)r=n[d][b],a===1?r==="<"?(v(),p=[p],a=3):o+=r:a===4?o==="--"&&r===">"?(a=1,o=""):o=r+o[0]:c?r===c?c="":o+=r:r==='"'||r==="'"?c=r:r===">"?(v(),a=1):a&&(r==="="?(a=5,s=o,o=""):r==="/"&&(a<5||n[d][b+1]===">")?(v(),a===3&&(p=p[0]),a=p,(p=p[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(v(),a=2):o+=r),a===3&&o==="!--"&&(a=4,p=p[0])}return v(),p}(e)),t),arguments,[])).length>1?t:t[0]}var pe=Qt({toast:()=>{},askConfirm:async()=>!1});var H=z.bind(U),nt="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Te(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function xe(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function yn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function kn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function Ue(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function at(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{kn(n.call(t))}catch(a){}return}let s=t.tagName==="VIDEO"?t:t.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(a){}}function rt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{kn(t.call(e))}catch(n){}}var gn={brand:H`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,eye:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:H`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:H`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:H`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:H`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`},vn={soundOff:H`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function K({name:e}){if(gn[e])return gn[e];if(vn[e])return vn[e];return null}function ot(){return H`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var De=[],bn=!1,ma='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function $n(e){if(!e)return[];return Array.from(e.querySelectorAll(ma)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function fa(){if(bn)return;bn=!0,document.addEventListener("keydown",(e)=>{if(!De.length)return;let t=De[De.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=$n(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],s=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(a===s||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function be({onClose:e,className:t,labelledBy:n,children:r}){let s=I(e);s.current=e;let a=I(null);return F(()=>{fa();let o=document.activeElement,c={onClose:()=>s.current&&s.current(),card:a.current};De.push(c),document.body.classList.add("modal-open");let p=a.current;if(p&&(!document.activeElement||!p.contains(document.activeElement))){let v=$n(p)[0];if(v)v.focus();else p.focus()}return()=>{let v=De.indexOf(c);if(v>=0)De.splice(v,1);if(!De.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),H`<div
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
  </div>`}function st({value:e,options:t,onChange:n,invalid:r,ariaLabel:s}){let[a,o]=g(!1),c=I(null),p=I(null),v=I(null),d=t.find((u)=>u.value===e)||t[0]||{value:"",label:""};return F(()=>{if(!a)return;let u=c.current,i=(f)=>{if(u&&!u.contains(f.target))o(!1)},h=(f)=>{if(f.key==="Escape"){if(o(!1),f.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(nt,i),document.addEventListener("keydown",h,!0);let _=p.current;if(_){let f=_.querySelector(".select-opt.active")||_.querySelector(".select-opt");if(f)f.focus()}return()=>{document.removeEventListener(nt,i),document.removeEventListener("keydown",h,!0)}},[a]),H`<div class="select-field" ref=${c} onKeyDown=${(u)=>{if(!a){if(u.key==="ArrowDown"||u.key==="ArrowUp")u.preventDefault(),o(!0);return}let i=p.current;if(!i)return;let h=Array.from(i.querySelectorAll(".select-opt"));if(!h.length)return;let _=h.indexOf(document.activeElement);if(u.key==="ArrowDown")u.preventDefault(),h[(_+1)%h.length].focus();else if(u.key==="ArrowUp")u.preventDefault(),h[(_-1+h.length)%h.length].focus();else if(u.key==="Home")u.preventDefault(),h[0].focus();else if(u.key==="End")u.preventDefault(),h[h.length-1].focus();else if(u.key==="Tab")o(!1)}}>
    <button
      ref=${v}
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
    ${a&&H`<ul class="select-menu" role="listbox" ref=${p}>
      ${t.map((u)=>H`<li key=${u.value}>
          <button
            type="button"
            class=${"select-opt"+(u.value===e?" active":"")}
            role="option"
            aria-selected=${String(u.value===e)}
            onClick=${()=>{if(n(u.value),o(!1),v.current)v.current.focus()}}
          >
            ${u.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var _n=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],ha=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function it({value:e,onChange:t,ariaLabel:n}){let[r,s]=g(!1),[a,o]=g(new Date),[c,p]=g({left:8,top:8}),v=I(null),d=I(null),b=I(null),u=(S)=>{let[P,L,l]=S.split("-");return`${l}/${L}/${P}`},i=()=>{if(r){s(!1);return}if(e){let[A,j]=e.split("-").map(Number);o(new Date(A,j-1,1))}else o(new Date);let S=b.current.getBoundingClientRect(),P=268,L=Math.min(Math.max(8,S.left),window.innerWidth-P-8),l=320,k=S.bottom+6+l>window.innerHeight-8?Math.max(8,S.top-l-6):S.bottom+6;p({left:L,top:k}),s(!0)},h=(S)=>{if(s(!1),t)t(S)};F(()=>{if(!r)return;let S=(L)=>{let l=v.current,k=d.current;if(l&&l.contains(L.target))return;if(k&&k.contains(L.target))return;s(!1)},P=(L)=>{if(L.key==="Escape")s(!1),L.stopPropagation()};return document.addEventListener(nt,S),document.addEventListener("keydown",P,!0),()=>{document.removeEventListener(nt,S),document.removeEventListener("keydown",P,!0)}},[r]);let _=a.getFullYear(),f=a.getMonth(),w=new Date(_,f,1).getDay(),E=new Date(_,f+1,0).getDate(),R=Te(),x=[];for(let S=0;S<w;S++)x.push(H`<span key=${"e"+S}></span>`);for(let S=1;S<=E;S++){let P=`${_}-${String(f+1).padStart(2,"0")}-${String(S).padStart(2,"0")}`;x.push(H`<button
      key=${P}
      type="button"
      class=${"date-day"+(P===R?" today":"")+(P===e?" selected":"")}
      aria-label=${`${S} ${_n[f]} ${_}`}
      aria-current=${P===e?"date":null}
      onClick=${()=>h(P)}
    >
      ${String(S)}
    </button>`)}return H`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${b}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?u(e):"Pilih tanggal"}</span>
      <${K} name="calendar" />
    </button>
    ${r&&en(H`<div
        ref=${d}
        class="date-pop"
        role="dialog"
        aria-label="Pilih tanggal"
        style=${`left:${c.left}px;top:${c.top}px`}
      >
        <div class="date-head">
          <button
            type="button"
            class="date-nav"
            aria-label="Bulan sebelumnya"
            onClick=${()=>o(new Date(_,f-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${_n[f]} ${_}</span>
          <button type="button" class="date-nav" aria-label="Bulan berikutnya" onClick=${()=>o(new Date(_,f+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${ha.map((S)=>H`<span key=${S} class="date-dow">${S}</span>`)}
          ${x}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>h(Te())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function wn({title:e,body:t,okText:n,onClose:r}){return H`<${be} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var ga=z.bind(U);function xn({mode:e,onAuth:t}){let[n,r]=g(""),[s,a]=g(""),[o,c]=g(!1),[p,v]=g(""),[d,b]=g(!1),u=I(null);F(()=>{if(r(""),a(""),c(!1),v(""),u.current)u.current.focus()},[e]);let i=async(_)=>{if(_.preventDefault(),v(""),e==="setup"){if(n.length<6){v("Kata sandi minimal 6 karakter.");return}if(n!==s){v("Kata sandi tidak sama.");return}}else if(!n){v("Kata sandi belum diisi.");return}b(!0);try{let f=await t(e,n);if(f)v(f||"Gagal masuk.")}finally{b(!1)}},h=e==="setup";return ga`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${i}>
      <div class="brand">
        <${K} name="brand" />
        <h1>Sawang</h1>
      </div>
      <h2 id="authTitle">${h?"Buat kata sandi":"Masuk"}</h2>
      <p id="authSub" class="auth-sub">
        ${h?"Kata sandi ini dipakai untuk membuka aplikasi.":"Masukkan kata sandi untuk membuka aplikasi."}
      </p>
      <label class="auth-field">
        Kata sandi
        <span class="pass-wrap">
          <input
            ref=${u}
            id="authPass"
            name="password"
            type=${o?"text":"password"}
            autocomplete=${h?"new-password":"current-password"}
            required
            value=${n}
            onInput=${(_)=>r(_.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${o?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            aria-pressed=${String(o)}
            title=${o?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
            onClick=${()=>c(!o)}
          >
            <${ot} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!h}>
        Ulangi kata sandi
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${s}
          onInput=${(_)=>a(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${d}>
        ${h?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${p}</p>
    </form>
  </div>`}var va=z.bind(U);function Sn({empty:e,auth:t,theme:n,routeType:r,onToggleTheme:s,onHome:a,onScan:o,onAdd:c,onRecordings:p,onPassword:v,onLogout:d}){let b=n==="dark",[u,i]=g(!1);F(()=>{if(document.body.classList.toggle("nav-open",u),!u)return;let w=(E)=>{if(E.key==="Escape")i(!1)};return document.addEventListener("keydown",w),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",w)}},[u]),F(()=>{if(typeof window>"u"||typeof document>"u")return;let w=!1,E=0,R=0,x=(L)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let l=L.touches[0];if(!l)return;if(!u&&l.clientX>24)return;w=!0,E=l.clientX,R=l.clientY},S=(L)=>{if(!w)return;w=!1;let l=L.changedTouches[0];if(!l)return;let k=l.clientX-E,A=l.clientY-R;if(Math.abs(A)>50||Math.abs(k)<Math.abs(A)*1.5)return;if(!u&&k>=60)i(!0);else if(u&&k<=-60)i(!1)},P=()=>{w=!1};return document.addEventListener("touchstart",x,{passive:!0}),document.addEventListener("touchend",S,{passive:!0}),document.addEventListener("touchcancel",P,{passive:!0}),()=>{document.removeEventListener("touchstart",x),document.removeEventListener("touchend",S),document.removeEventListener("touchcancel",P)}},[u]);let h=(w)=>()=>{i(!1),w()},_=r==="live"||r==="cam",f=r==="rec";return va`<${$e}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(u)}
        onClick=${()=>i(!0)}
      >
        <${K} name="menu" />
      </button>
      <div class="brand">
        <${K} name="brand" />
        <h1>Sawang</h1>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!u} onClick=${()=>i(!1)}></div>
    <aside class=${"sidebar"+(u?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand">
          <${K} name="brand" />
          <h1>Sawang</h1>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label="Tutup menu"
          title="Tutup menu"
          onClick=${()=>i(!1)}
        >
          <${K} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label="Pantau">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(_?" active":"")}
          aria-current=${_?"page":"false"}
          title="Live"
          onClick=${h(a)}
        >
          <${K} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(f?" active":"")}
          aria-current=${f?"page":"false"}
          title="Rekaman"
          onClick=${h(p)}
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
          onClick=${h(o)}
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
          onClick=${h(c)}
        >
          <${K} name="add" />
          <span class="side-label">Tambah</span>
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
          onClick=${h(v)}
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
          onClick=${h(d)}
        >
          <${K} name="logout" />
        </button>
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(b)}
          aria-label=${b?"Tema gelap aktif. Ganti ke tema terang.":"Tema terang aktif. Ganti ke tema gelap."}
          title=${b?"Ganti ke tema terang":"Ganti ke tema gelap"}
          onClick=${s}
        >
          <${K} name="sun" />
          <${K} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var ba=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,_a=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",Ve=new URLSearchParams(location.search).get("mode")||(ba||!_a?"hls":"mse");function En(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function ya(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Cn(e,t,n){let r=!1,s=!1,a=null,o=null,c=()=>{},p=setTimeout(()=>{if(!s)u("Tidak ada video.")},Ve==="hls"?15000:12000),v=(i,h,_)=>{if(n)n(i,h,_)};v("","Menghubungkan","Menghubungkan…");let d=()=>{if(s||r)return;s=!0,clearTimeout(p),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)d()},e.onloadedmetadata=()=>{if(e.videoWidth>0)d()};let b=()=>{if(r)return;r=!0,clearTimeout(p);try{if(o)o.close()}catch(i){}try{if(a)a.close()}catch(i){}c()},u=(i)=>{if(r)return;r=!0,clearTimeout(p),v("error","Gagal",ya(i||"Gagal memuat video."));try{if(o)o.close()}catch(h){}try{if(a)a.close()}catch(h){}c()};if(Ve==="mse"){let i=t();o=new WebSocket(En(i)),o.binaryType="arraybuffer";let h="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,_=new h;e.src=URL.createObjectURL(_);let f=null,w=!1,E=0,R=[],x=()=>{if(!f||f.updating||!R.length||r)return;let L=R.shift();E-=L.byteLength;try{f.appendBuffer(L)}catch(l){if(l.name==="QuotaExceededError")if(R.unshift(L),E+=L.byteLength,e.buffered.length)try{f.remove(0,Math.max(0,e.currentTime-10))}catch(A){}else u("Video tersendat.");else u(l.message||"Gagal memutar video.")}},S=()=>{if(!f||f.updating||r)return;let L=e.buffered;if(!L.length)return;let l=e.currentTime-15;if(l>L.start(0)+5)try{f.remove(L.start(0),l)}catch(k){}},P=()=>{if(w||o.readyState!==1||_.readyState!=="open")return;w=!0;let L=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((l)=>h.isTypeSupported(`video/mp4; codecs="${l}"`));o.send(JSON.stringify({type:"mse",value:L.join(",")}))};c=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},_.addEventListener("sourceopen",P,{once:!0}),o.onopen=P,o.onmessage=(L)=>{if(r)return;if(typeof L.data==="string"){let l;try{l=JSON.parse(L.data)}catch(k){return}if(l.type==="error")u(l.value||"Gagal memuat video.");else if(l.type==="mse")try{f=_.addSourceBuffer(l.value),f.mode="segments",f.addEventListener("updateend",()=>{if(r)return;let k=e.buffered;if(k.length){let A=k.end(k.length-1);if(Math.abs(e.currentTime-A)>1.5)e.currentTime=Math.max(0,A-0.2)}S(),x()}),e.play().catch(()=>{}),x()}catch(k){u(k.message||"Browser tidak mendukung pemutaran video ini.")}}else{let l=new Uint8Array(L.data);if(R.push(l),E+=l.byteLength,R.length>240||E>8388608)R.splice(0,Math.floor(R.length/2)),E=R.reduce((k,A)=>k+A.byteLength,0);x()}}}else if(Ve==="hls")e.onerror=()=>u("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),c=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();o=new WebSocket(En(i)),o.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let h=typeof a.addTransceiver==="function";if(h){let _=new MediaStream,f=a.addTransceiver("video",{direction:"recvonly"});_.addTrack(f.receiver.track);let w=a.addTransceiver("audio",{direction:"recvonly"});_.addTrack(w.receiver.track),e.srcObject=_}else a.onaddstream=(_)=>{e.srcObject=_.stream};o.onopen=async()=>{try{a.onicecandidate=(f)=>{if(f.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:f.candidate.candidate}))};let _=h?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(_),o.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(_){u("Gagal menghubungkan.")}},o.onmessage=async(_)=>{try{let f=JSON.parse(_.data);if(f.type==="webrtc/candidate")await a.addIceCandidate({candidate:f.value,sdpMid:"0"});else if(f.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:f.value});else if(f.type==="error")u(f.value||"Gagal memuat video.")}catch(f){}}}if(o)o.onclose=()=>u("Koneksi terputus."),o.onerror=()=>u("Gagal menghubungkan.");return b}var ka=z.bind(U);function lt({videoRef:e,streamKey:t,getName:n,paused:r,onState:s,retry:a,style:o,ariaLabel:c,muted:p}){let v=I(n);v.current=n;let d=I(s);d.current=s;let b=I(p!==!1);return b.current=p!==!1,F(()=>{let u=e.current;if(u)u.muted=p!==!1},[p]),F(()=>{let u=e.current;if(!u||r)return;u.muted=b.current;let i=Cn(u,()=>v.current(),(h,_,f)=>{if(d.current)d.current(h,_,f)});return()=>{i()}},[t,r,a]),ka`<video ref=${e} autoplay playsinline style=${o} aria-label=${c}></video>`}var Pt=null;function Lt(e){Pt=e}async function Rt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function Mn(e,t){let n=await Rt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Pt)Pt()}return n}async function ae(e,t){let n=await Mn(e,t),r={};try{r=await n.json()}catch(s){}if(!n.ok){let s=Error(r.error||`HTTP ${n.status}`);throw s.status=n.status,s}return r}var Dt=()=>Rt("/api/auth/status").then((e)=>e.json()),Tn=(e)=>ae("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Pn=(e)=>ae("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Ln=()=>Rt("/api/auth/logout",{method:"POST"}).catch(()=>{}),Rn=(e,t)=>ae("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t})}),Dn=()=>ae("/api/streams"),Bn=()=>ae("/api/meta"),In=()=>ae("/api/scan"),An=(e)=>ae("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Bt=(e)=>Mn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),Hn=(e)=>ae("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),On=(e,t)=>ae("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t})}),jn=(e)=>ae("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"}),It=()=>ae("/api/recordings/settings"),At=(e)=>ae("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Fn=()=>ae("/api/recordings/status");function ct(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var ut=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return ae("/api/recordings?"+n.toString())},dt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),Nn=(e,t,n,r=4)=>ae("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),zn=(e)=>ae("/api/fs/dirs?path="+encodeURIComponent(e||"")),Kn=(e,t)=>ae("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function pt(e,t,n){let r=await It(),s=new Set(e.concat([t])),a=new Set(r.cameras===null?s:r.cameras);if(n)a.add(t);else a.delete(t);let o=Array.from(s).every((c)=>a.has(c))?null:Array.from(a);return At(Object.assign({},r,{cameras:o}))}var mt=z.bind(U),Se="PointerEvent"in window;function ft({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:s,onOpen:a,onEdit:o,onDelete:c}){let{toast:p,askConfirm:v}=fe(pe),d=I(null),b=I(null),u=I(null),i=I(e.name);i.current=e.name;let[h,_]=g({state:"",label:"Menghubungkan",msg:""}),[f,w]=g(0),[E,R]=g(!1),[x,S]=g({s:1,x:0,y:0}),[P,L]=g(!1),[l,k]=g(!1),[A,j]=g(null),[X,V]=g(!1),J=I(null),Y=I(null),ce=I(0),ee=I(0),te=(m,C,D)=>{let M=b.current;if(!M)return{s:m,x:C,y:D};let N=(m-1)*M.clientWidth/2,y=(m-1)*M.clientHeight/2;return{s:m,x:Math.max(-N,Math.min(N,C)),y:Math.max(-y,Math.min(y,D))}},ge=(m)=>{let C=Math.max(1,Math.min(5,Math.round(m*100)/100));if(C===1)S({s:1,x:0,y:0});else S(te(C,x.x,x.y))},W=(m,C,D,M)=>{if(x.s===1||m&&m.closest&&m.closest(".overlay, button"))return!1;return J.current={id:C,x:D,y:M,vx:x.x,vy:x.y,s:x.s},L(!0),!0},oe=(m,C,D)=>{let M=J.current;if(!M||m!==M.id)return;let N=M.vx+(C-M.x),y=M.vy+(D-M.y);S(te(M.s,N,y))},G=(m)=>{let C=J.current;if(!C||m!==C.id)return;J.current=null,L(!1)},Z=(m)=>{if(!W(m.target,m.pointerId,m.clientX,m.clientY))return;m.currentTarget.setPointerCapture(m.pointerId)},Q=(m)=>oe(m.pointerId,m.clientX,m.clientY),me=(m)=>G(m.pointerId),se=(m)=>{let C=m.touches[0];if(C&&W(m.target,C.identifier,C.clientX,C.clientY))m.preventDefault()},_e=(m)=>{let C=J.current;if(!C)return;for(let D=0;D<m.touches.length;D++){let M=m.touches[D];if(M.identifier===C.id){m.preventDefault(),oe(M.identifier,M.clientX,M.clientY);return}}},ue=(m)=>{for(let C=0;C<m.changedTouches.length;C++)G(m.changedTouches[C].identifier)},ye=(m)=>{if(m.button!==0)return;if(!W(m.target,-1,m.clientX,m.clientY))return;m.preventDefault();let C=(M)=>oe(-1,M.clientX,M.clientY),D=()=>{window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",D),G(-1)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",D)},ve=async(m,C)=>{try{let D=await Nn(i.current,m,C,4);if(D&&D.ok===!1)p(`Gagal menggerakkan kamera: ${D.error||"tidak ada keterangan"}`)}catch(D){let M=D&&D.status?D.message||"tidak ada keterangan":"server tidak bisa dihubungi";p(`Gagal menggerakkan kamera: ${M}`)}},ie=()=>{let m=Y.current;if(!m)return;let C=Math.max(0,500-(performance.now()-ce.current));if(Y.current=null,j(null),window.clearTimeout(ee.current),C>0)ee.current=window.setTimeout(()=>ve(m,"stop"),C);else ve(m,"stop")},Ee=(m)=>{if(window.clearTimeout(ee.current),Y.current===m)return;if(Y.current){let C=Y.current;Y.current=null,j(null),ve(C,"stop")}Y.current=m,ce.current=performance.now(),j(m),ve(m,"start")};F(()=>{let m=()=>ie();window.addEventListener("blur",m);let C=()=>V(Ue()===d.current);return document.addEventListener("fullscreenchange",C),document.addEventListener("webkitfullscreenchange",C),()=>{if(window.removeEventListener("blur",m),document.removeEventListener("fullscreenchange",C),document.removeEventListener("webkitfullscreenchange",C),window.clearTimeout(ee.current),Y.current){let D=Y.current;Y.current=null,ve(D,"stop")}}},[]);let Ie=()=>{if(l)ie();k(!l)},Ae=()=>{let m=u.current;if(!m||!m.videoWidth)return;let C=document.createElement("canvas");C.width=m.videoWidth,C.height=m.videoHeight;let D=C.getContext("2d");if(!D)return;D.drawImage(m,0,0),C.toBlob((M)=>{if(!M)return;let N=document.createElement("a"),y=URL.createObjectURL(M),B="download"in HTMLAnchorElement.prototype;if(N.href=y,N.download=`${i.current}-${Date.now()}.jpg`,!B)N.target="_blank";N.click(),setTimeout(()=>URL.revokeObjectURL(y),B?1000:1e4)},"image/jpeg",0.9)},He=()=>{let m=d.current;if(!m)return;if(Ue()===m)rt();else at(m)},we=async()=>{let m=i.current;if(await v({title:`Hapus kamera ${m}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await c(m)},T=(m,C,D)=>mt`<button
    type="button"
    key=${m}
    data-dir=${m}
    class=${A===m?"active":""}
    aria-label=${C}
    onPointerDown=${(M)=>{M.preventDefault(),M.currentTarget.setPointerCapture(M.pointerId),Ee(m)}}
    onPointerUp=${ie}
    onPointerCancel=${ie}
    onLostPointerCapture=${ie}
    onTouchStart=${Se?null:(M)=>{M.preventDefault(),Ee(m)}}
    onTouchEnd=${Se?null:ie}
    onTouchCancel=${Se?null:ie}
    onMouseDown=${Se?null:(M)=>{if(M.button!==0)return;if(M.preventDefault(),Y.current===m)return;Ee(m);let N=()=>{window.removeEventListener("mouseup",N),ie()};window.addEventListener("mouseup",N)}}
    onKeyDown=${(M)=>{if((M.key==="Enter"||M.key===" ")&&!M.repeat)M.preventDefault(),Ee(m)}}
    onKeyUp=${(M)=>{if(M.key==="Enter"||M.key===" ")ie()}}
    onBlur=${ie}
  >
    <${K} name=${D} />
  </button>`,O="cam"+(Ve==="mse"?" mse":"")+(x.s>1?" zoomed":"")+(P?" dragging":"");return mt`<article class=${O} data-name=${e.name} ref=${d}>
    <div
      class="stage"
      ref=${b}
      onPointerDown=${Z}
      onPointerMove=${Q}
      onPointerUp=${me}
      onPointerCancel=${me}
      onTouchStart=${Se?null:se}
      onTouchMove=${Se?null:_e}
      onTouchEnd=${Se?null:ue}
      onTouchCancel=${Se?null:ue}
      onMouseDown=${Se?null:ye}
    >
      <${lt}
        videoRef=${u}
        streamKey=${e.id}
        muted=${!E}
        getName=${()=>i.current}
        paused=${s}
        retry=${f}
        style=${`transform:translate(${x.x}px, ${x.y}px) scale(${x.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(m,C,D)=>_({state:m,label:C,msg:D||""})}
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
            class=${"iconbtn sound"+(E?" on":"")}
            aria-label=${E?"Matikan suara":"Nyalakan suara"}
            aria-pressed=${String(E)}
            title="Suara"
            onClick=${()=>R(!E)}
          >
            <${K} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Ae}>
            <${K} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${X?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${He}
          >
            <${K} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(h.msg?" show":"")}>
        <span class="msg-text">${h.msg}</span>
        <button type="button" class="retry" hidden=${h.state!=="error"} onClick=${()=>w(f+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>ge(x.s-0.25)}>
          <${K} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>ge(1)}
        >
          ${x.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>ge(x.s+0.25)}>
          <${K} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>Detail</button>
        ${t&&mt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(l)} onClick=${Ie}>
          PTZ
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>Ubah</button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${we}>Hapus</button>
      </div>
      ${t&&mt`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!l}>
        ${n&&T("up-left","Kiri atas","upLeft")}
        ${T("up","Atas","up")}
        ${n&&T("up-right","Kanan atas","upRight")}
        ${T("left","Kiri","left")}
        ${T("right","Kanan","right")}
        ${n&&T("down-left","Kiri bawah","downLeft")}
        ${T("down","Bawah","down")}
        ${n&&T("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var Ht=z.bind(U),Un=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Vn(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function Gn({mode:e,editName:t,prefill:n,streams:r,onClose:s,onSaved:a,onRenamed:o}){let{toast:c}=fe(pe),p=e==="edit"?t||"":"",[v,d]=g({name:p,ip:e==="add"&&n&&n.ip?n.ip:"",user:"",pass:"",url:"",serial:"",record:!0}),[b,u]=g(""),[i,h]=g({}),[_,f]=g(!1),[w,E]=g(null),[R,x]=g(0),[S,P]=g(!1),[L,l]=g(""),[k,A]=g("preview-state"),[j,X]=g({state:"",label:"",msg:""}),[V,J]=g(!1),[Y,ce]=g(!1),[ee,te]=g({text:"",ok:!0}),ge=I(e==="add"&&n&&n.xaddr?n.xaddr:""),W=I(null);W.current=w;let oe=I(null),G=I(null),Z=I({});Z.current.name=oe.current;let Q=(T,O)=>(m)=>{if(Z.current[T]=m,O)O.current=m};F(()=>{if(oe.current){if(oe.current.focus(),p)oe.current.select()}return()=>{if(W.current&&W.current.name)Bt(W.current.name)}},[]);let me=(T)=>{h((O)=>{if(!(T in O))return O;let m=Object.assign({},O);return delete m[T],m})},se=(T)=>{if(T&&W.current&&W.current.name)Bt(W.current.name);E(null),P(!1),l(""),A("preview-state"),X({state:"",label:"",msg:""})},_e=(T,O)=>{if(d((m)=>{let C=Object.assign({},m);return C[T]=O,C}),me(T),W.current)se(!0)},ue=(T)=>{if(u(T),me("vendor"),T!=="ezviz")d((O)=>Object.assign({},O,{serial:""}));if(W.current)se(!0)},ye=(T)=>{let O={},m=v.name.trim();if(T){let B=Vn(m);if(B)O.name=B}let C=v.ip.trim(),D=v.url.trim(),M=v.serial.trim();if(M&&!/^[A-Za-z0-9_-]{4,64}$/.test(M))O.serial="Nomor seri tidak valid.";if(M&&!b)O.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let N="",y="";if(D.indexOf("rtsp://")===0||D.indexOf("rtsps://")===0)N=D;else if(D.indexOf("/")===0)y=D;else if(D)O.url="Alamat video harus diawali rtsp:// atau /.";if(!C&&!N&&!ge.current&&!O.url)O.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(O).length)return{errors:O};return{errors:O,body:{name:m,ip:C,user:v.user,pass:v.pass,url:N,path:y,xaddr:ge.current,vendor:b,serial:M}}},ve=(T)=>{h(T);let O=Object.keys(T)[0];if(O){let m=Z.current[O];if(m&&m.focus)m.focus()}},ie=async()=>{te({text:"",ok:!0}),h({});let T=ye(!1);if(Object.keys(T.errors).length){ve(T.errors);return}let O=v.name.trim()||"preview",m=Object.assign({},T.body,{name:O});se(!0),J(!0),P(!0),l("Menguji koneksi…"),A("preview-state");try{let C=await An(m),D={name:C.preview,brand:C.brand||"",model:C.model||""};W.current=D,E(D),x((N)=>N+1);let M=[D.brand,D.model].filter(Boolean).join(" ");l(M?`Terhubung: ${M}`:"Terhubung. Menunggu video…")}catch(C){A("preview-state error"),l(C.message||"Gagal menghubungkan.")}finally{J(!1)}},Ee=(T,O,m)=>{if(X({state:T,label:O,msg:m||""}),T==="live"){let C=W.current,D=C?[C.brand,C.model].filter(Boolean).join(" "):"";A("preview-state ok"),l(D?`Terhubung: ${D}`:"Langsung")}else if(T==="error")A("preview-state error"),l(m||"Gagal menghubungkan.")},Ie=async(T)=>{T.preventDefault(),te({text:"",ok:!0});let O=v.name.trim();if(p){let M=Vn(O);if(M){ve({name:M});return}if(O===p){s();return}ce(!0);try{await On(p,O);let N=p;s(),c(`Kamera ${N} diubah menjadi ${O}`),o(N,O)}catch(N){te({text:N.message||"Gagal menyimpan.",ok:!1})}finally{ce(!1)}return}h({});let m=ye(!0);if(Object.keys(m.errors).length){ve(m.errors);return}ce(!0);let C=W.current?Object.assign({},m.body,{preview:W.current.name}):m.body,D=v.record;try{let M=await Hn(C),N=[M.brand,M.model].filter(Boolean).join(" "),y="";try{await pt(Object.keys(r),O,D)}catch(B){y=B.message||"tidak ada keterangan"}if(se(!0),s(),a(O),c(N?`Kamera ${O} ditambahkan (${N})`:`Kamera ${O} ditambahkan`),y)c(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${y}`)}catch(M){if(k.indexOf("error")>=0)l(""),A("preview-state"),P(!1),E(null);te({text:M.message||"Gagal menyimpan.",ok:!1})}finally{ce(!1)}},Ae=b==="ezviz",He=b&&b!=="ezviz"?`${(Un.find((T)=>T.value===b)||{label:b}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",we=(T)=>Ht`<span class="field-error" data-error-for=${T} hidden=${!i[T]}>${i[T]||""}</span>`;return Ht`<${be} onClose=${()=>{se(!0),s()}} labelledBy="addTitle">
    <form id="addForm" class=${p?"editing":""} novalidate onSubmit=${Ie}>
      <div class="dialog-head">
        <h2 id="addTitle">${p?"Ubah kamera":"Tambah kamera"}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Tutup"
          onClick=${()=>{se(!0),s()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>Nama kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${Q("name",oe)}
            name="name"
            required
            pattern="[a-z0-9_-]{1,32}"
            placeholder="contoh: teras"
            autocomplete="off"
            class=${i.name?"invalid":null}
            value=${v.name}
            onInput=${(T)=>_e("name",T.currentTarget.value)}
          />
          ${we("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">Merek kamera</span>
          <${st}
            value=${b}
            options=${Un}
            invalid=${!!i.vendor}
            ariaLabel="Merek kamera"
            onChange=${ue}
          />
          <span class="field-hint" id="vendorHint" hidden=${!He}>${He}</span>
          ${we("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ae}>
          Nomor seri kamera (SN)
          <input
            ref=${Q("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder="mis. E38485058"
            class=${i.serial?"invalid":null}
            value=${v.serial}
            onInput=${(T)=>_e("serial",T.currentTarget.value)}
          />
          <span class="field-hint">
            Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera
            sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.
          </span>
          ${we("serial")}
        </label>
        <label class="wide">
          <span>IP kamera<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${Q("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${i.ip?"invalid":null}
            value=${v.ip}
            onInput=${(T)=>_e("ip",T.currentTarget.value)}
          />
          ${we("ip")}
        </label>
        <label>
          Nama pengguna
          <input
            ref=${Q("user")}
            name="user"
            autocomplete="off"
            value=${v.user}
            onInput=${(T)=>_e("user",T.currentTarget.value)}
          />
        </label>
        <label>
          Kata sandi
          <span class="pass-wrap">
            <input
              ref=${Q("pass")}
              name="pass"
              type=${_?"text":"password"}
              autocomplete="off"
              value=${v.pass}
              onInput=${(T)=>_e("pass",T.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${_?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(_)}
              title=${_?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{f(!_),window.setTimeout(()=>{if(Z.current.pass)Z.current.pass.focus()},0)}}
            >
              <${ot} />
            </button>
          </span>
        </label>
        <label class="wide">
          Alamat video kamera (opsional)
          <input
            ref=${Q("url")}
            name="url"
            placeholder="rtsp://... atau /live/ch0"
            autocomplete="off"
            class=${i.url?"invalid":null}
            value=${v.url}
            onInput=${(T)=>_e("url",T.currentTarget.value)}
          />
          ${we("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${v.record}
            onChange=${(T)=>d((O)=>Object.assign({},O,{record:T.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!S}>
        <div id="previewMount">
          ${w&&Ht`<div class="preview-cam">
            <${lt}
              videoRef=${G}
              streamKey=${R}
              getName=${()=>W.current?W.current.name:""}
              retry=${R}
              ariaLabel="Pratinjau kamera"
              onState=${Ee}
            />
            <span class=${"state "+j.state} hidden=${!j.label}>${j.label}</span>
            <div class=${"msg"+(j.msg?" show":"")}>
              <span class="msg-text">${j.msg}</span>
              <button type="button" class="retry" hidden=${j.state!=="error"} onClick=${ie}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${k} role="status" aria-live="polite">${L}</p>
      </div>
      <p id="addResult" class=${"result "+(ee.ok?"ok":"error")} role="status" hidden=${!ee.text}>
        ${ee.text}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{se(!0),s()}}
        >
          Batal
        </button>
        <button id="addTest" type="button" class="btn" disabled=${V} onClick=${ie}>
          ${V?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${Y}>
          ${Y?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var je=z.bind(U);function ht({segments:e,loading:t,error:n,activeId:r,showCamera:s,onPick:a}){if(t)return je`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return je`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return je`<p class="rec-empty">Tidak ada rekaman untuk pilihan ini.</p>`;return je`<ul class="rec-list">
    ${e.map((o)=>je`<li key=${o.id} class=${r===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===o.id?" active":"")}
          onClick=${()=>a(o)}
        >
          ${s&&je`<span class="rec-cam">${o.camera}</span>`}
          <span><span>${xe(o.startedAt)}–${xe(o.endedAt)}</span><span class="rec-size"> · ${yn(o.bytes)}</span></span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var Ot=z.bind(U),gt="PointerEvent"in window;function qn(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function vt({src:e,label:t,variant:n,onBackLive:r,onClose:s,toast:a}){let o=I(null),c=I(null),p=I(null),v=I(!1),[d,b]=g(!1),[u,i]=g(!1),[h,_]=g({text:"0:00 / 0:00",seek:0}),f=I(a);f.current=a,F(()=>{let l=c.current;if(!l||!e)return;l.muted=!1,i(!1),l.src=e,v.current=!1,_({text:"0:00 / 0:00",seek:0}),l.play().catch(()=>{});let k=()=>b(!l.paused),A=()=>i(l.muted),j=()=>{let V=`${qn(l.currentTime)} / ${qn(l.duration)}`;if(!v.current&&Number.isFinite(l.duration)&&l.duration>0){let J=Math.round(l.currentTime/l.duration*1000);_({text:V,seek:J})}else _((J)=>({text:V,seek:J.seek}))},X=()=>{let V=l.error&&l.error.code;if(V&&f.current)f.current(`Rekaman tidak dapat diputar di browser ini (kode ${V}).`)};return l.addEventListener("play",k),l.addEventListener("pause",k),l.addEventListener("timeupdate",j),l.addEventListener("loadedmetadata",j),l.addEventListener("durationchange",j),l.addEventListener("volumechange",A),l.addEventListener("error",X),k(),A(),j(),()=>{l.removeEventListener("play",k),l.removeEventListener("pause",k),l.removeEventListener("timeupdate",j),l.removeEventListener("loadedmetadata",j),l.removeEventListener("durationchange",j),l.removeEventListener("volumechange",A),l.removeEventListener("error",X),l.pause(),l.removeAttribute("src"),l.load()}},[e]);let w=()=>{let l=c.current;if(!l)return;if(l.paused)l.play().catch(()=>{});else l.pause()},E=()=>{let l=c.current;if(!l)return;l.muted=!l.muted,i(l.muted)},R=()=>{if(Ue()){rt();return}let l=o.current&&o.current.closest(".cam-playback")||o.current;if(l)at(l)},x=()=>{v.current=!0},S=(l)=>{let k=c.current,A=Number(l.currentTarget.value);if(_((j)=>({text:j.text,seek:A})),k&&Number.isFinite(k.duration)&&k.duration>0)k.currentTime=A/1000*k.duration},P=()=>{v.current=!1},L=Ot`<input
    ref=${p}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(h.seek)}
    aria-label="Posisi video"
    onPointerDown=${x}
    onInput=${S}
    onPointerUp=${P}
    onPointerCancel=${P}
    onTouchStart=${gt?null:x}
    onTouchEnd=${gt?null:P}
    onTouchCancel=${gt?null:P}
    onMouseDown=${gt?null:()=>{x();let l=()=>{window.removeEventListener("mouseup",l),P()};window.addEventListener("mouseup",l)}}
    onBlur=${P}
  />`;if(n==="cam")return Ot`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${c} playsinline aria-label=${t||"Rekaman"}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${u?"Nyalakan suara":"Bisukan"}
              onClick=${E}
            >
              <${K} name=${u?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${R}>
              <${K} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${w}>
          <${K} name=${d?"pause":"play"} />
        </button>
        <span class="ptime">${h.text}</span>
        ${L}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return Ot`<div class="player" ref=${o}>
    <video ref=${c} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${d?"Jeda":"Putar"} onClick=${w}>
        <${K} name=${d?"pause":"play"} />
      </button>
      <span class="ptime">${h.text}</span>
      ${L}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${u?"Nyalakan suara":"Bisukan"}
        onClick=${E}
      >
        <${K} name=${u?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${R}>
        <${K} name="full" />
      </button>
    </div>
  </div>`}var jt=z.bind(U);function Wn({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:s,recStatus:a,refreshStatus:o,recVersion:c,onBack:p,onEdit:v,onDelete:d}){let{toast:b}=fe(pe),[u,i]=g(Te()),[h,_]=g([]),[f,w]=g(!0),[E,R]=g(""),[x,S]=g(null),[P,L]=g(null),l=I(null),k=a&&a.cameras?a.cameras[e.name]:void 0,A=!!k&&k.state==="recording",j=!a||!a.settings?!0:a.settings.cameras===null||a.settings.cameras.indexOf(e.name)>=0,[X,V]=g(j);F(()=>{V(j)},[j,e.name]);let J=!!(a&&a.cameras),Y=!1,ce="",ee="rec-note";if(J)if(k&&k.state==="recording")Y=!1;else if(k&&k.state==="connecting")Y=!0,ce="Menghubungkan perekam…";else if(k&&k.state==="error")Y=!0,ce=`Rekaman gagal: ${k.error||"tidak ada keterangan"}`,ee="rec-note error";else Y=!0,ce="Rekaman mati untuk kamera ini. Aktifkan di Pengaturan rekaman.";F(()=>{let G=!0,Z=async(me=!1)=>{if(!me)w(!0),R("");try{let se=await ut(e.name,u||Te());if(!G)return;_(se.segments||[])}catch(se){if(!G||me)return;_([]),R(se.message||"tidak ada keterangan")}finally{if(G&&!me)w(!1)}};Z();let Q=ct(()=>{Z(!0)});return()=>{G=!1,Q()}},[e.name,u,c]),F(()=>{if(k&&k.state==="connecting"){let G=setTimeout(()=>o(),1000);return()=>clearTimeout(G)}},[a,e.name]),F(()=>{if(P&&l.current){let G=l.current.getBoundingClientRect(),Z=window.innerHeight||document.documentElement.clientHeight,Q=0;if(G.top<0)Q=G.top;else if(G.bottom>Z)Q=Math.min(G.bottom-Z,G.top);if(Q)window.scrollBy(0,Q)}},[P]);let te=(G)=>{L(null),S(null),i(G)},ge=(G)=>{S(G.id),L(G)},W=()=>{L(null),S(null),o()},oe=async(G)=>{let Z=G.currentTarget.checked;V(Z);try{await pt(s,e.name,Z),b(Z?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),o(),setTimeout(()=>o(),1500)}catch(Q){V(!Z),b(`Gagal mengubah pengaturan rekaman: ${Q.message||"tidak ada keterangan"}`)}};return jt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${p}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!A}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!P}>
          ${!P&&jt`<${ft}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${A}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${v}
            onDelete=${d}
          />`}
        </div>
        ${P&&jt`<div ref=${l}>
          <${vt}
            key=${P.id}
            src=${dt(P.id,!1)}
            variant="cam"
            label=${`Memutar ${xe(P.startedAt)}–${xe(P.endedAt)}`}
            onBackLive=${W}
            toast=${b}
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
                checked=${X}
                onChange=${oe}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${it} value=${u} ariaLabel="Pilih tanggal" onChange=${te} />
          </div>
        </div>
        <p id="camRecNote" class=${ee} hidden=${!Y}>${ce}</p>
        <${ht}
          segments=${h}
          loading=${f}
          error=${E}
          activeId=${x}
          showCamera=${!1}
          onPick=${ge}
        />
      </div>
    </div>
  </section>`}var Ft=z.bind(U);function Jn({streams:e,recVersion:t,onBack:n,onOpenSettings:r}){let{toast:s}=fe(pe),[a,o]=g(""),[c,p]=g(Te()),[v,d]=g([]),[b,u]=g(!0),[i,h]=g(""),[_,f]=g(null),[w,E]=g(null),R=[{value:"",label:"Semua kamera"}].concat(e.map((S)=>({value:S,label:S})));return F(()=>{E(null),f(null);let S=!0,P=async(l=!1)=>{if(!l)u(!0),h("");try{let k=await ut(a,c||Te());if(!S)return;d(k.segments||[])}catch(k){if(!S||l)return;d([]),h(k.message||"tidak ada keterangan")}finally{if(S&&!l)u(!1)}};P();let L=ct(()=>{P(!0)});return()=>{S=!1,L()}},[a,c,t]),Ft`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${n}>← Semua kamera</button>
      <div class="page-title">
        <h2>Rekaman</h2>
        <span class="page-sub">Putar dan unduh hasil rekaman</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${r}>
        Pengaturan rekaman
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">Kamera</span>
            <${st} value=${a} options=${R} ariaLabel="Kamera" onChange=${o} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">Tanggal</span>
            <${it} value=${c} ariaLabel="Pilih tanggal" onChange=${p} />
          </div>
        </div>
        <${ht}
          segments=${v}
          loading=${b}
          error=${i}
          activeId=${_}
          showCamera=${!a}
          onPick=${(S)=>{f(S.id),E(S)}}
        />
      </div>
      <div class=${"rec-right"+(w?" has-player":"")}>
        ${w?Ft`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${xe(w.startedAt)}–${xe(w.endedAt)}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{E(null),f(null)}}
                >
                  Tutup pemutaran
                </button>
              </div>
              <${vt}
                key=${w.id}
                src=${dt(w.id,!1)}
                variant="page"
                toast=${s}
              />`:Ft`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var bt=z.bind(U);function Xn({onClose:e,onAdd:t}){let[n,r]=g("Memindai jaringan…"),[s,a]=g(!1),[o,c]=g([]),[p,v]=g(!0),d=async()=>{v(!0),a(!1),r("Memindai jaringan…"),c([]);try{let b=await In(),u=b.devices||[];if(c(u),u.length)r(`${u.length} perangkat ditemukan di ${b.subnet||"jaringan lokal"}.`);else r(`Tidak ada kamera ditemukan di ${b.subnet||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`)}catch(b){a(!0),r(`Gagal memindai: ${b.message||"tidak ada keterangan"}`)}finally{v(!1)}};return F(()=>{d()},[]),bt`<${be} onClose=${e} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${e}>×</button>
    </div>
    <p class=${"scan-status"+(s?" error":"")} role="status" aria-live="polite">${n}</p>
    <ul class="device-list">
      ${o.map((b)=>{let u=[b.onvif||b.ports&&b.ports.indexOf(8899)>=0?"ONVIF":"RTSP",b.ports&&b.ports.length?`port ${b.ports.join(", ")}`:""].filter(Boolean).join(", ");return bt`<li class="device" key=${b.ip}>
          <div class="device-info">
            <span class="device-ip">${b.ip}</span>
            <span class="device-meta">${u}</span>
          </div>
          ${b.existing?bt`<span class="badge">Sudah ditambahkan (${b.existing})</span>`:bt`<button
                type="button"
                class="btn"
                onClick=${()=>{e(),t({ip:b.ip,xaddr:b.onvif?b.xaddr:""})}}
              >
                Tambah
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${p} onClick=${d}>Pindai ulang</button>
      <button type="button" class="btn primary" onClick=${e}>Tutup</button>
    </div>
  <//>`}var Be=z.bind(U);function Yn({initialPath:e,onClose:t,onChoose:n}){let[r,s]=g(""),[a,o]=g(null),[c,p]=g([]),[v,d]=g([]),[b,u]=g(""),[i,h]=g(""),[_,f]=g(""),[w,E]=g(!1),[R,x]=g(!0),S=async(l)=>{f(""),E(!1),x(!0);try{let k=await zn(l||"");s(k.path),o(k.parent),u(k.path),d(k.shortcuts||[]),p(k.dirs||[]),h("")}catch(k){p([]),f(k.message||"Gagal membuka folder."),E(!0)}finally{x(!1)}};F(()=>{S(e||"")},[]);let P=async()=>{let l=i.trim();if(!l){f("Nama folder belum diisi."),E(!0);return}try{let k=await Kn(r,l);await S(k.path)}catch(k){f(k.message||"Gagal membuat folder."),E(!0)}},L=(l,k,A)=>Be`<li key=${l}>
      <button type="button" onClick=${k}>
        <span>${l}</span>
        ${A&&Be`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Be`<${be} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(l)=>{l.preventDefault(),S(b.trim())}}
    >
      <input
        value=${b}
        placeholder="/Volumes/..."
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(l)=>u(l.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((l)=>Be`<button key=${l.path} type="button" class="btn" onClick=${()=>S(l.path)}>${l.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${R?Be`<li class="dir-empty">Memuat daftar folder…</li>`:Be`
            ${a?L("..",()=>S(a)):null}
            ${c.map((l)=>L(l.name,()=>S(l.path),!l.writable))}
            ${!a&&!c.length?Be`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${i}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(l)=>h(l.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${P}>Buat folder</button>
    </div>
    <p class=${"rec-msg dir-msg"+(w?" error":"")} role="status" aria-live="polite">${_}</p>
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
  <//>`}var _t=z.bind(U);function Zn({streams:e,onClose:t,onSaved:n}){let{toast:r}=fe(pe),[s,a]=g(""),[o,c]=g("7"),[p,v]=g("30"),[d,b]=g("1"),[u,i]=g(new Set(e)),[h,_]=g(""),[f,w]=g(!1),[E,R]=g(!1),[x,S]=g(!1);F(()=>{let l=!0;return It().then((k)=>{if(!l)return;a(k.dir||""),c(String(k.maxDays||7)),v(String(k.maxGB||30)),b(String(k.segmentMinutes||1)),i(new Set(k.cameras===null?e:k.cameras||[]))}).catch((k)=>{if(!l)return;_(k.message||"Gagal memuat pengaturan."),w(!0)}),()=>{l=!1}},[]);let P=(l,k)=>{i((A)=>{let j=new Set(A);if(k)j.add(l);else j.delete(l);return j})},L=async()=>{_(""),w(!1);let l=e.every((k)=>u.has(k))?null:Array.from(u);R(!0);try{await At({dir:s.trim(),maxDays:Number(o),maxGB:Number(p),segmentMinutes:Number(d),cameras:l}),t(),r("Pengaturan rekaman disimpan"),n()}catch(k){_(k.message||"Gagal menyimpan pengaturan."),w(!0)}finally{R(!1)}};return _t`<${$e}>
    <${be} onClose=${t} labelledBy="setTitle">
    <div class="dialog-head">
      <h2 id="setTitle">Pengaturan rekaman</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <p class="hint set-hint">Berlaku untuk semua kamera.</p>
    <div class="form-grid rec-grid">
      <div class="rec-dir-field">
        <span class="field-label">Folder rekaman</span>
        <div class="rec-dir-row">
          <input name="recDir" readonly aria-label="Folder rekaman" value=${s} />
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
          onInput=${(l)=>c(l.currentTarget.value)}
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
          value=${p}
          onInput=${(l)=>v(l.currentTarget.value)}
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
          onInput=${(l)=>b(l.currentTarget.value)}
        />
      </label>
    </div>
    <div class="rec-cams-field">
      <span class="field-label">Kamera yang direkam</span>
      <div class="rec-cams">
        ${e.map((l)=>_t`<label key=${l}>
            <input
              type="checkbox"
              value=${l}
              checked=${u.has(l)}
              onChange=${(k)=>P(l,k.currentTarget.checked)}
            />
            ${l}
          </label>`)}
        ${!e.length&&_t`<span class="rec-empty">Belum ada kamera.</span>`}
      </div>
      <p class="hint rec-hint">
        Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
      </p>
    </div>
    <p class=${"rec-msg set-msg"+(f?" error":"")} role="status" aria-live="polite">${h}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>Batal</button>
      <button type="button" class="btn primary" disabled=${E} onClick=${L}>Simpan pengaturan</button>
    </div>
  <//>
  ${x&&_t`<${Yn}
    initialPath=${s}
    onClose=${()=>S(!1)}
    onChoose=${(l)=>a(l)}
  />`}
  <//>`}var $a=z.bind(U);function Qn({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=fe(pe),[s,a]=g(""),[o,c]=g(""),[p,v]=g(""),[d,b]=g(""),[u,i]=g(!0),[h,_]=g(!1);return $a`<${be} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(w)=>{if(w.preventDefault(),b(""),e&&!s){b("Kata sandi saat ini belum diisi."),i(!1);return}if(o.length<6){b("Kata sandi minimal 6 karakter."),i(!1);return}if(o!==p){b("Kata sandi baru tidak sama."),i(!1);return}_(!0);try{await Rn(s,o),t(),r("Kata sandi diperbarui"),n()}catch(E){b(E.message||"Gagal menyimpan."),i(!1)}finally{_(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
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
            onInput=${(w)=>c(w.currentTarget.value)}
          />
        </label>
        <label class="wide">
          Ulangi kata sandi baru
          <input
            name="confirm"
            type="password"
            autocomplete="new-password"
            required
            value=${p}
            onInput=${(w)=>v(w.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">Dipakai saat membuka Sawang dari tunnel.</p>
      <p id="passMsg" class=${"result "+(u?"ok":"error")} role="status" hidden=${!d}>${d}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${h}>
          ${h?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var he=z.bind(U);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function ea(){let e=location.hash.match(/^#\/cam\/([a-z0-9_-]{1,32})$/);if(e)return{type:"cam",name:e[1]};if(location.hash==="#/rekaman")return{type:"rec"};return{type:"live"}}function wa(){let[e,t]=g(null),[n,r]=g(!1),[s,a]=g("login"),[o,c]=g(!1),[p,v]=g([]),[d,b]=g({ptz:new Set,diag:new Set}),[u,i]=g({}),[h,_]=g(""),[f,w]=g(ea()),[E,R]=g(!1),[x,S]=g(null),[P,L]=g(null),[l,k]=g(""),[A,j]=g(!1),[X,V]=g(0),[J,Y]=g(document.documentElement.dataset.theme==="dark"?"dark":"light"),ce=I(0),ee=I(new Map),te=I(f);te.current=f;let ge=I(p);ge.current=p;let W=I(x);W.current=x;let oe=I(0),G=I(null),Z=I(!1),Q=Ke((y)=>{k(y),window.clearTimeout(oe.current),oe.current=window.setTimeout(()=>k(""),3000)},[]),me=Ke((y)=>new Promise((B)=>{G.current=B,L(y)}),[]),se=(y)=>{L(null);let B=G.current;if(G.current=null,B)B(y)},_e=(y)=>{let B=ee.current,re=[],ke=new Set;for(let le of Object.keys(y)){ke.add(le);let Ce=B.get(le);if(Ce===void 0)Ce=++ce.current,B.set(le,Ce);re.push({id:Ce,name:le})}for(let le of Array.from(B.keys()))if(!ke.has(le))B.delete(le);v(re)},ue=Ke(async()=>{try{let y=await Fn();i(y||{})}catch(y){}},[]),ye=Ke(async()=>{_("");try{let y=await Dn(),B=await Bn().catch(()=>null);_e(y||{}),b({ptz:new Set(Array.isArray(B&&B.ptz)?B.ptz:[]),diag:new Set(Array.isArray(B&&B.ptzDiag)?B.ptzDiag:[])}),R(!0),ue()}catch(y){_("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[ue]);F(()=>(Lt(()=>{r(!1),a("login")}),()=>Lt(null)),[]),F(()=>{let y=!0;return Dt().then((B)=>{if(!y)return;if(t(B),r(!!B.authed),a(B.setup?"setup":"login"),c(!0),B.authed)ye()}).catch(()=>{if(!y)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),c(!0)}),()=>{y=!1}},[]),F(()=>{let y=()=>w(ea());return window.addEventListener("hashchange",y),()=>window.removeEventListener("hashchange",y)},[]),F(()=>{if(!E||f.type!=="cam")return;if(!p.some((y)=>y.name===f.name))history.replaceState(null,"",location.pathname+location.search),w({type:"live"})},[f,p,E]),F(()=>{if(!n)return;ue();let y=window.setInterval(ue,3000);return()=>window.clearInterval(y)},[n,ue]),F(()=>{let y=()=>{if(document.hidden){if(te.current.type!=="rec"&&ge.current.length)j(!0),Z.current=!0;return}if(Z.current){if(Z.current=!1,j(!1),W.current)return;ye()}};return document.addEventListener("visibilitychange",y),()=>document.removeEventListener("visibilitychange",y)},[ye]),F(()=>{document.documentElement.dataset.theme=J;let y=document.querySelector('meta[name="theme-color"]');if(y)y.setAttribute("content",J==="dark"?"#1A1F27":"#EFF1EE")},[J]),F(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(oe.current)},[]);let ve=async(y,B)=>{try{if(y==="setup")await Pn(B);else await Tn(B);let re=await Dt().catch(()=>null);if(re)t(re),a(re.setup?"setup":"login");return r(!0),await ye(),null}catch(re){return re.message||"Gagal masuk."}},ie=async()=>{await Ln(),location.reload()},Ee=()=>{let y=J==="dark"?"light":"dark";Y(y);try{localStorage.setItem("sawang-theme",y)}catch(B){}},Ie=(y)=>S({type:"add",prefill:y}),Ae=(y)=>S({type:"edit",name:y}),He=(y,B)=>{let re=ee.current.get(y);if(ee.current.delete(y),re!==void 0)ee.current.set(B,re);if(v((ke)=>ke.map((le)=>le.name===y?{id:le.id,name:B}:le)),b((ke)=>{let le=new Set(ke.ptz),Ce=new Set(ke.diag);if(le.delete(y))le.add(B);if(Ce.delete(y))Ce.add(B);return{ptz:le,diag:Ce}}),te.current.type==="cam"&&te.current.name===y)history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${B}`),w({type:"cam",name:B})},we=async()=>{if(te.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),w({type:"live"});await ye(),ue()},T=async(y)=>{try{if(await jn(y),Q(`Kamera ${y} dihapus`),ee.current.delete(y),v((B)=>B.filter((re)=>re.name!==y)),b((B)=>{let re=new Set(B.ptz),ke=new Set(B.diag);return re.delete(y),ke.delete(y),{ptz:re,diag:ke}}),te.current.type==="cam"&&te.current.name===y)history.replaceState(null,"",location.pathname+location.search),w({type:"live"});ue()}catch(B){Q(`Gagal menghapus kamera: ${B.message||"tidak ada keterangan"}`)}},O=tt(()=>({toast:Q,askConfirm:me}),[Q,me]),m=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;if(!n)return he`<${xn} mode=${s} onAuth=${ve} />`;let C=f.type==="cam"?p.find((y)=>y.name===f.name):void 0,D=p.map((y)=>y.name),M={};for(let y of D)M[y]=!0;let N=null;if(f.type==="rec")N=he`<${Jn}
      streams=${D}
      recVersion=${X}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>S({type:"settings"})}
    />`;else if(f.type==="cam"){if(C)N=he`<${Wn}
        key=${C.id}
        camera=${C}
        hasPtz=${d.ptz.has(C.name)}
        hasDiag=${d.diag.has(C.name)}
        paused=${A}
        streams=${D}
        recStatus=${u}
        refreshStatus=${ue}
        recVersion=${X}
        onBack=${()=>{location.hash=""}}
        onEdit=${Ae}
        onDelete=${T}
      />`}else N=he`<${$e}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${p.length===0}>
        ${p.map((y)=>he`<${ft}
            key=${y.id}
            camera=${y}
            hasPtz=${d.ptz.has(y.name)}
            hasDiag=${d.diag.has(y.name)}
            recording=${!!(u.cameras&&u.cameras[y.name]&&u.cameras[y.name].state==="recording")}
            paused=${A}
            onOpen=${(B)=>{location.hash=`#/cam/${B}`}}
            onEdit=${Ae}
            onDelete=${T}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!E||p.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${()=>S({type:"scan"})}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>Ie()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return he`<${pe.Provider} value=${O}>
    <div class="app-shell">
      <${Sn}
        empty=${E&&p.length===0}
        auth=${m}
        theme=${J}
        routeType=${f.type}
        onToggleTheme=${Ee}
        onHome=${()=>{location.hash=""}}
        onScan=${()=>S({type:"scan"})}
        onAdd=${()=>Ie()}
        onRecordings=${()=>{if(location.hash==="#/rekaman")w({type:"rec"});else location.hash="#/rekaman"}}
        onPassword=${()=>S({type:"password"})}
        onLogout=${ie}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!h}>${h}</div>
        ${N}
      </div>
    ${x&&x.type==="scan"&&he`<${Xn}
      onClose=${()=>S(null)}
      onAdd=${(y)=>S({type:"add",prefill:y})}
    />`}
    ${x&&(x.type==="add"||x.type==="edit")&&he`<${Gn}
      key=${x.type==="edit"?`edit:${x.name}`:"add"}
      mode=${x.type==="edit"?"edit":"add"}
      editName=${x.type==="edit"?x.name:void 0}
      prefill=${x.type==="add"?x.prefill:void 0}
      streams=${M}
      onClose=${()=>S(null)}
      onSaved=${we}
      onRenamed=${He}
    />`}
    ${x&&x.type==="settings"&&he`<${Zn}
      streams=${D}
      onClose=${()=>S(null)}
      onSaved=${()=>{ue(),V((y)=>y+1)}}
    />`}
    ${x&&x.type==="password"&&he`<${Qn}
      hasPassword=${!!m.hasPassword}
      onClose=${()=>S(null)}
      onSaved=${()=>t((y)=>y?Object.assign({},y,{hasPassword:!0}):y)}
    />`}
    ${P&&he`<${wn}
      title=${P.title}
      body=${P.body}
      okText=${P.ok}
      onClose=${se}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!l}>${l}</div>
    </div>
  <//>`}function xa(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}xa();var ta=document.getElementById("root");if(ta)Zt(he`<${wa} />`,ta);})();
