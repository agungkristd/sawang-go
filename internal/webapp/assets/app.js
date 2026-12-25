(()=>{var G,zt,na,Te,yt,Ze,Kt,qe,Ut,wt,kt,Vt,Fe=Symbol.for("pv"),Ye={},Xe=[],aa=/^m(i|n|o|s|text|space)$/,Gt=Array.isArray,St=Xe.slice,Le=Object.assign;function Pe(e){e&&e.parentNode&&e.remove()}function K(e,t,n){var r,s,a,o={},l=arguments.length;for(a in t)a=="key"?r=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:o[a]=t[a];return l>2&&(o.children=l>3?St.call(arguments,2):n),Oe(e,o,r,s,null)}function Oe(e,t,n,r,s){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Fe,__v:s||++zt,__i:-1,__u:0};return!s&&G.vnode&&G.vnode(a),a}function $e(e){return e.children}function We(e,t){this.props=e,this.context=t,this.__g=0}function Re(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Re(e.__,e.__i+1)}function $t(e){(8&e.__g||(e.__g|=8,Te.push(e),Ze++))&&yt==G.debounceRendering||((yt=G.debounceRendering)||queueMicrotask)(qt)}function qt(){try{for(var e,t,n,r,s,a,o,l=1;Te.length;)if(G.__k&&G.__k(),Te.length>l&&Te.sort(Kt),e=Te.shift(),l=Te.length,e&&8&e.__g&&(s=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Le({constructor:Fe},t)).__v=t.__v+1,G.vnode&&G.vnode(n),xt(s,n,t,e.__n,s.namespaceURI,32&t.__u?[r]:null,a,r||Re(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,Yt(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(p){return p&&(n.__e=p.__e)})}finally{(Ze=Te.length)&&(yt||queueMicrotask)(qt)}}function Wt(e,t,n,r,s,a,o,l,p,v,u){var b,d,i,g,_,f,S,E=r.__k||Xe;for(Gt(t)||(t=[t]),p=ra(n,t,E,p,f=t.length),b=0;b<f;b++)(i=n.__k[b])!=null&&(d=~i.__i&&E[i.__i]||Ye,i.__i=b,S=xt(e,i,d,s,a,o,l,p,v,u),g=i.__e,(d.ref!=i.ref||8&d.__u)&&(d.ref&&Et(d.ref,null,i,d),i.ref&&u.push(i.ref,i.__c||g,i)),_=_||g,!(4&i.__u)||i.__v&&p&&p==d.__e&&typeof i.type=="function"?typeof i.type=="function"&&S!==void 0?p=S:g&&(p=g.nextSibling):p=Jt(i,p,e,!d.__v),d.__&&(d.__=d.__e=null),i.__u&=-21);return n.__e=_,p}function ra(e,t,n,r,s){var a,o,l,p,v,u,b,d,i,g=n.length,_=g,f=0,S=0,E=e.__k=Array(s);for(a=0;a<s;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=E[a]=Oe(null,o):Gt(o)?o=E[a]=Oe($e,{children:o}):o.constructor===Fe&&o.__b?o=E[a]=Oe(o.type,o.props,o.key,o.ref,o.__v):E[a]=o,p=a+f,o.__=e,o.__b=e.__b+1,l=null,~(v=o.__i=oa(o,n,p,_))&&(_--,(l=n[v])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,v==p-1?f--:v==p+1?f++:v!=p&&(v>p?f--:f++,S=1)):(~v||(s>g?f--:s<g&&f++),typeof o.type!="function"&&(o.__u|=4))):E[a]=null;if(S){for(u=[],b=[],a=0;a<s;a++)if((o=E[a])&&16&o.__u){for(f=0,d=u.length;f<d;)u[i=f+d>>1]<o.__i?f=i+1:d=i;u[f]=o.__i,b[a]=f+1}for(f=u.length;a--;)b[a]&&(b[a]==f?f--:E[a].__u|=4)}if(_)for(a=0;a<g;a++)!(l=n[a])||2&l.__u||(l.__e==r&&(r=Re(l)),Ct(l,l));return r}function Jt(e,t,n,r){var s,a,o,l,p;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(o=s[a])&&(o.__=e,t=Jt(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=Re(e))&&!t.parentNode&&(t=null),l=e.__e,p=t;p&&p.nodeType==8;)p=p.nextSibling;for(l!=p&&(!r&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function oa(e,t,n,r){var s,{key:a,type:o}=e,l=t[n],p=l&&!(2&l.__u);if(l===null&&a==null||p&&a==l.key&&o==l.type)return n;if(r>(p?1:0)){for(s=n-1;s>=0;s--)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s;for(s=n+1;s<t.length;s++)if((l=t[s])&&!(2&l.__u)&&a==l.key&&o==l.type)return s}return-1}function Nt(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Ge(e,t,n,r,s){var a,o;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Nt(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||Nt(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(o=kt[t]||(kt[t]=sa(t)),(e.__a||(e.__a={}))[t]=wt,a=t!=(t=t.replace(Ut,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(l){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function sa(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[qe]==null)t[qe]=wt++;else if(t[qe]<this.__a[e])return;return n(G.event?G.event(t):t)}}}function xt(e,t,n,r,s,a,o,l,p,v){var u,b,d,i,g,_,f,S,E,R,w,x,P,D,c,k,H,O,Z=t.type;if(t.constructor!==Fe)return null;128&n.__u&&(p=32&n.__u,u=n.__c.__z)&&(t.__u|=p,b=a=[],u.nodeType==8?l=Je(u,a):a.push(u),l=a[0]||l),(u=G.__b)&&u(t);e:if(typeof Z=="function"){d=o.length;try{if(S=t.props,E=(u=Z.prototype)&&u.render,R=(u=Z.contextType)&&r[u.__c],w=u?R?R.props.value:u.__:r,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(E?t.__c=i=new Z(S,w):(t.__c=i=new We(S,w),i.constructor=Z,i.render=la),R&&R.sub(i),i.state||(i.state={}),i.__n=r,i.__g|=8,i.__h=[],i.__k=[]),E&&(i.__s||(i.__s=i.state),Z.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=Le({},i.__s)),Le(i.__s,Z.getDerivedStateFromProps(S,i.__s)))),g=i.props,_=i.state,i.__v=t,n.__c){if(S!==g&&E&&!Z.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(S,w),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(S,i.__s,w)===!1){t.__v!=n.__v&&(i.props=S,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(U){U&&(U.__=t)}),Xe.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&o.push(i),l=Re(n);break e}i.componentWillUpdate&&i.componentWillUpdate(S,i.__s,w),E&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(g,_,f)})}else E&&!Z.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),E&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=w,i.props=S,i.__P=e,i.__g&=-5,x=G.__r,P=E?1:25;do i.__g&=-9,x&&x(t),u=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--P);E&&(Xe.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(r=Le({},r,i.getChildContext())),E&&n.__c&&i.getSnapshotBeforeUpdate&&(f=i.getSnapshotBeforeUpdate(g,_)),D=u&&u.type===$e&&u.key==null?u.props.children:u,S.__P&&(u=l,s=(e=S.__P).namespaceURI,p=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(U){U&&Ct(U,U)}),n.__k=null),l=n.__k&&Re(n,0)),l=Wt(e,D,t,n,r,s,a,o,l,p,v),S.__P&&(t.__e=null,l=u),t.__u&=-161,b&&b.some(Pe),i.__h.length&&o.push(i),1&i.__g&&(i.__g&=-4)}catch(U){if(o.length=d,t.__v=null,p||a)if(U&&U.then){if(t.__u|=128|p,a){for(~(H=a.indexOf(l||void 0))||(H=a.length);(O=a[H-1])&&O.nodeType==8;)H--;for(;H<a.length;H++)if(O=a[H])if(a[H]=null,c){if(O==k)break}else{if(O.nodeType!=8)break;O.data.startsWith("$s")&&(k=Je(c=O))}}if(!c){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;c=l}(u=Je(c=t.__c.__z||(t.__c.__z=c)))?(t.__e=c,l=u):t.__e=l,l=l&&l.nextSibling}else a&&a.some(Pe);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(J){J&&(J.__=t)}),U&&U.then||Zt(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),G.__e(U,t,n)}}else l=t.__e=ia(n.__e,t,n,r,s,a,o,p,v,e);return(u=G.diffed)&&u(t),l}function Je(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Zt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Zt))}function Yt(e,t,n){for(var r=0;r<n.length;)Et(n[r++],n[r++],n[r++]);G.__c&&G.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){G.__e(a,s.__v)}})}function ia(e,t,n,r,s,a,o,l,p,v){var u,b,d,i,g,_,f,S,E=n.props||Ye,{props:R,type:w}=t;if(w=="svg"?s="http://www.w3.org/2000/svg":w=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(u=0;u<a.length;u++)if((g=a[u])&&(w?g.localName==w:g.nodeType==3)){e=g,a[u]=null;break}}if(!e){if(S=v.ownerDocument||document,!w)return S.createTextNode(R);e=S.createElementNS(s,w,R.is?R:v),l&&(G.__m&&G.__m(t,a),l=!1),a=null}if(w){if(v=w=="template"&&e.content||e,a=w=="textarea"&&R.defaultValue!=null?null:a&&St.call(v.childNodes),!l&&a)for(E={},u=0;u<e.attributes.length;u++)E[(g=e.attributes[u]).name]=g.value;for(u in E)g=E[u],u=="dangerouslySetInnerHTML"?d=g:u=="children"||(u in R)||u=="value"&&("defaultValue"in R)||u=="checked"&&("defaultChecked"in R)||Ge(e,u,null,g,s);for(u in R)g=R[u],u=="children"?i=g:u=="dangerouslySetInnerHTML"?b=g:u=="value"?_=g:u=="checked"?f=g:l&&typeof g!="function"||E[u]===g||Ge(e,u,g,E[u],s);b?(l||d&&(b.__html==d.__html||b.__html==e.innerHTML)||(e.innerHTML=b.__html),t.__k=[]):(d&&(e.textContent=""),(w=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&aa.test(w))&&(s="http://www.w3.org/1999/xhtml"),Wt(v,i,t,n,r,s,a,o,a?a[0]:n.__k&&Re(n,0),l,p),a&&a.some(Pe)),l&&w!="textarea"||(u="value",w=="progress"&&_==null?e.removeAttribute(u):_==null||_===e[u]&&(w!="progress"||_)||Ge(e,u,_,E[u],s),u="checked",f!=null&&f!=e[u]&&Ge(e,u,f,E[u],s))}else E===R||l&&e.data==R||(e.data=R);return e}function Et(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){G.__e(s,n)}}function Ct(e,t,n){var r,s,a,o;if(G.unmount&&G.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||Et(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){G.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ct(r[o],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(s=Je(r,a=[]))&&(r==e.__e&&a.some(Pe),Pe(s),Pe(r)),Pe(e.__e)),e.__e=e.__c=e.__=null}function la(e,t,n){return this.constructor(e,n)}function Xt(e,t){var n,r,s,a;G.__&&G.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Oe($e,{children:[e]}),s=[],a=[],xt(t,t.__k,r||Ye,Ye,t.namespaceURI,r?null:t.firstChild?St.call(t.childNodes):null,s,r?r.__e:t.firstChild,n,a),Yt(s,t.__k,a),t.__k.props.children=null}function Qt(e){function t(n){var r,s;return this.getChildContext||(r=new Set,(s={})[t.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(a){this.props.value!=a.value&&r.forEach(function(o){o.__g|=4,$t(o)})},this.sub=function(a){r.add(a);var o=a.componentWillUnmount;a.componentWillUnmount=function(){r.delete(a),o&&o.call(a)}}),n.children}return t.__c="__cC"+Vt++,t.__=e,t.Provider=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}function ca(e){return e.children}function en(e,t){return Oe(ca,{__P:t,children:e})}G={__e:function(e,t,n,r){for(var s,a,o;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,r||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(l){e=l}}throw Ze=0,e}},zt=0,na=function(e){return e!=null&&e.constructor===Fe},We.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Le({},this.state)),typeof e=="function"&&(e=e(Le({},n),this.props)),e&&(Le(n,e),this.__v&&(t&&this.__k.push(t),$t(this)))},We.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),$t(this))},We.prototype.render=$e,Te=[],Ze=0,Kt=function(e,t){return e.__v.__b-t.__v.__b},qe=Symbol(),Ut=/(PointerCapture)$|Capture$/i,wt=0,kt={},Vt=0;var cn,de,tn,Tt=Object.is,ze=0,un=[],Qe=[],ne=G,{__r:nn,diffed:an,__c:rn,unmount:on}=ne;function et(e){var t=cn++;ne.__h&&ne.__h(de,t,ze||e),ze=0;var n=de.__H||(de.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function h(e){return ze=1,ua(mn,e)}function ua(e,t,n){var r,s=et(2);return s.t=e,s.__c||(s.__=[n?n(t):mn(void 0,t),function(a){var o=(s.__N||s.__)[0],l=s.t(o,a);Tt(o,l)||(s.__N=[l,s.__[1]],s.__c.setState({}))}],s.__c=de,de.__f||(de.__f=!0,de.shouldComponentUpdate=(r=de.shouldComponentUpdate,function(a,o,l){var p=this.__H;if(!p)return!0;var v=!1,u=this.props!=a;if(p.__.some(function(d){d.__N&&(v=!0,Tt(d.__[0],d.__N[0])||(u=!0))}),r){var b=r.call(this,a,o,l);return v?b||u:b}return!v||u}))),s.__}function F(e,t){var n=et(3);!ne.__s&&pn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,de.__H.__h.push(n))}function I(e){return ze=5,tt(function(){return{current:e}},[])}function tt(e,t){var n=et(7);return pn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Ke(e,t){return ze=8,tt(function(){return e},t)}function fe(e){var t=de.context[e.__c],n=et(9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(de)),t.props.value):e.__}function dn(e){for(var t,n=[],r=function(){try{Ne(t)}catch(s){e?ne.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=Qe.shift();)r();Qe=n}function da(){var e;do for(dn(1);e=un.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ne),t.__h.some(Mt),t.__h=[]}catch(n){t.__h=[],ne.__e(n,e.__v)}}while(Qe.length)}ne.__k=dn,ne.__r=function(e){nn&&nn(e);var t=e.__c,n=t.__H;n&&(de==t?t.__h=[]:(n.__h.some(Ne),n.__h.some(Mt)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),de=t,cn=0},ne.diffed=function(e){an&&an(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&ln(un.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),de=null},ne.__c=function(e,t){t.some(function(n){try{n.__h.some(Ne),n.__h=n.__h.filter(function(r){return!r.__||Mt(r)})}catch(r){n.__h=[function(){throw r}]}}),rn&&rn(e,t)},ne.unmount=function(e){on&&on(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,ln(Qe.push(s))}else Ne(s)}catch(a){t=a}}),r.__H=void 0,t&&ne.__e(t,r.__v))};var sn=typeof requestAnimationFrame=="function";function pa(e){var t=function(){clearTimeout(n),sn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=sn&&requestAnimationFrame(t)}function ln(e){e!=1&&tn==ne.requestAnimationFrame||((tn=ne.requestAnimationFrame)||pa)(da)}function Ne(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Mt(e){e.__c=e.__()}function pn(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Tt(n,e[r])})}function mn(e,t){return typeof t=="function"?t(e):t}var gn=function(e,t,n,r){var s;t[0]=0;for(var a=1;a<t.length;a++){var o=t[a++],l=t[a]?(t[0]|=o?1:2,n[t[a++]]):t[++a];o===3?r[0]=l:o===4?r[1]=Object.assign(r[1]||{},l):o===5?(r[1]=r[1]||{})[t[++a]]=l:o===6?r[1][t[++a]]+=l+"":o?(s=e.apply(l,gn(e,l,n,["",null])),r.push(s),l[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):r.push(l)}return r},fn=new Map;function z(e){var t=fn.get(this);return t||(t=new Map,fn.set(this,t)),(t=gn(this,t.get(e)||(t.set(e,t=function(n){for(var r,s,a=1,o="",l="",p=[0],v=function(d){a===1&&(d||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?p.push(0,d,o):a===3&&(d||o)?(p.push(3,d,o),a=2):a===2&&o==="..."&&d?p.push(4,d,0):a===2&&o&&!d?p.push(5,0,!0,o):a>=5&&((o||!d&&a===5)&&(p.push(a,0,o,s),a=6),d&&(p.push(a,d,0,s),a=6)),o=""},u=0;u<n.length;u++){u&&(a===1&&v(),v(u));for(var b=0;b<n[u].length;b++)r=n[u][b],a===1?r==="<"?(v(),p=[p],a=3):o+=r:a===4?o==="--"&&r===">"?(a=1,o=""):o=r+o[0]:l?r===l?l="":o+=r:r==='"'||r==="'"?l=r:r===">"?(v(),a=1):a&&(r==="="?(a=5,s=o,o=""):r==="/"&&(a<5||n[u][b+1]===">")?(v(),a===3&&(p=p[0]),a=p,(p=p[0]).push(2,0,a),a=0):r===" "||r==="\t"||r===`
`||r==="\r"?(v(),a=2):o+=r),a===3&&o==="!--"&&(a=4,p=p[0])}return v(),p}(e)),t),arguments,[])).length>1?t:t[0]}var pe=Qt({toast:()=>{},askConfirm:async()=>!1});var j=z.bind(K),nt="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Me(e=new Date){let t=(n)=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Se(e){let t=new Date(e),n=(r)=>String(r).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function yn(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function kn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function Ue(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function at(e){let t=e,n=t.requestFullscreen||t.webkitRequestFullscreen;if(n){try{kn(n.call(t))}catch(a){}return}let s=t.tagName==="VIDEO"?t:t.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(a){}}function rt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{kn(t.call(e))}catch(n){}}var hn={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:j`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:j`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`},vn={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function q({name:e}){if(hn[e])return hn[e];if(vn[e])return vn[e];return null}function ot(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var De=[],bn=!1,ma='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function $n(e){if(!e)return[];return Array.from(e.querySelectorAll(ma)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function fa(){if(bn)return;bn=!0,document.addEventListener("keydown",(e)=>{if(!De.length)return;let t=De[De.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let n=$n(t.card);if(!n.length){e.preventDefault(),t.card.focus();return}let r=n[0],s=n[n.length-1],a=document.activeElement;if(e.shiftKey&&(a===r||!t.card.contains(a)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(a===s||!t.card.contains(a)))e.preventDefault(),r.focus()},!0)}function be({onClose:e,className:t,labelledBy:n,children:r}){let s=I(e);s.current=e;let a=I(null);return F(()=>{fa();let o=document.activeElement,l={onClose:()=>s.current&&s.current(),card:a.current};De.push(l),document.body.classList.add("modal-open");let p=a.current;if(p&&(!document.activeElement||!p.contains(document.activeElement))){let v=$n(p)[0];if(v)v.focus();else p.focus()}return()=>{let v=De.indexOf(l);if(v>=0)De.splice(v,1);if(!De.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),j`<div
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
  </div>`}function st({value:e,options:t,onChange:n,invalid:r,ariaLabel:s}){let[a,o]=h(!1),l=I(null),p=I(null),v=I(null),u=t.find((d)=>d.value===e)||t[0]||{value:"",label:""};return F(()=>{if(!a)return;let d=l.current,i=(f)=>{if(d&&!d.contains(f.target))o(!1)},g=(f)=>{if(f.key==="Escape"){if(o(!1),f.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(nt,i),document.addEventListener("keydown",g,!0);let _=p.current;if(_){let f=_.querySelector(".select-opt.active")||_.querySelector(".select-opt");if(f)f.focus()}return()=>{document.removeEventListener(nt,i),document.removeEventListener("keydown",g,!0)}},[a]),j`<div class="select-field" ref=${l} onKeyDown=${(d)=>{if(!a){if(d.key==="ArrowDown"||d.key==="ArrowUp")d.preventDefault(),o(!0);return}let i=p.current;if(!i)return;let g=Array.from(i.querySelectorAll(".select-opt"));if(!g.length)return;let _=g.indexOf(document.activeElement);if(d.key==="ArrowDown")d.preventDefault(),g[(_+1)%g.length].focus();else if(d.key==="ArrowUp")d.preventDefault(),g[(_-1+g.length)%g.length].focus();else if(d.key==="Home")d.preventDefault(),g[0].focus();else if(d.key==="End")d.preventDefault(),g[g.length-1].focus();else if(d.key==="Tab")o(!1)}}>
    <button
      ref=${v}
      type="button"
      class=${"select-btn"+(r?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(a)}
      aria-label=${s||u.label}
      onClick=${()=>o(!a)}
    >
      <span class="select-label">${u.label}</span>
      <span class="select-caret" aria-hidden="true"><${q} name="chevron" /></span>
    </button>
    ${a&&j`<ul class="select-menu" role="listbox" ref=${p}>
      ${t.map((d)=>j`<li key=${d.value}>
          <button
            type="button"
            class=${"select-opt"+(d.value===e?" active":"")}
            role="option"
            aria-selected=${String(d.value===e)}
            onClick=${()=>{if(n(d.value),o(!1),v.current)v.current.focus()}}
          >
            ${d.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var _n=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],ga=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];function it({value:e,onChange:t,ariaLabel:n}){let[r,s]=h(!1),[a,o]=h(new Date),[l,p]=h({left:8,top:8}),v=I(null),u=I(null),b=I(null),d=(x)=>{let[P,D,c]=x.split("-");return`${c}/${D}/${P}`},i=()=>{if(r){s(!1);return}if(e){let[H,O]=e.split("-").map(Number);o(new Date(H,O-1,1))}else o(new Date);let x=b.current.getBoundingClientRect(),P=268,D=Math.min(Math.max(8,x.left),window.innerWidth-P-8),c=320,k=x.bottom+6+c>window.innerHeight-8?Math.max(8,x.top-c-6):x.bottom+6;p({left:D,top:k}),s(!0)},g=(x)=>{if(s(!1),t)t(x)};F(()=>{if(!r)return;let x=(D)=>{let c=v.current,k=u.current;if(c&&c.contains(D.target))return;if(k&&k.contains(D.target))return;s(!1)},P=(D)=>{if(D.key==="Escape")s(!1),D.stopPropagation()};return document.addEventListener(nt,x),document.addEventListener("keydown",P,!0),()=>{document.removeEventListener(nt,x),document.removeEventListener("keydown",P,!0)}},[r]);let _=a.getFullYear(),f=a.getMonth(),S=new Date(_,f,1).getDay(),E=new Date(_,f+1,0).getDate(),R=Me(),w=[];for(let x=0;x<S;x++)w.push(j`<span key=${"e"+x}></span>`);for(let x=1;x<=E;x++){let P=`${_}-${String(f+1).padStart(2,"0")}-${String(x).padStart(2,"0")}`;w.push(j`<button
      key=${P}
      type="button"
      class=${"date-day"+(P===R?" today":"")+(P===e?" selected":"")}
      aria-label=${`${x} ${_n[f]} ${_}`}
      aria-current=${P===e?"date":null}
      onClick=${()=>g(P)}
    >
      ${String(x)}
    </button>`)}return j`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${b}
      aria-haspopup="dialog"
      aria-label=${n||"Pilih tanggal"}
      aria-expanded=${String(r)}
      onClick=${i}
    >
      <span class="date-label">${e?d(e):"Pilih tanggal"}</span>
      <${q} name="calendar" />
    </button>
    ${r&&en(j`<div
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
          ${ga.map((x)=>j`<span key=${x} class="date-dow">${x}</span>`)}
          ${w}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>g(Me())}>
            Hari ini
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function wn({title:e,body:t,okText:n,onClose:r}){return j`<${be} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var ha=z.bind(K);function Sn({mode:e,onAuth:t}){let[n,r]=h(""),[s,a]=h(""),[o,l]=h(!1),[p,v]=h(""),[u,b]=h(!1),d=I(null);F(()=>{if(r(""),a(""),l(!1),v(""),d.current)d.current.focus()},[e]);let i=async(_)=>{if(_.preventDefault(),v(""),e==="setup"){if(n.length<6){v("Kata sandi minimal 6 karakter.");return}if(n!==s){v("Kata sandi tidak sama.");return}}else if(!n){v("Kata sandi belum diisi.");return}b(!0);try{let f=await t(e,n);if(f)v(f||"Gagal masuk.")}finally{b(!1)}},g=e==="setup";return ha`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${i}>
      <div class="brand">
        <${q} name="brand" />
        <h1>Sawang</h1>
      </div>
      <h2 id="authTitle">${g?"Buat kata sandi":"Masuk"}</h2>
      <p id="authSub" class="auth-sub">
        ${g?"Kata sandi ini dipakai untuk membuka aplikasi.":"Masukkan kata sandi untuk membuka aplikasi."}
      </p>
      <label class="auth-field">
        Kata sandi
        <span class="pass-wrap">
          <input
            ref=${d}
            id="authPass"
            name="password"
            type=${o?"text":"password"}
            autocomplete=${g?"new-password":"current-password"}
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
            onClick=${()=>l(!o)}
          >
            <${ot} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!g}>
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
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${u}>
        ${g?"Simpan kata sandi":"Masuk"}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${p}</p>
    </form>
  </div>`}var va=z.bind(K);function xn({empty:e,auth:t,theme:n,routeType:r,onToggleTheme:s,onHome:a,onScan:o,onAdd:l,onRecordings:p,onPassword:v,onLogout:u}){let b=n==="dark",[d,i]=h(!1);F(()=>{if(document.body.classList.toggle("nav-open",d),!d)return;let S=(E)=>{if(E.key==="Escape")i(!1)};return document.addEventListener("keydown",S),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",S)}},[d]);let g=(S)=>()=>{i(!1),S()},_=r==="live"||r==="cam",f=r==="rec";return va`<${$e}>
    <header class="mobile-bar">
      <div class="brand">
        <${q} name="brand" />
        <h1>Sawang</h1>
      </div>
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label="Buka menu"
        title="Buka menu"
        aria-expanded=${String(d)}
        onClick=${()=>i(!0)}
      >
        <${q} name="menu" />
      </button>
    </header>
    <div class="nav-backdrop" hidden=${!d} onClick=${()=>i(!1)}></div>
    <aside class=${"sidebar"+(d?" open":"")} aria-label="Navigasi utama">
      <div class="side-head">
        <div class="brand">
          <${q} name="brand" />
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
          <${q} name="close" />
        </button>
      </div>
      <nav class="side-nav">
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(_?" active":"")}
          aria-current=${_?"page":"false"}
          onClick=${g(a)}
        >
          Live
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(f?" active":"")}
          aria-current=${f?"page":"false"}
          onClick=${g(p)}
        >
          Rekaman
        </button>
        <button id="scanBtn" type="button" class=${"btn side-link"+(e?" primary":"")} onClick=${g(o)}>
          Pindai jaringan
        </button>
        <button id="addBtn" type="button" class="btn side-link" onClick=${g(l)}>
          Tambah kamera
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
          onClick=${g(v)}
        >
          <${q} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label="Keluar"
          title="Keluar"
          hidden=${!t.protected}
          onClick=${g(u)}
        >
          <${q} name="logout" />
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
          <${q} name="sun" />
          <${q} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var ba=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,_a=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",Ve=new URLSearchParams(location.search).get("mode")||(ba||!_a?"hls":"mse");function En(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function ya(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return"Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.";if(/no route to host|connection refused|dial tcp/i.test(e))return"Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.";return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Cn(e,t,n){let r=!1,s=!1,a=null,o=null,l=()=>{},p=setTimeout(()=>{if(!s)d("Tidak ada video.")},Ve==="hls"?15000:12000),v=(i,g,_)=>{if(n)n(i,g,_)};v("","menghubungkan","Menghubungkan…");let u=()=>{if(s||r)return;s=!0,clearTimeout(p),v("live","langsung","")};e.onresize=()=>{if(e.videoWidth>0)u()},e.onloadedmetadata=()=>{if(e.videoWidth>0)u()};let b=()=>{if(r)return;r=!0,clearTimeout(p);try{if(o)o.close()}catch(i){}try{if(a)a.close()}catch(i){}l()},d=(i)=>{if(r)return;r=!0,clearTimeout(p),v("error","gagal",ya(i||"Gagal memuat video."));try{if(o)o.close()}catch(g){}try{if(a)a.close()}catch(g){}l()};if(Ve==="mse"){let i=t();o=new WebSocket(En(i)),o.binaryType="arraybuffer";let g="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,_=new g;e.src=URL.createObjectURL(_);let f=null,S=!1,E=0,R=[],w=()=>{if(!f||f.updating||!R.length||r)return;let D=R.shift();E-=D.byteLength;try{f.appendBuffer(D)}catch(c){if(c.name==="QuotaExceededError")if(R.unshift(D),E+=D.byteLength,e.buffered.length)try{f.remove(0,Math.max(0,e.currentTime-10))}catch(H){}else d("Video tersendat.");else d(c.message||"Gagal memutar video.")}},x=()=>{if(!f||f.updating||r)return;let D=e.buffered;if(!D.length)return;let c=e.currentTime-15;if(c>D.start(0)+5)try{f.remove(D.start(0),c)}catch(k){}},P=()=>{if(S||o.readyState!==1||_.readyState!=="open")return;S=!0;let D=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((c)=>g.isTypeSupported(`video/mp4; codecs="${c}"`));o.send(JSON.stringify({type:"mse",value:D.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},_.addEventListener("sourceopen",P,{once:!0}),o.onopen=P,o.onmessage=(D)=>{if(r)return;if(typeof D.data==="string"){let c;try{c=JSON.parse(D.data)}catch(k){return}if(c.type==="error")d(c.value||"Gagal memuat video.");else if(c.type==="mse")try{f=_.addSourceBuffer(c.value),f.mode="segments",f.addEventListener("updateend",()=>{if(r)return;let k=e.buffered;if(k.length){let H=k.end(k.length-1);if(Math.abs(e.currentTime-H)>1.5)e.currentTime=Math.max(0,H-0.2)}x(),w()}),e.play().catch(()=>{}),w()}catch(k){d(k.message||"Browser tidak mendukung pemutaran video ini.")}}else{let c=new Uint8Array(D.data);if(R.push(c),E+=c.byteLength,R.length>240||E>8388608)R.splice(0,Math.floor(R.length/2)),E=R.reduce((k,H)=>k+H.byteLength,0);w()}}}else if(Ve==="hls")e.onerror=()=>d("Video tidak dapat diputar."),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let i=t();o=new WebSocket(En(i)),o.binaryType="arraybuffer",a=new RTCPeerConnection({iceServers:[]});let g=typeof a.addTransceiver==="function";if(g){let _=new MediaStream,f=a.addTransceiver("video",{direction:"recvonly"});_.addTrack(f.receiver.track);let S=a.addTransceiver("audio",{direction:"recvonly"});_.addTrack(S.receiver.track),e.srcObject=_}else a.onaddstream=(_)=>{e.srcObject=_.stream};o.onopen=async()=>{try{a.onicecandidate=(f)=>{if(f.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:f.candidate.candidate}))};let _=g?await a.createOffer():await a.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await a.setLocalDescription(_),o.send(JSON.stringify({type:"webrtc/offer",value:a.localDescription.sdp}))}catch(_){d("Gagal menghubungkan.")}},o.onmessage=async(_)=>{try{let f=JSON.parse(_.data);if(f.type==="webrtc/candidate")await a.addIceCandidate({candidate:f.value,sdpMid:"0"});else if(f.type==="webrtc/answer")await a.setRemoteDescription({type:"answer",sdp:f.value});else if(f.type==="error")d(f.value||"Gagal memuat video.")}catch(f){}}}if(o)o.onclose=()=>d("Koneksi terputus."),o.onerror=()=>d("Gagal menghubungkan.");return b}var ka=z.bind(K);function lt({videoRef:e,streamKey:t,getName:n,paused:r,onState:s,retry:a,style:o,ariaLabel:l,muted:p}){let v=I(n);v.current=n;let u=I(s);u.current=s;let b=I(p!==!1);return b.current=p!==!1,F(()=>{let d=e.current;if(d)d.muted=p!==!1},[p]),F(()=>{let d=e.current;if(!d||r)return;d.muted=b.current;let i=Cn(d,()=>v.current(),(g,_,f)=>{if(u.current)u.current(g,_,f)});return()=>{i()}},[t,r,a]),ka`<video ref=${e} autoplay playsinline style=${o} aria-label=${l}></video>`}var Pt=null;function Lt(e){Pt=e}async function Rt(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function Tn(e,t){let n=await Rt(e,t);if(n.status===401&&e.indexOf("/api/auth/")!==0){if(Pt)Pt()}return n}async function ae(e,t){let n=await Tn(e,t),r={};try{r=await n.json()}catch(s){}if(!n.ok){let s=Error(r.error||`HTTP ${n.status}`);throw s.status=n.status,s}return r}var Dt=()=>Rt("/api/auth/status").then((e)=>e.json()),Mn=(e)=>ae("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Pn=(e)=>ae("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Ln=()=>Rt("/api/auth/logout",{method:"POST"}).catch(()=>{}),Rn=(e,t)=>ae("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t})}),Dn=()=>ae("/api/streams"),Bn=()=>ae("/api/meta"),In=()=>ae("/api/scan"),An=(e)=>ae("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Bt=(e)=>Tn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),Hn=(e)=>ae("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),On=(e,t)=>ae("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t})}),jn=(e)=>ae("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"}),It=()=>ae("/api/recordings/settings"),At=(e)=>ae("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Fn=()=>ae("/api/recordings/status");function ct(e){if("EventSource"in window){let n=new EventSource("/api/recordings/events");return n.addEventListener("refresh",e),()=>n.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var ut=(e,t)=>{let n=new URLSearchParams({camera:e||"",date:t||""});return ae("/api/recordings?"+n.toString())},dt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),Nn=(e,t,n,r=4)=>ae("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:n,speed:r})}),zn=(e)=>ae("/api/fs/dirs?path="+encodeURIComponent(e||"")),Kn=(e,t)=>ae("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function pt(e,t,n){let r=await It(),s=new Set(e.concat([t])),a=new Set(r.cameras===null?s:r.cameras);if(n)a.add(t);else a.delete(t);let o=Array.from(s).every((l)=>a.has(l))?null:Array.from(a);return At(Object.assign({},r,{cameras:o}))}var mt=z.bind(K),xe="PointerEvent"in window;function ft({camera:e,hasPtz:t,hasDiag:n,recording:r,paused:s,onOpen:a,onEdit:o,onDelete:l}){let{toast:p,askConfirm:v}=fe(pe),u=I(null),b=I(null),d=I(null),i=I(e.name);i.current=e.name;let[g,_]=h({state:"",label:"menghubungkan",msg:""}),[f,S]=h(0),[E,R]=h(!1),[w,x]=h({s:1,x:0,y:0}),[P,D]=h(!1),[c,k]=h(!1),[H,O]=h(null),[Z,U]=h(!1),J=I(null),Y=I(null),ce=I(0),ee=I(0),te=(m,C,L)=>{let T=b.current;if(!T)return{s:m,x:C,y:L};let N=(m-1)*T.clientWidth/2,y=(m-1)*T.clientHeight/2;return{s:m,x:Math.max(-N,Math.min(N,C)),y:Math.max(-y,Math.min(y,L))}},he=(m)=>{let C=Math.max(1,Math.min(5,Math.round(m*100)/100));if(C===1)x({s:1,x:0,y:0});else x(te(C,w.x,w.y))},W=(m,C,L,T)=>{if(w.s===1||m&&m.closest&&m.closest(".overlay, button"))return!1;return J.current={id:C,x:L,y:T,vx:w.x,vy:w.y,s:w.s},D(!0),!0},oe=(m,C,L)=>{let T=J.current;if(!T||m!==T.id)return;let N=T.vx+(C-T.x),y=T.vy+(L-T.y);x(te(T.s,N,y))},V=(m)=>{let C=J.current;if(!C||m!==C.id)return;J.current=null,D(!1)},X=(m)=>{if(!W(m.target,m.pointerId,m.clientX,m.clientY))return;m.currentTarget.setPointerCapture(m.pointerId)},Q=(m)=>oe(m.pointerId,m.clientX,m.clientY),me=(m)=>V(m.pointerId),se=(m)=>{let C=m.touches[0];if(C&&W(m.target,C.identifier,C.clientX,C.clientY))m.preventDefault()},_e=(m)=>{let C=J.current;if(!C)return;for(let L=0;L<m.touches.length;L++){let T=m.touches[L];if(T.identifier===C.id){m.preventDefault(),oe(T.identifier,T.clientX,T.clientY);return}}},ue=(m)=>{for(let C=0;C<m.changedTouches.length;C++)V(m.changedTouches[C].identifier)},ye=(m)=>{if(m.button!==0)return;if(!W(m.target,-1,m.clientX,m.clientY))return;m.preventDefault();let C=(T)=>oe(-1,T.clientX,T.clientY),L=()=>{window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",L),V(-1)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",L)},ve=async(m,C)=>{try{let L=await Nn(i.current,m,C,4);if(L&&L.ok===!1)p(`Gagal menggerakkan kamera: ${L.error||"tidak ada keterangan"}`)}catch(L){let T=L&&L.status?L.message||"tidak ada keterangan":"server tidak bisa dihubungi";p(`Gagal menggerakkan kamera: ${T}`)}},ie=()=>{let m=Y.current;if(!m)return;let C=Math.max(0,500-(performance.now()-ce.current));if(Y.current=null,O(null),window.clearTimeout(ee.current),C>0)ee.current=window.setTimeout(()=>ve(m,"stop"),C);else ve(m,"stop")},Ee=(m)=>{if(window.clearTimeout(ee.current),Y.current===m)return;if(Y.current){let C=Y.current;Y.current=null,O(null),ve(C,"stop")}Y.current=m,ce.current=performance.now(),O(m),ve(m,"start")};F(()=>{let m=()=>ie();window.addEventListener("blur",m);let C=()=>U(Ue()===u.current);return document.addEventListener("fullscreenchange",C),document.addEventListener("webkitfullscreenchange",C),()=>{if(window.removeEventListener("blur",m),document.removeEventListener("fullscreenchange",C),document.removeEventListener("webkitfullscreenchange",C),window.clearTimeout(ee.current),Y.current){let L=Y.current;Y.current=null,ve(L,"stop")}}},[]);let Ie=()=>{if(c)ie();k(!c)},Ae=()=>{let m=d.current;if(!m||!m.videoWidth)return;let C=document.createElement("canvas");C.width=m.videoWidth,C.height=m.videoHeight;let L=C.getContext("2d");if(!L)return;L.drawImage(m,0,0),C.toBlob((T)=>{if(!T)return;let N=document.createElement("a"),y=URL.createObjectURL(T),B="download"in HTMLAnchorElement.prototype;if(N.href=y,N.download=`${i.current}-${Date.now()}.jpg`,!B)N.target="_blank";N.click(),setTimeout(()=>URL.revokeObjectURL(y),B?1000:1e4)},"image/jpeg",0.9)},He=()=>{let m=u.current;if(!m)return;if(Ue()===m)rt();else at(m)},we=async()=>{let m=i.current;if(await v({title:`Hapus kamera ${m}?`,body:"Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus."}))await l(m)},M=(m,C,L)=>mt`<button
    type="button"
    key=${m}
    data-dir=${m}
    class=${H===m?"active":""}
    aria-label=${C}
    onPointerDown=${(T)=>{T.preventDefault(),T.currentTarget.setPointerCapture(T.pointerId),Ee(m)}}
    onPointerUp=${ie}
    onPointerCancel=${ie}
    onLostPointerCapture=${ie}
    onTouchStart=${xe?null:(T)=>{T.preventDefault(),Ee(m)}}
    onTouchEnd=${xe?null:ie}
    onTouchCancel=${xe?null:ie}
    onMouseDown=${xe?null:(T)=>{if(T.button!==0)return;if(T.preventDefault(),Y.current===m)return;Ee(m);let N=()=>{window.removeEventListener("mouseup",N),ie()};window.addEventListener("mouseup",N)}}
    onKeyDown=${(T)=>{if((T.key==="Enter"||T.key===" ")&&!T.repeat)T.preventDefault(),Ee(m)}}
    onKeyUp=${(T)=>{if(T.key==="Enter"||T.key===" ")ie()}}
    onBlur=${ie}
  >
    <${q} name=${L} />
  </button>`,A="cam"+(Ve==="mse"?" mse":"")+(w.s>1?" zoomed":"")+(P?" dragging":"");return mt`<article class=${A} data-name=${e.name} ref=${u}>
    <div
      class="stage"
      ref=${b}
      onPointerDown=${X}
      onPointerMove=${Q}
      onPointerUp=${me}
      onPointerCancel=${me}
      onTouchStart=${xe?null:se}
      onTouchMove=${xe?null:_e}
      onTouchEnd=${xe?null:ue}
      onTouchCancel=${xe?null:ue}
      onMouseDown=${xe?null:ye}
    >
      <${lt}
        videoRef=${d}
        streamKey=${e.id}
        muted=${!E}
        getName=${()=>i.current}
        paused=${s}
        retry=${f}
        style=${`transform:translate(${w.x}px, ${w.y}px) scale(${w.s})`}
        ariaLabel=${`Video langsung ${e.name}`}
        onState=${(m,C,L)=>_({state:m,label:C,msg:L||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title="Buka detail kamera" onClick=${()=>a(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+g.state}>${g.label}</span>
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
            <${q} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label="Ambil gambar JPG" title="Simpan gambar JPG" onClick=${Ae}>
            <${q} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${Z?"Keluar layar penuh":"Layar penuh"}
            title="Layar penuh"
            onClick=${He}
          >
            <${q} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(g.msg?" show":"")}>
        <span class="msg-text">${g.msg}</span>
        <button type="button" class="retry" hidden=${g.state!=="error"} onClick=${()=>S(f+1)}>
          Coba lagi
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label="Zoom digital">
        <button type="button" class="zout" aria-label="Perkecil" title="Perkecil" onClick=${()=>he(w.s-0.25)}>
          <${q} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title="Reset zoom ke 1.0x"
          onClick=${()=>he(1)}
        >
          ${w.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label="Perbesar" title="Perbesar" onClick=${()=>he(w.s+0.25)}>
          <${q} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>a(e.name)}>Detail</button>
        ${t&&mt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(c)} onClick=${Ie}>
          PTZ
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>Ubah</button>
        <button type="button" class="btn del" aria-label="Hapus kamera" onClick=${we}>Hapus</button>
      </div>
      ${t&&mt`<div class="ptz" role="group" aria-label="Kontrol PTZ" hidden=${!c}>
        ${n&&M("up-left","Kiri atas","upLeft")}
        ${M("up","Atas","up")}
        ${n&&M("up-right","Kanan atas","upRight")}
        ${M("left","Kiri","left")}
        ${M("right","Kanan","right")}
        ${n&&M("down-left","Kiri bawah","downLeft")}
        ${M("down","Bawah","down")}
        ${n&&M("down-right","Kanan bawah","downRight")}
      </div>`}
    </div>
  </article>`}var Ht=z.bind(K),Un=[{value:"",label:"Otomatis"},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Vn(e){if(!e)return"Nama kamera belum diisi.";if(!/^[a-z0-9_-]{1,32}$/.test(e))return"Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.";return""}function Gn({mode:e,editName:t,prefill:n,streams:r,onClose:s,onSaved:a,onRenamed:o}){let{toast:l}=fe(pe),p=e==="edit"?t||"":"",[v,u]=h({name:p,ip:e==="add"&&n&&n.ip?n.ip:"",user:"",pass:"",url:"",serial:"",record:!0}),[b,d]=h(""),[i,g]=h({}),[_,f]=h(!1),[S,E]=h(null),[R,w]=h(0),[x,P]=h(!1),[D,c]=h(""),[k,H]=h("preview-state"),[O,Z]=h({state:"",label:"",msg:""}),[U,J]=h(!1),[Y,ce]=h(!1),[ee,te]=h({text:"",ok:!0}),he=I(e==="add"&&n&&n.xaddr?n.xaddr:""),W=I(null);W.current=S;let oe=I(null),V=I(null),X=I({});X.current.name=oe.current;let Q=(M,A)=>(m)=>{if(X.current[M]=m,A)A.current=m};F(()=>{if(oe.current){if(oe.current.focus(),p)oe.current.select()}return()=>{if(W.current&&W.current.name)Bt(W.current.name)}},[]);let me=(M)=>{g((A)=>{if(!(M in A))return A;let m=Object.assign({},A);return delete m[M],m})},se=(M)=>{if(M&&W.current&&W.current.name)Bt(W.current.name);E(null),P(!1),c(""),H("preview-state"),Z({state:"",label:"",msg:""})},_e=(M,A)=>{if(u((m)=>{let C=Object.assign({},m);return C[M]=A,C}),me(M),W.current)se(!0)},ue=(M)=>{if(d(M),me("vendor"),M!=="ezviz")u((A)=>Object.assign({},A,{serial:""}));if(W.current)se(!0)},ye=(M)=>{let A={},m=v.name.trim();if(M){let B=Vn(m);if(B)A.name=B}let C=v.ip.trim(),L=v.url.trim(),T=v.serial.trim();if(T&&!/^[A-Za-z0-9_-]{4,64}$/.test(T))A.serial="Nomor seri tidak valid.";if(T&&!b)A.vendor="Pilih merek kamera kalau ingin mengisi nomor seri.";let N="",y="";if(L.indexOf("rtsp://")===0||L.indexOf("rtsps://")===0)N=L;else if(L.indexOf("/")===0)y=L;else if(L)A.url="Alamat video harus diawali rtsp:// atau /.";if(!C&&!N&&!he.current&&!A.url)A.ip="Isi IP kamera atau alamat video kamera.";if(Object.keys(A).length)return{errors:A};return{errors:A,body:{name:m,ip:C,user:v.user,pass:v.pass,url:N,path:y,xaddr:he.current,vendor:b,serial:T}}},ve=(M)=>{g(M);let A=Object.keys(M)[0];if(A){let m=X.current[A];if(m&&m.focus)m.focus()}},ie=async()=>{te({text:"",ok:!0}),g({});let M=ye(!1);if(Object.keys(M.errors).length){ve(M.errors);return}let A=v.name.trim()||"preview",m=Object.assign({},M.body,{name:A});se(!0),J(!0),P(!0),c("Menguji koneksi…"),H("preview-state");try{let C=await An(m),L={name:C.preview,brand:C.brand||"",model:C.model||""};W.current=L,E(L),w((N)=>N+1);let T=[L.brand,L.model].filter(Boolean).join(" ");c(T?`Terhubung: ${T}`:"Terhubung. Menunggu video…")}catch(C){H("preview-state error"),c(C.message||"Gagal menghubungkan.")}finally{J(!1)}},Ee=(M,A,m)=>{if(Z({state:M,label:A,msg:m||""}),M==="live"){let C=W.current,L=C?[C.brand,C.model].filter(Boolean).join(" "):"";H("preview-state ok"),c(L?`Terhubung: ${L}`:"Langsung")}else if(M==="error")H("preview-state error"),c(m||"Gagal menghubungkan.")},Ie=async(M)=>{M.preventDefault(),te({text:"",ok:!0});let A=v.name.trim();if(p){let T=Vn(A);if(T){ve({name:T});return}if(A===p){s();return}ce(!0);try{await On(p,A);let N=p;s(),l(`Kamera ${N} diubah menjadi ${A}`),o(N,A)}catch(N){te({text:N.message||"Gagal menyimpan.",ok:!1})}finally{ce(!1)}return}g({});let m=ye(!0);if(Object.keys(m.errors).length){ve(m.errors);return}ce(!0);let C=W.current?Object.assign({},m.body,{preview:W.current.name}):m.body,L=v.record;try{let T=await Hn(C),N=[T.brand,T.model].filter(Boolean).join(" "),y="";try{await pt(Object.keys(r),A,L)}catch(B){y=B.message||"tidak ada keterangan"}if(se(!0),s(),a(A),l(N?`Kamera ${A} ditambahkan (${N})`:`Kamera ${A} ditambahkan`),y)l(`Kamera ditambahkan, tapi pengaturan rekaman gagal: ${y}`)}catch(T){if(k.indexOf("error")>=0)c(""),H("preview-state"),P(!1),E(null);te({text:T.message||"Gagal menyimpan.",ok:!1})}finally{ce(!1)}},Ae=b==="ezviz",He=b&&b!=="ezviz"?`${(Un.find((M)=>M.value===b)||{label:b}).label}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.`:"",we=(M)=>Ht`<span class="field-error" data-error-for=${M} hidden=${!i[M]}>${i[M]||""}</span>`;return Ht`<${be} onClose=${()=>{se(!0),s()}} labelledBy="addTitle">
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
            onInput=${(M)=>_e("name",M.currentTarget.value)}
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
            onInput=${(M)=>_e("serial",M.currentTarget.value)}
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
            onInput=${(M)=>_e("ip",M.currentTarget.value)}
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
            onInput=${(M)=>_e("user",M.currentTarget.value)}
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
              onInput=${(M)=>_e("pass",M.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${_?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              aria-pressed=${String(_)}
              title=${_?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
              onClick=${()=>{f(!_),window.setTimeout(()=>{if(X.current.pass)X.current.pass.focus()},0)}}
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
            onInput=${(M)=>_e("url",M.currentTarget.value)}
          />
          ${we("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>Rekam kamera ini</span>
          <input
            type="checkbox"
            name="record"
            checked=${v.record}
            onChange=${(M)=>u((A)=>Object.assign({},A,{record:M.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.</p>
      <div id="addPreview" class="preview" hidden=${!x}>
        <div id="previewMount">
          ${S&&Ht`<div class="preview-cam">
            <${lt}
              videoRef=${V}
              streamKey=${R}
              getName=${()=>W.current?W.current.name:""}
              retry=${R}
              ariaLabel="Pratinjau kamera"
              onState=${Ee}
            />
            <span class=${"state "+O.state} hidden=${!O.label}>${O.label}</span>
            <div class=${"msg"+(O.msg?" show":"")}>
              <span class="msg-text">${O.msg}</span>
              <button type="button" class="retry" hidden=${O.state!=="error"} onClick=${ie}>
                Coba lagi
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${k} role="status" aria-live="polite">${D}</p>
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
        <button id="addTest" type="button" class="btn" disabled=${U} onClick=${ie}>
          ${U?"Menguji…":"Uji koneksi"}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${Y}>
          ${Y?"Menyimpan…":"Simpan"}
        </button>
      </div>
    </form>
  <//>`}var je=z.bind(K);function gt({segments:e,loading:t,error:n,activeId:r,showCamera:s,onPick:a}){if(t)return je`<p class="rec-empty">Memuat rekaman…</p>`;if(n)return je`<p class="rec-empty">Gagal memuat rekaman: ${n}</p>`;if(!e.length)return je`<p class="rec-empty">Tidak ada rekaman untuk pilihan ini.</p>`;return je`<ul class="rec-list">
    ${e.map((o)=>je`<li key=${o.id} class=${r===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(r===o.id?" active":"")}
          onClick=${()=>a(o)}
        >
          ${s&&je`<span class="rec-cam">${o.camera}</span>`}
          <span>${Se(o.startedAt)}–${Se(o.endedAt)} · ${yn(o.bytes)}</span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>Unduh</a>
      </li>`)}
  </ul>`}var Ot=z.bind(K),ht="PointerEvent"in window;function qn(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,"0")}`}function vt({src:e,label:t,variant:n,onBackLive:r,onClose:s,toast:a}){let o=I(null),l=I(null),p=I(null),v=I(!1),[u,b]=h(!1),[d,i]=h(!1),[g,_]=h({text:"0:00 / 0:00",seek:0}),f=I(a);f.current=a,F(()=>{let c=l.current;if(!c||!e)return;c.muted=!1,i(!1),c.src=e,v.current=!1,_({text:"0:00 / 0:00",seek:0}),c.play().catch(()=>{});let k=()=>b(!c.paused),H=()=>i(c.muted),O=()=>{let U=`${qn(c.currentTime)} / ${qn(c.duration)}`;if(!v.current&&Number.isFinite(c.duration)&&c.duration>0){let J=Math.round(c.currentTime/c.duration*1000);_({text:U,seek:J})}else _((J)=>({text:U,seek:J.seek}))},Z=()=>{let U=c.error&&c.error.code;if(U&&f.current)f.current(`Rekaman tidak dapat diputar di browser ini (kode ${U}).`)};return c.addEventListener("play",k),c.addEventListener("pause",k),c.addEventListener("timeupdate",O),c.addEventListener("loadedmetadata",O),c.addEventListener("durationchange",O),c.addEventListener("volumechange",H),c.addEventListener("error",Z),k(),H(),O(),()=>{c.removeEventListener("play",k),c.removeEventListener("pause",k),c.removeEventListener("timeupdate",O),c.removeEventListener("loadedmetadata",O),c.removeEventListener("durationchange",O),c.removeEventListener("volumechange",H),c.removeEventListener("error",Z),c.pause(),c.removeAttribute("src"),c.load()}},[e]);let S=()=>{let c=l.current;if(!c)return;if(c.paused)c.play().catch(()=>{});else c.pause()},E=()=>{let c=l.current;if(!c)return;c.muted=!c.muted,i(c.muted)},R=()=>{if(Ue()){rt();return}let c=o.current&&o.current.closest(".cam-playback")||o.current;if(c)at(c)},w=()=>{v.current=!0},x=(c)=>{let k=l.current,H=Number(c.currentTarget.value);if(_((O)=>({text:O.text,seek:H})),k&&Number.isFinite(k.duration)&&k.duration>0)k.currentTime=H/1000*k.duration},P=()=>{v.current=!1},D=Ot`<input
    ref=${p}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(g.seek)}
    aria-label="Posisi video"
    onPointerDown=${w}
    onInput=${x}
    onPointerUp=${P}
    onPointerCancel=${P}
    onTouchStart=${ht?null:w}
    onTouchEnd=${ht?null:P}
    onTouchCancel=${ht?null:P}
    onMouseDown=${ht?null:()=>{w();let c=()=>{window.removeEventListener("mouseup",c),P()};window.addEventListener("mouseup",c)}}
    onBlur=${P}
  />`;if(n==="cam")return Ot`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${d?"Nyalakan suara":"Bisukan"}
              onClick=${E}
            >
              <${q} name=${d?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label="Layar penuh" onClick=${R}>
              <${q} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${u?"Jeda":"Putar"} onClick=${S}>
          <${q} name=${u?"pause":"play"} />
        </button>
        <span class="ptime">${g.text}</span>
        ${D}
        <button type="button" class="btn pb-live" onClick=${r}>
          Kembali ke kamera
        </button>
      </div>
    </div>`;return Ot`<div class="player" ref=${o}>
    <video ref=${l} playsinline aria-label=${t||"Rekaman"}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${u?"Jeda":"Putar"} onClick=${S}>
        <${q} name=${u?"pause":"play"} />
      </button>
      <span class="ptime">${g.text}</span>
      ${D}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${d?"Nyalakan suara":"Bisukan"}
        onClick=${E}
      >
        <${q} name=${d?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label="Layar penuh" onClick=${R}>
        <${q} name="full" />
      </button>
    </div>
  </div>`}var jt=z.bind(K);function Wn({camera:e,hasPtz:t,hasDiag:n,paused:r,streams:s,recStatus:a,refreshStatus:o,recVersion:l,onBack:p,onEdit:v,onDelete:u}){let{toast:b}=fe(pe),[d,i]=h(Me()),[g,_]=h([]),[f,S]=h(!0),[E,R]=h(""),[w,x]=h(null),[P,D]=h(null),c=I(null),k=a&&a.cameras?a.cameras[e.name]:void 0,H=!!k&&k.state==="recording",O=!a||!a.settings?!0:a.settings.cameras===null||a.settings.cameras.indexOf(e.name)>=0,[Z,U]=h(O);F(()=>{U(O)},[O,e.name]);let J=!!(a&&a.cameras),Y=!1,ce="",ee="rec-note";if(J)if(k&&k.state==="recording")Y=!1;else if(k&&k.state==="connecting")Y=!0,ce="Menghubungkan perekam…";else if(k&&k.state==="error")Y=!0,ce=`Rekaman gagal: ${k.error||"tidak ada keterangan"}`,ee="rec-note error";else Y=!0,ce="Rekaman mati untuk kamera ini. Aktifkan di Pengaturan rekaman.";F(()=>{let V=!0,X=async(me=!1)=>{if(!me)S(!0),R("");try{let se=await ut(e.name,d||Me());if(!V)return;_(se.segments||[])}catch(se){if(!V||me)return;_([]),R(se.message||"tidak ada keterangan")}finally{if(V&&!me)S(!1)}};X();let Q=ct(()=>{X(!0)});return()=>{V=!1,Q()}},[e.name,d,l]),F(()=>{if(k&&k.state==="connecting"){let V=setTimeout(()=>o(),1000);return()=>clearTimeout(V)}},[a,e.name]),F(()=>{if(P&&c.current){let V=c.current.getBoundingClientRect(),X=window.innerHeight||document.documentElement.clientHeight,Q=0;if(V.top<0)Q=V.top;else if(V.bottom>X)Q=Math.min(V.bottom-X,V.top);if(Q)window.scrollBy(0,Q)}},[P]);let te=(V)=>{D(null),x(null),i(V)},he=(V)=>{x(V.id),D(V)},W=()=>{D(null),x(null),o()},oe=async(V)=>{let X=V.currentTarget.checked;U(X);try{await pt(s,e.name,X),b(X?`Rekaman ${e.name} diaktifkan`:`Rekaman ${e.name} dimatikan`),o(),setTimeout(()=>o(),1500)}catch(Q){U(!X),b(`Gagal mengubah pengaturan rekaman: ${Q.message||"tidak ada keterangan"}`)}};return jt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${p}>← Semua kamera</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">Detail kamera</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!H}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!P}>
          ${!P&&jt`<${ft}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${n}
            recording=${H}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${v}
            onDelete=${u}
          />`}
        </div>
        ${P&&jt`<div ref=${c}>
          <${vt}
            key=${P.id}
            src=${dt(P.id,!1)}
            variant="cam"
            label=${`Memutar ${Se(P.startedAt)}–${Se(P.endedAt)}`}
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
                checked=${Z}
                onChange=${oe}
              />
              <span>Rekam kamera ini</span>
            </label>
            <${it} value=${d} ariaLabel="Pilih tanggal" onChange=${te} />
          </div>
        </div>
        <p id="camRecNote" class=${ee} hidden=${!Y}>${ce}</p>
        <${gt}
          segments=${g}
          loading=${f}
          error=${E}
          activeId=${w}
          showCamera=${!1}
          onPick=${he}
        />
      </div>
    </div>
  </section>`}var Ft=z.bind(K);function Jn({streams:e,recVersion:t,onBack:n,onOpenSettings:r}){let{toast:s}=fe(pe),[a,o]=h(""),[l,p]=h(Me()),[v,u]=h([]),[b,d]=h(!0),[i,g]=h(""),[_,f]=h(null),[S,E]=h(null),R=[{value:"",label:"Semua kamera"}].concat(e.map((x)=>({value:x,label:x})));return F(()=>{E(null),f(null);let x=!0,P=async(c=!1)=>{if(!c)d(!0),g("");try{let k=await ut(a,l||Me());if(!x)return;u(k.segments||[])}catch(k){if(!x||c)return;u([]),g(k.message||"tidak ada keterangan")}finally{if(x&&!c)d(!1)}};P();let D=ct(()=>{P(!0)});return()=>{x=!1,D()}},[a,l,t]),Ft`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${it} value=${l} ariaLabel="Pilih tanggal" onChange=${p} />
          </div>
        </div>
        <${gt}
          segments=${v}
          loading=${b}
          error=${i}
          activeId=${_}
          showCamera=${!a}
          onPick=${(x)=>{f(x.id),E(x)}}
        />
      </div>
      <div class=${"rec-right"+(S?" has-player":"")}>
        ${S?Ft`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  Memutar ${Se(S.startedAt)}–${Se(S.endedAt)}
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
                key=${S.id}
                src=${dt(S.id,!1)}
                variant="page"
                toast=${s}
              />`:Ft`<div id="recPreviewEmpty" class="rec-preview-empty">Pilih rekaman untuk memutar.</div>`}
      </div>
    </div>
  </section>`}var bt=z.bind(K);function Zn({onClose:e,onAdd:t}){let[n,r]=h("Memindai jaringan…"),[s,a]=h(!1),[o,l]=h([]),[p,v]=h(!0),u=async()=>{v(!0),a(!1),r("Memindai jaringan…"),l([]);try{let b=await In(),d=b.devices||[];if(l(d),d.length)r(`${d.length} perangkat ditemukan di ${b.subnet||"jaringan lokal"}.`);else r(`Tidak ada kamera ditemukan di ${b.subnet||"jaringan ini"}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.`)}catch(b){a(!0),r(`Gagal memindai: ${b.message||"tidak ada keterangan"}`)}finally{v(!1)}};return F(()=>{u()},[]),bt`<${be} onClose=${e} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">Pindai jaringan</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${e}>×</button>
    </div>
    <p class=${"scan-status"+(s?" error":"")} role="status" aria-live="polite">${n}</p>
    <ul class="device-list">
      ${o.map((b)=>{let d=[b.onvif||b.ports&&b.ports.indexOf(8899)>=0?"ONVIF":"RTSP",b.ports&&b.ports.length?`port ${b.ports.join(", ")}`:""].filter(Boolean).join(", ");return bt`<li class="device" key=${b.ip}>
          <div class="device-info">
            <span class="device-ip">${b.ip}</span>
            <span class="device-meta">${d}</span>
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
      <button type="button" class="btn" disabled=${p} onClick=${u}>Pindai ulang</button>
      <button type="button" class="btn primary" onClick=${e}>Tutup</button>
    </div>
  <//>`}var Be=z.bind(K);function Yn({initialPath:e,onClose:t,onChoose:n}){let[r,s]=h(""),[a,o]=h(null),[l,p]=h([]),[v,u]=h([]),[b,d]=h(""),[i,g]=h(""),[_,f]=h(""),[S,E]=h(!1),[R,w]=h(!0),x=async(c)=>{f(""),E(!1),w(!0);try{let k=await zn(c||"");s(k.path),o(k.parent),d(k.path),u(k.shortcuts||[]),p(k.dirs||[]),g("")}catch(k){p([]),f(k.message||"Gagal membuka folder."),E(!0)}finally{w(!1)}};F(()=>{x(e||"")},[]);let P=async()=>{let c=i.trim();if(!c){f("Nama folder belum diisi."),E(!0);return}try{let k=await Kn(r,c);await x(k.path)}catch(k){f(k.message||"Gagal membuat folder."),E(!0)}},D=(c,k,H)=>Be`<li key=${c}>
      <button type="button" onClick=${k}>
        <span>${c}</span>
        ${H&&Be`<span class="ro">tidak bisa ditulis</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Be`<${be} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">Pilih folder</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(c)=>{c.preventDefault(),x(b.trim())}}
    >
      <input
        value=${b}
        placeholder="/Volumes/..."
        autocomplete="off"
        spellcheck=${!1}
        aria-label="Path folder"
        onInput=${(c)=>d(c.currentTarget.value)}
      />
      <button type="submit" class="btn">Buka</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((c)=>Be`<button key=${c.path} type="button" class="btn" onClick=${()=>x(c.path)}>${c.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${R?Be`<li class="dir-empty">Memuat daftar folder…</li>`:Be`
            ${a?D("..",()=>x(a)):null}
            ${l.map((c)=>D(c.name,()=>x(c.path),!c.writable))}
            ${!a&&!l.length?Be`<li class="dir-empty">Tidak ada subfolder.</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${i}
        placeholder="Nama folder baru"
        autocomplete="off"
        aria-label="Nama folder baru"
        onInput=${(c)=>g(c.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${P}>Buat folder</button>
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
  <//>`}var _t=z.bind(K);function Xn({streams:e,onClose:t,onSaved:n}){let{toast:r}=fe(pe),[s,a]=h(""),[o,l]=h("7"),[p,v]=h("30"),[u,b]=h("1"),[d,i]=h(new Set(e)),[g,_]=h(""),[f,S]=h(!1),[E,R]=h(!1),[w,x]=h(!1);F(()=>{let c=!0;return It().then((k)=>{if(!c)return;a(k.dir||""),l(String(k.maxDays||7)),v(String(k.maxGB||30)),b(String(k.segmentMinutes||1)),i(new Set(k.cameras===null?e:k.cameras||[]))}).catch((k)=>{if(!c)return;_(k.message||"Gagal memuat pengaturan."),S(!0)}),()=>{c=!1}},[]);let P=(c,k)=>{i((H)=>{let O=new Set(H);if(k)O.add(c);else O.delete(c);return O})},D=async()=>{_(""),S(!1);let c=e.every((k)=>d.has(k))?null:Array.from(d);R(!0);try{await At({dir:s.trim(),maxDays:Number(o),maxGB:Number(p),segmentMinutes:Number(u),cameras:c}),t(),r("Pengaturan rekaman disimpan"),n()}catch(k){_(k.message||"Gagal menyimpan pengaturan."),S(!0)}finally{R(!1)}};return _t`<${$e}>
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
          <button type="button" class="btn" onClick=${()=>x(!0)}>Ganti folder</button>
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
          onInput=${(c)=>l(c.currentTarget.value)}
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
          onInput=${(c)=>v(c.currentTarget.value)}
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
          value=${u}
          onInput=${(c)=>b(c.currentTarget.value)}
        />
      </label>
    </div>
    <div class="rec-cams-field">
      <span class="field-label">Kamera yang direkam</span>
      <div class="rec-cams">
        ${e.map((c)=>_t`<label key=${c}>
            <input
              type="checkbox"
              value=${c}
              checked=${d.has(c)}
              onChange=${(k)=>P(c,k.currentTarget.checked)}
            />
            ${c}
          </label>`)}
        ${!e.length&&_t`<span class="rec-empty">Belum ada kamera.</span>`}
      </div>
      <p class="hint rec-hint">
        Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.
      </p>
    </div>
    <p class=${"rec-msg set-msg"+(f?" error":"")} role="status" aria-live="polite">${g}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${t}>Batal</button>
      <button type="button" class="btn primary" disabled=${E} onClick=${D}>Simpan pengaturan</button>
    </div>
  <//>
  ${w&&_t`<${Yn}
    initialPath=${s}
    onClose=${()=>x(!1)}
    onChoose=${(c)=>a(c)}
  />`}
  <//>`}var $a=z.bind(K);function Qn({hasPassword:e,onClose:t,onSaved:n}){let{toast:r}=fe(pe),[s,a]=h(""),[o,l]=h(""),[p,v]=h(""),[u,b]=h(""),[d,i]=h(!0),[g,_]=h(!1);return $a`<${be} onClose=${t} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?"Ubah kata sandi":"Buat kata sandi"}</h2>
      <button type="button" class="iconbtn" aria-label="Tutup" onClick=${t}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${async(S)=>{if(S.preventDefault(),b(""),e&&!s){b("Kata sandi saat ini belum diisi."),i(!1);return}if(o.length<6){b("Kata sandi minimal 6 karakter."),i(!1);return}if(o!==p){b("Kata sandi baru tidak sama."),i(!1);return}_(!0);try{await Rn(s,o),t(),r("Kata sandi diperbarui"),n()}catch(E){b(E.message||"Gagal menyimpan."),i(!1)}finally{_(!1)}}}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e}>
          Kata sandi saat ini
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
            onInput=${(S)=>a(S.currentTarget.value)}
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
            onInput=${(S)=>l(S.currentTarget.value)}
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
            onInput=${(S)=>v(S.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">Dipakai saat membuka Sawang dari tunnel.</p>
      <p id="passMsg" class=${"result "+(d?"ok":"error")} role="status" hidden=${!u}>${u}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${t}>Batal</button>
        <button type="submit" class="btn primary" disabled=${g}>
          ${g?"Menyimpan…":"Simpan kata sandi"}
        </button>
      </div>
    </form>
  <//>`}var ge=z.bind(K);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function ea(){let e=location.hash.match(/^#\/cam\/([a-z0-9_-]{1,32})$/);if(e)return{type:"cam",name:e[1]};if(location.hash==="#/rekaman")return{type:"rec"};return{type:"live"}}function wa(){let[e,t]=h(null),[n,r]=h(!1),[s,a]=h("login"),[o,l]=h(!1),[p,v]=h([]),[u,b]=h({ptz:new Set,diag:new Set}),[d,i]=h({}),[g,_]=h(""),[f,S]=h(ea()),[E,R]=h(!1),[w,x]=h(null),[P,D]=h(null),[c,k]=h(""),[H,O]=h(!1),[Z,U]=h(0),[J,Y]=h(document.documentElement.dataset.theme==="dark"?"dark":"light"),ce=I(0),ee=I(new Map),te=I(f);te.current=f;let he=I(p);he.current=p;let W=I(w);W.current=w;let oe=I(0),V=I(null),X=I(!1),Q=Ke((y)=>{k(y),window.clearTimeout(oe.current),oe.current=window.setTimeout(()=>k(""),3000)},[]),me=Ke((y)=>new Promise((B)=>{V.current=B,D(y)}),[]),se=(y)=>{D(null);let B=V.current;if(V.current=null,B)B(y)},_e=(y)=>{let B=ee.current,re=[],ke=new Set;for(let le of Object.keys(y)){ke.add(le);let Ce=B.get(le);if(Ce===void 0)Ce=++ce.current,B.set(le,Ce);re.push({id:Ce,name:le})}for(let le of Array.from(B.keys()))if(!ke.has(le))B.delete(le);v(re)},ue=Ke(async()=>{try{let y=await Fn();i(y||{})}catch(y){}},[]),ye=Ke(async()=>{_("");try{let y=await Dn(),B=await Bn().catch(()=>null);_e(y||{}),b({ptz:new Set(Array.isArray(B&&B.ptz)?B.ptz:[]),diag:new Set(Array.isArray(B&&B.ptzDiag)?B.ptzDiag:[])}),R(!0),ue()}catch(y){_("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.")}},[ue]);F(()=>(Lt(()=>{r(!1),a("login")}),()=>Lt(null)),[]),F(()=>{let y=!0;return Dt().then((B)=>{if(!y)return;if(t(B),r(!!B.authed),a(B.setup?"setup":"login"),l(!0),B.authed)ye()}).catch(()=>{if(!y)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),a("login"),l(!0)}),()=>{y=!1}},[]),F(()=>{let y=()=>S(ea());return window.addEventListener("hashchange",y),()=>window.removeEventListener("hashchange",y)},[]),F(()=>{if(!E||f.type!=="cam")return;if(!p.some((y)=>y.name===f.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[f,p,E]),F(()=>{if(!n)return;ue();let y=window.setInterval(ue,3000);return()=>window.clearInterval(y)},[n,ue]),F(()=>{let y=()=>{if(document.hidden){if(te.current.type!=="rec"&&he.current.length)O(!0),X.current=!0;return}if(X.current){if(X.current=!1,O(!1),W.current)return;ye()}};return document.addEventListener("visibilitychange",y),()=>document.removeEventListener("visibilitychange",y)},[ye]),F(()=>{document.documentElement.dataset.theme=J;let y=document.querySelector('meta[name="theme-color"]');if(y)y.setAttribute("content",J==="dark"?"#1A1F27":"#EFF1EE")},[J]),F(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(oe.current)},[]);let ve=async(y,B)=>{try{if(y==="setup")await Pn(B);else await Mn(B);let re=await Dt().catch(()=>null);if(re)t(re),a(re.setup?"setup":"login");return r(!0),await ye(),null}catch(re){return re.message||"Gagal masuk."}},ie=async()=>{await Ln(),location.reload()},Ee=()=>{let y=J==="dark"?"light":"dark";Y(y);try{localStorage.setItem("sawang-theme",y)}catch(B){}},Ie=(y)=>x({type:"add",prefill:y}),Ae=(y)=>x({type:"edit",name:y}),He=(y,B)=>{let re=ee.current.get(y);if(ee.current.delete(y),re!==void 0)ee.current.set(B,re);if(v((ke)=>ke.map((le)=>le.name===y?{id:le.id,name:B}:le)),b((ke)=>{let le=new Set(ke.ptz),Ce=new Set(ke.diag);if(le.delete(y))le.add(B);if(Ce.delete(y))Ce.add(B);return{ptz:le,diag:Ce}}),te.current.type==="cam"&&te.current.name===y)history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${B}`),S({type:"cam",name:B})},we=async()=>{if(te.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await ye(),ue()},M=async(y)=>{try{if(await jn(y),Q(`Kamera ${y} dihapus`),ee.current.delete(y),v((B)=>B.filter((re)=>re.name!==y)),b((B)=>{let re=new Set(B.ptz),ke=new Set(B.diag);return re.delete(y),ke.delete(y),{ptz:re,diag:ke}}),te.current.type==="cam"&&te.current.name===y)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});ue()}catch(B){Q(`Gagal menghapus kamera: ${B.message||"tidak ada keterangan"}`)}},A=tt(()=>({toast:Q,askConfirm:me}),[Q,me]),m=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;if(!n)return ge`<${Sn} mode=${s} onAuth=${ve} />`;let C=f.type==="cam"?p.find((y)=>y.name===f.name):void 0,L=p.map((y)=>y.name),T={};for(let y of L)T[y]=!0;let N=null;if(f.type==="rec")N=ge`<${Jn}
      streams=${L}
      recVersion=${Z}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>x({type:"settings"})}
    />`;else if(f.type==="cam"){if(C)N=ge`<${Wn}
        key=${C.id}
        camera=${C}
        hasPtz=${u.ptz.has(C.name)}
        hasDiag=${u.diag.has(C.name)}
        paused=${H}
        streams=${L}
        recStatus=${d}
        refreshStatus=${ue}
        recVersion=${Z}
        onBack=${()=>{location.hash=""}}
        onEdit=${Ae}
        onDelete=${M}
      />`}else N=ge`<${$e}>
      <main id="grid" class="grid" aria-label="Daftar kamera" hidden=${p.length===0}>
        ${p.map((y)=>ge`<${ft}
            key=${y.id}
            camera=${y}
            hasPtz=${u.ptz.has(y.name)}
            hasDiag=${u.diag.has(y.name)}
            recording=${!!(d.cameras&&d.cameras[y.name]&&d.cameras[y.name].state==="recording")}
            paused=${H}
            onOpen=${(B)=>{location.hash=`#/cam/${B}`}}
            onEdit=${Ae}
            onDelete=${M}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!E||p.length>0}>
        <h2>Belum ada kamera</h2>
        <p>Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${()=>x({type:"scan"})}>
            Pindai jaringan
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>Ie()}>
            Tambah kamera
          </button>
        </div>
      </section>
    <//>`;return ge`<${pe.Provider} value=${A}>
    <div class="app-shell">
      <${xn}
        empty=${E&&p.length===0}
        auth=${m}
        theme=${J}
        routeType=${f.type}
        onToggleTheme=${Ee}
        onHome=${()=>{location.hash=""}}
        onScan=${()=>x({type:"scan"})}
        onAdd=${()=>Ie()}
        onRecordings=${()=>{if(location.hash==="#/rekaman")S({type:"rec"});else location.hash="#/rekaman"}}
        onPassword=${()=>x({type:"password"})}
        onLogout=${ie}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!g}>${g}</div>
        ${N}
      </div>
    ${w&&w.type==="scan"&&ge`<${Zn}
      onClose=${()=>x(null)}
      onAdd=${(y)=>x({type:"add",prefill:y})}
    />`}
    ${w&&(w.type==="add"||w.type==="edit")&&ge`<${Gn}
      key=${w.type==="edit"?`edit:${w.name}`:"add"}
      mode=${w.type==="edit"?"edit":"add"}
      editName=${w.type==="edit"?w.name:void 0}
      prefill=${w.type==="add"?w.prefill:void 0}
      streams=${T}
      onClose=${()=>x(null)}
      onSaved=${we}
      onRenamed=${He}
    />`}
    ${w&&w.type==="settings"&&ge`<${Xn}
      streams=${L}
      onClose=${()=>x(null)}
      onSaved=${()=>{ue(),U((y)=>y+1)}}
    />`}
    ${w&&w.type==="password"&&ge`<${Qn}
      hasPassword=${!!m.hasPassword}
      onClose=${()=>x(null)}
      onSaved=${()=>t((y)=>y?Object.assign({},y,{hasPassword:!0}):y)}
    />`}
    ${P&&ge`<${wn}
      title=${P.title}
      body=${P.body}
      okText=${P.ok}
      onClose=${se}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!c}>${c}</div>
    </div>
  <//>`}function Sa(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}Sa();var ta=document.getElementById("root");if(ta)Xt(ge`<${wa} />`,ta);})();
