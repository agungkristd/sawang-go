(()=>{var ne,Lt,Pr,Ne,Za,$a,Bt,ka,Dt,Qa,Ya,At,oa=Symbol.for("pv"),_a={},wa=[],xr=/^m(i|n|o|s|text|space)$/,It=Array.isArray,et=wa.slice,ze=Object.assign;function Ke(e){e&&e.parentNode&&e.remove()}function V(e,a,t){var i,o,r,s={},u=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?o=a[r]:s[r]=a[r];return u>2&&(s.children=u>3?et.call(arguments,2):t),Ye(e,s,i,o,null)}function Ye(e,a,t,i,o){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:oa,__v:o||++Lt,__i:-1,__u:0};return!o&&ne.vnode&&ne.vnode(r),r}function Me(e){return e.children}function va(e,a){this.props=e,this.context=a,this.__g=0}function Ve(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ve(e.__,e.__i+1)}function Xa(e){(8&e.__g||(e.__g|=8,Ne.push(e),$a++))&&Za==ne.debounceRendering||((Za=ne.debounceRendering)||queueMicrotask)(Ot)}function Ot(){try{for(var e,a,t,i,o,r,s,u=1;Ne.length;)if(ne.__k&&ne.__k(),Ne.length>u&&Ne.sort(Bt),e=Ne.shift(),u=Ne.length,e&&8&e.__g&&(o=e.__P)&&(i=(a=e.__v).__e,r=[],s=[],(t=ze({constructor:oa},a)).__v=a.__v+1,ne.vnode&&ne.vnode(t),at(o,t,a,e.__n,o.namespaceURI,32&a.__u?[i]:null,r,i||Ve(a),32&a.__u,s),t.__v=a.__v,t.__.__k[t.__i]=t,Ut(r,t,s),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(d){return d&&(t.__e=d.__e)})}finally{($a=Ne.length)&&(Za||queueMicrotask)(Ot)}}function Nt(e,a,t,i,o,r,s,u,d,y,c){var T,m,l,h,b,g,C,_=i.__k||wa;for(It(a)||(a=[a]),d=Er(t,a,_,d,g=a.length),T=0;T<g;T++)(l=t.__k[T])!=null&&(m=~l.__i&&_[l.__i]||_a,l.__i=T,C=at(e,l,m,o,r,s,u,d,y,c),h=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&tt(m.ref,null,l,m),l.ref&&c.push(l.ref,l.__c||h,l)),b=b||h,!(4&l.__u)||l.__v&&d&&d==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&C!==void 0?d=C:h&&(d=h.nextSibling):d=jt(l,d,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return t.__e=b,d}function Er(e,a,t,i,o){var r,s,u,d,y,c,T,m,l,h=t.length,b=h,g=0,C=0,_=e.__k=Array(o);for(r=0;r<o;r++)(s=a[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[r]=Ye(null,s):It(s)?s=_[r]=Ye(Me,{children:s}):s.constructor===oa&&s.__b?s=_[r]=Ye(s.type,s.props,s.key,s.ref,s.__v):_[r]=s,d=r+g,s.__=e,s.__b=e.__b+1,u=null,~(y=s.__i=Mr(s,t,d,b))&&(b--,(u=t[y])&&(u.__u|=2)),u&&u.__v?(s.__u|=16,y==d-1?g--:y==d+1?g++:y!=d&&(y>d?g--:g++,C=1)):(~y||(o>h?g--:o<h&&g++),typeof s.type!="function"&&(s.__u|=4))):_[r]=null;if(C){for(c=[],T=[],r=0;r<o;r++)if((s=_[r])&&16&s.__u){for(g=0,m=c.length;g<m;)c[l=g+m>>1]<s.__i?g=l+1:m=l;c[g]=s.__i,T[r]=g+1}for(g=c.length;r--;)T[r]&&(T[r]==g?g--:_[r].__u|=4)}if(b)for(r=0;r<h;r++)!(u=t[r])||2&u.__u||(u.__e==i&&(i=Ve(u)),nt(u,u));return i}function jt(e,a,t,i){var o,r,s,u,d;if(typeof e.type=="function"){if(e.props.__P)return a;if(o=e.__k)for(r=0;r<o.length;r++)(s=o[r])&&(s.__=e,a=jt(s,a,t,!1));return a}for(a&&!a.parentNode&&(a=Ve(e))&&!a.parentNode&&(a=null),u=e.__e,d=a;d&&d.nodeType==8;)d=d.nextSibling;for(u!=d&&(!i&&t.moveBefore&&u.parentNode?t.moveBefore(u,a):t.insertBefore(u,a||null)),a=u;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function Mr(e,a,t,i){var o,{key:r,type:s}=e,u=a[t],d=u&&!(2&u.__u);if(u===null&&r==null||d&&r==u.key&&s==u.type)return t;if(i>(d?1:0)){for(o=t-1;o>=0;o--)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o;for(o=t+1;o<a.length;o++)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o}return-1}function Rt(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function ba(e,a,t,i,o){var r,s;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||Rt(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||Rt(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(s=Ya[a]||(Ya[a]=Rr(a)),(e.__a||(e.__a={}))[a]=Qa,r=a!=(a=a.replace(Dt,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,s,r):e.removeEventListener(a,s,r));else{if(o=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(u){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function Rr(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[ka]==null)a[ka]=Qa++;else if(a[ka]<this.__a[e])return;return t(ne.event?ne.event(a):a)}}}function at(e,a,t,i,o,r,s,u,d,y){var c,T,m,l,h,b,g,C,_,R,S,H,x,M,f,P,L,D,W=a.type;if(a.constructor!==oa)return null;128&t.__u&&(d=32&t.__u,c=t.__c.__z)&&(a.__u|=d,T=r=[],c.nodeType==8?u=ya(c,r):r.push(c),u=r[0]||u),(c=ne.__b)&&c(a);e:if(typeof W=="function"){m=s.length;try{if(C=a.props,_=(c=W.prototype)&&c.render,R=(c=W.contextType)&&i[c.__c],S=c?R?R.props.value:c.__:i,(l=t.__c)?(a.__c=l,2&l.__g&&(l.__g|=1)):(_?a.__c=l=new W(C,S):(a.__c=l=new va(C,S),l.constructor=W,l.render=Br),R&&R.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),_&&(l.__s||(l.__s=l.state),W.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=ze({},l.__s)),ze(l.__s,W.getDerivedStateFromProps(C,l.__s)))),h=l.props,b=l.state,l.__v=a,t.__c){if(C!==h&&_&&!W.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(C,S),a.__v==t.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(C,l.__s,S)===!1){a.__v!=t.__v&&(l.props=C,l.state=l.__s,l.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(q){q&&(q.__=a)}),wa.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&s.push(l),u=Ve(t);break e}l.componentWillUpdate&&l.componentWillUpdate(C,l.__s,S),_&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(h,b,g)})}else _&&!W.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),_&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=S,l.props=C,l.__P=e,l.__g&=-5,H=ne.__r,x=_?1:25;do l.__g&=-9,H&&H(a),c=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--x);_&&(wa.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=ze({},i,l.getChildContext())),_&&t.__c&&l.getSnapshotBeforeUpdate&&(g=l.getSnapshotBeforeUpdate(h,b)),M=c&&c.type===Me&&c.key==null?c.props.children:c,C.__P&&(c=u,o=(e=C.__P).namespaceURI,d=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(q){q&&nt(q,q)}),t.__k=null),u=t.__k&&Ve(t,0)),u=Nt(e,M,a,t,i,o,r,s,u,d,y),C.__P&&(a.__e=null,u=c),a.__u&=-161,T&&T.some(Ke),l.__h.length&&s.push(l),1&l.__g&&(l.__g&=-4)}catch(q){if(s.length=m,a.__v=null,d||r)if(q&&q.then){if(a.__u|=128|d,r){for(~(L=r.indexOf(u||void 0))||(L=r.length);(D=r[L-1])&&D.nodeType==8;)L--;for(;L<r.length;L++)if(D=r[L])if(r[L]=null,f){if(D==P)break}else{if(D.nodeType!=8)break;D.data.startsWith("$s")&&(P=ya(f=D))}}if(!f){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;f=u}(c=ya(f=a.__c.__z||(a.__c.__z=f)))?(a.__e=f,u=c):a.__e=u,u=u&&u.nextSibling}else r&&r.some(Ke);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(O){O&&(O.__=a)}),q&&q.then||Ht(a),(c=t.__c)&&c.__v!=a&&((a.__c=c).__v=a),ne.__e(q,a,t)}}else u=a.__e=Lr(t.__e,a,t,i,o,r,s,d,y,e);return(c=ne.diffed)&&c(a),u}function ya(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function Ht(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Ht))}function Ut(e,a,t){for(var i=0;i<t.length;)tt(t[i++],t[i++],t[i++]);ne.__c&&ne.__c(a,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(r){r.call(o)})}catch(r){ne.__e(r,o.__v)}})}function Lr(e,a,t,i,o,r,s,u,d,y){var c,T,m,l,h,b,g,C,_=t.props||_a,{props:R,type:S}=a;if(S=="svg"?o="http://www.w3.org/2000/svg":S=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((h=r[c])&&(S?h.localName==S:h.nodeType==3)){e=h,r[c]=null;break}}if(!e){if(C=y.ownerDocument||document,!S)return C.createTextNode(R);e=C.createElementNS(o,S,R.is?R:y),u&&(ne.__m&&ne.__m(a,r),u=!1),r=null}if(S){if(y=S=="template"&&e.content||e,r=S=="textarea"&&R.defaultValue!=null?null:r&&et.call(y.childNodes),!u&&r)for(_={},c=0;c<e.attributes.length;c++)_[(h=e.attributes[c]).name]=h.value;for(c in _)h=_[c],c=="dangerouslySetInnerHTML"?m=h:c=="children"||(c in R)||c=="value"&&("defaultValue"in R)||c=="checked"&&("defaultChecked"in R)||ba(e,c,null,h,o);for(c in R)h=R[c],c=="children"?l=h:c=="dangerouslySetInnerHTML"?T=h:c=="value"?b=h:c=="checked"?g=h:u&&typeof h!="function"||_[c]===h||ba(e,c,h,_[c],o);T?(u||m&&(T.__html==m.__html||T.__html==e.innerHTML)||(e.innerHTML=T.__html),a.__k=[]):(m&&(e.textContent=""),(S=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&xr.test(S))&&(o="http://www.w3.org/1999/xhtml"),Nt(y,l,a,t,i,o,r,s,r?r[0]:t.__k&&Ve(t,0),u,d),r&&r.some(Ke)),u&&S!="textarea"||(c="value",S=="progress"&&b==null?e.removeAttribute(c):b==null||b===e[c]&&(S!="progress"||b)||ba(e,c,b,_[c],o),c="checked",g!=null&&g!=e[c]&&ba(e,c,g,_[c],o))}else _===R||u&&e.data==R||(e.data=R);return e}function tt(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(o){ne.__e(o,t)}}function nt(e,a,t){var i,o,r,s;if(ne.unmount&&ne.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||tt(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(u){ne.__e(u,a)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&nt(i[s],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(o=ya(i,r=[]))&&(i==e.__e&&r.some(Ke),Ke(o),Ke(i)),Ke(e.__e)),e.__e=e.__c=e.__=null}function Br(e,a,t){return this.constructor(e,t)}function Ft(e,a){var t,i,o,r;ne.__&&ne.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=Ye(Me,{children:[e]}),o=[],r=[],at(a,a.__k,i||_a,_a,a.namespaceURI,i?null:a.firstChild?et.call(a.childNodes):null,o,i?i.__e:a.firstChild,t,r),Ut(o,a.__k,r),a.__k.props.children=null}function Gt(e){function a(t){var i,o;return this.getChildContext||(i=new Set,(o={})[a.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(s){s.__g|=4,Xa(s)})},this.sub=function(r){i.add(r);var s=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),s&&s.call(r)}}),t.children}return a.__c="__cC"+At++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function Dr(e){return e.children}function Kt(e,a){return Ye(Dr,{__P:a,children:e})}ne={__e:function(e,a,t,i){for(var o,r,s;a=a.__;)if((o=a.__c)&&(a=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(r=o.constructor)&&r.getDerivedStateFromError)&&o.setState(r.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,i||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(u){e=u}}throw $a=0,e}},Lt=0,Pr=function(e){return e!=null&&e.constructor===oa},va.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=ze({},this.state)),typeof e=="function"&&(e=e(ze({},t),this.props)),e&&(ze(t,e),this.__v&&(a&&this.__k.push(a),Xa(this)))},va.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Xa(this))},va.prototype.render=Me,Ne=[],$a=0,Bt=function(e,a){return e.__v.__b-a.__v.__b},ka=Symbol(),Dt=/(PointerCapture)$|Capture$/i,Qa=0,Ya={},At=0;var Xt,ye,zt,rt=Object.is,la=0,Qt=[],Ta=[],he=ne,{__r:Vt,diffed:Wt,__c:qt,unmount:Jt}=he;function Sa(e){var a=Xt++;he.__h&&he.__h(ye,a,la||e),la=0;var t=ye.__H||(ye.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function p(e){return la=1,Ar(tn,e)}function Ar(e,a,t){var i,o=Sa(2);return o.t=e,o.__c||(o.__=[t?t(a):tn(void 0,a),function(r){var s=(o.__N||o.__)[0],u=o.t(s,r);rt(s,u)||(o.__N=[u,o.__[1]],o.__c.setState({}))}],o.__c=ye,ye.__f||(ye.__f=!0,ye.shouldComponentUpdate=(i=ye.shouldComponentUpdate,function(r,s,u){var d=this.__H;if(!d)return!0;var y=!1,c=this.props!=r;if(d.__.some(function(m){m.__N&&(y=!0,rt(m.__[0],m.__N[0])||(c=!0))}),i){var T=i.call(this,r,s,u);return y?T||c:T}return!y||c}))),o.__}function B(e,a){var t=Sa(3);!he.__s&&an(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,ye.__H.__h.push(t))}function U(e){return la=5,Xe(function(){return{current:e}},[])}function Xe(e,a){var t=Sa(7);return an(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function da(e,a){return la=8,Xe(function(){return e},a)}function pe(e){var a=ye.context[e.__c],t=Sa(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub(ye)),a.props.value):e.__}function en(e){for(var a,t=[],i=function(){try{sa(a)}catch(o){e?he.__e(o,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw o},t.push(a))}};a=Ta.shift();)i();Ta=t}function Ir(){var e;do for(en(1);e=Qt.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(sa),a.__h.some(it),a.__h=[]}catch(t){a.__h=[],he.__e(t,e.__v)}}while(Ta.length)}he.__k=en,he.__r=function(e){Vt&&Vt(e);var a=e.__c,t=a.__H;t&&(ye==a?a.__h=[]:(t.__h.some(sa),t.__h.some(it)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),ye=a,Xt=0},he.diffed=function(e){Wt&&Wt(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&Yt(Qt.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),ye=null},he.__c=function(e,a){a.some(function(t){try{t.__h.some(sa),t.__h=t.__h.filter(function(i){return!i.__||it(i)})}catch(i){t.__h=[function(){throw i}]}}),qt&&qt(e,a)},he.unmount=function(e){Jt&&Jt(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(o){try{if(o.__P&&o.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}o.__P=t,Yt(Ta.push(o))}else sa(o)}catch(r){a=r}}),i.__H=void 0,a&&he.__e(a,i.__v))};var Zt=typeof requestAnimationFrame=="function";function Or(e){var a=function(){clearTimeout(t),Zt&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=Zt&&requestAnimationFrame(a)}function Yt(e){e!=1&&zt==he.requestAnimationFrame||((zt=he.requestAnimationFrame)||Or)(Ir)}function sa(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function it(e){e.__c=e.__()}function an(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!rt(t,e[i])})}function tn(e,a){return typeof a=="function"?a(e):a}var rn=function(e,a,t,i){var o;a[0]=0;for(var r=1;r<a.length;r++){var s=a[r++],u=a[r]?(a[0]|=s?1:2,t[a[r++]]):a[++r];s===3?i[0]=u:s===4?i[1]=Object.assign(i[1]||{},u):s===5?(i[1]=i[1]||{})[a[++r]]=u:s===6?i[1][a[++r]]+=u+"":s?(o=e.apply(u,rn(e,u,t,["",null])),i.push(o),u[0]?a[0]|=2:(a[r-2]=0,a[r]=o)):i.push(u)}return i},nn=new Map;function z(e){var a=nn.get(this);return a||(a=new Map,nn.set(this,a)),(a=rn(this,a.get(e)||(a.set(e,a=function(t){for(var i,o,r=1,s="",u="",d=[0],y=function(m){r===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):r===3&&(m||s)?(d.push(3,m,s),r=2):r===2&&s==="..."&&m?d.push(4,m,0):r===2&&s&&!m?d.push(5,0,!0,s):r>=5&&((s||!m&&r===5)&&(d.push(r,0,s,o),r=6),m&&(d.push(r,m,0,o),r=6)),s=""},c=0;c<t.length;c++){c&&(r===1&&y(),y(c));for(var T=0;T<t[c].length;T++)i=t[c][T],r===1?i==="<"?(y(),d=[d],r=3):s+=i:r===4?s==="--"&&i===">"?(r=1,s=""):s=i+s[0]:u?i===u?u="":s+=i:i==='"'||i==="'"?u=i:i===">"?(y(),r=1):r&&(i==="="?(r=5,o=s,s=""):i==="/"&&(r<5||t[c][T+1]===">")?(y(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(y(),r=2):s+=i),r===3&&s==="!--"&&(r=4,d=d[0])}return y(),d}(e)),a),arguments,[])).length>1?a:a[0]}var le=Gt({toast:()=>{},askConfirm:async()=>!1});var ua={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Lebih baru":"Newer","Lebih lama":"Older","{page} dari {pages}":"{page} of {pages}","Zona waktu tidak valid.":"The timezone is not valid.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var on="sawang-lang";function Nr(){try{return localStorage.getItem(on)==="en"?"en":"id"}catch(e){return"id"}}var ca=Nr();function sn(){if(typeof document<"u")document.documentElement.lang=ca}sn();var We=()=>ca,Ca=()=>ca==="en"?"en-GB":"id-ID";function ln(e){ca=e,sn();try{localStorage.setItem(on,e)}catch(a){}}var dn=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),ot=null;function jr(e){if(!ot)ot=Object.keys(ua).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((o,r)=>{if(r%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:ua[a]}});for(let a of ot){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((o,r)=>{i[o]=t[r+1]}),dn(a.en,i)}return null}function n(e,a){let t=e;if(ca==="en"&&e)t=(Object.prototype.hasOwnProperty.call(ua,e)?ua[e]:null)||(a?null:jr(e))||e;return a?dn(t,a):t}var v=(e)=>e;var j=z.bind(V),Pa="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ce(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function De(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function Pe(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function gn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function ma(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function xa(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{gn(t.call(a))}catch(r){}return}let o=a.tagName==="VIDEO"?a:a.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(r){}}function Ea(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{gn(a.call(e))}catch(t){}}var un={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},cn={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function J({name:e}){if(un[e])return un[e];if(cn[e])return cn[e];return null}function hn({onToggle:e}){let a=We()==="en";return j`<button
    type="button"
    class="lang-toggle"
    lang=${a?"id":"en"}
    aria-label=${a?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${a?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${a?"":"on"}>ID</span><span class=${a?"on":""}>EN</span>
  </button>`}function Ma(){return j`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var qe=[],mn=!1,Hr='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function fn(e){if(!e)return[];return Array.from(e.querySelectorAll(Hr)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function Ur(){if(mn)return;mn=!0,document.addEventListener("keydown",(e)=>{if(!qe.length)return;let a=qe[qe.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=fn(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],o=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(r===o||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function Je({onClose:e,className:a,labelledBy:t,children:i}){let o=U(e);o.current=e;let r=U(null);return B(()=>{Ur();let s=document.activeElement,u={onClose:()=>o.current&&o.current(),card:r.current};qe.push(u),document.body.classList.add("modal-open");let d=r.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let y=fn(d)[0];if(y)y.focus();else d.focus()}return()=>{let y=qe.indexOf(u);if(y>=0)qe.splice(y,1);if(!qe.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),j`<div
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
  </div>`}function Qe({value:e,options:a,onChange:t,invalid:i,ariaLabel:o}){let[r,s]=p(!1),u=U(null),d=U(null),y=U(null),c=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return B(()=>{if(!r)return;let m=u.current,l=(g)=>{if(m&&!m.contains(g.target))s(!1)},h=(g)=>{if(g.key==="Escape"){if(s(!1),g.stopPropagation(),y.current)y.current.focus()}};document.addEventListener(Pa,l),document.addEventListener("keydown",h,!0);let b=d.current;if(b){let g=b.querySelector(".select-opt.active")||b.querySelector(".select-opt");if(g)g.focus()}return()=>{document.removeEventListener(Pa,l),document.removeEventListener("keydown",h,!0)}},[r]),j`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let l=d.current;if(!l)return;let h=Array.from(l.querySelectorAll(".select-opt"));if(!h.length)return;let b=h.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),h[(b+1)%h.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),h[(b-1+h.length)%h.length].focus();else if(m.key==="Home")m.preventDefault(),h[0].focus();else if(m.key==="End")m.preventDefault(),h[h.length-1].focus();else if(m.key==="Tab")s(!1)}}>
    <button
      ref=${y}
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
            onClick=${()=>{if(t(m.value),s(!1),y.current)y.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var pn=[v("Januari"),v("Februari"),v("Maret"),v("April"),v("Mei"),v("Juni"),v("Juli"),v("Agustus"),v("September"),v("Oktober"),v("November"),v("Desember")],Fr=[v("Min"),v("Sen"),v("Sel"),v("Rab"),v("Kam"),v("Jum"),v("Sab")];function Ra({value:e,onChange:a,ariaLabel:t,days:i}){let[o,r]=p(!1),[s,u]=p(new Date),[d,y]=p({left:8,top:8}),c=U(null),T=U(null),m=U(null),l=(x)=>{let[M,f,P]=x.split("-");return`${P}/${f}/${M}`},h=()=>{if(o){r(!1);return}if(e){let[D,W]=e.split("-").map(Number);u(new Date(D,W-1,1))}else u(new Date);let x=m.current.getBoundingClientRect(),M=268,f=Math.min(Math.max(8,x.left),window.innerWidth-M-8),P=320,L=x.bottom+6+P>window.innerHeight-8?Math.max(8,x.top-P-6):x.bottom+6;y({left:f,top:L}),r(!0)},b=(x)=>{if(r(!1),a)a(x)};B(()=>{if(!o)return;let x=(f)=>{let P=c.current,L=T.current;if(P&&P.contains(f.target))return;if(L&&L.contains(f.target))return;r(!1)},M=(f)=>{if(f.key==="Escape")r(!1),f.stopPropagation()};return document.addEventListener(Pa,x),document.addEventListener("keydown",M,!0),()=>{document.removeEventListener(Pa,x),document.removeEventListener("keydown",M,!0)}},[o]);let g=s.getFullYear(),C=s.getMonth(),_=new Date(g,C,1).getDay(),R=new Date(g,C+1,0).getDate(),S=Ce(),H=[];for(let x=0;x<_;x++)H.push(j`<span key=${"e"+x}></span>`);for(let x=1;x<=R;x++){let M=`${g}-${String(C+1).padStart(2,"0")}-${String(x).padStart(2,"0")}`;H.push(j`<button
      key=${M}
      type="button"
      class=${"date-day"+(M===S?" today":"")+(M===e?" selected":"")+(i?i.indexOf(M)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${x} ${n(pn[C])} ${g}`+(i&&i.indexOf(M)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${M===e?"date":null}
      onClick=${()=>b(M)}
    >
      ${String(x)}
    </button>`)}return j`<div class="date-field" ref=${c}>
    <button
      type="button"
      class="date-btn"
      ref=${m}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(o)}
      onClick=${h}
    >
      <span class="date-label">${e?l(e):n("Pilih tanggal")}</span>
      <${J} name="calendar" />
    </button>
    ${o&&Kt(j`<div
        ref=${T}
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
            onClick=${()=>u(new Date(g,C-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(pn[C])} ${g}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>u(new Date(g,C+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${Fr.map((x)=>j`<span key=${x} class="date-dow">${n(x)}</span>`)}
          ${H}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>b(Ce())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function bn({title:e,body:a,okText:t,onClose:i}){return j`<${Je} onClose=${()=>i(!1)} labelledBy="confirmTitle">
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
  <//>`}var Ba={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},pa="#EFF1EE",st=2097152,lt=24,dt=40;function xe(e){let a=e||{};return{name:(a.name||Ba.name).trim()||Ba.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function Gr(e){let a=xe(e);return a.label?`${a.name} · ${a.label}`:a.name}function ut(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function kn(e){let a=xe(e),t=a.backgroundColor?[`--brand-bg-color:${a.backgroundColor}`]:[],i=ut(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function La(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function vn(e){let a=xe(e),t=Gr(a);document.title=t,La("name","apple-mobile-web-app-title",a.name),La("property","og:site_name",a.name),La("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),La("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function Kr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(v("Gambar tidak bisa dibaca."))),i.src=e})}function zr(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function yn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(v("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(v("Gambar kosong."));let o=URL.createObjectURL(e);try{let r=await Kr(o),s=r.naturalWidth||r.width,u=r.naturalHeight||r.height;if(!s||!u)throw Error(v("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),y=d.getContext("2d");if(!y){if(e.size<=st)return e;throw Error(v("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,u));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(u*c));let T=/^#[0-9A-Fa-f]{6}$/.test(a)?a:pa;y.fillStyle=T,y.fillRect(0,0,d.width,d.height),y.drawImage(r,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let l=await zr(d,m);if(l&&l.size>0&&l.size<=st)return l}if(e.size<=st)return e;throw Error(v("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var $n=z.bind(V);function _n({mode:e,onAuth:a,branding:t,onToggleLang:i}){let o=xe(t),[r,s]=p(""),[u,d]=p(""),[y,c]=p(!1),[T,m]=p(""),[l,h]=p(!1),b=U(null);B(()=>{if(s(""),d(""),c(!1),m(""),b.current)b.current.focus()},[e]);let g=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(v("Kata sandi minimal 6 karakter."));return}if(r!==u){m(v("Kata sandi tidak sama."));return}}else if(!r){m(v("Kata sandi belum diisi."));return}h(!0);try{let R=await a(e,r);if(R)m(R||v("Gagal masuk."))}finally{h(!1)}},C=e==="setup";return $n`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${g}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&$n`<span class="brand-label">${o.label}</span>`}
        </span>
        <${hn} onToggle=${i} />
      </div>
      <h2 id="authTitle">${C?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${C?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${b}
            id="authPass"
            name="password"
            type=${y?"text":"password"}
            autocomplete=${C?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(_)=>s(_.currentTarget.value)}
          />
          <button
            type="button"
            id="authToggle"
            class="pass-toggle"
            aria-label=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            aria-pressed=${String(y)}
            title=${y?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
            onClick=${()=>c(!y)}
          >
            <${Ma} />
          </button>
        </span>
      </label>
      <label class="auth-field" id="authConfirmWrap" hidden=${!C}>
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
        ${C?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(T)}</p>
    </form>
  </div>`}var Da=z.bind(V);function wn({empty:e,routeType:a,brandName:t,brandLabel:i,onHome:o,onScan:r,onAdd:s,onRecordings:u,onSettings:d,updateBadge:y,canLogout:c,onLogout:T}){let[m,l]=p(!1);B(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let _=(R)=>{if(R.key==="Escape")l(!1)};return document.addEventListener("keydown",_),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",_)}},[m]),B(()=>{if(typeof window>"u"||typeof document>"u")return;let _=!1,R=0,S=0,H=(f)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let P=f.touches[0];if(!P)return;if(!m&&P.clientX>24)return;_=!0,R=P.clientX,S=P.clientY},x=(f)=>{if(!_)return;_=!1;let P=f.changedTouches[0];if(!P)return;let L=P.clientX-R,D=P.clientY-S;if(Math.abs(D)>50||Math.abs(L)<Math.abs(D)*1.5)return;if(!m&&L>=60)l(!0);else if(m&&L<=-60)l(!1)},M=()=>{_=!1};return document.addEventListener("touchstart",H,{passive:!0}),document.addEventListener("touchend",x,{passive:!0}),document.addEventListener("touchcancel",M,{passive:!0}),()=>{document.removeEventListener("touchstart",H),document.removeEventListener("touchend",x),document.removeEventListener("touchcancel",M)}},[m]);let h=(_)=>()=>{l(!1),_()},b=a==="live"||a==="cam",g=a==="rec",C=i?`${t} · ${i}`:t;return Da`<${Me}>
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
      <div class="brand" title=${C}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${t}</h1>
          ${i&&Da`<span class="brand-label">${i}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>l(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${C}>
          <${J} name="brand" />
          <span class="brand-text">
            <h1>${t}</h1>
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
          class=${"btn side-link"+(b?" active":"")}
          aria-current=${b?"page":"false"}
          title="Live"
          onClick=${h(o)}
        >
          <${J} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(g?" active":"")}
          aria-current=${g?"page":"false"}
          title=${n("Rekaman")}
          onClick=${h(u)}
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
          onClick=${h(r)}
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
          onClick=${h(s)}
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
          onClick=${h(d)}
        >
          <${J} name="settings" />
          <span class="side-label">${n("Setelan")}</span>
          ${y&&Da`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&Da`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${h(T)}>
          <${J} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var Vr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Wr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",ga=new URLSearchParams(location.search).get("mode")||(Vr||!Wr?"hls":"mse");function Tn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function qr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return v("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return v("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function Sn(e,a,t){let i=!1,o=!1,r=null,s=null,u=()=>{},d=setTimeout(()=>{if(!o)m(v("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},ga==="hls"?15000:12000),y=(l,h,b)=>{if(t)t(l,h,b)};y("",v("Menghubungkan"),v("Menghubungkan…"));let c=()=>{if(o||i)return;o=!0,clearTimeout(d),y("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let T=()=>{if(i)return;i=!0,clearTimeout(d);try{if(s)s.close()}catch(l){}try{if(r)r.close()}catch(l){}u()},m=(l)=>{if(i)return;i=!0,clearTimeout(d),y("error",v("Gagal"),qr(l||v("Gagal memuat video.")));try{if(s)s.close()}catch(h){}try{if(r)r.close()}catch(h){}u()};if(ga==="mse"){let l=a();s=new WebSocket(Tn(l)),s.binaryType="arraybuffer";let h="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,b=new h;e.src=URL.createObjectURL(b);let g=null,C=!1,_=0,R=[],S=()=>{if(!g||g.updating||!R.length||i)return;let M=R.shift();_-=M.byteLength;try{g.appendBuffer(M)}catch(f){if(f.name==="QuotaExceededError")if(R.unshift(M),_+=M.byteLength,e.buffered.length)try{g.remove(0,Math.max(0,e.currentTime-10))}catch(L){}else m(v("Video tersendat."));else m(f.message||v("Gagal memutar video."))}},H=()=>{if(!g||g.updating||i)return;let M=e.buffered;if(!M.length)return;let f=e.currentTime-15;if(f>M.start(0)+5)try{g.remove(M.start(0),f)}catch(P){}},x=()=>{if(C||s.readyState!==1||b.readyState!=="open")return;C=!0;let M=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((f)=>h.isTypeSupported(`video/mp4; codecs="${f}"`));s.send(JSON.stringify({type:"mse",value:M.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},b.addEventListener("sourceopen",x,{once:!0}),s.onopen=x,s.onmessage=(M)=>{if(i)return;if(typeof M.data==="string"){let f;try{f=JSON.parse(M.data)}catch(P){return}if(f.type==="error")m(f.value||v("Gagal memuat video."));else if(f.type==="mse")try{g=b.addSourceBuffer(f.value),g.mode="segments",g.addEventListener("updateend",()=>{if(i)return;let P=e.buffered;if(P.length){let L=P.end(P.length-1);if(Math.abs(e.currentTime-L)>1.5)e.currentTime=Math.max(0,L-0.2)}H(),S()}),e.play().catch(()=>{}),S()}catch(P){m(P.message||v("Browser tidak mendukung pemutaran video ini."))}}else{let f=new Uint8Array(M.data);if(R.push(f),_+=f.byteLength,R.length>240||_>8388608)R.splice(0,Math.floor(R.length/2)),_=R.reduce((P,L)=>P+L.byteLength,0);S()}}}else if(ga==="hls")e.onerror=()=>m(v("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=a();s=new WebSocket(Tn(l)),s.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let h=typeof r.addTransceiver==="function";if(h){let b=new MediaStream,g=r.addTransceiver("video",{direction:"recvonly"});b.addTrack(g.receiver.track);let C=r.addTransceiver("audio",{direction:"recvonly"});b.addTrack(C.receiver.track),e.srcObject=b}else r.onaddstream=(b)=>{e.srcObject=b.stream};s.onopen=async()=>{try{r.onicecandidate=(g)=>{if(g.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:g.candidate.candidate}))};let b=h?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(b),s.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(b){m(v("Gagal menghubungkan."))}},s.onmessage=async(b)=>{try{let g=JSON.parse(b.data);if(g.type==="webrtc/candidate")await r.addIceCandidate({candidate:g.value,sdpMid:"0"});else if(g.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:g.value});else if(g.type==="error")m(g.value||v("Gagal memuat video."))}catch(g){}}}if(s)s.onclose=()=>m(v("Koneksi terputus.")),s.onerror=()=>m(v("Gagal menghubungkan."));return T}var Jr=z.bind(V);function Aa({videoRef:e,streamKey:a,getName:t,paused:i,onState:o,retry:r,style:s,ariaLabel:u,muted:d}){let y=U(t);y.current=t;let c=U(o);c.current=o;let T=U(d!==!1);return T.current=d!==!1,B(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),B(()=>{let m=e.current;if(!m||i)return;m.muted=T.current;let l=Sn(m,()=>y.current(),(h,b,g)=>{if(c.current)c.current(h,b,g)});return()=>{l()}},[a,i,r]),Jr`<video ref=${e} autoplay playsinline style=${s} aria-label=${u}></video>`}var ct=null;function mt(e){ct=e}async function pt(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function Cn(e,a){let t=await pt(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(ct)ct()}return t}async function ee(e,a){let t=await Cn(e,a),i={};try{i=await t.json()}catch(o){}if(!t.ok){let o=t.status===502||t.status===503||t.status===504?v("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||o);throw r.status=t.status,r}return i}var gt=()=>pt("/api/auth/status").then((e)=>e.json()),Pn=(e)=>ee("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),xn=(e)=>ee("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),En=()=>pt("/api/auth/logout",{method:"POST"}).catch(()=>{}),Mn=(e,a,t=!1)=>ee("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),Rn=()=>ee("/api/streams"),Ln=()=>ee("/api/meta"),Bn=()=>ee("/api/scan"),Dn=(e)=>ee("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ht=(e)=>Cn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),An=(e)=>ee("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),In=(e,a,t,i)=>ee("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),On=(e)=>ee("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var Nn=()=>ee("/api/branding",{cache:"no-store"}),jn=(e)=>ee("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Hn=()=>ee("/api/branding",{method:"DELETE"}),Un=()=>ee("/api/branding/background",{method:"DELETE"}),Fn=(e,a="image/jpeg")=>ee("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),ft=()=>ee("/api/recordings/settings"),bt=(e)=>ee("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Gn=()=>ee("/api/recordings/status"),Kn=()=>ee("/api/recordings/usage"),zn=(e)=>ee("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function ea(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Ia=(e,a)=>{let[t,i,o]=a.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(t,i-1,o).getTime()),to:String(new Date(t,i-1,o+1).getTime())});return ee("/api/recordings?"+r.toString())},Vn=(e)=>{let a=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return ee("/api/recordings/days?"+a.toString())},Oa=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),Wn=(e,a,t,i=4)=>ee("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),ha=()=>ee("/api/update/status"),qn=()=>ee("/api/update/check",{method:"POST"}),Jn=()=>ee("/api/update/apply",{method:"POST"}),Zn=(e)=>ee("/api/fs/dirs?path="+encodeURIComponent(e||"")),Yn=(e,a)=>ee("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function Na(e,a,t){let i=await ft(),o=new Set(e.concat([a])),r=new Set(i.cameras===null?o:i.cameras);if(t)r.add(a);else r.delete(a);let s=Array.from(o).every((u)=>r.has(u))?null:Array.from(r);return bt(Object.assign({},i,{cameras:s}))}var ja=()=>ee("/api/adb"),Xn=()=>ee("/api/adb/open",{method:"POST"});var Ha=z.bind(V),Ae="PointerEvent"in window;function Ua({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:o,onOpen:r,onEdit:s,onDelete:u}){let{toast:d,askConfirm:y}=pe(le),c=U(null),T=U(null),m=U(null),l=U(e.name);l.current=e.name;let[h,b]=p({state:"",label:v("Menghubungkan"),msg:""}),[g,C]=p(0),[_,R]=p(!1),[S,H]=p({s:1,x:0,y:0}),[x,M]=p(!1),[f,P]=p(!1),[L,D]=p(null),[W,q]=p(!1),O=U(null),K=U(null),$e=U(0),ae=U(0),ke=(k,E,F)=>{let A=T.current;if(!A)return{s:k,x:E,y:F};let Q=(k-1)*A.clientWidth/2,ie=(k-1)*A.clientHeight/2;return{s:k,x:Math.max(-Q,Math.min(Q,E)),y:Math.max(-ie,Math.min(ie,F))}},de=(k)=>{let E=Math.max(1,Math.min(5,Math.round(k*100)/100));if(E===1)H({s:1,x:0,y:0});else H(ke(E,S.x,S.y))},Se=(k,E,F,A)=>{if(S.s===1||k&&k.closest&&k.closest(".overlay, button"))return!1;return O.current={id:E,x:F,y:A,vx:S.x,vy:S.y,s:S.s},M(!0),!0},te=(k,E,F)=>{let A=O.current;if(!A||k!==A.id)return;let Q=A.vx+(E-A.x),ie=A.vy+(F-A.y);H(ke(A.s,Q,ie))},ve=(k)=>{let E=O.current;if(!E||k!==E.id)return;O.current=null,M(!1)},Le=(k)=>{if(!Se(k.target,k.pointerId,k.clientX,k.clientY))return;k.currentTarget.setPointerCapture(k.pointerId)},Y=(k)=>te(k.pointerId,k.clientX,k.clientY),X=(k)=>ve(k.pointerId),G=(k)=>{let E=k.touches[0];if(E&&Se(k.target,E.identifier,E.clientX,E.clientY))k.preventDefault()},Z=(k)=>{let E=O.current;if(!E)return;for(let F=0;F<k.touches.length;F++){let A=k.touches[F];if(A.identifier===E.id){k.preventDefault(),te(A.identifier,A.clientX,A.clientY);return}}},re=(k)=>{for(let E=0;E<k.changedTouches.length;E++)ve(k.changedTouches[E].identifier)},ue=(k)=>{if(k.button!==0)return;if(!Se(k.target,-1,k.clientX,k.clientY))return;k.preventDefault();let E=(A)=>te(-1,A.clientX,A.clientY),F=()=>{window.removeEventListener("mousemove",E),window.removeEventListener("mouseup",F),ve(-1)};window.addEventListener("mousemove",E),window.addEventListener("mouseup",F)},fe=async(k,E)=>{try{let F=await Wn(l.current,k,E,4);if(F&&F.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(F.error||v("tidak ada keterangan"))}))}catch(F){let A=F&&F.status?F.message||v("tidak ada keterangan"):v("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(A)}))}},ce=()=>{let k=K.current;if(!k)return;let E=Math.max(0,500-(performance.now()-$e.current));if(K.current=null,D(null),window.clearTimeout(ae.current),E>0)ae.current=window.setTimeout(()=>fe(k,"stop"),E);else fe(k,"stop")},Ee=(k)=>{if(window.clearTimeout(ae.current),K.current===k)return;if(K.current){let E=K.current;K.current=null,D(null),fe(E,"stop")}K.current=k,$e.current=performance.now(),D(k),fe(k,"start")};B(()=>{let k=()=>ce();window.addEventListener("blur",k);let E=()=>q(ma()===c.current);return document.addEventListener("fullscreenchange",E),document.addEventListener("webkitfullscreenchange",E),()=>{if(window.removeEventListener("blur",k),document.removeEventListener("fullscreenchange",E),document.removeEventListener("webkitfullscreenchange",E),window.clearTimeout(ae.current),K.current){let F=K.current;K.current=null,fe(F,"stop")}}},[]);let He=()=>{if(f)ce();P(!f)},Ue=()=>{let k=m.current;if(!k||!k.videoWidth)return;let E=document.createElement("canvas");E.width=k.videoWidth,E.height=k.videoHeight;let F=E.getContext("2d");if(!F)return;F.drawImage(k,0,0),E.toBlob((A)=>{if(!A)return;let Q=document.createElement("a"),ie=URL.createObjectURL(A),ge="download"in HTMLAnchorElement.prototype;if(Q.href=ie,Q.download=`${l.current}-${Date.now()}.jpg`,!ge)Q.target="_blank";Q.click(),setTimeout(()=>URL.revokeObjectURL(ie),ge?1000:1e4)},"image/jpeg",0.9)},Oe=()=>{let k=c.current;if(!k)return;if(ma()===k)Ea();else xa(k)},Fe=async()=>{let k=l.current;if(await y({title:n("Hapus kamera {name}?",{name:k}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(k)},be=(k,E,F)=>Ha`<button
    type="button"
    key=${k}
    data-dir=${k}
    class=${L===k?"active":""}
    aria-label=${E}
    onPointerDown=${(A)=>{A.preventDefault(),A.currentTarget.setPointerCapture(A.pointerId),Ee(k)}}
    onPointerUp=${ce}
    onPointerCancel=${ce}
    onLostPointerCapture=${ce}
    onTouchStart=${Ae?null:(A)=>{A.preventDefault(),Ee(k)}}
    onTouchEnd=${Ae?null:ce}
    onTouchCancel=${Ae?null:ce}
    onMouseDown=${Ae?null:(A)=>{if(A.button!==0)return;if(A.preventDefault(),K.current===k)return;Ee(k);let Q=()=>{window.removeEventListener("mouseup",Q),ce()};window.addEventListener("mouseup",Q)}}
    onKeyDown=${(A)=>{if((A.key==="Enter"||A.key===" ")&&!A.repeat)A.preventDefault(),Ee(k)}}
    onKeyUp=${(A)=>{if(A.key==="Enter"||A.key===" ")ce()}}
    onBlur=${ce}
  >
    <${J} name=${F} />
  </button>`,N="cam"+(ga==="mse"?" mse":"")+(S.s>1?" zoomed":"")+(x?" dragging":"");return Ha`<article class=${N} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${T}
      onPointerDown=${Le}
      onPointerMove=${Y}
      onPointerUp=${X}
      onPointerCancel=${X}
      onTouchStart=${Ae?null:G}
      onTouchMove=${Ae?null:Z}
      onTouchEnd=${Ae?null:re}
      onTouchCancel=${Ae?null:re}
      onMouseDown=${Ae?null:ue}
    >
      <${Aa}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>l.current}
        paused=${o}
        retry=${g}
        style=${`transform:translate(${S.x}px, ${S.y}px) scale(${S.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(k,E,F)=>b({state:k,label:E,msg:F||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>r(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+h.state}>${n(h.label)}</span>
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
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Ue}>
            <${J} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${W?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Oe}
          >
            <${J} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(h.msg?" show":"")}>
        <span class="msg-text">${n(h.msg)}</span>
        <button type="button" class="retry" hidden=${h.state!=="error"} onClick=${()=>C(g+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>de(S.s-0.25)}>
          <${J} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>de(1)}
        >
          ${S.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>de(S.s+0.25)}>
          <${J} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${J} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${a&&Ha`<button type="button" class="btn ptz-toggle" aria-expanded=${String(f)} onClick=${He}>
          <${J} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${J} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${Fe}>
          <${J} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&Ha`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!f}>
        ${t&&be("up-left",n("Kiri atas"),"upLeft")}
        ${be("up",n("Atas"),"up")}
        ${t&&be("up-right",n("Kanan atas"),"upRight")}
        ${be("left",n("Kiri"),"left")}
        ${be("right",n("Kanan"),"right")}
        ${t&&be("down-left",n("Kiri bawah"),"downLeft")}
        ${be("down",n("Bawah"),"down")}
        ${t&&be("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var kt=z.bind(V),Qn=[{value:"",label:v("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function er(e){if(!e)return v("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return v("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function ar({mode:e,editName:a,editMeta:t,prefill:i,streams:o,onClose:r,onSaved:s,onRenamed:u}){let{toast:d}=pe(le),y=e==="edit"?a||"":"",[c,T]=p({name:y,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,l]=p(e==="edit"&&t?t.vendor:""),[h,b]=p({}),[g,C]=p(!1),[_,R]=p(null),[S,H]=p(0),[x,M]=p(!1),[f,P]=p(""),[L,D]=p("preview-state"),[W,q]=p({state:"",label:"",msg:""}),[O,K]=p(!1),[$e,ae]=p(!1),[ke,de]=p({text:"",ok:!0}),Se=U(e==="add"&&i&&i.xaddr?i.xaddr:""),te=U(null);te.current=_;let ve=U(null),Le=U(null),Y=U({});Y.current.name=ve.current;let X=(N,k)=>(E)=>{if(Y.current[N]=E,k)k.current=E};B(()=>{if(ve.current){if(ve.current.focus(),y)ve.current.select()}return()=>{if(te.current&&te.current.name)ht(te.current.name)}},[]);let G=(N)=>{b((k)=>{if(!(N in k))return k;let E=Object.assign({},k);return delete E[N],E})},Z=(N)=>{if(N&&te.current&&te.current.name)ht(te.current.name);R(null),M(!1),P(""),D("preview-state"),q({state:"",label:"",msg:""})},re=(N,k)=>{if(T((E)=>{let F=Object.assign({},E);return F[N]=k,F}),G(N),te.current)Z(!0)},ue=(N)=>{if(l(N),G("vendor"),N!=="ezviz")T((k)=>Object.assign({},k,{serial:""}));if(te.current)Z(!0)},fe=(N)=>{let k={},E=c.name.trim();if(N){let Be=er(E);if(Be)k.name=Be}let F=c.ip.trim(),A=c.url.trim(),Q=c.serial.trim();if(Q&&!/^[A-Za-z0-9_-]{4,64}$/.test(Q))k.serial=v("Nomor seri tidak valid.");if(Q&&!m)k.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",ge="";if(A.indexOf("rtsp://")===0||A.indexOf("rtsps://")===0)ie=A;else if(A.indexOf("/")===0)ge=A;else if(A)k.url=v("Alamat video harus diawali rtsp:// atau /.");if(!F&&!ie&&!Se.current&&!k.url)k.ip=v("Isi IP kamera atau alamat video kamera.");if(Object.keys(k).length)return{errors:k};return{errors:k,body:{name:E,ip:F,user:c.user,pass:c.pass,url:ie,path:ge,xaddr:Se.current,vendor:m,serial:Q}}},ce=(N)=>{b(N);let k=Object.keys(N)[0];if(k){let E=Y.current[k];if(E&&E.focus)E.focus()}},Ee=async()=>{de({text:"",ok:!0}),b({});let N=fe(!1);if(Object.keys(N.errors).length){ce(N.errors);return}let k=c.name.trim()||"preview",E=Object.assign({},N.body,{name:k});Z(!0),K(!0),M(!0),P("Menguji koneksi…"),D("preview-state");try{let F=await Dn(E),A={name:F.preview,brand:F.brand||"",model:F.model||""};te.current=A,R(A),H((ie)=>ie+1);let Q=[A.brand,A.model].filter(Boolean).join(" ");P(Q?n("Terhubung: {camera}",{camera:Q}):n("Terhubung. Menunggu video…"))}catch(F){D("preview-state error"),P(F.message||v("Gagal menghubungkan."))}finally{K(!1)}},He=(N,k,E)=>{if(q({state:N,label:k,msg:E||""}),N==="live"){let F=te.current,A=F?[F.brand,F.model].filter(Boolean).join(" "):"";D("preview-state ok"),P(A?n("Terhubung: {camera}",{camera:A}):n("Langsung"))}else if(N==="error")D("preview-state error"),P(E||v("Gagal menghubungkan."))},Ue=async(N)=>{N.preventDefault(),de({text:"",ok:!0});let k=c.name.trim();if(y){let Q=er(k);if(Q){ce({name:Q});return}let ie=c.serial.trim(),ge={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))ge.serial=v("Nomor seri tidak valid.");if(ie&&!m)ge.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(ge).length){ce(ge);return}let Be=m!==(t?.vendor||"")||ie!==(t?.serial||"");if(k===y&&!Be){r();return}ae(!0);try{await In(y,k,m,ie);let Ge=y;r(),d(k===y?n("Kamera {name} diperbarui",{name:k}):n("Kamera {old} diubah menjadi {name}",{old:Ge,name:k})),u(Ge,k)}catch(Ge){de({text:Ge.message||v("Gagal menyimpan."),ok:!1})}finally{ae(!1)}return}b({});let E=fe(!0);if(Object.keys(E.errors).length){ce(E.errors);return}ae(!0);let F=te.current?Object.assign({},E.body,{preview:te.current.name}):E.body,A=c.record;try{let Q=await An(F),ie=[Q.brand,Q.model].filter(Boolean).join(" "),ge="";try{await Na(Object.keys(o),k,A)}catch(Be){ge=Be.message||v("tidak ada keterangan")}if(Z(!0),r(),s(k),d(ie?n("Kamera {name} ditambahkan ({camera})",{name:k,camera:ie}):n("Kamera {name} ditambahkan",{name:k})),ge)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(ge)}))}catch(Q){if(L.indexOf("error")>=0)P(""),D("preview-state"),M(!1),R(null);de({text:Q.message||v("Gagal menyimpan."),ok:!1})}finally{ae(!1)}},Oe=m==="ezviz",Fe=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Qn.find((N)=>N.value===m)||{label:m}).label}):"",be=(N)=>kt`<span class="field-error" data-error-for=${N} hidden=${!h[N]}>${n(h[N]||"")}</span>`;return kt`<${Je} onClose=${()=>{Z(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${y?"editing":""} novalidate onSubmit=${Ue}>
      <div class="dialog-head">
        <h2 id="addTitle">${y?n("Ubah kamera"):n("Tambah kamera")}</h2>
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
            ref=${X("name",ve)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${h.name?"invalid":null}
            value=${c.name}
            onInput=${(N)=>re("name",N.currentTarget.value)}
          />
          ${be("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${Qe}
            value=${m}
            options=${Qn.map((N)=>({value:N.value,label:n(N.label)}))}
            invalid=${!!h.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${ue}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${be("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Oe}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${X("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${h.serial?"invalid":null}
            value=${c.serial}
            onInput=${(N)=>re("serial",N.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${be("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${X("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${h.ip?"invalid":null}
            value=${c.ip}
            onInput=${(N)=>re("ip",N.currentTarget.value)}
          />
          ${be("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${X("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(N)=>re("user",N.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${X("pass")}
              name="pass"
              type=${g?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(N)=>re("pass",N.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(g)}
              title=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{C(!g),window.setTimeout(()=>{if(Y.current.pass)Y.current.pass.focus()},0)}}
            >
              <${Ma} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${X("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${h.url?"invalid":null}
            value=${c.url}
            onInput=${(N)=>re("url",N.currentTarget.value)}
          />
          ${be("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(N)=>T((k)=>Object.assign({},k,{record:N.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!x}>
        <div id="previewMount">
          ${_&&kt`<div class="preview-cam">
            <${Aa}
              videoRef=${Le}
              streamKey=${S}
              getName=${()=>te.current?te.current.name:""}
              retry=${S}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${He}
            />
            <span class=${"state "+W.state} hidden=${!W.label}>${n(W.label)}</span>
            <div class=${"msg"+(W.msg?" show":"")}>
              <span class="msg-text">${n(W.msg)}</span>
              <button type="button" class="retry" hidden=${W.state!=="error"} onClick=${Ee}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${L} role="status" aria-live="polite">${n(f)}</p>
      </div>
      <p id="addResult" class=${"result "+(ke.ok?"ok":"error")} role="status" hidden=${!ke.text}>
        ${n(ke.text)}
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
        <button id="addTest" type="button" class="btn" disabled=${O} onClick=${Ee}>
          ${O?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${$e}>
          ${$e?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var je=z.bind(V),Fa=15;function Zr(e){let a=new Date(e.startedAt).getHours(),t=new Date(e.endedAt).getHours(),i=[a];for(let o=a+1;o<=(t<a?23:t);o++)i.push(o);return i}function Ga({segments:e,loading:a,error:t,activeId:i,showCamera:o,onPick:r}){let[s,u]=p(""),[d,y]=p(0),c=Xe(()=>{let b=new Map;for(let g of e)for(let C of Zr(g)){let _=String(C).padStart(2,"0"),R=b.get(_);if(R)R.push(g);else b.set(_,[g])}return b},[e]);if(a)return je`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return je`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return je`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let T=c.get(s)||e,m=Math.ceil(T.length/Fa),l=Math.min(d,m-1),h=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((b)=>({value:b,label:`${b}:00–${b}:59 (${c.get(b).length})`})));return je`<${Me}>
    ${e.length>Fa&&je`<div class="rec-hour">
      <${Qe}
        value=${c.has(s)?s:""}
        options=${h}
        ariaLabel=${n("Pilih jam")}
        onChange=${(b)=>{u(b),y(0)}}
      />
    </div>`}
    <ul class="rec-list" key=${s+"/"+l}>
      ${T.slice(l*Fa,(l+1)*Fa).map((b)=>je`<li key=${b.id} class=${i===b.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(i===b.id?" active":"")}
            onClick=${()=>r(b)}
          >
            ${o&&je`<span class="rec-cam" title=${b.camera}>${b.camera}</span>`}
            <span class="rec-when">
              <span class="rec-range">${De(b.startedAt)}–${De(b.endedAt)}</span>
              <span class="rec-size">${Pe(b.bytes)}</span>
            </span>
          </button>
          <a class="rec-dl" href=${`/api/recordings/file?id=${b.id}&dl=1`}>${n("Unduh")}</a>
        </li>`)}
    </ul>
    ${m>1&&je`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
      <button type="button" class="btn" disabled=${l===0} onClick=${()=>y(l-1)}>${n("Lebih baru")}</button>
      <span aria-live="polite">${n("{page} dari {pages}",{page:l+1,pages:m})}</span>
      <button type="button" class="btn" disabled=${l===m-1} onClick=${()=>y(l+1)}>${n("Lebih lama")}</button>
    </nav>`}
  <//>`}var Yr=z.bind(V);function Ka(e,a){let[t,i]=p(null);return B(()=>{let o=!0;return Vn(e).then((r)=>o&&i(r.days||[])).catch(()=>o&&i(null)),()=>{o=!1}},[e,a]),t}var tr=(e)=>{let[a,t,i]=e.split("-").map(Number);return new Date(a,t-1,i).toLocaleDateString(Ca(),{day:"numeric",month:"short",year:"numeric"})};function za({days:e}){if(!e||!e.length)return null;let a=tr(e[0]),t=tr(e[e.length-1]);return Yr`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:a}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:a,to:t,count:e.length})}
  </p>`}var vt=z.bind(V),Va="PointerEvent"in window;function nr(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Wa({src:e,label:a,variant:t,onBackLive:i,onClose:o,toast:r}){let s=U(null),u=U(null),d=U(null),y=U(!1),[c,T]=p(!1),[m,l]=p(!1),[h,b]=p({text:"0:00 / 0:00",seek:0}),g=U(r);g.current=r,B(()=>{let f=u.current;if(!f||!e)return;f.muted=!1,l(!1),f.src=e,y.current=!1,b({text:"0:00 / 0:00",seek:0}),f.play().catch(()=>{});let P=()=>T(!f.paused),L=()=>l(f.muted),D=()=>{let q=`${nr(f.currentTime)} / ${nr(f.duration)}`;if(!y.current&&Number.isFinite(f.duration)&&f.duration>0){let O=Math.round(f.currentTime/f.duration*1000);b({text:q,seek:O})}else b((O)=>({text:q,seek:O.seek}))},W=()=>{let q=f.error&&f.error.code;if(q&&g.current)g.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:q}))};return f.addEventListener("play",P),f.addEventListener("pause",P),f.addEventListener("timeupdate",D),f.addEventListener("loadedmetadata",D),f.addEventListener("durationchange",D),f.addEventListener("volumechange",L),f.addEventListener("error",W),P(),L(),D(),()=>{f.removeEventListener("play",P),f.removeEventListener("pause",P),f.removeEventListener("timeupdate",D),f.removeEventListener("loadedmetadata",D),f.removeEventListener("durationchange",D),f.removeEventListener("volumechange",L),f.removeEventListener("error",W),f.pause(),f.removeAttribute("src"),f.load()}},[e]);let C=()=>{let f=u.current;if(!f)return;if(f.paused)f.play().catch(()=>{});else f.pause()},_=()=>{let f=u.current;if(!f)return;f.muted=!f.muted,l(f.muted)},R=()=>{if(ma()){Ea();return}let f=s.current&&s.current.closest(".cam-playback")||s.current;if(f)xa(f)},S=()=>{y.current=!0},H=(f)=>{let P=u.current,L=Number(f.currentTarget.value);if(b((D)=>({text:D.text,seek:L})),P&&Number.isFinite(P.duration)&&P.duration>0)P.currentTime=L/1000*P.duration},x=()=>{y.current=!1},M=vt`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(h.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${S}
    onInput=${H}
    onPointerUp=${x}
    onPointerCancel=${x}
    onTouchStart=${Va?null:S}
    onTouchEnd=${Va?null:x}
    onTouchCancel=${Va?null:x}
    onMouseDown=${Va?null:()=>{S();let f=()=>{window.removeEventListener("mouseup",f),x()};window.addEventListener("mouseup",f)}}
    onBlur=${x}
  />`;if(t==="cam")return vt`<div class="cam-playback player" ref=${s}>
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
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${R}>
              <${J} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${C}>
          <${J} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${h.text}</span>
        ${M}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return vt`<div class="player" ref=${s}>
    <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${C}>
        <${J} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${h.text}</span>
      ${M}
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
  </div>`}var yt=z.bind(V);function rr({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:o,initialDate:r="",recStatus:s,refreshStatus:u,recVersion:d,onBack:y,onEdit:c,onDelete:T}){let{toast:m}=pe(le),[l,h]=p(r||Ce()),[b,g]=p([]),[C,_]=p(!0),[R,S]=p(""),[H,x]=p(null),[M,f]=p(null),P=Ka(e.name,`${d}/${l}/${b.length>0}`),L=U(null);B(()=>{h(r||Ce())},[r]),B(()=>{let Y=`#/cam/${e.name}?date=${encodeURIComponent(l||Ce())}`;if(location.hash!==Y)history.replaceState(null,"",Y)},[e.name,l]);let D=s&&s.cameras?s.cameras[e.name]:void 0,W=!!D&&D.state==="recording",q=!s||!s.settings?!0:s.settings.cameras===null||s.settings.cameras.indexOf(e.name)>=0,[O,K]=p(q);B(()=>{K(q)},[q,e.name]);let $e=!!(s&&s.cameras),ae=!1,ke="",de="rec-note";if($e)if(D&&D.state==="recording")ae=!1;else if(D&&D.state==="connecting")ae=!0,ke=n("Menghubungkan perekam…");else if(D&&D.state==="error")ae=!0,ke=n("Rekaman gagal: {reason}",{reason:n(D.error||v("tidak ada keterangan"))}),de="rec-note error";else ae=!0,ke=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");B(()=>{let Y=!0,X=async(Z=!1)=>{if(!Z)_(!0),S("");try{let re=await Ia(e.name,l||Ce());if(!Y)return;g(re.segments||[])}catch(re){if(!Y||Z)return;g([]),S(re.message||v("tidak ada keterangan"))}finally{if(Y&&!Z)_(!1)}};X();let G=ea(()=>{X(!0)});return()=>{Y=!1,G()}},[e.name,l,d]),B(()=>{if(D&&D.state==="connecting"){let Y=setTimeout(()=>u(),1000);return()=>clearTimeout(Y)}},[s,e.name]),B(()=>{if(M&&L.current){let Y=L.current.getBoundingClientRect(),X=window.innerHeight||document.documentElement.clientHeight,G=0;if(Y.top<0)G=Y.top;else if(Y.bottom>X)G=Math.min(Y.bottom-X,Y.top);if(G)window.scrollBy(0,G)}},[M]);let Se=(Y)=>{f(null),x(null),h(Y)},te=(Y)=>{x(Y.id),f(Y)},ve=()=>{f(null),x(null),u()},Le=async(Y)=>{let X=Y.currentTarget.checked;K(X);try{await Na(o,e.name,X),m(n(X?v("Rekaman {name} diaktifkan"):v("Rekaman {name} dimatikan"),{name:e.name})),u(),setTimeout(()=>u(),1500)}catch(G){K(!X),m(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(G.message||v("tidak ada keterangan"))}))}};return yt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${y}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!W}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!M}>
          ${!M&&yt`<${Ua}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${W}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${T}
          />`}
        </div>
        ${M&&yt`<div ref=${L}>
          <${Wa}
            key=${M.id}
            src=${Oa(M.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:De(M.startedAt),to:De(M.endedAt)})}
            onBackLive=${ve}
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
                checked=${O}
                onChange=${Le}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${Ra} value=${l} ariaLabel=${n("Pilih tanggal")} days=${P} onChange=${Se} />
          </div>
        </div>
        <${za} days=${P} />
        <p id="camRecNote" class=${de} hidden=${!ae}>${ke}</p>
        <${Ga}
          key=${`${e.name}/${l}`}
          segments=${b}
          loading=${C}
          error=${R}
          activeId=${H}
          showCamera=${!1}
          onPick=${te}
        />
      </div>
    </div>
  </section>`}var $t=z.bind(V);function ir({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",recVersion:o,onBack:r,onOpenSettings:s}){let{toast:u}=pe(le),[d,y]=p(t),[c,T]=p(i||Ce()),[m,l]=p([]),[h,b]=p(!0),[g,C]=p(""),[_,R]=p(null),[S,H]=p(null),x=Ka(d,`${o}/${c}/${m.length>0}`),M=[{value:"",label:n("Semua kamera")}].concat(e.map((L)=>({value:L,label:L}))),f=e.join("|");B(()=>{y(t)},[t]),B(()=>{T(i||Ce())},[i]),B(()=>{if(!a||!d)return;if(e.indexOf(d)<0)y("")},[a,f,d]),B(()=>{let L=new URLSearchParams;if(d)L.set("camera",d);L.set("date",c||Ce());let D=`#/rekaman?${L.toString()}`;if(location.hash!==D)history.replaceState(null,"",D)},[d,c]),B(()=>{H(null),R(null);let L=!0,D=async(q=!1)=>{if(!q)b(!0),C("");try{let O=await Ia(d,c||Ce());if(!L)return;l(O.segments||[])}catch(O){if(!L||q)return;l([]),C(O.message||v("tidak ada keterangan"))}finally{if(L&&!q)b(!1)}};D();let W=ea(()=>{D(!0)});return()=>{L=!1,W()}},[d,c,o]);let P=(L)=>{R(L.id),H(L)};return $t`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${Qe} value=${d} options=${M} ariaLabel=${n("Kamera")} onChange=${y} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Ra} value=${c} ariaLabel=${n("Pilih tanggal")} days=${x} onChange=${T} />
          </div>
        </div>
        <${za} days=${x} />
        <${Ga}
          key=${`${d}/${c}`}
          segments=${m}
          loading=${h}
          error=${g}
          activeId=${_}
          showCamera=${!d}
          onPick=${P}
        />
      </div>
      <div class=${"rec-right"+(S?" has-player":"")}>
        ${S?$t`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:De(S.startedAt),to:De(S.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{H(null),R(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Wa}
                key=${S.id}
                src=${Oa(S.id,!1)}
                variant="page"
                toast=${u}
              />`:$t`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var qa=z.bind(V),or={status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function sr({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:o,statusError:r,devices:s,scanning:u}=e;return qa`<${Je} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let y=[d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return qa`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${y}</span>
          </div>
          ${d.existing?qa`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:qa`<button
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
  <//>`}var _t=z.bind(V);function lr(){let[e,a]=p(null),[t,i]=p(!1),[o,r]=p("");B(()=>{ja().then(a).catch(()=>a({}))},[]);let s=async()=>{i(!0),r("");try{await Xn(),a({supported:!0,open:!0})}catch(u){r(u.message||v("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{i(!1)}};if(!e)return null;if(!e.supported)return _t`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return _t`<div id="adbPanel" class="settings-panel">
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
    ${o&&_t`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Ie=z.bind(V),Xr=[{label:v("Kertas"),value:""},{label:v("Hangat"),value:"#F5F0E6"},{label:v("Sejuk"),value:"#EDF3F8"},{label:v("Mawar"),value:"#F7EEF1"},{label:v("Gelap"),value:"#1F2933"}],wt=/^#[0-9A-Fa-f]{6}$/;function dr({branding:e,contentOnly:a}){let t=xe(e);return Ie`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${kn(t)}
    aria-hidden="true"
  ></div>`}function ur({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=pe(le),o=xe(e),[r,s]=p(o.name),[u,d]=p(o.label),[y,c]=p(o.backgroundColor),[T,m]=p({}),[l,h]=p(""),[b,g]=p(!1),[C,_]=p(!1),[R,S]=p(null),[H,x]=p(""),[M,f]=p(""),[P,L]=p(!1),D=U(null),W=U("");B(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),h(""),g(!1),S(null),x(""),f(""),L(!1),W.current)URL.revokeObjectURL(W.current),W.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),B(()=>()=>{if(W.current)URL.revokeObjectURL(W.current)},[]);let q=o.hasImage&&!P,O=M||(q?ut(o):""),K=wt.test(y.trim())?y.trim().toUpperCase():pa,$e=`--brand-preview-color:${K};${O?`--brand-preview-image:url("${O}")`:""}`,ae=(G)=>m((Z)=>Z[G]?Object.assign({},Z,{[G]:""}):Z),ke=()=>{let G={},Z=r.trim(),re=u.trim(),ue=y.trim().toUpperCase();if(!Z)G.name=v("Nama aplikasi wajib diisi.");else if(Array.from(Z).length>lt)G.name=v("Nama aplikasi maksimal 24 karakter.");if(Array.from(re).length>dt)G.label=v("Label lokasi maksimal 40 karakter.");if(ue&&!wt.test(ue))G.color=v("Warna latar harus format #RRGGBB.");return G},de=()=>{if(W.current)URL.revokeObjectURL(W.current),W.current=""},Se=async(G)=>{let Z=G.currentTarget,re=Z.files&&Z.files[0];if(Z.value="",!re)return;ae("image");try{let ue=await yn(re,wt.test(y.trim())?y.trim():pa);de();let fe=URL.createObjectURL(ue);W.current=fe,S(ue),x(re.name),f(fe),L(!1)}catch(ue){m((fe)=>Object.assign({},fe,{image:ue.message||v("Gambar gagal diproses.")}))}},te=()=>{if(de(),S(null),x(""),f(""),o.hasImage)L(!0);ae("image")},ve=async()=>{let G=ke();if(m(G),Object.keys(G).some((Z)=>G[Z]))return;_(!0),h(""),g(!1);try{if(R)await Fn(R,R.type||"image/jpeg");else if(P&&o.hasImage)await Un();let Z=await jn({name:r.trim(),label:u.trim(),backgroundColor:y.trim().toUpperCase()});de(),S(null),x(""),f(""),L(!1),a(Z),t(n("Tampilan disimpan"))}catch(Z){h(Z.message||v("Gagal menyimpan tampilan.")),g(!0)}finally{_(!1)}},Le=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),h(""),g(!1);try{let Z=await Hn();de(),S(null),x(""),f(""),L(!1),a(Z),t(n("Tampilan dikembalikan ke default"))}catch(Z){h(Z.message||v("Gagal mengembalikan tampilan.")),g(!0)}finally{_(!1)}},Y=r.trim()||"Sawang",X=u.trim();return Ie`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${lt}
            autocomplete="off"
            class=${T.name?"invalid":""}
            value=${r}
            onInput=${(G)=>{s(G.currentTarget.value),ae("name")}}
          />
          ${T.name&&Ie`<span class="field-error" role="alert">${n(T.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${dt}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${T.label?"invalid":""}
            value=${u}
            onInput=${(G)=>{d(G.currentTarget.value),ae("label")}}
          />
          ${T.label&&Ie`<span class="field-error" role="alert">${n(T.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Xr.map((G)=>Ie`<button
                key=${G.value||"default"}
                type="button"
                class=${"brand-swatch"+(y.trim().toUpperCase()===G.value?" active":"")}
                style=${`background:${G.value||pa};color:${G.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(y.trim().toUpperCase()===G.value)}
                title=${n(G.label)}
                onClick=${()=>{c(G.value),ae("color")}}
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
            class=${T.color?"invalid":""}
            value=${y}
            onInput=${(G)=>{c(G.currentTarget.value),ae("color")}}
          />
          ${T.color&&Ie`<span class="field-error" role="alert">${n(T.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${D}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${Se}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${C} onClick=${()=>D.current&&D.current.click()}>
              ${O?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${O&&Ie`<button type="button" class="btn del" disabled=${C} onClick=${te}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${H||(q?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${T.image&&Ie`<span class="field-error" role="alert">${n(T.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(b?" error":"")} role="status" aria-live="polite">${n(l)}</p>
        <div class="brand-actions">
          <button type="button" class="btn" disabled=${C} onClick=${Le}>${n("Kembalikan default")}</button>
          <button type="button" class="btn primary" disabled=${C} onClick=${ve}>
            ${C?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(O?" has-image":"")} style=${$e}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${J} name="brand" />
                <span class="brand-text">
                  <strong>${Y}</strong>
                  ${X&&Ie`<small>${X}</small>`}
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
  </div>`}var Qr=z.bind(V);function cr({hasPassword:e,onSaved:a}){let{toast:t}=pe(le),[i,o]=p(""),[r,s]=p(""),[u,d]=p(""),[y,c]=p(""),[T,m]=p(!0),[l,h]=p(!1),[b,g]=p(!1);return Qr`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(_)=>{if(_.preventDefault(),c(""),e&&!b&&!i){c(v("Kata sandi saat ini belum diisi.")),m(!1);return}if(r.length<6){c(v("Kata sandi minimal 6 karakter.")),m(!1);return}if(r!==u){c(v("Kata sandi baru tidak sama.")),m(!1);return}h(!0);try{await Mn(b?"":i,r,b),o(""),s(""),d(""),g(!1),t(n("Kata sandi diperbarui")),a()}catch(R){c(R.message||v("Gagal menyimpan.")),m(!1)}finally{h(!1)}}}>
      <p class="hint settings-hint">${n("Dipakai saat membuka Sawang dari tunnel.")}</p>
      <div class="form-grid settings-grid pass-grid">
        <label class="wide" hidden=${!e||b}>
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
          <button type="button" class="pass-reset-link" onClick=${()=>{g(!b),c("")}}>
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
      <p id="passMsg" class=${"result "+(T?"ok":"error")} role="status" hidden=${!y}>${n(y)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${l}>
          ${l?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var Ze=z.bind(V);function mr({initialPath:e,onClose:a,onChoose:t}){let[i,o]=p(""),[r,s]=p(null),[u,d]=p([]),[y,c]=p([]),[T,m]=p(""),[l,h]=p(""),[b,g]=p(""),[C,_]=p(!1),[R,S]=p(!0),H=async(f)=>{g(""),_(!1),S(!0);try{let P=await Zn(f||"");o(P.path),s(P.parent),m(P.path),c(P.shortcuts||[]),d(P.dirs||[]),h("")}catch(P){d([]),g(P.message||v("Gagal membuka folder.")),_(!0)}finally{S(!1)}};B(()=>{H(e||"")},[]);let x=async()=>{let f=l.trim();if(!f){g(v("Nama folder belum diisi.")),_(!0);return}try{let P=await Yn(i,f);await H(P.path)}catch(P){g(P.message||v("Gagal membuat folder.")),_(!0)}},M=(f,P,L)=>Ze`<li key=${f}>
      <button type="button" onClick=${P}>
        <span>${f}</span>
        ${L&&Ze`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Ze`<${Je} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(f)=>{f.preventDefault(),H(T.trim())}}
    >
      <input
        value=${T}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(f)=>m(f.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${y.map((f)=>Ze`<button key=${f.path} type="button" class="btn" onClick=${()=>H(f.path)}>${f.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${R?Ze`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:Ze`
            ${r?M("..",()=>H(r)):null}
            ${u.map((f)=>M(f.name,()=>H(f.path),!f.writable))}
            ${!r&&!u.length?Ze`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${l}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(f)=>h(f.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${x}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(C?" error":"")} role="status" aria-live="polite">${n(b)}</p>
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
  <//>`}var Re=z.bind(V),ei=536870912,ai=6;function pr({streams:e,version:a}){let{toast:t,askConfirm:i}=pe(le),[o,r]=p(""),[s,u]=p(0),[d,y]=p(null),[c,T]=p("");B(()=>{let x=!0,M=()=>Kn().then((P)=>{if(!x)return;y(P),T("")}).catch((P)=>{if(x)T(P.message||v("Gagal memuat pemakaian penyimpanan."))});M();let f=ea(M);return()=>{x=!1,f()}},[a,s]);let m=async(x,M)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:x}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Pe(M)}),ok:n("Hapus rekaman")}))return;r(x);try{await zn(x),t(n("Rekaman {name} dihapus",{name:x}))}catch(P){t(n("Gagal menghapus rekaman: {reason}",{reason:n(P.message||v("tidak ada keterangan"))}))}finally{r(""),u((P)=>P+1)}};if(!d&&!c)return null;let l=d?d.totalBytes:0,h=d?d.limitBytes:0,b=`${Math.round(h/1e9)} GB`,g=Math.max(0,h-l),C=d&&d.disk?Math.max(0,d.disk.free-ei):g,_=Math.min(g,C),R=h>0?l/h*100:0,S=l>0&&R<1?"<1%":`${Math.min(100,Math.round(R))}%`,H=(x)=>`usage-c${x%ai}`;return Re`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Re`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Re`<div class="usage-body">
      <p class="usage-total">
        <strong>${Pe(l)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:b,percent:S})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((x,M)=>Re`<span
            key=${x.name}
            class=${H(M)}
            style=${`width:${h>0?Math.min(100,x.bytes/h*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((x,M)=>Re`<li key=${x.name}>
            <i class=${"usage-dot "+H(M)}></i>
            <span class="usage-name">
              ${e.indexOf(x.name)>=0?n("Rekaman {name}",{name:x.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:x.name})}
            </span>
            ${e.indexOf(x.name)<0&&Re`<button type="button" class="usage-clean" disabled=${!!o} onClick=${()=>m(x.name,x.bytes)}>
              ${o===x.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Pe(x.bytes)}</span>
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
        ${C<g&&Re` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:b})}`}
      </p>`}
      ${!d.folderOk&&Re`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var Ja=z.bind(V);function gr({streams:e,onSaved:a}){let{toast:t}=pe(le),[i,o]=p(""),[r,s]=p("7"),[u,d]=p("30"),[y,c]=p("1"),[T,m]=p(new Set(e)),[l,h]=p(!0),[b,g]=p(!0),[C,_]=p(""),[R,S]=p(!1),[H,x]=p(!1),[M,f]=p(!1),[P,L]=p(0),D=e.join("|");B(()=>{let O=!0;return ft().then((K)=>{if(!O)return;o(K.dir||""),s(String(K.maxDays||7)),d(String(K.maxGB||30)),c(String(K.segmentMinutes||1)),h(K.cameras===null),m(new Set(K.cameras===null?e:K.cameras||[]))}).catch((K)=>{if(!O)return;_(K.message||v("Gagal memuat setelan rekaman.")),S(!0)}).finally(()=>{if(O)g(!1)}),()=>{O=!1}},[]),B(()=>{if(!l)return;m(new Set(D?D.split("|"):[]))},[D,l]);let W=(O,K)=>{h(!1),m(($e)=>{let ae=new Set($e);if(K)ae.add(O);else ae.delete(O);return ae})},q=async()=>{_(""),S(!1);let O=e.every((K)=>T.has(K))?null:Array.from(T);x(!0);try{await bt({dir:i.trim(),maxDays:Number(r),maxGB:Number(u),segmentMinutes:Number(y),cameras:O}),t(n("Setelan rekaman disimpan")),L((K)=>K+1),a()}catch(K){_(K.message||v("Gagal menyimpan setelan rekaman.")),S(!0)}finally{x(!1)}};return Ja`<div id="recSettingsPage">
    <${pr} streams=${e} version=${P} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${b||H} onClick=${()=>f(!0)}>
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
            onInput=${(O)=>s(O.currentTarget.value)}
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
            onInput=${(O)=>d(O.currentTarget.value)}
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
            value=${y}
            onInput=${(O)=>c(O.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((O)=>Ja`<label key=${O}>
              <input
                type="checkbox"
                value=${O}
                checked=${T.has(O)}
                onChange=${(K)=>W(O,K.currentTarget.checked)}
              />
              ${O}
            </label>`)}
          ${!e.length&&Ja`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(R?" error":"")} role="status" aria-live="polite">${n(C)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${b||H} onClick=${q}>
          ${H?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${M&&Ja`<${mr}
      initialPath=${i}
      onClose=${()=>f(!1)}
      onChoose=${(O)=>o(O)}
    />`}
  </div>`}var Tt=z.bind(V),ti=[v("Unduh pembaruan"),v("Periksa berkas"),v("Pasang")],ni=60000;function hr({status:e,done:a}){let t=a?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,o=e.progress||0,r=i?Math.min(100,Math.round(o/i*100)):0,[s,u]=p(!1);B(()=>{if(u(!1),t!==2)return;let T=window.setTimeout(()=>u(!0),ni);return()=>window.clearTimeout(T)},[t]);let d=e.latest,y=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][t],c=[i?n("{done} dari {total}",{done:Pe(o),total:Pe(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][t];return Tt`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${y}</span>
      ${t===0&&i?Tt`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${ti.map((T,m)=>{let l=m<t?"done":m===t?"active":"",h=m===0&&t===0&&i>0;return Tt`<li key=${T} class=${l} aria-current=${l==="active"?"step":null}>
          <span
            class=${"upd-track"+(l==="active"&&!h?" busy":"")}
            role=${h?"progressbar":null}
            aria-valuemin=${h?0:null}
            aria-valuemax=${h?100:null}
            aria-valuenow=${h?r:null}
            aria-label=${h?n(T):null}
          ><span style=${h?`width:${r}%`:null}></span></span>
          <span class="upd-step">${l==="done"?"✓ ":""}${n(T)}</span>
        </li>`})}
    </ol>
  </div>`}var aa=z.bind(V),ri=(e)=>new Date(e*1000).toLocaleString(Ca(),{dateStyle:"long",timeStyle:"short"}),ii=500;function fr(){let{askConfirm:e}=pe(le),[a,t]=p(null),[i,o]=p(!1),[r,s]=p(""),[u,d]=p(""),[y,c]=p(!1);B(()=>{ha().then((h)=>{if(t(h),["downloading","verifying","restarting"].indexOf(h.state)>=0)d(h.current)}).catch(()=>{})},[]),B(()=>{if(!u)return;let h=0,b=!0,g=async()=>{try{let{version:C}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!b)return;if(C!==u){c(!0),h=window.setTimeout(()=>location.reload(),1200);return}let _=await ha();if(!b)return;if(_.state==="error"){t(_),s(_.error||v("Pembaruan gagal. Coba lagi.")),d("");return}if(_.state!=="idle")t(_)}catch(C){if(!b)return;t((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}h=window.setTimeout(g,ii)};return g(),()=>{b=!1,window.clearTimeout(h)}},[u]);let T=async()=>{o(!0),s("");try{t(await qn())}catch(h){s(h.message||v("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{t(await Jn()),d(a.current)}catch(b){s(b.message||v("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return aa`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return aa`<div class="settings-panel">
      ${!!u?aa`<${hr} status=${a} done=${y} />`:aa`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
              </span>
              <span class="upd-state">
                ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${a.checkedAt?aa`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:ri(a.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${T}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${a.updateAvailable&&aa`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:a.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>`}var we=z.bind(V),St=[{id:"recording",path:"rekaman",icon:"recordings",label:v("Rekaman"),note:v("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:v("Tampilan"),note:v("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:v("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:v("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:v("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:v("ADB"),note:""}];function kr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let a=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return a&&{tab:St.find((t)=>t.path===a[1])?.id}}function br({name:e,legend:a,options:t,value:i,onChange:o}){return we`<div class="settings-panel choice" role="radiogroup" aria-label=${a}>
    <span class="field-label">${a}</span>
    ${t.map((r)=>we`<label key=${r.value} lang=${e==="lang"?r.value:void 0}>
        <input type="radio" name=${e} value=${r.value} checked=${i===r.value} onChange=${()=>o(r.value)} />
        <span>${r.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function vr({tab:e,streams:a,branding:t,theme:i,auth:o,updateSupported:r,updateBadge:s,onRecordingSaved:u,onBrandingSaved:d,onTheme:y,onLang:c,onPasswordSaved:T}){let[m,l]=p(!1);B(()=>{ja().then((C)=>l(!!C.supported)).catch(()=>{})},[]),B(()=>window.scrollTo(0,0),[e]);let h={password:!o.canChangePassword,update:!r,adb:!m},b=St.find((C)=>C.id===(e||"recording")),g;if(b.id==="recording")g=we`<${gr} streams=${a} onSaved=${u} />`;else if(b.id==="appearance")g=we`<${br}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${i}
        onChange=${y}
      />
      <${ur} branding=${t} onSaved=${d} />`;else if(b.id==="language")g=we`<${br}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${We()}
      onChange=${c}
    />`;else if(b.id==="password")g=o.canChangePassword?we`<${cr} hasPassword=${!!o.hasPassword} onSaved=${T} />`:we`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(b.id==="update")g=we`<${fr} />`;else g=we`<${lr} />`;return we`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${St.filter((C)=>!h[C.id]).map((C)=>we`<a
              key=${C.id}
              href=${"#/setelan/"+C.path}
              class=${"settings-link"+(C.id===b.id?" active":"")}
              aria-current=${C.id===b.id?"page":void 0}
            >
              <${J} name=${C.icon} />
              <span>${n(C.label)}</span>
              ${C.id==="update"&&s&&we`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
            </a>`)}
        </nav>
      </div>
      <div class="settings-content">
        <div class="page-head">
          <a class="btn settings-back" href="#/setelan" aria-label=${n("Kembali ke daftar setelan")}>← ${n("Setelan")}</a>
          <div class="page-title">
            <h3>${n(b.label)}</h3>
            ${b.note&&we`<span class="page-sub">${n(b.note)}</span>`}
          </div>
        </div>
        ${g}
      </div>
    </div>
  </section>`}var Te=z.bind(V);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function _r(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),o=new Date(a,t-1,i);return o.getFullYear()===a&&o.getMonth()===t-1&&o.getDate()===i?e:void 0}function yr(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),o=_r(i.get("date")),r=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(r)return{type:"cam",name:r[1],date:o};if(t==="/rekaman"){let u=i.get("camera");return{type:"rec",camera:u&&/^[a-z0-9_-]{1,32}$/.test(u)?u:void 0,date:o}}let s=kr(t);if(s)return{type:"settings",tab:s.tab};return{type:"live"}}function oi(){let[e,a]=p(null),[t,i]=p(!1),[o,r]=p("login"),[s,u]=p(!1),[d,y]=p([]),[c,T]=p({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=p({}),[h,b]=p(""),[g,C]=p(yr()),[_,R]=p(!1),[S,H]=p(null),[x,M]=p(or),f=U(0),[P,L]=p(null),[D,W]=p(""),[q,O]=p(!1),[K,$e]=p(0),[ae,ke]=p(!1),[de,Se]=p(!1),[te,ve]=p(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Le,Y]=p(We()),[X,G]=p(()=>xe(Ba)),Z=U(0),re=U(new Map),ue=U(g);ue.current=g;let fe=U(d);fe.current=d;let ce=U(S);ce.current=S;let Ee=U(0),He=U(null),Ue=U(!1),Oe=da((w)=>{W(w),window.clearTimeout(Ee.current),Ee.current=window.setTimeout(()=>W(""),3000)},[]),Fe=da((w)=>new Promise((I)=>{He.current=I,L(w)}),[]),be=(w)=>{L(null);let I=He.current;if(He.current=null,I)I(w)},N=(w)=>{let I=re.current,se=[],me=new Set;for(let oe of Object.keys(w)){me.add(oe);let _e=I.get(oe);if(_e===void 0)_e=++Z.current,I.set(oe,_e);se.push({id:_e,name:oe})}for(let oe of Array.from(I.keys()))if(!me.has(oe))I.delete(oe);y(se)},k=da(async()=>{try{let w=await Gn();l(w||{})}catch(w){}},[]),E=da(async()=>{b("");try{let w=await Rn(),I=await Ln().catch(()=>null);N(w||{}),T({ptz:new Set(Array.isArray(I&&I.ptz)?I.ptz:[]),diag:new Set(Array.isArray(I&&I.ptzDiag)?I.ptzDiag:[]),vendor:I&&I.vendor?I.vendor:{},serial:I&&I.serial?I.serial:{}}),R(!0),k()}catch(w){b(v("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[k]);B(()=>(mt(()=>{i(!1),r("login")}),()=>mt(null)),[]),B(()=>{if(!t)return;ha().then((w)=>{ke(!!w.supported),Se(!!w.supported&&!!w.updateAvailable)}).catch(()=>{})},[t]),B(()=>{let w=!0;return gt().then((I)=>{if(!w)return;if(a(I),i(!!I.authed),r(I.setup?"setup":"login"),u(!0),I.authed)E()}).catch(()=>{if(!w)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),u(!0)}),()=>{w=!1}},[]),B(()=>{let w=()=>C(yr());return window.addEventListener("hashchange",w),()=>window.removeEventListener("hashchange",w)},[]),B(()=>{if(!_||g.type!=="cam")return;if(!d.some((w)=>w.name===g.name))history.replaceState(null,"",location.pathname+location.search),C({type:"live"})},[g,d,_]),B(()=>{if(!t)return;k();let w=window.setInterval(k,3000);return()=>window.clearInterval(w)},[t,k]),B(()=>{let w=()=>{if(document.hidden){if(ue.current.type!=="rec"&&fe.current.length)O(!0),Ue.current=!0;return}if(Ue.current){if(Ue.current=!1,O(!1),ce.current)return;E()}};return document.addEventListener("visibilitychange",w),()=>document.removeEventListener("visibilitychange",w)},[E]),B(()=>{document.documentElement.dataset.theme=te;let w=document.querySelector('meta[name="theme-color"]');if(w)w.setAttribute("content",te==="dark"?"#1A1F27":"#EFF1EE")},[te]),B(()=>{let w=!0;return Nn().then((I)=>{if(w)G(xe(I))}).catch(()=>{}),()=>{w=!1}},[]),B(()=>{vn(X)},[X,Le]),B(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(Ee.current)},[]);let F=async(w,I)=>{try{if(w==="setup")await xn(I);else await Pn(I);let se=await gt().catch(()=>null);if(se)a(se),r(se.setup?"setup":"login");return i(!0),await E(),null}catch(se){return se.message||v("Gagal masuk.")}},A=async()=>{await En(),location.reload()},Q=(w)=>{ln(w),Y(w)},ie=(w)=>{ve(w);try{localStorage.setItem("sawang-theme",w)}catch(I){}},ge=(w)=>H({type:"add",prefill:w}),Be=(w)=>H({type:"edit",name:w}),Ge=async()=>{let w=++f.current;M({status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let I=await Bn();if(w!==f.current)return;let se=I.devices||[],me=I.subnet||n("jaringan lokal");M({devices:se,scanning:!1,statusError:!1,status:se.length?n("{count} perangkat ditemukan di {subnet}.",{count:se.length,subnet:me}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:me})})}catch(I){if(w!==f.current)return;M({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(I.message||v("tidak ada keterangan"))})})}},Ct=()=>{H({type:"scan"}),Ge()},wr=()=>{if(S&&S.type==="add"&&S.fromScan){H({type:"scan"});return}H(null)},Tr=(w,I)=>{let se=re.current.get(w);if(re.current.delete(w),se!==void 0)re.current.set(I,se);if(y((me)=>me.map((oe)=>oe.name===w?{id:oe.id,name:I}:oe)),T((me)=>{let oe=new Set(me.ptz),_e=new Set(me.diag),ra=Object.assign({},me.vendor),ia=Object.assign({},me.serial);if(oe.delete(w))oe.add(I);if(_e.delete(w))_e.add(I);if(w in ra)ra[I]=ra[w],delete ra[w];if(w in ia)ia[I]=ia[w],delete ia[w];return{ptz:oe,diag:_e,vendor:ra,serial:ia}}),E(),ue.current.type==="cam"&&ue.current.name===w){let me=location.hash.indexOf("?"),oe=me>=0?location.hash.slice(me):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${I}${oe}`);let _e=_r(new URLSearchParams(oe.slice(1)).get("date"));C({type:"cam",name:I,date:_e})}},Sr=async()=>{if(ue.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),C({type:"live"});await E(),k()},Pt=async(w)=>{try{if(await On(w),Oe(n("Kamera {name} dihapus",{name:w})),re.current.delete(w),y((I)=>I.filter((se)=>se.name!==w)),T((I)=>{let se=new Set(I.ptz),me=new Set(I.diag),oe=Object.assign({},I.vendor),_e=Object.assign({},I.serial);return se.delete(w),me.delete(w),delete oe[w],delete _e[w],{ptz:se,diag:me,vendor:oe,serial:_e}}),ue.current.type==="cam"&&ue.current.name===w)history.replaceState(null,"",location.pathname+location.search),C({type:"live"});k()}catch(I){Oe(n("Gagal menghapus kamera: {reason}",{reason:n(I.message||v("tidak ada keterangan"))}))}},Cr=Xe(()=>({toast:Oe,askConfirm:Fe}),[Oe,Fe]),xt=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let Et=Te`<${dr} branding=${X} contentOnly=${t} />`;if(!t)return Te`<${Me}>
      ${Et}
      <${_n} mode=${o} onAuth=${F} branding=${X} onToggleLang=${()=>Q(We()==="en"?"id":"en")} />
    <//>`;let ta=g.type==="cam"?d.find((w)=>w.name===g.name):void 0,fa=d.map((w)=>w.name),Mt={};for(let w of fa)Mt[w]=!0;let na=null;if(g.type==="settings")na=Te`<${vr}
      tab=${g.tab}
      streams=${fa}
      branding=${X}
      theme=${te}
      auth=${xt}
      updateSupported=${ae}
      updateBadge=${de}
      onRecordingSaved=${()=>{k(),$e((w)=>w+1)}}
      onBrandingSaved=${(w)=>G(xe(w))}
      onTheme=${ie}
      onLang=${Q}
      onPasswordSaved=${()=>a((w)=>w?Object.assign({},w,{hasPassword:!0}):w)}
    />`;else if(g.type==="rec")na=Te`<${ir}
      streams=${fa}
      streamsReady=${_}
      initialCamera=${g.camera||""}
      initialDate=${g.date||""}
      recVersion=${K}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(g.type==="cam"){if(ta)na=Te`<${rr}
        key=${ta.id}
        camera=${ta}
        hasPtz=${c.ptz.has(ta.name)}
        hasDiag=${c.diag.has(ta.name)}
        paused=${q}
        streams=${fa}
        initialDate=${g.date||""}
        recStatus=${m}
        refreshStatus=${k}
        recVersion=${K}
        onBack=${()=>{location.hash=""}}
        onEdit=${Be}
        onDelete=${Pt}
      />`}else na=Te`<${Me}>
      ${X.label&&Te`<h2 class="live-label"><${J} name="location" /><span>${X.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((w)=>Te`<${Ua}
            key=${w.id}
            camera=${w}
            hasPtz=${c.ptz.has(w.name)}
            hasDiag=${c.diag.has(w.name)}
            recording=${!!(m.cameras&&m.cameras[w.name]&&m.cameras[w.name].state==="recording")}
            paused=${q}
            onOpen=${(I)=>{location.hash=`#/cam/${I}`}}
            onEdit=${Be}
            onDelete=${Pt}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${Ct}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>ge()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Te`<${le.Provider} value=${Cr}>
    ${Et}
    <div class="app-shell">
      <${wn}
        empty=${_&&d.length===0}
        routeType=${g.type}
        brandName=${X.name}
        brandLabel=${X.label}
        onHome=${()=>{location.hash=""}}
        onScan=${Ct}
        onAdd=${()=>ge()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${de}
        canLogout=${xt.protected}
        onLogout=${A}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!h}>${n(h)}</div>
        ${na}
      </div>
    ${S&&S.type==="scan"&&Te`<${sr}
      scan=${x}
      onScan=${Ge}
      onClose=${()=>H(null)}
      onAdd=${(w)=>H({type:"add",prefill:w,fromScan:!0})}
    />`}
    ${S&&(S.type==="add"||S.type==="edit")&&Te`<${ar}
      key=${S.type==="edit"?`edit:${S.name}`:"add"}
      mode=${S.type==="edit"?"edit":"add"}
      editName=${S.type==="edit"?S.name:void 0}
      editMeta=${S.type==="edit"?{vendor:c.vendor[S.name]||"",serial:c.serial[S.name]||""}:void 0}
      prefill=${S.type==="add"?S.prefill:void 0}
      streams=${Mt}
      onClose=${wr}
      onSaved=${async(w)=>{H(null),await Sr(w)}}
      onRenamed=${Tr}
    />`}
    ${P&&Te`<${bn}
      title=${P.title}
      body=${P.body}
      okText=${P.ok}
      onClose=${be}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!D}>${D}</div>
    </div>
  <//>`}function si(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}si();var $r=document.getElementById("root");if($r)Ft(Te`<${oi} />`,$r);})();
