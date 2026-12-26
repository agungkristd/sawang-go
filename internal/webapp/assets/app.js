(()=>{var ae,Ga,Wr,Ne,na,Tt,Ka,$t,za,oa,ra,Va,ut=Symbol.for("pv"),St={},Pt=[],qr=/^m(i|n|o|s|text|space)$/,Wa=Array.isArray,sa=Pt.slice,We=Object.assign;function Ve(e){e&&e.parentNode&&e.remove()}function W(e,t,a){var i,o,r,s={},l=arguments.length;for(r in t)r=="key"?i=t[r]:r=="ref"&&typeof e!="function"?o=t[r]:s[r]=t[r];return l>2&&(s.children=l>3?sa.call(arguments,2):a),et(e,s,i,o,null)}function et(e,t,a,i,o){var r={type:e,props:t,key:a,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ut,__v:o||++Ga,__i:-1,__u:0};return!o&&ae.vnode&&ae.vnode(r),r}function Me(e){return e.children}function wt(e,t){this.props=e,this.context=t,this.__g=0}function qe(e,t){if(t!=null){for(var a;t<e.__k.length;t++)if((a=e.__k[t])&&a.__e)return a.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&qe(e.__,e.__i+1)}function ia(e){(8&e.__g||(e.__g|=8,Ne.push(e),Tt++))&&na==ae.debounceRendering||((na=ae.debounceRendering)||queueMicrotask)(qa)}function qa(){try{for(var e,t,a,i,o,r,s,l=1;Ne.length;)if(ae.__k&&ae.__k(),Ne.length>l&&Ne.sort(Ka),e=Ne.shift(),l=Ne.length,e&&8&e.__g&&(o=e.__P)&&(i=(t=e.__v).__e,r=[],s=[],(a=We({constructor:ut},t)).__v=t.__v+1,ae.vnode&&ae.vnode(a),la(o,a,t,e.__n,o.namespaceURI,32&t.__u?[i]:null,r,i||qe(t),32&t.__u,s),a.__v=t.__v,a.__.__k[a.__i]=a,Xa(r,a,s),t.__=t.__e=null,a.__e!=i))for(;(a=a.__)&&a.__c&&!a.props.__P;)a.__e=null,a.__k.some(function(d){return d&&(a.__e=d.__e)})}finally{(Tt=Ne.length)&&(na||queueMicrotask)(qa)}}function Ja(e,t,a,i,o,r,s,l,d,g,c){var w,m,u,p,f,h,S,_=i.__k||Pt;for(Wa(t)||(t=[t]),d=Jr(a,t,_,d,h=t.length),w=0;w<h;w++)(u=a.__k[w])!=null&&(m=~u.__i&&_[u.__i]||St,u.__i=w,S=la(e,u,m,o,r,s,l,d,g,c),p=u.__e,(m.ref!=u.ref||8&m.__u)&&(m.ref&&ua(m.ref,null,u,m),u.ref&&c.push(u.ref,u.__c||p,u)),f=f||p,!(4&u.__u)||u.__v&&d&&d==m.__e&&typeof u.type=="function"?typeof u.type=="function"&&S!==void 0?d=S:p&&(d=p.nextSibling):d=Za(u,d,e,!m.__v),m.__&&(m.__=m.__e=null),u.__u&=-21);return a.__e=f,d}function Jr(e,t,a,i,o){var r,s,l,d,g,c,w,m,u,p=a.length,f=p,h=0,S=0,_=e.__k=Array(o);for(r=0;r<o;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[r]=et(null,s):Wa(s)?s=_[r]=et(Me,{children:s}):s.constructor===ut&&s.__b?s=_[r]=et(s.type,s.props,s.key,s.ref,s.__v):_[r]=s,d=r+h,s.__=e,s.__b=e.__b+1,l=null,~(g=s.__i=Zr(s,a,d,f))&&(f--,(l=a[g])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,g==d-1?h--:g==d+1?h++:g!=d&&(g>d?h--:h++,S=1)):(~g||(o>p?h--:o<p&&h++),typeof s.type!="function"&&(s.__u|=4))):_[r]=null;if(S){for(c=[],w=[],r=0;r<o;r++)if((s=_[r])&&16&s.__u){for(h=0,m=c.length;h<m;)c[u=h+m>>1]<s.__i?h=u+1:m=u;c[h]=s.__i,w[r]=h+1}for(h=c.length;r--;)w[r]&&(w[r]==h?h--:_[r].__u|=4)}if(f)for(r=0;r<p;r++)!(l=a[r])||2&l.__u||(l.__e==i&&(i=qe(l)),da(l,l));return i}function Za(e,t,a,i){var o,r,s,l,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(r=0;r<o.length;r++)(s=o[r])&&(s.__=e,t=Za(s,t,a,!1));return t}for(t&&!t.parentNode&&(t=qe(e))&&!t.parentNode&&(t=null),l=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(l!=d&&(!i&&a.moveBefore&&l.parentNode?a.moveBefore(l,t):a.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Zr(e,t,a,i){var o,{key:r,type:s}=e,l=t[a],d=l&&!(2&l.__u);if(l===null&&r==null||d&&r==l.key&&s==l.type)return a;if(i>(d?1:0)){for(o=a-1;o>=0;o--)if((l=t[o])&&!(2&l.__u)&&r==l.key&&s==l.type)return o;for(o=a+1;o<t.length;o++)if((l=t[o])&&!(2&l.__u)&&r==l.key&&s==l.type)return o}return-1}function Fa(e,t,a){a==null&&(a=""),t[0]=="-"?e.setProperty(t,a):e[t]=a}function yt(e,t,a,i,o){var r,s;if(t=="style")if(typeof a=="string")e.style.cssText=a;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)a&&t in a||Fa(e.style,t);if(a)for(t in a)i&&a[t]===i[t]||Fa(e.style,t,a[t])}else if(t[0]=="o"&&t[1]=="n")typeof a!="function"&&(a=null),(e.__e||(e.__e={}))[t]=a,a&&typeof i=="function"||(s=ra[t]||(ra[t]=Yr(t)),(e.__a||(e.__a={}))[t]=oa,r=t!=(t=t.replace(za,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),a?e.addEventListener(t,s,r):e.removeEventListener(t,s,r));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=a==null?"":a)}catch(l){}if(typeof a=="function")return;a==null||a===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&a==1?"":a)}}function Yr(e){return function(t){var a=this.__e;if(a){if(a=a[e],t[$t]==null)t[$t]=oa++;else if(t[$t]<this.__a[e])return;return a(ae.event?ae.event(t):t)}}}function la(e,t,a,i,o,r,s,l,d,g){var c,w,m,u,p,f,h,S,_,R,P,O,C,L,k,T,M,U,N=t.type;if(t.constructor!==ut)return null;128&a.__u&&(d=32&a.__u,c=a.__c.__z)&&(t.__u|=d,w=r=[],c.nodeType==8?l=_t(c,r):r.push(c),l=r[0]||l),(c=ae.__b)&&c(t);e:if(typeof N=="function"){m=s.length;try{if(S=t.props,_=(c=N.prototype)&&c.render,R=(c=N.contextType)&&i[c.__c],P=c?R?R.props.value:c.__:i,(u=a.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(_?t.__c=u=new N(S,P):(t.__c=u=new wt(S,P),u.constructor=N,u.render=Qr),R&&R.sub(u),u.state||(u.state={}),u.__n=i,u.__g|=8,u.__h=[],u.__k=[]),_&&(u.__s||(u.__s=u.state),N.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=We({},u.__s)),We(u.__s,N.getDerivedStateFromProps(S,u.__s)))),p=u.props,f=u.state,u.__v=t,a.__c){if(S!==p&&_&&!N.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(S,P),t.__v==a.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(S,u.__s,P)===!1){t.__v!=a.__v&&(u.props=S,u.state=u.__s,u.__g&=-9),t.__e=a.__e,t.__k=a.__k,t.__k.some(function(q){q&&(q.__=t)}),Pt.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&s.push(u),l=qe(a);break e}u.componentWillUpdate&&u.componentWillUpdate(S,u.__s,P),_&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(p,f,h)})}else _&&!N.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),_&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=P,u.props=S,u.__P=e,u.__g&=-5,O=ae.__r,C=_?1:25;do u.__g&=-9,O&&O(t),c=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--C);_&&(Pt.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(i=We({},i,u.getChildContext())),_&&a.__c&&u.getSnapshotBeforeUpdate&&(h=u.getSnapshotBeforeUpdate(p,f)),L=c&&c.type===Me&&c.key==null?c.props.children:c,S.__P&&(c=l,o=(e=S.__P).namespaceURI,d=r=null,a.props&&a.props.__P!=e&&(a.__k.some(function(q){q&&da(q,q)}),a.__k=null),l=a.__k&&qe(a,0)),l=Ja(e,L,t,a,i,o,r,s,l,d,g),S.__P&&(t.__e=null,l=c),t.__u&=-161,w&&w.some(Ve),u.__h.length&&s.push(u),1&u.__g&&(u.__g&=-4)}catch(q){if(s.length=m,t.__v=null,d||r)if(q&&q.then){if(t.__u|=128|d,r){for(~(M=r.indexOf(l||void 0))||(M=r.length);(U=r[M-1])&&U.nodeType==8;)M--;for(;M<r.length;M++)if(U=r[M])if(r[M]=null,k){if(U==T)break}else{if(U.nodeType!=8)break;U.data.startsWith("$s")&&(T=_t(k=U))}}if(!k){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;k=l}(c=_t(k=t.__c.__z||(t.__c.__z=k)))?(t.__e=k,l=c):t.__e=l,l=l&&l.nextSibling}else r&&r.some(Ve);else t.__e=a.__e;t.__k||(t.__k=a.__k||[]),t.__k.some(function(D){D&&(D.__=t)}),q&&q.then||Ya(t),(c=a.__c)&&c.__v!=t&&((t.__c=c).__v=t),ae.__e(q,t,a)}}else l=t.__e=Xr(a.__e,t,a,i,o,r,s,d,g,e);return(c=ae.diffed)&&c(t),l}function _t(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var a=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))a++;else if(e.data.startsWith("/$s")&&!--a)return e}t&&t.push(e)}}function Ya(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Ya))}function Xa(e,t,a){for(var i=0;i<a.length;)ua(a[i++],a[i++],a[i++]);ae.__c&&ae.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(r){r.call(o)})}catch(r){ae.__e(r,o.__v)}})}function Xr(e,t,a,i,o,r,s,l,d,g){var c,w,m,u,p,f,h,S,_=a.props||St,{props:R,type:P}=t;if(P=="svg"?o="http://www.w3.org/2000/svg":P=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((p=r[c])&&(P?p.localName==P:p.nodeType==3)){e=p,r[c]=null;break}}if(!e){if(S=g.ownerDocument||document,!P)return S.createTextNode(R);e=S.createElementNS(o,P,R.is?R:g),l&&(ae.__m&&ae.__m(t,r),l=!1),r=null}if(P){if(g=P=="template"&&e.content||e,r=P=="textarea"&&R.defaultValue!=null?null:r&&sa.call(g.childNodes),!l&&r)for(_={},c=0;c<e.attributes.length;c++)_[(p=e.attributes[c]).name]=p.value;for(c in _)p=_[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in R)||c=="value"&&("defaultValue"in R)||c=="checked"&&("defaultChecked"in R)||yt(e,c,null,p,o);for(c in R)p=R[c],c=="children"?u=p:c=="dangerouslySetInnerHTML"?w=p:c=="value"?f=p:c=="checked"?h=p:l&&typeof p!="function"||_[c]===p||yt(e,c,p,_[c],o);w?(l||m&&(w.__html==m.__html||w.__html==e.innerHTML)||(e.innerHTML=w.__html),t.__k=[]):(m&&(e.textContent=""),(P=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&qr.test(P))&&(o="http://www.w3.org/1999/xhtml"),Ja(g,u,t,a,i,o,r,s,r?r[0]:a.__k&&qe(a,0),l,d),r&&r.some(Ve)),l&&P!="textarea"||(c="value",P=="progress"&&f==null?e.removeAttribute(c):f==null||f===e[c]&&(P!="progress"||f)||yt(e,c,f,_[c],o),c="checked",h!=null&&h!=e[c]&&yt(e,c,h,_[c],o))}else _===R||l&&e.data==R||(e.data=R);return e}function ua(e,t,a,i){try{typeof e=="function"?t?t.__x=e(t)||1:i&&(i=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){ae.__e(o,a)}}function da(e,t,a){var i,o,r,s;if(ae.unmount&&ae.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||ua(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(l){ae.__e(l,t)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&da(i[s],t,typeof e.type!="function"||a&&!e.props.__P);a||((i=e.__c)&&(i=i.__z)&&(o=_t(i,r=[]))&&(i==e.__e&&r.some(Ve),Ve(o),Ve(i)),Ve(e.__e)),e.__e=e.__c=e.__=null}function Qr(e,t,a){return this.constructor(e,a)}function Qa(e,t){var a,i,o,r;ae.__&&ae.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(a=e&&32&e.__u)?null:t.__k,t.__k=et(Me,{children:[e]}),o=[],r=[],la(t,t.__k,i||St,St,t.namespaceURI,i?null:t.firstChild?sa.call(t.childNodes):null,o,i?i.__e:t.firstChild,a,r),Xa(o,t.__k,r),t.__k.props.children=null}function en(e){function t(a){var i,o;return this.getChildContext||(i=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(s){s.__g|=4,ia(s)})},this.sub=function(r){i.add(r);var s=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),s&&s.call(r)}}),a.children}return t.__c="__cC"+Va++,t.__=e,t.Provider=(t.Consumer=function(a,i){return a.children(i)}).contextType=t,t}function ei(e){return e.children}function tn(e,t){return et(ei,{__P:t,children:e})}ae={__e:function(e,t,a,i){for(var o,r,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(r=o.constructor)&&r.getDerivedStateFromError)&&o.setState(r.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,i||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(l){e=l}}throw Tt=0,e}},Ga=0,Wr=function(e){return e!=null&&e.constructor===ut},wt.prototype.setState=function(e,t){var a=this.__s;a&&a!=this.state||(a=this.__s=We({},this.state)),typeof e=="function"&&(e=e(We({},a),this.props)),e&&(We(a,e),this.__v&&(t&&this.__k.push(t),ia(this)))},wt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ia(this))},wt.prototype.render=Me,Ne=[],Tt=0,Ka=function(e,t){return e.__v.__b-t.__v.__b},$t=Symbol(),za=/(PointerCapture)$|Capture$/i,oa=0,ra={},Va=0;var dn,$e,an,ca=Object.is,ct=0,cn=[],xt=[],be=ae,{__r:nn,diffed:rn,__c:on,unmount:sn}=be;function Ct(e){var t=dn++;be.__h&&be.__h($e,t,ct||e),ct=0;var a=$e.__H||($e.__H={__:[],__h:[]});return a.__[t]||(a.__[t]={})}function b(e){return ct=1,ti(gn,e)}function ti(e,t,a){var i,o=Ct(2);return o.t=e,o.__c||(o.__=[a?a(t):gn(void 0,t),function(r){var s=(o.__N||o.__)[0],l=o.t(s,r);ca(s,l)||(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(i=$e.shouldComponentUpdate,function(r,s,l){var d=this.__H;if(!d)return!0;var g=!1,c=this.props!=r;if(d.__.some(function(m){m.__N&&(g=!0,ca(m.__[0],m.__N[0])||(c=!0))}),i){var w=i.call(this,r,s,l);return g?w||c:w}return!g||c}))),o.__}function B(e,t){var a=Ct(3);!be.__s&&pn(a.__H,t)&&(a.__P=!0,a.__=e,a.u=t,$e.__H.__h.push(a))}function K(e){return ct=5,tt(function(){return{current:e}},[])}function tt(e,t){var a=Ct(7);return pn(a.__H,t)&&(a.__=e(),a.__H=t),a.__}function mt(e,t){return ct=8,tt(function(){return e},t)}function he(e){var t=$e.context[e.__c],a=Ct(9);return a.c=e,t?(a.__==null&&(a.__=!0,t.sub($e)),t.props.value):e.__}function mn(e){for(var t,a=[],i=function(){try{dt(t)}catch(o){e?be.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},a.push(t))}};t=xt.shift();)i();xt=a}function ai(){var e;do for(mn(1);e=cn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(dt),t.__h.some(ma),t.__h=[]}catch(a){t.__h=[],be.__e(a,e.__v)}}while(xt.length)}be.__k=mn,be.__r=function(e){nn&&nn(e);var t=e.__c,a=t.__H;a&&($e==t?t.__h=[]:(a.__h.some(dt),a.__h.some(ma)),a.__h=[],a.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),$e=t,dn=0},be.diffed=function(e){rn&&rn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&un(cn.push(t)),t.__H.__.some(function(a){a.u&&(a.__H=a.u)})),$e=null},be.__c=function(e,t){t.some(function(a){try{a.__h.some(dt),a.__h=a.__h.filter(function(i){return!i.__||ma(i)})}catch(i){a.__h=[function(){throw i}]}}),on&&on(e,t)},be.unmount=function(e){sn&&sn(e);var t,a,i=e.__c;i&&i.__H&&(i.__H.__.some(function(o){try{if(o.__P&&o.__c){if(a===void 0){for(a=e.__;a&&(!a.__c||!a.__c.__P);)a=a.__;a=a&&a.__c}o.__P=a,un(xt.push(o))}else dt(o)}catch(r){t=r}}),i.__H=void 0,t&&be.__e(t,i.__v))};var ln=typeof requestAnimationFrame=="function";function ni(e){var t=function(){clearTimeout(a),ln&&cancelAnimationFrame(i),setTimeout(e)},a=setTimeout(t,35),i=ln&&requestAnimationFrame(t)}function un(e){e!=1&&an==be.requestAnimationFrame||((an=be.requestAnimationFrame)||ni)(ai)}function dt(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function ma(e){e.__c=e.__()}function pn(e,t){return!e||e.length!=t.length||t.some(function(a,i){return!ca(a,e[i])})}function gn(e,t){return typeof t=="function"?t(e):t}var fn=function(e,t,a,i){var o;t[0]=0;for(var r=1;r<t.length;r++){var s=t[r++],l=t[r]?(t[0]|=s?1:2,a[t[r++]]):t[++r];s===3?i[0]=l:s===4?i[1]=Object.assign(i[1]||{},l):s===5?(i[1]=i[1]||{})[t[++r]]=l:s===6?i[1][t[++r]]+=l+"":s?(o=e.apply(l,fn(e,l,a,["",null])),i.push(o),l[0]?t[0]|=2:(t[r-2]=0,t[r]=o)):i.push(l)}return i},hn=new Map;function V(e){var t=hn.get(this);return t||(t=new Map,hn.set(this,t)),(t=fn(this,t.get(e)||(t.set(e,t=function(a){for(var i,o,r=1,s="",l="",d=[0],g=function(m){r===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):r===3&&(m||s)?(d.push(3,m,s),r=2):r===2&&s==="..."&&m?d.push(4,m,0):r===2&&s&&!m?d.push(5,0,!0,s):r>=5&&((s||!m&&r===5)&&(d.push(r,0,s,o),r=6),m&&(d.push(r,m,0,o),r=6)),s=""},c=0;c<a.length;c++){c&&(r===1&&g(),g(c));for(var w=0;w<a[c].length;w++)i=a[c][w],r===1?i==="<"?(g(),d=[d],r=3):s+=i:r===4?s==="--"&&i===">"?(r=1,s=""):s=i+s[0]:l?i===l?l="":s+=i:i==='"'||i==="'"?l=i:i===">"?(g(),r=1):r&&(i==="="?(r=5,o=s,s=""):i==="/"&&(r<5||a[c][w+1]===">")?(g(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(g(),r=2):s+=i),r===3&&s==="!--"&&(r=4,d=d[0])}return g(),d}(e)),t),arguments,[])).length>1?t:t[0]}var me=en({toast:()=>{},askConfirm:async()=>!1});var pt={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.":"Used when opening Sawang through the tunnel. After a change, every device that signed in through the tunnel must sign in again.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Alamat ini tidak dikenal. Buka Sawang lewat alamat IP-nya.":"This address is not known. Open Sawang by its IP address.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Halaman {page}":"Page {page}","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Ke halaman":"Go to page","Zona waktu tidak valid.":"The timezone is not valid.","Memuat ulang…":"Reloading…","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var bn="sawang-lang";function ri(){try{return localStorage.getItem(bn)==="en"?"en":"id"}catch(e){return"id"}}var gt=ri();function kn(){if(typeof document<"u")document.documentElement.lang=gt}kn();var Je=()=>gt,Et=()=>gt==="en"?"en-GB":"id-ID";function vn(e){gt=e,kn();try{localStorage.setItem(bn,e)}catch(t){}}var yn=(e,t)=>e.replace(/\{(\w+)\}/g,(a,i)=>(i in t)?String(t[i]):a),pa=null;function ii(e){if(!pa)pa=Object.keys(pt).filter((t)=>t.indexOf("{")>=0).map((t)=>{let a=[],i=t.split(/\{(\w+)\}/).map((o,r)=>{if(r%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return a.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:a,en:pt[t]}});for(let t of pa){let a=e.match(t.re);if(!a)continue;let i={};return t.names.forEach((o,r)=>{i[o]=a[r+1]}),yn(t.en,i)}return null}function n(e,t){let a=e;if(gt==="en"&&e)a=(Object.prototype.hasOwnProperty.call(pt,e)?pt[e]:null)||(t?null:ii(e))||e;return t?yn(a,t):a}var y=(e)=>e;var G=V.bind(W),Mt="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Se(e=new Date){let t=(a)=>String(a).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Ae(e){let t=new Date(e),a=(i)=>String(i).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}function Pe(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function Sn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function ht(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Rt(e){let t=e,a=t.requestFullscreen||t.webkitRequestFullscreen;if(a){try{Sn(a.call(t))}catch(r){}return}let o=t.tagName==="VIDEO"?t:t.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(r){}}function Lt(){let e=document,t=e.exitFullscreen||e.webkitExitFullscreen;if(!t)return;try{Sn(t.call(e))}catch(a){}}var $n={brand:G`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:G`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:G`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:G`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:G`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:G`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:G`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:G`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:G`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},wn={soundOff:G`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:G`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function J({name:e}){if($n[e])return $n[e];if(wn[e])return wn[e];return null}function Pn({onToggle:e}){let t=Je()==="en";return G`<button
    type="button"
    class="lang-toggle"
    lang=${t?"id":"en"}
    aria-label=${t?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${t?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${t?"":"on"}>ID</span><span class=${t?"on":""}>EN</span>
  </button>`}function Bt(){return G`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var Ze=[],_n=!1,oi='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function xn(e){if(!e)return[];return Array.from(e.querySelectorAll(oi)).filter((t)=>t.getClientRects().length>0&&!t.hasAttribute("hidden"))}function si(){if(_n)return;_n=!0,document.addEventListener("keydown",(e)=>{if(!Ze.length)return;let t=Ze[Ze.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),t&&t.onClose)t.onClose();return}if(e.key!=="Tab"||!t.card)return;let a=xn(t.card);if(!a.length){e.preventDefault(),t.card.focus();return}let i=a[0],o=a[a.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!t.card.contains(r)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(r===o||!t.card.contains(r)))e.preventDefault(),i.focus()},!0)}function Ye({onClose:e,className:t,labelledBy:a,children:i}){let o=K(e);o.current=e;let r=K(null);return B(()=>{si();let s=document.activeElement,l={onClose:()=>o.current&&o.current(),card:r.current};Ze.push(l),document.body.classList.add("modal-open");let d=r.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let g=xn(d)[0];if(g)g.focus();else d.focus()}return()=>{let g=Ze.indexOf(l);if(g>=0)Ze.splice(g,1);if(!Ze.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),G`<div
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
  </div>`}function at({value:e,options:t,onChange:a,invalid:i,ariaLabel:o}){let[r,s]=b(!1),l=K(null),d=K(null),g=K(null),c=t.find((m)=>m.value===e)||t[0]||{value:"",label:""};return B(()=>{if(!r)return;let m=l.current,u=(h)=>{if(m&&!m.contains(h.target))s(!1)},p=(h)=>{if(h.key==="Escape"){if(s(!1),h.stopPropagation(),g.current)g.current.focus()}};document.addEventListener(Mt,u),document.addEventListener("keydown",p,!0);let f=d.current;if(f){let h=f.querySelector(".select-opt.active")||f.querySelector(".select-opt");if(h)h.focus()}return()=>{document.removeEventListener(Mt,u),document.removeEventListener("keydown",p,!0)}},[r]),G`<div class="select-field" ref=${l} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let u=d.current;if(!u)return;let p=Array.from(u.querySelectorAll(".select-opt"));if(!p.length)return;let f=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(f+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(f-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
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
      <span class="select-caret" aria-hidden="true"><${J} name="chevron" /></span>
    </button>
    ${r&&G`<ul class="select-menu" role="listbox" ref=${d}>
      ${t.map((m)=>G`<li key=${m.value}>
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
  </div>`}var Tn=[y("Januari"),y("Februari"),y("Maret"),y("April"),y("Mei"),y("Juni"),y("Juli"),y("Agustus"),y("September"),y("Oktober"),y("November"),y("Desember")],li=[y("Min"),y("Sen"),y("Sel"),y("Rab"),y("Kam"),y("Jum"),y("Sab")];function At({value:e,onChange:t,ariaLabel:a,days:i}){let[o,r]=b(!1),[s,l]=b(new Date),[d,g]=b({left:8,top:8}),c=K(null),w=K(null),m=K(null),u=(C)=>{let[L,k,T]=C.split("-");return`${T}/${k}/${L}`},p=()=>{if(o){r(!1);return}if(e){let[U,N]=e.split("-").map(Number);l(new Date(U,N-1,1))}else l(new Date);let C=m.current.getBoundingClientRect(),L=268,k=Math.min(Math.max(8,C.left),window.innerWidth-L-8),T=320,M=C.bottom+6+T>window.innerHeight-8?Math.max(8,C.top-T-6):C.bottom+6;g({left:k,top:M}),r(!0)},f=(C)=>{if(r(!1),t)t(C)};B(()=>{if(!o)return;let C=(k)=>{let T=c.current,M=w.current;if(T&&T.contains(k.target))return;if(M&&M.contains(k.target))return;r(!1)},L=(k)=>{if(k.key==="Escape")r(!1),k.stopPropagation()};return document.addEventListener(Mt,C),document.addEventListener("keydown",L,!0),()=>{document.removeEventListener(Mt,C),document.removeEventListener("keydown",L,!0)}},[o]);let h=s.getFullYear(),S=s.getMonth(),_=new Date(h,S,1).getDay(),R=new Date(h,S+1,0).getDate(),P=Se(),O=[];for(let C=0;C<_;C++)O.push(G`<span key=${"e"+C}></span>`);for(let C=1;C<=R;C++){let L=`${h}-${String(S+1).padStart(2,"0")}-${String(C).padStart(2,"0")}`;O.push(G`<button
      key=${L}
      type="button"
      class=${"date-day"+(L===P?" today":"")+(L===e?" selected":"")+(i?i.indexOf(L)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${C} ${n(Tn[S])} ${h}`+(i&&i.indexOf(L)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${L===e?"date":null}
      onClick=${()=>f(L)}
    >
      ${String(C)}
    </button>`)}return G`<div class="date-field" ref=${c}>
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
      <${J} name="calendar" />
    </button>
    ${o&&tn(G`<div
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
            onClick=${()=>l(new Date(h,S-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(Tn[S])} ${h}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>l(new Date(h,S+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${li.map((C)=>G`<span key=${C} class="date-dow">${n(C)}</span>`)}
          ${O}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>f(Se())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function Cn({title:e,body:t,okText:a,onClose:i}){return G`<${Ye} onClose=${()=>i(!1)} labelledBy="confirmTitle">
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
  <//>`}var It={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},ft="#EFF1EE",ga=2097152,ha=24,fa=40;function xe(e){let t=e||{};return{name:(t.name||It.name).trim()||It.name,label:(t.label||"").trim(),backgroundColor:(t.backgroundColor||"").trim(),hasImage:!!t.hasImage,imageVersion:t.imageVersion||""}}function ui(e){let t=xe(e);return t.label?`${t.name} · ${t.label}`:t.name}function ba(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function En(e){let t=xe(e),a=t.backgroundColor?[`--brand-bg-color:${t.backgroundColor}`]:[],i=ba(t);if(i)a.push(`--brand-bg-image:url("${i}")`);return a.join(";")}function Dt(e,t,a){let i=document.querySelector(`meta[${e}="${t}"]`);if(i)i.setAttribute("content",a)}function Mn(e){let t=xe(e),a=ui(t);document.title=a,Dt("name","apple-mobile-web-app-title",t.name),Dt("property","og:site_name",t.name),Dt("property","og:title",n("{title} — Pantau kamera rumah",{title:a})),Dt("name","twitter:title",n("{title} — Pantau kamera rumah",{title:a}))}function di(e){return new Promise((t,a)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>a(Error(y("Gambar tidak bisa dibaca."))),i.src=e})}function ci(e,t){return new Promise((a)=>{if(typeof e.toBlob!=="function"){a(null);return}e.toBlob((i)=>a(i),"image/jpeg",t)})}async function Rn(e,t){let a=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(a)&&!((!a||a==="application/octet-stream")&&i))throw Error(y("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(y("Gambar kosong."));let o=URL.createObjectURL(e);try{let r=await di(o),s=r.naturalWidth||r.width,l=r.naturalHeight||r.height;if(!s||!l)throw Error(y("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),g=d.getContext("2d");if(!g){if(e.size<=ga)return e;throw Error(y("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,l));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(l*c));let w=/^#[0-9A-Fa-f]{6}$/.test(t)?t:ft;g.fillStyle=w,g.fillRect(0,0,d.width,d.height),g.drawImage(r,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let u=await ci(d,m);if(u&&u.size>0&&u.size<=ga)return u}if(e.size<=ga)return e;throw Error(y("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var Ln=V.bind(W);function Bn({mode:e,onAuth:t,branding:a,onToggleLang:i}){let o=xe(a),[r,s]=b(""),[l,d]=b(""),[g,c]=b(!1),[w,m]=b(""),[u,p]=b(!1),f=K(null);B(()=>{if(s(""),d(""),c(!1),m(""),f.current)f.current.focus()},[e]);let h=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(y("Kata sandi minimal 6 karakter."));return}if(r!==l){m(y("Kata sandi tidak sama."));return}}else if(!r){m(y("Kata sandi belum diisi."));return}p(!0);try{let R=await t(e,r);if(R)m(R||y("Gagal masuk."))}finally{p(!1)}},S=e==="setup";return Ln`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${h}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&Ln`<span class="brand-label">${o.label}</span>`}
        </span>
        <${Pn} onToggle=${i} />
      </div>
      <h2 id="authTitle">${S?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${S?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${f}
            id="authPass"
            name="password"
            type=${g?"text":"password"}
            autocomplete=${S?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(_)=>s(_.currentTarget.value)}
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
            <${Bt} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!S}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${l}
          onInput=${(_)=>d(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${u}>
        ${S?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(w)}</p>
    </form>
  </div>`}var Ut=V.bind(W);function An({empty:e,routeType:t,brandName:a,brandLabel:i,onHome:o,onScan:r,onAdd:s,onRecordings:l,onSettings:d,updateBadge:g,canLogout:c,onLogout:w}){let[m,u]=b(!1);B(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let _=(R)=>{if(R.key==="Escape")u(!1)};return document.addEventListener("keydown",_),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",_)}},[m]),B(()=>{if(typeof window>"u"||typeof document>"u")return;let _=!1,R=0,P=0,O=(k)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let T=k.touches[0];if(!T)return;if(!m&&T.clientX>24)return;_=!0,R=T.clientX,P=T.clientY},C=(k)=>{if(!_)return;_=!1;let T=k.changedTouches[0];if(!T)return;let M=T.clientX-R,U=T.clientY-P;if(Math.abs(U)>50||Math.abs(M)<Math.abs(U)*1.5)return;if(!m&&M>=60)u(!0);else if(m&&M<=-60)u(!1)},L=()=>{_=!1};return document.addEventListener("touchstart",O,{passive:!0}),document.addEventListener("touchend",C,{passive:!0}),document.addEventListener("touchcancel",L,{passive:!0}),()=>{document.removeEventListener("touchstart",O),document.removeEventListener("touchend",C),document.removeEventListener("touchcancel",L)}},[m]);let p=(_)=>()=>{u(!1),_()},f=t==="live"||t==="cam",h=t==="rec",S=i?`${a} · ${i}`:a;return Ut`<${Me}>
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
        <${J} name="menu" />
      </button>
      <div class="brand" title=${S}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${a}</h1>
          ${i&&Ut`<span class="brand-label">${i}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>u(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${S}>
          <${J} name="brand" />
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
          <${J} name="close" />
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
          <${J} name="live" />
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
          <${J} name="recordings" />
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
          <${J} name="scan" />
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
          <${J} name="add" />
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
          <${J} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${g&&Ut`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&Ut`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${p(w)}>
          <${J} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var mi=V.bind(W),pi=navigator.standalone===!0,gi=0.55,hi=96,ka=60,fi=".cam.zoomed, .ptz, .modal-backdrop, .sidebar, .date-pop, .select-menu, input";function bi(e){if(window.scrollY>0||e.closest(fi))return!1;for(let t=e;t&&t!==document.body;t=t.parentElement)if(t.scrollTop>0)return!1;return!0}function Dn(){let[e,t]=b(0),[a,i]=b(!1);if(B(()=>{if(!pi)return;let r=document.documentElement,s=null,l=0,d=(u)=>{l=u,r.style.setProperty("--pull",`${u}px`),r.classList.toggle("pulling",u>0),t(u)},g=()=>{if(s=null,l)d(0)},c=(u)=>{g();let p=u.touches[0];if(u.touches.length===1&&bi(u.target))s={x:p.clientX,y:p.clientY}},w=(u)=>{if(!s)return;let p=Math.abs(u.touches[0].clientX-s.x),f=u.touches[0].clientY-s.y;if(u.touches.length>1||!l&&(f<=0||p>f))return g();u.preventDefault(),d(Math.min(hi,Math.max(0,f*gi)))},m=()=>{if(l<ka)return g();s=null,d(ka),i(!0),location.reload()};return r.classList.add("own-pull"),document.addEventListener("touchstart",c,{passive:!0}),document.addEventListener("touchmove",w,{passive:!1}),document.addEventListener("touchend",m),document.addEventListener("touchcancel",g),()=>{g(),r.classList.remove("own-pull"),document.removeEventListener("touchstart",c),document.removeEventListener("touchmove",w),document.removeEventListener("touchend",m),document.removeEventListener("touchcancel",g)}},[]),!e)return null;let o=Math.min(1,e/ka);return mi`<div
    class=${"pull-refresh"+(o===1?" ready":"")+(a?" loading":"")}
    role="status"
    aria-label=${a?n("Memuat ulang…"):void 0}
  >
    <span style=${`opacity:${o};transform:scale(${0.6+o*0.4}) rotate(${o*270}deg)`}>
      <${J} name="update" />
    </span>
  </div>`}var ki={moov:!0,trak:!0,mdia:!0,minf:!0,stbl:!0};function Nt(e){let t=[],a=0;while(a+8<=e.length){let o=new DataView(e.buffer,e.byteOffset+a,e.length-a).getUint32(0),r=Oe(e,a+4);if(o<8||a+o>e.length)break;let s=new Uint8Array(e.subarray(a+8,a+o)),l={type:r,payload:s};if(ki[r])l.children=Nt(s);t.push(l),a+=o}return t}function Ot(e){let t=[],a=0;for(let r of e){let s=r.children?Ot(r.children):r.payload,l=new Uint8Array(8);new DataView(l.buffer).setUint32(0,s.length+8),l.set(new TextEncoder().encode(r.type),4),t.push(l,s),a+=8+s.length}let i=new Uint8Array(a),o=0;for(let r of t)i.set(r,o),o+=r.length;return i}function Oe(e,t){return String.fromCharCode(e[t],e[t+1],e[t+2],e[t+3])}function je(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],i=0;while(i+8<=e.length){let o=t.getUint32(i);if(o<8||i+o>e.length)break;a.push({type:Oe(e,i+4),start:i,size:o}),i+=o}return a}function va(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],i=0;while(i+8<=e.length){let o=t.getUint32(i);if(o<8||i+o>e.length)break;a.push({type:Oe(e,i+4),start:i,size:o}),i+=o}return a}class In{b;pos=0;constructor(e){this.b=e}bit(){let e=this.b[this.pos>>3]>>7-(this.pos&7)&1;return this.pos++,e}bits(e){let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return t}ue(){let e=0;while(this.bit()===0)e++;let t=0;for(let a=0;a<e;a++)t=t<<1|this.bit();return(1<<e)-1+t}se(){let e=this.ue();return e%2===1?(e+1)/2:-(e/2)}}function vi(e){let t=[];for(let a=0;a<e.length;a++){if(a>=2&&e[a]===3&&e[a-1]===0&&e[a-2]===0)continue;t.push(e[a])}return new Uint8Array(t)}function Un(e){if(e.length<4)return null;let t=vi(e),a=new In(t.subarray(1)),i=a.bits(8);a.bits(8),a.bits(8),a.ue();let o=1;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(i)){if(o=a.ue(),o===3)a.bit();if(a.ue(),a.ue(),a.bit(),a.bit())for(let S=0;S<(o!==3?8:12);S++){if(!a.bit())continue;let _=8,R=8,P=S<6?16:64;for(let O=0;O<P;O++){if(R!==0)R=(_+a.se()+256)%256;_=R===0?_:R}}}a.ue();let r=a.ue();if(r===0)a.ue();else if(r===1){a.bit(),a.se(),a.se();let S=a.ue();for(let _=0;_<S;_++)a.se()}a.ue(),a.bit();let s=a.ue()+1,l=a.ue()+1,d=a.bit();if(!d)a.bit();a.bit();let g=0,c=0,w=0,m=0;if(a.bit())g=a.ue(),c=a.ue(),w=a.ue(),m=a.ue();let u=o===1||o===2?2:1,p=o===1?2:1,f=s*16-(g+c)*u,h=(2-d)*l*16-(w+m)*p*(2-d);return f>0&&h>0?{width:f,height:h}:null}function Nn(e,t){let a=new DataView(e.buffer,e.byteOffset,e.byteLength),i=t==="hvc1"||t==="hev1",o={},r=8;while(r+4<=e.length){let s=a.getUint32(r);if(s===0||r+4+s>e.length)break;let l=e.slice(r+4,r+4+s),d=i?l[0]>>1&63:l[0]&31;if(i?d===33:d===7)o.sps=l;else if(i?d===34:d===8)o.pps=l;r+=4+s}return o}function On(e,t){let a=Nt(e),i=a.find((o)=>o.type==="moov");if(!i?.children)return e;for(let o of i.children){if(o.type!=="trak"||!o.children)continue;let r=o.children.find((T)=>T.type==="mdia"),s=o.children.find((T)=>T.type==="tkhd");if(!r?.children||!s)continue;let l=r.children.find((T)=>T.type==="hdlr");if(!l||Oe(l.payload,8)!=="vide")continue;let c=r.children.find((T)=>T.type==="minf")?.children?.find((T)=>T.type==="stbl")?.children?.find((T)=>T.type==="stsd");if(!c)continue;let w=c.payload;if(w.length<16)continue;let u=new DataView(w.buffer,w.byteOffset,w.byteLength).getUint32(8),p=Oe(w,12);if(p!=="avc1"&&p!=="hev1"&&p!=="hvc1"||u<86||8+u>w.length)continue;let f=w.slice(16,8+u),h=Nt(f.subarray(78)),S=null,_="";for(let T of h){if(T.type==="avcC"&&t?.sps&&t?.pps){let{sps:M,pps:U}=t,N=new Uint8Array(8+M.length+1+2+U.length);N[0]=1,N[1]=M[1],N[2]=M[2],N[3]=M[3],N[4]=255,N[5]=225,N[6]=M.length>>8&255,N[7]=M.length&255,N.set(M,8);let q=8+M.length;N[q]=1,N[q+1]=U.length>>8&255,N[q+2]=U.length&255,N.set(U,q+3),T.payload=N,S=Un(M)}if(T.type==="hvcC"&&p==="hev1"&&T.payload.length>22&&T.payload[22]>0)_="hvc1"}let R=Ot(h),P=new Uint8Array(78+R.length);if(P.set(f.subarray(0,78),0),P.set(R,78),S){let T=new DataView(P.buffer,P.byteOffset,P.byteLength);T.setUint16(24,S.width),T.setUint16(26,S.height);let M=new DataView(s.payload.buffer,s.payload.byteOffset,s.payload.byteLength);M.setUint32(s.payload.length-8,S.width*65536),M.setUint32(s.payload.length-4,S.height*65536)}let O=_||p,C=new Uint8Array(8+P.length);new DataView(C.buffer).setUint32(0,C.length),C.set(new TextEncoder().encode(O),4),C.set(P,8);let L=w.subarray(8+u),k=new Uint8Array(8+C.length+L.length);k.set(w.subarray(0,8),0),k.set(C,8),k.set(L,8+C.length),c.payload=k}return Ot(a)}function jn(e){let t={videoTrackId:null,audioTrackId:null,videoCodec:""},a=new DataView(e.buffer,e.byteOffset,e.byteLength);for(let i of je(e.subarray(8))){if(i.type!=="trak")continue;let o=8+i.start,r=e.subarray(o+8,o+i.size),s=0,l="",d="";for(let g of je(r))if(g.type==="tkhd"){let c=r[g.start+8];s=a.getUint32(o+8+g.start+(c===1?28:20))}else if(g.type==="mdia"){let c=r.subarray(g.start+8,g.start+g.size);for(let w of je(c))if(w.type==="hdlr")l=Oe(c,w.start+16);else if(w.type==="minf"){let m=c.subarray(w.start+8,w.start+w.size);for(let u of je(m)){if(u.type!=="stbl")continue;let p=m.subarray(u.start+8,u.start+u.size);for(let f of je(p))if(f.type==="stsd")d=Oe(p,f.start+20)}}}if(l==="vide")t.videoTrackId=s,t.videoCodec=d;else if(l==="soun")t.audioTrackId=s}return t}function Hn(e,t,a,i){let o=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,s=e.subarray(8);for(let c of je(s)){if(c.type!=="traf")continue;let w=s.subarray(c.start+8,c.start+c.size);for(let m of je(w))if(m.type==="tfhd")r=o.getUint32(8+c.start+8+m.start+12)}if(r!==a)return!1;let l=new DataView(t.buffer,t.byteOffset,t.byteLength),d=i==="hvc1"||i==="hev1",g=8;while(g+4<=t.length){let c=l.getUint32(g);if(c===0||g+4+c>t.length)break;let w=t[g+4],m=d?w>>1&63:w&31;if(d?m===19||m===20||m===21:m===5)return!0;g+=4+c}return!1}var yi=60,ya=(e,t)=>{let a=va(e).find((i)=>i.type===t);return a?e.subarray(a.start,a.start+a.size):null};function Fn(){let e=[],t=null,a=!1;return(i)=>{if(a)return[i];if(e.push(i),e.length===1){let r=ya(i,"moov"),s=r&&jn(r);if(!s||s.videoCodec!=="avc1")a=!0;else t=s.videoTrackId}else{let r=ya(i,"moof"),s=ya(i,"mdat");if(r&&s&&t!==null&&Hn(r,s,t,"avc1")){let l=Nn(s,"avc1");if(l.sps&&l.pps)e[0]=On(e[0],l);a=!0}else if(e.length>yi)a=!0}if(!a)return[];let o=e;return e=[],o}}var $i=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,wi=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",bt=new URLSearchParams(location.search).get("mode")||($i||!wi?"hls":"mse");function Gn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function _i(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return y("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return y("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Kn(e,t,a){let i=!1,o=!1,r=null,s=null,l=()=>{},d=setTimeout(()=>{if(!o)m(y("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},bt==="hls"?15000:12000),g=(u,p,f)=>{if(a)a(u,p,f)};g("",y("Menghubungkan"),y("Menghubungkan…"));let c=()=>{if(o||i)return;o=!0,clearTimeout(d),g("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let w=()=>{if(i)return;i=!0,clearTimeout(d);try{if(s)s.close()}catch(u){}try{if(r)r.close()}catch(u){}l()},m=(u)=>{if(i)return;i=!0,clearTimeout(d),g("error",y("Gagal"),_i(u||y("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(r)r.close()}catch(p){}l()};if(bt==="mse"){let u=t();s=new WebSocket(Gn(u)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,f=new p;e.src=URL.createObjectURL(f);let h=null,S=!1,_=0,R=[],P=Fn(),O=()=>{if(!h||h.updating||!R.length||i)return;let k=R.shift();_-=k.byteLength;try{h.appendBuffer(k)}catch(T){if(T.name==="QuotaExceededError")if(R.unshift(k),_+=k.byteLength,e.buffered.length)try{h.remove(0,Math.max(0,e.currentTime-10))}catch(U){}else m(y("Video tersendat."));else m(T.message||y("Gagal memutar video."))}},C=()=>{if(!h||h.updating||i)return;let k=e.buffered;if(!k.length)return;let T=e.currentTime-15;if(T>k.start(0)+5)try{h.remove(k.start(0),T)}catch(M){}},L=()=>{if(S||s.readyState!==1||f.readyState!=="open")return;S=!0;let k=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((T)=>p.isTypeSupported(`video/mp4; codecs="${T}"`));s.send(JSON.stringify({type:"mse",value:k.join(",")}))};l=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},f.addEventListener("sourceopen",L,{once:!0}),s.onopen=L,s.onmessage=(k)=>{if(i)return;if(typeof k.data==="string"){let T;try{T=JSON.parse(k.data)}catch(M){return}if(T.type==="error")m(T.value||y("Gagal memuat video."));else if(T.type==="mse")try{h=f.addSourceBuffer(T.value),h.mode="segments",h.addEventListener("updateend",()=>{if(i)return;let M=e.buffered;if(M.length){let U=M.end(M.length-1);if(Math.abs(e.currentTime-U)>1.5)e.currentTime=Math.max(0,U-0.2)}C(),O()}),e.play().catch(()=>{}),O()}catch(M){m(M.message||y("Browser tidak mendukung pemutaran video ini."))}}else{for(let T of P(new Uint8Array(k.data)))R.push(T),_+=T.byteLength;if(R.length>240||_>8388608)R.splice(0,Math.floor(R.length/2)),_=R.reduce((T,M)=>T+M.byteLength,0);O()}}}else if(bt==="hls")e.onerror=()=>m(y("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(t())}`,e.play().catch(()=>{}),l=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let u=t();s=new WebSocket(Gn(u)),s.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let p=typeof r.addTransceiver==="function";if(p){let f=new MediaStream,h=r.addTransceiver("video",{direction:"recvonly"});f.addTrack(h.receiver.track);let S=r.addTransceiver("audio",{direction:"recvonly"});f.addTrack(S.receiver.track),e.srcObject=f}else r.onaddstream=(f)=>{e.srcObject=f.stream};s.onopen=async()=>{try{r.onicecandidate=(h)=>{if(h.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:h.candidate.candidate}))};let f=p?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(f),s.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(f){m(y("Gagal menghubungkan."))}},s.onmessage=async(f)=>{try{let h=JSON.parse(f.data);if(h.type==="webrtc/candidate")await r.addIceCandidate({candidate:h.value,sdpMid:"0"});else if(h.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:h.value});else if(h.type==="error")m(h.value||y("Gagal memuat video."))}catch(h){}}}if(s)s.onclose=()=>m(y("Koneksi terputus.")),s.onerror=()=>m(y("Gagal menghubungkan."));return w}var Ti=V.bind(W);function jt({videoRef:e,streamKey:t,getName:a,paused:i,onState:o,retry:r,style:s,ariaLabel:l,muted:d}){let g=K(a);g.current=a;let c=K(o);c.current=o;let w=K(d!==!1);return w.current=d!==!1,B(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),B(()=>{let m=e.current;if(!m||i)return;m.muted=w.current;let u=Kn(m,()=>g.current(),(p,f,h)=>{if(c.current)c.current(p,f,h)});return()=>{u()}},[t,i,r]),Ti`<video ref=${e} autoplay playsinline style=${s} aria-label=${l}></video>`}var $a=null;function wa(e){$a=e}async function _a(e,t){return window.fetch(e,Object.assign({credentials:"same-origin"},t))}async function zn(e,t){let a=await _a(e,t);if(a.status===401&&e.indexOf("/api/auth/")!==0){if($a)$a()}return a}async function ee(e,t){let a=await zn(e,t),i={};try{i=await a.json()}catch(o){}if(!a.ok){let o=a.status===502||a.status===503||a.status===504?y("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${a.status}`,r=Error(i.error||o);throw r.status=a.status,r}return i}var Ta=()=>_a("/api/auth/status").then((e)=>e.json()),Vn=(e)=>ee("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Wn=(e)=>ee("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),qn=()=>_a("/api/auth/logout",{method:"POST"}).catch(()=>{}),Jn=(e,t,a=!1)=>ee("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:t,reset:a})}),Zn=()=>ee("/api/streams"),Yn=()=>ee("/api/meta"),Xn=()=>ee("/api/scan"),Qn=(e)=>ee("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Sa=(e)=>zn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),er=(e)=>ee("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),tr=(e,t,a,i)=>ee("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:t,vendor:a,serial:i})}),ar=(e)=>ee("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var nr=()=>ee("/api/branding",{cache:"no-store"}),rr=(e)=>ee("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ir=()=>ee("/api/branding",{method:"DELETE"}),or=()=>ee("/api/branding/background",{method:"DELETE"}),sr=(e,t="image/jpeg")=>ee("/api/branding/background",{method:"PUT",headers:{"Content-Type":t},body:e}),Pa=()=>ee("/api/recordings/settings"),xa=(e)=>ee("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),lr=()=>ee("/api/recordings/status"),ur=()=>ee("/api/recordings/usage"),dr=(e)=>ee("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function nt(e){if("EventSource"in window){let a=new EventSource("/api/recordings/events");return a.addEventListener("refresh",e),()=>a.close()}let t=window.setInterval(e,15000);return()=>window.clearInterval(t)}var Ht=(e,t)=>{let[a,i,o]=t.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(a,i-1,o).getTime()),to:String(new Date(a,i-1,o+1).getTime())});return ee("/api/recordings?"+r.toString())},cr=(e)=>{let t=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return ee("/api/recordings/days?"+t.toString())},Ft=(e,t)=>`/api/recordings/file/${e}.mp4`+(t?"?dl=1":""),mr=(e,t,a,i=4)=>ee("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:t,action:a,speed:i})}),kt=()=>ee("/api/update/status"),pr=()=>ee("/api/update/check",{method:"POST"}),gr=()=>ee("/api/update/apply",{method:"POST"}),hr=(e)=>ee("/api/fs/dirs?path="+encodeURIComponent(e||"")),fr=(e,t)=>ee("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:t})});async function Gt(e,t,a){let i=await Pa(),o=new Set(e.concat([t])),r=new Set(i.cameras===null?o:i.cameras);if(a)r.add(t);else r.delete(t);let s=Array.from(o).every((l)=>r.has(l))?null:Array.from(r);return xa(Object.assign({},i,{cameras:s}))}var Kt=()=>ee("/api/adb"),br=()=>ee("/api/adb/open",{method:"POST"});var zt=V.bind(W),De="PointerEvent"in window;function Vt({camera:e,hasPtz:t,hasDiag:a,recording:i,paused:o,onOpen:r,onEdit:s,onDelete:l}){let{toast:d,askConfirm:g}=he(me),c=K(null),w=K(null),m=K(null),u=K(e.name);u.current=e.name;let[p,f]=b({state:"",label:y("Menghubungkan"),msg:""}),[h,S]=b(0),[_,R]=b(!1),[P,O]=b({s:1,x:0,y:0}),[C,L]=b(!1),[k,T]=b(!1),[M,U]=b(null),[N,q]=b(!1),D=K(null),A=K(null),le=K(0),ne=K(0),pe=(v,E,z)=>{let I=w.current;if(!I)return{s:v,x:E,y:z};let Q=(v-1)*I.clientWidth/2,ie=(v-1)*I.clientHeight/2;return{s:v,x:Math.max(-Q,Math.min(Q,E)),y:Math.max(-ie,Math.min(ie,z))}},oe=(v)=>{let E=Math.max(1,Math.min(5,Math.round(v*100)/100));if(E===1)O({s:1,x:0,y:0});else O(pe(E,P.x,P.y))},ke=(v,E,z,I)=>{if(P.s===1||v&&v.closest&&v.closest(".overlay, button"))return!1;return D.current={id:E,x:z,y:I,vx:P.x,vy:P.y,s:P.s},L(!0),!0},X=(v,E,z)=>{let I=D.current;if(!I||v!==I.id)return;let Q=I.vx+(E-I.x),ie=I.vy+(z-I.y);O(pe(I.s,Q,ie))},ve=(v)=>{let E=D.current;if(!E||v!==E.id)return;D.current=null,L(!1)},Le=(v)=>{if(!ke(v.target,v.pointerId,v.clientX,v.clientY))return;v.currentTarget.setPointerCapture(v.pointerId)},we=(v)=>X(v.pointerId,v.clientX,v.clientY),re=(v)=>ve(v.pointerId),Z=(v)=>{let E=v.touches[0];if(E&&ke(v.target,E.identifier,E.clientX,E.clientY))v.preventDefault()},H=(v)=>{let E=D.current;if(!E)return;for(let z=0;z<v.touches.length;z++){let I=v.touches[z];if(I.identifier===E.id){v.preventDefault(),X(I.identifier,I.clientX,I.clientY);return}}},Y=(v)=>{for(let E=0;E<v.changedTouches.length;E++)ve(v.changedTouches[E].identifier)},te=(v)=>{if(v.button!==0)return;if(!ke(v.target,-1,v.clientX,v.clientY))return;v.preventDefault();let E=(I)=>X(-1,I.clientX,I.clientY),z=()=>{window.removeEventListener("mousemove",E),window.removeEventListener("mouseup",z),ve(-1)};window.addEventListener("mousemove",E),window.addEventListener("mouseup",z)},ue=async(v,E)=>{try{let z=await mr(u.current,v,E,4);if(z&&z.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(z.error||y("tidak ada keterangan"))}))}catch(z){let I=z&&z.status?z.message||y("tidak ada keterangan"):y("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(I)}))}},se=()=>{let v=A.current;if(!v)return;let E=Math.max(0,500-(performance.now()-le.current));if(A.current=null,U(null),window.clearTimeout(ne.current),E>0)ne.current=window.setTimeout(()=>ue(v,"stop"),E);else ue(v,"stop")},Ce=(v)=>{if(window.clearTimeout(ne.current),A.current===v)return;if(A.current){let E=A.current;A.current=null,U(null),ue(E,"stop")}A.current=v,le.current=performance.now(),U(v),ue(v,"start")};B(()=>{let v=()=>se();window.addEventListener("blur",v);let E=()=>q(ht()===c.current);return document.addEventListener("fullscreenchange",E),document.addEventListener("webkitfullscreenchange",E),()=>{if(window.removeEventListener("blur",v),document.removeEventListener("fullscreenchange",E),document.removeEventListener("webkitfullscreenchange",E),window.clearTimeout(ne.current),A.current){let z=A.current;A.current=null,ue(z,"stop")}}},[]);let Fe=()=>{if(k)se();T(!k)},Ge=()=>{let v=m.current;if(!v||!v.videoWidth)return;let E=document.createElement("canvas");E.width=v.videoWidth,E.height=v.videoHeight;let z=E.getContext("2d");if(!z)return;z.drawImage(v,0,0),E.toBlob((I)=>{if(!I)return;let Q=document.createElement("a"),ie=URL.createObjectURL(I),fe="download"in HTMLAnchorElement.prototype;if(Q.href=ie,Q.download=`${u.current}-${Date.now()}.jpg`,!fe)Q.target="_blank";Q.click(),setTimeout(()=>URL.revokeObjectURL(ie),fe?1000:1e4)},"image/jpeg",0.9)},Ue=()=>{let v=c.current;if(!v)return;if(ht()===v)Lt();else Rt(v)},Ke=async()=>{let v=u.current;if(await g({title:n("Hapus kamera {name}?",{name:v}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await l(v)},ye=(v,E,z)=>zt`<button
    type="button"
    key=${v}
    data-dir=${v}
    class=${M===v?"active":""}
    aria-label=${E}
    onPointerDown=${(I)=>{I.preventDefault(),I.currentTarget.setPointerCapture(I.pointerId),Ce(v)}}
    onPointerUp=${se}
    onPointerCancel=${se}
    onLostPointerCapture=${se}
    onTouchStart=${De?null:(I)=>{I.preventDefault(),Ce(v)}}
    onTouchEnd=${De?null:se}
    onTouchCancel=${De?null:se}
    onMouseDown=${De?null:(I)=>{if(I.button!==0)return;if(I.preventDefault(),A.current===v)return;Ce(v);let Q=()=>{window.removeEventListener("mouseup",Q),se()};window.addEventListener("mouseup",Q)}}
    onKeyDown=${(I)=>{if((I.key==="Enter"||I.key===" ")&&!I.repeat)I.preventDefault(),Ce(v)}}
    onKeyUp=${(I)=>{if(I.key==="Enter"||I.key===" ")se()}}
    onBlur=${se}
  >
    <${J} name=${z} />
  </button>`,F="cam"+(bt==="mse"?" mse":"")+(P.s>1?" zoomed":"")+(C?" dragging":"");return zt`<article class=${F} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${w}
      onPointerDown=${Le}
      onPointerMove=${we}
      onPointerUp=${re}
      onPointerCancel=${re}
      onTouchStart=${De?null:Z}
      onTouchMove=${De?null:H}
      onTouchEnd=${De?null:Y}
      onTouchCancel=${De?null:Y}
      onMouseDown=${De?null:te}
    >
      <${jt}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>u.current}
        paused=${o}
        retry=${h}
        style=${`transform:translate(${P.x}px, ${P.y}px) scale(${P.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(v,E,z)=>f({state:v,label:E,msg:z||""})}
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
            class=${"iconbtn sound"+(_?" on":"")}
            aria-label=${_?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(_)}
            title=${n("Suara")}
            onClick=${()=>R(!_)}
          >
            <${J} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Ge}>
            <${J} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${N?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Ue}
          >
            <${J} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(p.msg?" show":"")}>
        <span class="msg-text">${n(p.msg)}</span>
        <button type="button" class="retry" hidden=${p.state!=="error"} onClick=${()=>S(h+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>oe(P.s-0.25)}>
          <${J} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>oe(1)}
        >
          ${P.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>oe(P.s+0.25)}>
          <${J} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${J} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${t&&zt`<button type="button" class="btn ptz-toggle" aria-expanded=${String(k)} onClick=${Fe}>
          <${J} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${J} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${Ke}>
          <${J} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${t&&zt`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!k}>
        ${a&&ye("up-left",n("Kiri atas"),"upLeft")}
        ${ye("up",n("Atas"),"up")}
        ${a&&ye("up-right",n("Kanan atas"),"upRight")}
        ${ye("left",n("Kiri"),"left")}
        ${ye("right",n("Kanan"),"right")}
        ${a&&ye("down-left",n("Kiri bawah"),"downLeft")}
        ${ye("down",n("Bawah"),"down")}
        ${a&&ye("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var Ca=V.bind(W),kr=[{value:"",label:y("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function vr(e){if(!e)return y("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return y("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function yr({mode:e,editName:t,editMeta:a,prefill:i,streams:o,onClose:r,onSaved:s,onRenamed:l}){let{toast:d}=he(me),g=e==="edit"?t||"":"",[c,w]=b({name:g,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&a?a.serial:"",record:!0}),[m,u]=b(e==="edit"&&a?a.vendor:""),[p,f]=b({}),[h,S]=b(!1),[_,R]=b(null),[P,O]=b(0),[C,L]=b(!1),[k,T]=b(""),[M,U]=b("preview-state"),[N,q]=b({state:"",label:"",msg:""}),[D,A]=b(!1),[le,ne]=b(!1),[pe,oe]=b({text:"",ok:!0}),ke=K(e==="add"&&i&&i.xaddr?i.xaddr:""),X=K(null);X.current=_;let ve=K(null),Le=K(null),we=K({});we.current.name=ve.current;let re=(F,v)=>(E)=>{if(we.current[F]=E,v)v.current=E};B(()=>{if(ve.current){if(ve.current.focus(),g)ve.current.select()}return()=>{if(X.current&&X.current.name)Sa(X.current.name)}},[]);let Z=(F)=>{f((v)=>{if(!(F in v))return v;let E=Object.assign({},v);return delete E[F],E})},H=(F)=>{if(F&&X.current&&X.current.name)Sa(X.current.name);R(null),L(!1),T(""),U("preview-state"),q({state:"",label:"",msg:""})},Y=(F,v)=>{if(w((E)=>{let z=Object.assign({},E);return z[F]=v,z}),Z(F),X.current)H(!0)},te=(F)=>{if(u(F),Z("vendor"),F!=="ezviz")w((v)=>Object.assign({},v,{serial:""}));if(X.current)H(!0)},ue=(F)=>{let v={},E=c.name.trim();if(F){let Be=vr(E);if(Be)v.name=Be}let z=c.ip.trim(),I=c.url.trim(),Q=c.serial.trim();if(Q&&!/^[A-Za-z0-9_-]{4,64}$/.test(Q))v.serial=y("Nomor seri tidak valid.");if(Q&&!m)v.vendor=y("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",fe="";if(I.indexOf("rtsp://")===0||I.indexOf("rtsps://")===0)ie=I;else if(I.indexOf("/")===0)fe=I;else if(I)v.url=y("Alamat video harus diawali rtsp:// atau /.");if(!z&&!ie&&!ke.current&&!v.url)v.ip=y("Isi IP kamera atau alamat video kamera.");if(Object.keys(v).length)return{errors:v};return{errors:v,body:{name:E,ip:z,user:c.user,pass:c.pass,url:ie,path:fe,xaddr:ke.current,vendor:m,serial:Q}}},se=(F)=>{f(F);let v=Object.keys(F)[0];if(v){let E=we.current[v];if(E&&E.focus)E.focus()}},Ce=async()=>{oe({text:"",ok:!0}),f({});let F=ue(!1);if(Object.keys(F.errors).length){se(F.errors);return}let v=c.name.trim()||"preview",E=Object.assign({},F.body,{name:v});H(!0),A(!0),L(!0),T("Menguji koneksi…"),U("preview-state");try{let z=await Qn(E),I={name:z.preview,brand:z.brand||"",model:z.model||""};X.current=I,R(I),O((ie)=>ie+1);let Q=[I.brand,I.model].filter(Boolean).join(" ");T(Q?n("Terhubung: {camera}",{camera:Q}):n("Terhubung. Menunggu video…"))}catch(z){U("preview-state error"),T(z.message||y("Gagal menghubungkan."))}finally{A(!1)}},Fe=(F,v,E)=>{if(q({state:F,label:v,msg:E||""}),F==="live"){let z=X.current,I=z?[z.brand,z.model].filter(Boolean).join(" "):"";U("preview-state ok"),T(I?n("Terhubung: {camera}",{camera:I}):n("Langsung"))}else if(F==="error")U("preview-state error"),T(E||y("Gagal menghubungkan."))},Ge=async(F)=>{F.preventDefault(),oe({text:"",ok:!0});let v=c.name.trim();if(g){let Q=vr(v);if(Q){se({name:Q});return}let ie=c.serial.trim(),fe={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))fe.serial=y("Nomor seri tidak valid.");if(ie&&!m)fe.vendor=y("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(fe).length){se(fe);return}let Be=m!==(a?.vendor||"")||ie!==(a?.serial||"");if(v===g&&!Be){r();return}ne(!0);try{await tr(g,v,m,ie);let ze=g;r(),d(v===g?n("Kamera {name} diperbarui",{name:v}):n("Kamera {old} diubah menjadi {name}",{old:ze,name:v})),l(ze,v)}catch(ze){oe({text:ze.message||y("Gagal menyimpan."),ok:!1})}finally{ne(!1)}return}f({});let E=ue(!0);if(Object.keys(E.errors).length){se(E.errors);return}ne(!0);let z=X.current?Object.assign({},E.body,{preview:X.current.name}):E.body,I=c.record;try{let Q=await er(z),ie=[Q.brand,Q.model].filter(Boolean).join(" "),fe="";try{await Gt(Object.keys(o),v,I)}catch(Be){fe=Be.message||y("tidak ada keterangan")}if(H(!0),r(),s(v),d(ie?n("Kamera {name} ditambahkan ({camera})",{name:v,camera:ie}):n("Kamera {name} ditambahkan",{name:v})),fe)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(fe)}))}catch(Q){if(M.indexOf("error")>=0)T(""),U("preview-state"),L(!1),R(null);oe({text:Q.message||y("Gagal menyimpan."),ok:!1})}finally{ne(!1)}},Ue=m==="ezviz",Ke=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(kr.find((F)=>F.value===m)||{label:m}).label}):"",ye=(F)=>Ca`<span class="field-error" data-error-for=${F} hidden=${!p[F]}>${n(p[F]||"")}</span>`;return Ca`<${Ye} onClose=${()=>{H(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${g?"editing":""} novalidate onSubmit=${Ge}>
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
            ref=${re("name",ve)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${p.name?"invalid":null}
            value=${c.name}
            onInput=${(F)=>Y("name",F.currentTarget.value)}
          />
          ${ye("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${at}
            value=${m}
            options=${kr.map((F)=>({value:F.value,label:n(F.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${te}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Ke}>${Ke}</span>
          ${ye("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ue}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${re("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(F)=>Y("serial",F.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${ye("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${re("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${p.ip?"invalid":null}
            value=${c.ip}
            onInput=${(F)=>Y("ip",F.currentTarget.value)}
          />
          ${ye("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${re("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(F)=>Y("user",F.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${re("pass")}
              name="pass"
              type=${h?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(F)=>Y("pass",F.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(h)}
              title=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{S(!h),window.setTimeout(()=>{if(we.current.pass)we.current.pass.focus()},0)}}
            >
              <${Bt} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${re("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${p.url?"invalid":null}
            value=${c.url}
            onInput=${(F)=>Y("url",F.currentTarget.value)}
          />
          ${ye("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(F)=>w((v)=>Object.assign({},v,{record:F.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!C}>
        <div id="previewMount">
          ${_&&Ca`<div class="preview-cam">
            <${jt}
              videoRef=${Le}
              streamKey=${P}
              getName=${()=>X.current?X.current.name:""}
              retry=${P}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${Fe}
            />
            <span class=${"state "+N.state} hidden=${!N.label}>${n(N.label)}</span>
            <div class=${"msg"+(N.msg?" show":"")}>
              <span class="msg-text">${n(N.msg)}</span>
              <button type="button" class="retry" hidden=${N.state!=="error"} onClick=${Ce}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${M} role="status" aria-live="polite">${n(k)}</p>
      </div>
      <p id="addResult" class=${"result "+(pe.ok?"ok":"error")} role="status" hidden=${!pe.text}>
        ${n(pe.text)}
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
        <button id="addTest" type="button" class="btn" disabled=${D} onClick=${Ce}>
          ${D?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${le}>
          ${le?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Wt=V.bind(W),$r=7;function Si(e,t){if(t<=$r)return Array.from({length:t},(a,i)=>i+1);if(e<=4)return[1,2,3,4,5,0,t];if(e>=t-3)return[1,0,t-4,t-3,t-2,t-1,t];return[1,0,e-1,e,e+1,0,t]}function wr({page:e,pages:t,onPage:a}){let i=(o)=>{o.preventDefault();let r=o.currentTarget.elements.namedItem("page"),s=Math.floor(Number(r.value));if(r.value="",s>=1)a(Math.min(s,t))};return Wt`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
    <div class="pager-row">
      <button type="button" class="pager-btn" aria-label=${n("Halaman sebelumnya")} disabled=${e===1} onClick=${()=>a(e-1)}>‹</button>
      ${Si(e,t).map((o,r)=>o?Wt`<button
              key=${o}
              type="button"
              class=${"pager-btn"+(o===e?" active":"")}
              aria-label=${n("Halaman {page}",{page:o})}
              aria-current=${o===e?"page":void 0}
              onClick=${()=>a(o)}
            >
              ${o}
            </button>`:Wt`<span key=${"gap"+r} class="pager-gap" aria-hidden="true">…</span>`)}
      <button type="button" class="pager-btn" aria-label=${n("Halaman berikutnya")} disabled=${e===t} onClick=${()=>a(e+1)}>›</button>
    </div>
    ${t>$r&&Wt`<form class="pager-jump" onSubmit=${i}>
      <label>${n("Ke halaman")} <input name="page" type="number" inputmode="numeric" min="1" max=${t} required /></label>
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>`}
  </nav>`}var He=V.bind(W),qt=15,Xe={hour:"",page:1};function _r(e){let t=e.get("hour")||"",a=e.get("page")||"";return{hour:/^([01]\d|2[0-3])$/.test(t)?t:"",page:/^[1-9]\d{0,4}$/.test(a)?Number(a):1}}function Jt(e,{hour:t,page:a}){if(t)e.set("hour",t);if(a>1)e.set("page",String(a))}function Pi(e){let t=new Date(e.startedAt).getHours(),a=new Date(e.endedAt).getHours(),i=[t];for(let o=t+1;o<=(a<t?23:a);o++)i.push(o);return i}function Zt({segments:e,loading:t,error:a,activeId:i,showCamera:o,position:r,onPosition:s,onPick:l}){let{hour:d,page:g}=r,c=tt(()=>{let f=new Map;for(let h of e)for(let S of Pi(h)){let _=String(S).padStart(2,"0"),R=f.get(_);if(R)R.push(h);else f.set(_,[h])}return f},[e]);if(t)return He`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(a)return He`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(a)})}</p>`;if(!e.length)return He`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let w=c.get(d)||e,m=Math.ceil(w.length/qt),u=Math.min(g,m),p=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((f)=>({value:f,label:`${f}:00–${f}:59 (${c.get(f).length})`})));return He`<${Me}>
    ${e.length>qt&&He`<div class="rec-hour">
      <${at}
        value=${c.has(d)?d:""}
        options=${p}
        ariaLabel=${n("Pilih jam")}
        onChange=${(f)=>s({hour:f,page:1})}
      />
    </div>`}
    <ul class="rec-list" key=${d+"/"+u}>
      ${w.slice((u-1)*qt,u*qt).map((f)=>He`<li key=${f.id} class=${i===f.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(i===f.id?" active":"")}
            onClick=${()=>l(f)}
          >
            ${o&&He`<span class="rec-cam" title=${f.camera}>${f.camera}</span>`}
            <span class="rec-when">
              <span class="rec-range">${Ae(f.startedAt)}–${Ae(f.endedAt)}</span>
              <span class="rec-size">${Pe(f.bytes)}</span>
            </span>
          </button>
          <a class="rec-dl" href=${`/api/recordings/file?id=${f.id}&dl=1`}>${n("Unduh")}</a>
        </li>`)}
    </ul>
    ${m>1&&He`<${wr} page=${u} pages=${m} onPage=${(f)=>s({hour:d,page:f})} />`}
  <//>`}var xi=V.bind(W);function Yt(e,t){let[a,i]=b(null);return B(()=>{let o=!0;return cr(e).then((r)=>o&&i(r.days||[])).catch(()=>o&&i(null)),()=>{o=!1}},[e,t]),a}var Tr=(e)=>{let[t,a,i]=e.split("-").map(Number);return new Date(t,a-1,i).toLocaleDateString(Et(),{day:"numeric",month:"short",year:"numeric"})};function Xt({days:e}){if(!e||!e.length)return null;let t=Tr(e[0]),a=Tr(e[e.length-1]);return xi`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:t}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:t,to:a,count:e.length})}
  </p>`}var Ea=V.bind(W),Qt="PointerEvent"in window;function Sr(e){if(!Number.isFinite(e))return"0:00";let t=Math.floor(e/60),a=Math.floor(e%60);return`${t}:${String(a).padStart(2,"0")}`}function ea({src:e,label:t,variant:a,onBackLive:i,onClose:o,toast:r}){let s=K(null),l=K(null),d=K(null),g=K(!1),[c,w]=b(!1),[m,u]=b(!1),[p,f]=b({text:"0:00 / 0:00",seek:0}),h=K(r);h.current=r,B(()=>{let k=l.current;if(!k||!e)return;k.muted=!1,u(!1),k.src=e,g.current=!1,f({text:"0:00 / 0:00",seek:0}),k.play().catch(()=>{});let T=()=>w(!k.paused),M=()=>u(k.muted),U=()=>{let q=`${Sr(k.currentTime)} / ${Sr(k.duration)}`;if(!g.current&&Number.isFinite(k.duration)&&k.duration>0){let D=Math.round(k.currentTime/k.duration*1000);f({text:q,seek:D})}else f((D)=>({text:q,seek:D.seek}))},N=()=>{let q=k.error&&k.error.code;if(q&&h.current)h.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:q}))};return k.addEventListener("play",T),k.addEventListener("pause",T),k.addEventListener("timeupdate",U),k.addEventListener("loadedmetadata",U),k.addEventListener("durationchange",U),k.addEventListener("volumechange",M),k.addEventListener("error",N),T(),M(),U(),()=>{k.removeEventListener("play",T),k.removeEventListener("pause",T),k.removeEventListener("timeupdate",U),k.removeEventListener("loadedmetadata",U),k.removeEventListener("durationchange",U),k.removeEventListener("volumechange",M),k.removeEventListener("error",N),k.pause(),k.removeAttribute("src"),k.load()}},[e]);let S=()=>{let k=l.current;if(!k)return;if(k.paused)k.play().catch(()=>{});else k.pause()},_=()=>{let k=l.current;if(!k)return;k.muted=!k.muted,u(k.muted)},R=()=>{if(ht()){Lt();return}let k=s.current&&s.current.closest(".cam-playback")||s.current;if(k)Rt(k)},P=()=>{g.current=!0},O=(k)=>{let T=l.current,M=Number(k.currentTarget.value);if(f((U)=>({text:U.text,seek:M})),T&&Number.isFinite(T.duration)&&T.duration>0)T.currentTime=M/1000*T.duration},C=()=>{g.current=!1},L=Ea`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${P}
    onInput=${O}
    onPointerUp=${C}
    onPointerCancel=${C}
    onTouchStart=${Qt?null:P}
    onTouchEnd=${Qt?null:C}
    onTouchCancel=${Qt?null:C}
    onMouseDown=${Qt?null:()=>{P();let k=()=>{window.removeEventListener("mouseup",k),C()};window.addEventListener("mouseup",k)}}
    onBlur=${C}
  />`;if(a==="cam")return Ea`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${t||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${_}
            >
              <${J} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${R}>
              <${J} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${S}>
          <${J} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${L}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return Ea`<div class="player" ref=${s}>
    <video ref=${l} playsinline aria-label=${t||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${S}>
        <${J} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
      ${L}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${_}
      >
        <${J} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${R}>
        <${J} name="full" />
      </button>
    </div>
  </div>`}var Ma=V.bind(W);function Pr({camera:e,hasPtz:t,hasDiag:a,paused:i,streams:o,initialDate:r="",initialPosition:s=Xe,recStatus:l,refreshStatus:d,recVersion:g,onBack:c,onEdit:w,onDelete:m}){let{toast:u}=he(me),[p,f]=b(r||Se()),[h,S]=b(s),[_,R]=b([]),[P,O]=b(!0),[C,L]=b(""),[k,T]=b(null),[M,U]=b(null),N=Yt(e.name,`${g}/${p}/${_.length>0}`),q=K(null);B(()=>{f(r||Se()),S(s)},[s]),B(()=>{let H=new URLSearchParams({date:p||Se()});Jt(H,h);let Y=`#/cam/${e.name}?${H.toString()}`;if(location.hash!==Y)history.replaceState(null,"",Y)},[e.name,p,h]);let D=l&&l.cameras?l.cameras[e.name]:void 0,A=!!D&&D.state==="recording",le=!l||!l.settings?!0:l.settings.cameras===null||l.settings.cameras.indexOf(e.name)>=0,[ne,pe]=b(le);B(()=>{pe(le)},[le,e.name]);let oe=!!(l&&l.cameras),ke=!1,X="",ve="rec-note";if(oe)if(D&&D.state==="recording")ke=!1;else if(D&&D.state==="connecting")ke=!0,X=n("Menghubungkan perekam…");else if(D&&D.state==="error")ke=!0,X=n("Rekaman gagal: {reason}",{reason:n(D.error||y("tidak ada keterangan"))}),ve="rec-note error";else ke=!0,X=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");B(()=>{let H=!0,Y=async(ue=!1)=>{if(!ue)O(!0),L("");try{let se=await Ht(e.name,p||Se());if(!H)return;R(se.segments||[])}catch(se){if(!H||ue)return;R([]),L(se.message||y("tidak ada keterangan"))}finally{if(H&&!ue)O(!1)}};Y();let te=nt(()=>{Y(!0)});return()=>{H=!1,te()}},[e.name,p,g]),B(()=>{if(D&&D.state==="connecting"){let H=setTimeout(()=>d(),1000);return()=>clearTimeout(H)}},[l,e.name]),B(()=>{if(M&&q.current){let H=q.current.getBoundingClientRect(),Y=window.innerHeight||document.documentElement.clientHeight,te=0;if(H.top<0)te=H.top;else if(H.bottom>Y)te=Math.min(H.bottom-Y,H.top);if(te)window.scrollBy(0,te)}},[M]);let Le=(H)=>{U(null),T(null),f(H),S(Xe)},we=(H)=>{T(H.id),U(H)},re=()=>{U(null),T(null),d()},Z=async(H)=>{let Y=H.currentTarget.checked;pe(Y);try{await Gt(o,e.name,Y),u(n(Y?y("Rekaman {name} diaktifkan"):y("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(te){pe(!Y),u(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(te.message||y("tidak ada keterangan"))}))}};return Ma`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${c}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!A}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!M}>
          ${!M&&Ma`<${Vt}
            key=${e.id}
            camera=${e}
            hasPtz=${t}
            hasDiag=${a}
            recording=${A}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${w}
            onDelete=${m}
          />`}
        </div>
        ${M&&Ma`<div ref=${q}>
          <${ea}
            key=${M.id}
            src=${Ft(M.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Ae(M.startedAt),to:Ae(M.endedAt)})}
            onBackLive=${re}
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
                checked=${ne}
                onChange=${Z}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${At} value=${p} ariaLabel=${n("Pilih tanggal")} days=${N} onChange=${Le} />
          </div>
        </div>
        <${Xt} days=${N} />
        <p id="camRecNote" class=${ve} hidden=${!ke}>${X}</p>
        <${Zt}
          segments=${_}
          loading=${P}
          error=${C}
          activeId=${k}
          showCamera=${!1}
          position=${h}
          onPosition=${S}
          onPick=${we}
        />
      </div>
    </div>
  </section>`}var Ra=V.bind(W);function xr({streams:e,streamsReady:t=!0,initialCamera:a="",initialDate:i="",initialPosition:o=Xe,recVersion:r,onBack:s,onOpenSettings:l}){let{toast:d}=he(me),[g,c]=b(a),[w,m]=b(i||Se()),[u,p]=b(o),[f,h]=b([]),[S,_]=b(!0),[R,P]=b(""),[O,C]=b(null),[L,k]=b(null),T=Yt(g,`${r}/${w}/${f.length>0}`),M=[{value:"",label:n("Semua kamera")}].concat(e.map((A)=>({value:A,label:A}))),U=e.join("|");B(()=>{c(a),m(i||Se()),p(o)},[o]),B(()=>{if(!t||!g)return;if(e.indexOf(g)<0)c("")},[t,U,g]),B(()=>{let A=new URLSearchParams;if(g)A.set("camera",g);A.set("date",w||Se()),Jt(A,u);let le=`#/rekaman?${A.toString()}`;if(location.hash!==le)history.replaceState(null,"",le)},[g,w,u]),B(()=>{k(null),C(null);let A=!0,le=async(pe=!1)=>{if(!pe)_(!0),P("");try{let oe=await Ht(g,w||Se());if(!A)return;h(oe.segments||[])}catch(oe){if(!A||pe)return;h([]),P(oe.message||y("tidak ada keterangan"))}finally{if(A&&!pe)_(!1)}};le();let ne=nt(()=>{le(!0)});return()=>{A=!1,ne()}},[g,w,r]);let N=(A)=>{c(A),p(Xe)},q=(A)=>{m(A),p(Xe)},D=(A)=>{C(A.id),k(A)};return Ra`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${at} value=${g} options=${M} ariaLabel=${n("Kamera")} onChange=${N} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${At} value=${w} ariaLabel=${n("Pilih tanggal")} days=${T} onChange=${q} />
          </div>
        </div>
        <${Xt} days=${T} />
        <${Zt}
          segments=${f}
          loading=${S}
          error=${R}
          activeId=${O}
          showCamera=${!g}
          position=${u}
          onPosition=${p}
          onPick=${D}
        />
      </div>
      <div class=${"rec-right"+(L?" has-player":"")}>
        ${L?Ra`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Ae(L.startedAt),to:Ae(L.endedAt)})}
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
              <${ea}
                key=${L.id}
                src=${Ft(L.id,!1)}
                variant="page"
                toast=${d}
              />`:Ra`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var ta=V.bind(W),Cr={status:y("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Er({scan:e,onScan:t,onClose:a,onAdd:i}){let{status:o,statusError:r,devices:s,scanning:l}=e;return ta`<${Ye} onClose=${a} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let g=[d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return ta`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${g}</span>
          </div>
          ${d.existing?ta`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:ta`<button
                type="button"
                class="btn"
                onClick=${()=>i({ip:d.ip,xaddr:d.onvif?d.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${l} onClick=${t}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${a}>${n("Tutup")}</button>
    </div>
  <//>`}var La=V.bind(W);function Mr(){let[e,t]=b(null),[a,i]=b(!1),[o,r]=b("");B(()=>{Kt().then(t).catch(()=>t({}))},[]);let s=async()=>{i(!0),r("");try{await br(),t({supported:!0,open:!0})}catch(l){r(l.message||y("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{i(!1)}};if(!e)return null;if(!e.supported)return La`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return La`<div id="adbPanel" class="settings-panel">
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
    ${o&&La`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Ie=V.bind(W),Ci=[{label:y("Kertas"),value:""},{label:y("Hangat"),value:"#F5F0E6"},{label:y("Sejuk"),value:"#EDF3F8"},{label:y("Mawar"),value:"#F7EEF1"},{label:y("Gelap"),value:"#1F2933"}],Ba=/^#[0-9A-Fa-f]{6}$/;function Rr({branding:e,contentOnly:t}){let a=xe(e);return Ie`<div
    class=${"brand-bg"+(a.hasImage?" has-image":"")+(t?" content-only":"")}
    style=${En(a)}
    aria-hidden="true"
  ></div>`}function Lr({branding:e,onSaved:t}){let{toast:a,askConfirm:i}=he(me),o=xe(e),[r,s]=b(o.name),[l,d]=b(o.label),[g,c]=b(o.backgroundColor),[w,m]=b({}),[u,p]=b(""),[f,h]=b(!1),[S,_]=b(!1),[R,P]=b(null),[O,C]=b(""),[L,k]=b(""),[T,M]=b(!1),U=K(null),N=K("");B(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),h(!1),P(null),C(""),k(""),M(!1),N.current)URL.revokeObjectURL(N.current),N.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),B(()=>()=>{if(N.current)URL.revokeObjectURL(N.current)},[]);let q=o.hasImage&&!T,D=L||(q?ba(o):""),A=Ba.test(g.trim())?g.trim().toUpperCase():ft,le=`--brand-preview-color:${A};${D?`--brand-preview-image:url("${D}")`:""}`,ne=(Z)=>m((H)=>H[Z]?Object.assign({},H,{[Z]:""}):H),pe=()=>{let Z={},H=r.trim(),Y=l.trim(),te=g.trim().toUpperCase();if(!H)Z.name=y("Nama aplikasi wajib diisi.");else if(Array.from(H).length>ha)Z.name=y("Nama aplikasi maksimal 24 karakter.");if(Array.from(Y).length>fa)Z.label=y("Label lokasi maksimal 40 karakter.");if(te&&!Ba.test(te))Z.color=y("Warna latar harus format #RRGGBB.");return Z},oe=()=>{if(N.current)URL.revokeObjectURL(N.current),N.current=""},ke=async(Z)=>{let H=Z.currentTarget,Y=H.files&&H.files[0];if(H.value="",!Y)return;ne("image");try{let te=await Rn(Y,Ba.test(g.trim())?g.trim():ft);oe();let ue=URL.createObjectURL(te);N.current=ue,P(te),C(Y.name),k(ue),M(!1)}catch(te){m((ue)=>Object.assign({},ue,{image:te.message||y("Gambar gagal diproses.")}))}},X=()=>{if(oe(),P(null),C(""),k(""),o.hasImage)M(!0);ne("image")},ve=async()=>{let Z=pe();if(m(Z),Object.keys(Z).some((H)=>Z[H]))return;_(!0),p(""),h(!1);try{if(R)await sr(R,R.type||"image/jpeg");else if(T&&o.hasImage)await or();let H=await rr({name:r.trim(),label:l.trim(),backgroundColor:g.trim().toUpperCase()});oe(),P(null),C(""),k(""),M(!1),t(H),a(n("Tampilan disimpan"))}catch(H){p(H.message||y("Gagal menyimpan tampilan.")),h(!0)}finally{_(!1)}},Le=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),p(""),h(!1);try{let H=await ir();oe(),P(null),C(""),k(""),M(!1),t(H),a(n("Tampilan dikembalikan ke default"))}catch(H){p(H.message||y("Gagal mengembalikan tampilan.")),h(!0)}finally{_(!1)}},we=r.trim()||"Sawang",re=l.trim();return Ie`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${ha}
            autocomplete="off"
            class=${w.name?"invalid":""}
            value=${r}
            onInput=${(Z)=>{s(Z.currentTarget.value),ne("name")}}
          />
          ${w.name&&Ie`<span class="field-error" role="alert">${n(w.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${fa}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${w.label?"invalid":""}
            value=${l}
            onInput=${(Z)=>{d(Z.currentTarget.value),ne("label")}}
          />
          ${w.label&&Ie`<span class="field-error" role="alert">${n(w.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Ci.map((Z)=>Ie`<button
                key=${Z.value||"default"}
                type="button"
                class=${"brand-swatch"+(g.trim().toUpperCase()===Z.value?" active":"")}
                style=${`background:${Z.value||ft};color:${Z.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(g.trim().toUpperCase()===Z.value)}
                title=${n(Z.label)}
                onClick=${()=>{c(Z.value),ne("color")}}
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
            class=${w.color?"invalid":""}
            value=${g}
            onInput=${(Z)=>{c(Z.currentTarget.value),ne("color")}}
          />
          ${w.color&&Ie`<span class="field-error" role="alert">${n(w.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${U}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${ke}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${S} onClick=${()=>U.current&&U.current.click()}>
              ${D?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${D&&Ie`<button type="button" class="btn del" disabled=${S} onClick=${X}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${O||(q?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${w.image&&Ie`<span class="field-error" role="alert">${n(w.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(f?" error":"")} role="status" aria-live="polite">${n(u)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${S} onClick=${Le}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${S} onClick=${ve}>
            ${S?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(D?" has-image":"")} style=${le}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${J} name="brand" />
                <span class="brand-text">
                  <strong>${we}</strong>
                  ${re&&Ie`<small>${re}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${A}`}></span>
                <span>${A}</span>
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
  </div>`}var Ei=V.bind(W);function Br({hasPassword:e,onSaved:t}){let{toast:a}=he(me),[i,o]=b(""),[r,s]=b(""),[l,d]=b(""),[g,c]=b(""),[w,m]=b(!0),[u,p]=b(!1),[f,h]=b(!1);return Ei`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(_)=>{if(_.preventDefault(),c(""),e&&!f&&!i){c(y("Kata sandi saat ini belum diisi.")),m(!1);return}if(r.length<6){c(y("Kata sandi minimal 6 karakter.")),m(!1);return}if(r!==l){c(y("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await Jn(f?"":i,r,f),o(""),s(""),d(""),h(!1),a(n("Kata sandi diperbarui")),t()}catch(R){c(R.message||y("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel. Setelah diganti, semua perangkat yang masuk lewat tunnel harus masuk lagi.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||f}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${i}
            onInput=${(_)=>o(_.currentTarget.value)}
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
            onInput=${(_)=>s(_.currentTarget.value)}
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
            onInput=${(_)=>d(_.currentTarget.value)}
          />
        </label>
      </div>
      <p id="passMsg" class=${"result "+(w?"ok":"error")} role="status" hidden=${!g}>${n(g)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${u}>
          ${u?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var Qe=V.bind(W);function Ar({initialPath:e,onClose:t,onChoose:a}){let[i,o]=b(""),[r,s]=b(null),[l,d]=b([]),[g,c]=b([]),[w,m]=b(""),[u,p]=b(""),[f,h]=b(""),[S,_]=b(!1),[R,P]=b(!0),O=async(k)=>{h(""),_(!1),P(!0);try{let T=await hr(k||"");o(T.path),s(T.parent),m(T.path),c(T.shortcuts||[]),d(T.dirs||[]),p("")}catch(T){d([]),h(T.message||y("Gagal membuka folder.")),_(!0)}finally{P(!1)}};B(()=>{O(e||"")},[]);let C=async()=>{let k=u.trim();if(!k){h(y("Nama folder belum diisi.")),_(!0);return}try{let T=await fr(i,k);await O(T.path)}catch(T){h(T.message||y("Gagal membuat folder.")),_(!0)}},L=(k,T,M)=>Qe`<li key=${k}>
      <button type="button" onClick=${T}>
        <span>${k}</span>
        ${M&&Qe`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Qe`<${Ye} onClose=${t} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(k)=>{k.preventDefault(),O(w.trim())}}
    >
      <input
        value=${w}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(k)=>m(k.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${g.map((k)=>Qe`<button key=${k.path} type="button" class="btn" onClick=${()=>O(k.path)}>${k.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${R?Qe`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:Qe`
            ${r?L("..",()=>O(r)):null}
            ${l.map((k)=>L(k.name,()=>O(k.path),!k.writable))}
            ${!r&&!l.length?Qe`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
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
    <p class=${"rec-msg dir-msg"+(S?" error":"")} role="status" aria-live="polite">${n(f)}</p>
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
  <//>`}var Re=V.bind(W),Mi=536870912,Ri=6;function Dr({streams:e,version:t}){let{toast:a,askConfirm:i}=he(me),[o,r]=b(""),[s,l]=b(0),[d,g]=b(null),[c,w]=b("");B(()=>{let C=!0,L=()=>ur().then((T)=>{if(!C)return;g(T),w("")}).catch((T)=>{if(C)w(T.message||y("Gagal memuat pemakaian penyimpanan."))});L();let k=nt(L);return()=>{C=!1,k()}},[t,s]);let m=async(C,L)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:C}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Pe(L)}),ok:n("Hapus rekaman")}))return;r(C);try{await dr(C),a(n("Rekaman {name} dihapus",{name:C}))}catch(T){a(n("Gagal menghapus rekaman: {reason}",{reason:n(T.message||y("tidak ada keterangan"))}))}finally{r(""),l((T)=>T+1)}};if(!d&&!c)return null;let u=d?d.totalBytes:0,p=d?d.limitBytes:0,f=`${Math.round(p/1e9)} GB`,h=Math.max(0,p-u),S=d&&d.disk?Math.max(0,d.disk.free-Mi):h,_=Math.min(h,S),R=p>0?u/p*100:0,P=u>0&&R<1?"<1%":`${Math.min(100,Math.round(R))}%`,O=(C)=>`usage-c${C%Ri}`;return Re`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Re`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Re`<div class="usage-body">
      <p class="usage-total">
        <strong>${Pe(u)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:f,percent:P})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((C,L)=>Re`<span
            key=${C.name}
            class=${O(L)}
            style=${`width:${p>0?Math.min(100,C.bytes/p*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((C,L)=>Re`<li key=${C.name}>
            <i class=${"usage-dot "+O(L)}></i>
            <span class="usage-name">
              ${e.indexOf(C.name)>=0?n("Rekaman {name}",{name:C.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:C.name})}
            </span>
            ${e.indexOf(C.name)<0&&Re`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(C.name,C.bytes)}>
              ${o===C.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Pe(C.bytes)}</span>
          </li>`)}
        ${d.folderOk&&Re`<li key="left">
          <i class="usage-dot"></i>
          <span class="usage-name">${n("Ruang tersisa untuk rekaman")}</span>
          <span class="usage-size">${Pe(_)}</span>
        </li>`}
      </ul>
      ${d.folderOk&&Re`<p class="usage-note">${n("Rekaman terlama otomatis dihapus saat penyimpanan penuh.")}</p>`}
      ${d.disk&&Re`<p class="usage-note">
        ${n("Disk tempat rekaman: {free} kosong dari kapasitas {total}.",{free:Pe(d.disk.free),total:Pe(d.disk.total)})}
        ${S<h&&Re` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:f})}`}
      </p>`}
      ${!d.folderOk&&Re`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var aa=V.bind(W);function Ir({streams:e,onSaved:t}){let{toast:a}=he(me),[i,o]=b(""),[r,s]=b("7"),[l,d]=b("30"),[g,c]=b("1"),[w,m]=b(new Set(e)),[u,p]=b(!0),[f,h]=b(!0),[S,_]=b(""),[R,P]=b(!1),[O,C]=b(!1),[L,k]=b(!1),[T,M]=b(0),U=e.join("|");B(()=>{let D=!0;return Pa().then((A)=>{if(!D)return;o(A.dir||""),s(String(A.maxDays||7)),d(String(A.maxGB||30)),c(String(A.segmentMinutes||1)),p(A.cameras===null),m(new Set(A.cameras===null?e:A.cameras||[]))}).catch((A)=>{if(!D)return;_(A.message||y("Gagal memuat setelan rekaman.")),P(!0)}).finally(()=>{if(D)h(!1)}),()=>{D=!1}},[]),B(()=>{if(!u)return;m(new Set(U?U.split("|"):[]))},[U,u]);let N=(D,A)=>{p(!1),m((le)=>{let ne=new Set(le);if(A)ne.add(D);else ne.delete(D);return ne})},q=async()=>{_(""),P(!1);let D=e.every((A)=>w.has(A))?null:Array.from(w);C(!0);try{await xa({dir:i.trim(),maxDays:Number(r),maxGB:Number(l),segmentMinutes:Number(g),cameras:D}),a(n("Setelan rekaman disimpan")),M((A)=>A+1),t()}catch(A){_(A.message||y("Gagal menyimpan setelan rekaman.")),P(!0)}finally{C(!1)}};return aa`<div id="recSettingsPage">
    <${Dr} streams=${e} version=${T} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${f||O} onClick=${()=>k(!0)}>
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
            onInput=${(D)=>s(D.currentTarget.value)}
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
            onInput=${(D)=>d(D.currentTarget.value)}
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
            onInput=${(D)=>c(D.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((D)=>aa`<label key=${D}>
              <input
                type="checkbox"
                value=${D}
                checked=${w.has(D)}
                onChange=${(A)=>N(D,A.currentTarget.checked)}
              />
              ${D}
            </label>`)}
          ${!e.length&&aa`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(R?" error":"")} role="status" aria-live="polite">${n(S)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${f||O} onClick=${q}>
          ${O?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${L&&aa`<${Ar}
      initialPath=${i}
      onClose=${()=>k(!1)}
      onChoose=${(D)=>o(D)}
    />`}
  </div>`}var Aa=V.bind(W),Li=[y("Unduh pembaruan"),y("Periksa berkas"),y("Pasang")],Bi=60000;function Ur({status:e,done:t}){let a=t?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,o=e.progress||0,r=i?Math.min(100,Math.round(o/i*100)):0,[s,l]=b(!1);B(()=>{if(l(!1),a!==2)return;let w=window.setTimeout(()=>l(!0),Bi);return()=>window.clearTimeout(w)},[a]);let d=e.latest,g=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][a],c=[i?n("{done} dari {total}",{done:Pe(o),total:Pe(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][a];return Aa`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${g}</span>
      ${a===0&&i?Aa`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Li.map((w,m)=>{let u=m<a?"done":m===a?"active":"",p=m===0&&a===0&&i>0;return Aa`<li key=${w} class=${u} aria-current=${u==="active"?"step":null}>
          <span
            class=${"upd-track"+(u==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?r:null}
            aria-label=${p?n(w):null}
          ><span style=${p?`width:${r}%`:null}></span></span>
          <span class="upd-step">${u==="done"?"✓ ":""}${n(w)}</span>
        </li>`})}
    </ol>
  </div>`}var rt=V.bind(W),Ai=(e)=>new Date(e*1000).toLocaleString(Et(),{dateStyle:"long",timeStyle:"short"}),Di=500;function Nr(){let{askConfirm:e}=he(me),[t,a]=b(null),[i,o]=b(!1),[r,s]=b(""),[l,d]=b(""),[g,c]=b(!1);B(()=>{kt().then((p)=>{if(a(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),B(()=>{if(!l)return;let p=0,f=!0,h=async()=>{try{let{version:S}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!f)return;if(S!==l){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let _=await kt();if(!f)return;if(_.state==="error"){a(_),s(_.error||y("Pembaruan gagal. Coba lagi.")),d("");return}if(_.state!=="idle")a(_)}catch(S){if(!f)return;a((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}p=window.setTimeout(h,Di)};return h(),()=>{f=!1,window.clearTimeout(p)}},[l]);let w=async()=>{o(!0),s("");try{a(await pr())}catch(p){s(p.message||y("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!t)return;if(!await e({title:n("Perbarui ke {version}?",{version:t.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{a(await gr()),d(t.current)}catch(f){s(f.message||y("Pembaruan gagal. Coba lagi."))}};if(!t)return null;if(!t.supported)return rt`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return rt`<div class="settings-panel">
      ${!!l?rt`<${Ur} status=${t} done=${g} />`:rt`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${t.updateAvailable?n("Sawang {version} tersedia",{version:t.latest}):`Sawang ${t.current}`}
              </span>
              <span class="upd-state">
                ${t.updateAvailable?n("Versi terpasang: {version}",{version:t.current}):t.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${t.checkedAt?rt`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Ai(t.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${w}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${t.updateAvailable&&rt`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:t.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>`}var _e=V.bind(W),Da=[{id:"recording",path:"rekaman",icon:"recordings",label:y("Rekaman"),note:y("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:y("Tampilan"),note:y("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:y("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:y("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:y("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:y("ADB"),note:""}];function jr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let t=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return t&&{tab:Da.find((a)=>a.path===t[1])?.id}}function Or({name:e,legend:t,options:a,value:i,onChange:o}){return _e`<div class="settings-panel choice" role="radiogroup" aria-label=${t}>
    <span class="field-label">${t}</span>
    ${a.map((r)=>_e`<label key=${r.value} lang=${e==="lang"?r.value:void 0}>
        <input type="radio" name=${e} value=${r.value} checked=${i===r.value} onChange=${()=>o(r.value)} />
        <span>${r.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function Hr({tab:e,streams:t,branding:a,theme:i,auth:o,updateSupported:r,updateBadge:s,onRecordingSaved:l,onBrandingSaved:d,onTheme:g,onLang:c,onPasswordSaved:w}){let[m,u]=b(!1);B(()=>{Kt().then((S)=>u(!!S.supported)).catch(()=>{})},[]),B(()=>window.scrollTo(0,0),[e]);let p={password:!o.canChangePassword,update:!r,adb:!m},f=Da.find((S)=>S.id===(e||"recording")),h;if(f.id==="recording")h=_e`<${Ir} streams=${t} onSaved=${l} />`;else if(f.id==="appearance")h=_e`<${Or}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${i}
        onChange=${g}
      />
      <${Lr} branding=${a} onSaved=${d} />`;else if(f.id==="language")h=_e`<${Or}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${Je()}
      onChange=${c}
    />`;else if(f.id==="password")h=o.canChangePassword?_e`<${Br} hasPassword=${!!o.hasPassword} onSaved=${w} />`:_e`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(f.id==="update")h=_e`<${Nr} />`;else h=_e`<${Mr} />`;return _e`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${Da.filter((S)=>!p[S.id]).map((S)=>_e`<a
              key=${S.id}
              href=${"#/setelan/"+S.path}
              class=${"settings-link"+(S.id===f.id?" active":"")}
              aria-current=${S.id===f.id?"page":void 0}
            >
              <${J} name=${S.icon} />
              <span>${n(S.label)}</span>
              ${S.id==="update"&&s&&_e`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(f.label)}</h3>
            ${f.note&&_e`<span class="page-sub">${n(f.note)}</span>`}
          </div>
        </div>
        ${h}
      </div>
    </div>
  </section>`}var Te=V.bind(W);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function Ii(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[t,a,i]=e.split("-").map(Number),o=new Date(t,a-1,i);return o.getFullYear()===t&&o.getMonth()===a-1&&o.getDate()===i?e:void 0}function Ia(){let e=location.hash.replace(/^#/,""),t=e.indexOf("?"),a=t>=0?e.slice(0,t):e,i=new URLSearchParams(t>=0?e.slice(t+1):""),o=Ii(i.get("date")),r=_r(i),s=a.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(s)return{type:"cam",name:s[1],date:o,position:r};if(a==="/rekaman"){let d=i.get("camera");return{type:"rec",camera:d&&/^[a-z0-9_-]{1,32}$/.test(d)?d:void 0,date:o,position:r}}let l=jr(a);if(l)return{type:"settings",tab:l.tab};return{type:"live"}}function Ui(){let[e,t]=b(null),[a,i]=b(!1),[o,r]=b("login"),[s,l]=b(!1),[d,g]=b([]),[c,w]=b({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,u]=b({}),[p,f]=b(""),[h,S]=b(Ia()),[_,R]=b(!1),[P,O]=b(null),[C,L]=b(Cr),k=K(0),[T,M]=b(null),[U,N]=b(""),[q,D]=b(!1),[A,le]=b(0),[ne,pe]=b(!1),[oe,ke]=b(!1),[X,ve]=b(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Le,we]=b(Je()),[re,Z]=b(()=>xe(It)),H=K(0),Y=K(new Map),te=K(h);te.current=h;let ue=K(d);ue.current=d;let se=K(P);se.current=P;let Ce=K(0),Fe=K(null),Ge=K(!1),Ue=mt((x)=>{N(x),window.clearTimeout(Ce.current),Ce.current=window.setTimeout(()=>N(""),3000)},[]),Ke=mt((x)=>new Promise((j)=>{Fe.current=j,M(x)}),[]),ye=(x)=>{M(null);let j=Fe.current;if(Fe.current=null,j)j(x)},F=(x)=>{let j=Y.current,de=[],ge=new Set;for(let ce of Object.keys(x)){ge.add(ce);let Ee=j.get(ce);if(Ee===void 0)Ee=++H.current,j.set(ce,Ee);de.push({id:Ee,name:ce})}for(let ce of Array.from(j.keys()))if(!ge.has(ce))j.delete(ce);g(de)},v=mt(async()=>{try{let x=await lr();u(x||{})}catch(x){}},[]),E=mt(async()=>{f("");try{let x=await Zn(),j=await Yn().catch(()=>null);F(x||{}),w({ptz:new Set(Array.isArray(j&&j.ptz)?j.ptz:[]),diag:new Set(Array.isArray(j&&j.ptzDiag)?j.ptzDiag:[]),vendor:j&&j.vendor?j.vendor:{},serial:j&&j.serial?j.serial:{}}),R(!0),v()}catch(x){f(y("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[v]);B(()=>(wa(()=>{i(!1),r("login")}),()=>wa(null)),[]),B(()=>{if(!a)return;kt().then((x)=>{pe(!!x.supported),ke(!!x.supported&&!!x.updateAvailable)}).catch(()=>{})},[a]),B(()=>{let x=!0;return Ta().then((j)=>{if(!x)return;if(t(j),i(!!j.authed),r(j.setup?"setup":"login"),l(!0),j.authed)E()}).catch(()=>{if(!x)return;t({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),l(!0)}),()=>{x=!1}},[]),B(()=>{let x=()=>S(Ia());return window.addEventListener("hashchange",x),()=>window.removeEventListener("hashchange",x)},[]),B(()=>{if(!_||h.type!=="cam")return;if(!d.some((x)=>x.name===h.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[h,d,_]),B(()=>{if(!a)return;v();let x=window.setInterval(v,3000);return()=>window.clearInterval(x)},[a,v]),B(()=>{let x=()=>{if(document.hidden){if(te.current.type!=="rec"&&ue.current.length)D(!0),Ge.current=!0;return}if(Ge.current){if(Ge.current=!1,D(!1),se.current)return;E()}};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[E]),B(()=>{document.documentElement.dataset.theme=X;let x=document.querySelector('meta[name="theme-color"]');if(x)x.setAttribute("content",X==="dark"?"#1A1F27":"#EFF1EE")},[X]),B(()=>{let x=!0;return nr().then((j)=>{if(x)Z(xe(j))}).catch(()=>{}),()=>{x=!1}},[]),B(()=>{Mn(re)},[re,Le]),B(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(Ce.current)},[]);let z=async(x,j)=>{try{if(x==="setup")await Wn(j);else await Vn(j);let de=await Ta().catch(()=>null);if(de)t(de),r(de.setup?"setup":"login");return i(!0),await E(),null}catch(de){return de.message||y("Gagal masuk.")}},I=async()=>{await qn(),location.reload()},Q=(x)=>{vn(x),we(x)},ie=(x)=>{ve(x);try{localStorage.setItem("sawang-theme",x)}catch(j){}},fe=(x)=>O({type:"add",prefill:x}),Be=(x)=>O({type:"edit",name:x}),ze=async()=>{let x=++k.current;L({status:y("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let j=await Xn();if(x!==k.current)return;let de=j.devices||[],ge=j.subnet||n("jaringan lokal");L({devices:de,scanning:!1,statusError:!1,status:de.length?n("{count} perangkat ditemukan di {subnet}.",{count:de.length,subnet:ge}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:ge})})}catch(j){if(x!==k.current)return;L({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(j.message||y("tidak ada keterangan"))})})}},Ua=()=>{O({type:"scan"}),ze()},Gr=()=>{if(P&&P.type==="add"&&P.fromScan){O({type:"scan"});return}O(null)},Kr=(x,j)=>{let de=Y.current.get(x);if(Y.current.delete(x),de!==void 0)Y.current.set(j,de);if(g((ge)=>ge.map((ce)=>ce.name===x?{id:ce.id,name:j}:ce)),w((ge)=>{let ce=new Set(ge.ptz),Ee=new Set(ge.diag),st=Object.assign({},ge.vendor),lt=Object.assign({},ge.serial);if(ce.delete(x))ce.add(j);if(Ee.delete(x))Ee.add(j);if(x in st)st[j]=st[x],delete st[x];if(x in lt)lt[j]=lt[x],delete lt[x];return{ptz:ce,diag:Ee,vendor:st,serial:lt}}),E(),te.current.type==="cam"&&te.current.name===x){let ge=location.hash.indexOf("?"),ce=ge>=0?location.hash.slice(ge):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${j}${ce}`),S(Ia())}},zr=async()=>{if(te.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await E(),v()},Na=async(x)=>{try{if(await ar(x),Ue(n("Kamera {name} dihapus",{name:x})),Y.current.delete(x),g((j)=>j.filter((de)=>de.name!==x)),w((j)=>{let de=new Set(j.ptz),ge=new Set(j.diag),ce=Object.assign({},j.vendor),Ee=Object.assign({},j.serial);return de.delete(x),ge.delete(x),delete ce[x],delete Ee[x],{ptz:de,diag:ge,vendor:ce,serial:Ee}}),te.current.type==="cam"&&te.current.name===x)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});v()}catch(j){Ue(n("Gagal menghapus kamera: {reason}",{reason:n(j.message||y("tidak ada keterangan"))}))}},Vr=tt(()=>({toast:Ue,askConfirm:Ke}),[Ue,Ke]),Oa=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let ja=Te`<${Rr} branding=${re} contentOnly=${a} />`;if(!a)return Te`<${Me}>
      ${ja}
      <${Bn} mode=${o} onAuth=${z} branding=${re} onToggleLang=${()=>Q(Je()==="en"?"id":"en")} />
    <//>`;let it=h.type==="cam"?d.find((x)=>x.name===h.name):void 0,vt=d.map((x)=>x.name),Ha={};for(let x of vt)Ha[x]=!0;let ot=null;if(h.type==="settings")ot=Te`<${Hr}
      tab=${h.tab}
      streams=${vt}
      branding=${re}
      theme=${X}
      auth=${Oa}
      updateSupported=${ne}
      updateBadge=${oe}
      onRecordingSaved=${()=>{v(),le((x)=>x+1)}}
      onBrandingSaved=${(x)=>Z(xe(x))}
      onTheme=${ie}
      onLang=${Q}
      onPasswordSaved=${()=>t((x)=>x?Object.assign({},x,{hasPassword:!0}):x)}
    />`;else if(h.type==="rec")ot=Te`<${xr}
      streams=${vt}
      streamsReady=${_}
      initialCamera=${h.camera||""}
      initialDate=${h.date||""}
      initialPosition=${h.position}
      recVersion=${A}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(h.type==="cam"){if(it)ot=Te`<${Pr}
        key=${it.id}
        camera=${it}
        hasPtz=${c.ptz.has(it.name)}
        hasDiag=${c.diag.has(it.name)}
        paused=${q}
        streams=${vt}
        initialDate=${h.date||""}
      initialPosition=${h.position}
        recStatus=${m}
        refreshStatus=${v}
        recVersion=${A}
        onBack=${()=>{location.hash=""}}
        onEdit=${Be}
        onDelete=${Na}
      />`}else ot=Te`<${Me}>
      ${re.label&&Te`<h2 class="live-label"><${J} name="location" /><span>${re.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((x)=>Te`<${Vt}
            key=${x.id}
            camera=${x}
            hasPtz=${c.ptz.has(x.name)}
            hasDiag=${c.diag.has(x.name)}
            recording=${!!(m.cameras&&m.cameras[x.name]&&m.cameras[x.name].state==="recording")}
            paused=${q}
            onOpen=${(j)=>{location.hash=`#/cam/${j}`}}
            onEdit=${Be}
            onDelete=${Na}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${Ua}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>fe()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Te`<${me.Provider} value=${Vr}>
    ${ja}
    <${Dn} />
    <div class="app-shell">
      <${An}
        empty=${_&&d.length===0}
        routeType=${h.type}
        brandName=${re.name}
        brandLabel=${re.label}
        onHome=${()=>{location.hash=""}}
        onScan=${Ua}
        onAdd=${()=>fe()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${oe}
        canLogout=${Oa.protected}
        onLogout=${I}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!p}>${n(p)}</div>
        ${ot}
      </div>
    ${P&&P.type==="scan"&&Te`<${Er}
      scan=${C}
      onScan=${ze}
      onClose=${()=>O(null)}
      onAdd=${(x)=>O({type:"add",prefill:x,fromScan:!0})}
    />`}
    ${P&&(P.type==="add"||P.type==="edit")&&Te`<${yr}
      key=${P.type==="edit"?`edit:${P.name}`:"add"}
      mode=${P.type==="edit"?"edit":"add"}
      editName=${P.type==="edit"?P.name:void 0}
      editMeta=${P.type==="edit"?{vendor:c.vendor[P.name]||"",serial:c.serial[P.name]||""}:void 0}
      prefill=${P.type==="add"?P.prefill:void 0}
      streams=${Ha}
      onClose=${Gr}
      onSaved=${async(x)=>{O(null),await zr(x)}}
      onRenamed=${Kr}
    />`}
    ${T&&Te`<${Cn}
      title=${T.title}
      body=${T.body}
      okText=${T.ok}
      onClose=${ye}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!U}>${U}</div>
    </div>
  <//>`}function Ni(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let t=e.scrollHeight===1;if(document.body.removeChild(e),!t)document.documentElement.classList.add("no-flexgap")}Ni();var Fr=document.getElementById("root");if(Fr)Qa(Te`<${Ui} />`,Fr);})();
