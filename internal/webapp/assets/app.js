(()=>{var te,xt,_r,Ne,za,ya,Et,ba,Mt,Ja,Wa,Rt,ra=Symbol.for("pv"),$a={},_a=[],wr=/^m(i|n|o|s|text|space)$/,Bt=Array.isArray,Za=_a.slice,Ke=Object.assign;function Ge(e){e&&e.parentNode&&e.remove()}function W(e,a,t){var i,o,r,s={},u=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?o=a[r]:s[r]=a[r];return u>2&&(s.children=u>3?Za.call(arguments,2):t),Ze(e,s,i,o,null)}function Ze(e,a,t,i,o){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ra,__v:o||++xt,__i:-1,__u:0};return!o&&te.vnode&&te.vnode(r),r}function Le(e){return e.children}function ka(e,a){this.props=e,this.context=a,this.__g=0}function Ve(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ve(e.__,e.__i+1)}function qa(e){(8&e.__g||(e.__g|=8,Ne.push(e),ya++))&&za==te.debounceRendering||((za=te.debounceRendering)||queueMicrotask)(Lt)}function Lt(){try{for(var e,a,t,i,o,r,s,u=1;Ne.length;)if(te.__k&&te.__k(),Ne.length>u&&Ne.sort(Et),e=Ne.shift(),u=Ne.length,e&&8&e.__g&&(o=e.__P)&&(i=(a=e.__v).__e,r=[],s=[],(t=Ke({constructor:ra},a)).__v=a.__v+1,te.vnode&&te.vnode(t),Ya(o,t,a,e.__n,o.namespaceURI,32&a.__u?[i]:null,r,i||Ve(a),32&a.__u,s),t.__v=a.__v,t.__.__k[t.__i]=t,Ot(r,t,s),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(d){return d&&(t.__e=d.__e)})}finally{(ya=Ne.length)&&(za||queueMicrotask)(Lt)}}function Dt(e,a,t,i,o,r,s,u,d,v,c){var C,m,l,p,y,h,P,_=i.__k||_a;for(Bt(a)||(a=[a]),d=Tr(t,a,_,d,h=a.length),C=0;C<h;C++)(l=t.__k[C])!=null&&(m=~l.__i&&_[l.__i]||$a,l.__i=C,P=Ya(e,l,m,o,r,s,u,d,v,c),p=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&Xa(m.ref,null,l,m),l.ref&&c.push(l.ref,l.__c||p,l)),y=y||p,!(4&l.__u)||l.__v&&d&&d==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&P!==void 0?d=P:p&&(d=p.nextSibling):d=At(l,d,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return t.__e=y,d}function Tr(e,a,t,i,o){var r,s,u,d,v,c,C,m,l,p=t.length,y=p,h=0,P=0,_=e.__k=Array(o);for(r=0;r<o;r++)(s=a[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[r]=Ze(null,s):Bt(s)?s=_[r]=Ze(Le,{children:s}):s.constructor===ra&&s.__b?s=_[r]=Ze(s.type,s.props,s.key,s.ref,s.__v):_[r]=s,d=r+h,s.__=e,s.__b=e.__b+1,u=null,~(v=s.__i=Sr(s,t,d,y))&&(y--,(u=t[v])&&(u.__u|=2)),u&&u.__v?(s.__u|=16,v==d-1?h--:v==d+1?h++:v!=d&&(v>d?h--:h++,P=1)):(~v||(o>p?h--:o<p&&h++),typeof s.type!="function"&&(s.__u|=4))):_[r]=null;if(P){for(c=[],C=[],r=0;r<o;r++)if((s=_[r])&&16&s.__u){for(h=0,m=c.length;h<m;)c[l=h+m>>1]<s.__i?h=l+1:m=l;c[h]=s.__i,C[r]=h+1}for(h=c.length;r--;)C[r]&&(C[r]==h?h--:_[r].__u|=4)}if(y)for(r=0;r<p;r++)!(u=t[r])||2&u.__u||(u.__e==i&&(i=Ve(u)),Qa(u,u));return i}function At(e,a,t,i){var o,r,s,u,d;if(typeof e.type=="function"){if(e.props.__P)return a;if(o=e.__k)for(r=0;r<o.length;r++)(s=o[r])&&(s.__=e,a=At(s,a,t,!1));return a}for(a&&!a.parentNode&&(a=Ve(e))&&!a.parentNode&&(a=null),u=e.__e,d=a;d&&d.nodeType==8;)d=d.nextSibling;for(u!=d&&(!i&&t.moveBefore&&u.parentNode?t.moveBefore(u,a):t.insertBefore(u,a||null)),a=u;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function Sr(e,a,t,i){var o,{key:r,type:s}=e,u=a[t],d=u&&!(2&u.__u);if(u===null&&r==null||d&&r==u.key&&s==u.type)return t;if(i>(d?1:0)){for(o=t-1;o>=0;o--)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o;for(o=t+1;o<a.length;o++)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o}return-1}function Pt(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function fa(e,a,t,i,o){var r,s;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||Pt(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||Pt(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(s=Wa[a]||(Wa[a]=Cr(a)),(e.__a||(e.__a={}))[a]=Ja,r=a!=(a=a.replace(Mt,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,s,r):e.removeEventListener(a,s,r));else{if(o=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(u){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function Cr(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[ba]==null)a[ba]=Ja++;else if(a[ba]<this.__a[e])return;return t(te.event?te.event(a):a)}}}function Ya(e,a,t,i,o,r,s,u,d,v){var c,C,m,l,p,y,h,P,_,B,w,M,E,R,f,T,L,H,G=a.type;if(a.constructor!==ra)return null;128&t.__u&&(d=32&t.__u,c=t.__c.__z)&&(a.__u|=d,C=r=[],c.nodeType==8?u=va(c,r):r.push(c),u=r[0]||u),(c=te.__b)&&c(a);e:if(typeof G=="function"){m=s.length;try{if(P=a.props,_=(c=G.prototype)&&c.render,B=(c=G.contextType)&&i[c.__c],w=c?B?B.props.value:c.__:i,(l=t.__c)?(a.__c=l,2&l.__g&&(l.__g|=1)):(_?a.__c=l=new G(P,w):(a.__c=l=new ka(P,w),l.constructor=G,l.render=xr),B&&B.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),_&&(l.__s||(l.__s=l.state),G.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=Ke({},l.__s)),Ke(l.__s,G.getDerivedStateFromProps(P,l.__s)))),p=l.props,y=l.state,l.__v=a,t.__c){if(P!==p&&_&&!G.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(P,w),a.__v==t.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(P,l.__s,w)===!1){a.__v!=t.__v&&(l.props=P,l.state=l.__s,l.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(q){q&&(q.__=a)}),_a.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&s.push(l),u=Ve(t);break e}l.componentWillUpdate&&l.componentWillUpdate(P,l.__s,w),_&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(p,y,h)})}else _&&!G.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),_&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=w,l.props=P,l.__P=e,l.__g&=-5,M=te.__r,E=_?1:25;do l.__g&=-9,M&&M(a),c=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--E);_&&(_a.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=Ke({},i,l.getChildContext())),_&&t.__c&&l.getSnapshotBeforeUpdate&&(h=l.getSnapshotBeforeUpdate(p,y)),R=c&&c.type===Le&&c.key==null?c.props.children:c,P.__P&&(c=u,o=(e=P.__P).namespaceURI,d=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(q){q&&Qa(q,q)}),t.__k=null),u=t.__k&&Ve(t,0)),u=Dt(e,R,a,t,i,o,r,s,u,d,v),P.__P&&(a.__e=null,u=c),a.__u&=-161,C&&C.some(Ge),l.__h.length&&s.push(l),1&l.__g&&(l.__g&=-4)}catch(q){if(s.length=m,a.__v=null,d||r)if(q&&q.then){if(a.__u|=128|d,r){for(~(L=r.indexOf(u||void 0))||(L=r.length);(H=r[L-1])&&H.nodeType==8;)L--;for(;L<r.length;L++)if(H=r[L])if(r[L]=null,f){if(H==T)break}else{if(H.nodeType!=8)break;H.data.startsWith("$s")&&(T=va(f=H))}}if(!f){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;f=u}(c=va(f=a.__c.__z||(a.__c.__z=f)))?(a.__e=f,u=c):a.__e=u,u=u&&u.nextSibling}else r&&r.some(Ge);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(N){N&&(N.__=a)}),q&&q.then||It(a),(c=t.__c)&&c.__v!=a&&((a.__c=c).__v=a),te.__e(q,a,t)}}else u=a.__e=Pr(t.__e,a,t,i,o,r,s,d,v,e);return(c=te.diffed)&&c(a),u}function va(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function It(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(It))}function Ot(e,a,t){for(var i=0;i<t.length;)Xa(t[i++],t[i++],t[i++]);te.__c&&te.__c(a,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(r){r.call(o)})}catch(r){te.__e(r,o.__v)}})}function Pr(e,a,t,i,o,r,s,u,d,v){var c,C,m,l,p,y,h,P,_=t.props||$a,{props:B,type:w}=a;if(w=="svg"?o="http://www.w3.org/2000/svg":w=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((p=r[c])&&(w?p.localName==w:p.nodeType==3)){e=p,r[c]=null;break}}if(!e){if(P=v.ownerDocument||document,!w)return P.createTextNode(B);e=P.createElementNS(o,w,B.is?B:v),u&&(te.__m&&te.__m(a,r),u=!1),r=null}if(w){if(v=w=="template"&&e.content||e,r=w=="textarea"&&B.defaultValue!=null?null:r&&Za.call(v.childNodes),!u&&r)for(_={},c=0;c<e.attributes.length;c++)_[(p=e.attributes[c]).name]=p.value;for(c in _)p=_[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in B)||c=="value"&&("defaultValue"in B)||c=="checked"&&("defaultChecked"in B)||fa(e,c,null,p,o);for(c in B)p=B[c],c=="children"?l=p:c=="dangerouslySetInnerHTML"?C=p:c=="value"?y=p:c=="checked"?h=p:u&&typeof p!="function"||_[c]===p||fa(e,c,p,_[c],o);C?(u||m&&(C.__html==m.__html||C.__html==e.innerHTML)||(e.innerHTML=C.__html),a.__k=[]):(m&&(e.textContent=""),(w=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&wr.test(w))&&(o="http://www.w3.org/1999/xhtml"),Dt(v,l,a,t,i,o,r,s,r?r[0]:t.__k&&Ve(t,0),u,d),r&&r.some(Ge)),u&&w!="textarea"||(c="value",w=="progress"&&y==null?e.removeAttribute(c):y==null||y===e[c]&&(w!="progress"||y)||fa(e,c,y,_[c],o),c="checked",h!=null&&h!=e[c]&&fa(e,c,h,_[c],o))}else _===B||u&&e.data==B||(e.data=B);return e}function Xa(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(o){te.__e(o,t)}}function Qa(e,a,t){var i,o,r,s;if(te.unmount&&te.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||Xa(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(u){te.__e(u,a)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&Qa(i[s],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(o=va(i,r=[]))&&(i==e.__e&&r.some(Ge),Ge(o),Ge(i)),Ge(e.__e)),e.__e=e.__c=e.__=null}function xr(e,a,t){return this.constructor(e,t)}function Nt(e,a){var t,i,o,r;te.__&&te.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=Ze(Le,{children:[e]}),o=[],r=[],Ya(a,a.__k,i||$a,$a,a.namespaceURI,i?null:a.firstChild?Za.call(a.childNodes):null,o,i?i.__e:a.firstChild,t,r),Ot(o,a.__k,r),a.__k.props.children=null}function jt(e){function a(t){var i,o;return this.getChildContext||(i=new Set,(o={})[a.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(s){s.__g|=4,qa(s)})},this.sub=function(r){i.add(r);var s=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),s&&s.call(r)}}),t.children}return a.__c="__cC"+Rt++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function Er(e){return e.children}function Ut(e,a){return Ze(Er,{__P:a,children:e})}te={__e:function(e,a,t,i){for(var o,r,s;a=a.__;)if((o=a.__c)&&(a=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(r=o.constructor)&&r.getDerivedStateFromError)&&o.setState(r.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,i||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(u){e=u}}throw ya=0,e}},xt=0,_r=function(e){return e!=null&&e.constructor===ra},ka.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=Ke({},this.state)),typeof e=="function"&&(e=e(Ke({},t),this.props)),e&&(Ke(t,e),this.__v&&(a&&this.__k.push(a),qa(this)))},ka.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),qa(this))},ka.prototype.render=Le,Ne=[],ya=0,Et=function(e,a){return e.__v.__b-a.__v.__b},ba=Symbol(),Mt=/(PointerCapture)$|Capture$/i,Ja=0,Wa={},Rt=0;var qt,$e,Ft,et=Object.is,sa=0,Jt=[],wa=[],be=te,{__r:Ht,diffed:Gt,__c:Kt,unmount:Vt}=be;function Ta(e){var a=qt++;be.__h&&be.__h($e,a,sa||e),sa=0;var t=$e.__H||($e.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function g(e){return sa=1,Mr(Xt,e)}function Mr(e,a,t){var i,o=Ta(2);return o.t=e,o.__c||(o.__=[t?t(a):Xt(void 0,a),function(r){var s=(o.__N||o.__)[0],u=o.t(s,r);et(s,u)||(o.__N=[u,o.__[1]],o.__c.setState({}))}],o.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(i=$e.shouldComponentUpdate,function(r,s,u){var d=this.__H;if(!d)return!0;var v=!1,c=this.props!=r;if(d.__.some(function(m){m.__N&&(v=!0,et(m.__[0],m.__N[0])||(c=!0))}),i){var C=i.call(this,r,s,u);return v?C||c:C}return!v||c}))),o.__}function D(e,a){var t=Ta(3);!be.__s&&Yt(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,$e.__H.__h.push(t))}function U(e){return sa=5,Sa(function(){return{current:e}},[])}function Sa(e,a){var t=Ta(7);return Yt(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function oa(e,a){return sa=8,Sa(function(){return e},a)}function ge(e){var a=$e.context[e.__c],t=Ta(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub($e)),a.props.value):e.__}function Zt(e){for(var a,t=[],i=function(){try{ia(a)}catch(o){e?be.__e(o,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw o},t.push(a))}};a=wa.shift();)i();wa=t}function Rr(){var e;do for(Zt(1);e=Jt.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(ia),a.__h.some(at),a.__h=[]}catch(t){a.__h=[],be.__e(t,e.__v)}}while(wa.length)}be.__k=Zt,be.__r=function(e){Ht&&Ht(e);var a=e.__c,t=a.__H;t&&($e==a?a.__h=[]:(t.__h.some(ia),t.__h.some(at)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),$e=a,qt=0},be.diffed=function(e){Gt&&Gt(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&Wt(Jt.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),$e=null},be.__c=function(e,a){a.some(function(t){try{t.__h.some(ia),t.__h=t.__h.filter(function(i){return!i.__||at(i)})}catch(i){t.__h=[function(){throw i}]}}),Kt&&Kt(e,a)},be.unmount=function(e){Vt&&Vt(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(o){try{if(o.__P&&o.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}o.__P=t,Wt(wa.push(o))}else ia(o)}catch(r){a=r}}),i.__H=void 0,a&&be.__e(a,i.__v))};var zt=typeof requestAnimationFrame=="function";function Br(e){var a=function(){clearTimeout(t),zt&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=zt&&requestAnimationFrame(a)}function Wt(e){e!=1&&Ft==be.requestAnimationFrame||((Ft=be.requestAnimationFrame)||Br)(Rr)}function ia(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function at(e){e.__c=e.__()}function Yt(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!et(t,e[i])})}function Xt(e,a){return typeof a=="function"?a(e):a}var en=function(e,a,t,i){var o;a[0]=0;for(var r=1;r<a.length;r++){var s=a[r++],u=a[r]?(a[0]|=s?1:2,t[a[r++]]):a[++r];s===3?i[0]=u:s===4?i[1]=Object.assign(i[1]||{},u):s===5?(i[1]=i[1]||{})[a[++r]]=u:s===6?i[1][a[++r]]+=u+"":s?(o=e.apply(u,en(e,u,t,["",null])),i.push(o),u[0]?a[0]|=2:(a[r-2]=0,a[r]=o)):i.push(u)}return i},Qt=new Map;function V(e){var a=Qt.get(this);return a||(a=new Map,Qt.set(this,a)),(a=en(this,a.get(e)||(a.set(e,a=function(t){for(var i,o,r=1,s="",u="",d=[0],v=function(m){r===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):r===3&&(m||s)?(d.push(3,m,s),r=2):r===2&&s==="..."&&m?d.push(4,m,0):r===2&&s&&!m?d.push(5,0,!0,s):r>=5&&((s||!m&&r===5)&&(d.push(r,0,s,o),r=6),m&&(d.push(r,m,0,o),r=6)),s=""},c=0;c<t.length;c++){c&&(r===1&&v(),v(c));for(var C=0;C<t[c].length;C++)i=t[c][C],r===1?i==="<"?(v(),d=[d],r=3):s+=i:r===4?s==="--"&&i===">"?(r=1,s=""):s=i+s[0]:u?i===u?u="":s+=i:i==='"'||i==="'"?u=i:i===">"?(v(),r=1):r&&(i==="="?(r=5,o=s,s=""):i==="/"&&(r<5||t[c][C+1]===">")?(v(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(v(),r=2):s+=i),r===3&&s==="!--"&&(r=4,d=d[0])}return v(),d}(e)),a),arguments,[])).length>1?a:a[0]}var de=jt({toast:()=>{},askConfirm:async()=>!1});var la={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var an="sawang-lang";function Lr(){try{return localStorage.getItem(an)==="en"?"en":"id"}catch(e){return"id"}}var da=Lr();function tn(){if(typeof document<"u")document.documentElement.lang=da}tn();var ze=()=>da,nn=()=>da==="en"?"en-GB":"id-ID";function rn(e){da=e,tn();try{localStorage.setItem(an,e)}catch(a){}}var sn=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),tt=null;function Dr(e){if(!tt)tt=Object.keys(la).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((o,r)=>{if(r%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:la[a]}});for(let a of tt){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((o,r)=>{i[o]=t[r+1]}),sn(a.en,i)}return null}function n(e,a){let t=e;if(da==="en"&&e)t=(Object.prototype.hasOwnProperty.call(la,e)?la[e]:null)||(a?null:Dr(e))||e;return a?sn(t,a):t}var k=(e)=>e;var j=V.bind(W),Ca="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ce(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function De(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function Pe(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function cn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function ua(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Pa(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{cn(t.call(a))}catch(r){}return}let o=a.tagName==="VIDEO"?a:a.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(r){}}function xa(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{cn(a.call(e))}catch(t){}}var on={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,language:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},ln={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function J({name:e}){if(on[e])return on[e];if(ln[e])return ln[e];return null}function mn({onToggle:e}){let a=ze()==="en";return j`<button
    type="button"
    class="lang-toggle"
    lang=${a?"id":"en"}
    aria-label=${a?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${a?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${a?"":"on"}>ID</span><span class=${a?"on":""}>EN</span>
  </button>`}function Ea(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var We=[],dn=!1,Ar='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function pn(e){if(!e)return[];return Array.from(e.querySelectorAll(Ar)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function Ir(){if(dn)return;dn=!0,document.addEventListener("keydown",(e)=>{if(!We.length)return;let a=We[We.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=pn(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],o=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(r===o||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function qe({onClose:e,className:a,labelledBy:t,children:i}){let o=U(e);o.current=e;let r=U(null);return D(()=>{Ir();let s=document.activeElement,u={onClose:()=>o.current&&o.current(),card:r.current};We.push(u),document.body.classList.add("modal-open");let d=r.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let v=pn(d)[0];if(v)v.focus();else d.focus()}return()=>{let v=We.indexOf(u);if(v>=0)We.splice(v,1);if(!We.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),j`<div
    class="modal-backdrop"
    onMouseDown=${(s)=>{if(s.target===s.currentTarget)e()}}
  >
    <div
      ref=${r}
      class=${"modal-card "+(a||"")}
      role="dialog"
      aria-modal="true"
      aria-labelledby=${t}
      tabIndex=${-1}
    >
      ${i}
    </div>
  </div>`}function Ma({value:e,options:a,onChange:t,invalid:i,ariaLabel:o}){let[r,s]=g(!1),u=U(null),d=U(null),v=U(null),c=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return D(()=>{if(!r)return;let m=u.current,l=(h)=>{if(m&&!m.contains(h.target))s(!1)},p=(h)=>{if(h.key==="Escape"){if(s(!1),h.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(Ca,l),document.addEventListener("keydown",p,!0);let y=d.current;if(y){let h=y.querySelector(".select-opt.active")||y.querySelector(".select-opt");if(h)h.focus()}return()=>{document.removeEventListener(Ca,l),document.removeEventListener("keydown",p,!0)}},[r]),j`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let l=d.current;if(!l)return;let p=Array.from(l.querySelectorAll(".select-opt"));if(!p.length)return;let y=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(y+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(y-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
    <button
      ref=${v}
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
    ${r&&j`<ul class="select-menu" role="listbox" ref=${d}>
      ${a.map((m)=>j`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(t(m.value),s(!1),v.current)v.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var un=[k("Januari"),k("Februari"),k("Maret"),k("April"),k("Mei"),k("Juni"),k("Juli"),k("Agustus"),k("September"),k("Oktober"),k("November"),k("Desember")],Or=[k("Min"),k("Sen"),k("Sel"),k("Rab"),k("Kam"),k("Jum"),k("Sab")];function Ra({value:e,onChange:a,ariaLabel:t}){let[i,o]=g(!1),[r,s]=g(new Date),[u,d]=g({left:8,top:8}),v=U(null),c=U(null),C=U(null),m=(M)=>{let[E,R,f]=M.split("-");return`${f}/${R}/${E}`},l=()=>{if(i){o(!1);return}if(e){let[L,H]=e.split("-").map(Number);s(new Date(L,H-1,1))}else s(new Date);let M=C.current.getBoundingClientRect(),E=268,R=Math.min(Math.max(8,M.left),window.innerWidth-E-8),f=320,T=M.bottom+6+f>window.innerHeight-8?Math.max(8,M.top-f-6):M.bottom+6;d({left:R,top:T}),o(!0)},p=(M)=>{if(o(!1),a)a(M)};D(()=>{if(!i)return;let M=(R)=>{let f=v.current,T=c.current;if(f&&f.contains(R.target))return;if(T&&T.contains(R.target))return;o(!1)},E=(R)=>{if(R.key==="Escape")o(!1),R.stopPropagation()};return document.addEventListener(Ca,M),document.addEventListener("keydown",E,!0),()=>{document.removeEventListener(Ca,M),document.removeEventListener("keydown",E,!0)}},[i]);let y=r.getFullYear(),h=r.getMonth(),P=new Date(y,h,1).getDay(),_=new Date(y,h+1,0).getDate(),B=Ce(),w=[];for(let M=0;M<P;M++)w.push(j`<span key=${"e"+M}></span>`);for(let M=1;M<=_;M++){let E=`${y}-${String(h+1).padStart(2,"0")}-${String(M).padStart(2,"0")}`;w.push(j`<button
      key=${E}
      type="button"
      class=${"date-day"+(E===B?" today":"")+(E===e?" selected":"")}
      aria-label=${`${M} ${n(un[h])} ${y}`}
      aria-current=${E===e?"date":null}
      onClick=${()=>p(E)}
    >
      ${String(M)}
    </button>`)}return j`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${C}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(i)}
      onClick=${l}
    >
      <span class="date-label">${e?m(e):n("Pilih tanggal")}</span>
      <${J} name="calendar" />
    </button>
    ${i&&Ut(j`<div
        ref=${c}
        class="date-pop"
        role="dialog"
        aria-label=${n("Pilih tanggal")}
        style=${`left:${u.left}px;top:${u.top}px`}
      >
        <div class="date-head">
          <button
            type="button"
            class="date-nav"
            aria-label=${n("Bulan sebelumnya")}
            onClick=${()=>s(new Date(y,h-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(un[h])} ${y}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>s(new Date(y,h+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${Or.map((M)=>j`<span key=${M} class="date-dow">${n(M)}</span>`)}
          ${w}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>p(Ce())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function gn({title:e,body:a,okText:t,onClose:i}){return j`<${qe} onClose=${()=>i(!1)} labelledBy="confirmTitle">
    <div class="dialog-head">
      <h2 id="confirmTitle">${e}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${()=>i(!1)}>
        ×
      </button>
    </div>
    <p class="confirm-body">${a}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${()=>i(!1)}>
        ${n("Batal")}
      </button>
      <button type="button" class="btn danger" onClick=${()=>i(!0)}>
        ${t||n("Hapus")}
      </button>
    </div>
  <//>`}var La={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},ca="#EFF1EE",nt=2097152,rt=24,it=40;function xe(e){let a=e||{};return{name:(a.name||La.name).trim()||La.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function Nr(e){let a=xe(e);return a.label?`${a.name} · ${a.label}`:a.name}function st(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function hn(e){let a=xe(e),t=a.backgroundColor?[`--brand-bg-color:${a.backgroundColor}`]:[],i=st(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function Ba(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function fn(e){let a=xe(e),t=Nr(a);document.title=t,Ba("name","apple-mobile-web-app-title",a.name),Ba("property","og:site_name",a.name),Ba("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),Ba("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function jr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(k("Gambar tidak bisa dibaca."))),i.src=e})}function Ur(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function bn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(k("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(k("Gambar kosong."));let o=URL.createObjectURL(e);try{let r=await jr(o),s=r.naturalWidth||r.width,u=r.naturalHeight||r.height;if(!s||!u)throw Error(k("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),v=d.getContext("2d");if(!v){if(e.size<=nt)return e;throw Error(k("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,u));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(u*c));let C=/^#[0-9A-Fa-f]{6}$/.test(a)?a:ca;v.fillStyle=C,v.fillRect(0,0,d.width,d.height),v.drawImage(r,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let l=await Ur(d,m);if(l&&l.size>0&&l.size<=nt)return l}if(e.size<=nt)return e;throw Error(k("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var kn=V.bind(W);function vn({mode:e,onAuth:a,branding:t,onToggleLang:i}){let o=xe(t),[r,s]=g(""),[u,d]=g(""),[v,c]=g(!1),[C,m]=g(""),[l,p]=g(!1),y=U(null);D(()=>{if(s(""),d(""),c(!1),m(""),y.current)y.current.focus()},[e]);let h=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(k("Kata sandi minimal 6 karakter."));return}if(r!==u){m(k("Kata sandi tidak sama."));return}}else if(!r){m(k("Kata sandi belum diisi."));return}p(!0);try{let B=await a(e,r);if(B)m(B||k("Gagal masuk."))}finally{p(!1)}},P=e==="setup";return kn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${h}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&kn`<span class="brand-label">${o.label}</span>`}
        </span>
        <${mn} onToggle=${i} />
      </div>
      <h2 id="authTitle">${P?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${P?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${y}
            id="authPass"
            name="password"
            type=${v?"text":"password"}
            autocomplete=${P?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(_)=>s(_.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${v?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            aria-pressed=${String(v)}
            title=${v?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            onClick=${()=>c(!v)}
          >
            <${Ea} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!P}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${u}
          onInput=${(_)=>d(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${l}>
        ${P?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(C)}</p>
    </form>
  </div>`}var ma=V.bind(W);function yn({empty:e,routeType:a,brandName:t,brandLabel:i,onHome:o,onScan:r,onAdd:s,onRecordings:u,onSettings:d,updateBadge:v,canLogout:c,onLogout:C}){let[m,l]=g(!1);D(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let _=(B)=>{if(B.key==="Escape")l(!1)};return document.addEventListener("keydown",_),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",_)}},[m]),D(()=>{if(typeof window>"u"||typeof document>"u")return;let _=!1,B=0,w=0,M=(f)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let T=f.touches[0];if(!T)return;if(!m&&T.clientX>24)return;_=!0,B=T.clientX,w=T.clientY},E=(f)=>{if(!_)return;_=!1;let T=f.changedTouches[0];if(!T)return;let L=T.clientX-B,H=T.clientY-w;if(Math.abs(H)>50||Math.abs(L)<Math.abs(H)*1.5)return;if(!m&&L>=60)l(!0);else if(m&&L<=-60)l(!1)},R=()=>{_=!1};return document.addEventListener("touchstart",M,{passive:!0}),document.addEventListener("touchend",E,{passive:!0}),document.addEventListener("touchcancel",R,{passive:!0}),()=>{document.removeEventListener("touchstart",M),document.removeEventListener("touchend",E),document.removeEventListener("touchcancel",R)}},[m]);let p=(_)=>()=>{l(!1),_()},y=a==="live"||a==="cam",h=a==="rec",P=i?`${t} · ${i}`:t;return ma`<${Le}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label=${n("Buka menu")}
        title=${n("Buka menu")}
        aria-expanded=${String(m)}
        onClick=${()=>l(!0)}
      >
        <${J} name="menu" />
      </button>
      <div class="brand" title=${P}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${t}</h1>
          ${i&&ma`<span class="brand-label">${i}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>l(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${P}>
          <${J} name="brand" />
          <span class="brand-text">
            <h1>${t}</h1>
            ${i&&ma`<span class="brand-label">${i}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label=${n("Tutup menu")}
          title=${n("Tutup menu")}
          onClick=${()=>l(!1)}
        >
          <${J} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(y?" active":"")}
          aria-current=${y?"page":"false"}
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
          onClick=${p(u)}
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
          class=${"btn side-link"+(a==="settings"?" active":"")}
          aria-current=${a==="settings"?"page":"false"}
          title=${n("Setelan")}
          onClick=${p(d)}
        >
          <${J} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${v&&ma`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&ma`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${p(C)}>
          <${J} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var Fr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Hr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",pa=new URLSearchParams(location.search).get("mode")||(Fr||!Hr?"hls":"mse");function $n(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Gr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return k("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return k("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function _n(e,a,t){let i=!1,o=!1,r=null,s=null,u=()=>{},d=setTimeout(()=>{if(!o)m(k("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},pa==="hls"?15000:12000),v=(l,p,y)=>{if(t)t(l,p,y)};v("",k("Menghubungkan"),k("Menghubungkan…"));let c=()=>{if(o||i)return;o=!0,clearTimeout(d),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let C=()=>{if(i)return;i=!0,clearTimeout(d);try{if(s)s.close()}catch(l){}try{if(r)r.close()}catch(l){}u()},m=(l)=>{if(i)return;i=!0,clearTimeout(d),v("error",k("Gagal"),Gr(l||k("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(r)r.close()}catch(p){}u()};if(pa==="mse"){let l=a();s=new WebSocket($n(l)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,y=new p;e.src=URL.createObjectURL(y);let h=null,P=!1,_=0,B=[],w=()=>{if(!h||h.updating||!B.length||i)return;let R=B.shift();_-=R.byteLength;try{h.appendBuffer(R)}catch(f){if(f.name==="QuotaExceededError")if(B.unshift(R),_+=R.byteLength,e.buffered.length)try{h.remove(0,Math.max(0,e.currentTime-10))}catch(L){}else m(k("Video tersendat."));else m(f.message||k("Gagal memutar video."))}},M=()=>{if(!h||h.updating||i)return;let R=e.buffered;if(!R.length)return;let f=e.currentTime-15;if(f>R.start(0)+5)try{h.remove(R.start(0),f)}catch(T){}},E=()=>{if(P||s.readyState!==1||y.readyState!=="open")return;P=!0;let R=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((f)=>p.isTypeSupported(`video/mp4; codecs="${f}"`));s.send(JSON.stringify({type:"mse",value:R.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},y.addEventListener("sourceopen",E,{once:!0}),s.onopen=E,s.onmessage=(R)=>{if(i)return;if(typeof R.data==="string"){let f;try{f=JSON.parse(R.data)}catch(T){return}if(f.type==="error")m(f.value||k("Gagal memuat video."));else if(f.type==="mse")try{h=y.addSourceBuffer(f.value),h.mode="segments",h.addEventListener("updateend",()=>{if(i)return;let T=e.buffered;if(T.length){let L=T.end(T.length-1);if(Math.abs(e.currentTime-L)>1.5)e.currentTime=Math.max(0,L-0.2)}M(),w()}),e.play().catch(()=>{}),w()}catch(T){m(T.message||k("Browser tidak mendukung pemutaran video ini."))}}else{let f=new Uint8Array(R.data);if(B.push(f),_+=f.byteLength,B.length>240||_>8388608)B.splice(0,Math.floor(B.length/2)),_=B.reduce((T,L)=>T+L.byteLength,0);w()}}}else if(pa==="hls")e.onerror=()=>m(k("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=a();s=new WebSocket($n(l)),s.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let p=typeof r.addTransceiver==="function";if(p){let y=new MediaStream,h=r.addTransceiver("video",{direction:"recvonly"});y.addTrack(h.receiver.track);let P=r.addTransceiver("audio",{direction:"recvonly"});y.addTrack(P.receiver.track),e.srcObject=y}else r.onaddstream=(y)=>{e.srcObject=y.stream};s.onopen=async()=>{try{r.onicecandidate=(h)=>{if(h.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:h.candidate.candidate}))};let y=p?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(y),s.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(y){m(k("Gagal menghubungkan."))}},s.onmessage=async(y)=>{try{let h=JSON.parse(y.data);if(h.type==="webrtc/candidate")await r.addIceCandidate({candidate:h.value,sdpMid:"0"});else if(h.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:h.value});else if(h.type==="error")m(h.value||k("Gagal memuat video."))}catch(h){}}}if(s)s.onclose=()=>m(k("Koneksi terputus.")),s.onerror=()=>m(k("Gagal menghubungkan."));return C}var Kr=V.bind(W);function Da({videoRef:e,streamKey:a,getName:t,paused:i,onState:o,retry:r,style:s,ariaLabel:u,muted:d}){let v=U(t);v.current=t;let c=U(o);c.current=o;let C=U(d!==!1);return C.current=d!==!1,D(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),D(()=>{let m=e.current;if(!m||i)return;m.muted=C.current;let l=_n(m,()=>v.current(),(p,y,h)=>{if(c.current)c.current(p,y,h)});return()=>{l()}},[a,i,r]),Kr`<video ref=${e} autoplay playsinline style=${s} aria-label=${u}></video>`}var ot=null;function lt(e){ot=e}async function dt(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function wn(e,a){let t=await dt(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(ot)ot()}return t}async function ee(e,a){let t=await wn(e,a),i={};try{i=await t.json()}catch(o){}if(!t.ok){let o=t.status===502||t.status===503||t.status===504?k("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||o);throw r.status=t.status,r}return i}var ut=()=>dt("/api/auth/status").then((e)=>e.json()),Tn=(e)=>ee("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Sn=(e)=>ee("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Cn=()=>dt("/api/auth/logout",{method:"POST"}).catch(()=>{}),Pn=(e,a,t=!1)=>ee("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),xn=()=>ee("/api/streams"),En=()=>ee("/api/meta"),Mn=()=>ee("/api/scan"),Rn=(e)=>ee("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ct=(e)=>wn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),Bn=(e)=>ee("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Ln=(e,a,t,i)=>ee("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),Dn=(e)=>ee("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var An=()=>ee("/api/branding",{cache:"no-store"}),In=(e)=>ee("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),On=()=>ee("/api/branding",{method:"DELETE"}),Nn=()=>ee("/api/branding/background",{method:"DELETE"}),jn=(e,a="image/jpeg")=>ee("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),mt=()=>ee("/api/recordings/settings"),pt=(e)=>ee("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Un=()=>ee("/api/recordings/status"),Fn=()=>ee("/api/recordings/usage"),Hn=(e)=>ee("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function Ye(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Aa=(e,a)=>{let[t,i,o]=a.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(t,i-1,o).getTime()),to:String(new Date(t,i-1,o+1).getTime())});return ee("/api/recordings?"+r.toString())},Ia=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),Gn=(e,a,t,i=4)=>ee("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),ga=()=>ee("/api/update/status"),Kn=()=>ee("/api/update/check",{method:"POST"}),Vn=()=>ee("/api/update/apply",{method:"POST"}),zn=(e)=>ee("/api/fs/dirs?path="+encodeURIComponent(e||"")),Wn=(e,a)=>ee("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function Oa(e,a,t){let i=await mt(),o=new Set(e.concat([a])),r=new Set(i.cameras===null?o:i.cameras);if(t)r.add(a);else r.delete(a);let s=Array.from(o).every((u)=>r.has(u))?null:Array.from(r);return pt(Object.assign({},i,{cameras:s}))}var Na=()=>ee("/api/adb"),qn=()=>ee("/api/adb/open",{method:"POST"});var ja=V.bind(W),Ae="PointerEvent"in window;function Ua({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:o,onOpen:r,onEdit:s,onDelete:u}){let{toast:d,askConfirm:v}=ge(de),c=U(null),C=U(null),m=U(null),l=U(e.name);l.current=e.name;let[p,y]=g({state:"",label:k("Menghubungkan"),msg:""}),[h,P]=g(0),[_,B]=g(!1),[w,M]=g({s:1,x:0,y:0}),[E,R]=g(!1),[f,T]=g(!1),[L,H]=g(null),[G,q]=g(!1),N=U(null),K=U(null),he=U(0),ne=U(0),_e=(b,x,F)=>{let A=C.current;if(!A)return{s:b,x,y:F};let Y=(b-1)*A.clientWidth/2,re=(b-1)*A.clientHeight/2;return{s:b,x:Math.max(-Y,Math.min(Y,x)),y:Math.max(-re,Math.min(re,F))}},ce=(b)=>{let x=Math.max(1,Math.min(5,Math.round(b*100)/100));if(x===1)M({s:1,x:0,y:0});else M(_e(x,w.x,w.y))},Se=(b,x,F,A)=>{if(w.s===1||b&&b.closest&&b.closest(".overlay, button"))return!1;return N.current={id:x,x:F,y:A,vx:w.x,vy:w.y,s:w.s},R(!0),!0},ae=(b,x,F)=>{let A=N.current;if(!A||b!==A.id)return;let Y=A.vx+(x-A.x),re=A.vy+(F-A.y);M(_e(A.s,Y,re))},ye=(b)=>{let x=N.current;if(!x||b!==x.id)return;N.current=null,R(!1)},X=(b)=>{if(!Se(b.target,b.pointerId,b.clientX,b.clientY))return;b.currentTarget.setPointerCapture(b.pointerId)},ie=(b)=>ae(b.pointerId,b.clientX,b.clientY),Q=(b)=>ye(b.pointerId),z=(b)=>{let x=b.touches[0];if(x&&Se(b.target,x.identifier,x.clientX,x.clientY))b.preventDefault()},Z=(b)=>{let x=N.current;if(!x)return;for(let F=0;F<b.touches.length;F++){let A=b.touches[F];if(A.identifier===x.id){b.preventDefault(),ae(A.identifier,A.clientX,A.clientY);return}}},se=(b)=>{for(let x=0;x<b.changedTouches.length;x++)ye(b.changedTouches[x].identifier)},ue=(b)=>{if(b.button!==0)return;if(!Se(b.target,-1,b.clientX,b.clientY))return;b.preventDefault();let x=(A)=>ae(-1,A.clientX,A.clientY),F=()=>{window.removeEventListener("mousemove",x),window.removeEventListener("mouseup",F),ye(-1)};window.addEventListener("mousemove",x),window.addEventListener("mouseup",F)},ke=async(b,x)=>{try{let F=await Gn(l.current,b,x,4);if(F&&F.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(F.error||k("tidak ada keterangan"))}))}catch(F){let A=F&&F.status?F.message||k("tidak ada keterangan"):k("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(A)}))}},me=()=>{let b=K.current;if(!b)return;let x=Math.max(0,500-(performance.now()-he.current));if(K.current=null,H(null),window.clearTimeout(ne.current),x>0)ne.current=window.setTimeout(()=>ke(b,"stop"),x);else ke(b,"stop")},Me=(b)=>{if(window.clearTimeout(ne.current),K.current===b)return;if(K.current){let x=K.current;K.current=null,H(null),ke(x,"stop")}K.current=b,he.current=performance.now(),H(b),ke(b,"start")};D(()=>{let b=()=>me();window.addEventListener("blur",b);let x=()=>q(ua()===c.current);return document.addEventListener("fullscreenchange",x),document.addEventListener("webkitfullscreenchange",x),()=>{if(window.removeEventListener("blur",b),document.removeEventListener("fullscreenchange",x),document.removeEventListener("webkitfullscreenchange",x),window.clearTimeout(ne.current),K.current){let F=K.current;K.current=null,ke(F,"stop")}}},[]);let je=()=>{if(f)me();T(!f)},Ue=()=>{let b=m.current;if(!b||!b.videoWidth)return;let x=document.createElement("canvas");x.width=b.videoWidth,x.height=b.videoHeight;let F=x.getContext("2d");if(!F)return;F.drawImage(b,0,0),x.toBlob((A)=>{if(!A)return;let Y=document.createElement("a"),re=URL.createObjectURL(A),fe="download"in HTMLAnchorElement.prototype;if(Y.href=re,Y.download=`${l.current}-${Date.now()}.jpg`,!fe)Y.target="_blank";Y.click(),setTimeout(()=>URL.revokeObjectURL(re),fe?1000:1e4)},"image/jpeg",0.9)},Oe=()=>{let b=c.current;if(!b)return;if(ua()===b)xa();else Pa(b)},Fe=async()=>{let b=l.current;if(await v({title:n("Hapus kamera {name}?",{name:b}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(b)},ve=(b,x,F)=>ja`<button
    type="button"
    key=${b}
    data-dir=${b}
    class=${L===b?"active":""}
    aria-label=${x}
    onPointerDown=${(A)=>{A.preventDefault(),A.currentTarget.setPointerCapture(A.pointerId),Me(b)}}
    onPointerUp=${me}
    onPointerCancel=${me}
    onLostPointerCapture=${me}
    onTouchStart=${Ae?null:(A)=>{A.preventDefault(),Me(b)}}
    onTouchEnd=${Ae?null:me}
    onTouchCancel=${Ae?null:me}
    onMouseDown=${Ae?null:(A)=>{if(A.button!==0)return;if(A.preventDefault(),K.current===b)return;Me(b);let Y=()=>{window.removeEventListener("mouseup",Y),me()};window.addEventListener("mouseup",Y)}}
    onKeyDown=${(A)=>{if((A.key==="Enter"||A.key===" ")&&!A.repeat)A.preventDefault(),Me(b)}}
    onKeyUp=${(A)=>{if(A.key==="Enter"||A.key===" ")me()}}
    onBlur=${me}
  >
    <${J} name=${F} />
  </button>`,O="cam"+(pa==="mse"?" mse":"")+(w.s>1?" zoomed":"")+(E?" dragging":"");return ja`<article class=${O} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${C}
      onPointerDown=${X}
      onPointerMove=${ie}
      onPointerUp=${Q}
      onPointerCancel=${Q}
      onTouchStart=${Ae?null:z}
      onTouchMove=${Ae?null:Z}
      onTouchEnd=${Ae?null:se}
      onTouchCancel=${Ae?null:se}
      onMouseDown=${Ae?null:ue}
    >
      <${Da}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>l.current}
        paused=${o}
        retry=${h}
        style=${`transform:translate(${w.x}px, ${w.y}px) scale(${w.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(b,x,F)=>y({state:b,label:x,msg:F||""})}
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
            onClick=${()=>B(!_)}
          >
            <${J} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Ue}>
            <${J} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${G?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Oe}
          >
            <${J} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(p.msg?" show":"")}>
        <span class="msg-text">${n(p.msg)}</span>
        <button type="button" class="retry" hidden=${p.state!=="error"} onClick=${()=>P(h+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>ce(w.s-0.25)}>
          <${J} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>ce(1)}
        >
          ${w.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>ce(w.s+0.25)}>
          <${J} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${J} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${a&&ja`<button type="button" class="btn ptz-toggle" aria-expanded=${String(f)} onClick=${je}>
          <${J} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${J} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${Fe}>
          <${J} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&ja`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!f}>
        ${t&&ve("up-left",n("Kiri atas"),"upLeft")}
        ${ve("up",n("Atas"),"up")}
        ${t&&ve("up-right",n("Kanan atas"),"upRight")}
        ${ve("left",n("Kiri"),"left")}
        ${ve("right",n("Kanan"),"right")}
        ${t&&ve("down-left",n("Kiri bawah"),"downLeft")}
        ${ve("down",n("Bawah"),"down")}
        ${t&&ve("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var gt=V.bind(W),Jn=[{value:"",label:k("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Zn(e){if(!e)return k("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return k("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Yn({mode:e,editName:a,editMeta:t,prefill:i,streams:o,onClose:r,onSaved:s,onRenamed:u}){let{toast:d}=ge(de),v=e==="edit"?a||"":"",[c,C]=g({name:v,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,l]=g(e==="edit"&&t?t.vendor:""),[p,y]=g({}),[h,P]=g(!1),[_,B]=g(null),[w,M]=g(0),[E,R]=g(!1),[f,T]=g(""),[L,H]=g("preview-state"),[G,q]=g({state:"",label:"",msg:""}),[N,K]=g(!1),[he,ne]=g(!1),[_e,ce]=g({text:"",ok:!0}),Se=U(e==="add"&&i&&i.xaddr?i.xaddr:""),ae=U(null);ae.current=_;let ye=U(null),X=U(null),ie=U({});ie.current.name=ye.current;let Q=(O,b)=>(x)=>{if(ie.current[O]=x,b)b.current=x};D(()=>{if(ye.current){if(ye.current.focus(),v)ye.current.select()}return()=>{if(ae.current&&ae.current.name)ct(ae.current.name)}},[]);let z=(O)=>{y((b)=>{if(!(O in b))return b;let x=Object.assign({},b);return delete x[O],x})},Z=(O)=>{if(O&&ae.current&&ae.current.name)ct(ae.current.name);B(null),R(!1),T(""),H("preview-state"),q({state:"",label:"",msg:""})},se=(O,b)=>{if(C((x)=>{let F=Object.assign({},x);return F[O]=b,F}),z(O),ae.current)Z(!0)},ue=(O)=>{if(l(O),z("vendor"),O!=="ezviz")C((b)=>Object.assign({},b,{serial:""}));if(ae.current)Z(!0)},ke=(O)=>{let b={},x=c.name.trim();if(O){let Be=Zn(x);if(Be)b.name=Be}let F=c.ip.trim(),A=c.url.trim(),Y=c.serial.trim();if(Y&&!/^[A-Za-z0-9_-]{4,64}$/.test(Y))b.serial=k("Nomor seri tidak valid.");if(Y&&!m)b.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");let re="",fe="";if(A.indexOf("rtsp://")===0||A.indexOf("rtsps://")===0)re=A;else if(A.indexOf("/")===0)fe=A;else if(A)b.url=k("Alamat video harus diawali rtsp:// atau /.");if(!F&&!re&&!Se.current&&!b.url)b.ip=k("Isi IP kamera atau alamat video kamera.");if(Object.keys(b).length)return{errors:b};return{errors:b,body:{name:x,ip:F,user:c.user,pass:c.pass,url:re,path:fe,xaddr:Se.current,vendor:m,serial:Y}}},me=(O)=>{y(O);let b=Object.keys(O)[0];if(b){let x=ie.current[b];if(x&&x.focus)x.focus()}},Me=async()=>{ce({text:"",ok:!0}),y({});let O=ke(!1);if(Object.keys(O.errors).length){me(O.errors);return}let b=c.name.trim()||"preview",x=Object.assign({},O.body,{name:b});Z(!0),K(!0),R(!0),T("Menguji koneksi…"),H("preview-state");try{let F=await Rn(x),A={name:F.preview,brand:F.brand||"",model:F.model||""};ae.current=A,B(A),M((re)=>re+1);let Y=[A.brand,A.model].filter(Boolean).join(" ");T(Y?n("Terhubung: {camera}",{camera:Y}):n("Terhubung. Menunggu video…"))}catch(F){H("preview-state error"),T(F.message||k("Gagal menghubungkan."))}finally{K(!1)}},je=(O,b,x)=>{if(q({state:O,label:b,msg:x||""}),O==="live"){let F=ae.current,A=F?[F.brand,F.model].filter(Boolean).join(" "):"";H("preview-state ok"),T(A?n("Terhubung: {camera}",{camera:A}):n("Langsung"))}else if(O==="error")H("preview-state error"),T(x||k("Gagal menghubungkan."))},Ue=async(O)=>{O.preventDefault(),ce({text:"",ok:!0});let b=c.name.trim();if(v){let Y=Zn(b);if(Y){me({name:Y});return}let re=c.serial.trim(),fe={};if(re&&!/^[A-Za-z0-9_-]{4,64}$/.test(re))fe.serial=k("Nomor seri tidak valid.");if(re&&!m)fe.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(fe).length){me(fe);return}let Be=m!==(t?.vendor||"")||re!==(t?.serial||"");if(b===v&&!Be){r();return}ne(!0);try{await Ln(v,b,m,re);let He=v;r(),d(b===v?n("Kamera {name} diperbarui",{name:b}):n("Kamera {old} diubah menjadi {name}",{old:He,name:b})),u(He,b)}catch(He){ce({text:He.message||k("Gagal menyimpan."),ok:!1})}finally{ne(!1)}return}y({});let x=ke(!0);if(Object.keys(x.errors).length){me(x.errors);return}ne(!0);let F=ae.current?Object.assign({},x.body,{preview:ae.current.name}):x.body,A=c.record;try{let Y=await Bn(F),re=[Y.brand,Y.model].filter(Boolean).join(" "),fe="";try{await Oa(Object.keys(o),b,A)}catch(Be){fe=Be.message||k("tidak ada keterangan")}if(Z(!0),r(),s(b),d(re?n("Kamera {name} ditambahkan ({camera})",{name:b,camera:re}):n("Kamera {name} ditambahkan",{name:b})),fe)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(fe)}))}catch(Y){if(L.indexOf("error")>=0)T(""),H("preview-state"),R(!1),B(null);ce({text:Y.message||k("Gagal menyimpan."),ok:!1})}finally{ne(!1)}},Oe=m==="ezviz",Fe=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Jn.find((O)=>O.value===m)||{label:m}).label}):"",ve=(O)=>gt`<span class="field-error" data-error-for=${O} hidden=${!p[O]}>${n(p[O]||"")}</span>`;return gt`<${qe} onClose=${()=>{Z(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${v?"editing":""} novalidate onSubmit=${Ue}>
      <div class="dialog-head">
        <h2 id="addTitle">${v?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{Z(!0),r()}}
        >
          ×
        </button>
      </div>
      <div class="form-grid">
        <label>
          <span>${n("Nama kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${Q("name",ye)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${p.name?"invalid":null}
            value=${c.name}
            onInput=${(O)=>se("name",O.currentTarget.value)}
          />
          ${ve("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${Ma}
            value=${m}
            options=${Jn.map((O)=>({value:O.value,label:n(O.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${ue}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${ve("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Oe}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${Q("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(O)=>se("serial",O.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${ve("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${Q("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${p.ip?"invalid":null}
            value=${c.ip}
            onInput=${(O)=>se("ip",O.currentTarget.value)}
          />
          ${ve("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${Q("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(O)=>se("user",O.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${Q("pass")}
              name="pass"
              type=${h?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(O)=>se("pass",O.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(h)}
              title=${h?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{P(!h),window.setTimeout(()=>{if(ie.current.pass)ie.current.pass.focus()},0)}}
            >
              <${Ea} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${Q("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${p.url?"invalid":null}
            value=${c.url}
            onInput=${(O)=>se("url",O.currentTarget.value)}
          />
          ${ve("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(O)=>C((b)=>Object.assign({},b,{record:O.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!E}>
        <div id="previewMount">
          ${_&&gt`<div class="preview-cam">
            <${Da}
              videoRef=${X}
              streamKey=${w}
              getName=${()=>ae.current?ae.current.name:""}
              retry=${w}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${je}
            />
            <span class=${"state "+G.state} hidden=${!G.label}>${n(G.label)}</span>
            <div class=${"msg"+(G.msg?" show":"")}>
              <span class="msg-text">${n(G.msg)}</span>
              <button type="button" class="retry" hidden=${G.state!=="error"} onClick=${Me}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${L} role="status" aria-live="polite">${n(f)}</p>
      </div>
      <p id="addResult" class=${"result "+(_e.ok?"ok":"error")} role="status" hidden=${!_e.text}>
        ${n(_e.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{Z(!0),r()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${N} onClick=${Me}>
          ${N?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${he}>
          ${he?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Xe=V.bind(W);function Fa({segments:e,loading:a,error:t,activeId:i,showCamera:o,onPick:r}){if(a)return Xe`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return Xe`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return Xe`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;return Xe`<ul class="rec-list">
    ${e.map((s)=>Xe`<li key=${s.id} class=${i===s.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(i===s.id?" active":"")}
          onClick=${()=>r(s)}
        >
           ${o&&Xe`<span class="rec-cam" title=${s.camera}>${s.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${De(s.startedAt)}–${De(s.endedAt)}</span>
             <span class="rec-size">${Pe(s.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${s.id}&dl=1`}>${n("Unduh")}</a>
      </li>`)}
  </ul>`}var ht=V.bind(W),Ha="PointerEvent"in window;function Xn(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Ga({src:e,label:a,variant:t,onBackLive:i,onClose:o,toast:r}){let s=U(null),u=U(null),d=U(null),v=U(!1),[c,C]=g(!1),[m,l]=g(!1),[p,y]=g({text:"0:00 / 0:00",seek:0}),h=U(r);h.current=r,D(()=>{let f=u.current;if(!f||!e)return;f.muted=!1,l(!1),f.src=e,v.current=!1,y({text:"0:00 / 0:00",seek:0}),f.play().catch(()=>{});let T=()=>C(!f.paused),L=()=>l(f.muted),H=()=>{let q=`${Xn(f.currentTime)} / ${Xn(f.duration)}`;if(!v.current&&Number.isFinite(f.duration)&&f.duration>0){let N=Math.round(f.currentTime/f.duration*1000);y({text:q,seek:N})}else y((N)=>({text:q,seek:N.seek}))},G=()=>{let q=f.error&&f.error.code;if(q&&h.current)h.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:q}))};return f.addEventListener("play",T),f.addEventListener("pause",T),f.addEventListener("timeupdate",H),f.addEventListener("loadedmetadata",H),f.addEventListener("durationchange",H),f.addEventListener("volumechange",L),f.addEventListener("error",G),T(),L(),H(),()=>{f.removeEventListener("play",T),f.removeEventListener("pause",T),f.removeEventListener("timeupdate",H),f.removeEventListener("loadedmetadata",H),f.removeEventListener("durationchange",H),f.removeEventListener("volumechange",L),f.removeEventListener("error",G),f.pause(),f.removeAttribute("src"),f.load()}},[e]);let P=()=>{let f=u.current;if(!f)return;if(f.paused)f.play().catch(()=>{});else f.pause()},_=()=>{let f=u.current;if(!f)return;f.muted=!f.muted,l(f.muted)},B=()=>{if(ua()){xa();return}let f=s.current&&s.current.closest(".cam-playback")||s.current;if(f)Pa(f)},w=()=>{v.current=!0},M=(f)=>{let T=u.current,L=Number(f.currentTarget.value);if(y((H)=>({text:H.text,seek:L})),T&&Number.isFinite(T.duration)&&T.duration>0)T.currentTime=L/1000*T.duration},E=()=>{v.current=!1},R=ht`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${w}
    onInput=${M}
    onPointerUp=${E}
    onPointerCancel=${E}
    onTouchStart=${Ha?null:w}
    onTouchEnd=${Ha?null:E}
    onTouchCancel=${Ha?null:E}
    onMouseDown=${Ha?null:()=>{w();let f=()=>{window.removeEventListener("mouseup",f),E()};window.addEventListener("mouseup",f)}}
    onBlur=${E}
  />`;if(t==="cam")return ht`<div class="cam-playback player" ref=${s}>
      <div class="pb-stage">
        <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${a||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${_}
            >
              <${J} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${B}>
              <${J} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${P}>
          <${J} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${R}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return ht`<div class="player" ref=${s}>
    <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${P}>
        <${J} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
      ${R}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${_}
      >
        <${J} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${B}>
        <${J} name="full" />
      </button>
    </div>
  </div>`}var ft=V.bind(W);function Qn({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:o,initialDate:r="",recStatus:s,refreshStatus:u,recVersion:d,onBack:v,onEdit:c,onDelete:C}){let{toast:m}=ge(de),[l,p]=g(r||Ce()),[y,h]=g([]),[P,_]=g(!0),[B,w]=g(""),[M,E]=g(null),[R,f]=g(null),T=U(null);D(()=>{p(r||Ce())},[r]),D(()=>{let X=`#/cam/${e.name}?date=${encodeURIComponent(l||Ce())}`;if(location.hash!==X)history.replaceState(null,"",X)},[e.name,l]);let L=s&&s.cameras?s.cameras[e.name]:void 0,H=!!L&&L.state==="recording",G=!s||!s.settings?!0:s.settings.cameras===null||s.settings.cameras.indexOf(e.name)>=0,[q,N]=g(G);D(()=>{N(G)},[G,e.name]);let K=!!(s&&s.cameras),he=!1,ne="",_e="rec-note";if(K)if(L&&L.state==="recording")he=!1;else if(L&&L.state==="connecting")he=!0,ne=n("Menghubungkan perekam…");else if(L&&L.state==="error")he=!0,ne=n("Rekaman gagal: {reason}",{reason:n(L.error||k("tidak ada keterangan"))}),_e="rec-note error";else he=!0,ne=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");D(()=>{let X=!0,ie=async(z=!1)=>{if(!z)_(!0),w("");try{let Z=await Aa(e.name,l||Ce());if(!X)return;h(Z.segments||[])}catch(Z){if(!X||z)return;h([]),w(Z.message||k("tidak ada keterangan"))}finally{if(X&&!z)_(!1)}};ie();let Q=Ye(()=>{ie(!0)});return()=>{X=!1,Q()}},[e.name,l,d]),D(()=>{if(L&&L.state==="connecting"){let X=setTimeout(()=>u(),1000);return()=>clearTimeout(X)}},[s,e.name]),D(()=>{if(R&&T.current){let X=T.current.getBoundingClientRect(),ie=window.innerHeight||document.documentElement.clientHeight,Q=0;if(X.top<0)Q=X.top;else if(X.bottom>ie)Q=Math.min(X.bottom-ie,X.top);if(Q)window.scrollBy(0,Q)}},[R]);let ce=(X)=>{f(null),E(null),p(X)},Se=(X)=>{E(X.id),f(X)},ae=()=>{f(null),E(null),u()},ye=async(X)=>{let ie=X.currentTarget.checked;N(ie);try{await Oa(o,e.name,ie),m(n(ie?k("Rekaman {name} diaktifkan"):k("Rekaman {name} dimatikan"),{name:e.name})),u(),setTimeout(()=>u(),1500)}catch(Q){N(!ie),m(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(Q.message||k("tidak ada keterangan"))}))}};return ft`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${v}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!H}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!R}>
          ${!R&&ft`<${Ua}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${H}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${C}
          />`}
        </div>
        ${R&&ft`<div ref=${T}>
          <${Ga}
            key=${R.id}
            src=${Ia(R.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:De(R.startedAt),to:De(R.endedAt)})}
            onBackLive=${ae}
            toast=${m}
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
                checked=${q}
                onChange=${ye}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${Ra} value=${l} ariaLabel=${n("Pilih tanggal")} onChange=${ce} />
          </div>
        </div>
        <p id="camRecNote" class=${_e} hidden=${!he}>${ne}</p>
        <${Fa}
          segments=${y}
          loading=${P}
          error=${B}
          activeId=${M}
          showCamera=${!1}
          onPick=${Se}
        />
      </div>
    </div>
  </section>`}var bt=V.bind(W);function er({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",recVersion:o,onBack:r,onOpenSettings:s}){let{toast:u}=ge(de),[d,v]=g(t),[c,C]=g(i||Ce()),[m,l]=g([]),[p,y]=g(!0),[h,P]=g(""),[_,B]=g(null),[w,M]=g(null),E=[{value:"",label:n("Semua kamera")}].concat(e.map((T)=>({value:T,label:T}))),R=e.join("|");D(()=>{v(t)},[t]),D(()=>{C(i||Ce())},[i]),D(()=>{if(!a||!d)return;if(e.indexOf(d)<0)v("")},[a,R,d]),D(()=>{let T=new URLSearchParams;if(d)T.set("camera",d);T.set("date",c||Ce());let L=`#/rekaman?${T.toString()}`;if(location.hash!==L)history.replaceState(null,"",L)},[d,c]),D(()=>{M(null),B(null);let T=!0,L=async(G=!1)=>{if(!G)y(!0),P("");try{let q=await Aa(d,c||Ce());if(!T)return;l(q.segments||[])}catch(q){if(!T||G)return;l([]),P(q.message||k("tidak ada keterangan"))}finally{if(T&&!G)y(!1)}};L();let H=Ye(()=>{L(!0)});return()=>{T=!1,H()}},[d,c,o]);let f=(T)=>{B(T.id),M(T)};return bt`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${r}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${s}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${Ma} value=${d} options=${E} ariaLabel=${n("Kamera")} onChange=${v} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Ra} value=${c} ariaLabel=${n("Pilih tanggal")} onChange=${C} />
          </div>
        </div>
        <${Fa}
          segments=${m}
          loading=${p}
          error=${h}
          activeId=${_}
          showCamera=${!d}
          onPick=${f}
        />
      </div>
      <div class=${"rec-right"+(w?" has-player":"")}>
        ${w?bt`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:De(w.startedAt),to:De(w.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{M(null),B(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Ga}
                key=${w.id}
                src=${Ia(w.id,!1)}
                variant="page"
                toast=${u}
              />`:bt`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var Ka=V.bind(W),ar={status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function tr({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:o,statusError:r,devices:s,scanning:u}=e;return Ka`<${qe} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let v=[d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return Ka`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${v}</span>
          </div>
          ${d.existing?Ka`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:Ka`<button
                type="button"
                class="btn"
                onClick=${()=>i({ip:d.ip,xaddr:d.onvif?d.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${u} onClick=${a}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${t}>${n("Tutup")}</button>
    </div>
  <//>`}var kt=V.bind(W);function nr(){let[e,a]=g(null),[t,i]=g(!1),[o,r]=g("");D(()=>{Na().then(a).catch(()=>a({}))},[]);let s=async()=>{i(!0),r("");try{await qn(),a({supported:!0,open:!0})}catch(u){r(u.message||k("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{i(!1)}};if(!e)return null;if(!e.supported)return kt`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return kt`<div id="adbPanel" class="settings-panel">
    <div class="upd-row">
      <div class="upd-info">
        <span class="upd-title">${n("Akses ADB")}</span>
        <span class="upd-state" role="status">
          ${t?n("Layar TV akan menampilkan menu Pengaturan selama beberapa detik."):e.open?n("Terbuka di {address}",{address:`${location.hostname}:5555`}):n("Tertutup")}
        </span>
        <span class="upd-checked">${n("Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.")}</span>
      </div>
      <div class="upd-actions">
        <button type="button" class="btn primary" disabled=${t||e.open} onClick=${s}>
          ${t?n("Membuka…"):e.open?n("ADB sudah terbuka"):n("Buka ADB")}
        </button>
      </div>
    </div>
    ${o&&kt`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Ie=V.bind(W),Vr=[{label:k("Kertas"),value:""},{label:k("Hangat"),value:"#F5F0E6"},{label:k("Sejuk"),value:"#EDF3F8"},{label:k("Mawar"),value:"#F7EEF1"},{label:k("Gelap"),value:"#1F2933"}],vt=/^#[0-9A-Fa-f]{6}$/;function rr({branding:e,contentOnly:a}){let t=xe(e);return Ie`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${hn(t)}
    aria-hidden="true"
  ></div>`}function ir({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=ge(de),o=xe(e),[r,s]=g(o.name),[u,d]=g(o.label),[v,c]=g(o.backgroundColor),[C,m]=g({}),[l,p]=g(""),[y,h]=g(!1),[P,_]=g(!1),[B,w]=g(null),[M,E]=g(""),[R,f]=g(""),[T,L]=g(!1),H=U(null),G=U("");D(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),h(!1),w(null),E(""),f(""),L(!1),G.current)URL.revokeObjectURL(G.current),G.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),D(()=>()=>{if(G.current)URL.revokeObjectURL(G.current)},[]);let q=o.hasImage&&!T,N=R||(q?st(o):""),K=vt.test(v.trim())?v.trim().toUpperCase():ca,he=`--brand-preview-color:${K};${N?`--brand-preview-image:url("${N}")`:""}`,ne=(z)=>m((Z)=>Z[z]?Object.assign({},Z,{[z]:""}):Z),_e=()=>{let z={},Z=r.trim(),se=u.trim(),ue=v.trim().toUpperCase();if(!Z)z.name=k("Nama aplikasi wajib diisi.");else if(Array.from(Z).length>rt)z.name=k("Nama aplikasi maksimal 24 karakter.");if(Array.from(se).length>it)z.label=k("Label lokasi maksimal 40 karakter.");if(ue&&!vt.test(ue))z.color=k("Warna latar harus format #RRGGBB.");return z},ce=()=>{if(G.current)URL.revokeObjectURL(G.current),G.current=""},Se=async(z)=>{let Z=z.currentTarget,se=Z.files&&Z.files[0];if(Z.value="",!se)return;ne("image");try{let ue=await bn(se,vt.test(v.trim())?v.trim():ca);ce();let ke=URL.createObjectURL(ue);G.current=ke,w(ue),E(se.name),f(ke),L(!1)}catch(ue){m((ke)=>Object.assign({},ke,{image:ue.message||k("Gambar gagal diproses.")}))}},ae=()=>{if(ce(),w(null),E(""),f(""),o.hasImage)L(!0);ne("image")},ye=async()=>{let z=_e();if(m(z),Object.keys(z).some((Z)=>z[Z]))return;_(!0),p(""),h(!1);try{if(B)await jn(B,B.type||"image/jpeg");else if(T&&o.hasImage)await Nn();let Z=await In({name:r.trim(),label:u.trim(),backgroundColor:v.trim().toUpperCase()});ce(),w(null),E(""),f(""),L(!1),a(Z),t(n("Tampilan disimpan"))}catch(Z){p(Z.message||k("Gagal menyimpan tampilan.")),h(!0)}finally{_(!1)}},X=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),p(""),h(!1);try{let Z=await On();ce(),w(null),E(""),f(""),L(!1),a(Z),t(n("Tampilan dikembalikan ke default"))}catch(Z){p(Z.message||k("Gagal mengembalikan tampilan.")),h(!0)}finally{_(!1)}},ie=r.trim()||"Sawang",Q=u.trim();return Ie`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${rt}
            autocomplete="off"
            class=${C.name?"invalid":""}
            value=${r}
            onInput=${(z)=>{s(z.currentTarget.value),ne("name")}}
          />
          ${C.name&&Ie`<span class="field-error" role="alert">${n(C.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${it}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${C.label?"invalid":""}
            value=${u}
            onInput=${(z)=>{d(z.currentTarget.value),ne("label")}}
          />
          ${C.label&&Ie`<span class="field-error" role="alert">${n(C.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Vr.map((z)=>Ie`<button
                key=${z.value||"default"}
                type="button"
                class=${"brand-swatch"+(v.trim().toUpperCase()===z.value?" active":"")}
                style=${`background:${z.value||ca};color:${z.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(v.trim().toUpperCase()===z.value)}
                title=${n(z.label)}
                onClick=${()=>{c(z.value),ne("color")}}
              ><span>${n(z.label)}</span></button>`)}
          </div>
          <input
            id="brandColor"
            name="brandColor"
            type="text"
            maxlength="7"
            autocomplete="off"
            spellcheck="false"
            placeholder="#EFF1EE"
            class=${C.color?"invalid":""}
            value=${v}
            onInput=${(z)=>{c(z.currentTarget.value),ne("color")}}
          />
          ${C.color&&Ie`<span class="field-error" role="alert">${n(C.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${H}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${Se}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${P} onClick=${()=>H.current&&H.current.click()}>
              ${N?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${N&&Ie`<button type="button" class="btn del" disabled=${P} onClick=${ae}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${M||(q?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${C.image&&Ie`<span class="field-error" role="alert">${n(C.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(y?" error":"")} role="status" aria-live="polite">${n(l)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${P} onClick=${X}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${P} onClick=${ye}>
            ${P?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(N?" has-image":"")} style=${he}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${J} name="brand" />
                <span class="brand-text">
                  <strong>${ie}</strong>
                  ${Q&&Ie`<small>${Q}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${K}`}></span>
                <span>${K}</span>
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
  </div>`}var zr=V.bind(W);function sr({hasPassword:e,onSaved:a}){let{toast:t}=ge(de),[i,o]=g(""),[r,s]=g(""),[u,d]=g(""),[v,c]=g(""),[C,m]=g(!0),[l,p]=g(!1),[y,h]=g(!1);return zr`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(_)=>{if(_.preventDefault(),c(""),e&&!y&&!i){c(k("Kata sandi saat ini belum diisi.")),m(!1);return}if(r.length<6){c(k("Kata sandi minimal 6 karakter.")),m(!1);return}if(r!==u){c(k("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await Pn(y?"":i,r,y),o(""),s(""),d(""),h(!1),t(n("Kata sandi diperbarui")),a()}catch(B){c(B.message||k("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||y}>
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
          <button type="button" class="pass-reset-link" onClick=${()=>{h(!y),c("")}}>
            ${y?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!y}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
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
            value=${u}
            onInput=${(_)=>d(_.currentTarget.value)}
          />
        </label>
      </div>
      <p id="passMsg" class=${"result "+(C?"ok":"error")} role="status" hidden=${!v}>${n(v)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${l}>
          ${l?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var Je=V.bind(W);function or({initialPath:e,onClose:a,onChoose:t}){let[i,o]=g(""),[r,s]=g(null),[u,d]=g([]),[v,c]=g([]),[C,m]=g(""),[l,p]=g(""),[y,h]=g(""),[P,_]=g(!1),[B,w]=g(!0),M=async(f)=>{h(""),_(!1),w(!0);try{let T=await zn(f||"");o(T.path),s(T.parent),m(T.path),c(T.shortcuts||[]),d(T.dirs||[]),p("")}catch(T){d([]),h(T.message||k("Gagal membuka folder.")),_(!0)}finally{w(!1)}};D(()=>{M(e||"")},[]);let E=async()=>{let f=l.trim();if(!f){h(k("Nama folder belum diisi.")),_(!0);return}try{let T=await Wn(i,f);await M(T.path)}catch(T){h(T.message||k("Gagal membuat folder.")),_(!0)}},R=(f,T,L)=>Je`<li key=${f}>
      <button type="button" onClick=${T}>
        <span>${f}</span>
        ${L&&Je`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Je`<${qe} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(f)=>{f.preventDefault(),M(C.trim())}}
    >
      <input
        value=${C}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(f)=>m(f.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((f)=>Je`<button key=${f.path} type="button" class="btn" onClick=${()=>M(f.path)}>${f.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${B?Je`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:Je`
            ${r?R("..",()=>M(r)):null}
            ${u.map((f)=>R(f.name,()=>M(f.path),!f.writable))}
            ${!r&&!u.length?Je`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${l}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(f)=>p(f.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${E}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(P?" error":"")} role="status" aria-live="polite">${n(y)}</p>
    <div class="dialog-actions">
      <button type="button" class="btn" onClick=${a}>${n("Batal")}</button>
      <button
        type="button"
        class="btn primary"
        onClick=${()=>{if(i)t(i);a()}}
      >
        ${n("Pilih folder ini")}
      </button>
    </div>
  <//>`}var Re=V.bind(W),Wr=536870912,qr=6;function lr({streams:e,version:a}){let{toast:t,askConfirm:i}=ge(de),[o,r]=g(""),[s,u]=g(0),[d,v]=g(null),[c,C]=g("");D(()=>{let E=!0,R=()=>Fn().then((T)=>{if(!E)return;v(T),C("")}).catch((T)=>{if(E)C(T.message||k("Gagal memuat pemakaian penyimpanan."))});R();let f=Ye(R);return()=>{E=!1,f()}},[a,s]);let m=async(E,R)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:E}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Pe(R)}),ok:n("Hapus rekaman")}))return;r(E);try{await Hn(E),t(n("Rekaman {name} dihapus",{name:E}))}catch(T){t(n("Gagal menghapus rekaman: {reason}",{reason:n(T.message||k("tidak ada keterangan"))}))}finally{r(""),u((T)=>T+1)}};if(!d&&!c)return null;let l=d?d.totalBytes:0,p=d?d.limitBytes:0,y=`${Math.round(p/1e9)} GB`,h=Math.max(0,p-l),P=d&&d.disk?Math.max(0,d.disk.free-Wr):h,_=Math.min(h,P),B=p>0?l/p*100:0,w=l>0&&B<1?"<1%":`${Math.min(100,Math.round(B))}%`,M=(E)=>`usage-c${E%qr}`;return Re`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Re`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Re`<div class="usage-body">
      <p class="usage-total">
        <strong>${Pe(l)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:y,percent:w})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((E,R)=>Re`<span
            key=${E.name}
            class=${M(R)}
            style=${`width:${p>0?Math.min(100,E.bytes/p*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((E,R)=>Re`<li key=${E.name}>
            <i class=${"usage-dot "+M(R)}></i>
            <span class="usage-name">
              ${e.indexOf(E.name)>=0?n("Rekaman {name}",{name:E.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:E.name})}
            </span>
            ${e.indexOf(E.name)<0&&Re`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(E.name,E.bytes)}>
              ${o===E.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Pe(E.bytes)}</span>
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
        ${P<h&&Re` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:y})}`}
      </p>`}
      ${!d.folderOk&&Re`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var Va=V.bind(W);function dr({streams:e,onSaved:a}){let{toast:t}=ge(de),[i,o]=g(""),[r,s]=g("7"),[u,d]=g("30"),[v,c]=g("1"),[C,m]=g(new Set(e)),[l,p]=g(!0),[y,h]=g(!0),[P,_]=g(""),[B,w]=g(!1),[M,E]=g(!1),[R,f]=g(!1),[T,L]=g(0),H=e.join("|");D(()=>{let N=!0;return mt().then((K)=>{if(!N)return;o(K.dir||""),s(String(K.maxDays||7)),d(String(K.maxGB||30)),c(String(K.segmentMinutes||1)),p(K.cameras===null),m(new Set(K.cameras===null?e:K.cameras||[]))}).catch((K)=>{if(!N)return;_(K.message||k("Gagal memuat setelan rekaman.")),w(!0)}).finally(()=>{if(N)h(!1)}),()=>{N=!1}},[]),D(()=>{if(!l)return;m(new Set(H?H.split("|"):[]))},[H,l]);let G=(N,K)=>{p(!1),m((he)=>{let ne=new Set(he);if(K)ne.add(N);else ne.delete(N);return ne})},q=async()=>{_(""),w(!1);let N=e.every((K)=>C.has(K))?null:Array.from(C);E(!0);try{await pt({dir:i.trim(),maxDays:Number(r),maxGB:Number(u),segmentMinutes:Number(v),cameras:N}),t(n("Setelan rekaman disimpan")),L((K)=>K+1),a()}catch(K){_(K.message||k("Gagal menyimpan setelan rekaman.")),w(!0)}finally{E(!1)}};return Va`<div id="recSettingsPage">
    <${lr} streams=${e} version=${T} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${y||M} onClick=${()=>f(!0)}>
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
            onInput=${(N)=>s(N.currentTarget.value)}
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
            value=${u}
            onInput=${(N)=>d(N.currentTarget.value)}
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
            value=${v}
            onInput=${(N)=>c(N.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((N)=>Va`<label key=${N}>
              <input
                type="checkbox"
                value=${N}
                checked=${C.has(N)}
                onChange=${(K)=>G(N,K.currentTarget.checked)}
              />
              ${N}
            </label>`)}
          ${!e.length&&Va`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(B?" error":"")} role="status" aria-live="polite">${n(P)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${y||M} onClick=${q}>
          ${M?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${R&&Va`<${or}
      initialPath=${i}
      onClose=${()=>f(!1)}
      onChoose=${(N)=>o(N)}
    />`}
  </div>`}var yt=V.bind(W),Jr=[k("Unduh pembaruan"),k("Periksa berkas"),k("Pasang")],Zr=60000;function ur({status:e,done:a}){let t=a?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,o=e.progress||0,r=i?Math.min(100,Math.round(o/i*100)):0,[s,u]=g(!1);D(()=>{if(u(!1),t!==2)return;let C=window.setTimeout(()=>u(!0),Zr);return()=>window.clearTimeout(C)},[t]);let d=e.latest,v=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][t],c=[i?n("{done} dari {total}",{done:Pe(o),total:Pe(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][t];return yt`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${v}</span>
      ${t===0&&i?yt`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Jr.map((C,m)=>{let l=m<t?"done":m===t?"active":"",p=m===0&&t===0&&i>0;return yt`<li key=${C} class=${l} aria-current=${l==="active"?"step":null}>
          <span
            class=${"upd-track"+(l==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?r:null}
            aria-label=${p?n(C):null}
          ><span style=${p?`width:${r}%`:null}></span></span>
          <span class="upd-step">${l==="done"?"✓ ":""}${n(C)}</span>
        </li>`})}
    </ol>
  </div>`}var Qe=V.bind(W),Yr=(e)=>new Date(e*1000).toLocaleString(nn(),{dateStyle:"long",timeStyle:"short"}),Xr=500;function cr(){let{askConfirm:e}=ge(de),[a,t]=g(null),[i,o]=g(!1),[r,s]=g(""),[u,d]=g(""),[v,c]=g(!1);D(()=>{ga().then((p)=>{if(t(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),D(()=>{if(!u)return;let p=0,y=!0,h=async()=>{try{let{version:P}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!y)return;if(P!==u){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let _=await ga();if(!y)return;if(_.state==="error"){t(_),s(_.error||k("Pembaruan gagal. Coba lagi.")),d("");return}if(_.state!=="idle")t(_)}catch(P){if(!y)return;t((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}p=window.setTimeout(h,Xr)};return h(),()=>{y=!1,window.clearTimeout(p)}},[u]);let C=async()=>{o(!0),s("");try{t(await Kn())}catch(p){s(p.message||k("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{t(await Vn()),d(a.current)}catch(y){s(y.message||k("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return Qe`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return Qe`<div class="settings-panel">
      ${!!u?Qe`<${ur} status=${a} done=${v} />`:Qe`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
              </span>
              <span class="upd-state">
                ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${a.checkedAt?Qe`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Yr(a.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${C}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${a.updateAvailable&&Qe`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:a.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>`}var Te=V.bind(W),$t=[{id:"recording",path:"rekaman",icon:"recordings",label:k("Rekaman"),note:k("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:k("Tampilan"),note:k("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:k("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:k("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:k("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:k("ADB"),note:""}];function pr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let a=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return a&&{tab:$t.find((t)=>t.path===a[1])?.id}}function mr({name:e,legend:a,options:t,value:i,onChange:o}){return Te`<div class="settings-panel choice" role="radiogroup" aria-label=${a}>
    <span class="field-label">${a}</span>
    ${t.map((r)=>Te`<label key=${r.value} lang=${e==="lang"?r.value:void 0}>
        <input type="radio" name=${e} value=${r.value} checked=${i===r.value} onChange=${()=>o(r.value)} />
        <span>${r.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function gr({tab:e,streams:a,branding:t,theme:i,auth:o,updateSupported:r,updateBadge:s,onRecordingSaved:u,onBrandingSaved:d,onTheme:v,onLang:c,onPasswordSaved:C}){let[m,l]=g(!1);D(()=>{Na().then((P)=>l(!!P.supported)).catch(()=>{})},[]),D(()=>window.scrollTo(0,0),[e]);let p={password:!o.canChangePassword,update:!r,adb:!m},y=$t.find((P)=>P.id===(e||"recording")),h;if(y.id==="recording")h=Te`<${dr} streams=${a} onSaved=${u} />`;else if(y.id==="appearance")h=Te`<${mr}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${i}
        onChange=${v}
      />
      <${ir} branding=${t} onSaved=${d} />`;else if(y.id==="language")h=Te`<${mr}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${ze()}
      onChange=${c}
    />`;else if(y.id==="password")h=o.canChangePassword?Te`<${sr} hasPassword=${!!o.hasPassword} onSaved=${C} />`:Te`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(y.id==="update")h=Te`<${cr} />`;else h=Te`<${nr} />`;return Te`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${$t.filter((P)=>!p[P.id]).map((P)=>Te`<a
              key=${P.id}
              href=${"#/setelan/"+P.path}
              class=${"settings-link"+(P.id===y.id?" active":"")}
              aria-current=${P.id===y.id?"page":void 0}
            >
              <${J} name=${P.icon} />
              <span>${n(P.label)}</span>
              ${P.id==="update"&&s&&Te`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(y.label)}</h3>
            ${y.note&&Te`<span class="page-sub">${n(y.note)}</span>`}
          </div>
        </div>
        ${h}
      </div>
    </div>
  </section>`}var Ee=V.bind(W);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function br(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),o=new Date(a,t-1,i);return o.getFullYear()===a&&o.getMonth()===t-1&&o.getDate()===i?e:void 0}function hr(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),o=br(i.get("date")),r=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(r)return{type:"cam",name:r[1],date:o};if(t==="/rekaman"){let u=i.get("camera");return{type:"rec",camera:u&&/^[a-z0-9_-]{1,32}$/.test(u)?u:void 0,date:o}}let s=pr(t);if(s)return{type:"settings",tab:s.tab};return{type:"live"}}function Qr(){let[e,a]=g(null),[t,i]=g(!1),[o,r]=g("login"),[s,u]=g(!1),[d,v]=g([]),[c,C]=g({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=g({}),[p,y]=g(""),[h,P]=g(hr()),[_,B]=g(!1),[w,M]=g(null),[E,R]=g(ar),f=U(0),[T,L]=g(null),[H,G]=g(""),[q,N]=g(!1),[K,he]=g(0),[ne,_e]=g(!1),[ce,Se]=g(!1),[ae,ye]=g(document.documentElement.dataset.theme==="dark"?"dark":"light"),[X,ie]=g(ze()),[Q,z]=g(()=>xe(La)),Z=U(0),se=U(new Map),ue=U(h);ue.current=h;let ke=U(d);ke.current=d;let me=U(w);me.current=w;let Me=U(0),je=U(null),Ue=U(!1),Oe=oa((S)=>{G(S),window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>G(""),3000)},[]),Fe=oa((S)=>new Promise((I)=>{je.current=I,L(S)}),[]),ve=(S)=>{L(null);let I=je.current;if(je.current=null,I)I(S)},O=(S)=>{let I=se.current,le=[],pe=new Set;for(let oe of Object.keys(S)){pe.add(oe);let we=I.get(oe);if(we===void 0)we=++Z.current,I.set(oe,we);le.push({id:we,name:oe})}for(let oe of Array.from(I.keys()))if(!pe.has(oe))I.delete(oe);v(le)},b=oa(async()=>{try{let S=await Un();l(S||{})}catch(S){}},[]),x=oa(async()=>{y("");try{let S=await xn(),I=await En().catch(()=>null);O(S||{}),C({ptz:new Set(Array.isArray(I&&I.ptz)?I.ptz:[]),diag:new Set(Array.isArray(I&&I.ptzDiag)?I.ptzDiag:[]),vendor:I&&I.vendor?I.vendor:{},serial:I&&I.serial?I.serial:{}}),B(!0),b()}catch(S){y(k("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[b]);D(()=>(lt(()=>{i(!1),r("login")}),()=>lt(null)),[]),D(()=>{if(!t)return;ga().then((S)=>{_e(!!S.supported),Se(!!S.supported&&!!S.updateAvailable)}).catch(()=>{})},[t]),D(()=>{let S=!0;return ut().then((I)=>{if(!S)return;if(a(I),i(!!I.authed),r(I.setup?"setup":"login"),u(!0),I.authed)x()}).catch(()=>{if(!S)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),u(!0)}),()=>{S=!1}},[]),D(()=>{let S=()=>P(hr());return window.addEventListener("hashchange",S),()=>window.removeEventListener("hashchange",S)},[]),D(()=>{if(!_||h.type!=="cam")return;if(!d.some((S)=>S.name===h.name))history.replaceState(null,"",location.pathname+location.search),P({type:"live"})},[h,d,_]),D(()=>{if(!t)return;b();let S=window.setInterval(b,3000);return()=>window.clearInterval(S)},[t,b]),D(()=>{let S=()=>{if(document.hidden){if(ue.current.type!=="rec"&&ke.current.length)N(!0),Ue.current=!0;return}if(Ue.current){if(Ue.current=!1,N(!1),me.current)return;x()}};return document.addEventListener("visibilitychange",S),()=>document.removeEventListener("visibilitychange",S)},[x]),D(()=>{document.documentElement.dataset.theme=ae;let S=document.querySelector('meta[name="theme-color"]');if(S)S.setAttribute("content",ae==="dark"?"#1A1F27":"#EFF1EE")},[ae]),D(()=>{let S=!0;return An().then((I)=>{if(S)z(xe(I))}).catch(()=>{}),()=>{S=!1}},[]),D(()=>{fn(Q)},[Q,X]),D(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(Me.current)},[]);let F=async(S,I)=>{try{if(S==="setup")await Sn(I);else await Tn(I);let le=await ut().catch(()=>null);if(le)a(le),r(le.setup?"setup":"login");return i(!0),await x(),null}catch(le){return le.message||k("Gagal masuk.")}},A=async()=>{await Cn(),location.reload()},Y=(S)=>{rn(S),ie(S)},re=(S)=>{ye(S);try{localStorage.setItem("sawang-theme",S)}catch(I){}},fe=(S)=>M({type:"add",prefill:S}),Be=(S)=>M({type:"edit",name:S}),He=async()=>{let S=++f.current;R({status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let I=await Mn();if(S!==f.current)return;let le=I.devices||[],pe=I.subnet||n("jaringan lokal");R({devices:le,scanning:!1,statusError:!1,status:le.length?n("{count} perangkat ditemukan di {subnet}.",{count:le.length,subnet:pe}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:pe})})}catch(I){if(S!==f.current)return;R({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(I.message||k("tidak ada keterangan"))})})}},_t=()=>{M({type:"scan"}),He()},kr=()=>{if(w&&w.type==="add"&&w.fromScan){M({type:"scan"});return}M(null)},vr=(S,I)=>{let le=se.current.get(S);if(se.current.delete(S),le!==void 0)se.current.set(I,le);if(v((pe)=>pe.map((oe)=>oe.name===S?{id:oe.id,name:I}:oe)),C((pe)=>{let oe=new Set(pe.ptz),we=new Set(pe.diag),ta=Object.assign({},pe.vendor),na=Object.assign({},pe.serial);if(oe.delete(S))oe.add(I);if(we.delete(S))we.add(I);if(S in ta)ta[I]=ta[S],delete ta[S];if(S in na)na[I]=na[S],delete na[S];return{ptz:oe,diag:we,vendor:ta,serial:na}}),x(),ue.current.type==="cam"&&ue.current.name===S){let pe=location.hash.indexOf("?"),oe=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${I}${oe}`);let we=br(new URLSearchParams(oe.slice(1)).get("date"));P({type:"cam",name:I,date:we})}},yr=async()=>{if(ue.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),P({type:"live"});await x(),b()},wt=async(S)=>{try{if(await Dn(S),Oe(n("Kamera {name} dihapus",{name:S})),se.current.delete(S),v((I)=>I.filter((le)=>le.name!==S)),C((I)=>{let le=new Set(I.ptz),pe=new Set(I.diag),oe=Object.assign({},I.vendor),we=Object.assign({},I.serial);return le.delete(S),pe.delete(S),delete oe[S],delete we[S],{ptz:le,diag:pe,vendor:oe,serial:we}}),ue.current.type==="cam"&&ue.current.name===S)history.replaceState(null,"",location.pathname+location.search),P({type:"live"});b()}catch(I){Oe(n("Gagal menghapus kamera: {reason}",{reason:n(I.message||k("tidak ada keterangan"))}))}},$r=Sa(()=>({toast:Oe,askConfirm:Fe}),[Oe,Fe]),Tt=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let St=Ee`<${rr} branding=${Q} contentOnly=${t} />`;if(!t)return Ee`<${Le}>
      ${St}
      <${vn} mode=${o} onAuth=${F} branding=${Q} onToggleLang=${()=>Y(ze()==="en"?"id":"en")} />
    <//>`;let ea=h.type==="cam"?d.find((S)=>S.name===h.name):void 0,ha=d.map((S)=>S.name),Ct={};for(let S of ha)Ct[S]=!0;let aa=null;if(h.type==="settings")aa=Ee`<${gr}
      tab=${h.tab}
      streams=${ha}
      branding=${Q}
      theme=${ae}
      auth=${Tt}
      updateSupported=${ne}
      updateBadge=${ce}
      onRecordingSaved=${()=>{b(),he((S)=>S+1)}}
      onBrandingSaved=${(S)=>z(xe(S))}
      onTheme=${re}
      onLang=${Y}
      onPasswordSaved=${()=>a((S)=>S?Object.assign({},S,{hasPassword:!0}):S)}
    />`;else if(h.type==="rec")aa=Ee`<${er}
      streams=${ha}
      streamsReady=${_}
      initialCamera=${h.camera||""}
      initialDate=${h.date||""}
      recVersion=${K}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(h.type==="cam"){if(ea)aa=Ee`<${Qn}
        key=${ea.id}
        camera=${ea}
        hasPtz=${c.ptz.has(ea.name)}
        hasDiag=${c.diag.has(ea.name)}
        paused=${q}
        streams=${ha}
        initialDate=${h.date||""}
        recStatus=${m}
        refreshStatus=${b}
        recVersion=${K}
        onBack=${()=>{location.hash=""}}
        onEdit=${Be}
        onDelete=${wt}
      />`}else aa=Ee`<${Le}>
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((S)=>Ee`<${Ua}
            key=${S.id}
            camera=${S}
            hasPtz=${c.ptz.has(S.name)}
            hasDiag=${c.diag.has(S.name)}
            recording=${!!(m.cameras&&m.cameras[S.name]&&m.cameras[S.name].state==="recording")}
            paused=${q}
            onOpen=${(I)=>{location.hash=`#/cam/${I}`}}
            onEdit=${Be}
            onDelete=${wt}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${_t}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>fe()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Ee`<${de.Provider} value=${$r}>
    ${St}
    <div class="app-shell">
      <${yn}
        empty=${_&&d.length===0}
        routeType=${h.type}
        brandName=${Q.name}
        brandLabel=${Q.label}
        onHome=${()=>{location.hash=""}}
        onScan=${_t}
        onAdd=${()=>fe()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${ce}
        canLogout=${Tt.protected}
        onLogout=${A}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!p}>${n(p)}</div>
        ${aa}
      </div>
    ${w&&w.type==="scan"&&Ee`<${tr}
      scan=${E}
      onScan=${He}
      onClose=${()=>M(null)}
      onAdd=${(S)=>M({type:"add",prefill:S,fromScan:!0})}
    />`}
    ${w&&(w.type==="add"||w.type==="edit")&&Ee`<${Yn}
      key=${w.type==="edit"?`edit:${w.name}`:"add"}
      mode=${w.type==="edit"?"edit":"add"}
      editName=${w.type==="edit"?w.name:void 0}
      editMeta=${w.type==="edit"?{vendor:c.vendor[w.name]||"",serial:c.serial[w.name]||""}:void 0}
      prefill=${w.type==="add"?w.prefill:void 0}
      streams=${Ct}
      onClose=${kr}
      onSaved=${async(S)=>{M(null),await yr(S)}}
      onRenamed=${vr}
    />`}
    ${T&&Ee`<${gn}
      title=${T.title}
      body=${T.body}
      okText=${T.ok}
      onClose=${ve}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!H}>${H}</div>
    </div>
  <//>`}function ei(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}ei();var fr=document.getElementById("root");if(fr)Nt(Ee`<${Qr} />`,fr);})();
