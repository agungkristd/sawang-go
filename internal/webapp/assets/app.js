(()=>{var re,Za,Qr,je,sa,Et,Ya,Pt,Xa,da,la,Qa,mt=Symbol.for("pv"),Mt={},Lt=[],ei=/^m(i|n|o|s|text|space)$/,en=Array.isArray,ca=Lt.slice,Ze=Object.assign;function Je(e){e&&e.parentNode&&e.remove()}function z(e,t,a){var r,o,i,s={},l=arguments.length;for(i in t)i=="key"?r=t[i]:i=="ref"&&typeof e!="function"?o=t[i]:s[i]=t[i];return l>2&&(s.children=l>3?ca.call(arguments,2):a),nt(e,s,r,o,null)}function nt(e,t,a,r,o){var i={type:e,props:t,key:a,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:mt,__v:o||++Za,__i:-1,__u:0};return!o&&re.vnode&&re.vnode(i),i}function De(e){return e.children}function xt(e,t){this.props=e,this.context=t,this.__g=0}function Ye(e,t){if(t!=null){for(var a;t<e.__k.length;t++)if((a=e.__k[t])&&a.__e)return a.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ye(e.__,e.__i+1)}function ua(e){(8&e.__g||(e.__g|=8,je.push(e),Et++))&&sa==re.debounceRendering||((sa=re.debounceRendering)||queueMicrotask)(tn)}function tn(){try{for(var e,t,a,r,o,i,s,l=1;je.length;)if(re.__k&&re.__k(),je.length>l&&je.sort(Ya),e=je.shift(),l=je.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,i=[],s=[],(a=Ze({constructor:mt},t)).__v=t.__v+1,re.vnode&&re.vnode(a),ma(o,a,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,i,r||Ye(t),32&t.__u,s),a.__v=t.__v,a.__.__k[a.__i]=a,on(i,a,s),t.__=t.__e=null,a.__e!=r))for(;(a=a.__)&&a.__c&&!a.props.__P;)a.__e=null,a.__k.some(function(d){return d&&(a.__e=d.__e)})}finally{(Et=je.length)&&(sa||queueMicrotask)(tn)}}function an(e,t,a,r,o,i,s,l,d,h,c){var w,m,u,p,b,y,_,k=r.__k||Lt;for(en(t)||(t=[t]),d=ti(a,t,k,d,y=t.length),w=0;w<y;w++)(u=a.__k[w])!=null&&(m=~u.__i&&k[u.__i]||Mt,u.__i=w,_=ma(e,u,m,o,i,s,l,d,h,c),p=u.__e,(m.ref!=u.ref||8&m.__u)&&(m.ref&&pa(m.ref,null,u,m),u.ref&&c.push(u.ref,u.__c||p,u)),b=b||p,!(4&u.__u)||u.__v&&d&&d==m.__e&&typeof u.type=="function"?typeof u.type=="function"&&_!==void 0?d=_:p&&(d=p.nextSibling):d=nn(u,d,e,!m.__v),m.__&&(m.__=m.__e=null),u.__u&=-21);return a.__e=b,d}function ti(e,t,a,r,o){var i,s,l,d,h,c,w,m,u,p=a.length,b=p,y=0,_=0,k=e.__k=Array(o);for(i=0;i<o;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=k[i]=nt(null,s):en(s)?s=k[i]=nt(De,{children:s}):s.constructor===mt&&s.__b?s=k[i]=nt(s.type,s.props,s.key,s.ref,s.__v):k[i]=s,d=i+y,s.__=e,s.__b=e.__b+1,l=null,~(h=s.__i=ai(s,a,d,b))&&(b--,(l=a[h])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,h==d-1?y--:h==d+1?y++:h!=d&&(h>d?y--:y++,_=1)):(~h||(o>p?y--:o<p&&y++),typeof s.type!="function"&&(s.__u|=4))):k[i]=null;if(_){for(c=[],w=[],i=0;i<o;i++)if((s=k[i])&&16&s.__u){for(y=0,m=c.length;y<m;)c[u=y+m>>1]<s.__i?y=u+1:m=u;c[y]=s.__i,w[i]=y+1}for(y=c.length;i--;)w[i]&&(w[i]==y?y--:k[i].__u|=4)}if(b)for(i=0;i<p;i++)!(l=a[i])||2&l.__u||(l.__e==r&&(r=Ye(l)),ga(l,l));return r}function nn(e,t,a,r){var o,i,s,l,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(i=0;i<o.length;i++)(s=o[i])&&(s.__=e,t=nn(s,t,a,!1));return t}for(t&&!t.parentNode&&(t=Ye(e))&&!t.parentNode&&(t=null),l=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(l!=d&&(!r&&a.moveBefore&&l.parentNode?a.moveBefore(l,t):a.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ai(e,t,a,r){var o,{key:i,type:s}=e,l=t[a],d=l&&!(2&l.__u);if(l===null&&i==null||d&&i==l.key&&s==l.type)return a;if(r>(d?1:0)){for(o=a-1;o>=0;o--)if((l=t[o])&&!(2&l.__u)&&i==l.key&&s==l.type)return o;for(o=a+1;o<t.length;o++)if((l=t[o])&&!(2&l.__u)&&i==l.key&&s==l.type)return o}return-1}function Ja(e,t,a){a==null&&(a=""),t[0]=="-"?e.setProperty(t,a):e[t]=a}function St(e,t,a,r,o){var i,s;if(t=="style")if(typeof a=="string")e.style.cssText=a;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)a&&t in a||Ja(e.style,t);if(a)for(t in a)r&&a[t]===r[t]||Ja(e.style,t,a[t])}else if(t[0]=="o"&&t[1]=="n")typeof a!="function"&&(a=null),(e.__e||(e.__e={}))[t]=a,a&&typeof r=="function"||(s=la[t]||(la[t]=ni(t)),(e.__a||(e.__a={}))[t]=da,i=t!=(t=t.replace(Xa,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),a?e.addEventListener(t,s,i):e.removeEventListener(t,s,i));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=a==null?"":a)}catch(l){}if(typeof a=="function")return;a==null||a===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&a==1?"":a)}}function ni(e){return function(t){var a=this.__e;if(a){if(a=a[e],t[Pt]==null)t[Pt]=da++;else if(t[Pt]<this.__a[e])return;return a(re.event?re.event(t):t)}}}function ma(e,t,a,r,o,i,s,l,d,h){var c,w,m,u,p,b,y,_,k,P,C,L,M,I,g,T,E,B,U=t.type;if(t.constructor!==mt)return null;128&a.__u&&(d=32&a.__u,c=a.__c.__z)&&(t.__u|=d,w=i=[],c.nodeType==8?l=Ct(c,i):i.push(c),l=i[0]||l),(c=re.__b)&&c(t);e:if(typeof U=="function"){m=s.length;try{if(_=t.props,k=(c=U.prototype)&&c.render,P=(c=U.contextType)&&r[c.__c],C=c?P?P.props.value:c.__:r,(u=a.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(k?t.__c=u=new U(_,C):(t.__c=u=new xt(_,C),u.constructor=U,u.render=ii),P&&P.sub(u),u.state||(u.state={}),u.__n=r,u.__g|=8,u.__h=[],u.__k=[]),k&&(u.__s||(u.__s=u.state),U.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=Ze({},u.__s)),Ze(u.__s,U.getDerivedStateFromProps(_,u.__s)))),p=u.props,b=u.state,u.__v=t,a.__c){if(_!==p&&k&&!U.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(_,C),t.__v==a.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(_,u.__s,C)===!1){t.__v!=a.__v&&(u.props=_,u.state=u.__s,u.__g&=-9),t.__e=a.__e,t.__k=a.__k,t.__k.some(function(W){W&&(W.__=t)}),Lt.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&s.push(u),l=Ye(a);break e}u.componentWillUpdate&&u.componentWillUpdate(_,u.__s,C),k&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(p,b,y)})}else k&&!U.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),k&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=C,u.props=_,u.__P=e,u.__g&=-5,L=re.__r,M=k?1:25;do u.__g&=-9,L&&L(t),c=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--M);k&&(Lt.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(r=Ze({},r,u.getChildContext())),k&&a.__c&&u.getSnapshotBeforeUpdate&&(y=u.getSnapshotBeforeUpdate(p,b)),I=c&&c.type===De&&c.key==null?c.props.children:c,_.__P&&(c=l,o=(e=_.__P).namespaceURI,d=i=null,a.props&&a.props.__P!=e&&(a.__k.some(function(W){W&&ga(W,W)}),a.__k=null),l=a.__k&&Ye(a,0)),l=an(e,I,t,a,r,o,i,s,l,d,h),_.__P&&(t.__e=null,l=c),t.__u&=-161,w&&w.some(Je),u.__h.length&&s.push(u),1&u.__g&&(u.__g&=-4)}catch(W){if(s.length=m,t.__v=null,d||i)if(W&&W.then){if(t.__u|=128|d,i){for(~(E=i.indexOf(l||void 0))||(E=i.length);(B=i[E-1])&&B.nodeType==8;)E--;for(;E<i.length;E++)if(B=i[E])if(i[E]=null,g){if(B==T)break}else{if(B.nodeType!=8)break;B.data.startsWith("$s")&&(T=Ct(g=B))}}if(!g){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;g=l}(c=Ct(g=t.__c.__z||(t.__c.__z=g)))?(t.__e=g,l=c):t.__e=l,l=l&&l.nextSibling}else i&&i.some(Je);else t.__e=a.__e;t.__k||(t.__k=a.__k||[]),t.__k.some(function(X){X&&(X.__=t)}),W&&W.then||rn(t),(c=a.__c)&&c.__v!=t&&((t.__c=c).__v=t),re.__e(W,t,a)}}else l=t.__e=ri(a.__e,t,a,r,o,i,s,d,h,e);return(c=re.diffed)&&c(t),l}function Ct(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var a=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))a++;else if(e.data.startsWith("/$s")&&!--a)return e}t&&t.push(e)}}function rn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(rn))}function on(e,t,a){for(var r=0;r<a.length;)pa(a[r++],a[r++],a[r++]);re.__c&&re.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(i){i.call(o)})}catch(i){re.__e(i,o.__v)}})}function ri(e,t,a,r,o,i,s,l,d,h){var c,w,m,u,p,b,y,_,k=a.props||Mt,{props:P,type:C}=t;if(C=="svg"?o="http://www.w3.org/2000/svg":C=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i){for(c=0;c<i.length;c++)if((p=i[c])&&(C?p.localName==C:p.nodeType==3)){e=p,i[c]=null;break}}if(!e){if(_=h.ownerDocument||document,!C)return _.createTextNode(P);e=_.createElementNS(o,C,P.is?P:h),l&&(re.__m&&re.__m(t,i),l=!1),i=null}if(C){if(h=C=="template"&&e.content||e,i=C=="textarea"&&P.defaultValue!=null?null:i&&ca.call(h.childNodes),!l&&i)for(k={},c=0;c<e.attributes.length;c++)k[(p=e.attributes[c]).name]=p.value;for(c in k)p=k[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in P)||c=="value"&&("defaultValue"in P)||c=="checked"&&("defaultChecked"in P)||St(e,c,null,p,o);for(c in P)p=P[c],c=="children"?u=p:c=="dangerouslySetInnerHTML"?w=p:c=="value"?b=p:c=="checked"?y=p:l&&typeof p!="function"||k[c]===p||St(e,c,p,k[c],o);w?(l||m&&(w.__html==m.__html||w.__html==e.innerHTML)||(e.innerHTML=w.__html),t.__k=[]):(m&&(e.textContent=""),(C=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&ei.test(C))&&(o="http://www.w3.org/1999/xhtml"),an(h,u,t,a,r,o,i,s,i?i[0]:a.__k&&Ye(a,0),l,d),i&&i.some(Je)),l&&C!="textarea"||(c="value",C=="progress"&&b==null?e.removeAttribute(c):b==null||b===e[c]&&(C!="progress"||b)||St(e,c,b,k[c],o),c="checked",y!=null&&y!=e[c]&&St(e,c,y,k[c],o))}else k===P||l&&e.data==P||(e.data=P);return e}function pa(e,t,a,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){re.__e(o,a)}}function ga(e,t,a){var r,o,i,s;if(re.unmount&&re.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||pa(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){re.__e(l,t)}r.__P=r.__n=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&ga(r[s],t,typeof e.type!="function"||a&&!e.props.__P);a||((r=e.__c)&&(r=r.__z)&&(o=Ct(r,i=[]))&&(r==e.__e&&i.some(Je),Je(o),Je(r)),Je(e.__e)),e.__e=e.__c=e.__=null}function ii(e,t,a){return this.constructor(e,a)}function sn(e,t){var a,r,o,i;re.__&&re.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(a=e&&32&e.__u)?null:t.__k,t.__k=nt(De,{children:[e]}),o=[],i=[],ma(t,t.__k,r||Mt,Mt,t.namespaceURI,r?null:t.firstChild?ca.call(t.childNodes):null,o,r?r.__e:t.firstChild,a,i),on(o,t.__k,i),t.__k.props.children=null}function ln(e){function t(a){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&r.forEach(function(s){s.__g|=4,ua(s)})},this.sub=function(i){r.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){r.delete(i),s&&s.call(i)}}),a.children}return t.__c="__cC"+Qa++,t.__=e,t.Provider=(t.Consumer=function(a,r){return a.children(r)}).contextType=t,t}function oi(e){return e.children}function un(e,t){return nt(oi,{__P:t,children:e})}re={__e:function(e,t,a,r){for(var o,i,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(i=o.constructor)&&i.getDerivedStateFromError)&&o.setState(i.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){e=l}}throw Et=0,e}},Za=0,Qr=function(e){return e!=null&&e.constructor===mt},xt.prototype.setState=function(e,t){var a=this.__s;a&&a!=this.state||(a=this.__s=Ze({},this.state)),typeof e=="function"&&(e=e(Ze({},a),this.props)),e&&(Ze(a,e),this.__v&&(t&&this.__k.push(t),ua(this)))},xt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ua(this))},xt.prototype.render=De,je=[],Et=0,Ya=function(e,t){return e.__v.__b-t.__v.__b},Pt=Symbol(),Xa=/(PointerCapture)$|Capture$/i,da=0,la={},Qa=0;var bn,Te,dn,ha=Object.is,gt=0,kn=[],Rt=[],ye=re,{__r:cn,diffed:mn,__c:pn,unmount:gn}=ye;function ht(e){var t=bn++;ye.__h&&ye.__h(Te,t,gt||e),gt=0;var a=Te.__H||(Te.__H={__:[],__h:[]});return a.__[t]||(a.__[t]={})}function f(e){return gt=1,si($n,e)}function si(e,t,a){var r,o=ht(2);return o.t=e,o.__c||(o.__=[a?a(t):$n(void 0,t),function(i){var s=(o.__N||o.__)[0],l=o.t(s,i);ha(s,l)||(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=Te,Te.__f||(Te.__f=!0,Te.shouldComponentUpdate=(r=Te.shouldComponentUpdate,function(i,s,l){var d=this.__H;if(!d)return!0;var h=!1,c=this.props!=i;if(d.__.some(function(m){m.__N&&(h=!0,ha(m.__[0],m.__N[0])||(c=!0))}),r){var w=r.call(this,i,s,l);return h?w||c:w}return!h||c}))),o.__}function R(e,t){var a=ht(3);!ye.__s&&ba(a.__H,t)&&(a.__P=!0,a.__=e,a.u=t,Te.__H.__h.push(a))}function vn(e,t){var a=ht(4);!ye.__s&&ba(a.__H,t)&&(a.__P=!1,a.__=e,a.u=t,Te.__h.push(a))}function H(e){return gt=5,rt(function(){return{current:e}},[])}function rt(e,t){var a=ht(7);return ba(a.__H,t)&&(a.__=e(),a.__H=t),a.__}function ft(e,t){return gt=8,rt(function(){return e},t)}function $e(e){var t=Te.context[e.__c],a=ht(9);return a.c=e,t?(a.__==null&&(a.__=!0,t.sub(Te)),t.props.value):e.__}function yn(e){for(var t,a=[],r=function(){try{pt(t)}catch(o){e?ye.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},a.push(t))}};t=Rt.shift();)r();Rt=a}function li(){var e;do for(yn(1);e=kn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(pt),t.__h.some(fa),t.__h=[]}catch(a){t.__h=[],ye.__e(a,e.__v)}}while(Rt.length)}ye.__k=yn,ye.__r=function(e){cn&&cn(e);var t=e.__c,a=t.__H;a&&(Te==t?t.__h=[]:(a.__h.some(pt),a.__h.some(fa)),a.__h=[],a.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),Te=t,bn=0},ye.diffed=function(e){mn&&mn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&fn(kn.push(t)),t.__H.__.some(function(a){a.u&&(a.__H=a.u)})),Te=null},ye.__c=function(e,t){t.some(function(a){try{a.__h.some(pt),a.__h=a.__h.filter(function(r){return!r.__||fa(r)})}catch(r){a.__h=[function(){throw r}]}}),pn&&pn(e,t)},ye.unmount=function(e){gn&&gn(e);var t,a,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(a===void 0){for(a=e.__;a&&(!a.__c||!a.__c.__P);)a=a.__;a=a&&a.__c}o.__P=a,fn(Rt.push(o))}else pt(o)}catch(i){t=i}}),r.__H=void 0,t&&ye.__e(t,r.__v))};var hn=typeof requestAnimationFrame=="function";function ui(e){var t=function(){clearTimeout(a),hn&&cancelAnimationFrame(r),setTimeout(e)},a=setTimeout(t,35),r=hn&&requestAnimationFrame(t)}function fn(e){e!=1&&dn==ye.requestAnimationFrame||((dn=ye.requestAnimationFrame)||ui)(li)}function pt(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function fa(e){e.__c=e.__()}function ba(e,t){return!e||e.length!=t.length||t.some(function(a,r){return!ha(a,e[r])})}function $n(e,t){return typeof t=="function"?t(e):t}var _n=function(e,t,a,r){var o;t[0]=0;for(var i=1;i<t.length;i++){var s=t[i++],l=t[i]?(t[0]|=s?1:2,a[t[i++]]):t[++i];s===3?r[0]=l:s===4?r[1]=Object.assign(r[1]||{},l):s===5?(r[1]=r[1]||{})[t[++i]]=l:s===6?r[1][t[++i]]+=l+"":s?(o=e.apply(l,_n(e,l,a,["",null])),r.push(o),l[0]?t[0]|=2:(t[i-2]=0,t[i]=o)):r.push(l)}return r},wn=new Map;function K(e){var t=wn.get(this);return t||(t=new Map,wn.set(this,t)),(t=_n(this,t.get(e)||(t.set(e,t=function(a){for(var r,o,i=1,s="",l="",d=[0],h=function(m){i===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):i===3&&(m||s)?(d.push(3,m,s),i=2):i===2&&s==="..."&&m?d.push(4,m,0):i===2&&s&&!m?d.push(5,0,!0,s):i>=5&&((s||!m&&i===5)&&(d.push(i,0,s,o),i=6),m&&(d.push(i,m,0,o),i=6)),s=""},c=0;c<a.length;c++){c&&(i===1&&h(),h(c));for(var w=0;w<a[c].length;w++)r=a[c][w],i===1?r==="<"?(h(),d=[d],i=3):s+=r:i===4?s==="--"&&r===">"?(i=1,s=""):s=r+s[0]:l?r===l?l="":s+=r:r==='"'||r==="'"?l=r:r===">"?(h(),i=1):i&&(r==="="?(i=5,o=s,s=""):r==="/"&&(i<5||a[c][w+1]===">")?(h(),i===3&&(d=d[0]),i=d,(d=d[0]).push(2,0,i),i=0):r===" "||r==="\t"||r===`
`||r==="\r"?(h(),i=2):s+=r),i===3&&s==="!--"&&(i=4,d=d[0])}return h(),d}(e)),t),arguments,[])).length>1?t:t[0]}var ge=ln({toast:()=>{},askConfirm:async()=>!1});var bt={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.":"Used when opening Sawang through the tunnel. After a change, every device that signed in through the tunnel must sign in again.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380.":"For a V380 without RTSP: enter the camera ID as the username, and the camera password from the V380 app.","Kamera V380 menolak login (kode {code}).":"The V380 camera refused the login (code {code}).","Video kamera belum tersambung. Coba lagi sebentar lagi.":"The camera video is not connected yet. Try again in a moment.","Isi nama pengguna dengan ID kamera V380.":"Enter the V380 camera ID as the username.","Kamera V380 sedang sibuk. Coba lagi sebentar lagi.":"The V380 camera is busy. Try again in a moment.","Kamera V380 ini memakai enkripsi yang belum didukung.":"This V380 camera uses encryption that is not supported yet.","Kamera V380 ini memakai H.265 yang belum didukung.":"This V380 camera uses H.265, which is not supported yet.","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Rekam kamera":"Record cameras","Kualitas video live":"Live video quality","Otomatis (hemat di HP)":"Automatic (lighter on phones)","Kualitas tinggi":"High quality","Selalu hemat":"Always light","Rekaman berjalan untuk kamera yang dipilih.":"Recording runs for the selected cameras.","Rekaman mati. Tidak ada video baru yang disimpan.":"Recording is off. No new video is saved.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","terpakai ({percent})":"used ({percent})","0 = simpan selamanya.":"0 = keep forever.","0 = tanpa batas, hapus terlama hanya saat disk penuh.":"0 = no limit, the oldest is deleted only when the disk is full.","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Alamat ini tidak dikenal. Buka Sawang lewat alamat IP-nya.":"This address is not known. Open Sawang by its IP address.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Halaman {page}":"Page {page}","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Ke halaman":"Go to page","Zona waktu tidak valid.":"The timezone is not valid.","Memuat ulang…":"Reloading…","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 0–365 hari.":"Recordings must be kept for 0–365 days.","Batas ukuran harus 0–10000 GB.":"The size limit must be 0–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var Tn="sawang-lang";function di(){try{return localStorage.getItem(Tn)==="en"?"en":"id"}catch(e){return"id"}}var kt=di();function Sn(){if(typeof document<"u")document.documentElement.lang=kt}Sn();var Xe=()=>kt,Bt=()=>kt==="en"?"en-GB":"id-ID";function Pn(e){kt=e,Sn();try{localStorage.setItem(Tn,e)}catch(t){}}var xn=(e,t)=>e.replace(/\{(\w+)\}/g,(a,r)=>(r in t)?String(t[r]):a),ka=null;function ci(e){if(!ka)ka=Object.keys(bt).filter((t)=>t.indexOf("{")>=0).map((t)=>{let a=[],r=t.split(/\{(\w+)\}/).map((o,i)=>{if(i%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return a.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${r}$`),names:a,en:bt[t]}});for(let t of ka){let a=e.match(t.re);if(!a)continue;let r={};return t.names.forEach((o,i)=>{r[o]=a[i+1]}),xn(t.en,r)}return null}function n(e,t){let a=e;if(kt==="en"&&e)a=(Object.prototype.hasOwnProperty.call(bt,e)?bt[e]:null)||(t?null:ci(e))||e;return t?xn(a,t):a}var v=(e)=>e;var F=K.bind(z),At="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Le(e=new Date){let t=(a)=>String(a).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Ne(e){let t=new Date(e),a=(r)=>String(r).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}function Re(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Rn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function vt(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Bn(){let e=document;return navigator.standalone!==!0&&!!(e.fullscreenEnabled||e.webkitFullscreenEnabled)}function Dt(e){let t=e,a=t.requestFullscreen||t.webkitRequestFullscreen;if(a){try{Rn(a.call(t))}catch(i){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(i){}}function It(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Rn(t.call(e))}catch(a){}}var Cn={brand:F`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:F`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:F`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:F`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:F`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:F`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:F`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:F`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:F`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},En={soundOff:F`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:F`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function Z({name:e}){if(Cn[e])return Cn[e];if(En[e])return En[e];return null}function An({onToggle:e}){let t=Xe()==="en";return F`<button
    type="button"
    class="lang-toggle"
    lang=${t?"id":"en"}
    aria-label=${t?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${t?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${t?"":"on"}>ID</span><span class=${t?"on":""}>EN</span>
  </button>`}function Ut(){return F`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Qe=[],Mn=!1,mi='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Dn(e){if(!e)return[];return Array.from(e.querySelectorAll(mi)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function pi(){if(Mn)return;Mn=!0,document.addEventListener("keydown",(e)=>{if(!Qe.length)return;let t=Qe[Qe.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let a=Dn(t.card);if(!a.length){e.preventDefault(),t.card.focus();return}let r=a[0],o=a[a.length-1],i=document.activeElement;if(e.shiftKey&&(i===r||!t.card.contains(i)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(i===o||!t.card.contains(i)))e.preventDefault(),r.focus()},!0)}function et({onClose:e,className:t,labelledBy:a,children:r}){let o=H(e);o.current=e;let i=H(null);return R(()=>{pi();let s=document.activeElement,l={onClose:()=>o.current&&o.current(),card:i.current};Qe.push(l),document.body.classList.add("modal-open");let d=i.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let h=Dn(d)[0];if(h)h.focus();else d.focus()}return()=>{let h=Qe.indexOf(l);if(h>=0)Qe.splice(h,1);if(!Qe.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),F`<div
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
  </div>`}function it({value:e,options:t,onChange:a,invalid:r,ariaLabel:o}){let[i,s]=f(!1),l=H(null),d=H(null),h=H(null),c=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return R(()=>{if(!i)return;let m=l.current,u=(y)=>{if(m&&!m.contains(y.target))s(!1)},p=(y)=>{if(y.key==="Escape"){if(s(!1),y.stopPropagation(),h.current)h.current.focus()}};document.addEventListener(At,u),document.addEventListener("keydown",p,!0);let b=d.current;if(b){let y=b.querySelector(".select-opt.active")||b.querySelector(".select-opt");if(y)y.focus()}return()=>{document.removeEventListener(At,u),document.removeEventListener("keydown",p,!0)}},[i]),F`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!i){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let u=d.current;if(!u)return;let p=Array.from(u.querySelectorAll(".select-opt"));if(!p.length)return;let b=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(b+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(b-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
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
      <span class="select-caret" aria-hidden="true"><${Z} name="chevron" /></span>
    </button>
    ${i&&F`<ul class="select-menu" role="listbox" ref=${d}>
      ${t.map((m)=>F`<li key=${m.value}>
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
  </div>`}var Ln=[v("Januari"),v("Februari"),v("Maret"),v("April"),v("Mei"),v("Juni"),v("Juli"),v("Agustus"),v("September"),v("Oktober"),v("November"),v("Desember")],gi=[v("Min"),v("Sen"),v("Sel"),v("Rab"),v("Kam"),v("Jum"),v("Sab")];function Nt({value:e,onChange:t,ariaLabel:a,days:r}){let[o,i]=f(!1),[s,l]=f(new Date),[d,h]=f({left:8,top:8}),c=H(null),w=H(null),m=H(null),u=(M)=>{let[I,g,T]=M.split("-");return`${T}/${g}/${I}`},p=()=>{if(o){i(!1);return}if(e){let[B,U]=e.split("-").map(Number);l(new Date(B,U-1,1))}else l(new Date);let M=m.current.getBoundingClientRect(),I=268,g=Math.min(Math.max(8,M.left),window.innerWidth-I-8),T=320,E=M.bottom+6+T>window.innerHeight-8?Math.max(8,M.top-T-6):M.bottom+6;h({left:g,top:E}),i(!0)},b=(M)=>{if(i(!1),t)t(M)};R(()=>{if(!o)return;let M=(g)=>{let T=c.current,E=w.current;if(T&&T.contains(g.target))return;if(E&&E.contains(g.target))return;i(!1)},I=(g)=>{if(g.key==="Escape")i(!1),g.stopPropagation()};return document.addEventListener(At,M),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener(At,M),document.removeEventListener("keydown",I,!0)}},[o]);let y=s.getFullYear(),_=s.getMonth(),k=new Date(y,_,1).getDay(),P=new Date(y,_+1,0).getDate(),C=Le(),L=[];for(let M=0;M<k;M++)L.push(F`<span key=${"e"+M}></span>`);for(let M=1;M<=P;M++){let I=`${y}-${String(_+1).padStart(2,"0")}-${String(M).padStart(2,"0")}`;L.push(F`<button
      key=${I}
      type="button"
      class=${"date-day"+(I===C?" today":"")+(I===e?" selected":"")+(r?r.indexOf(I)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${M} ${n(Ln[_])} ${y}`+(r&&r.indexOf(I)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${I===e?"date":null}
      onClick=${()=>b(I)}
    >
      ${String(M)}
    </button>`)}return F`<div class="date-field" ref=${c}>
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
      <${Z} name="calendar" />
    </button>
    ${o&&un(F`<div
        ref=${w}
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
            onClick=${()=>l(new Date(y,_-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(Ln[_])} ${y}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>l(new Date(y,_+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${gi.map((M)=>F`<span key=${M} class="date-dow">${n(M)}</span>`)}
          ${L}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>b(Le())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function In({title:e,body:t,okText:a,onClose:r}){return F`<${et} onClose=${()=>r(!1)} labelledBy="confirmTitle">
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
  <//>`}var Ht={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},yt="#EFF1EE",va=2097152,ya=24,$a=40;function Be(e){let t=e||{};return{name:(t.name||Ht.name).trim()||Ht.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function hi(e){let t=Be(e);return t.label?`${t.name} · ${t.label}`:t.name}function wa(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function Un(e){let t=Be(e),a=t.backgroundColor?[`--brand-bg-color:${t.backgroundColor}`]:[],r=wa(t);if(r)a.push(`--brand-bg-image:url("${r}")`);return a.join(";")}function Ot(e,t,a){let r=document.querySelector(`meta[${e}="${t}"]`);if(r)r.setAttribute("content",a)}function Nn(e){let t=Be(e),a=hi(t);document.title=a,Ot("name","apple-mobile-web-app-title",t.name),Ot("property","og:site_name",t.name),Ot("property","og:title",n("{title} — Pantau kamera rumah",{title:a})),Ot("name","twitter:title",n("{title} — Pantau kamera rumah",{title:a}))}function fi(e){return new Promise((t,a)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(Error(v("Gambar tidak bisa dibaca."))),r.src=e})}function bi(e,t){return new Promise((a)=>{if(typeof e.toBlob!=="function"){a(null);return}e.toBlob((r)=>a(r),"image/jpeg",t)})}async function On(e,t){let a=(e.type||"").toLowerCase(),r=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(a)&&!((!a||a==="application/octet-stream")&&r))throw Error(v("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(v("Gambar kosong."));let o=URL.createObjectURL(e);try{let i=await fi(o),s=i.naturalWidth||i.width,l=i.naturalHeight||i.height;if(!s||!l)throw Error(v("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),h=d.getContext("2d");if(!h){if(e.size<=va)return e;throw Error(v("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,l));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(l*c));let w=/^#[0-9A-Fa-f]{6}$/.test(t)?t:yt;h.fillStyle=w,h.fillRect(0,0,d.width,d.height),h.drawImage(i,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let u=await bi(d,m);if(u&&u.size>0&&u.size<=va)return u}if(e.size<=va)return e;throw Error(v("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var Hn=K.bind(z);function Fn({mode:e,onAuth:t,branding:a,onToggleLang:r}){let o=Be(a),[i,s]=f(""),[l,d]=f(""),[h,c]=f(!1),[w,m]=f(""),[u,p]=f(!1),b=H(null);R(()=>{if(s(""),d(""),c(!1),m(""),b.current)b.current.focus()},[e]);let y=async(k)=>{if(k.preventDefault(),m(""),e==="setup"){if(i.length<6){m(v("Kata sandi minimal 6 karakter."));return}if(i!==l){m(v("Kata sandi tidak sama."));return}}else if(!i){m(v("Kata sandi belum diisi."));return}p(!0);try{let P=await t(e,i);if(P)m(P||v("Gagal masuk."))}finally{p(!1)}},_=e==="setup";return Hn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${y}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${Z} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&Hn`<span class="brand-label">${o.label}</span>`}
        </span>
        <${An} onToggle=${r} />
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
            onInput=${(k)=>s(k.currentTarget.value)}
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
            <${Ut} />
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
          value=${l}
          onInput=${(k)=>d(k.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${u}>
        ${_?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(w)}</p>
    </form>
  </div>`}var Ft=K.bind(z);function jn({empty:e,routeType:t,brandName:a,brandLabel:r,onHome:o,onScan:i,onAdd:s,onRecordings:l,onSettings:d,updateBadge:h,canLogout:c,onLogout:w}){let[m,u]=f(!1);R(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let k=(P)=>{if(P.key==="Escape")u(!1)};return document.addEventListener("keydown",k),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",k)}},[m]),R(()=>{if(typeof window>"u"||typeof document>"u")return;let k=!1,P=0,C=0,L=(g)=>{if(!window.matchMedia("(max-width: 760px)").matches||document.body.classList.contains("cam-full"))return;let T=g.touches[0];if(!T)return;if(!m&&T.clientX>24)return;k=!0,P=T.clientX,C=T.clientY},M=(g)=>{if(!k)return;k=!1;let T=g.changedTouches[0];if(!T)return;let E=T.clientX-P,B=T.clientY-C;if(Math.abs(B)>50||Math.abs(E)<Math.abs(B)*1.5)return;if(!m&&E>=60)u(!0);else if(m&&E<=-60)u(!1)},I=()=>{k=!1};return document.addEventListener("touchstart",L,{passive:!0}),document.addEventListener("touchend",M,{passive:!0}),document.addEventListener("touchcancel",I,{passive:!0}),()=>{document.removeEventListener("touchstart",L),document.removeEventListener("touchend",M),document.removeEventListener("touchcancel",I)}},[m]);let p=(k)=>()=>{u(!1),k()},b=t==="live"||t==="cam",y=t==="rec",_=r?`${a} · ${r}`:a;return Ft`<${De}>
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
        <${Z} name="menu" />
      </button>
      <div class="brand" title=${_}>
        <${Z} name="brand" />
        <span class="brand-text">
          <h1>${a}</h1>
          ${r&&Ft`<span class="brand-label">${r}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>u(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${_}>
          <${Z} name="brand" />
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
          <${Z} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(b?" active":"")}
          aria-current=${b?"page":"false"}
          title="Live"
          onClick=${p(o)}
        >
          <${Z} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(y?" active":"")}
          aria-current=${y?"page":"false"}
          title=${n("Rekaman")}
          onClick=${p(l)}
        >
          <${Z} name="recordings" />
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
          onClick=${p(i)}
        >
          <${Z} name="scan" />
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
          <${Z} name="add" />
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
          <${Z} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${h&&Ft`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&Ft`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${p(w)}>
          <${Z} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var ki=K.bind(z),vi=navigator.maxTouchPoints>0,yi=0.55,$i=96,_a=60,wi=".cam.zoomed, .cam.is-full, .ptz, .modal-backdrop, .nav-backdrop, .sidebar, .date-pop, .select-menu, input";function _i(e){if(document.body.classList.contains("nav-open"))return!1;if(window.scrollY>0||e.closest(wi))return!1;for(let t=e;t&&t!==document.body;t=t.parentElement)if(t.scrollTop>0)return!1;return!0}function Gn(){let[e,t]=f(0),[a,r]=f(!1);if(R(()=>{if(!vi)return;let i=document.documentElement,s=null,l=0,d=(u)=>{l=u,i.style.setProperty("--pull",`${u}px`),i.classList.toggle("pulling",u>0),t(u)},h=()=>{if(s=null,document.removeEventListener("touchmove",w),l)d(0)},c=(u)=>{h();let p=u.touches[0];if(u.touches.length===1&&_i(u.target))s={x:p.clientX,y:p.clientY},document.addEventListener("touchmove",w,{passive:!1})},w=(u)=>{if(!s)return;let p=Math.abs(u.touches[0].clientX-s.x),b=u.touches[0].clientY-s.y;if(u.touches.length>1||!l&&(b<=0||p>b))return h();u.preventDefault(),d(Math.min($i,Math.max(0,b*yi)))},m=()=>{if(document.removeEventListener("touchmove",w),l<_a)return h();s=null,d(_a),r(!0),location.reload()};return document.addEventListener("touchstart",c,{passive:!0}),document.addEventListener("touchend",m),document.addEventListener("touchcancel",h),()=>{h(),document.removeEventListener("touchstart",c),document.removeEventListener("touchend",m),document.removeEventListener("touchcancel",h)}},[]),!e)return null;let o=Math.min(1,e/_a);return ki`<div
    class=${"pull-refresh"+(o===1?" ready":"")+(a?" loading":"")}
    role="status"
    aria-label=${a?n("Memuat ulang…"):void 0}
  >
    <span style=${`opacity:${o};transform:scale(${0.6+o*0.4}) rotate(${o*270}deg)`}>
      <${Z} name="update" />
    </span>
  </div>`}var Ti={moov:!0,trak:!0,mdia:!0,minf:!0,stbl:!0};function jt(e){let t=[],a=0;while(a+8<=e.length){let o=new DataView(e.buffer,e.byteOffset+a,e.length-a).getUint32(0),i=Ge(e,a+4);if(o<8||a+o>e.length)break;let s=new Uint8Array(e.subarray(a+8,a+o)),l={type:i,payload:s};if(Ti[i])l.children=jt(s);t.push(l),a+=o}return t}function Gt(e){let t=[],a=0;for(let i of e){let s=i.children?Gt(i.children):i.payload,l=new Uint8Array(8);new DataView(l.buffer).setUint32(0,s.length+8),l.set(new TextEncoder().encode(i.type),4),t.push(l,s),a+=8+s.length}let r=new Uint8Array(a),o=0;for(let i of t)r.set(i,o),o+=i.length;return r}function Ge(e,t){return String.fromCharCode(e[t],e[t+1],e[t+2],e[t+3])}function Ke(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],r=0;while(r+8<=e.length){let o=t.getUint32(r);if(o<8||r+o>e.length)break;a.push({type:Ge(e,r+4),start:r,size:o}),r+=o}return a}function Ta(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],r=0;while(r+8<=e.length){let o=t.getUint32(r);if(o<8||r+o>e.length)break;a.push({type:Ge(e,r+4),start:r,size:o}),r+=o}return a}class Kn{b;pos=0;constructor(e){this.b=e}bit(){let e=this.b[this.pos>>3]>>7-(this.pos&7)&1;return this.pos++,e}bits(e){let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return t}ue(){let e=0;while(this.bit()===0)e++;let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return(1<<e)-1+t}se(){let e=this.ue();return e%2===1?(e+1)/2:-(e/2)}}function Si(e){let t=[];for(let a=0;a<e.length;a++){if(a>=2&&e[a]===3&&e[a-1]===0&&e[a-2]===0)continue;t.push(e[a])}return new Uint8Array(t)}function Vn(e){if(e.length<4)return null;let t=Si(e),a=new Kn(t.subarray(1)),r=a.bits(8);a.bits(8),a.bits(8),a.ue();let o=1;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(r)){if(o=a.ue(),o===3)a.bit();if(a.ue(),a.ue(),a.bit(),a.bit())for(let _=0;_<(o!==3?8:12);_++){if(!a.bit())continue;let k=8,P=8,C=_<6?16:64;for(let L=0;L<C;L++){if(P!==0)P=(k+a.se()+256)%256;k=P===0?k:P}}}a.ue();let i=a.ue();if(i===0)a.ue();else if(i===1){a.bit(),a.se(),a.se();let _=a.ue();for(let k=0;k<_;k++)a.se()}a.ue(),a.bit();let s=a.ue()+1,l=a.ue()+1,d=a.bit();if(!d)a.bit();a.bit();let h=0,c=0,w=0,m=0;if(a.bit())h=a.ue(),c=a.ue(),w=a.ue(),m=a.ue();let u=o===1||o===2?2:1,p=o===1?2:1,b=s*16-(h+c)*u,y=(2-d)*l*16-(w+m)*p*(2-d);return b>0&&y>0?{width:b,height:y}:null}function zn(e,t){let a=new DataView(e.buffer,e.byteOffset,e.byteLength),r=t==="hvc1"||t==="hev1",o={},i=8;while(i+4<=e.length){let s=a.getUint32(i);if(s===0||i+4+s>e.length)break;let l=e.slice(i+4,i+4+s),d=r?l[0]>>1&63:l[0]&31;if(r?d===33:d===7)o.sps=l;else if(r?d===34:d===8)o.pps=l;i+=4+s}return o}function qn(e,t){let a=jt(e),r=a.find((o)=>o.type==="moov");if(!r?.children)return e;for(let o of r.children){if(o.type!=="trak"||!o.children)continue;let i=o.children.find((T)=>T.type==="mdia"),s=o.children.find((T)=>T.type==="tkhd");if(!i?.children||!s)continue;let l=i.children.find((T)=>T.type==="hdlr");if(!l||Ge(l.payload,8)!=="vide")continue;let c=i.children.find((T)=>T.type==="minf")?.children?.find((T)=>T.type==="stbl")?.children?.find((T)=>T.type==="stsd");if(!c)continue;let w=c.payload;if(w.length<16)continue;let u=new DataView(w.buffer,w.byteOffset,w.byteLength).getUint32(8),p=Ge(w,12);if(p!=="avc1"&&p!=="hev1"&&p!=="hvc1"||u<86||8+u>w.length)continue;let b=w.slice(16,8+u),y=jt(b.subarray(78)),_=null,k="";for(let T of y){if(T.type==="avcC"&&t?.sps&&t?.pps){let{sps:E,pps:B}=t,U=new Uint8Array(8+E.length+1+2+B.length);U[0]=1,U[1]=E[1],U[2]=E[2],U[3]=E[3],U[4]=255,U[5]=225,U[6]=E.length>>8&255,U[7]=E.length&255,U.set(E,8);let W=8+E.length;U[W]=1,U[W+1]=B.length>>8&255,U[W+2]=B.length&255,U.set(B,W+3),T.payload=U,_=Vn(E)}if(T.type==="hvcC"&&p==="hev1"&&T.payload.length>22&&T.payload[22]>0)k="hvc1"}let P=Gt(y),C=new Uint8Array(78+P.length);if(C.set(b.subarray(0,78),0),C.set(P,78),_){let T=new DataView(C.buffer,C.byteOffset,C.byteLength);T.setUint16(24,_.width),T.setUint16(26,_.height);let E=new DataView(s.payload.buffer,s.payload.byteOffset,s.payload.byteLength);E.setUint32(s.payload.length-8,_.width*65536),E.setUint32(s.payload.length-4,_.height*65536)}let L=k||p,M=new Uint8Array(8+C.length);new DataView(M.buffer).setUint32(0,M.length),M.set(new TextEncoder().encode(L),4),M.set(C,8);let I=w.subarray(8+u),g=new Uint8Array(8+M.length+I.length);g.set(w.subarray(0,8),0),g.set(M,8),g.set(I,8+M.length),c.payload=g}return Gt(a)}function Wn(e){let t={videoTrackId:null,audioTrackId:null,videoCodec:""},a=new DataView(e.buffer,e.byteOffset,e.byteLength);for(let r of Ke(e.subarray(8))){if(r.type!=="trak")continue;let o=8+r.start,i=e.subarray(o+8,o+r.size),s=0,l="",d="";for(let h of Ke(i))if(h.type==="tkhd"){let c=i[h.start+8];s=a.getUint32(o+8+h.start+(c===1?28:20))}else if(h.type==="mdia"){let c=i.subarray(h.start+8,h.start+h.size);for(let w of Ke(c))if(w.type==="hdlr")l=Ge(c,w.start+16);else if(w.type==="minf"){let m=c.subarray(w.start+8,w.start+w.size);for(let u of Ke(m)){if(u.type!=="stbl")continue;let p=m.subarray(u.start+8,u.start+u.size);for(let b of Ke(p))if(b.type==="stsd")d=Ge(p,b.start+20)}}}if(l==="vide")t.videoTrackId=s,t.videoCodec=d;else if(l==="soun")t.audioTrackId=s}return t}function Jn(e,t,a,r){let o=new DataView(e.buffer,e.byteOffset,e.byteLength),i=0,s=e.subarray(8);for(let c of Ke(s)){if(c.type!=="traf")continue;let w=s.subarray(c.start+8,c.start+c.size);for(let m of Ke(w))if(m.type==="tfhd")i=o.getUint32(8+c.start+8+m.start+12)}if(i!==a)return!1;let l=new DataView(t.buffer,t.byteOffset,t.byteLength),d=r==="hvc1"||r==="hev1",h=8;while(h+4<=t.length){let c=l.getUint32(h);if(c===0||h+4+c>t.length)break;let w=t[h+4],m=d?w>>1&63:w&31;if(d?m===19||m===20||m===21:m===5)return!0;h+=4+c}return!1}var Pi=60,Sa=(e,t)=>{let a=Ta(e).find((r)=>r.type===t);return a?e.subarray(a.start,a.start+a.size):null};function Zn(){let e=[],t=null,a=!1;return(r)=>{if(a)return[r];if(e.push(r),e.length===1){let i=Sa(r,"moov"),s=i&&Wn(i);if(!s||s.videoCodec!=="avc1")a=!0;else t=s.videoTrackId}else{let i=Sa(r,"moof"),s=Sa(r,"mdat");if(i&&s&&t!==null&&Jn(i,s,t,"avc1")){let l=zn(s,"avc1");if(l.sps&&l.pps)e[0]=qn(e[0],l);a=!0}else if(e.length>Pi)a=!0}if(!a)return[];let o=e;return e=[],o}}function Pa(){try{let e=localStorage.getItem("sawang-live-quality");return e==="high"||e==="low"?e:"auto"}catch{return"auto"}}function Yn(e){try{localStorage.setItem("sawang-live-quality",e)}catch{}}function xa(){let e=Pa();if(e==="low")return!0;if(e==="high")return!1;try{return window.matchMedia("(max-width: 760px), (pointer: coarse)").matches}catch{return!1}}var xi=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ci=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",$t=new URLSearchParams(location.search).get("mode")||(xi||!Ci?"hls":"mse");function Xn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`+(xa()?"&low=1":"")}function Ei(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return v("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return v("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Qn(e,t,a){let r=!1,o=!1,i=null,s=null,l=()=>{},d=setTimeout(()=>{if(!o)m(v("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},$t==="hls"?15000:12000),h=(u,p,b)=>{if(a)a(u,p,b)};h("",v("Menghubungkan"),v("Menghubungkan…"));let c=()=>{if(o||r)return;o=!0,clearTimeout(d),h("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let w=()=>{if(r)return;r=!0,clearTimeout(d);try{if(s)s.close()}catch(u){}try{if(i)i.close()}catch(u){}l()},m=(u)=>{if(r)return;r=!0,clearTimeout(d),h("error",v("Gagal"),Ei(u||v("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(i)i.close()}catch(p){}l()};if($t==="mse"){let u=t();s=new WebSocket(Xn(u)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,b=new p;e.src=URL.createObjectURL(b);let y=null,_=!1,k=0,P=[],C=Zn(),L=()=>{if(!y||y.updating||!P.length||r)return;let g=P.shift();k-=g.byteLength;try{y.appendBuffer(g)}catch(T){if(T.name==="QuotaExceededError")if(P.unshift(g),k+=g.byteLength,e.buffered.length)try{y.remove(0,Math.max(0,e.currentTime-10))}catch(B){}else m(v("Video tersendat."));else m(T.message||v("Gagal memutar video."))}},M=()=>{if(!y||y.updating||r)return;let g=e.buffered;if(!g.length)return;let T=e.currentTime-15;if(T>g.start(0)+5)try{y.remove(g.start(0),T)}catch(E){}},I=()=>{if(_||s.readyState!==1||b.readyState!=="open")return;_=!0;let g=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((T)=>p.isTypeSupported(`video/mp4; codecs="${T}"`));s.send(JSON.stringify({type:"mse",value:g.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},b.addEventListener("sourceopen",I,{once:!0}),s.onopen=I,s.onmessage=(g)=>{if(r)return;if(typeof g.data==="string"){let T;try{T=JSON.parse(g.data)}catch(E){return}if(T.type==="error")m(T.value||v("Gagal memuat video."));else if(T.type==="mse")try{y=b.addSourceBuffer(T.value),y.mode="segments",y.addEventListener("updateend",()=>{if(r)return;let E=e.buffered;if(E.length){let B=E.end(E.length-1);if(Math.abs(e.currentTime-B)>1.5)e.currentTime=Math.max(0,B-0.2)}M(),L()}),e.play().catch(()=>{}),L()}catch(E){m(E.message||v("Browser tidak mendukung pemutaran video ini."))}}else{for(let T of C(new Uint8Array(g.data)))P.push(T),k+=T.byteLength;if(P.length>240||k>8388608)P.splice(0,Math.floor(P.length/2)),k=P.reduce((T,E)=>T+E.byteLength,0);L()}}}else if($t==="hls")e.onerror=()=>m(v("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`+(xa()?"&low=1":""),e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let u=t();s=new WebSocket(Xn(u)),s.binaryType="arraybuffer",i=new RTCPeerConnection({iceServers:[]});let p=typeof i.addTransceiver==="function";if(p){let b=new MediaStream,y=i.addTransceiver("video",{direction:"recvonly"});b.addTrack(y.receiver.track);let _=i.addTransceiver("audio",{direction:"recvonly"});b.addTrack(_.receiver.track),e.srcObject=b}else i.onaddstream=(b)=>{e.srcObject=b.stream};s.onopen=async()=>{try{i.onicecandidate=(y)=>{if(y.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:y.candidate.candidate}))};let b=p?await i.createOffer():await i.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await i.setLocalDescription(b),s.send(JSON.stringify({type:"webrtc/offer",value:i.localDescription.sdp}))}catch(b){m(v("Gagal menghubungkan."))}},s.onmessage=async(b)=>{try{let y=JSON.parse(b.data);if(y.type==="webrtc/candidate")await i.addIceCandidate({candidate:y.value,sdpMid:"0"});else if(y.type==="webrtc/answer")await i.setRemoteDescription({type:"answer",sdp:y.value});else if(y.type==="error")m(y.value||v("Gagal memuat video."))}catch(y){}}}if(s)s.onclose=()=>m(v("Koneksi terputus.")),s.onerror=()=>m(v("Gagal menghubungkan."));return w}var Mi=K.bind(z);function Kt({videoRef:e,streamKey:t,getName:a,paused:r,onState:o,retry:i,style:s,ariaLabel:l,muted:d}){let h=H(a);h.current=a;let c=H(o);c.current=o;let w=H(d!==!1);return w.current=d!==!1,R(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),R(()=>{let m=e.current;if(!m||r)return;m.muted=w.current;let u=Qn(m,()=>h.current(),(p,b,y)=>{if(c.current)c.current(p,b,y)});return()=>{u()}},[t,r,i]),Mi`<video ref=${e} autoplay playsinline style=${s} aria-label=${l}></video>`}var Ca=null;function Ea(e){Ca=e}async function Ma(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function er(e,t){let a=await Ma(e,t);if(a.status===401&&e.indexOf("/api/auth/")!==0){if(Ca)Ca()}return a}async function ne(e,t){let a=await er(e,t),r={};try{r=await a.json()}catch(o){}if(!a.ok){let o=a.status===502||a.status===503||a.status===504?v("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${a.status}`,i=Error(r.error||o);throw i.status=a.status,i}return r}var La=()=>Ma("/api/auth/status").then((e)=>e.json()),tr=(e)=>ne("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),ar=(e)=>ne("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),nr=()=>Ma("/api/auth/logout",{method:"POST"}).catch(()=>{}),rr=(e,t,a=!1)=>ne("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:a})}),ir=()=>ne("/api/streams"),or=()=>ne("/api/meta"),sr=()=>ne("/api/scan"),lr=(e)=>ne("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Ra=(e)=>er("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),ur=(e)=>ne("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),dr=(e,t,a,r)=>ne("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:a,serial:r})}),cr=(e)=>ne("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var mr=()=>ne("/api/branding",{cache:"no-store"}),pr=(e)=>ne("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),gr=()=>ne("/api/branding",{method:"DELETE"}),hr=()=>ne("/api/branding/background",{method:"DELETE"}),fr=(e,t="image/jpeg")=>ne("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Ba=()=>ne("/api/recordings/settings"),Aa=(e)=>ne("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),br=()=>ne("/api/recordings/status"),kr=()=>ne("/api/recordings/usage"),vr=(e)=>ne("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function ot(e){if("EventSource"in window){let a=new EventSource("/api/recordings/events");return a.addEventListener("refresh",e),()=>a.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var Vt=(e,t)=>{let[a,r,o]=t.split("-").map(Number),i=new URLSearchParams({camera:e||"",from:String(new Date(a,r-1,o).getTime()),to:String(new Date(a,r-1,o+1).getTime())});return ne("/api/recordings?"+i.toString())},yr=(e)=>{let t=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return ne("/api/recordings/days?"+t.toString())},zt=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),$r=(e,t,a,r=4)=>ne("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:a,speed:r})}),wt=()=>ne("/api/update/status"),wr=()=>ne("/api/update/check",{method:"POST"}),_r=()=>ne("/api/update/apply",{method:"POST"}),Tr=(e)=>ne("/api/fs/dirs?path="+encodeURIComponent(e||"")),Sr=(e,t)=>ne("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function qt(e,t,a){let r=await Ba(),o=new Set(e.concat([t])),i=new Set(r.cameras===null?o:r.cameras);if(a)i.add(t);else i.delete(t);let s=Array.from(o).every((l)=>i.has(l))?null:Array.from(i);return Aa(Object.assign({},r,{enabled:a?!0:r.enabled,cameras:s}))}var Wt=()=>ne("/api/adb"),Pr=()=>ne("/api/adb/open",{method:"POST"});var Jt=K.bind(z),Oe="PointerEvent"in window;function Zt({camera:e,hasPtz:t,hasDiag:a,recording:r,paused:o,onOpen:i,onEdit:s,onDelete:l}){let{toast:d,askConfirm:h}=$e(ge),c=H(null),w=H(null),m=H(null),u=H(e.name);u.current=e.name;let[p,b]=f({state:"",label:v("Menghubungkan"),msg:""}),[y,_]=f(0),[k,P]=f(!1),[C,L]=f({s:1,x:0,y:0}),[M,I]=f(!1),[g,T]=f(!1),[E,B]=f(null),[U,W]=f(!1),[X,Q]=f(!0),[j,J]=f(!1),de=U||j,ie=H(null),he=H(null),ee=H(null),ke=H(0),Me=H(0),Se=(S,A,Y)=>{let V=w.current;if(!V)return{s:S,x:A,y:Y};let _e=(S-1)*V.clientWidth/2,Ue=(S-1)*V.clientHeight/2;return{s:S,x:Math.max(-_e,Math.min(_e,A)),y:Math.max(-Ue,Math.min(Ue,Y))}},we=(S)=>{let A=Math.max(1,Math.min(5,Math.round(S*100)/100));if(A===1)L({s:1,x:0,y:0});else L(Se(A,C.x,C.y))},G=(S,A,Y,V)=>{if(C.s===1||S&&S.closest&&S.closest(".overlay, button"))return!1;return he.current={id:A,x:Y,y:V,vx:C.x,vy:C.y,s:C.s},I(!0),!0},N=(S,A,Y)=>{let V=he.current;if(!V||S!==V.id)return;let _e=V.vx+(A-V.x),Ue=V.vy+(Y-V.y);L(Se(V.s,_e,Ue))},ae=(S)=>{let A=he.current;if(!A||S!==A.id)return;he.current=null,I(!1)},oe=(S)=>{if(!G(S.target,S.pointerId,S.clientX,S.clientY))return;S.currentTarget.setPointerCapture(S.pointerId)},ue=(S)=>N(S.pointerId,S.clientX,S.clientY),Pe=(S)=>ae(S.pointerId),ze=(S)=>{let A=S.touches[0];if(A&&G(S.target,A.identifier,A.clientX,A.clientY))S.preventDefault()},qe=(S)=>{let A=he.current;if(!A)return;for(let Y=0;Y<S.touches.length;Y++){let V=S.touches[Y];if(V.identifier===A.id){S.preventDefault(),N(V.identifier,V.clientX,V.clientY);return}}},Fe=(S)=>{for(let A=0;A<S.changedTouches.length;A++)ae(S.changedTouches[A].identifier)},We=(S)=>{if(S.button!==0)return;if(!G(S.target,-1,S.clientX,S.clientY))return;S.preventDefault();let A=(V)=>N(-1,V.clientX,V.clientY),Y=()=>{window.removeEventListener("mousemove",A),window.removeEventListener("mouseup",Y),ae(-1)};window.addEventListener("mousemove",A),window.addEventListener("mouseup",Y)},xe=async(S,A)=>{try{let Y=await $r(u.current,S,A,4);if(Y&&Y.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(Y.error||v("tidak ada keterangan"))}))}catch(Y){let V=Y&&Y.status?Y.message||v("tidak ada keterangan"):v("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(V)}))}},fe=()=>{let S=ee.current;if(!S)return;let A=Math.max(0,500-(performance.now()-ke.current));if(ee.current=null,B(null),window.clearTimeout(Me.current),A>0)Me.current=window.setTimeout(()=>xe(S,"stop"),A);else xe(S,"stop")},O=(S)=>{if(window.clearTimeout(Me.current),ee.current===S)return;if(ee.current){let A=ee.current;ee.current=null,B(null),xe(A,"stop")}ee.current=S,ke.current=performance.now(),B(S),xe(S,"start")};R(()=>{let S=()=>fe();window.addEventListener("blur",S);let A=()=>W(vt()===c.current);return document.addEventListener("fullscreenchange",A),document.addEventListener("webkitfullscreenchange",A),()=>{if(window.removeEventListener("blur",S),document.removeEventListener("fullscreenchange",A),document.removeEventListener("webkitfullscreenchange",A),window.clearTimeout(Me.current),ee.current){let Y=ee.current;ee.current=null,xe(Y,"stop")}}},[]),R(()=>{let S=c.current;if(!S||typeof IntersectionObserver!=="function")return;let A=new IntersectionObserver((Y)=>{for(let V of Y)Q(V.isIntersecting)},{rootMargin:"200px"});return A.observe(S),()=>A.disconnect()},[]),vn(()=>{if(!j){if(ie.current!==null)window.scrollTo(0,ie.current);ie.current=null;return}let S=(A)=>{if(A.key==="Escape")J(!1)};return document.body.classList.add("cam-full"),document.addEventListener("keydown",S),()=>{document.body.classList.remove("cam-full"),document.removeEventListener("keydown",S)}},[j]);let q=()=>{if(g)fe();T(!g)},te=()=>{let S=m.current;if(!S||!S.videoWidth)return;let A=document.createElement("canvas");A.width=S.videoWidth,A.height=S.videoHeight;let Y=A.getContext("2d");if(!Y)return;Y.drawImage(S,0,0),A.toBlob((V)=>{if(!V)return;let _e=document.createElement("a"),Ue=URL.createObjectURL(V),_t="download"in HTMLAnchorElement.prototype;if(_e.href=Ue,_e.download=`${u.current}-${Date.now()}.jpg`,!_t)_e.target="_blank";_e.click(),setTimeout(()=>URL.revokeObjectURL(Ue),_t?1000:1e4)},"image/jpeg",0.9)},se=()=>{let S=c.current;if(!S)return;if(j)J(!1);else if(vt()===S)It();else if(Bn())Dt(S);else ie.current=window.scrollY,J(!0)},ce=async()=>{let S=u.current;if(await h({title:n("Hapus kamera {name}?",{name:S}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await l(S)},le=(S,A,Y)=>Jt`<button
    type="button"
    key=${S}
    data-dir=${S}
    class=${E===S?"active":""}
    aria-label=${A}
    onPointerDown=${(V)=>{V.preventDefault(),V.currentTarget.setPointerCapture(V.pointerId),O(S)}}
    onPointerUp=${fe}
    onPointerCancel=${fe}
    onLostPointerCapture=${fe}
    onTouchStart=${Oe?null:(V)=>{V.preventDefault(),O(S)}}
    onTouchEnd=${Oe?null:fe}
    onTouchCancel=${Oe?null:fe}
    onMouseDown=${Oe?null:(V)=>{if(V.button!==0)return;if(V.preventDefault(),ee.current===S)return;O(S);let _e=()=>{window.removeEventListener("mouseup",_e),fe()};window.addEventListener("mouseup",_e)}}
    onKeyDown=${(V)=>{if((V.key==="Enter"||V.key===" ")&&!V.repeat)V.preventDefault(),O(S)}}
    onKeyUp=${(V)=>{if(V.key==="Enter"||V.key===" ")fe()}}
    onBlur=${fe}
  >
    <${Z} name=${Y} />
  </button>`,be="cam"+($t==="mse"?" mse":"")+(de?" is-full":"")+(j?" in-page":"")+(C.s>1?" zoomed":"")+(M?" dragging":"");return Jt`<article class=${be} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${w}
      onPointerDown=${oe}
      onPointerMove=${ue}
      onPointerUp=${Pe}
      onPointerCancel=${Pe}
      onTouchStart=${Oe?null:ze}
      onTouchMove=${Oe?null:qe}
      onTouchEnd=${Oe?null:Fe}
      onTouchCancel=${Oe?null:Fe}
      onMouseDown=${Oe?null:We}
    >
      <${Kt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!k}
        getName=${()=>u.current}
        paused=${o||!X}
        retry=${y}
        style=${`transform:translate(${C.x}px, ${C.y}px) scale(${C.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(S,A,Y)=>b({state:S,label:A,msg:Y||""})}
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
            class=${"iconbtn sound"+(k?" on":"")}
            aria-label=${k?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(k)}
            title=${n("Suara")}
            onClick=${()=>P(!k)}
          >
            <${Z} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${te}>
            <${Z} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${de?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${se}
          >
            <${Z} name="full" />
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
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>we(C.s-0.25)}>
          <${Z} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>we(1)}
        >
          ${C.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>we(C.s+0.25)}>
          <${Z} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" aria-label=${n("Detail")} title=${n("Detail")} onClick=${()=>i(e.name)}>
          <${Z} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${t&&Jt`<button type="button" class="btn ptz-toggle" aria-label="PTZ" title="PTZ" aria-expanded=${String(g)} onClick=${q}>
          <${Z} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" aria-label=${n("Ubah")} title=${n("Ubah")} onClick=${()=>s(e.name)}>
          <${Z} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} title=${n("Hapus kamera")} onClick=${ce}>
          <${Z} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${t&&Jt`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!g}>
        ${a&&le("up-left",n("Kiri atas"),"upLeft")}
        ${le("up",n("Atas"),"up")}
        ${a&&le("up-right",n("Kanan atas"),"upRight")}
        ${le("left",n("Kiri"),"left")}
        ${le("right",n("Kanan"),"right")}
        ${a&&le("down-left",n("Kiri bawah"),"downLeft")}
        ${le("down",n("Bawah"),"down")}
        ${a&&le("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var Da=K.bind(z),xr=[{value:"",label:v("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Cr(e){if(!e)return v("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return v("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Er({mode:e,editName:t,editMeta:a,prefill:r,streams:o,onClose:i,onSaved:s,onRenamed:l}){let{toast:d}=$e(ge),h=e==="edit"?t||"":"",[c,w]=f({name:h,ip:e==="add"&&r&&r.ip?r.ip:"",user:e==="add"&&r?.user||"",pass:"",url:"",serial:e==="edit"&&a?a.serial:"",record:!0}),[m,u]=f((e==="edit"?a?.vendor:r?.vendor)||""),[p,b]=f({}),[y,_]=f(!1),[k,P]=f(null),[C,L]=f(0),[M,I]=f(!1),[g,T]=f(""),[E,B]=f("preview-state"),[U,W]=f({state:"",label:"",msg:""}),[X,Q]=f(!1),[j,J]=f(!1),[de,ie]=f({text:"",ok:!0}),he=H(e==="add"&&r&&r.xaddr?r.xaddr:""),ee=H(null);ee.current=k;let ke=H(null),Me=H(null),Se=H({});Se.current.name=ke.current;let we=(O,q)=>(te)=>{if(Se.current[O]=te,q)q.current=te};R(()=>{if(ke.current){if(ke.current.focus(),h)ke.current.select()}return()=>{if(ee.current&&ee.current.name)Ra(ee.current.name)}},[]);let G=(O)=>{b((q)=>{if(!(O in q))return q;let te=Object.assign({},q);return delete te[O],te})},N=(O)=>{if(O&&ee.current&&ee.current.name)Ra(ee.current.name);P(null),I(!1),T(""),B("preview-state"),W({state:"",label:"",msg:""})},ae=(O,q)=>{if(w((te)=>{let se=Object.assign({},te);return se[O]=q,se}),G(O),ee.current)N(!0)},oe=(O)=>{if(u(O),G("vendor"),O!=="ezviz")w((q)=>Object.assign({},q,{serial:""}));if(ee.current)N(!0)},ue=(O)=>{let q={},te=c.name.trim();if(O){let A=Cr(te);if(A)q.name=A}let se=c.ip.trim(),ce=c.url.trim(),le=c.serial.trim();if(le&&!/^[A-Za-z0-9_-]{4,64}$/.test(le))q.serial=v("Nomor seri tidak valid.");if(le&&!m)q.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");let be="",S="";if(ce.indexOf("rtsp://")===0||ce.indexOf("rtsps://")===0)be=ce;else if(ce.indexOf("/")===0)S=ce;else if(ce)q.url=v("Alamat video harus diawali rtsp:// atau /.");if(!se&&!be&&!he.current&&!q.url)q.ip=v("Isi IP kamera atau alamat video kamera.");if(Object.keys(q).length)return{errors:q};return{errors:q,body:{name:te,ip:se,user:c.user,pass:c.pass,url:be,path:S,xaddr:he.current,vendor:m,serial:le}}},Pe=(O)=>{b(O);let q=Object.keys(O)[0];if(q){let te=Se.current[q];if(te&&te.focus)te.focus()}},ze=async()=>{ie({text:"",ok:!0}),b({});let O=ue(!1);if(Object.keys(O.errors).length){Pe(O.errors);return}let q=c.name.trim()||"preview",te=Object.assign({},O.body,{name:q});N(!0),Q(!0),I(!0),T("Menguji koneksi…"),B("preview-state");try{let se=await lr(te),ce={name:se.preview,brand:se.brand||"",model:se.model||""};ee.current=ce,P(ce),L((be)=>be+1);let le=[ce.brand,ce.model].filter(Boolean).join(" ");T(le?n("Terhubung: {camera}",{camera:le}):n("Terhubung. Menunggu video…"))}catch(se){B("preview-state error"),T(se.message||v("Gagal menghubungkan."))}finally{Q(!1)}},qe=(O,q,te)=>{if(W({state:O,label:q,msg:te||""}),O==="live"){let se=ee.current,ce=se?[se.brand,se.model].filter(Boolean).join(" "):"";B("preview-state ok"),T(ce?n("Terhubung: {camera}",{camera:ce}):n("Langsung"))}else if(O==="error")B("preview-state error"),T(te||v("Gagal menghubungkan."))},Fe=async(O)=>{O.preventDefault(),ie({text:"",ok:!0});let q=c.name.trim();if(h){let le=Cr(q);if(le){Pe({name:le});return}let be=c.serial.trim(),S={};if(be&&!/^[A-Za-z0-9_-]{4,64}$/.test(be))S.serial=v("Nomor seri tidak valid.");if(be&&!m)S.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(S).length){Pe(S);return}let A=m!==(a?.vendor||"")||be!==(a?.serial||"");if(q===h&&!A){i();return}J(!0);try{await dr(h,q,m,be);let Y=h;i(),d(q===h?n("Kamera {name} diperbarui",{name:q}):n("Kamera {old} diubah menjadi {name}",{old:Y,name:q})),l(Y,q)}catch(Y){ie({text:Y.message||v("Gagal menyimpan."),ok:!1})}finally{J(!1)}return}b({});let te=ue(!0);if(Object.keys(te.errors).length){Pe(te.errors);return}J(!0);let se=ee.current?Object.assign({},te.body,{preview:ee.current.name}):te.body,ce=c.record;try{let le=await ur(se),be=[le.brand,le.model].filter(Boolean).join(" "),S="";try{await qt(Object.keys(o),q,ce)}catch(A){S=A.message||v("tidak ada keterangan")}if(N(!0),i(),s(q),d(be?n("Kamera {name} ditambahkan ({camera})",{name:q,camera:be}):n("Kamera {name} ditambahkan",{name:q})),S)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(S)}))}catch(le){if(E.indexOf("error")>=0)T(""),B("preview-state"),I(!1),P(null);ie({text:le.message||v("Gagal menyimpan."),ok:!1})}finally{J(!1)}},We=m==="ezviz",xe=m==="v380"?n("Untuk V380 tanpa RTSP: isi nama pengguna dengan ID kamera, dan kata sandi kamera dari aplikasi V380."):m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(xr.find((O)=>O.value===m)||{label:m}).label}):"",fe=(O)=>Da`<span class="field-error" data-error-for=${O} hidden=${!p[O]}>${n(p[O]||"")}</span>`;return Da`<${et} onClose=${()=>{N(!0),i()}} labelledBy="addTitle">
    <form id="addForm" class=${h?"editing":""} novalidate onSubmit=${Fe}>
      <div class="dialog-head">
        <h2 id="addTitle">${h?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{N(!0),i()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>${n("Nama kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${we("name",ke)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${p.name?"invalid":null}
            value=${c.name}
            onInput=${(O)=>ae("name",O.currentTarget.value)}
          />
          ${fe("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${it}
            value=${m}
            options=${xr.map((O)=>({value:O.value,label:n(O.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${oe}
          />
          <span class="field-hint" id="vendorHint" hidden=${!xe}>${xe}</span>
          ${fe("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!We}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${we("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(O)=>ae("serial",O.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${fe("serial")}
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
            onInput=${(O)=>ae("ip",O.currentTarget.value)}
          />
          ${fe("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${we("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(O)=>ae("user",O.currentTarget.value)}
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
              onInput=${(O)=>ae("pass",O.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(y)}
              title=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{_(!y),window.setTimeout(()=>{if(Se.current.pass)Se.current.pass.focus()},0)}}
            >
              <${Ut} />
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
            onInput=${(O)=>ae("url",O.currentTarget.value)}
          />
          ${fe("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(O)=>w((q)=>Object.assign({},q,{record:O.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!M}>
        <div id="previewMount">
          ${k&&Da`<div class="preview-cam">
            <${Kt}
              videoRef=${Me}
              streamKey=${C}
              getName=${()=>ee.current?ee.current.name:""}
              retry=${C}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${qe}
            />
            <span class=${"state "+U.state} hidden=${!U.label}>${n(U.label)}</span>
            <div class=${"msg"+(U.msg?" show":"")}>
              <span class="msg-text">${n(U.msg)}</span>
              <button type="button" class="retry" hidden=${U.state!=="error"} onClick=${ze}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${E} role="status" aria-live="polite">${n(g)}</p>
      </div>
      <p id="addResult" class=${"result "+(de.ok?"ok":"error")} role="status" hidden=${!de.text}>
        ${n(de.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{N(!0),i()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${X} onClick=${ze}>
          ${X?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${j}>
          ${j?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Yt=K.bind(z),Mr=7;function Li(e,t){if(t<=Mr)return Array.from({length:t},(a,r)=>r+1);if(e<=4)return[1,2,3,4,5,0,t];if(e>=t-3)return[1,0,t-4,t-3,t-2,t-1,t];return[1,0,e-1,e,e+1,0,t]}function Lr({page:e,pages:t,onPage:a}){let r=(o)=>{o.preventDefault();let i=o.currentTarget.elements.namedItem("page"),s=Math.floor(Number(i.value));if(i.value="",s>=1)a(Math.min(s,t))};return Yt`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
    <div class="pager-row">
      <button type="button" class="pager-btn" aria-label=${n("Halaman sebelumnya")} disabled=${e===1} onClick=${()=>a(e-1)}>‹</button>
      ${Li(e,t).map((o,i)=>o?Yt`<button
              key=${o}
              type="button"
              class=${"pager-btn"+(o===e?" active":"")}
              aria-label=${n("Halaman {page}",{page:o})}
              aria-current=${o===e?"page":void 0}
              onClick=${()=>a(o)}
            >
              ${o}
            </button>`:Yt`<span key=${"gap"+i} class="pager-gap" aria-hidden="true">…</span>`)}
      <button type="button" class="pager-btn" aria-label=${n("Halaman berikutnya")} disabled=${e===t} onClick=${()=>a(e+1)}>›</button>
    </div>
    ${t>Mr&&Yt`<form class="pager-jump" onSubmit=${r}>
      <label>${n("Ke halaman")} <input name="page" type="number" inputmode="numeric" min="1" max=${t} required /></label>
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>`}
  </nav>`}var Ve=K.bind(z),Xt=15,tt={hour:"",page:1};function Rr(e){let t=e.get("hour")||"",a=e.get("page")||"";return{hour:/^([01]\d|2[0-3])$/.test(t)?t:"",page:/^[1-9]\d{0,4}$/.test(a)?Number(a):1}}function Qt(e,{hour:t,page:a}){if(t)e.set("hour",t);if(a>1)e.set("page",String(a))}function Ri(e){let t=new Date(e.startedAt).getHours(),a=new Date(e.endedAt).getHours(),r=[t];for(let o=t+1;o<=(a<t?23:a);o++)r.push(o);return r}function ea({segments:e,loading:t,error:a,activeId:r,showCamera:o,position:i,onPosition:s,onPick:l}){let{hour:d,page:h}=i,c=rt(()=>{let b=new Map;for(let y of e)for(let _ of Ri(y)){let k=String(_).padStart(2,"0"),P=b.get(k);if(P)P.push(y);else b.set(k,[y])}return b},[e]);if(t)return Ve`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(a)return Ve`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(a)})}</p>`;if(!e.length)return Ve`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let w=c.get(d)||e,m=Math.ceil(w.length/Xt),u=Math.min(h,m),p=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((b)=>({value:b,label:`${b}:00–${b}:59 (${c.get(b).length})`})));return Ve`<${De}>
    ${e.length>Xt&&Ve`<div class="rec-hour">
      <${it}
        value=${c.has(d)?d:""}
        options=${p}
        ariaLabel=${n("Pilih jam")}
        onChange=${(b)=>s({hour:b,page:1})}
      />
    </div>`}
    <ul class="rec-list" key=${d+"/"+u}>
      ${w.slice((u-1)*Xt,u*Xt).map((b)=>Ve`<li key=${b.id} class=${r===b.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(r===b.id?" active":"")}
            onClick=${()=>l(b)}
          >
            ${o&&Ve`<span class="rec-cam" title=${b.camera}>${b.camera}</span>`}
            <span class="rec-when">
              <span class="rec-range">${Ne(b.startedAt)}–${Ne(b.endedAt)}</span>
              <span class="rec-size">${Re(b.bytes)}</span>
            </span>
          </button>
          <a class="rec-dl" href=${`/api/recordings/file?id=${b.id}&dl=1`}>${n("Unduh")}</a>
        </li>`)}
    </ul>
    ${m>1&&Ve`<${Lr} page=${u} pages=${m} onPage=${(b)=>s({hour:d,page:b})} />`}
  <//>`}var Bi=K.bind(z);function ta(e,t){let[a,r]=f(null);return R(()=>{let o=!0;return yr(e).then((i)=>o&&r(i.days||[])).catch(()=>o&&r(null)),()=>{o=!1}},[e,t]),a}var Br=(e)=>{let[t,a,r]=e.split("-").map(Number);return new Date(t,a-1,r).toLocaleDateString(Bt(),{day:"numeric",month:"short",year:"numeric"})};function aa({days:e}){if(!e||!e.length)return null;let t=Br(e[0]),a=Br(e[e.length-1]);return Bi`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:t}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:t,to:a,count:e.length})}
  </p>`}var Ia=K.bind(z),na="PointerEvent"in window;function Ar(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function ra({src:e,label:t,variant:a,onBackLive:r,onClose:o,toast:i}){let s=H(null),l=H(null),d=H(null),h=H(!1),[c,w]=f(!1),[m,u]=f(!1),[p,b]=f({text:"0:00 / 0:00",seek:0}),y=H(i);y.current=i,R(()=>{let g=l.current;if(!g||!e)return;g.muted=!1,u(!1),g.src=e,h.current=!1,b({text:"0:00 / 0:00",seek:0}),g.play().catch(()=>{});let T=()=>w(!g.paused),E=()=>u(g.muted),B=()=>{let W=`${Ar(g.currentTime)} / ${Ar(g.duration)}`;if(!h.current&&Number.isFinite(g.duration)&&g.duration>0){let X=Math.round(g.currentTime/g.duration*1000);b({text:W,seek:X})}else b((X)=>({text:W,seek:X.seek}))},U=()=>{let W=g.error&&g.error.code;if(W&&y.current)y.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:W}))};return g.addEventListener("play",T),g.addEventListener("pause",T),g.addEventListener("timeupdate",B),g.addEventListener("loadedmetadata",B),g.addEventListener("durationchange",B),g.addEventListener("volumechange",E),g.addEventListener("error",U),T(),E(),B(),()=>{g.removeEventListener("play",T),g.removeEventListener("pause",T),g.removeEventListener("timeupdate",B),g.removeEventListener("loadedmetadata",B),g.removeEventListener("durationchange",B),g.removeEventListener("volumechange",E),g.removeEventListener("error",U),g.pause(),g.removeAttribute("src"),g.load()}},[e]);let _=()=>{let g=l.current;if(!g)return;if(g.paused)g.play().catch(()=>{});else g.pause()},k=()=>{let g=l.current;if(!g)return;g.muted=!g.muted,u(g.muted)},P=()=>{if(vt()){It();return}let g=s.current&&s.current.closest(".cam-playback")||s.current;if(g)Dt(g)},C=()=>{h.current=!0},L=(g)=>{let T=l.current,E=Number(g.currentTarget.value);if(b((B)=>({text:B.text,seek:E})),T&&Number.isFinite(T.duration)&&T.duration>0)T.currentTime=E/1000*T.duration},M=()=>{h.current=!1},I=Ia`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${C}
    onInput=${L}
    onPointerUp=${M}
    onPointerCancel=${M}
    onTouchStart=${na?null:C}
    onTouchEnd=${na?null:M}
    onTouchCancel=${na?null:M}
    onMouseDown=${na?null:()=>{C();let g=()=>{window.removeEventListener("mouseup",g),M()};window.addEventListener("mouseup",g)}}
    onBlur=${M}
  />`;if(a==="cam")return Ia`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${k}
            >
              <${Z} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${P}>
              <${Z} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${_}>
          <${Z} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${I}
        <button type="button" class="btn pb-live" onClick=${r}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return Ia`<div class="player" ref=${s}>
    <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${_}>
        <${Z} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
      ${I}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${k}
      >
        <${Z} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${P}>
        <${Z} name="full" />
      </button>
    </div>
  </div>`}var Ua=K.bind(z);function Dr({camera:e,hasPtz:t,hasDiag:a,paused:r,streams:o,initialDate:i="",initialPosition:s=tt,recStatus:l,refreshStatus:d,recVersion:h,onBack:c,onEdit:w,onDelete:m}){let{toast:u}=$e(ge),[p,b]=f(i||Le()),[y,_]=f(s),[k,P]=f([]),[C,L]=f(!0),[M,I]=f(""),[g,T]=f(null),[E,B]=f(null),U=ta(e.name,`${h}/${p}/${k.length>0}`),W=H(null);R(()=>{b(i||Le()),_(s)},[s]),R(()=>{let N=new URLSearchParams({date:p||Le()});Qt(N,y);let ae=`#/cam/${e.name}?${N.toString()}`;if(location.hash!==ae)history.replaceState(null,"",ae)},[e.name,p,y]);let X=l&&l.cameras?l.cameras[e.name]:void 0,Q=!!X&&X.state==="recording",j=!l||!l.settings?!0:l.settings.cameras===null||l.settings.cameras.indexOf(e.name)>=0,[J,de]=f(j);R(()=>{de(j)},[j,e.name]);let ie=!!(l&&l.cameras),he=!1,ee="",ke="rec-note";if(ie)if(X&&X.state==="recording")he=!1;else if(X&&X.state==="connecting")he=!0,ee=n("Menghubungkan perekam…");else if(X&&X.state==="error")he=!0,ee=n("Rekaman gagal: {reason}",{reason:n(X.error||v("tidak ada keterangan"))}),ke="rec-note error";else he=!0,ee=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");R(()=>{let N=!0,ae=async(ue=!1)=>{if(!ue)L(!0),I("");try{let Pe=await Vt(e.name,p||Le());if(!N)return;P(Pe.segments||[])}catch(Pe){if(!N||ue)return;P([]),I(Pe.message||v("tidak ada keterangan"))}finally{if(N&&!ue)L(!1)}};ae();let oe=ot(()=>{ae(!0)});return()=>{N=!1,oe()}},[e.name,p,h]),R(()=>{if(X&&X.state==="connecting"){let N=setTimeout(()=>d(),1000);return()=>clearTimeout(N)}},[l,e.name]),R(()=>{if(E&&W.current){let N=W.current.getBoundingClientRect(),ae=window.innerHeight||document.documentElement.clientHeight,oe=0;if(N.top<0)oe=N.top;else if(N.bottom>ae)oe=Math.min(N.bottom-ae,N.top);if(oe)window.scrollBy(0,oe)}},[E]);let Me=(N)=>{B(null),T(null),b(N),_(tt)},Se=(N)=>{T(N.id),B(N)},we=()=>{B(null),T(null),d()},G=async(N)=>{let ae=N.currentTarget.checked;de(ae);try{await qt(o,e.name,ae),u(n(ae?v("Rekaman {name} diaktifkan"):v("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(oe){de(!ae),u(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(oe.message||v("tidak ada keterangan"))}))}};return Ua`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${c}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!Q}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!E}>
          ${!E&&Ua`<${Zt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${a}
            recording=${Q}
            paused=${r}
            onOpen=${()=>{}}
            onEdit=${w}
            onDelete=${m}
          />`}
        </div>
        ${E&&Ua`<div ref=${W}>
          <${ra}
            key=${E.id}
            src=${zt(E.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Ne(E.startedAt),to:Ne(E.endedAt)})}
            onBackLive=${we}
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
                checked=${J}
                onChange=${G}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${Nt} value=${p} ariaLabel=${n("Pilih tanggal")} days=${U} onChange=${Me} />
          </div>
        </div>
        <${aa} days=${U} />
        <p id="camRecNote" class=${ke} hidden=${!he}>${ee}</p>
        <${ea}
          segments=${k}
          loading=${C}
          error=${M}
          activeId=${g}
          showCamera=${!1}
          position=${y}
          onPosition=${_}
          onPick=${Se}
        />
      </div>
    </div>
  </section>`}var Na=K.bind(z);function Ir({streams:e,streamsReady:t=!0,initialCamera:a="",initialDate:r="",initialPosition:o=tt,recVersion:i,onBack:s,onOpenSettings:l}){let{toast:d}=$e(ge),[h,c]=f(a),[w,m]=f(r||Le()),[u,p]=f(o),[b,y]=f([]),[_,k]=f(!0),[P,C]=f(""),[L,M]=f(null),[I,g]=f(null),T=ta(h,`${i}/${w}/${b.length>0}`),E=[{value:"",label:n("Semua kamera")}].concat(e.map((Q)=>({value:Q,label:Q}))),B=e.join("|");R(()=>{c(a),m(r||Le()),p(o)},[o]),R(()=>{if(!t||!h)return;if(e.indexOf(h)<0)c("")},[t,B,h]),R(()=>{let Q=new URLSearchParams;if(h)Q.set("camera",h);Q.set("date",w||Le()),Qt(Q,u);let j=`#/rekaman?${Q.toString()}`;if(location.hash!==j)history.replaceState(null,"",j)},[h,w,u]),R(()=>{g(null),M(null);let Q=!0,j=async(de=!1)=>{if(!de)k(!0),C("");try{let ie=await Vt(h,w||Le());if(!Q)return;y(ie.segments||[])}catch(ie){if(!Q||de)return;y([]),C(ie.message||v("tidak ada keterangan"))}finally{if(Q&&!de)k(!1)}};j();let J=ot(()=>{j(!0)});return()=>{Q=!1,J()}},[h,w,i]);let U=(Q)=>{c(Q),p(tt)},W=(Q)=>{m(Q),p(tt)},X=(Q)=>{M(Q.id),g(Q)};return Na`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${it} value=${h} options=${E} ariaLabel=${n("Kamera")} onChange=${U} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Nt} value=${w} ariaLabel=${n("Pilih tanggal")} days=${T} onChange=${W} />
          </div>
        </div>
        <${aa} days=${T} />
        <${ea}
          segments=${b}
          loading=${_}
          error=${P}
          activeId=${L}
          showCamera=${!h}
          position=${u}
          onPosition=${p}
          onPick=${X}
        />
      </div>
      <div class=${"rec-right"+(I?" has-player":"")}>
        ${I?Na`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Ne(I.startedAt),to:Ne(I.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{g(null),M(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${ra}
                key=${I.id}
                src=${zt(I.id,!1)}
                variant="page"
                toast=${d}
              />`:Na`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var ia=K.bind(z),Ur={status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Nr({scan:e,onScan:t,onClose:a,onAdd:r}){let{status:o,statusError:i,devices:s,scanning:l}=e;return ia`<${et} onClose=${a} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <p class=${"scan-status"+(i?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let h=[d.v380?`V380, ID ${d.v380}`:d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return ia`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${h}</span>
          </div>
          ${d.existing?ia`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:ia`<button
                type="button"
                class="btn"
                onClick=${()=>r(d.v380?{ip:d.ip,vendor:"v380",user:String(d.v380)}:{ip:d.ip,xaddr:d.onvif?d.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${l} onClick=${t}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${a}>${n("Tutup")}</button>
    </div>
  <//>`}var Oa=K.bind(z);function Or(){let[e,t]=f(null),[a,r]=f(!1),[o,i]=f("");R(()=>{Wt().then(t).catch(()=>t({}))},[]);let s=async()=>{r(!0),i("");try{await Pr(),t({supported:!0,open:!0})}catch(l){i(l.message||v("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{r(!1)}};if(!e)return null;if(!e.supported)return Oa`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return Oa`<div id="adbPanel" class="settings-panel">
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
    ${o&&Oa`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var He=K.bind(z),Ai=[{label:v("Kertas"),value:""},{label:v("Hangat"),value:"#F5F0E6"},{label:v("Sejuk"),value:"#EDF3F8"},{label:v("Mawar"),value:"#F7EEF1"},{label:v("Gelap"),value:"#1F2933"}],Ha=/^#[0-9A-Fa-f]{6}$/;function Hr({branding:e,contentOnly:t}){let a=Be(e);return He`<div
    class=${"brand-bg"+(a.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${Un(a)}
    aria-hidden="true"
  ></div>`}function Fr({branding:e,onSaved:t}){let{toast:a,askConfirm:r}=$e(ge),o=Be(e),[i,s]=f(o.name),[l,d]=f(o.label),[h,c]=f(o.backgroundColor),[w,m]=f({}),[u,p]=f(""),[b,y]=f(!1),[_,k]=f(!1),[P,C]=f(null),[L,M]=f(""),[I,g]=f(""),[T,E]=f(!1),B=H(null),U=H("");R(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),y(!1),C(null),M(""),g(""),E(!1),U.current)URL.revokeObjectURL(U.current),U.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),R(()=>()=>{if(U.current)URL.revokeObjectURL(U.current)},[]);let W=o.hasImage&&!T,X=I||(W?wa(o):""),Q=Ha.test(h.trim())?h.trim().toUpperCase():yt,j=`--brand-preview-color:${Q};${X?`--brand-preview-image:url("${X}")`:""}`,J=(G)=>m((N)=>N[G]?Object.assign({},N,{[G]:""}):N),de=()=>{let G={},N=i.trim(),ae=l.trim(),oe=h.trim().toUpperCase();if(!N)G.name=v("Nama aplikasi wajib diisi.");else if(Array.from(N).length>ya)G.name=v("Nama aplikasi maksimal 24 karakter.");if(Array.from(ae).length>$a)G.label=v("Label lokasi maksimal 40 karakter.");if(oe&&!Ha.test(oe))G.color=v("Warna latar harus format #RRGGBB.");return G},ie=()=>{if(U.current)URL.revokeObjectURL(U.current),U.current=""},he=async(G)=>{let N=G.currentTarget,ae=N.files&&N.files[0];if(N.value="",!ae)return;J("image");try{let oe=await On(ae,Ha.test(h.trim())?h.trim():yt);ie();let ue=URL.createObjectURL(oe);U.current=ue,C(oe),M(ae.name),g(ue),E(!1)}catch(oe){m((ue)=>Object.assign({},ue,{image:oe.message||v("Gambar gagal diproses.")}))}},ee=()=>{if(ie(),C(null),M(""),g(""),o.hasImage)E(!0);J("image")},ke=async()=>{let G=de();if(m(G),Object.keys(G).some((N)=>G[N]))return;k(!0),p(""),y(!1);try{if(P)await fr(P,P.type||"image/jpeg");else if(T&&o.hasImage)await hr();let N=await pr({name:i.trim(),label:l.trim(),backgroundColor:h.trim().toUpperCase()});ie(),C(null),M(""),g(""),E(!1),t(N),a(n("Tampilan disimpan"))}catch(N){p(N.message||v("Gagal menyimpan tampilan.")),y(!0)}finally{k(!1)}},Me=async()=>{if(!await r({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;k(!0),p(""),y(!1);try{let N=await gr();ie(),C(null),M(""),g(""),E(!1),t(N),a(n("Tampilan dikembalikan ke default"))}catch(N){p(N.message||v("Gagal mengembalikan tampilan.")),y(!0)}finally{k(!1)}},Se=i.trim()||"Sawang",we=l.trim();return He`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${ya}
            autocomplete="off"
            class=${w.name?"invalid":""}
            value=${i}
            onInput=${(G)=>{s(G.currentTarget.value),J("name")}}
          />
          ${w.name&&He`<span class="field-error" role="alert">${n(w.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${$a}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${w.label?"invalid":""}
            value=${l}
            onInput=${(G)=>{d(G.currentTarget.value),J("label")}}
          />
          ${w.label&&He`<span class="field-error" role="alert">${n(w.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Ai.map((G)=>He`<button
                key=${G.value||"default"}
                type="button"
                class=${"brand-swatch"+(h.trim().toUpperCase()===G.value?" active":"")}
                style=${`background:${G.value||yt};color:${G.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(h.trim().toUpperCase()===G.value)}
                title=${n(G.label)}
                onClick=${()=>{c(G.value),J("color")}}
              ><span>${n(G.label)}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${w.color?"invalid":""}
            value=${h}
            onInput=${(G)=>{c(G.currentTarget.value),J("color")}}
          />
          ${w.color&&He`<span class="field-error" role="alert">${n(w.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${B}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${he}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${_} onClick=${()=>B.current&&B.current.click()}>
              ${X?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${X&&He`<button type="button" class="btn del" disabled=${_} onClick=${ee}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${L||(W?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${w.image&&He`<span class="field-error" role="alert">${n(w.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(b?" error":"")} role="status" aria-live="polite">${n(u)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${_} onClick=${Me}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${_} onClick=${ke}>
            ${_?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(X?" has-image":"")} style=${j}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${Z} name="brand" />
                <span class="brand-text">
                  <strong>${Se}</strong>
                  ${we&&He`<small>${we}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${Q}`}></span>
                <span>${Q}</span>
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
  </div>`}var Di=K.bind(z);function jr({hasPassword:e,onSaved:t}){let{toast:a}=$e(ge),[r,o]=f(""),[i,s]=f(""),[l,d]=f(""),[h,c]=f(""),[w,m]=f(!0),[u,p]=f(!1),[b,y]=f(!1);return Di`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(k)=>{if(k.preventDefault(),c(""),e&&!b&&!r){c(v("Kata sandi saat ini belum diisi.")),m(!1);return}if(i.length<6){c(v("Kata sandi minimal 6 karakter.")),m(!1);return}if(i!==l){c(v("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await rr(b?"":r,i,b),o(""),s(""),d(""),y(!1),a(n("Kata sandi diperbarui")),t()}catch(P){c(P.message||v("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||b}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${r}
            onInput=${(k)=>o(k.currentTarget.value)}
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
            onInput=${(k)=>s(k.currentTarget.value)}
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
            onInput=${(k)=>d(k.currentTarget.value)}
          />
        </label>
      </div>
      <p id="passMsg" class=${"result "+(w?"ok":"error")} role="status" hidden=${!h}>${n(h)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${u}>
          ${u?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var at=K.bind(z);function Gr({initialPath:e,onClose:t,onChoose:a}){let[r,o]=f(""),[i,s]=f(null),[l,d]=f([]),[h,c]=f([]),[w,m]=f(""),[u,p]=f(""),[b,y]=f(""),[_,k]=f(!1),[P,C]=f(!0),L=async(g)=>{y(""),k(!1),C(!0);try{let T=await Tr(g||"");o(T.path),s(T.parent),m(T.path),c(T.shortcuts||[]),d(T.dirs||[]),p("")}catch(T){d([]),y(T.message||v("Gagal membuka folder.")),k(!0)}finally{C(!1)}};R(()=>{L(e||"")},[]);let M=async()=>{let g=u.trim();if(!g){y(v("Nama folder belum diisi.")),k(!0);return}try{let T=await Sr(r,g);await L(T.path)}catch(T){y(T.message||v("Gagal membuat folder.")),k(!0)}},I=(g,T,E)=>at`<li key=${g}>
      <button type="button" onClick=${T}>
        <span>${g}</span>
        ${E&&at`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return at`<${et} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(g)=>{g.preventDefault(),L(w.trim())}}
    >
      <input
        value=${w}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(g)=>m(g.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${h.map((g)=>at`<button key=${g.path} type="button" class="btn" onClick=${()=>L(g.path)}>${g.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${P?at`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:at`
            ${i?I("..",()=>L(i)):null}
            ${l.map((g)=>I(g.name,()=>L(g.path),!g.writable))}
            ${!i&&!l.length?at`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${u}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(g)=>p(g.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${M}>${n("Buat folder")}</button>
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
  <//>`}var Ie=K.bind(z),Ii=536870912,Ui=6;function Kr({streams:e,version:t}){let{toast:a,askConfirm:r}=$e(ge),[o,i]=f(""),[s,l]=f(0),[d,h]=f(null),[c,w]=f("");R(()=>{let g=!0,T=()=>kr().then((B)=>{if(!g)return;h(B),w("")}).catch((B)=>{if(g)w(B.message||v("Gagal memuat pemakaian penyimpanan."))});T();let E=ot(T);return()=>{g=!1,E()}},[t,s]);let m=async(g,T)=>{if(!await r({title:n("Hapus semua rekaman {name}?",{name:g}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Re(T)}),ok:n("Hapus rekaman")}))return;i(g);try{await vr(g),a(n("Rekaman {name} dihapus",{name:g}))}catch(B){a(n("Gagal menghapus rekaman: {reason}",{reason:n(B.message||v("tidak ada keterangan"))}))}finally{i(""),l((B)=>B+1)}};if(!d&&!c)return null;let u=d?d.totalBytes:0,p=d?d.limitBytes:0,b=p===0,y=`${Math.round(p/1e9)} GB`,_=b?Number.POSITIVE_INFINITY:Math.max(0,p-u),k=d&&d.disk?Math.max(0,d.disk.free-Ii):_,P=Math.min(_,k),C=b?u+(Number.isFinite(P)?P:0):p,L=C>0?u/C*100:0,M=u>0&&L<1?"<1%":`${Math.min(100,Math.round(L))}%`,I=(g)=>`usage-c${g%Ui}`;return Ie`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Ie`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Ie`<div class="usage-body">
      <p class="usage-total">
        <strong>${Re(u)}</strong> ${b?n("terpakai ({percent})",{percent:M}):n("terpakai dari batas {limit} ({percent})",{limit:y,percent:M})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((g,T)=>Ie`<span
            key=${g.name}
            class=${I(T)}
            style=${`width:${C>0?Math.min(100,g.bytes/C*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((g,T)=>Ie`<li key=${g.name}>
            <i class=${"usage-dot "+I(T)}></i>
            <span class="usage-name">
              ${e.indexOf(g.name)>=0?n("Rekaman {name}",{name:g.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:g.name})}
            </span>
            ${e.indexOf(g.name)<0&&Ie`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(g.name,g.bytes)}>
              ${o===g.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Re(g.bytes)}</span>
          </li>`)}
        ${d.folderOk&&Number.isFinite(P)&&Ie`<li key="left">
          <i class="usage-dot"></i>
          <span class="usage-name">${n("Ruang tersisa untuk rekaman")}</span>
          <span class="usage-size">${Re(P)}</span>
        </li>`}
      </ul>
      ${d.folderOk&&Ie`<p class="usage-note">${n("Rekaman terlama otomatis dihapus saat penyimpanan penuh.")}</p>`}
      ${d.disk&&Ie`<p class="usage-note">
        ${n("Disk tempat rekaman: {free} kosong dari kapasitas {total}.",{free:Re(d.disk.free),total:Re(d.disk.total)})}
        ${!b&&k<_&&Ie` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:y})}`}
      </p>`}
      ${!d.folderOk&&Ie`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var oa=K.bind(z);function Vr({streams:e,onSaved:t}){let{toast:a}=$e(ge),[r,o]=f(!0),[i,s]=f(""),[l,d]=f("7"),[h,c]=f("30"),[w,m]=f("1"),[u,p]=f(new Set(e)),[b,y]=f(!0),[_,k]=f(!0),[P,C]=f(""),[L,M]=f(!1),[I,g]=f(!1),[T,E]=f(!1),[B,U]=f(0),W=e.join("|");R(()=>{let j=!0;return Ba().then((J)=>{if(!j)return;o(J.enabled!==!1),s(J.dir||""),d(String(J.maxDays??7)),c(String(J.maxGB??30)),m(String(J.segmentMinutes||1)),y(J.cameras===null),p(new Set(J.cameras===null?e:J.cameras||[]))}).catch((J)=>{if(!j)return;C(J.message||v("Gagal memuat setelan rekaman.")),M(!0)}).finally(()=>{if(j)k(!1)}),()=>{j=!1}},[]),R(()=>{if(!b)return;p(new Set(W?W.split("|"):[]))},[W,b]);let X=(j,J)=>{y(!1),p((de)=>{let ie=new Set(de);if(J)ie.add(j);else ie.delete(j);return ie})},Q=async()=>{C(""),M(!1);let j=e.every((J)=>u.has(J))?null:Array.from(u);g(!0);try{await Aa({enabled:r,dir:i.trim(),maxDays:Number(l),maxGB:Number(h),segmentMinutes:Number(w),cameras:j}),a(n("Setelan rekaman disimpan")),U((J)=>J+1),t()}catch(J){C(J.message||v("Gagal menyimpan setelan rekaman.")),M(!0)}finally{g(!1)}};return oa`<div id="recSettingsPage">
    <${Kr} streams=${e} version=${B} />
    <div class="settings-panel">
      <div class="rec-master">
        <label class="rec-toggle">
          <span>${n("Rekam kamera")}</span>
          <input
            type="checkbox"
            id="recEnabled"
            checked=${r}
            onChange=${(j)=>o(j.currentTarget.checked)}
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
            <button type="button" class="btn" disabled=${_||I} onClick=${()=>E(!0)}>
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
            value=${l}
            onInput=${(j)=>d(j.currentTarget.value)}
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
            onInput=${(j)=>c(j.currentTarget.value)}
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
            value=${w}
            onInput=${(j)=>m(j.currentTarget.value)}
          />
        </label>
      </div>
      <div class=${"rec-cams-field"+(r?"":" off")}>
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((j)=>oa`<label key=${j}>
              <input
                type="checkbox"
                value=${j}
                checked=${u.has(j)}
                disabled=${!r}
                onChange=${(J)=>X(j,J.currentTarget.checked)}
              />
              ${j}
            </label>`)}
          ${!e.length&&oa`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(L?" error":"")} role="status" aria-live="polite">${n(P)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${_||I} onClick=${Q}>
          ${I?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${T&&oa`<${Gr}
      initialPath=${i}
      onClose=${()=>E(!1)}
      onChoose=${(j)=>s(j)}
    />`}
  </div>`}var Fa=K.bind(z),Ni=[v("Unduh pembaruan"),v("Periksa berkas"),v("Pasang")],Oi=60000;function zr({status:e,done:t}){let a=t?3:e.state==="restarting"?2:e.state==="verifying"?1:0,r=e.total&&e.total>0?e.total:0,o=e.progress||0,i=r?Math.min(100,Math.round(o/r*100)):0,[s,l]=f(!1);R(()=>{if(l(!1),a!==2)return;let w=window.setTimeout(()=>l(!0),Oi);return()=>window.clearTimeout(w)},[a]);let d=e.latest,h=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][a],c=[r?n("{done} dari {total}",{done:Re(o),total:Re(r)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][a];return Fa`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${h}</span>
      ${a===0&&r?Fa`<span class="upd-percent">${i}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Ni.map((w,m)=>{let u=m<a?"done":m===a?"active":"",p=m===0&&a===0&&r>0;return Fa`<li key=${w} class=${u} aria-current=${u==="active"?"step":null}>
          <span
            class=${"upd-track"+(u==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?i:null}
            aria-label=${p?n(w):null}
          ><span style=${p?`width:${i}%`:null}></span></span>
          <span class="upd-step">${u==="done"?"✓ ":""}${n(w)}</span>
        </li>`})}
    </ol>
  </div>`}var st=K.bind(z),Hi=(e)=>new Date(e*1000).toLocaleString(Bt(),{dateStyle:"long",timeStyle:"short"}),Fi=500;function qr(){let{askConfirm:e}=$e(ge),[t,a]=f(null),[r,o]=f(!1),[i,s]=f(""),[l,d]=f(""),[h,c]=f(!1);R(()=>{wt().then((p)=>{if(a(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),R(()=>{if(!l)return;let p=0,b=!0,y=async()=>{try{let{version:_}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!b)return;if(_!==l){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let k=await wt();if(!b)return;if(k.state==="error"){a(k),s(k.error||v("Pembaruan gagal. Coba lagi.")),d("");return}if(k.state!=="idle")a(k)}catch(_){if(!b)return;a((k)=>k&&(k.state==="verifying"||!!k.total&&k.progress===k.total)?Object.assign({},k,{state:"restarting"}):k)}p=window.setTimeout(y,Fi)};return y(),()=>{b=!1,window.clearTimeout(p)}},[l]);let w=async()=>{o(!0),s("");try{a(await wr())}catch(p){s(p.message||v("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!t)return;if(!await e({title:n("Perbarui ke {version}?",{version:t.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{a(await _r()),d(t.current)}catch(b){s(b.message||v("Pembaruan gagal. Coba lagi."))}};if(!t)return null;if(!t.supported)return st`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return st`<div class="settings-panel">
      ${!!l?st`<${zr} status=${t} done=${h} />`:st`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${t.updateAvailable?n("Sawang {version} tersedia",{version:t.latest}):`Sawang ${t.current}`}
              </span>
              <span class="upd-state">
                ${t.updateAvailable?n("Versi terpasang: {version}",{version:t.current}):t.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${t.checkedAt?st`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Hi(t.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${r} onClick=${w}>
                ${r?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${t.updateAvailable&&st`<button type="button" class="btn primary" disabled=${r} onClick=${m}>
                ${n("Perbarui ke {version}",{version:t.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(i?" error":"")} role="status" aria-live="polite">${n(i)}</p>
    </div>`}var Ce=K.bind(z),Ga=[{id:"recording",path:"rekaman",icon:"recordings",label:v("Rekaman"),note:v("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:v("Tampilan"),note:v("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:v("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:v("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:v("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:v("ADB"),note:""}];function Wr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let t=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return t&&{tab:Ga.find((a)=>a.path===t[1])?.id}}function ja({name:e,legend:t,options:a,value:r,onChange:o}){return Ce`<div class="settings-panel choice" role="radiogroup" aria-label=${t}>
    <span class="field-label">${t}</span>
    ${a.map((i)=>Ce`<label key=${i.value} lang=${e==="lang"?i.value:void 0}>
        <input type="radio" name=${e} value=${i.value} checked=${r===i.value} onChange=${()=>o(i.value)} />
        <span>${i.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function Jr({tab:e,streams:t,branding:a,theme:r,auth:o,updateSupported:i,updateBadge:s,onRecordingSaved:l,onBrandingSaved:d,onTheme:h,onLang:c,onPasswordSaved:w}){let[m,u]=f(!1),[p,b]=f(()=>Pa());R(()=>{Wt().then((P)=>u(!!P.supported)).catch(()=>{})},[]),R(()=>window.scrollTo(0,0),[e]);let y={password:!o.canChangePassword,update:!i,adb:!m},_=Ga.find((P)=>P.id===(e||"recording")),k;if(_.id==="recording")k=Ce`<${Vr} streams=${t} onSaved=${l} />`;else if(_.id==="appearance")k=Ce`<${ja}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${r}
        onChange=${h}
      />
      <${ja}
        name="liveQuality"
        legend=${n("Kualitas video live")}
        options=${[{value:"auto",label:n("Otomatis (hemat di HP)")},{value:"high",label:n("Kualitas tinggi")},{value:"low",label:n("Selalu hemat")}]}
        value=${p}
        onChange=${(P)=>{Yn(P),b(P)}}
      />
      <${Fr} branding=${a} onSaved=${d} />`;else if(_.id==="language")k=Ce`<${ja}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${Xe()}
      onChange=${c}
    />`;else if(_.id==="password")k=o.canChangePassword?Ce`<${jr} hasPassword=${!!o.hasPassword} onSaved=${w} />`:Ce`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(_.id==="update")k=Ce`<${qr} />`;else k=Ce`<${Or} />`;return Ce`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${Ga.filter((P)=>!y[P.id]).map((P)=>Ce`<a
              key=${P.id}
              href=${"#/setelan/"+P.path}
              class=${"settings-link"+(P.id===_.id?" active":"")}
              aria-current=${P.id===_.id?"page":void 0}
            >
              <${Z} name=${P.icon} />
              <span>${n(P.label)}</span>
              ${P.id==="update"&&s&&Ce`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(_.label)}</h3>
            ${_.note&&Ce`<span class="page-sub">${n(_.note)}</span>`}
          </div>
        </div>
        ${k}
      </div>
    </div>
  </section>`}var Ee=K.bind(z);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function ji(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,a,r]=e.split("-").map(Number),o=new Date(t,a-1,r);return o.getFullYear()===t&&o.getMonth()===a-1&&o.getDate()===r?e:void 0}function Ka(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),a=t>=0?e.slice(0,t):e,r=new URLSearchParams(t>=0?e.slice(t+1):""),o=ji(r.get("date")),i=Rr(r),s=a.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(s)return{type:"cam",name:s[1],date:o,position:i};if(a==="/rekaman"){let d=r.get("camera");return{type:"rec",camera:d&&/^[a-z0-9_-]{1,32}$/.test(d)?d:void 0,date:o,position:i}}let l=Wr(a);if(l)return{type:"settings",tab:l.tab};return{type:"live"}}function Gi(){let[e,t]=f(null),[a,r]=f(!1),[o,i]=f("login"),[s,l]=f(!1),[d,h]=f([]),[c,w]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,u]=f({}),p=H({}),[b,y]=f(""),[_,k]=f(Ka()),[P,C]=f(!1),[L,M]=f(null),[I,g]=f(Ur),T=H(0),[E,B]=f(null),[U,W]=f(""),[X,Q]=f(!1),[j,J]=f(0),[de,ie]=f(!1),[he,ee]=f(!1),[ke,Me]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Se,we]=f(Xe()),[G,N]=f(()=>Be(Ht)),ae=H(0),oe=H(new Map),ue=H(_);ue.current=_;let Pe=H(d);Pe.current=d;let ze=H(L);ze.current=L;let qe=H(0),Fe=H(null),We=H(!1),xe=ft((x)=>{W(x),window.clearTimeout(qe.current),qe.current=window.setTimeout(()=>W(""),3000)},[]),fe=ft((x)=>new Promise((D)=>{Fe.current=D,B(x)}),[]),O=(x)=>{B(null);let D=Fe.current;if(Fe.current=null,D)D(x)},q=(x)=>{let D=oe.current,me=[],ve=new Set;for(let pe of Object.keys(x)){ve.add(pe);let Ae=D.get(pe);if(Ae===void 0)Ae=++ae.current,D.set(pe,Ae);me.push({id:Ae,name:pe})}for(let pe of Array.from(D.keys()))if(!ve.has(pe))D.delete(pe);h(me)},te=ft(async()=>{try{let D=await br()||{};if(JSON.stringify(D)===JSON.stringify(p.current))return;p.current=D,u(D)}catch(x){}},[]),se=ft(async()=>{y("");try{let x=await ir(),D=await or().catch(()=>null);q(x||{}),w({ptz:new Set(Array.isArray(D&&D.ptz)?D.ptz:[]),diag:new Set(Array.isArray(D&&D.ptzDiag)?D.ptzDiag:[]),vendor:D&&D.vendor?D.vendor:{},serial:D&&D.serial?D.serial:{}}),C(!0),te()}catch(x){y(v("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[te]);R(()=>(Ea(()=>{r(!1),i("login")}),()=>Ea(null)),[]),R(()=>{if(!a)return;wt().then((x)=>{ie(!!x.supported),ee(!!x.supported&&!!x.updateAvailable)}).catch(()=>{})},[a]),R(()=>{let x=!0;return La().then((D)=>{if(!x)return;if(t(D),r(!!D.authed),i(D.setup?"setup":"login"),l(!0),D.authed)se()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),r(!1),i("login"),l(!0)}),()=>{x=!1}},[]),R(()=>{let x=()=>k(Ka());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),R(()=>{if(!P||_.type!=="cam")return;if(!d.some((x)=>x.name===_.name))history.replaceState(null,"",location.pathname+location.search),k({type:"live"})},[_,d,P]),R(()=>{if(!a)return;te();let x=window.setInterval(te,3000);return()=>window.clearInterval(x)},[a,te]),R(()=>{let x=()=>{if(document.hidden){if(ue.current.type!=="rec"&&Pe.current.length)Q(!0),We.current=!0;return}if(We.current){if(We.current=!1,Q(!1),ze.current)return;se()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[se]),R(()=>{document.documentElement.dataset.theme=ke;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",ke==="dark"?"#1A1F27":"#EFF1EE")},[ke]),R(()=>{let x=!0;return mr().then((D)=>{if(x)N(Be(D))}).catch(()=>{}),()=>{x=!1}},[]),R(()=>{Nn(G)},[G,Se]),R(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(qe.current)},[]);let ce=async(x,D)=>{try{if(x==="setup")await ar(D);else await tr(D);let me=await La().catch(()=>null);if(me)t(me),i(me.setup?"setup":"login");return r(!0),await se(),null}catch(me){return me.message||v("Gagal masuk.")}},le=async()=>{await nr(),location.reload()},be=(x)=>{Pn(x),we(x)},S=(x)=>{Me(x);try{localStorage.setItem("sawang-theme",x)}catch(D){}},A=(x)=>M({type:"add",prefill:x}),Y=(x)=>M({type:"edit",name:x}),V=async()=>{let x=++T.current;g({status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let D=await sr();if(x!==T.current)return;let me=D.devices||[],ve=D.subnet||n("jaringan lokal");g({devices:me,scanning:!1,statusError:!1,status:me.length?n("{count} perangkat ditemukan di {subnet}.",{count:me.length,subnet:ve}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:ve})})}catch(D){if(x!==T.current)return;g({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(D.message||v("tidak ada keterangan"))})})}},_e=()=>{M({type:"scan"}),V()},Ue=()=>{if(L&&L.type==="add"&&L.fromScan){M({type:"scan"});return}M(null)},_t=(x,D)=>{let me=oe.current.get(x);if(oe.current.delete(x),me!==void 0)oe.current.set(D,me);if(h((ve)=>ve.map((pe)=>pe.name===x?{id:pe.id,name:D}:pe)),w((ve)=>{let pe=new Set(ve.ptz),Ae=new Set(ve.diag),dt=Object.assign({},ve.vendor),ct=Object.assign({},ve.serial);if(pe.delete(x))pe.add(D);if(Ae.delete(x))Ae.add(D);if(x in dt)dt[D]=dt[x],delete dt[x];if(x in ct)ct[D]=ct[x],delete ct[x];return{ptz:pe,diag:Ae,vendor:dt,serial:ct}}),se(),ue.current.type==="cam"&&ue.current.name===x){let ve=location.hash.indexOf("?"),pe=ve>=0?location.hash.slice(ve):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${D}${pe}`),k(Ka())}},Yr=async()=>{if(ue.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),k({type:"live"});await se(),te()},Va=async(x)=>{try{if(await cr(x),xe(n("Kamera {name} dihapus",{name:x})),oe.current.delete(x),h((D)=>D.filter((me)=>me.name!==x)),w((D)=>{let me=new Set(D.ptz),ve=new Set(D.diag),pe=Object.assign({},D.vendor),Ae=Object.assign({},D.serial);return me.delete(x),ve.delete(x),delete pe[x],delete Ae[x],{ptz:me,diag:ve,vendor:pe,serial:Ae}}),ue.current.type==="cam"&&ue.current.name===x)history.replaceState(null,"",location.pathname+location.search),k({type:"live"});te()}catch(D){xe(n("Gagal menghapus kamera: {reason}",{reason:n(D.message||v("tidak ada keterangan"))}))}},Xr=rt(()=>({toast:xe,askConfirm:fe}),[xe,fe]),za=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let qa=Ee`<${Hr} branding=${G} contentOnly=${a} />`;if(!a)return Ee`<${De}>
      ${qa}
      <${Fn} mode=${o} onAuth=${ce} branding=${G} onToggleLang=${()=>be(Xe()==="en"?"id":"en")} />
    <//>`;let lt=_.type==="cam"?d.find((x)=>x.name===_.name):void 0,Tt=d.map((x)=>x.name),Wa={};for(let x of Tt)Wa[x]=!0;let ut=null;if(_.type==="settings")ut=Ee`<${Jr}
      tab=${_.tab}
      streams=${Tt}
      branding=${G}
      theme=${ke}
      auth=${za}
      updateSupported=${de}
      updateBadge=${he}
      onRecordingSaved=${()=>{te(),J((x)=>x+1)}}
      onBrandingSaved=${(x)=>N(Be(x))}
      onTheme=${S}
      onLang=${be}
      onPasswordSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`;else if(_.type==="rec")ut=Ee`<${Ir}
      streams=${Tt}
      streamsReady=${P}
      initialCamera=${_.camera||""}
      initialDate=${_.date||""}
      initialPosition=${_.position}
      recVersion=${j}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(_.type==="cam"){if(lt)ut=Ee`<${Dr}
        key=${lt.id}
        camera=${lt}
        hasPtz=${c.ptz.has(lt.name)}
        hasDiag=${c.diag.has(lt.name)}
        paused=${X}
        streams=${Tt}
        initialDate=${_.date||""}
      initialPosition=${_.position}
        recStatus=${m}
        refreshStatus=${te}
        recVersion=${j}
        onBack=${()=>{location.hash=""}}
        onEdit=${Y}
        onDelete=${Va}
      />`}else ut=Ee`<${De}>
      ${G.label&&Ee`<h2 class="live-label"><${Z} name="location" /><span>${G.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((x)=>Ee`<${Zt}
            key=${x.id}
            camera=${x}
            hasPtz=${c.ptz.has(x.name)}
            hasDiag=${c.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${X}
            onOpen=${(D)=>{location.hash=`#/cam/${D}`}}
            onEdit=${Y}
            onDelete=${Va}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!P||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${_e}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>A()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Ee`<${ge.Provider} value=${Xr}>
    ${qa}
    <${Gn} />
    <div class="app-shell">
      <${jn}
        empty=${P&&d.length===0}
        routeType=${_.type}
        brandName=${G.name}
        brandLabel=${G.label}
        onHome=${()=>{location.hash=""}}
        onScan=${_e}
        onAdd=${()=>A()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${he}
        canLogout=${za.protected}
        onLogout=${le}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!b}>${n(b)}</div>
        ${ut}
      </div>
    ${L&&L.type==="scan"&&Ee`<${Nr}
      scan=${I}
      onScan=${V}
      onClose=${()=>M(null)}
      onAdd=${(x)=>M({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${L&&(L.type==="add"||L.type==="edit")&&Ee`<${Er}
      key=${L.type==="edit"?`edit:${L.name}`:"add"}
      mode=${L.type==="edit"?"edit":"add"}
      editName=${L.type==="edit"?L.name:void 0}
      editMeta=${L.type==="edit"?{vendor:c.vendor[L.name]||"",serial:c.serial[L.name]||""}:void 0}
      prefill=${L.type==="add"?L.prefill:void 0}
      streams=${Wa}
      onClose=${Ue}
      onSaved=${async(x)=>{M(null),await Yr(x)}}
      onRenamed=${_t}
    />`}
    ${E&&Ee`<${In}
      title=${E.title}
      body=${E.body}
      okText=${E.ok}
      onClose=${O}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!U}>${U}</div>
    </div>
  <//>`}function Ki(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}Ki();var Zr=document.getElementById("root");if(Zr)sn(Ee`<${Gi} />`,Zr);})();
