(()=>{var te,St,pr,Oe,Va,va,Ct,fa,Pt,qa,za,xt,na=Symbol.for("pv"),ya={},$a=[],gr=/^m(i|n|o|s|text|space)$/,Et=Array.isArray,Ja=$a.slice,Ve=Object.assign;function Ke(e){e&&e.parentNode&&e.remove()}function J(e,a,t){var i,s,r,o={},d=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?s=a[r]:o[r]=a[r];return d>2&&(o.children=d>3?Ja.call(arguments,2):t),Je(e,o,i,s,null)}function Je(e,a,t,i,s){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:na,__v:s||++St,__i:-1,__u:0};return!s&&te.vnode&&te.vnode(r),r}function Le(e){return e.children}function ba(e,a){this.props=e,this.context=a,this.__g=0}function ze(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&ze(e.__,e.__i+1)}function Wa(e){(8&e.__g||(e.__g|=8,Oe.push(e),va++))&&Va==te.debounceRendering||((Va=te.debounceRendering)||queueMicrotask)(Mt)}function Mt(){try{for(var e,a,t,i,s,r,o,d=1;Oe.length;)if(te.__k&&te.__k(),Oe.length>d&&Oe.sort(Ct),e=Oe.shift(),d=Oe.length,e&&8&e.__g&&(s=e.__P)&&(i=(a=e.__v).__e,r=[],o=[],(t=Ve({constructor:na},a)).__v=a.__v+1,te.vnode&&te.vnode(t),Za(s,t,a,e.__n,s.namespaceURI,32&a.__u?[i]:null,r,i||ze(a),32&a.__u,o),t.__v=a.__v,t.__.__k[t.__i]=t,Dt(r,t,o),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(u){return u&&(t.__e=u.__e)})}finally{(va=Oe.length)&&(Va||queueMicrotask)(Mt)}}function Rt(e,a,t,i,s,r,o,d,u,v,c){var T,m,l,b,S,h,M,_=i.__k||$a;for(Et(a)||(a=[a]),u=hr(t,a,_,u,h=a.length),T=0;T<h;T++)(l=t.__k[T])!=null&&(m=~l.__i&&_[l.__i]||ya,l.__i=T,M=Za(e,l,m,s,r,o,d,u,v,c),b=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&Ya(m.ref,null,l,m),l.ref&&c.push(l.ref,l.__c||b,l)),S=S||b,!(4&l.__u)||l.__v&&u&&u==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&M!==void 0?u=M:b&&(u=b.nextSibling):u=Lt(l,u,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return t.__e=S,u}function hr(e,a,t,i,s){var r,o,d,u,v,c,T,m,l,b=t.length,S=b,h=0,M=0,_=e.__k=Array(s);for(r=0;r<s;r++)(o=a[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=_[r]=Je(null,o):Et(o)?o=_[r]=Je(Le,{children:o}):o.constructor===na&&o.__b?o=_[r]=Je(o.type,o.props,o.key,o.ref,o.__v):_[r]=o,u=r+h,o.__=e,o.__b=e.__b+1,d=null,~(v=o.__i=fr(o,t,u,S))&&(S--,(d=t[v])&&(d.__u|=2)),d&&d.__v?(o.__u|=16,v==u-1?h--:v==u+1?h++:v!=u&&(v>u?h--:h++,M=1)):(~v||(s>b?h--:s<b&&h++),typeof o.type!="function"&&(o.__u|=4))):_[r]=null;if(M){for(c=[],T=[],r=0;r<s;r++)if((o=_[r])&&16&o.__u){for(h=0,m=c.length;h<m;)c[l=h+m>>1]<o.__i?h=l+1:m=l;c[h]=o.__i,T[r]=h+1}for(h=c.length;r--;)T[r]&&(T[r]==h?h--:_[r].__u|=4)}if(S)for(r=0;r<b;r++)!(d=t[r])||2&d.__u||(d.__e==i&&(i=ze(d)),Xa(d,d));return i}function Lt(e,a,t,i){var s,r,o,d,u;if(typeof e.type=="function"){if(e.props.__P)return a;if(s=e.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=e,a=Lt(o,a,t,!1));return a}for(a&&!a.parentNode&&(a=ze(e))&&!a.parentNode&&(a=null),d=e.__e,u=a;u&&u.nodeType==8;)u=u.nextSibling;for(d!=u&&(!i&&t.moveBefore&&d.parentNode?t.moveBefore(d,a):t.insertBefore(d,a||null)),a=d;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function fr(e,a,t,i){var s,{key:r,type:o}=e,d=a[t],u=d&&!(2&d.__u);if(d===null&&r==null||u&&r==d.key&&o==d.type)return t;if(i>(u?1:0)){for(s=t-1;s>=0;s--)if((d=a[s])&&!(2&d.__u)&&r==d.key&&o==d.type)return s;for(s=t+1;s<a.length;s++)if((d=a[s])&&!(2&d.__u)&&r==d.key&&o==d.type)return s}return-1}function Tt(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function ha(e,a,t,i,s){var r,o;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||Tt(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||Tt(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(o=za[a]||(za[a]=br(a)),(e.__a||(e.__a={}))[a]=qa,r=a!=(a=a.replace(Pt,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,o,r):e.removeEventListener(a,o,r));else{if(s=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(d){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function br(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[fa]==null)a[fa]=qa++;else if(a[fa]<this.__a[e])return;return t(te.event?te.event(a):a)}}}function Za(e,a,t,i,s,r,o,d,u,v){var c,T,m,l,b,S,h,M,_,E,y,x,j,R,g,C,L,G,N=a.type;if(a.constructor!==na)return null;128&t.__u&&(u=32&t.__u,c=t.__c.__z)&&(a.__u|=u,T=r=[],c.nodeType==8?d=ka(c,r):r.push(c),d=r[0]||d),(c=te.__b)&&c(a);e:if(typeof N=="function"){m=o.length;try{if(M=a.props,_=(c=N.prototype)&&c.render,E=(c=N.contextType)&&i[c.__c],y=c?E?E.props.value:c.__:i,(l=t.__c)?(a.__c=l,2&l.__g&&(l.__g|=1)):(_?a.__c=l=new N(M,y):(a.__c=l=new ba(M,y),l.constructor=N,l.render=vr),E&&E.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),_&&(l.__s||(l.__s=l.state),N.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=Ve({},l.__s)),Ve(l.__s,N.getDerivedStateFromProps(M,l.__s)))),b=l.props,S=l.state,l.__v=a,t.__c){if(M!==b&&_&&!N.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(M,y),a.__v==t.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(M,l.__s,y)===!1){a.__v!=t.__v&&(l.props=M,l.state=l.__s,l.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(V){V&&(V.__=a)}),$a.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&o.push(l),d=ze(t);break e}l.componentWillUpdate&&l.componentWillUpdate(M,l.__s,y),_&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(b,S,h)})}else _&&!N.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),_&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=y,l.props=M,l.__P=e,l.__g&=-5,x=te.__r,j=_?1:25;do l.__g&=-9,x&&x(a),c=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--j);_&&($a.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=Ve({},i,l.getChildContext())),_&&t.__c&&l.getSnapshotBeforeUpdate&&(h=l.getSnapshotBeforeUpdate(b,S)),R=c&&c.type===Le&&c.key==null?c.props.children:c,M.__P&&(c=d,s=(e=M.__P).namespaceURI,u=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(V){V&&Xa(V,V)}),t.__k=null),d=t.__k&&ze(t,0)),d=Rt(e,R,a,t,i,s,r,o,d,u,v),M.__P&&(a.__e=null,d=c),a.__u&=-161,T&&T.some(Ke),l.__h.length&&o.push(l),1&l.__g&&(l.__g&=-4)}catch(V){if(o.length=m,a.__v=null,u||r)if(V&&V.then){if(a.__u|=128|u,r){for(~(L=r.indexOf(d||void 0))||(L=r.length);(G=r[L-1])&&G.nodeType==8;)L--;for(;L<r.length;L++)if(G=r[L])if(r[L]=null,g){if(G==C)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(C=ka(g=G))}}if(!g){for(;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;g=d}(c=ka(g=a.__c.__z||(a.__c.__z=g)))?(a.__e=g,d=c):a.__e=d,d=d&&d.nextSibling}else r&&r.some(Ke);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(I){I&&(I.__=a)}),V&&V.then||Bt(a),(c=t.__c)&&c.__v!=a&&((a.__c=c).__v=a),te.__e(V,a,t)}}else d=a.__e=kr(t.__e,a,t,i,s,r,o,u,v,e);return(c=te.diffed)&&c(a),d}function ka(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function Bt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Bt))}function Dt(e,a,t){for(var i=0;i<t.length;)Ya(t[i++],t[i++],t[i++]);te.__c&&te.__c(a,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(r){r.call(s)})}catch(r){te.__e(r,s.__v)}})}function kr(e,a,t,i,s,r,o,d,u,v){var c,T,m,l,b,S,h,M,_=t.props||ya,{props:E,type:y}=a;if(y=="svg"?s="http://www.w3.org/2000/svg":y=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((b=r[c])&&(y?b.localName==y:b.nodeType==3)){e=b,r[c]=null;break}}if(!e){if(M=v.ownerDocument||document,!y)return M.createTextNode(E);e=M.createElementNS(s,y,E.is?E:v),d&&(te.__m&&te.__m(a,r),d=!1),r=null}if(y){if(v=y=="template"&&e.content||e,r=y=="textarea"&&E.defaultValue!=null?null:r&&Ja.call(v.childNodes),!d&&r)for(_={},c=0;c<e.attributes.length;c++)_[(b=e.attributes[c]).name]=b.value;for(c in _)b=_[c],c=="dangerouslySetInnerHTML"?m=b:c=="children"||(c in E)||c=="value"&&("defaultValue"in E)||c=="checked"&&("defaultChecked"in E)||ha(e,c,null,b,s);for(c in E)b=E[c],c=="children"?l=b:c=="dangerouslySetInnerHTML"?T=b:c=="value"?S=b:c=="checked"?h=b:d&&typeof b!="function"||_[c]===b||ha(e,c,b,_[c],s);T?(d||m&&(T.__html==m.__html||T.__html==e.innerHTML)||(e.innerHTML=T.__html),a.__k=[]):(m&&(e.textContent=""),(y=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&gr.test(y))&&(s="http://www.w3.org/1999/xhtml"),Rt(v,l,a,t,i,s,r,o,r?r[0]:t.__k&&ze(t,0),d,u),r&&r.some(Ke)),d&&y!="textarea"||(c="value",y=="progress"&&S==null?e.removeAttribute(c):S==null||S===e[c]&&(y!="progress"||S)||ha(e,c,S,_[c],s),c="checked",h!=null&&h!=e[c]&&ha(e,c,h,_[c],s))}else _===E||d&&e.data==E||(e.data=E);return e}function Ya(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(s){te.__e(s,t)}}function Xa(e,a,t){var i,s,r,o;if(te.unmount&&te.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||Ya(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(d){te.__e(d,a)}i.__P=i.__n=null}if(i=e.__k)for(o=0;o<i.length;o++)i[o]&&Xa(i[o],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(s=ka(i,r=[]))&&(i==e.__e&&r.some(Ke),Ke(s),Ke(i)),Ke(e.__e)),e.__e=e.__c=e.__=null}function vr(e,a,t){return this.constructor(e,t)}function At(e,a){var t,i,s,r;te.__&&te.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=Je(Le,{children:[e]}),s=[],r=[],Za(a,a.__k,i||ya,ya,a.namespaceURI,i?null:a.firstChild?Ja.call(a.childNodes):null,s,i?i.__e:a.firstChild,t,r),Dt(s,a.__k,r),a.__k.props.children=null}function It(e){function a(t){var i,s;return this.getChildContext||(i=new Set,(s={})[a.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(o){o.__g|=4,Wa(o)})},this.sub=function(r){i.add(r);var o=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),o&&o.call(r)}}),t.children}return a.__c="__cC"+xt++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function yr(e){return e.children}function Nt(e,a){return Je(yr,{__P:a,children:e})}te={__e:function(e,a,t,i){for(var s,r,o;a=a.__;)if((s=a.__c)&&(a=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(d){e=d}}throw va=0,e}},St=0,pr=function(e){return e!=null&&e.constructor===na},ba.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=Ve({},this.state)),typeof e=="function"&&(e=e(Ve({},t),this.props)),e&&(Ve(t,e),this.__v&&(a&&this.__k.push(a),Wa(this)))},ba.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Wa(this))},ba.prototype.render=Le,Oe=[],va=0,Ct=function(e,a){return e.__v.__b-a.__v.__b},fa=Symbol(),Pt=/(PointerCapture)$|Capture$/i,qa=0,za={},xt=0;var Vt,Te,Ot,Qa=Object.is,ia=0,zt=[],_a=[],be=te,{__r:Ut,diffed:jt,__c:Ft,unmount:Ht}=be;function wa(e){var a=Vt++;be.__h&&be.__h(Te,a,ia||e),ia=0;var t=Te.__H||(Te.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function f(e){return ia=1,$r(Jt,e)}function $r(e,a,t){var i,s=wa(2);return s.t=e,s.__c||(s.__=[t?t(a):Jt(void 0,a),function(r){var o=(s.__N||s.__)[0],d=s.t(o,r);Qa(o,d)||(s.__N=[d,s.__[1]],s.__c.setState({}))}],s.__c=Te,Te.__f||(Te.__f=!0,Te.shouldComponentUpdate=(i=Te.shouldComponentUpdate,function(r,o,d){var u=this.__H;if(!u)return!0;var v=!1,c=this.props!=r;if(u.__.some(function(m){m.__N&&(v=!0,Qa(m.__[0],m.__N[0])||(c=!0))}),i){var T=i.call(this,r,o,d);return v?T||c:T}return!v||c}))),s.__}function A(e,a){var t=wa(3);!be.__s&&qt(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,Te.__H.__h.push(t))}function F(e){return ia=5,Ta(function(){return{current:e}},[])}function Ta(e,a){var t=wa(7);return qt(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function oa(e,a){return ia=8,Ta(function(){return e},a)}function $e(e){var a=Te.context[e.__c],t=wa(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub(Te)),a.props.value):e.__}function Wt(e){for(var a,t=[],i=function(){try{ra(a)}catch(s){e?be.__e(s,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw s},t.push(a))}};a=_a.shift();)i();_a=t}function _r(){var e;do for(Wt(1);e=zt.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(ra),a.__h.some(et),a.__h=[]}catch(t){a.__h=[],be.__e(t,e.__v)}}while(_a.length)}be.__k=Wt,be.__r=function(e){Ut&&Ut(e);var a=e.__c,t=a.__H;t&&(Te==a?a.__h=[]:(t.__h.some(ra),t.__h.some(et)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),Te=a,Vt=0},be.diffed=function(e){jt&&jt(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&Kt(zt.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Te=null},be.__c=function(e,a){a.some(function(t){try{t.__h.some(ra),t.__h=t.__h.filter(function(i){return!i.__||et(i)})}catch(i){t.__h=[function(){throw i}]}}),Ft&&Ft(e,a)},be.unmount=function(e){Ht&&Ht(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,Kt(_a.push(s))}else ra(s)}catch(r){a=r}}),i.__H=void 0,a&&be.__e(a,i.__v))};var Gt=typeof requestAnimationFrame=="function";function wr(e){var a=function(){clearTimeout(t),Gt&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=Gt&&requestAnimationFrame(a)}function Kt(e){e!=1&&Ot==be.requestAnimationFrame||((Ot=be.requestAnimationFrame)||wr)(_r)}function ra(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function et(e){e.__c=e.__()}function qt(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!Qa(t,e[i])})}function Jt(e,a){return typeof a=="function"?a(e):a}var Yt=function(e,a,t,i){var s;a[0]=0;for(var r=1;r<a.length;r++){var o=a[r++],d=a[r]?(a[0]|=o?1:2,t[a[r++]]):a[++r];o===3?i[0]=d:o===4?i[1]=Object.assign(i[1]||{},d):o===5?(i[1]=i[1]||{})[a[++r]]=d:o===6?i[1][a[++r]]+=d+"":o?(s=e.apply(d,Yt(e,d,t,["",null])),i.push(s),d[0]?a[0]|=2:(a[r-2]=0,a[r]=s)):i.push(d)}return i},Zt=new Map;function q(e){var a=Zt.get(this);return a||(a=new Map,Zt.set(this,a)),(a=Yt(this,a.get(e)||(a.set(e,a=function(t){for(var i,s,r=1,o="",d="",u=[0],v=function(m){r===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,m,o):r===3&&(m||o)?(u.push(3,m,o),r=2):r===2&&o==="..."&&m?u.push(4,m,0):r===2&&o&&!m?u.push(5,0,!0,o):r>=5&&((o||!m&&r===5)&&(u.push(r,0,o,s),r=6),m&&(u.push(r,m,0,s),r=6)),o=""},c=0;c<t.length;c++){c&&(r===1&&v(),v(c));for(var T=0;T<t[c].length;T++)i=t[c][T],r===1?i==="<"?(v(),u=[u],r=3):o+=i:r===4?o==="--"&&i===">"?(r=1,o=""):o=i+o[0]:d?i===d?d="":o+=i:i==='"'||i==="'"?d=i:i===">"?(v(),r=1):r&&(i==="="?(r=5,s=o,o=""):i==="/"&&(r<5||t[c][T+1]===">")?(v(),r===3&&(u=u[0]),r=u,(u=u[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(v(),r=2):o+=i),r===3&&o==="!--"&&(r=4,u=u[0])}return v(),u}(e)),a),arguments,[])).length>1?a:a[0]}var ge=It({toast:()=>{},askConfirm:async()=>!1});var sa={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance","Tampilan aplikasi":"App appearance",Setelan:"Settings",rekaman:"for recording","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Pembaruan aplikasi":"App updates","Ada pembaruan":"Update available","Ubah kata sandi":"Change password",Keluar:"Log out","Tema gelap aktif. Ganti ke tema terang.":"Dark theme is on. Switch to light theme.","Tema terang aktif. Ganti ke tema gelap.":"Light theme is on. Switch to dark theme.","Ganti ke tema terang":"Switch to light theme","Ganti ke tema gelap":"Switch to dark theme",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","{used} dari batas {limit}":"{used} of the {limit} limit","Ruang kosong di disk: {free} dari {total}":"Free disk space: {free} of {total}","{name} (kamera sudah dihapus)":"{name} (camera deleted)","Belum ada rekaman tersimpan.":"No saved recordings yet.","Batas {limit} melebihi ruang yang tersedia. Rekaman tertua dihapus otomatis saat disk hampir penuh.":"The {limit} limit is larger than the available space. The oldest recordings are deleted automatically when the disk is nearly full.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Nama, label lokasi, dan latar aplikasi":"App name, location label, and background","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var Xt="sawang-lang";function Tr(){try{return localStorage.getItem(Xt)==="en"?"en":"id"}catch(e){return"id"}}var la=Tr();function Qt(){if(typeof document<"u")document.documentElement.lang=la}Qt();var ua=()=>la,en=()=>la==="en"?"en-GB":"id-ID";function an(e){la=e,Qt();try{localStorage.setItem(Xt,e)}catch(a){}}var tn=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),at=null;function Sr(e){if(!at)at=Object.keys(sa).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((s,r)=>{if(r%2===0)return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(s),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:sa[a]}});for(let a of at){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((s,r)=>{i[s]=t[r+1]}),tn(a.en,i)}return null}function n(e,a){let t=e;if(la==="en"&&e)t=(Object.prototype.hasOwnProperty.call(sa,e)?sa[e]:null)||(a?null:Sr(e))||e;return a?tn(t,a):t}var k=(e)=>e;var U=q.bind(J),Sa="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ce(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function Be(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function Ee(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function ln(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function da(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Ca(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{ln(t.call(a))}catch(r){}return}let s=a.tagName==="VIDEO"?a:a.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(r){}}function Pa(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{ln(a.call(e))}catch(t){}}var nn={brand:U`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:U`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:U`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:U`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:U`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:U`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:U`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:U`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:U`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,update:U`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},rn={soundOff:U`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:U`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function W({name:e}){if(nn[e])return nn[e];if(rn[e])return rn[e];return null}function xa({onToggle:e}){let a=ua()==="en";return U`<button
    type="button"
    class="lang-toggle"
    lang=${a?"id":"en"}
    aria-label=${a?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${a?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${a?"":"on"}>ID</span><span class=${a?"on":""}>EN</span>
  </button>`}function Ea(){return U`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var We=[],on=!1,Cr='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function un(e){if(!e)return[];return Array.from(e.querySelectorAll(Cr)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function Pr(){if(on)return;on=!0,document.addEventListener("keydown",(e)=>{if(!We.length)return;let a=We[We.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=un(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],s=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(r===s||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function De({onClose:e,className:a,labelledBy:t,children:i}){let s=F(e);s.current=e;let r=F(null);return A(()=>{Pr();let o=document.activeElement,d={onClose:()=>s.current&&s.current(),card:r.current};We.push(d),document.body.classList.add("modal-open");let u=r.current;if(u&&(!document.activeElement||!u.contains(document.activeElement))){let v=un(u)[0];if(v)v.focus();else u.focus()}return()=>{let v=We.indexOf(d);if(v>=0)We.splice(v,1);if(!We.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),U`<div
    class="modal-backdrop"
    onMouseDown=${(o)=>{if(o.target===o.currentTarget)e()}}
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
  </div>`}function Ma({value:e,options:a,onChange:t,invalid:i,ariaLabel:s}){let[r,o]=f(!1),d=F(null),u=F(null),v=F(null),c=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return A(()=>{if(!r)return;let m=d.current,l=(h)=>{if(m&&!m.contains(h.target))o(!1)},b=(h)=>{if(h.key==="Escape"){if(o(!1),h.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(Sa,l),document.addEventListener("keydown",b,!0);let S=u.current;if(S){let h=S.querySelector(".select-opt.active")||S.querySelector(".select-opt");if(h)h.focus()}return()=>{document.removeEventListener(Sa,l),document.removeEventListener("keydown",b,!0)}},[r]),U`<div class="select-field" ref=${d} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let l=u.current;if(!l)return;let b=Array.from(l.querySelectorAll(".select-opt"));if(!b.length)return;let S=b.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),b[(S+1)%b.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),b[(S-1+b.length)%b.length].focus();else if(m.key==="Home")m.preventDefault(),b[0].focus();else if(m.key==="End")m.preventDefault(),b[b.length-1].focus();else if(m.key==="Tab")o(!1)}}>
    <button
      ref=${v}
      type="button"
      class=${"select-btn"+(i?" invalid":"")}
      aria-haspopup="listbox"
      aria-expanded=${String(r)}
      aria-label=${s||c.label}
      onClick=${()=>o(!r)}
    >
      <span class="select-label">${c.label}</span>
      <span class="select-caret" aria-hidden="true"><${W} name="chevron" /></span>
    </button>
    ${r&&U`<ul class="select-menu" role="listbox" ref=${u}>
      ${a.map((m)=>U`<li key=${m.value}>
          <button
            type="button"
            class=${"select-opt"+(m.value===e?" active":"")}
            role="option"
            aria-selected=${String(m.value===e)}
            onClick=${()=>{if(t(m.value),o(!1),v.current)v.current.focus()}}
          >
            ${m.label}
          </button>
        </li>`)}
    </ul>`}
  </div>`}var sn=[k("Januari"),k("Februari"),k("Maret"),k("April"),k("Mei"),k("Juni"),k("Juli"),k("Agustus"),k("September"),k("Oktober"),k("November"),k("Desember")],xr=[k("Min"),k("Sen"),k("Sel"),k("Rab"),k("Kam"),k("Jum"),k("Sab")];function Ra({value:e,onChange:a,ariaLabel:t}){let[i,s]=f(!1),[r,o]=f(new Date),[d,u]=f({left:8,top:8}),v=F(null),c=F(null),T=F(null),m=(x)=>{let[j,R,g]=x.split("-");return`${g}/${R}/${j}`},l=()=>{if(i){s(!1);return}if(e){let[L,G]=e.split("-").map(Number);o(new Date(L,G-1,1))}else o(new Date);let x=T.current.getBoundingClientRect(),j=268,R=Math.min(Math.max(8,x.left),window.innerWidth-j-8),g=320,C=x.bottom+6+g>window.innerHeight-8?Math.max(8,x.top-g-6):x.bottom+6;u({left:R,top:C}),s(!0)},b=(x)=>{if(s(!1),a)a(x)};A(()=>{if(!i)return;let x=(R)=>{let g=v.current,C=c.current;if(g&&g.contains(R.target))return;if(C&&C.contains(R.target))return;s(!1)},j=(R)=>{if(R.key==="Escape")s(!1),R.stopPropagation()};return document.addEventListener(Sa,x),document.addEventListener("keydown",j,!0),()=>{document.removeEventListener(Sa,x),document.removeEventListener("keydown",j,!0)}},[i]);let S=r.getFullYear(),h=r.getMonth(),M=new Date(S,h,1).getDay(),_=new Date(S,h+1,0).getDate(),E=Ce(),y=[];for(let x=0;x<M;x++)y.push(U`<span key=${"e"+x}></span>`);for(let x=1;x<=_;x++){let j=`${S}-${String(h+1).padStart(2,"0")}-${String(x).padStart(2,"0")}`;y.push(U`<button
      key=${j}
      type="button"
      class=${"date-day"+(j===E?" today":"")+(j===e?" selected":"")}
      aria-label=${`${x} ${n(sn[h])} ${S}`}
      aria-current=${j===e?"date":null}
      onClick=${()=>b(j)}
    >
      ${String(x)}
    </button>`)}return U`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${T}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(i)}
      onClick=${l}
    >
      <span class="date-label">${e?m(e):n("Pilih tanggal")}</span>
      <${W} name="calendar" />
    </button>
    ${i&&Nt(U`<div
        ref=${c}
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
            onClick=${()=>o(new Date(S,h-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(sn[h])} ${S}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>o(new Date(S,h+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${xr.map((x)=>U`<span key=${x} class="date-dow">${n(x)}</span>`)}
          ${y}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>b(Ce())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function dn({title:e,body:a,okText:t,onClose:i}){return U`<${De} onClose=${()=>i(!1)} labelledBy="confirmTitle">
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
  <//>`}var Ba={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},Ze="#EFF1EE",tt=2097152,nt=24,rt=40;function Pe(e){let a=e||{};return{name:(a.name||Ba.name).trim()||Ba.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function Er(e){let a=Pe(e);return a.label?`${a.name} · ${a.label}`:a.name}function it(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function cn(e){let a=Pe(e),t=[`--brand-bg-color:${a.backgroundColor||Ze}`],i=it(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function La(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function mn(e){let a=Pe(e),t=Er(a);document.title=t,La("name","apple-mobile-web-app-title",a.name),La("property","og:site_name",a.name),La("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),La("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function Mr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(k("Gambar tidak bisa dibaca."))),i.src=e})}function Rr(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function pn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(k("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(k("Gambar kosong."));let s=URL.createObjectURL(e);try{let r=await Mr(s),o=r.naturalWidth||r.width,d=r.naturalHeight||r.height;if(!o||!d)throw Error(k("Gambar tidak bisa dibaca."));let u=document.createElement("canvas"),v=u.getContext("2d");if(!v){if(e.size<=tt)return e;throw Error(k("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(o,d));u.width=Math.max(1,Math.round(o*c)),u.height=Math.max(1,Math.round(d*c));let T=/^#[0-9A-Fa-f]{6}$/.test(a)?a:Ze;v.fillStyle=T,v.fillRect(0,0,u.width,u.height),v.drawImage(r,0,0,u.width,u.height);for(let m of[0.86,0.74,0.62]){let l=await Rr(u,m);if(l&&l.size>0&&l.size<=tt)return l}if(e.size<=tt)return e;throw Error(k("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(s)}}var gn=q.bind(J);function hn({mode:e,onAuth:a,branding:t,onToggleLang:i}){let s=Pe(t),[r,o]=f(""),[d,u]=f(""),[v,c]=f(!1),[T,m]=f(""),[l,b]=f(!1),S=F(null);A(()=>{if(o(""),u(""),c(!1),m(""),S.current)S.current.focus()},[e]);let h=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(k("Kata sandi minimal 6 karakter."));return}if(r!==d){m(k("Kata sandi tidak sama."));return}}else if(!r){m(k("Kata sandi belum diisi."));return}b(!0);try{let E=await a(e,r);if(E)m(E||k("Gagal masuk."))}finally{b(!1)}},M=e==="setup";return gn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${h}>
      <div class="brand" title=${s.label?`${s.name} · ${s.label}`:s.name}>
        <${W} name="brand" />
        <span class="brand-text">
          <h1>${s.name}</h1>
          ${s.label&&gn`<span class="brand-label">${s.label}</span>`}
        </span>
        <${xa} onToggle=${i} />
      </div>
      <h2 id="authTitle">${M?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${M?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${S}
            id="authPass"
            name="password"
            type=${v?"text":"password"}
            autocomplete=${M?"new-password":"current-password"}
            required
            value=${r}
            onInput=${(_)=>o(_.currentTarget.value)}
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
      <label class="auth-field" id="authConfirmWrap" hidden=${!M}>
        ${n("Ulangi kata sandi")}
        <input
          id="authConfirm"
          name="confirm"
          type="password"
          autocomplete="new-password"
          value=${d}
          onInput=${(_)=>u(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${l}>
        ${M?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(T)}</p>
    </form>
  </div>`}var ca=q.bind(J);function fn({empty:e,auth:a,theme:t,routeType:i,brandName:s,brandLabel:r,onToggleTheme:o,onToggleLang:d,onHome:u,onScan:v,onAdd:c,onRecordings:T,onRecordingSettings:m,onBranding:l,onUpdate:b,updateBadge:S,onPassword:h,onLogout:M}){let _=t==="dark",[E,y]=f(!1);A(()=>{if(document.body.classList.toggle("nav-open",E),!E)return;let N=(V)=>{if(V.key==="Escape")y(!1)};return document.addEventListener("keydown",N),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",N)}},[E]),A(()=>{if(typeof window>"u"||typeof document>"u")return;let N=!1,V=0,I=0,K=(he)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let ne=he.touches[0];if(!ne)return;if(!E&&ne.clientX>24)return;N=!0,V=ne.clientX,I=ne.clientY},ue=(he)=>{if(!N)return;N=!1;let ne=he.changedTouches[0];if(!ne)return;let ke=ne.clientX-V,Y=ne.clientY-I;if(Math.abs(Y)>50||Math.abs(ke)<Math.abs(Y)*1.5)return;if(!E&&ke>=60)y(!0);else if(E&&ke<=-60)y(!1)},Q=()=>{N=!1};return document.addEventListener("touchstart",K,{passive:!0}),document.addEventListener("touchend",ue,{passive:!0}),document.addEventListener("touchcancel",Q,{passive:!0}),()=>{document.removeEventListener("touchstart",K),document.removeEventListener("touchend",ue),document.removeEventListener("touchcancel",Q)}},[E]);let x=(N)=>()=>{y(!1),N()},j=i==="live"||i==="cam",R=i==="rec",g=i==="rec-settings",C=i==="branding",L=i==="update",G=r?`${s} · ${r}`:s;return ca`<${Le}>
    <header class="mobile-bar">
      <button
        id="menuBtn"
        type="button"
        class="logout-btn"
        aria-label=${n("Buka menu")}
        title=${n("Buka menu")}
        aria-expanded=${String(E)}
        onClick=${()=>y(!0)}
      >
        <${W} name="menu" />
      </button>
      <div class="brand" title=${G}>
        <${W} name="brand" />
        <span class="brand-text">
          <h1>${s}</h1>
          ${r&&ca`<span class="brand-label">${r}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!E} onClick=${()=>y(!1)}></div>
    <aside class=${"sidebar"+(E?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${G}>
          <${W} name="brand" />
          <span class="brand-text">
            <h1>${s}</h1>
            ${r&&ca`<span class="brand-label">${r}</span>`}
          </span>
        </div>
        <button
          id="menuClose"
          type="button"
          class="logout-btn"
          aria-label=${n("Tutup menu")}
          title=${n("Tutup menu")}
          onClick=${()=>y(!1)}
        >
          <${W} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(j?" active":"")}
          aria-current=${j?"page":"false"}
          title="Live"
          onClick=${x(u)}
        >
          <${W} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(R?" active":"")}
          aria-current=${R?"page":"false"}
          title=${n("Rekaman")}
          onClick=${x(T)}
        >
          <${W} name="recordings" />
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
          onClick=${x(v)}
        >
          <${W} name="scan" />
          <span class="side-label">${n("Pindai")}</span>
        </button>
        <button
          id="addBtn"
          type="button"
          class="btn side-link"
          aria-label=${n("Tambah kamera")}
          title=${n("Tambah kamera")}
          onClick=${x(c)}
        >
          <${W} name="add" />
          <span class="side-label">${n("Tambah")}</span>
        </button>
      </nav>
      <nav class="side-nav side-nav-tertiary" aria-label=${n("Aplikasi")}>
        <button
          id="brandBtn"
          type="button"
          class=${"btn side-link"+(C?" active":"")}
          aria-current=${C?"page":"false"}
          aria-label=${n("Tampilan aplikasi")}
          title=${n("Tampilan aplikasi")}
          onClick=${x(l)}
        >
          <${W} name="appearance" />
          <span class="side-label">${n("Tampilan")}</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(g?" active":"")}
          aria-current=${g?"page":"false"}
          aria-label=${n("Setelan rekaman")}
          title=${n("Setelan rekaman")}
          onClick=${x(m)}
        >
          <${W} name="settings" />
          <span class="side-label">${n("Setelan")}<span class="side-label-extra">${" "+n("rekaman")}</span></span>
        </button>
        ${b&&ca`<button
          id="updateBtn"
          type="button"
          class=${"btn side-link"+(L?" active":"")}
          aria-current=${L?"page":"false"}
          aria-label=${n("Pembaruan aplikasi")}
          title=${n("Pembaruan aplikasi")}
          onClick=${x(b)}
        >
          <${W} name="update" />
          <span class="side-label">${n("Pembaruan")}</span>
          ${S&&ca`<span class="upd-dot" aria-label=${n("Ada pembaruan")}></span>`}
        </button>`}
      </nav>
      <div class="side-foot">
        <button
          id="passBtn"
          type="button"
          class="logout-btn"
          aria-label=${n("Ubah kata sandi")}
          title=${n("Ubah kata sandi")}
          hidden=${!a.canChangePassword}
          onClick=${x(h)}
        >
          <${W} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label=${n("Keluar")}
          title=${n("Keluar")}
          hidden=${!a.protected}
          onClick=${x(M)}
        >
          <${W} name="logout" />
        </button>
        <${xa} onToggle=${d} />
        <button
          id="themeBtn"
          type="button"
          class="theme-toggle"
          role="switch"
          aria-checked=${String(_)}
          aria-label=${_?n("Tema gelap aktif. Ganti ke tema terang."):n("Tema terang aktif. Ganti ke tema gelap.")}
          title=${_?n("Ganti ke tema terang"):n("Ganti ke tema gelap")}
          onClick=${o}
        >
          <${W} name="sun" />
          <${W} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Lr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Br=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",ma=new URLSearchParams(location.search).get("mode")||(Lr||!Br?"hls":"mse");function bn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Dr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return k("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return k("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function kn(e,a,t){let i=!1,s=!1,r=null,o=null,d=()=>{},u=setTimeout(()=>{if(!s)m(k("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},ma==="hls"?15000:12000),v=(l,b,S)=>{if(t)t(l,b,S)};v("",k("Menghubungkan"),k("Menghubungkan…"));let c=()=>{if(s||i)return;s=!0,clearTimeout(u),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let T=()=>{if(i)return;i=!0,clearTimeout(u);try{if(o)o.close()}catch(l){}try{if(r)r.close()}catch(l){}d()},m=(l)=>{if(i)return;i=!0,clearTimeout(u),v("error",k("Gagal"),Dr(l||k("Gagal memuat video.")));try{if(o)o.close()}catch(b){}try{if(r)r.close()}catch(b){}d()};if(ma==="mse"){let l=a();o=new WebSocket(bn(l)),o.binaryType="arraybuffer";let b="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,S=new b;e.src=URL.createObjectURL(S);let h=null,M=!1,_=0,E=[],y=()=>{if(!h||h.updating||!E.length||i)return;let R=E.shift();_-=R.byteLength;try{h.appendBuffer(R)}catch(g){if(g.name==="QuotaExceededError")if(E.unshift(R),_+=R.byteLength,e.buffered.length)try{h.remove(0,Math.max(0,e.currentTime-10))}catch(L){}else m(k("Video tersendat."));else m(g.message||k("Gagal memutar video."))}},x=()=>{if(!h||h.updating||i)return;let R=e.buffered;if(!R.length)return;let g=e.currentTime-15;if(g>R.start(0)+5)try{h.remove(R.start(0),g)}catch(C){}},j=()=>{if(M||o.readyState!==1||S.readyState!=="open")return;M=!0;let R=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((g)=>b.isTypeSupported(`video/mp4; codecs="${g}"`));o.send(JSON.stringify({type:"mse",value:R.join(",")}))};d=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},S.addEventListener("sourceopen",j,{once:!0}),o.onopen=j,o.onmessage=(R)=>{if(i)return;if(typeof R.data==="string"){let g;try{g=JSON.parse(R.data)}catch(C){return}if(g.type==="error")m(g.value||k("Gagal memuat video."));else if(g.type==="mse")try{h=S.addSourceBuffer(g.value),h.mode="segments",h.addEventListener("updateend",()=>{if(i)return;let C=e.buffered;if(C.length){let L=C.end(C.length-1);if(Math.abs(e.currentTime-L)>1.5)e.currentTime=Math.max(0,L-0.2)}x(),y()}),e.play().catch(()=>{}),y()}catch(C){m(C.message||k("Browser tidak mendukung pemutaran video ini."))}}else{let g=new Uint8Array(R.data);if(E.push(g),_+=g.byteLength,E.length>240||_>8388608)E.splice(0,Math.floor(E.length/2)),_=E.reduce((C,L)=>C+L.byteLength,0);y()}}}else if(ma==="hls")e.onerror=()=>m(k("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),d=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=a();o=new WebSocket(bn(l)),o.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let b=typeof r.addTransceiver==="function";if(b){let S=new MediaStream,h=r.addTransceiver("video",{direction:"recvonly"});S.addTrack(h.receiver.track);let M=r.addTransceiver("audio",{direction:"recvonly"});S.addTrack(M.receiver.track),e.srcObject=S}else r.onaddstream=(S)=>{e.srcObject=S.stream};o.onopen=async()=>{try{r.onicecandidate=(h)=>{if(h.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:h.candidate.candidate}))};let S=b?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(S),o.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(S){m(k("Gagal menghubungkan."))}},o.onmessage=async(S)=>{try{let h=JSON.parse(S.data);if(h.type==="webrtc/candidate")await r.addIceCandidate({candidate:h.value,sdpMid:"0"});else if(h.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:h.value});else if(h.type==="error")m(h.value||k("Gagal memuat video."))}catch(h){}}}if(o)o.onclose=()=>m(k("Koneksi terputus.")),o.onerror=()=>m(k("Gagal menghubungkan."));return T}var Ar=q.bind(J);function Da({videoRef:e,streamKey:a,getName:t,paused:i,onState:s,retry:r,style:o,ariaLabel:d,muted:u}){let v=F(t);v.current=t;let c=F(s);c.current=s;let T=F(u!==!1);return T.current=u!==!1,A(()=>{let m=e.current;if(m)m.muted=u!==!1},[u]),A(()=>{let m=e.current;if(!m||i)return;m.muted=T.current;let l=kn(m,()=>v.current(),(b,S,h)=>{if(c.current)c.current(b,S,h)});return()=>{l()}},[a,i,r]),Ar`<video ref=${e} autoplay playsinline style=${o} aria-label=${d}></video>`}var ot=null;function st(e){ot=e}async function lt(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function vn(e,a){let t=await lt(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(ot)ot()}return t}async function re(e,a){let t=await vn(e,a),i={};try{i=await t.json()}catch(s){}if(!t.ok){let s=t.status===502||t.status===503||t.status===504?k("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||s);throw r.status=t.status,r}return i}var ut=()=>lt("/api/auth/status").then((e)=>e.json()),yn=(e)=>re("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),$n=(e)=>re("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),_n=()=>lt("/api/auth/logout",{method:"POST"}).catch(()=>{}),wn=(e,a,t=!1)=>re("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),Tn=()=>re("/api/streams"),Sn=()=>re("/api/meta"),Cn=()=>re("/api/scan"),Pn=(e)=>re("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),dt=(e)=>vn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),xn=(e)=>re("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),En=(e,a,t,i)=>re("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),Mn=(e)=>re("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var Rn=()=>re("/api/branding",{cache:"no-store"}),Ln=(e)=>re("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Bn=()=>re("/api/branding",{method:"DELETE"}),Dn=()=>re("/api/branding/background",{method:"DELETE"}),An=(e,a="image/jpeg")=>re("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),ct=()=>re("/api/recordings/settings"),mt=(e)=>re("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),In=()=>re("/api/recordings/status"),Nn=()=>re("/api/recordings/usage");function Ye(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Aa=(e,a)=>{let t=new URLSearchParams({camera:e||"",date:a||""});return re("/api/recordings?"+t.toString())},Ia=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),On=(e,a,t,i=4)=>re("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),pa=()=>re("/api/update/status"),Un=()=>re("/api/update/check",{method:"POST"}),jn=()=>re("/api/update/apply",{method:"POST"}),Fn=(e)=>re("/api/fs/dirs?path="+encodeURIComponent(e||"")),Hn=(e,a)=>re("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function Na(e,a,t){let i=await ct(),s=new Set(e.concat([a])),r=new Set(i.cameras===null?s:i.cameras);if(t)r.add(a);else r.delete(a);let o=Array.from(s).every((d)=>r.has(d))?null:Array.from(r);return mt(Object.assign({},i,{cameras:o}))}var Oa=q.bind(J),Ae="PointerEvent"in window;function Ua({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:s,onOpen:r,onEdit:o,onDelete:d}){let{toast:u,askConfirm:v}=$e(ge),c=F(null),T=F(null),m=F(null),l=F(e.name);l.current=e.name;let[b,S]=f({state:"",label:k("Menghubungkan"),msg:""}),[h,M]=f(0),[_,E]=f(!1),[y,x]=f({s:1,x:0,y:0}),[j,R]=f(!1),[g,C]=f(!1),[L,G]=f(null),[N,V]=f(!1),I=F(null),K=F(null),ue=F(0),Q=F(0),he=(p,P,H)=>{let B=T.current;if(!B)return{s:p,x:P,y:H};let X=(p-1)*B.clientWidth/2,ie=(p-1)*B.clientHeight/2;return{s:p,x:Math.max(-X,Math.min(X,P)),y:Math.max(-ie,Math.min(ie,H))}},ne=(p)=>{let P=Math.max(1,Math.min(5,Math.round(p*100)/100));if(P===1)x({s:1,x:0,y:0});else x(he(P,y.x,y.y))},ke=(p,P,H,B)=>{if(y.s===1||p&&p.closest&&p.closest(".overlay, button"))return!1;return I.current={id:P,x:H,y:B,vx:y.x,vy:y.y,s:y.s},R(!0),!0},Y=(p,P,H)=>{let B=I.current;if(!B||p!==B.id)return;let X=B.vx+(P-B.x),ie=B.vy+(H-B.y);x(he(B.s,X,ie))},_e=(p)=>{let P=I.current;if(!P||p!==P.id)return;I.current=null,R(!1)},ee=(p)=>{if(!ke(p.target,p.pointerId,p.clientX,p.clientY))return;p.currentTarget.setPointerCapture(p.pointerId)},oe=(p)=>Y(p.pointerId,p.clientX,p.clientY),ae=(p)=>_e(p.pointerId),z=(p)=>{let P=p.touches[0];if(P&&ke(p.target,P.identifier,P.clientX,P.clientY))p.preventDefault()},Z=(p)=>{let P=I.current;if(!P)return;for(let H=0;H<p.touches.length;H++){let B=p.touches[H];if(B.identifier===P.id){p.preventDefault(),Y(B.identifier,B.clientX,B.clientY);return}}},se=(p)=>{for(let P=0;P<p.changedTouches.length;P++)_e(p.changedTouches[P].identifier)},ce=(p)=>{if(p.button!==0)return;if(!ke(p.target,-1,p.clientX,p.clientY))return;p.preventDefault();let P=(B)=>Y(-1,B.clientX,B.clientY),H=()=>{window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",H),_e(-1)};window.addEventListener("mousemove",P),window.addEventListener("mouseup",H)},ve=async(p,P)=>{try{let H=await On(l.current,p,P,4);if(H&&H.ok===!1)u(n("Gagal menggerakkan kamera: {reason}",{reason:n(H.error||k("tidak ada keterangan"))}))}catch(H){let B=H&&H.status?H.message||k("tidak ada keterangan"):k("server tidak bisa dihubungi");u(n("Gagal menggerakkan kamera: {reason}",{reason:n(B)}))}},me=()=>{let p=K.current;if(!p)return;let P=Math.max(0,500-(performance.now()-ue.current));if(K.current=null,G(null),window.clearTimeout(Q.current),P>0)Q.current=window.setTimeout(()=>ve(p,"stop"),P);else ve(p,"stop")},xe=(p)=>{if(window.clearTimeout(Q.current),K.current===p)return;if(K.current){let P=K.current;K.current=null,G(null),ve(P,"stop")}K.current=p,ue.current=performance.now(),G(p),ve(p,"start")};A(()=>{let p=()=>me();window.addEventListener("blur",p);let P=()=>V(da()===c.current);return document.addEventListener("fullscreenchange",P),document.addEventListener("webkitfullscreenchange",P),()=>{if(window.removeEventListener("blur",p),document.removeEventListener("fullscreenchange",P),document.removeEventListener("webkitfullscreenchange",P),window.clearTimeout(Q.current),K.current){let H=K.current;K.current=null,ve(H,"stop")}}},[]);let Ue=()=>{if(g)me();C(!g)},je=()=>{let p=m.current;if(!p||!p.videoWidth)return;let P=document.createElement("canvas");P.width=p.videoWidth,P.height=p.videoHeight;let H=P.getContext("2d");if(!H)return;H.drawImage(p,0,0),P.toBlob((B)=>{if(!B)return;let X=document.createElement("a"),ie=URL.createObjectURL(B),fe="download"in HTMLAnchorElement.prototype;if(X.href=ie,X.download=`${l.current}-${Date.now()}.jpg`,!fe)X.target="_blank";X.click(),setTimeout(()=>URL.revokeObjectURL(ie),fe?1000:1e4)},"image/jpeg",0.9)},Ne=()=>{let p=c.current;if(!p)return;if(da()===p)Pa();else Ca(p)},Fe=async()=>{let p=l.current;if(await v({title:n("Hapus kamera {name}?",{name:p}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await d(p)},ye=(p,P,H)=>Oa`<button
    type="button"
    key=${p}
    data-dir=${p}
    class=${L===p?"active":""}
    aria-label=${P}
    onPointerDown=${(B)=>{B.preventDefault(),B.currentTarget.setPointerCapture(B.pointerId),xe(p)}}
    onPointerUp=${me}
    onPointerCancel=${me}
    onLostPointerCapture=${me}
    onTouchStart=${Ae?null:(B)=>{B.preventDefault(),xe(p)}}
    onTouchEnd=${Ae?null:me}
    onTouchCancel=${Ae?null:me}
    onMouseDown=${Ae?null:(B)=>{if(B.button!==0)return;if(B.preventDefault(),K.current===p)return;xe(p);let X=()=>{window.removeEventListener("mouseup",X),me()};window.addEventListener("mouseup",X)}}
    onKeyDown=${(B)=>{if((B.key==="Enter"||B.key===" ")&&!B.repeat)B.preventDefault(),xe(p)}}
    onKeyUp=${(B)=>{if(B.key==="Enter"||B.key===" ")me()}}
    onBlur=${me}
  >
    <${W} name=${H} />
  </button>`,O="cam"+(ma==="mse"?" mse":"")+(y.s>1?" zoomed":"")+(j?" dragging":"");return Oa`<article class=${O} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${T}
      onPointerDown=${ee}
      onPointerMove=${oe}
      onPointerUp=${ae}
      onPointerCancel=${ae}
      onTouchStart=${Ae?null:z}
      onTouchMove=${Ae?null:Z}
      onTouchEnd=${Ae?null:se}
      onTouchCancel=${Ae?null:se}
      onMouseDown=${Ae?null:ce}
    >
      <${Da}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>l.current}
        paused=${s}
        retry=${h}
        style=${`transform:translate(${y.x}px, ${y.y}px) scale(${y.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(p,P,H)=>S({state:p,label:P,msg:H||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>r(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+b.state}>${n(b.label)}</span>
          <span class="rec" hidden=${!i}>REC</span>
        </div>
        <div class="group">
          <button
            type="button"
            class=${"iconbtn sound"+(_?" on":"")}
            aria-label=${_?n("Matikan suara"):n("Nyalakan suara")}
            aria-pressed=${String(_)}
            title=${n("Suara")}
            onClick=${()=>E(!_)}
          >
            <${W} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${je}>
            <${W} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${N?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Ne}
          >
            <${W} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(b.msg?" show":"")}>
        <span class="msg-text">${n(b.msg)}</span>
        <button type="button" class="retry" hidden=${b.state!=="error"} onClick=${()=>M(h+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>ne(y.s-0.25)}>
          <${W} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>ne(1)}
        >
          ${y.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>ne(y.s+0.25)}>
          <${W} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${W} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${a&&Oa`<button type="button" class="btn ptz-toggle" aria-expanded=${String(g)} onClick=${Ue}>
          <${W} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>
          <${W} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${Fe}>
          <${W} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&Oa`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!g}>
        ${t&&ye("up-left",n("Kiri atas"),"upLeft")}
        ${ye("up",n("Atas"),"up")}
        ${t&&ye("up-right",n("Kanan atas"),"upRight")}
        ${ye("left",n("Kiri"),"left")}
        ${ye("right",n("Kanan"),"right")}
        ${t&&ye("down-left",n("Kiri bawah"),"downLeft")}
        ${ye("down",n("Bawah"),"down")}
        ${t&&ye("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var pt=q.bind(J),Gn=[{value:"",label:k("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function Kn(e){if(!e)return k("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return k("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Vn({mode:e,editName:a,editMeta:t,prefill:i,streams:s,onClose:r,onSaved:o,onRenamed:d}){let{toast:u}=$e(ge),v=e==="edit"?a||"":"",[c,T]=f({name:v,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,l]=f(e==="edit"&&t?t.vendor:""),[b,S]=f({}),[h,M]=f(!1),[_,E]=f(null),[y,x]=f(0),[j,R]=f(!1),[g,C]=f(""),[L,G]=f("preview-state"),[N,V]=f({state:"",label:"",msg:""}),[I,K]=f(!1),[ue,Q]=f(!1),[he,ne]=f({text:"",ok:!0}),ke=F(e==="add"&&i&&i.xaddr?i.xaddr:""),Y=F(null);Y.current=_;let _e=F(null),ee=F(null),oe=F({});oe.current.name=_e.current;let ae=(O,p)=>(P)=>{if(oe.current[O]=P,p)p.current=P};A(()=>{if(_e.current){if(_e.current.focus(),v)_e.current.select()}return()=>{if(Y.current&&Y.current.name)dt(Y.current.name)}},[]);let z=(O)=>{S((p)=>{if(!(O in p))return p;let P=Object.assign({},p);return delete P[O],P})},Z=(O)=>{if(O&&Y.current&&Y.current.name)dt(Y.current.name);E(null),R(!1),C(""),G("preview-state"),V({state:"",label:"",msg:""})},se=(O,p)=>{if(T((P)=>{let H=Object.assign({},P);return H[O]=p,H}),z(O),Y.current)Z(!0)},ce=(O)=>{if(l(O),z("vendor"),O!=="ezviz")T((p)=>Object.assign({},p,{serial:""}));if(Y.current)Z(!0)},ve=(O)=>{let p={},P=c.name.trim();if(O){let Re=Kn(P);if(Re)p.name=Re}let H=c.ip.trim(),B=c.url.trim(),X=c.serial.trim();if(X&&!/^[A-Za-z0-9_-]{4,64}$/.test(X))p.serial=k("Nomor seri tidak valid.");if(X&&!m)p.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",fe="";if(B.indexOf("rtsp://")===0||B.indexOf("rtsps://")===0)ie=B;else if(B.indexOf("/")===0)fe=B;else if(B)p.url=k("Alamat video harus diawali rtsp:// atau /.");if(!H&&!ie&&!ke.current&&!p.url)p.ip=k("Isi IP kamera atau alamat video kamera.");if(Object.keys(p).length)return{errors:p};return{errors:p,body:{name:P,ip:H,user:c.user,pass:c.pass,url:ie,path:fe,xaddr:ke.current,vendor:m,serial:X}}},me=(O)=>{S(O);let p=Object.keys(O)[0];if(p){let P=oe.current[p];if(P&&P.focus)P.focus()}},xe=async()=>{ne({text:"",ok:!0}),S({});let O=ve(!1);if(Object.keys(O.errors).length){me(O.errors);return}let p=c.name.trim()||"preview",P=Object.assign({},O.body,{name:p});Z(!0),K(!0),R(!0),C("Menguji koneksi…"),G("preview-state");try{let H=await Pn(P),B={name:H.preview,brand:H.brand||"",model:H.model||""};Y.current=B,E(B),x((ie)=>ie+1);let X=[B.brand,B.model].filter(Boolean).join(" ");C(X?n("Terhubung: {camera}",{camera:X}):n("Terhubung. Menunggu video…"))}catch(H){G("preview-state error"),C(H.message||k("Gagal menghubungkan."))}finally{K(!1)}},Ue=(O,p,P)=>{if(V({state:O,label:p,msg:P||""}),O==="live"){let H=Y.current,B=H?[H.brand,H.model].filter(Boolean).join(" "):"";G("preview-state ok"),C(B?n("Terhubung: {camera}",{camera:B}):n("Langsung"))}else if(O==="error")G("preview-state error"),C(P||k("Gagal menghubungkan."))},je=async(O)=>{O.preventDefault(),ne({text:"",ok:!0});let p=c.name.trim();if(v){let X=Kn(p);if(X){me({name:X});return}let ie=c.serial.trim(),fe={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))fe.serial=k("Nomor seri tidak valid.");if(ie&&!m)fe.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(fe).length){me(fe);return}let Re=m!==(t?.vendor||"")||ie!==(t?.serial||"");if(p===v&&!Re){r();return}Q(!0);try{await En(v,p,m,ie);let He=v;r(),u(p===v?n("Kamera {name} diperbarui",{name:p}):n("Kamera {old} diubah menjadi {name}",{old:He,name:p})),d(He,p)}catch(He){ne({text:He.message||k("Gagal menyimpan."),ok:!1})}finally{Q(!1)}return}S({});let P=ve(!0);if(Object.keys(P.errors).length){me(P.errors);return}Q(!0);let H=Y.current?Object.assign({},P.body,{preview:Y.current.name}):P.body,B=c.record;try{let X=await xn(H),ie=[X.brand,X.model].filter(Boolean).join(" "),fe="";try{await Na(Object.keys(s),p,B)}catch(Re){fe=Re.message||k("tidak ada keterangan")}if(Z(!0),r(),o(p),u(ie?n("Kamera {name} ditambahkan ({camera})",{name:p,camera:ie}):n("Kamera {name} ditambahkan",{name:p})),fe)u(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(fe)}))}catch(X){if(L.indexOf("error")>=0)C(""),G("preview-state"),R(!1),E(null);ne({text:X.message||k("Gagal menyimpan."),ok:!1})}finally{Q(!1)}},Ne=m==="ezviz",Fe=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Gn.find((O)=>O.value===m)||{label:m}).label}):"",ye=(O)=>pt`<span class="field-error" data-error-for=${O} hidden=${!b[O]}>${n(b[O]||"")}</span>`;return pt`<${De} onClose=${()=>{Z(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${v?"editing":""} novalidate onSubmit=${je}>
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
            ref=${ae("name",_e)}
            name="name"
            required
            pattern="[a-z0-9_\-]{1,32}"
            placeholder=${n("contoh: teras")}
            autocomplete="off"
            class=${b.name?"invalid":null}
            value=${c.name}
            onInput=${(O)=>se("name",O.currentTarget.value)}
          />
          ${ye("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${Ma}
            value=${m}
            options=${Gn.map((O)=>({value:O.value,label:n(O.label)}))}
            invalid=${!!b.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${ce}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${ye("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ne}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${ae("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${b.serial?"invalid":null}
            value=${c.serial}
            onInput=${(O)=>se("serial",O.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${ye("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ae("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${b.ip?"invalid":null}
            value=${c.ip}
            onInput=${(O)=>se("ip",O.currentTarget.value)}
          />
          ${ye("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${ae("user")}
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
              ref=${ae("pass")}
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
              onClick=${()=>{M(!h),window.setTimeout(()=>{if(oe.current.pass)oe.current.pass.focus()},0)}}
            >
              <${Ea} />
            </button>
          </span>
        </label>
        <label class="wide">
          ${n("Alamat video kamera (opsional)")}
          <input
            ref=${ae("url")}
            name="url"
            placeholder=${n("rtsp://... atau /live/ch0")}
            autocomplete="off"
            class=${b.url?"invalid":null}
            value=${c.url}
            onInput=${(O)=>se("url",O.currentTarget.value)}
          />
          ${ye("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(O)=>T((p)=>Object.assign({},p,{record:O.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!j}>
        <div id="previewMount">
          ${_&&pt`<div class="preview-cam">
            <${Da}
              videoRef=${ee}
              streamKey=${y}
              getName=${()=>Y.current?Y.current.name:""}
              retry=${y}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${Ue}
            />
            <span class=${"state "+N.state} hidden=${!N.label}>${n(N.label)}</span>
            <div class=${"msg"+(N.msg?" show":"")}>
              <span class="msg-text">${n(N.msg)}</span>
              <button type="button" class="retry" hidden=${N.state!=="error"} onClick=${xe}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${L} role="status" aria-live="polite">${n(g)}</p>
      </div>
      <p id="addResult" class=${"result "+(he.ok?"ok":"error")} role="status" hidden=${!he.text}>
        ${n(he.text)}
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
        <button id="addTest" type="button" class="btn" disabled=${I} onClick=${xe}>
          ${I?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${ue}>
          ${ue?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Xe=q.bind(J);function ja({segments:e,loading:a,error:t,activeId:i,showCamera:s,onPick:r}){if(a)return Xe`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return Xe`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return Xe`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;return Xe`<ul class="rec-list">
    ${e.map((o)=>Xe`<li key=${o.id} class=${i===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(i===o.id?" active":"")}
          onClick=${()=>r(o)}
        >
           ${s&&Xe`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Be(o.startedAt)}–${Be(o.endedAt)}</span>
             <span class="rec-size">${Ee(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>${n("Unduh")}</a>
      </li>`)}
  </ul>`}var gt=q.bind(J),Fa="PointerEvent"in window;function zn(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Ha({src:e,label:a,variant:t,onBackLive:i,onClose:s,toast:r}){let o=F(null),d=F(null),u=F(null),v=F(!1),[c,T]=f(!1),[m,l]=f(!1),[b,S]=f({text:"0:00 / 0:00",seek:0}),h=F(r);h.current=r,A(()=>{let g=d.current;if(!g||!e)return;g.muted=!1,l(!1),g.src=e,v.current=!1,S({text:"0:00 / 0:00",seek:0}),g.play().catch(()=>{});let C=()=>T(!g.paused),L=()=>l(g.muted),G=()=>{let V=`${zn(g.currentTime)} / ${zn(g.duration)}`;if(!v.current&&Number.isFinite(g.duration)&&g.duration>0){let I=Math.round(g.currentTime/g.duration*1000);S({text:V,seek:I})}else S((I)=>({text:V,seek:I.seek}))},N=()=>{let V=g.error&&g.error.code;if(V&&h.current)h.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:V}))};return g.addEventListener("play",C),g.addEventListener("pause",C),g.addEventListener("timeupdate",G),g.addEventListener("loadedmetadata",G),g.addEventListener("durationchange",G),g.addEventListener("volumechange",L),g.addEventListener("error",N),C(),L(),G(),()=>{g.removeEventListener("play",C),g.removeEventListener("pause",C),g.removeEventListener("timeupdate",G),g.removeEventListener("loadedmetadata",G),g.removeEventListener("durationchange",G),g.removeEventListener("volumechange",L),g.removeEventListener("error",N),g.pause(),g.removeAttribute("src"),g.load()}},[e]);let M=()=>{let g=d.current;if(!g)return;if(g.paused)g.play().catch(()=>{});else g.pause()},_=()=>{let g=d.current;if(!g)return;g.muted=!g.muted,l(g.muted)},E=()=>{if(da()){Pa();return}let g=o.current&&o.current.closest(".cam-playback")||o.current;if(g)Ca(g)},y=()=>{v.current=!0},x=(g)=>{let C=d.current,L=Number(g.currentTarget.value);if(S((G)=>({text:G.text,seek:L})),C&&Number.isFinite(C.duration)&&C.duration>0)C.currentTime=L/1000*C.duration},j=()=>{v.current=!1},R=gt`<input
    ref=${u}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(b.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${y}
    onInput=${x}
    onPointerUp=${j}
    onPointerCancel=${j}
    onTouchStart=${Fa?null:y}
    onTouchEnd=${Fa?null:j}
    onTouchCancel=${Fa?null:j}
    onMouseDown=${Fa?null:()=>{y();let g=()=>{window.removeEventListener("mouseup",g),j()};window.addEventListener("mouseup",g)}}
    onBlur=${j}
  />`;if(t==="cam")return gt`<div class="cam-playback player" ref=${o}>
      <div class="pb-stage">
        <video ref=${d} playsinline aria-label=${a||n("Rekaman")}></video>
        <div class="overlay">
          <div class="ident"><span class="name">${a||""}</span></div>
          <div class="group">
            <button
              type="button"
              class="iconbtn pmute"
              aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
              onClick=${_}
            >
              <${W} name=${m?"mute":"vol"} />
            </button>
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${E}>
              <${W} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${M}>
          <${W} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${b.text}</span>
        ${R}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return gt`<div class="player" ref=${o}>
    <video ref=${d} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${M}>
        <${W} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${b.text}</span>
      ${R}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${_}
      >
        <${W} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${E}>
        <${W} name="full" />
      </button>
    </div>
  </div>`}var ht=q.bind(J);function Wn({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:s,initialDate:r="",recStatus:o,refreshStatus:d,recVersion:u,onBack:v,onEdit:c,onDelete:T}){let{toast:m}=$e(ge),[l,b]=f(r||Ce()),[S,h]=f([]),[M,_]=f(!0),[E,y]=f(""),[x,j]=f(null),[R,g]=f(null),C=F(null);A(()=>{b(r||Ce())},[r]),A(()=>{let ee=`#/cam/${e.name}?date=${encodeURIComponent(l||Ce())}`;if(location.hash!==ee)history.replaceState(null,"",ee)},[e.name,l]);let L=o&&o.cameras?o.cameras[e.name]:void 0,G=!!L&&L.state==="recording",N=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[V,I]=f(N);A(()=>{I(N)},[N,e.name]);let K=!!(o&&o.cameras),ue=!1,Q="",he="rec-note";if(K)if(L&&L.state==="recording")ue=!1;else if(L&&L.state==="connecting")ue=!0,Q=n("Menghubungkan perekam…");else if(L&&L.state==="error")ue=!0,Q=n("Rekaman gagal: {reason}",{reason:n(L.error||k("tidak ada keterangan"))}),he="rec-note error";else ue=!0,Q=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");A(()=>{let ee=!0,oe=async(z=!1)=>{if(!z)_(!0),y("");try{let Z=await Aa(e.name,l||Ce());if(!ee)return;h(Z.segments||[])}catch(Z){if(!ee||z)return;h([]),y(Z.message||k("tidak ada keterangan"))}finally{if(ee&&!z)_(!1)}};oe();let ae=Ye(()=>{oe(!0)});return()=>{ee=!1,ae()}},[e.name,l,u]),A(()=>{if(L&&L.state==="connecting"){let ee=setTimeout(()=>d(),1000);return()=>clearTimeout(ee)}},[o,e.name]),A(()=>{if(R&&C.current){let ee=C.current.getBoundingClientRect(),oe=window.innerHeight||document.documentElement.clientHeight,ae=0;if(ee.top<0)ae=ee.top;else if(ee.bottom>oe)ae=Math.min(ee.bottom-oe,ee.top);if(ae)window.scrollBy(0,ae)}},[R]);let ne=(ee)=>{g(null),j(null),b(ee)},ke=(ee)=>{j(ee.id),g(ee)},Y=()=>{g(null),j(null),d()},_e=async(ee)=>{let oe=ee.currentTarget.checked;I(oe);try{await Na(s,e.name,oe),m(n(oe?k("Rekaman {name} diaktifkan"):k("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(ae){I(!oe),m(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(ae.message||k("tidak ada keterangan"))}))}};return ht`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${v}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!G}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!R}>
          ${!R&&ht`<${Ua}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${G}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${T}
          />`}
        </div>
        ${R&&ht`<div ref=${C}>
          <${Ha}
            key=${R.id}
            src=${Ia(R.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Be(R.startedAt),to:Be(R.endedAt)})}
            onBackLive=${Y}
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
                checked=${V}
                onChange=${_e}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${Ra} value=${l} ariaLabel=${n("Pilih tanggal")} onChange=${ne} />
          </div>
        </div>
        <p id="camRecNote" class=${he} hidden=${!ue}>${Q}</p>
        <${ja}
          segments=${S}
          loading=${M}
          error=${E}
          activeId=${x}
          showCamera=${!1}
          onPick=${ke}
        />
      </div>
    </div>
  </section>`}var ft=q.bind(J);function qn({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",recVersion:s,onBack:r,onOpenSettings:o}){let{toast:d}=$e(ge),[u,v]=f(t),[c,T]=f(i||Ce()),[m,l]=f([]),[b,S]=f(!0),[h,M]=f(""),[_,E]=f(null),[y,x]=f(null),j=[{value:"",label:n("Semua kamera")}].concat(e.map((C)=>({value:C,label:C}))),R=e.join("|");A(()=>{v(t)},[t]),A(()=>{T(i||Ce())},[i]),A(()=>{if(!a||!u)return;if(e.indexOf(u)<0)v("")},[a,R,u]),A(()=>{let C=new URLSearchParams;if(u)C.set("camera",u);C.set("date",c||Ce());let L=`#/rekaman?${C.toString()}`;if(location.hash!==L)history.replaceState(null,"",L)},[u,c]),A(()=>{x(null),E(null);let C=!0,L=async(N=!1)=>{if(!N)S(!0),M("");try{let V=await Aa(u,c||Ce());if(!C)return;l(V.segments||[])}catch(V){if(!C||N)return;l([]),M(V.message||k("tidak ada keterangan"))}finally{if(C&&!N)S(!1)}};L();let G=Ye(()=>{L(!0)});return()=>{C=!1,G()}},[u,c,s]);let g=(C)=>{E(C.id),x(C)};return ft`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${r}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${o}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${Ma} value=${u} options=${j} ariaLabel=${n("Kamera")} onChange=${v} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Ra} value=${c} ariaLabel=${n("Pilih tanggal")} onChange=${T} />
          </div>
        </div>
        <${ja}
          segments=${m}
          loading=${b}
          error=${h}
          activeId=${_}
          showCamera=${!u}
          onPick=${g}
        />
      </div>
      <div class=${"rec-right"+(y?" has-player":"")}>
        ${y?ft`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:Be(y.startedAt),to:Be(y.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{x(null),E(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Ha}
                key=${y.id}
                src=${Ia(y.id,!1)}
                variant="page"
                toast=${d}
              />`:ft`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var Ga=q.bind(J),Jn={status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function Zn({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:s,statusError:r,devices:o,scanning:d}=e;return Ga`<${De} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(s)}</p>
    <ul class="device-list">
      ${o.map((u)=>{let v=[u.onvif||u.ports&&u.ports.indexOf(8899)>=0?"ONVIF":"RTSP",u.ports&&u.ports.length?`port ${u.ports.join(", ")}`:""].filter(Boolean).join(", ");return Ga`<li class="device" key=${u.ip}>
          <div class="device-info">
            <span class="device-ip">${u.ip}</span>
            <span class="device-meta">${v}</span>
          </div>
          ${u.existing?Ga`<span class="badge">${n("Sudah ditambahkan ({name})",{name:u.existing})}</span>`:Ga`<button
                type="button"
                class="btn"
                onClick=${()=>i({ip:u.ip,xaddr:u.onvif?u.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${d} onClick=${a}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${t}>${n("Tutup")}</button>
    </div>
  <//>`}var qe=q.bind(J);function Yn({initialPath:e,onClose:a,onChoose:t}){let[i,s]=f(""),[r,o]=f(null),[d,u]=f([]),[v,c]=f([]),[T,m]=f(""),[l,b]=f(""),[S,h]=f(""),[M,_]=f(!1),[E,y]=f(!0),x=async(g)=>{h(""),_(!1),y(!0);try{let C=await Fn(g||"");s(C.path),o(C.parent),m(C.path),c(C.shortcuts||[]),u(C.dirs||[]),b("")}catch(C){u([]),h(C.message||k("Gagal membuka folder.")),_(!0)}finally{y(!1)}};A(()=>{x(e||"")},[]);let j=async()=>{let g=l.trim();if(!g){h(k("Nama folder belum diisi.")),_(!0);return}try{let C=await Hn(i,g);await x(C.path)}catch(C){h(C.message||k("Gagal membuat folder.")),_(!0)}},R=(g,C,L)=>qe`<li key=${g}>
      <button type="button" onClick=${C}>
        <span>${g}</span>
        ${L&&qe`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return qe`<${De} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(g)=>{g.preventDefault(),x(T.trim())}}
    >
      <input
        value=${T}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(g)=>m(g.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((g)=>qe`<button key=${g.path} type="button" class="btn" onClick=${()=>x(g.path)}>${g.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${E?qe`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:qe`
            ${r?R("..",()=>x(r)):null}
            ${d.map((g)=>R(g.name,()=>x(g.path),!g.writable))}
            ${!r&&!d.length?qe`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${l}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(g)=>b(g.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${j}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(M?" error":"")} role="status" aria-live="polite">${n(S)}</p>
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
  <//>`}var Me=q.bind(J),Ir=536870912,Xn=(e,a)=>a>0?Math.min(100,e/a*100):0;function Qn({streams:e,version:a}){let[t,i]=f(null),[s,r]=f("");if(A(()=>{let u=!0,v=()=>Nn().then((T)=>{if(!u)return;i(T),r("")}).catch((T)=>{if(u)r(T.message||k("Gagal memuat pemakaian penyimpanan."))});v();let c=Ye(v);return()=>{u=!1,c()}},[a]),!t&&!s)return null;let o=t?`${Math.round(t.limitBytes/1e9)} GB`:"",d=!!t&&!!t.disk&&t.limitBytes-t.totalBytes>Math.max(0,t.disk.free-Ir);return Me`<div id="storageUsage" class="settings-panel usage-panel">
    <div class="usage-head">
      <span class="field-label">${n("Pemakaian penyimpanan")}</span>
      ${t&&Me`<span class="usage-total">${n("{used} dari batas {limit}",{used:Ee(t.totalBytes),limit:o})}</span>`}
    </div>
    ${s&&Me`<p class="usage-note error" role="alert">${n(s)}</p>`}
    ${t&&Me`<div class="usage-body">
      <div class="usage-bar"><span style=${`width:${Xn(t.totalBytes,t.limitBytes)}%`}></span></div>
      ${t.cameras.length?Me`<ul class="usage-cams">
            ${t.cameras.map((u)=>Me`<li key=${u.name}>
                <span class="usage-name">
                  ${e.indexOf(u.name)>=0?u.name:n("{name} (kamera sudah dihapus)",{name:u.name})}
                </span>
                <span class="usage-size">${Ee(u.bytes)}</span>
                <span class="usage-bar small"><span style=${`width:${Xn(u.bytes,t.totalBytes)}%`}></span></span>
              </li>`)}
          </ul>`:Me`<p class="usage-note">${n("Belum ada rekaman tersimpan.")}</p>`}
      ${t.disk&&Me`<p class="usage-note">
        ${n("Ruang kosong di disk: {free} dari {total}",{free:Ee(t.disk.free),total:Ee(t.disk.total)})}
      </p>`}
      ${!t.folderOk&&Me`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
      ${d&&Me`<p class="usage-note">
        ${n("Batas {limit} melebihi ruang yang tersedia. Rekaman tertua dihapus otomatis saat disk hampir penuh.",{limit:o})}
      </p>`}
    </div>`}
  </div>`}var Ka=q.bind(J);function er({streams:e,onSaved:a}){let{toast:t}=$e(ge),[i,s]=f(""),[r,o]=f("7"),[d,u]=f("30"),[v,c]=f("1"),[T,m]=f(new Set(e)),[l,b]=f(!0),[S,h]=f(!0),[M,_]=f(""),[E,y]=f(!1),[x,j]=f(!1),[R,g]=f(!1),[C,L]=f(0),G=e.join("|");A(()=>{let I=!0;return ct().then((K)=>{if(!I)return;s(K.dir||""),o(String(K.maxDays||7)),u(String(K.maxGB||30)),c(String(K.segmentMinutes||1)),b(K.cameras===null),m(new Set(K.cameras===null?e:K.cameras||[]))}).catch((K)=>{if(!I)return;_(K.message||k("Gagal memuat setelan rekaman.")),y(!0)}).finally(()=>{if(I)h(!1)}),()=>{I=!1}},[]),A(()=>{if(!l)return;m(new Set(G?G.split("|"):[]))},[G,l]);let N=(I,K)=>{b(!1),m((ue)=>{let Q=new Set(ue);if(K)Q.add(I);else Q.delete(I);return Q})},V=async()=>{_(""),y(!1);let I=e.every((K)=>T.has(K))?null:Array.from(T);j(!0);try{await mt({dir:i.trim(),maxDays:Number(r),maxGB:Number(d),segmentMinutes:Number(v),cameras:I}),t(n("Setelan rekaman disimpan")),L((K)=>K+1),a()}catch(K){_(K.message||k("Gagal menyimpan setelan rekaman.")),y(!0)}finally{j(!1)}};return Ka`<section id="recSettingsPage" class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Setelan rekaman")}</h2>
        <span class="page-sub">${n("Folder, retensi, durasi segmen, dan kamera yang direkam")}</span>
      </div>
    </div>
    <${Qn} streams=${e} version=${C} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${S||x} onClick=${()=>g(!0)}>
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
            onInput=${(I)=>o(I.currentTarget.value)}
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
            value=${d}
            onInput=${(I)=>u(I.currentTarget.value)}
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
            onInput=${(I)=>c(I.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((I)=>Ka`<label key=${I}>
              <input
                type="checkbox"
                value=${I}
                checked=${T.has(I)}
                onChange=${(K)=>N(I,K.currentTarget.checked)}
              />
              ${I}
            </label>`)}
          ${!e.length&&Ka`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(E?" error":"")} role="status" aria-live="polite">${n(M)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${S||x} onClick=${V}>
          ${x?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${R&&Ka`<${Yn}
      initialPath=${i}
      onClose=${()=>g(!1)}
      onChoose=${(I)=>s(I)}
    />`}
  </section>`}var Nr=q.bind(J);function ar({hasPassword:e,onClose:a,onSaved:t}){let{toast:i}=$e(ge),[s,r]=f(""),[o,d]=f(""),[u,v]=f(""),[c,T]=f(""),[m,l]=f(!0),[b,S]=f(!1),[h,M]=f(!1),_=async(E)=>{if(E.preventDefault(),T(""),e&&!h&&!s){T(k("Kata sandi saat ini belum diisi.")),l(!1);return}if(o.length<6){T(k("Kata sandi minimal 6 karakter.")),l(!1);return}if(o!==u){T(k("Kata sandi baru tidak sama.")),l(!1);return}S(!0);try{await wn(h?"":s,o,h),a(),i(n("Kata sandi diperbarui")),t()}catch(y){T(y.message||k("Gagal menyimpan.")),l(!1)}finally{S(!1)}};return Nr`<${De} onClose=${a} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?n("Ubah kata sandi"):n("Buat kata sandi")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${_}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||h}>
          ${n("Kata sandi saat ini")}
          <input
            name="current"
            type="password"
            autocomplete="current-password"
            value=${s}
            onInput=${(E)=>r(E.currentTarget.value)}
          />
        </label>
        <div class="wide pass-reset-row" hidden=${!e}>
          <button type="button" class="pass-reset-link" onClick=${()=>{M(!h),T("")}}>
            ${h?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!h}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
        </div>
        <label class="wide">
          ${n("Kata sandi baru")}
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${o}
            onInput=${(E)=>d(E.currentTarget.value)}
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
            onInput=${(E)=>v(E.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">${n("Dipakai saat membuka Sawang dari tunnel.")}</p>
      <p id="passMsg" class=${"result "+(m?"ok":"error")} role="status" hidden=${!c}>${n(c)}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${a}>${n("Batal")}</button>
        <button type="submit" class="btn primary" disabled=${b}>
          ${b?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>
  <//>`}var Ie=q.bind(J),Or=[{label:k("Kertas"),value:""},{label:k("Hangat"),value:"#F5F0E6"},{label:k("Sejuk"),value:"#EDF3F8"},{label:k("Mawar"),value:"#F7EEF1"},{label:k("Gelap"),value:"#1F2933"}],bt=/^#[0-9A-Fa-f]{6}$/;function tr({branding:e,contentOnly:a}){let t=Pe(e);return Ie`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${cn(t)}
    aria-hidden="true"
  ></div>`}function nr({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=$e(ge),s=Pe(e),[r,o]=f(s.name),[d,u]=f(s.label),[v,c]=f(s.backgroundColor),[T,m]=f({}),[l,b]=f(""),[S,h]=f(!1),[M,_]=f(!1),[E,y]=f(null),[x,j]=f(""),[R,g]=f(""),[C,L]=f(!1),G=F(null),N=F("");A(()=>{if(o(s.name),u(s.label),c(s.backgroundColor),m({}),b(""),h(!1),y(null),j(""),g(""),L(!1),N.current)URL.revokeObjectURL(N.current),N.current=""},[s.name,s.label,s.backgroundColor,s.hasImage,s.imageVersion]),A(()=>()=>{if(N.current)URL.revokeObjectURL(N.current)},[]);let V=s.hasImage&&!C,I=R||(V?it(s):""),K=bt.test(v.trim())?v.trim().toUpperCase():Ze,ue=`--brand-preview-color:${K};${I?`--brand-preview-image:url("${I}")`:""}`,Q=(z)=>m((Z)=>Z[z]?Object.assign({},Z,{[z]:""}):Z),he=()=>{let z={},Z=r.trim(),se=d.trim(),ce=v.trim().toUpperCase();if(!Z)z.name=k("Nama aplikasi wajib diisi.");else if(Array.from(Z).length>nt)z.name=k("Nama aplikasi maksimal 24 karakter.");if(Array.from(se).length>rt)z.label=k("Label lokasi maksimal 40 karakter.");if(ce&&!bt.test(ce))z.color=k("Warna latar harus format #RRGGBB.");return z},ne=()=>{if(N.current)URL.revokeObjectURL(N.current),N.current=""},ke=async(z)=>{let Z=z.currentTarget,se=Z.files&&Z.files[0];if(Z.value="",!se)return;Q("image");try{let ce=await pn(se,bt.test(v.trim())?v.trim():Ze);ne();let ve=URL.createObjectURL(ce);N.current=ve,y(ce),j(se.name),g(ve),L(!1)}catch(ce){m((ve)=>Object.assign({},ve,{image:ce.message||k("Gambar gagal diproses.")}))}},Y=()=>{if(ne(),y(null),j(""),g(""),s.hasImage)L(!0);Q("image")},_e=async()=>{let z=he();if(m(z),Object.keys(z).some((Z)=>z[Z]))return;_(!0),b(""),h(!1);try{if(E)await An(E,E.type||"image/jpeg");else if(C&&s.hasImage)await Dn();let Z=await Ln({name:r.trim(),label:d.trim(),backgroundColor:v.trim().toUpperCase()});ne(),y(null),j(""),g(""),L(!1),a(Z),t(n("Tampilan disimpan"))}catch(Z){b(Z.message||k("Gagal menyimpan tampilan.")),h(!0)}finally{_(!1)}},ee=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),b(""),h(!1);try{let Z=await Bn();ne(),y(null),j(""),g(""),L(!1),a(Z),t(n("Tampilan dikembalikan ke default"))}catch(Z){b(Z.message||k("Gagal mengembalikan tampilan.")),h(!0)}finally{_(!1)}},oe=r.trim()||"Sawang",ae=d.trim();return Ie`<section id="brandingPage" class="camera-page branding-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Tampilan")}</h2>
        <span class="page-sub">${n("Nama, label lokasi, dan latar aplikasi")}</span>
      </div>
      <button type="button" class="btn rec-settings" disabled=${M} onClick=${ee}>${n("Kembalikan default")}</button>
    </div>
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${nt}
            autocomplete="off"
            class=${T.name?"invalid":""}
            value=${r}
            onInput=${(z)=>{o(z.currentTarget.value),Q("name")}}
          />
          ${T.name&&Ie`<span class="field-error" role="alert">${n(T.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${rt}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${T.label?"invalid":""}
            value=${d}
            onInput=${(z)=>{u(z.currentTarget.value),Q("label")}}
          />
          ${T.label&&Ie`<span class="field-error" role="alert">${n(T.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Or.map((z)=>Ie`<button
                key=${z.value||"default"}
                type="button"
                class=${"brand-swatch"+(v.trim().toUpperCase()===z.value?" active":"")}
                style=${`background:${z.value||Ze};color:${z.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(v.trim().toUpperCase()===z.value)}
                title=${n(z.label)}
                onClick=${()=>{c(z.value),Q("color")}}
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
            class=${T.color?"invalid":""}
            value=${v}
            onInput=${(z)=>{c(z.currentTarget.value),Q("color")}}
          />
          ${T.color&&Ie`<span class="field-error" role="alert">${n(T.color)}</span>`}
          <span class="field-hint">${n("Dipakai jika gambar latar kosong.")}</span>
        </div>
        <div class="brand-field">
          <span class="brand-label-text">${n("Gambar latar")}</span>
          <input
            ref=${G}
            class="brand-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label=${n("Pilih gambar latar")}
            onChange=${ke}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${M} onClick=${()=>G.current&&G.current.click()}>
              ${I?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${I&&Ie`<button type="button" class="btn del" disabled=${M} onClick=${Y}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${x||(V?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${T.image&&Ie`<span class="field-error" role="alert">${n(T.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(S?" error":"")} role="status" aria-live="polite">${n(l)}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${M} onClick=${_e}>
            ${M?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(I?" has-image":"")} style=${ue}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${W} name="brand" />
                <span class="brand-text">
                  <strong>${oe}</strong>
                  ${ae&&Ie`<small>${ae}</small>`}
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
  </section>`}var kt=q.bind(J),Ur=[k("Unduh pembaruan"),k("Periksa berkas"),k("Pasang")],jr=60000;function rr({status:e,done:a}){let t=a?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,s=e.progress||0,r=i?Math.min(100,Math.round(s/i*100)):0,[o,d]=f(!1);A(()=>{if(d(!1),t!==2)return;let T=window.setTimeout(()=>d(!0),jr);return()=>window.clearTimeout(T)},[t]);let u=e.latest,v=[n("Mengunduh {version}",{version:u}),n("Memeriksa {version}",{version:u}),n("Memasang {version}",{version:u}),n("{version} terpasang",{version:u})][t],c=[i?n("{done} dari {total}",{done:Ee(s),total:Ee(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),o?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][t];return kt`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${v}</span>
      ${t===0&&i?kt`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Ur.map((T,m)=>{let l=m<t?"done":m===t?"active":"",b=m===0&&t===0&&i>0;return kt`<li key=${T} class=${l} aria-current=${l==="active"?"step":null}>
          <span
            class=${"upd-track"+(l==="active"&&!b?" busy":"")}
            role=${b?"progressbar":null}
            aria-valuemin=${b?0:null}
            aria-valuemax=${b?100:null}
            aria-valuenow=${b?r:null}
            aria-label=${b?n(T):null}
          ><span style=${b?`width:${r}%`:null}></span></span>
          <span class="upd-step">${l==="done"?"✓ ":""}${n(T)}</span>
        </li>`})}
    </ol>
  </div>`}var Qe=q.bind(J),Fr=(e)=>new Date(e*1000).toLocaleString(en(),{dateStyle:"long",timeStyle:"short"}),Hr=500;function ir(){let{askConfirm:e}=$e(ge),[a,t]=f(null),[i,s]=f(!1),[r,o]=f(""),[d,u]=f(""),[v,c]=f(!1);A(()=>{pa().then((b)=>{if(t(b),["downloading","verifying","restarting"].indexOf(b.state)>=0)u(b.current)}).catch(()=>{})},[]),A(()=>{if(!d)return;let b=0,S=!0,h=async()=>{try{let{version:M}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!S)return;if(M!==d){c(!0),b=window.setTimeout(()=>location.reload(),1200);return}let _=await pa();if(!S)return;if(_.state==="error"){t(_),o(_.error||k("Pembaruan gagal. Coba lagi.")),u("");return}if(_.state!=="idle")t(_)}catch(M){if(!S)return;t((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}b=window.setTimeout(h,Hr)};return h(),()=>{S=!1,window.clearTimeout(b)}},[d]);let T=async()=>{s(!0),o("");try{t(await Un())}catch(b){o(b.message||k("Tidak dapat memeriksa pembaruan."))}finally{s(!1)}},m=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;o("");try{t(await jn()),u(a.current)}catch(S){o(S.message||k("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return Qe`<section class="camera-page settings-page">
      <div class="page-head">
        <div class="page-title">
          <h2>${n("Pembaruan")}</h2>
        </div>
      </div>
      <div class="settings-panel">
        <p class="hint settings-hint">${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}</p>
      </div>
    </section>`;let l=!!d;return Qe`<section class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Pembaruan")}</h2>
      </div>
    </div>
    <div class="settings-panel">
      ${l?Qe`<${rr} status=${a} done=${v} />`:Qe`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
              </span>
              <span class="upd-state">
                ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${a.checkedAt?Qe`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:Fr(a.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${T}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${a.updateAvailable&&Qe`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:a.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>
  </section>`}var we=q.bind(J);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function lr(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),s=new Date(a,t-1,i);return s.getFullYear()===a&&s.getMonth()===t-1&&s.getDate()===i?e:void 0}function or(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),s=lr(i.get("date")),r=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(r)return{type:"cam",name:r[1],date:s};if(t==="/rekaman"){let o=i.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:s}}if(t==="/pengaturan-rekaman")return{type:"rec-settings"};if(t==="/tampilan")return{type:"branding"};if(t==="/pembaruan")return{type:"update"};return{type:"live"}}function Gr(){let[e,a]=f(null),[t,i]=f(!1),[s,r]=f("login"),[o,d]=f(!1),[u,v]=f([]),[c,T]=f({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=f({}),[b,S]=f(""),[h,M]=f(or()),[_,E]=f(!1),[y,x]=f(null),[j,R]=f(Jn),g=F(0),[C,L]=f(null),[G,N]=f(""),[V,I]=f(!1),[K,ue]=f(0),[Q,he]=f(!1),[ne,ke]=f(!1),[Y,_e]=f(document.documentElement.dataset.theme==="dark"?"dark":"light"),[ee,oe]=f(ua()),[ae,z]=f(()=>Pe(Ba)),Z=F(0),se=F(new Map),ce=F(h);ce.current=h;let ve=F(u);ve.current=u;let me=F(y);me.current=y;let xe=F(0),Ue=F(null),je=F(!1),Ne=oa((w)=>{N(w),window.clearTimeout(xe.current),xe.current=window.setTimeout(()=>N(""),3000)},[]),Fe=oa((w)=>new Promise((D)=>{Ue.current=D,L(w)}),[]),ye=(w)=>{L(null);let D=Ue.current;if(Ue.current=null,D)D(w)},O=(w)=>{let D=se.current,de=[],pe=new Set;for(let le of Object.keys(w)){pe.add(le);let Se=D.get(le);if(Se===void 0)Se=++Z.current,D.set(le,Se);de.push({id:Se,name:le})}for(let le of Array.from(D.keys()))if(!pe.has(le))D.delete(le);v(de)},p=oa(async()=>{try{let w=await In();l(w||{})}catch(w){}},[]),P=oa(async()=>{S("");try{let w=await Tn(),D=await Sn().catch(()=>null);O(w||{}),T({ptz:new Set(Array.isArray(D&&D.ptz)?D.ptz:[]),diag:new Set(Array.isArray(D&&D.ptzDiag)?D.ptzDiag:[]),vendor:D&&D.vendor?D.vendor:{},serial:D&&D.serial?D.serial:{}}),E(!0),p()}catch(w){S(k("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[p]);A(()=>(st(()=>{i(!1),r("login")}),()=>st(null)),[]),A(()=>{if(!t)return;pa().then((w)=>{he(!!w.supported),ke(!!w.supported&&!!w.updateAvailable)}).catch(()=>{})},[t]),A(()=>{let w=!0;return ut().then((D)=>{if(!w)return;if(a(D),i(!!D.authed),r(D.setup?"setup":"login"),d(!0),D.authed)P()}).catch(()=>{if(!w)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),d(!0)}),()=>{w=!1}},[]),A(()=>{let w=()=>M(or());return window.addEventListener("hashchange",w),()=>window.removeEventListener("hashchange",w)},[]),A(()=>{if(!_||h.type!=="cam")return;if(!u.some((w)=>w.name===h.name))history.replaceState(null,"",location.pathname+location.search),M({type:"live"})},[h,u,_]),A(()=>{if(!t)return;p();let w=window.setInterval(p,3000);return()=>window.clearInterval(w)},[t,p]),A(()=>{let w=()=>{if(document.hidden){if(ce.current.type!=="rec"&&ve.current.length)I(!0),je.current=!0;return}if(je.current){if(je.current=!1,I(!1),me.current)return;P()}};return document.addEventListener("visibilitychange",w),()=>document.removeEventListener("visibilitychange",w)},[P]),A(()=>{document.documentElement.dataset.theme=Y;let w=document.querySelector('meta[name="theme-color"]');if(w)w.setAttribute("content",Y==="dark"?"#1A1F27":"#EFF1EE")},[Y]),A(()=>{let w=!0;return Rn().then((D)=>{if(w)z(Pe(D))}).catch(()=>{}),()=>{w=!1}},[]),A(()=>{mn(ae)},[ae,ee]),A(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(xe.current)},[]);let H=async(w,D)=>{try{if(w==="setup")await $n(D);else await yn(D);let de=await ut().catch(()=>null);if(de)a(de),r(de.setup?"setup":"login");return i(!0),await P(),null}catch(de){return de.message||k("Gagal masuk.")}},B=async()=>{await _n(),location.reload()},X=()=>{let w=ua()==="en"?"id":"en";an(w),oe(w)},ie=()=>{let w=Y==="dark"?"light":"dark";_e(w);try{localStorage.setItem("sawang-theme",w)}catch(D){}},fe=(w)=>x({type:"add",prefill:w}),Re=(w)=>x({type:"edit",name:w}),He=async()=>{let w=++g.current;R({status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let D=await Cn();if(w!==g.current)return;let de=D.devices||[],pe=D.subnet||n("jaringan lokal");R({devices:de,scanning:!1,statusError:!1,status:de.length?n("{count} perangkat ditemukan di {subnet}.",{count:de.length,subnet:pe}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:pe})})}catch(D){if(w!==g.current)return;R({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(D.message||k("tidak ada keterangan"))})})}},vt=()=>{x({type:"scan"}),He()},ur=()=>{if(y&&y.type==="add"&&y.fromScan){x({type:"scan"});return}x(null)},dr=(w,D)=>{let de=se.current.get(w);if(se.current.delete(w),de!==void 0)se.current.set(D,de);if(v((pe)=>pe.map((le)=>le.name===w?{id:le.id,name:D}:le)),T((pe)=>{let le=new Set(pe.ptz),Se=new Set(pe.diag),aa=Object.assign({},pe.vendor),ta=Object.assign({},pe.serial);if(le.delete(w))le.add(D);if(Se.delete(w))Se.add(D);if(w in aa)aa[D]=aa[w],delete aa[w];if(w in ta)ta[D]=ta[w],delete ta[w];return{ptz:le,diag:Se,vendor:aa,serial:ta}}),P(),ce.current.type==="cam"&&ce.current.name===w){let pe=location.hash.indexOf("?"),le=pe>=0?location.hash.slice(pe):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${D}${le}`);let Se=lr(new URLSearchParams(le.slice(1)).get("date"));M({type:"cam",name:D,date:Se})}},cr=async()=>{if(ce.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),M({type:"live"});await P(),p()},yt=async(w)=>{try{if(await Mn(w),Ne(n("Kamera {name} dihapus",{name:w})),se.current.delete(w),v((D)=>D.filter((de)=>de.name!==w)),T((D)=>{let de=new Set(D.ptz),pe=new Set(D.diag),le=Object.assign({},D.vendor),Se=Object.assign({},D.serial);return de.delete(w),pe.delete(w),delete le[w],delete Se[w],{ptz:de,diag:pe,vendor:le,serial:Se}}),ce.current.type==="cam"&&ce.current.name===w)history.replaceState(null,"",location.pathname+location.search),M({type:"live"});p()}catch(D){Ne(n("Gagal menghapus kamera: {reason}",{reason:n(D.message||k("tidak ada keterangan"))}))}},mr=Ta(()=>({toast:Ne,askConfirm:Fe}),[Ne,Fe]),$t=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let _t=we`<${tr} branding=${ae} contentOnly=${t} />`;if(!t)return we`<${Le}>
      ${_t}
      <${hn} mode=${s} onAuth=${H} branding=${ae} onToggleLang=${X} />
    <//>`;let ea=h.type==="cam"?u.find((w)=>w.name===h.name):void 0,ga=u.map((w)=>w.name),wt={};for(let w of ga)wt[w]=!0;let Ge=null;if(h.type==="branding")Ge=we`<${nr}
      branding=${ae}
      onSaved=${(w)=>z(Pe(w))}
    />`;else if(h.type==="update")Ge=we`<${ir} />`;else if(h.type==="rec-settings")Ge=we`<${er}
      streams=${ga}
      onSaved=${()=>{p(),ue((w)=>w+1)}}
    />`;else if(h.type==="rec")Ge=we`<${qn}
      streams=${ga}
      streamsReady=${_}
      initialCamera=${h.camera||""}
      initialDate=${h.date||""}
      recVersion=${K}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(h.type==="cam"){if(ea)Ge=we`<${Wn}
        key=${ea.id}
        camera=${ea}
        hasPtz=${c.ptz.has(ea.name)}
        hasDiag=${c.diag.has(ea.name)}
        paused=${V}
        streams=${ga}
        initialDate=${h.date||""}
        recStatus=${m}
        refreshStatus=${p}
        recVersion=${K}
        onBack=${()=>{location.hash=""}}
        onEdit=${Re}
        onDelete=${yt}
      />`}else Ge=we`<${Le}>
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${u.length===0}>
        ${u.map((w)=>we`<${Ua}
            key=${w.id}
            camera=${w}
            hasPtz=${c.ptz.has(w.name)}
            hasDiag=${c.diag.has(w.name)}
            recording=${!!(m.cameras&&m.cameras[w.name]&&m.cameras[w.name].state==="recording")}
            paused=${V}
            onOpen=${(D)=>{location.hash=`#/cam/${D}`}}
            onEdit=${Re}
            onDelete=${yt}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||u.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${vt}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>fe()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return we`<${ge.Provider} value=${mr}>
    ${_t}
    <div class="app-shell">
      <${fn}
        empty=${_&&u.length===0}
        auth=${$t}
        theme=${Y}
        routeType=${h.type}
        brandName=${ae.name}
        brandLabel=${ae.label}
        onToggleTheme=${ie}
        onToggleLang=${X}
        onHome=${()=>{location.hash=""}}
        onScan=${vt}
        onAdd=${()=>fe()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")M({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")M({type:"branding"});else location.hash="#/tampilan"}}
        onUpdate=${Q?()=>{if(location.hash==="#/pembaruan")M({type:"update"});else location.hash="#/pembaruan"}:void 0}
        updateBadge=${ne}
        onPassword=${()=>x({type:"password"})}
        onLogout=${B}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!b}>${n(b)}</div>
        ${Ge}
      </div>
    ${y&&y.type==="scan"&&we`<${Zn}
      scan=${j}
      onScan=${He}
      onClose=${()=>x(null)}
      onAdd=${(w)=>x({type:"add",prefill:w,fromScan:!0})}
    />`}
    ${y&&(y.type==="add"||y.type==="edit")&&we`<${Vn}
      key=${y.type==="edit"?`edit:${y.name}`:"add"}
      mode=${y.type==="edit"?"edit":"add"}
      editName=${y.type==="edit"?y.name:void 0}
      editMeta=${y.type==="edit"?{vendor:c.vendor[y.name]||"",serial:c.serial[y.name]||""}:void 0}
      prefill=${y.type==="add"?y.prefill:void 0}
      streams=${wt}
      onClose=${ur}
      onSaved=${async(w)=>{x(null),await cr(w)}}
      onRenamed=${dr}
    />`}
    ${y&&y.type==="password"&&we`<${ar}
      hasPassword=${!!$t.hasPassword}
      onClose=${()=>x(null)}
      onSaved=${()=>a((w)=>w?Object.assign({},w,{hasPassword:!0}):w)}
    />`}
    ${C&&we`<${dn}
      title=${C.title}
      body=${C.body}
      okText=${C.ok}
      onClose=${ye}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!G}>${G}</div>
    </div>
  <//>`}function Kr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}Kr();var sr=document.getElementById("root");if(sr)At(we`<${Gr} />`,sr);})();
