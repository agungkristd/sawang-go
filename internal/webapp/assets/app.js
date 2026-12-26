(()=>{var ne,Ct,br,Oe,Va,va,Pt,fa,xt,qa,za,Et,na=Symbol.for("pv"),ya={},$a=[],kr=/^m(i|n|o|s|text|space)$/,Mt=Array.isArray,Ja=$a.slice,Ve=Object.assign;function Ke(e){e&&e.parentNode&&e.remove()}function q(e,a,t){var i,s,r,o={},u=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?s=a[r]:o[r]=a[r];return u>2&&(o.children=u>3?Ja.call(arguments,2):t),Ze(e,o,i,s,null)}function Ze(e,a,t,i,s){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:na,__v:s||++Ct,__i:-1,__u:0};return!s&&ne.vnode&&ne.vnode(r),r}function Le(e){return e.children}function ba(e,a){this.props=e,this.context=a,this.__g=0}function ze(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&ze(e.__,e.__i+1)}function Wa(e){(8&e.__g||(e.__g|=8,Oe.push(e),va++))&&Va==ne.debounceRendering||((Va=ne.debounceRendering)||queueMicrotask)(Rt)}function Rt(){try{for(var e,a,t,i,s,r,o,u=1;Oe.length;)if(ne.__k&&ne.__k(),Oe.length>u&&Oe.sort(Pt),e=Oe.shift(),u=Oe.length,e&&8&e.__g&&(s=e.__P)&&(i=(a=e.__v).__e,r=[],o=[],(t=Ve({constructor:na},a)).__v=a.__v+1,ne.vnode&&ne.vnode(t),Za(s,t,a,e.__n,s.namespaceURI,32&a.__u?[i]:null,r,i||ze(a),32&a.__u,o),t.__v=a.__v,t.__.__k[t.__i]=t,At(r,t,o),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(l){return l&&(t.__e=l.__e)})}finally{(va=Oe.length)&&(Va||queueMicrotask)(Rt)}}function Lt(e,a,t,i,s,r,o,u,l,v,c){var S,m,d,f,T,g,M,_=i.__k||$a;for(Mt(a)||(a=[a]),l=vr(t,a,_,l,g=a.length),S=0;S<g;S++)(d=t.__k[S])!=null&&(m=~d.__i&&_[d.__i]||ya,d.__i=S,M=Za(e,d,m,s,r,o,u,l,v,c),f=d.__e,(m.ref!=d.ref||8&m.__u)&&(m.ref&&Ya(m.ref,null,d,m),d.ref&&c.push(d.ref,d.__c||f,d)),T=T||f,!(4&d.__u)||d.__v&&l&&l==m.__e&&typeof d.type=="function"?typeof d.type=="function"&&M!==void 0?l=M:f&&(l=f.nextSibling):l=Bt(d,l,e,!m.__v),m.__&&(m.__=m.__e=null),d.__u&=-21);return t.__e=T,l}function vr(e,a,t,i,s){var r,o,u,l,v,c,S,m,d,f=t.length,T=f,g=0,M=0,_=e.__k=Array(s);for(r=0;r<s;r++)(o=a[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=_[r]=Ze(null,o):Mt(o)?o=_[r]=Ze(Le,{children:o}):o.constructor===na&&o.__b?o=_[r]=Ze(o.type,o.props,o.key,o.ref,o.__v):_[r]=o,l=r+g,o.__=e,o.__b=e.__b+1,u=null,~(v=o.__i=yr(o,t,l,T))&&(T--,(u=t[v])&&(u.__u|=2)),u&&u.__v?(o.__u|=16,v==l-1?g--:v==l+1?g++:v!=l&&(v>l?g--:g++,M=1)):(~v||(s>f?g--:s<f&&g++),typeof o.type!="function"&&(o.__u|=4))):_[r]=null;if(M){for(c=[],S=[],r=0;r<s;r++)if((o=_[r])&&16&o.__u){for(g=0,m=c.length;g<m;)c[d=g+m>>1]<o.__i?g=d+1:m=d;c[g]=o.__i,S[r]=g+1}for(g=c.length;r--;)S[r]&&(S[r]==g?g--:_[r].__u|=4)}if(T)for(r=0;r<f;r++)!(u=t[r])||2&u.__u||(u.__e==i&&(i=ze(u)),Xa(u,u));return i}function Bt(e,a,t,i){var s,r,o,u,l;if(typeof e.type=="function"){if(e.props.__P)return a;if(s=e.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=e,a=Bt(o,a,t,!1));return a}for(a&&!a.parentNode&&(a=ze(e))&&!a.parentNode&&(a=null),u=e.__e,l=a;l&&l.nodeType==8;)l=l.nextSibling;for(u!=l&&(!i&&t.moveBefore&&u.parentNode?t.moveBefore(u,a):t.insertBefore(u,a||null)),a=u;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function yr(e,a,t,i){var s,{key:r,type:o}=e,u=a[t],l=u&&!(2&u.__u);if(u===null&&r==null||l&&r==u.key&&o==u.type)return t;if(i>(l?1:0)){for(s=t-1;s>=0;s--)if((u=a[s])&&!(2&u.__u)&&r==u.key&&o==u.type)return s;for(s=t+1;s<a.length;s++)if((u=a[s])&&!(2&u.__u)&&r==u.key&&o==u.type)return s}return-1}function St(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function ha(e,a,t,i,s){var r,o;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||St(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||St(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(o=za[a]||(za[a]=$r(a)),(e.__a||(e.__a={}))[a]=qa,r=a!=(a=a.replace(xt,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,o,r):e.removeEventListener(a,o,r));else{if(s=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(u){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function $r(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[fa]==null)a[fa]=qa++;else if(a[fa]<this.__a[e])return;return t(ne.event?ne.event(a):a)}}}function Za(e,a,t,i,s,r,o,u,l,v){var c,S,m,d,f,T,g,M,_,E,y,P,R,L,h,C,B,G,O=a.type;if(a.constructor!==na)return null;128&t.__u&&(l=32&t.__u,c=t.__c.__z)&&(a.__u|=l,S=r=[],c.nodeType==8?u=ka(c,r):r.push(c),u=r[0]||u),(c=ne.__b)&&c(a);e:if(typeof O=="function"){m=o.length;try{if(M=a.props,_=(c=O.prototype)&&c.render,E=(c=O.contextType)&&i[c.__c],y=c?E?E.props.value:c.__:i,(d=t.__c)?(a.__c=d,2&d.__g&&(d.__g|=1)):(_?a.__c=d=new O(M,y):(a.__c=d=new ba(M,y),d.constructor=O,d.render=wr),E&&E.sub(d),d.state||(d.state={}),d.__n=i,d.__g|=8,d.__h=[],d.__k=[]),_&&(d.__s||(d.__s=d.state),O.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Ve({},d.__s)),Ve(d.__s,O.getDerivedStateFromProps(M,d.__s)))),f=d.props,T=d.state,d.__v=a,t.__c){if(M!==f&&_&&!O.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(M,y),a.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(M,d.__s,y)===!1){a.__v!=t.__v&&(d.props=M,d.state=d.__s,d.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(V){V&&(V.__=a)}),$a.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),u=ze(t);break e}d.componentWillUpdate&&d.componentWillUpdate(M,d.__s,y),_&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(f,T,g)})}else _&&!O.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),_&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=y,d.props=M,d.__P=e,d.__g&=-5,P=ne.__r,R=_?1:25;do d.__g&=-9,P&&P(a),c=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--R);_&&($a.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(i=Ve({},i,d.getChildContext())),_&&t.__c&&d.getSnapshotBeforeUpdate&&(g=d.getSnapshotBeforeUpdate(f,T)),L=c&&c.type===Le&&c.key==null?c.props.children:c,M.__P&&(c=u,s=(e=M.__P).namespaceURI,l=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(V){V&&Xa(V,V)}),t.__k=null),u=t.__k&&ze(t,0)),u=Lt(e,L,a,t,i,s,r,o,u,l,v),M.__P&&(a.__e=null,u=c),a.__u&=-161,S&&S.some(Ke),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(V){if(o.length=m,a.__v=null,l||r)if(V&&V.then){if(a.__u|=128|l,r){for(~(B=r.indexOf(u||void 0))||(B=r.length);(G=r[B-1])&&G.nodeType==8;)B--;for(;B<r.length;B++)if(G=r[B])if(r[B]=null,h){if(G==C)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(C=ka(h=G))}}if(!h){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;h=u}(c=ka(h=a.__c.__z||(a.__c.__z=h)))?(a.__e=h,u=c):a.__e=u,u=u&&u.nextSibling}else r&&r.some(Ke);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(N){N&&(N.__=a)}),V&&V.then||Dt(a),(c=t.__c)&&c.__v!=a&&((a.__c=c).__v=a),ne.__e(V,a,t)}}else u=a.__e=_r(t.__e,a,t,i,s,r,o,l,v,e);return(c=ne.diffed)&&c(a),u}function ka(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function Dt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Dt))}function At(e,a,t){for(var i=0;i<t.length;)Ya(t[i++],t[i++],t[i++]);ne.__c&&ne.__c(a,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(r){r.call(s)})}catch(r){ne.__e(r,s.__v)}})}function _r(e,a,t,i,s,r,o,u,l,v){var c,S,m,d,f,T,g,M,_=t.props||ya,{props:E,type:y}=a;if(y=="svg"?s="http://www.w3.org/2000/svg":y=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((f=r[c])&&(y?f.localName==y:f.nodeType==3)){e=f,r[c]=null;break}}if(!e){if(M=v.ownerDocument||document,!y)return M.createTextNode(E);e=M.createElementNS(s,y,E.is?E:v),u&&(ne.__m&&ne.__m(a,r),u=!1),r=null}if(y){if(v=y=="template"&&e.content||e,r=y=="textarea"&&E.defaultValue!=null?null:r&&Ja.call(v.childNodes),!u&&r)for(_={},c=0;c<e.attributes.length;c++)_[(f=e.attributes[c]).name]=f.value;for(c in _)f=_[c],c=="dangerouslySetInnerHTML"?m=f:c=="children"||(c in E)||c=="value"&&("defaultValue"in E)||c=="checked"&&("defaultChecked"in E)||ha(e,c,null,f,s);for(c in E)f=E[c],c=="children"?d=f:c=="dangerouslySetInnerHTML"?S=f:c=="value"?T=f:c=="checked"?g=f:u&&typeof f!="function"||_[c]===f||ha(e,c,f,_[c],s);S?(u||m&&(S.__html==m.__html||S.__html==e.innerHTML)||(e.innerHTML=S.__html),a.__k=[]):(m&&(e.textContent=""),(y=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&kr.test(y))&&(s="http://www.w3.org/1999/xhtml"),Lt(v,d,a,t,i,s,r,o,r?r[0]:t.__k&&ze(t,0),u,l),r&&r.some(Ke)),u&&y!="textarea"||(c="value",y=="progress"&&T==null?e.removeAttribute(c):T==null||T===e[c]&&(y!="progress"||T)||ha(e,c,T,_[c],s),c="checked",g!=null&&g!=e[c]&&ha(e,c,g,_[c],s))}else _===E||u&&e.data==E||(e.data=E);return e}function Ya(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(s){ne.__e(s,t)}}function Xa(e,a,t){var i,s,r,o;if(ne.unmount&&ne.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||Ya(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(u){ne.__e(u,a)}i.__P=i.__n=null}if(i=e.__k)for(o=0;o<i.length;o++)i[o]&&Xa(i[o],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(s=ka(i,r=[]))&&(i==e.__e&&r.some(Ke),Ke(s),Ke(i)),Ke(e.__e)),e.__e=e.__c=e.__=null}function wr(e,a,t){return this.constructor(e,t)}function It(e,a){var t,i,s,r;ne.__&&ne.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=Ze(Le,{children:[e]}),s=[],r=[],Za(a,a.__k,i||ya,ya,a.namespaceURI,i?null:a.firstChild?Ja.call(a.childNodes):null,s,i?i.__e:a.firstChild,t,r),At(s,a.__k,r),a.__k.props.children=null}function Nt(e){function a(t){var i,s;return this.getChildContext||(i=new Set,(s={})[a.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(o){o.__g|=4,Wa(o)})},this.sub=function(r){i.add(r);var o=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),o&&o.call(r)}}),t.children}return a.__c="__cC"+Et++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function Tr(e){return e.children}function Ot(e,a){return Ze(Tr,{__P:a,children:e})}ne={__e:function(e,a,t,i){for(var s,r,o;a=a.__;)if((s=a.__c)&&(a=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(u){e=u}}throw va=0,e}},Ct=0,br=function(e){return e!=null&&e.constructor===na},ba.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=Ve({},this.state)),typeof e=="function"&&(e=e(Ve({},t),this.props)),e&&(Ve(t,e),this.__v&&(a&&this.__k.push(a),Wa(this)))},ba.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Wa(this))},ba.prototype.render=Le,Oe=[],va=0,Pt=function(e,a){return e.__v.__b-a.__v.__b},fa=Symbol(),xt=/(PointerCapture)$|Capture$/i,qa=0,za={},Et=0;var zt,Te,Ut,Qa=Object.is,ia=0,Wt=[],_a=[],ke=ne,{__r:jt,diffed:Ht,__c:Ft,unmount:Gt}=ke;function wa(e){var a=zt++;ke.__h&&ke.__h(Te,a,ia||e),ia=0;var t=Te.__H||(Te.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function p(e){return ia=1,Sr(Zt,e)}function Sr(e,a,t){var i,s=wa(2);return s.t=e,s.__c||(s.__=[t?t(a):Zt(void 0,a),function(r){var o=(s.__N||s.__)[0],u=s.t(o,r);Qa(o,u)||(s.__N=[u,s.__[1]],s.__c.setState({}))}],s.__c=Te,Te.__f||(Te.__f=!0,Te.shouldComponentUpdate=(i=Te.shouldComponentUpdate,function(r,o,u){var l=this.__H;if(!l)return!0;var v=!1,c=this.props!=r;if(l.__.some(function(m){m.__N&&(v=!0,Qa(m.__[0],m.__N[0])||(c=!0))}),i){var S=i.call(this,r,o,u);return v?S||c:S}return!v||c}))),s.__}function A(e,a){var t=wa(3);!ke.__s&&Jt(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,Te.__H.__h.push(t))}function H(e){return ia=5,Ta(function(){return{current:e}},[])}function Ta(e,a){var t=wa(7);return Jt(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function oa(e,a){return ia=8,Ta(function(){return e},a)}function he(e){var a=Te.context[e.__c],t=wa(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub(Te)),a.props.value):e.__}function qt(e){for(var a,t=[],i=function(){try{ra(a)}catch(s){e?ke.__e(s,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw s},t.push(a))}};a=_a.shift();)i();_a=t}function Cr(){var e;do for(qt(1);e=Wt.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(ra),a.__h.some(et),a.__h=[]}catch(t){a.__h=[],ke.__e(t,e.__v)}}while(_a.length)}ke.__k=qt,ke.__r=function(e){jt&&jt(e);var a=e.__c,t=a.__H;t&&(Te==a?a.__h=[]:(t.__h.some(ra),t.__h.some(et)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),Te=a,zt=0},ke.diffed=function(e){Ht&&Ht(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&Vt(Wt.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Te=null},ke.__c=function(e,a){a.some(function(t){try{t.__h.some(ra),t.__h=t.__h.filter(function(i){return!i.__||et(i)})}catch(i){t.__h=[function(){throw i}]}}),Ft&&Ft(e,a)},ke.unmount=function(e){Gt&&Gt(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,Vt(_a.push(s))}else ra(s)}catch(r){a=r}}),i.__H=void 0,a&&ke.__e(a,i.__v))};var Kt=typeof requestAnimationFrame=="function";function Pr(e){var a=function(){clearTimeout(t),Kt&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=Kt&&requestAnimationFrame(a)}function Vt(e){e!=1&&Ut==ke.requestAnimationFrame||((Ut=ke.requestAnimationFrame)||Pr)(Cr)}function ra(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function et(e){e.__c=e.__()}function Jt(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!Qa(t,e[i])})}function Zt(e,a){return typeof a=="function"?a(e):a}var Xt=function(e,a,t,i){var s;a[0]=0;for(var r=1;r<a.length;r++){var o=a[r++],u=a[r]?(a[0]|=o?1:2,t[a[r++]]):a[++r];o===3?i[0]=u:o===4?i[1]=Object.assign(i[1]||{},u):o===5?(i[1]=i[1]||{})[a[++r]]=u:o===6?i[1][a[++r]]+=u+"":o?(s=e.apply(u,Xt(e,u,t,["",null])),i.push(s),u[0]?a[0]|=2:(a[r-2]=0,a[r]=s)):i.push(u)}return i},Yt=new Map;function W(e){var a=Yt.get(this);return a||(a=new Map,Yt.set(this,a)),(a=Xt(this,a.get(e)||(a.set(e,a=function(t){for(var i,s,r=1,o="",u="",l=[0],v=function(m){r===1&&(m||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?l.push(0,m,o):r===3&&(m||o)?(l.push(3,m,o),r=2):r===2&&o==="..."&&m?l.push(4,m,0):r===2&&o&&!m?l.push(5,0,!0,o):r>=5&&((o||!m&&r===5)&&(l.push(r,0,o,s),r=6),m&&(l.push(r,m,0,s),r=6)),o=""},c=0;c<t.length;c++){c&&(r===1&&v(),v(c));for(var S=0;S<t[c].length;S++)i=t[c][S],r===1?i==="<"?(v(),l=[l],r=3):o+=i:r===4?o==="--"&&i===">"?(r=1,o=""):o=i+o[0]:u?i===u?u="":o+=i:i==='"'||i==="'"?u=i:i===">"?(v(),r=1):r&&(i==="="?(r=5,s=o,o=""):i==="/"&&(r<5||t[c][S+1]===">")?(v(),r===3&&(l=l[0]),r=l,(l=l[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(v(),r=2):o+=i),r===3&&o==="!--"&&(r=4,l=l[0])}return v(),l}(e)),a),arguments,[])).length>1?a:a[0]}var ce=Nt({toast:()=>{},askConfirm:async()=>!1});var sa={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance","Tampilan aplikasi":"App appearance",Setelan:"Settings",rekaman:"for recording","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Pembaruan aplikasi":"App updates","Ada pembaruan":"Update available","Ubah kata sandi":"Change password",Keluar:"Log out","Tema gelap aktif. Ganti ke tema terang.":"Dark theme is on. Switch to light theme.","Tema terang aktif. Ganti ke tema gelap.":"Light theme is on. Switch to dark theme.","Ganti ke tema terang":"Switch to light theme","Ganti ke tema gelap":"Switch to dark theme",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Nama, label lokasi, dan latar aplikasi":"App name, location label, and background","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var Qt="sawang-lang";function xr(){try{return localStorage.getItem(Qt)==="en"?"en":"id"}catch(e){return"id"}}var la=xr();function en(){if(typeof document<"u")document.documentElement.lang=la}en();var da=()=>la,an=()=>la==="en"?"en-GB":"id-ID";function tn(e){la=e,en();try{localStorage.setItem(Qt,e)}catch(a){}}var nn=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),at=null;function Er(e){if(!at)at=Object.keys(sa).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((s,r)=>{if(r%2===0)return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(s),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:sa[a]}});for(let a of at){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((s,r)=>{i[s]=t[r+1]}),nn(a.en,i)}return null}function n(e,a){let t=e;if(la==="en"&&e)t=(Object.prototype.hasOwnProperty.call(sa,e)?sa[e]:null)||(a?null:Er(e))||e;return a?nn(t,a):t}var k=(e)=>e;var j=W.bind(q),Sa="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Ce(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function Be(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function Pe(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function dn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function ua(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Ca(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{dn(t.call(a))}catch(r){}return}let s=a.tagName==="VIDEO"?a:a.querySelector("video");if(s&&s.webkitEnterFullscreen)try{s.webkitEnterFullscreen()}catch(r){}}function Pa(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{dn(a.call(e))}catch(t){}}var rn={brand:j`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:j`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,sun:j`<span class="sun" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/></svg></span>`,moon:j`<span class="moon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.8 8.8 0 0 1 9.2 3.8a8.8 8.8 0 1 0 11 11z"/></svg></span>`,play:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:j`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,update:j`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},on={soundOff:j`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:j`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function J({name:e}){if(rn[e])return rn[e];if(on[e])return on[e];return null}function xa({onToggle:e}){let a=da()==="en";return j`<button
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
    </svg>`}var We=[],sn=!1,Mr='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function un(e){if(!e)return[];return Array.from(e.querySelectorAll(Mr)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function Rr(){if(sn)return;sn=!0,document.addEventListener("keydown",(e)=>{if(!We.length)return;let a=We[We.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=un(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],s=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),s.focus();else if(!e.shiftKey&&(r===s||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function De({onClose:e,className:a,labelledBy:t,children:i}){let s=H(e);s.current=e;let r=H(null);return A(()=>{Rr();let o=document.activeElement,u={onClose:()=>s.current&&s.current(),card:r.current};We.push(u),document.body.classList.add("modal-open");let l=r.current;if(l&&(!document.activeElement||!l.contains(document.activeElement))){let v=un(l)[0];if(v)v.focus();else l.focus()}return()=>{let v=We.indexOf(u);if(v>=0)We.splice(v,1);if(!We.length)document.body.classList.remove("modal-open");if(o&&o.focus&&document.contains(o))o.focus()}},[]),j`<div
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
  </div>`}function Ma({value:e,options:a,onChange:t,invalid:i,ariaLabel:s}){let[r,o]=p(!1),u=H(null),l=H(null),v=H(null),c=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return A(()=>{if(!r)return;let m=u.current,d=(g)=>{if(m&&!m.contains(g.target))o(!1)},f=(g)=>{if(g.key==="Escape"){if(o(!1),g.stopPropagation(),v.current)v.current.focus()}};document.addEventListener(Sa,d),document.addEventListener("keydown",f,!0);let T=l.current;if(T){let g=T.querySelector(".select-opt.active")||T.querySelector(".select-opt");if(g)g.focus()}return()=>{document.removeEventListener(Sa,d),document.removeEventListener("keydown",f,!0)}},[r]),j`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),o(!0);return}let d=l.current;if(!d)return;let f=Array.from(d.querySelectorAll(".select-opt"));if(!f.length)return;let T=f.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),f[(T+1)%f.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),f[(T-1+f.length)%f.length].focus();else if(m.key==="Home")m.preventDefault(),f[0].focus();else if(m.key==="End")m.preventDefault(),f[f.length-1].focus();else if(m.key==="Tab")o(!1)}}>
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
      <span class="select-caret" aria-hidden="true"><${J} name="chevron" /></span>
    </button>
    ${r&&j`<ul class="select-menu" role="listbox" ref=${l}>
      ${a.map((m)=>j`<li key=${m.value}>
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
  </div>`}var ln=[k("Januari"),k("Februari"),k("Maret"),k("April"),k("Mei"),k("Juni"),k("Juli"),k("Agustus"),k("September"),k("Oktober"),k("November"),k("Desember")],Lr=[k("Min"),k("Sen"),k("Sel"),k("Rab"),k("Kam"),k("Jum"),k("Sab")];function Ra({value:e,onChange:a,ariaLabel:t}){let[i,s]=p(!1),[r,o]=p(new Date),[u,l]=p({left:8,top:8}),v=H(null),c=H(null),S=H(null),m=(P)=>{let[R,L,h]=P.split("-");return`${h}/${L}/${R}`},d=()=>{if(i){s(!1);return}if(e){let[B,G]=e.split("-").map(Number);o(new Date(B,G-1,1))}else o(new Date);let P=S.current.getBoundingClientRect(),R=268,L=Math.min(Math.max(8,P.left),window.innerWidth-R-8),h=320,C=P.bottom+6+h>window.innerHeight-8?Math.max(8,P.top-h-6):P.bottom+6;l({left:L,top:C}),s(!0)},f=(P)=>{if(s(!1),a)a(P)};A(()=>{if(!i)return;let P=(L)=>{let h=v.current,C=c.current;if(h&&h.contains(L.target))return;if(C&&C.contains(L.target))return;s(!1)},R=(L)=>{if(L.key==="Escape")s(!1),L.stopPropagation()};return document.addEventListener(Sa,P),document.addEventListener("keydown",R,!0),()=>{document.removeEventListener(Sa,P),document.removeEventListener("keydown",R,!0)}},[i]);let T=r.getFullYear(),g=r.getMonth(),M=new Date(T,g,1).getDay(),_=new Date(T,g+1,0).getDate(),E=Ce(),y=[];for(let P=0;P<M;P++)y.push(j`<span key=${"e"+P}></span>`);for(let P=1;P<=_;P++){let R=`${T}-${String(g+1).padStart(2,"0")}-${String(P).padStart(2,"0")}`;y.push(j`<button
      key=${R}
      type="button"
      class=${"date-day"+(R===E?" today":"")+(R===e?" selected":"")}
      aria-label=${`${P} ${n(ln[g])} ${T}`}
      aria-current=${R===e?"date":null}
      onClick=${()=>f(R)}
    >
      ${String(P)}
    </button>`)}return j`<div class="date-field" ref=${v}>
    <button
      type="button"
      class="date-btn"
      ref=${S}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(i)}
      onClick=${d}
    >
      <span class="date-label">${e?m(e):n("Pilih tanggal")}</span>
      <${J} name="calendar" />
    </button>
    ${i&&Ot(j`<div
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
            onClick=${()=>o(new Date(T,g-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(ln[g])} ${T}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>o(new Date(T,g+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${Lr.map((P)=>j`<span key=${P} class="date-dow">${n(P)}</span>`)}
          ${y}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>f(Ce())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function cn({title:e,body:a,okText:t,onClose:i}){return j`<${De} onClose=${()=>i(!1)} labelledBy="confirmTitle">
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
  <//>`}var Ba={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},Ye="#EFF1EE",tt=2097152,nt=24,rt=40;function xe(e){let a=e||{};return{name:(a.name||Ba.name).trim()||Ba.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function Br(e){let a=xe(e);return a.label?`${a.name} · ${a.label}`:a.name}function it(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function mn(e){let a=xe(e),t=[`--brand-bg-color:${a.backgroundColor||Ye}`],i=it(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function La(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function pn(e){let a=xe(e),t=Br(a);document.title=t,La("name","apple-mobile-web-app-title",a.name),La("property","og:site_name",a.name),La("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),La("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function Dr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(k("Gambar tidak bisa dibaca."))),i.src=e})}function Ar(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function gn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(k("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(k("Gambar kosong."));let s=URL.createObjectURL(e);try{let r=await Dr(s),o=r.naturalWidth||r.width,u=r.naturalHeight||r.height;if(!o||!u)throw Error(k("Gambar tidak bisa dibaca."));let l=document.createElement("canvas"),v=l.getContext("2d");if(!v){if(e.size<=tt)return e;throw Error(k("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(o,u));l.width=Math.max(1,Math.round(o*c)),l.height=Math.max(1,Math.round(u*c));let S=/^#[0-9A-Fa-f]{6}$/.test(a)?a:Ye;v.fillStyle=S,v.fillRect(0,0,l.width,l.height),v.drawImage(r,0,0,l.width,l.height);for(let m of[0.86,0.74,0.62]){let d=await Ar(l,m);if(d&&d.size>0&&d.size<=tt)return d}if(e.size<=tt)return e;throw Error(k("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(s)}}var hn=W.bind(q);function fn({mode:e,onAuth:a,branding:t,onToggleLang:i}){let s=xe(t),[r,o]=p(""),[u,l]=p(""),[v,c]=p(!1),[S,m]=p(""),[d,f]=p(!1),T=H(null);A(()=>{if(o(""),l(""),c(!1),m(""),T.current)T.current.focus()},[e]);let g=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(k("Kata sandi minimal 6 karakter."));return}if(r!==u){m(k("Kata sandi tidak sama."));return}}else if(!r){m(k("Kata sandi belum diisi."));return}f(!0);try{let E=await a(e,r);if(E)m(E||k("Gagal masuk."))}finally{f(!1)}},M=e==="setup";return hn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${g}>
      <div class="brand" title=${s.label?`${s.name} · ${s.label}`:s.name}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${s.name}</h1>
          ${s.label&&hn`<span class="brand-label">${s.label}</span>`}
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
            ref=${T}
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
          value=${u}
          onInput=${(_)=>l(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${d}>
        ${M?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(S)}</p>
    </form>
  </div>`}var ca=W.bind(q);function bn({empty:e,auth:a,theme:t,routeType:i,brandName:s,brandLabel:r,onToggleTheme:o,onToggleLang:u,onHome:l,onScan:v,onAdd:c,onRecordings:S,onRecordingSettings:m,onBranding:d,onUpdate:f,updateBadge:T,onPassword:g,onLogout:M}){let _=t==="dark",[E,y]=p(!1);A(()=>{if(document.body.classList.toggle("nav-open",E),!E)return;let O=(V)=>{if(V.key==="Escape")y(!1)};return document.addEventListener("keydown",O),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",O)}},[E]),A(()=>{if(typeof window>"u"||typeof document>"u")return;let O=!1,V=0,N=0,K=(fe)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let re=fe.touches[0];if(!re)return;if(!E&&re.clientX>24)return;O=!0,V=re.clientX,N=re.clientY},de=(fe)=>{if(!O)return;O=!1;let re=fe.changedTouches[0];if(!re)return;let ve=re.clientX-V,Y=re.clientY-N;if(Math.abs(Y)>50||Math.abs(ve)<Math.abs(Y)*1.5)return;if(!E&&ve>=60)y(!0);else if(E&&ve<=-60)y(!1)},Q=()=>{O=!1};return document.addEventListener("touchstart",K,{passive:!0}),document.addEventListener("touchend",de,{passive:!0}),document.addEventListener("touchcancel",Q,{passive:!0}),()=>{document.removeEventListener("touchstart",K),document.removeEventListener("touchend",de),document.removeEventListener("touchcancel",Q)}},[E]);let P=(O)=>()=>{y(!1),O()},R=i==="live"||i==="cam",L=i==="rec",h=i==="rec-settings",C=i==="branding",B=i==="update",G=r?`${s} · ${r}`:s;return ca`<${Le}>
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
        <${J} name="menu" />
      </button>
      <div class="brand" title=${G}>
        <${J} name="brand" />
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
          <${J} name="brand" />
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
          <${J} name="close" />
        </button>
      </div>
      <nav class="side-nav" aria-label=${n("Pantau")}>
        <button
          id="liveBtn"
          type="button"
          class=${"btn side-link"+(R?" active":"")}
          aria-current=${R?"page":"false"}
          title="Live"
          onClick=${P(l)}
        >
          <${J} name="live" />
          <span class="side-label">Live</span>
        </button>
        <button
          id="recBtn"
          type="button"
          class=${"btn side-link"+(L?" active":"")}
          aria-current=${L?"page":"false"}
          title=${n("Rekaman")}
          onClick=${P(S)}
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
          onClick=${P(v)}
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
          onClick=${P(c)}
        >
          <${J} name="add" />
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
          onClick=${P(d)}
        >
          <${J} name="appearance" />
          <span class="side-label">${n("Tampilan")}</span>
        </button>
        <button
          id="recSettingsBtn"
          type="button"
          class=${"btn side-link"+(h?" active":"")}
          aria-current=${h?"page":"false"}
          aria-label=${n("Setelan rekaman")}
          title=${n("Setelan rekaman")}
          onClick=${P(m)}
        >
          <${J} name="settings" />
          <span class="side-label">${n("Setelan")}<span class="side-label-extra">${" "+n("rekaman")}</span></span>
        </button>
        ${f&&ca`<button
          id="updateBtn"
          type="button"
          class=${"btn side-link"+(B?" active":"")}
          aria-current=${B?"page":"false"}
          aria-label=${n("Pembaruan aplikasi")}
          title=${n("Pembaruan aplikasi")}
          onClick=${P(f)}
        >
          <${J} name="update" />
          <span class="side-label">${n("Pembaruan")}</span>
          ${T&&ca`<span class="upd-dot" aria-label=${n("Ada pembaruan")}></span>`}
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
          onClick=${P(g)}
        >
          <${J} name="key" />
        </button>
        <button
          id="logoutBtn"
          type="button"
          class="logout-btn"
          aria-label=${n("Keluar")}
          title=${n("Keluar")}
          hidden=${!a.protected}
          onClick=${P(M)}
        >
          <${J} name="logout" />
        </button>
        <${xa} onToggle=${u} />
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
          <${J} name="sun" />
          <${J} name="moon" />
        </button>
      </div>
    </aside>
  <//>`}var Ir=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Nr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",ma=new URLSearchParams(location.search).get("mode")||(Ir||!Nr?"hls":"mse");function kn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Or(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return k("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return k("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function vn(e,a,t){let i=!1,s=!1,r=null,o=null,u=()=>{},l=setTimeout(()=>{if(!s)m(k("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},ma==="hls"?15000:12000),v=(d,f,T)=>{if(t)t(d,f,T)};v("",k("Menghubungkan"),k("Menghubungkan…"));let c=()=>{if(s||i)return;s=!0,clearTimeout(l),v("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let S=()=>{if(i)return;i=!0,clearTimeout(l);try{if(o)o.close()}catch(d){}try{if(r)r.close()}catch(d){}u()},m=(d)=>{if(i)return;i=!0,clearTimeout(l),v("error",k("Gagal"),Or(d||k("Gagal memuat video.")));try{if(o)o.close()}catch(f){}try{if(r)r.close()}catch(f){}u()};if(ma==="mse"){let d=a();o=new WebSocket(kn(d)),o.binaryType="arraybuffer";let f="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,T=new f;e.src=URL.createObjectURL(T);let g=null,M=!1,_=0,E=[],y=()=>{if(!g||g.updating||!E.length||i)return;let L=E.shift();_-=L.byteLength;try{g.appendBuffer(L)}catch(h){if(h.name==="QuotaExceededError")if(E.unshift(L),_+=L.byteLength,e.buffered.length)try{g.remove(0,Math.max(0,e.currentTime-10))}catch(B){}else m(k("Video tersendat."));else m(h.message||k("Gagal memutar video."))}},P=()=>{if(!g||g.updating||i)return;let L=e.buffered;if(!L.length)return;let h=e.currentTime-15;if(h>L.start(0)+5)try{g.remove(L.start(0),h)}catch(C){}},R=()=>{if(M||o.readyState!==1||T.readyState!=="open")return;M=!0;let L=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((h)=>f.isTypeSupported(`video/mp4; codecs="${h}"`));o.send(JSON.stringify({type:"mse",value:L.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},T.addEventListener("sourceopen",R,{once:!0}),o.onopen=R,o.onmessage=(L)=>{if(i)return;if(typeof L.data==="string"){let h;try{h=JSON.parse(L.data)}catch(C){return}if(h.type==="error")m(h.value||k("Gagal memuat video."));else if(h.type==="mse")try{g=T.addSourceBuffer(h.value),g.mode="segments",g.addEventListener("updateend",()=>{if(i)return;let C=e.buffered;if(C.length){let B=C.end(C.length-1);if(Math.abs(e.currentTime-B)>1.5)e.currentTime=Math.max(0,B-0.2)}P(),y()}),e.play().catch(()=>{}),y()}catch(C){m(C.message||k("Browser tidak mendukung pemutaran video ini."))}}else{let h=new Uint8Array(L.data);if(E.push(h),_+=h.byteLength,E.length>240||_>8388608)E.splice(0,Math.floor(E.length/2)),_=E.reduce((C,B)=>C+B.byteLength,0);y()}}}else if(ma==="hls")e.onerror=()=>m(k("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let d=a();o=new WebSocket(kn(d)),o.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let f=typeof r.addTransceiver==="function";if(f){let T=new MediaStream,g=r.addTransceiver("video",{direction:"recvonly"});T.addTrack(g.receiver.track);let M=r.addTransceiver("audio",{direction:"recvonly"});T.addTrack(M.receiver.track),e.srcObject=T}else r.onaddstream=(T)=>{e.srcObject=T.stream};o.onopen=async()=>{try{r.onicecandidate=(g)=>{if(g.candidate&&o.readyState===1)o.send(JSON.stringify({type:"webrtc/candidate",value:g.candidate.candidate}))};let T=f?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(T),o.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(T){m(k("Gagal menghubungkan."))}},o.onmessage=async(T)=>{try{let g=JSON.parse(T.data);if(g.type==="webrtc/candidate")await r.addIceCandidate({candidate:g.value,sdpMid:"0"});else if(g.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:g.value});else if(g.type==="error")m(g.value||k("Gagal memuat video."))}catch(g){}}}if(o)o.onclose=()=>m(k("Koneksi terputus.")),o.onerror=()=>m(k("Gagal menghubungkan."));return S}var Ur=W.bind(q);function Da({videoRef:e,streamKey:a,getName:t,paused:i,onState:s,retry:r,style:o,ariaLabel:u,muted:l}){let v=H(t);v.current=t;let c=H(s);c.current=s;let S=H(l!==!1);return S.current=l!==!1,A(()=>{let m=e.current;if(m)m.muted=l!==!1},[l]),A(()=>{let m=e.current;if(!m||i)return;m.muted=S.current;let d=vn(m,()=>v.current(),(f,T,g)=>{if(c.current)c.current(f,T,g)});return()=>{d()}},[a,i,r]),Ur`<video ref=${e} autoplay playsinline style=${o} aria-label=${u}></video>`}var ot=null;function st(e){ot=e}async function lt(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function yn(e,a){let t=await lt(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(ot)ot()}return t}async function te(e,a){let t=await yn(e,a),i={};try{i=await t.json()}catch(s){}if(!t.ok){let s=t.status===502||t.status===503||t.status===504?k("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||s);throw r.status=t.status,r}return i}var dt=()=>lt("/api/auth/status").then((e)=>e.json()),$n=(e)=>te("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),_n=(e)=>te("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),wn=()=>lt("/api/auth/logout",{method:"POST"}).catch(()=>{}),Tn=(e,a,t=!1)=>te("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),Sn=()=>te("/api/streams"),Cn=()=>te("/api/meta"),Pn=()=>te("/api/scan"),xn=(e)=>te("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),ut=(e)=>yn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),En=(e)=>te("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Mn=(e,a,t,i)=>te("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),Rn=(e)=>te("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var Ln=()=>te("/api/branding",{cache:"no-store"}),Bn=(e)=>te("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Dn=()=>te("/api/branding",{method:"DELETE"}),An=()=>te("/api/branding/background",{method:"DELETE"}),In=(e,a="image/jpeg")=>te("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),ct=()=>te("/api/recordings/settings"),mt=(e)=>te("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Nn=()=>te("/api/recordings/status"),On=()=>te("/api/recordings/usage"),Un=(e)=>te("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function Xe(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Aa=(e,a)=>{let[t,i,s]=a.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(t,i-1,s).getTime()),to:String(new Date(t,i-1,s+1).getTime())});return te("/api/recordings?"+r.toString())},Ia=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),jn=(e,a,t,i=4)=>te("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),pa=()=>te("/api/update/status"),Hn=()=>te("/api/update/check",{method:"POST"}),Fn=()=>te("/api/update/apply",{method:"POST"}),Gn=(e)=>te("/api/fs/dirs?path="+encodeURIComponent(e||"")),Kn=(e,a)=>te("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function Na(e,a,t){let i=await ct(),s=new Set(e.concat([a])),r=new Set(i.cameras===null?s:i.cameras);if(t)r.add(a);else r.delete(a);let o=Array.from(s).every((u)=>r.has(u))?null:Array.from(r);return mt(Object.assign({},i,{cameras:o}))}var Vn=()=>te("/api/adb"),zn=()=>te("/api/adb/open",{method:"POST"});var Oa=W.bind(q),Ae="PointerEvent"in window;function Ua({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:s,onOpen:r,onEdit:o,onDelete:u}){let{toast:l,askConfirm:v}=he(ce),c=H(null),S=H(null),m=H(null),d=H(e.name);d.current=e.name;let[f,T]=p({state:"",label:k("Menghubungkan"),msg:""}),[g,M]=p(0),[_,E]=p(!1),[y,P]=p({s:1,x:0,y:0}),[R,L]=p(!1),[h,C]=p(!1),[B,G]=p(null),[O,V]=p(!1),N=H(null),K=H(null),de=H(0),Q=H(0),fe=(b,x,F)=>{let D=S.current;if(!D)return{s:b,x,y:F};let X=(b-1)*D.clientWidth/2,ie=(b-1)*D.clientHeight/2;return{s:b,x:Math.max(-X,Math.min(X,x)),y:Math.max(-ie,Math.min(ie,F))}},re=(b)=>{let x=Math.max(1,Math.min(5,Math.round(b*100)/100));if(x===1)P({s:1,x:0,y:0});else P(fe(x,y.x,y.y))},ve=(b,x,F,D)=>{if(y.s===1||b&&b.closest&&b.closest(".overlay, button"))return!1;return N.current={id:x,x:F,y:D,vx:y.x,vy:y.y,s:y.s},L(!0),!0},Y=(b,x,F)=>{let D=N.current;if(!D||b!==D.id)return;let X=D.vx+(x-D.x),ie=D.vy+(F-D.y);P(fe(D.s,X,ie))},_e=(b)=>{let x=N.current;if(!x||b!==x.id)return;N.current=null,L(!1)},ee=(b)=>{if(!ve(b.target,b.pointerId,b.clientX,b.clientY))return;b.currentTarget.setPointerCapture(b.pointerId)},oe=(b)=>Y(b.pointerId,b.clientX,b.clientY),ae=(b)=>_e(b.pointerId),z=(b)=>{let x=b.touches[0];if(x&&ve(b.target,x.identifier,x.clientX,x.clientY))b.preventDefault()},Z=(b)=>{let x=N.current;if(!x)return;for(let F=0;F<b.touches.length;F++){let D=b.touches[F];if(D.identifier===x.id){b.preventDefault(),Y(D.identifier,D.clientX,D.clientY);return}}},se=(b)=>{for(let x=0;x<b.changedTouches.length;x++)_e(b.changedTouches[x].identifier)},me=(b)=>{if(b.button!==0)return;if(!ve(b.target,-1,b.clientX,b.clientY))return;b.preventDefault();let x=(D)=>Y(-1,D.clientX,D.clientY),F=()=>{window.removeEventListener("mousemove",x),window.removeEventListener("mouseup",F),_e(-1)};window.addEventListener("mousemove",x),window.addEventListener("mouseup",F)},ye=async(b,x)=>{try{let F=await jn(d.current,b,x,4);if(F&&F.ok===!1)l(n("Gagal menggerakkan kamera: {reason}",{reason:n(F.error||k("tidak ada keterangan"))}))}catch(F){let D=F&&F.status?F.message||k("tidak ada keterangan"):k("server tidak bisa dihubungi");l(n("Gagal menggerakkan kamera: {reason}",{reason:n(D)}))}},pe=()=>{let b=K.current;if(!b)return;let x=Math.max(0,500-(performance.now()-de.current));if(K.current=null,G(null),window.clearTimeout(Q.current),x>0)Q.current=window.setTimeout(()=>ye(b,"stop"),x);else ye(b,"stop")},Ee=(b)=>{if(window.clearTimeout(Q.current),K.current===b)return;if(K.current){let x=K.current;K.current=null,G(null),ye(x,"stop")}K.current=b,de.current=performance.now(),G(b),ye(b,"start")};A(()=>{let b=()=>pe();window.addEventListener("blur",b);let x=()=>V(ua()===c.current);return document.addEventListener("fullscreenchange",x),document.addEventListener("webkitfullscreenchange",x),()=>{if(window.removeEventListener("blur",b),document.removeEventListener("fullscreenchange",x),document.removeEventListener("webkitfullscreenchange",x),window.clearTimeout(Q.current),K.current){let F=K.current;K.current=null,ye(F,"stop")}}},[]);let Ue=()=>{if(h)pe();C(!h)},je=()=>{let b=m.current;if(!b||!b.videoWidth)return;let x=document.createElement("canvas");x.width=b.videoWidth,x.height=b.videoHeight;let F=x.getContext("2d");if(!F)return;F.drawImage(b,0,0),x.toBlob((D)=>{if(!D)return;let X=document.createElement("a"),ie=URL.createObjectURL(D),be="download"in HTMLAnchorElement.prototype;if(X.href=ie,X.download=`${d.current}-${Date.now()}.jpg`,!be)X.target="_blank";X.click(),setTimeout(()=>URL.revokeObjectURL(ie),be?1000:1e4)},"image/jpeg",0.9)},Ne=()=>{let b=c.current;if(!b)return;if(ua()===b)Pa();else Ca(b)},He=async()=>{let b=d.current;if(await v({title:n("Hapus kamera {name}?",{name:b}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(b)},$e=(b,x,F)=>Oa`<button
    type="button"
    key=${b}
    data-dir=${b}
    class=${B===b?"active":""}
    aria-label=${x}
    onPointerDown=${(D)=>{D.preventDefault(),D.currentTarget.setPointerCapture(D.pointerId),Ee(b)}}
    onPointerUp=${pe}
    onPointerCancel=${pe}
    onLostPointerCapture=${pe}
    onTouchStart=${Ae?null:(D)=>{D.preventDefault(),Ee(b)}}
    onTouchEnd=${Ae?null:pe}
    onTouchCancel=${Ae?null:pe}
    onMouseDown=${Ae?null:(D)=>{if(D.button!==0)return;if(D.preventDefault(),K.current===b)return;Ee(b);let X=()=>{window.removeEventListener("mouseup",X),pe()};window.addEventListener("mouseup",X)}}
    onKeyDown=${(D)=>{if((D.key==="Enter"||D.key===" ")&&!D.repeat)D.preventDefault(),Ee(b)}}
    onKeyUp=${(D)=>{if(D.key==="Enter"||D.key===" ")pe()}}
    onBlur=${pe}
  >
    <${J} name=${F} />
  </button>`,U="cam"+(ma==="mse"?" mse":"")+(y.s>1?" zoomed":"")+(R?" dragging":"");return Oa`<article class=${U} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${S}
      onPointerDown=${ee}
      onPointerMove=${oe}
      onPointerUp=${ae}
      onPointerCancel=${ae}
      onTouchStart=${Ae?null:z}
      onTouchMove=${Ae?null:Z}
      onTouchEnd=${Ae?null:se}
      onTouchCancel=${Ae?null:se}
      onMouseDown=${Ae?null:me}
    >
      <${Da}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>d.current}
        paused=${s}
        retry=${g}
        style=${`transform:translate(${y.x}px, ${y.y}px) scale(${y.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(b,x,F)=>T({state:b,label:x,msg:F||""})}
      />
      <div class="overlay">
        <div class="ident">
          <button type="button" class="name name-btn" title=${n("Buka detail kamera")} onClick=${()=>r(e.name)}>
            ${e.name}
          </button>
          <span class=${"state "+f.state}>${n(f.label)}</span>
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
            <${J} name="soundOff" />
          </button>
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${je}>
            <${J} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${O?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Ne}
          >
            <${J} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(f.msg?" show":"")}>
        <span class="msg-text">${n(f.msg)}</span>
        <button type="button" class="retry" hidden=${f.state!=="error"} onClick=${()=>M(g+1)}>
          ${n("Coba lagi")}
        </button>
      </div>
    </div>
    <div class="cam-bar">
      <div class="zoomctl" role="group" aria-label=${n("Zoom digital")}>
        <button type="button" class="zout" aria-label=${n("Perkecil")} title=${n("Perkecil")} onClick=${()=>re(y.s-0.25)}>
          <${J} name="minus" />
        </button>
        <button
          type="button"
          class="zlabel"
          aria-label="Reset zoom"
          title=${n("Reset zoom ke 1.0x")}
          onClick=${()=>re(1)}
        >
          ${y.s.toFixed(1)}x
        </button>
        <button type="button" class="zin" aria-label=${n("Perbesar")} title=${n("Perbesar")} onClick=${()=>re(y.s+0.25)}>
          <${J} name="plus" />
        </button>
      </div>
      <div class="bar-right">
        <button type="button" class="btn detail" onClick=${()=>r(e.name)}>
          <${J} name="detail" /><span>${n("Detail")}</span>
        </button>
        ${a&&Oa`<button type="button" class="btn ptz-toggle" aria-expanded=${String(h)} onClick=${Ue}>
          <${J} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>o(e.name)}>
          <${J} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${He}>
          <${J} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&Oa`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!h}>
        ${t&&$e("up-left",n("Kiri atas"),"upLeft")}
        ${$e("up",n("Atas"),"up")}
        ${t&&$e("up-right",n("Kanan atas"),"upRight")}
        ${$e("left",n("Kiri"),"left")}
        ${$e("right",n("Kanan"),"right")}
        ${t&&$e("down-left",n("Kiri bawah"),"downLeft")}
        ${$e("down",n("Bawah"),"down")}
        ${t&&$e("down-right",n("Kanan bawah"),"downRight")}
      </div>`}
    </div>
  </article>`}var pt=W.bind(q),Wn=[{value:"",label:k("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function qn(e){if(!e)return k("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return k("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function Jn({mode:e,editName:a,editMeta:t,prefill:i,streams:s,onClose:r,onSaved:o,onRenamed:u}){let{toast:l}=he(ce),v=e==="edit"?a||"":"",[c,S]=p({name:v,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,d]=p(e==="edit"&&t?t.vendor:""),[f,T]=p({}),[g,M]=p(!1),[_,E]=p(null),[y,P]=p(0),[R,L]=p(!1),[h,C]=p(""),[B,G]=p("preview-state"),[O,V]=p({state:"",label:"",msg:""}),[N,K]=p(!1),[de,Q]=p(!1),[fe,re]=p({text:"",ok:!0}),ve=H(e==="add"&&i&&i.xaddr?i.xaddr:""),Y=H(null);Y.current=_;let _e=H(null),ee=H(null),oe=H({});oe.current.name=_e.current;let ae=(U,b)=>(x)=>{if(oe.current[U]=x,b)b.current=x};A(()=>{if(_e.current){if(_e.current.focus(),v)_e.current.select()}return()=>{if(Y.current&&Y.current.name)ut(Y.current.name)}},[]);let z=(U)=>{T((b)=>{if(!(U in b))return b;let x=Object.assign({},b);return delete x[U],x})},Z=(U)=>{if(U&&Y.current&&Y.current.name)ut(Y.current.name);E(null),L(!1),C(""),G("preview-state"),V({state:"",label:"",msg:""})},se=(U,b)=>{if(S((x)=>{let F=Object.assign({},x);return F[U]=b,F}),z(U),Y.current)Z(!0)},me=(U)=>{if(d(U),z("vendor"),U!=="ezviz")S((b)=>Object.assign({},b,{serial:""}));if(Y.current)Z(!0)},ye=(U)=>{let b={},x=c.name.trim();if(U){let Re=qn(x);if(Re)b.name=Re}let F=c.ip.trim(),D=c.url.trim(),X=c.serial.trim();if(X&&!/^[A-Za-z0-9_-]{4,64}$/.test(X))b.serial=k("Nomor seri tidak valid.");if(X&&!m)b.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",be="";if(D.indexOf("rtsp://")===0||D.indexOf("rtsps://")===0)ie=D;else if(D.indexOf("/")===0)be=D;else if(D)b.url=k("Alamat video harus diawali rtsp:// atau /.");if(!F&&!ie&&!ve.current&&!b.url)b.ip=k("Isi IP kamera atau alamat video kamera.");if(Object.keys(b).length)return{errors:b};return{errors:b,body:{name:x,ip:F,user:c.user,pass:c.pass,url:ie,path:be,xaddr:ve.current,vendor:m,serial:X}}},pe=(U)=>{T(U);let b=Object.keys(U)[0];if(b){let x=oe.current[b];if(x&&x.focus)x.focus()}},Ee=async()=>{re({text:"",ok:!0}),T({});let U=ye(!1);if(Object.keys(U.errors).length){pe(U.errors);return}let b=c.name.trim()||"preview",x=Object.assign({},U.body,{name:b});Z(!0),K(!0),L(!0),C("Menguji koneksi…"),G("preview-state");try{let F=await xn(x),D={name:F.preview,brand:F.brand||"",model:F.model||""};Y.current=D,E(D),P((ie)=>ie+1);let X=[D.brand,D.model].filter(Boolean).join(" ");C(X?n("Terhubung: {camera}",{camera:X}):n("Terhubung. Menunggu video…"))}catch(F){G("preview-state error"),C(F.message||k("Gagal menghubungkan."))}finally{K(!1)}},Ue=(U,b,x)=>{if(V({state:U,label:b,msg:x||""}),U==="live"){let F=Y.current,D=F?[F.brand,F.model].filter(Boolean).join(" "):"";G("preview-state ok"),C(D?n("Terhubung: {camera}",{camera:D}):n("Langsung"))}else if(U==="error")G("preview-state error"),C(x||k("Gagal menghubungkan."))},je=async(U)=>{U.preventDefault(),re({text:"",ok:!0});let b=c.name.trim();if(v){let X=qn(b);if(X){pe({name:X});return}let ie=c.serial.trim(),be={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))be.serial=k("Nomor seri tidak valid.");if(ie&&!m)be.vendor=k("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(be).length){pe(be);return}let Re=m!==(t?.vendor||"")||ie!==(t?.serial||"");if(b===v&&!Re){r();return}Q(!0);try{await Mn(v,b,m,ie);let Fe=v;r(),l(b===v?n("Kamera {name} diperbarui",{name:b}):n("Kamera {old} diubah menjadi {name}",{old:Fe,name:b})),u(Fe,b)}catch(Fe){re({text:Fe.message||k("Gagal menyimpan."),ok:!1})}finally{Q(!1)}return}T({});let x=ye(!0);if(Object.keys(x.errors).length){pe(x.errors);return}Q(!0);let F=Y.current?Object.assign({},x.body,{preview:Y.current.name}):x.body,D=c.record;try{let X=await En(F),ie=[X.brand,X.model].filter(Boolean).join(" "),be="";try{await Na(Object.keys(s),b,D)}catch(Re){be=Re.message||k("tidak ada keterangan")}if(Z(!0),r(),o(b),l(ie?n("Kamera {name} ditambahkan ({camera})",{name:b,camera:ie}):n("Kamera {name} ditambahkan",{name:b})),be)l(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(be)}))}catch(X){if(B.indexOf("error")>=0)C(""),G("preview-state"),L(!1),E(null);re({text:X.message||k("Gagal menyimpan."),ok:!1})}finally{Q(!1)}},Ne=m==="ezviz",He=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(Wn.find((U)=>U.value===m)||{label:m}).label}):"",$e=(U)=>pt`<span class="field-error" data-error-for=${U} hidden=${!f[U]}>${n(f[U]||"")}</span>`;return pt`<${De} onClose=${()=>{Z(!0),r()}} labelledBy="addTitle">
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
            class=${f.name?"invalid":null}
            value=${c.name}
            onInput=${(U)=>se("name",U.currentTarget.value)}
          />
          ${$e("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${Ma}
            value=${m}
            options=${Wn.map((U)=>({value:U.value,label:n(U.label)}))}
            invalid=${!!f.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${me}
          />
          <span class="field-hint" id="vendorHint" hidden=${!He}>${He}</span>
          ${$e("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ne}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${ae("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${f.serial?"invalid":null}
            value=${c.serial}
            onInput=${(U)=>se("serial",U.currentTarget.value)}
          />
          <span class="field-hint">
            ${n("Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.")}
          </span>
          ${$e("serial")}
        </label>
        <label class="wide">
          <span>${n("IP kamera")}<span class="req" aria-hidden="true">*</span></span>
          <input
            ref=${ae("ip")}
            name="ip"
            inputmode="decimal"
            placeholder="192.168.110.20"
            autocomplete="off"
            class=${f.ip?"invalid":null}
            value=${c.ip}
            onInput=${(U)=>se("ip",U.currentTarget.value)}
          />
          ${$e("ip")}
        </label>
        <label>
          ${n("Nama pengguna")}
          <input
            ref=${ae("user")}
            name="user"
            autocomplete="off"
            value=${c.user}
            onInput=${(U)=>se("user",U.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${ae("pass")}
              name="pass"
              type=${g?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(U)=>se("pass",U.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(g)}
              title=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{M(!g),window.setTimeout(()=>{if(oe.current.pass)oe.current.pass.focus()},0)}}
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
            class=${f.url?"invalid":null}
            value=${c.url}
            onInput=${(U)=>se("url",U.currentTarget.value)}
          />
          ${$e("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(U)=>S((b)=>Object.assign({},b,{record:U.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!R}>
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
            <span class=${"state "+O.state} hidden=${!O.label}>${n(O.label)}</span>
            <div class=${"msg"+(O.msg?" show":"")}>
              <span class="msg-text">${n(O.msg)}</span>
              <button type="button" class="retry" hidden=${O.state!=="error"} onClick=${Ee}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${B} role="status" aria-live="polite">${n(h)}</p>
      </div>
      <p id="addResult" class=${"result "+(fe.ok?"ok":"error")} role="status" hidden=${!fe.text}>
        ${n(fe.text)}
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
        <button id="addTest" type="button" class="btn" disabled=${N} onClick=${Ee}>
          ${N?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${de}>
          ${de?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Qe=W.bind(q);function ja({segments:e,loading:a,error:t,activeId:i,showCamera:s,onPick:r}){if(a)return Qe`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return Qe`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return Qe`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;return Qe`<ul class="rec-list">
    ${e.map((o)=>Qe`<li key=${o.id} class=${i===o.id?"rec-active":""}>
        <button
          type="button"
          class=${"rec-item"+(i===o.id?" active":"")}
          onClick=${()=>r(o)}
        >
           ${s&&Qe`<span class="rec-cam" title=${o.camera}>${o.camera}</span>`}
           <span class="rec-when">
             <span class="rec-range">${Be(o.startedAt)}–${Be(o.endedAt)}</span>
             <span class="rec-size">${Pe(o.bytes)}</span>
           </span>
        </button>
        <a class="rec-dl" href=${`/api/recordings/file?id=${o.id}&dl=1`}>${n("Unduh")}</a>
      </li>`)}
  </ul>`}var gt=W.bind(q),Ha="PointerEvent"in window;function Zn(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Fa({src:e,label:a,variant:t,onBackLive:i,onClose:s,toast:r}){let o=H(null),u=H(null),l=H(null),v=H(!1),[c,S]=p(!1),[m,d]=p(!1),[f,T]=p({text:"0:00 / 0:00",seek:0}),g=H(r);g.current=r,A(()=>{let h=u.current;if(!h||!e)return;h.muted=!1,d(!1),h.src=e,v.current=!1,T({text:"0:00 / 0:00",seek:0}),h.play().catch(()=>{});let C=()=>S(!h.paused),B=()=>d(h.muted),G=()=>{let V=`${Zn(h.currentTime)} / ${Zn(h.duration)}`;if(!v.current&&Number.isFinite(h.duration)&&h.duration>0){let N=Math.round(h.currentTime/h.duration*1000);T({text:V,seek:N})}else T((N)=>({text:V,seek:N.seek}))},O=()=>{let V=h.error&&h.error.code;if(V&&g.current)g.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:V}))};return h.addEventListener("play",C),h.addEventListener("pause",C),h.addEventListener("timeupdate",G),h.addEventListener("loadedmetadata",G),h.addEventListener("durationchange",G),h.addEventListener("volumechange",B),h.addEventListener("error",O),C(),B(),G(),()=>{h.removeEventListener("play",C),h.removeEventListener("pause",C),h.removeEventListener("timeupdate",G),h.removeEventListener("loadedmetadata",G),h.removeEventListener("durationchange",G),h.removeEventListener("volumechange",B),h.removeEventListener("error",O),h.pause(),h.removeAttribute("src"),h.load()}},[e]);let M=()=>{let h=u.current;if(!h)return;if(h.paused)h.play().catch(()=>{});else h.pause()},_=()=>{let h=u.current;if(!h)return;h.muted=!h.muted,d(h.muted)},E=()=>{if(ua()){Pa();return}let h=o.current&&o.current.closest(".cam-playback")||o.current;if(h)Ca(h)},y=()=>{v.current=!0},P=(h)=>{let C=u.current,B=Number(h.currentTarget.value);if(T((G)=>({text:G.text,seek:B})),C&&Number.isFinite(C.duration)&&C.duration>0)C.currentTime=B/1000*C.duration},R=()=>{v.current=!1},L=gt`<input
    ref=${l}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(f.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${y}
    onInput=${P}
    onPointerUp=${R}
    onPointerCancel=${R}
    onTouchStart=${Ha?null:y}
    onTouchEnd=${Ha?null:R}
    onTouchCancel=${Ha?null:R}
    onMouseDown=${Ha?null:()=>{y();let h=()=>{window.removeEventListener("mouseup",h),R()};window.addEventListener("mouseup",h)}}
    onBlur=${R}
  />`;if(t==="cam")return gt`<div class="cam-playback player" ref=${o}>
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
            <button type="button" class="iconbtn pfull" aria-label=${n("Layar penuh")} onClick=${E}>
              <${J} name="full" />
            </button>
          </div>
        </div>
      </div>
      <div class="cam-bar pb-bar">
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${M}>
          <${J} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${f.text}</span>
        ${L}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return gt`<div class="player" ref=${o}>
    <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${M}>
        <${J} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${f.text}</span>
      ${L}
      <button
        type="button"
        class="pbtn pmute"
        aria-label=${m?n("Nyalakan suara"):n("Bisukan")}
        onClick=${_}
      >
        <${J} name=${m?"mute":"vol"} />
      </button>
      <button type="button" class="pbtn pfull" aria-label=${n("Layar penuh")} onClick=${E}>
        <${J} name="full" />
      </button>
    </div>
  </div>`}var ht=W.bind(q);function Yn({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:s,initialDate:r="",recStatus:o,refreshStatus:u,recVersion:l,onBack:v,onEdit:c,onDelete:S}){let{toast:m}=he(ce),[d,f]=p(r||Ce()),[T,g]=p([]),[M,_]=p(!0),[E,y]=p(""),[P,R]=p(null),[L,h]=p(null),C=H(null);A(()=>{f(r||Ce())},[r]),A(()=>{let ee=`#/cam/${e.name}?date=${encodeURIComponent(d||Ce())}`;if(location.hash!==ee)history.replaceState(null,"",ee)},[e.name,d]);let B=o&&o.cameras?o.cameras[e.name]:void 0,G=!!B&&B.state==="recording",O=!o||!o.settings?!0:o.settings.cameras===null||o.settings.cameras.indexOf(e.name)>=0,[V,N]=p(O);A(()=>{N(O)},[O,e.name]);let K=!!(o&&o.cameras),de=!1,Q="",fe="rec-note";if(K)if(B&&B.state==="recording")de=!1;else if(B&&B.state==="connecting")de=!0,Q=n("Menghubungkan perekam…");else if(B&&B.state==="error")de=!0,Q=n("Rekaman gagal: {reason}",{reason:n(B.error||k("tidak ada keterangan"))}),fe="rec-note error";else de=!0,Q=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");A(()=>{let ee=!0,oe=async(z=!1)=>{if(!z)_(!0),y("");try{let Z=await Aa(e.name,d||Ce());if(!ee)return;g(Z.segments||[])}catch(Z){if(!ee||z)return;g([]),y(Z.message||k("tidak ada keterangan"))}finally{if(ee&&!z)_(!1)}};oe();let ae=Xe(()=>{oe(!0)});return()=>{ee=!1,ae()}},[e.name,d,l]),A(()=>{if(B&&B.state==="connecting"){let ee=setTimeout(()=>u(),1000);return()=>clearTimeout(ee)}},[o,e.name]),A(()=>{if(L&&C.current){let ee=C.current.getBoundingClientRect(),oe=window.innerHeight||document.documentElement.clientHeight,ae=0;if(ee.top<0)ae=ee.top;else if(ee.bottom>oe)ae=Math.min(ee.bottom-oe,ee.top);if(ae)window.scrollBy(0,ae)}},[L]);let re=(ee)=>{h(null),R(null),f(ee)},ve=(ee)=>{R(ee.id),h(ee)},Y=()=>{h(null),R(null),u()},_e=async(ee)=>{let oe=ee.currentTarget.checked;N(oe);try{await Na(s,e.name,oe),m(n(oe?k("Rekaman {name} diaktifkan"):k("Rekaman {name} dimatikan"),{name:e.name})),u(),setTimeout(()=>u(),1500)}catch(ae){N(!oe),m(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(ae.message||k("tidak ada keterangan"))}))}};return ht`<section id="cameraPage" class="camera-page">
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
        <div id="camPageTile" hidden=${!!L}>
          ${!L&&ht`<${Ua}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${G}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${c}
            onDelete=${S}
          />`}
        </div>
        ${L&&ht`<div ref=${C}>
          <${Fa}
            key=${L.id}
            src=${Ia(L.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:Be(L.startedAt),to:Be(L.endedAt)})}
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
            <${Ra} value=${d} ariaLabel=${n("Pilih tanggal")} onChange=${re} />
          </div>
        </div>
        <p id="camRecNote" class=${fe} hidden=${!de}>${Q}</p>
        <${ja}
          segments=${T}
          loading=${M}
          error=${E}
          activeId=${P}
          showCamera=${!1}
          onPick=${ve}
        />
      </div>
    </div>
  </section>`}var ft=W.bind(q);function Xn({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",recVersion:s,onBack:r,onOpenSettings:o}){let{toast:u}=he(ce),[l,v]=p(t),[c,S]=p(i||Ce()),[m,d]=p([]),[f,T]=p(!0),[g,M]=p(""),[_,E]=p(null),[y,P]=p(null),R=[{value:"",label:n("Semua kamera")}].concat(e.map((C)=>({value:C,label:C}))),L=e.join("|");A(()=>{v(t)},[t]),A(()=>{S(i||Ce())},[i]),A(()=>{if(!a||!l)return;if(e.indexOf(l)<0)v("")},[a,L,l]),A(()=>{let C=new URLSearchParams;if(l)C.set("camera",l);C.set("date",c||Ce());let B=`#/rekaman?${C.toString()}`;if(location.hash!==B)history.replaceState(null,"",B)},[l,c]),A(()=>{P(null),E(null);let C=!0,B=async(O=!1)=>{if(!O)T(!0),M("");try{let V=await Aa(l,c||Ce());if(!C)return;d(V.segments||[])}catch(V){if(!C||O)return;d([]),M(V.message||k("tidak ada keterangan"))}finally{if(C&&!O)T(!1)}};B();let G=Xe(()=>{B(!0)});return()=>{C=!1,G()}},[l,c,s]);let h=(C)=>{E(C.id),P(C)};return ft`<section id="recordingsPage" class="camera-page recordings-page">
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
            <${Ma} value=${l} options=${R} ariaLabel=${n("Kamera")} onChange=${v} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${Ra} value=${c} ariaLabel=${n("Pilih tanggal")} onChange=${S} />
          </div>
        </div>
        <${ja}
          segments=${m}
          loading=${f}
          error=${g}
          activeId=${_}
          showCamera=${!l}
          onPick=${h}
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
                  onClick=${()=>{P(null),E(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Fa}
                key=${y.id}
                src=${Ia(y.id,!1)}
                variant="page"
                toast=${u}
              />`:ft`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var Ga=W.bind(q),Qn={status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function er({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:s,statusError:r,devices:o,scanning:u}=e;return Ga`<${De} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(s)}</p>
    <ul class="device-list">
      ${o.map((l)=>{let v=[l.onvif||l.ports&&l.ports.indexOf(8899)>=0?"ONVIF":"RTSP",l.ports&&l.ports.length?`port ${l.ports.join(", ")}`:""].filter(Boolean).join(", ");return Ga`<li class="device" key=${l.ip}>
          <div class="device-info">
            <span class="device-ip">${l.ip}</span>
            <span class="device-meta">${v}</span>
          </div>
          ${l.existing?Ga`<span class="badge">${n("Sudah ditambahkan ({name})",{name:l.existing})}</span>`:Ga`<button
                type="button"
                class="btn"
                onClick=${()=>i({ip:l.ip,xaddr:l.onvif?l.xaddr:""})}
              >
                ${n("Tambah")}
              </button>`}
        </li>`})}
    </ul>
    <div class="dialog-actions">
      <button type="button" class="btn" disabled=${u} onClick=${a}>${n("Pindai ulang")}</button>
      <button type="button" class="btn primary" onClick=${t}>${n("Tutup")}</button>
    </div>
  <//>`}var qe=W.bind(q);function ar({initialPath:e,onClose:a,onChoose:t}){let[i,s]=p(""),[r,o]=p(null),[u,l]=p([]),[v,c]=p([]),[S,m]=p(""),[d,f]=p(""),[T,g]=p(""),[M,_]=p(!1),[E,y]=p(!0),P=async(h)=>{g(""),_(!1),y(!0);try{let C=await Gn(h||"");s(C.path),o(C.parent),m(C.path),c(C.shortcuts||[]),l(C.dirs||[]),f("")}catch(C){l([]),g(C.message||k("Gagal membuka folder.")),_(!0)}finally{y(!1)}};A(()=>{P(e||"")},[]);let R=async()=>{let h=d.trim();if(!h){g(k("Nama folder belum diisi.")),_(!0);return}try{let C=await Kn(i,h);await P(C.path)}catch(C){g(C.message||k("Gagal membuat folder.")),_(!0)}},L=(h,C,B)=>qe`<li key=${h}>
      <button type="button" onClick=${C}>
        <span>${h}</span>
        ${B&&qe`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return qe`<${De} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(h)=>{h.preventDefault(),P(S.trim())}}
    >
      <input
        value=${S}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(h)=>m(h.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${v.map((h)=>qe`<button key=${h.path} type="button" class="btn" onClick=${()=>P(h.path)}>${h.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${E?qe`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:qe`
            ${r?L("..",()=>P(r)):null}
            ${u.map((h)=>L(h.name,()=>P(h.path),!h.writable))}
            ${!r&&!u.length?qe`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
          `}
    </ul>
    <div class="dir-new">
      <input
        value=${d}
        placeholder=${n("Nama folder baru")}
        autocomplete="off"
        aria-label=${n("Nama folder baru")}
        onInput=${(h)=>f(h.currentTarget.value)}
      />
      <button type="button" class="btn" onClick=${R}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(M?" error":"")} role="status" aria-live="polite">${n(T)}</p>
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
  <//>`}var Me=W.bind(q),jr=536870912,Hr=6;function tr({streams:e,version:a}){let{toast:t,askConfirm:i}=he(ce),[s,r]=p(""),[o,u]=p(0),[l,v]=p(null),[c,S]=p("");A(()=>{let R=!0,L=()=>On().then((C)=>{if(!R)return;v(C),S("")}).catch((C)=>{if(R)S(C.message||k("Gagal memuat pemakaian penyimpanan."))});L();let h=Xe(L);return()=>{R=!1,h()}},[a,o]);let m=async(R,L)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:R}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Pe(L)}),ok:n("Hapus rekaman")}))return;r(R);try{await Un(R),t(n("Rekaman {name} dihapus",{name:R}))}catch(C){t(n("Gagal menghapus rekaman: {reason}",{reason:n(C.message||k("tidak ada keterangan"))}))}finally{r(""),u((C)=>C+1)}};if(!l&&!c)return null;let d=l?l.totalBytes:0,f=l?l.limitBytes:0,T=`${Math.round(f/1e9)} GB`,g=Math.max(0,f-d),M=l&&l.disk?Math.max(0,l.disk.free-jr):g,_=Math.min(g,M),E=f>0?d/f*100:0,y=d>0&&E<1?"<1%":`${Math.min(100,Math.round(E))}%`,P=(R)=>`usage-c${R%Hr}`;return Me`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Me`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${l&&Me`<div class="usage-body">
      <p class="usage-total">
        <strong>${Pe(d)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:T,percent:y})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${l.cameras.map((R,L)=>Me`<span
            key=${R.name}
            class=${P(L)}
            style=${`width:${f>0?Math.min(100,R.bytes/f*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${l.cameras.map((R,L)=>Me`<li key=${R.name}>
            <i class=${"usage-dot "+P(L)}></i>
            <span class="usage-name">
              ${e.indexOf(R.name)>=0?n("Rekaman {name}",{name:R.name}):n("Rekaman {name} (kamera sudah dihapus)",{name:R.name})}
            </span>
            ${e.indexOf(R.name)<0&&Me`<button type="button" class="usage-clean" disabled=${!!s} onClick=${()=>m(R.name,R.bytes)}>
              ${s===R.name?n("Menghapus…"):n("Hapus rekaman")}
            </button>`}
            <span class="usage-size">${Pe(R.bytes)}</span>
          </li>`)}
        ${l.folderOk&&Me`<li key="left">
          <i class="usage-dot"></i>
          <span class="usage-name">${n("Ruang tersisa untuk rekaman")}</span>
          <span class="usage-size">${Pe(_)}</span>
        </li>`}
      </ul>
      ${l.folderOk&&Me`<p class="usage-note">${n("Rekaman terlama otomatis dihapus saat penyimpanan penuh.")}</p>`}
      ${l.disk&&Me`<p class="usage-note">
        ${n("Disk tempat rekaman: {free} kosong dari kapasitas {total}.",{free:Pe(l.disk.free),total:Pe(l.disk.total)})}
        ${M<g&&Me` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:T})}`}
      </p>`}
      ${!l.folderOk&&Me`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var Ka=W.bind(q);function nr({streams:e,onSaved:a}){let{toast:t}=he(ce),[i,s]=p(""),[r,o]=p("7"),[u,l]=p("30"),[v,c]=p("1"),[S,m]=p(new Set(e)),[d,f]=p(!0),[T,g]=p(!0),[M,_]=p(""),[E,y]=p(!1),[P,R]=p(!1),[L,h]=p(!1),[C,B]=p(0),G=e.join("|");A(()=>{let N=!0;return ct().then((K)=>{if(!N)return;s(K.dir||""),o(String(K.maxDays||7)),l(String(K.maxGB||30)),c(String(K.segmentMinutes||1)),f(K.cameras===null),m(new Set(K.cameras===null?e:K.cameras||[]))}).catch((K)=>{if(!N)return;_(K.message||k("Gagal memuat setelan rekaman.")),y(!0)}).finally(()=>{if(N)g(!1)}),()=>{N=!1}},[]),A(()=>{if(!d)return;m(new Set(G?G.split("|"):[]))},[G,d]);let O=(N,K)=>{f(!1),m((de)=>{let Q=new Set(de);if(K)Q.add(N);else Q.delete(N);return Q})},V=async()=>{_(""),y(!1);let N=e.every((K)=>S.has(K))?null:Array.from(S);R(!0);try{await mt({dir:i.trim(),maxDays:Number(r),maxGB:Number(u),segmentMinutes:Number(v),cameras:N}),t(n("Setelan rekaman disimpan")),B((K)=>K+1),a()}catch(K){_(K.message||k("Gagal menyimpan setelan rekaman.")),y(!0)}finally{R(!1)}};return Ka`<section id="recSettingsPage" class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Setelan rekaman")}</h2>
        <span class="page-sub">${n("Folder, retensi, durasi segmen, dan kamera yang direkam")}</span>
      </div>
    </div>
    <${tr} streams=${e} version=${C} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${T||P} onClick=${()=>h(!0)}>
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
            onInput=${(N)=>o(N.currentTarget.value)}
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
            onInput=${(N)=>l(N.currentTarget.value)}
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
          ${e.map((N)=>Ka`<label key=${N}>
              <input
                type="checkbox"
                value=${N}
                checked=${S.has(N)}
                onChange=${(K)=>O(N,K.currentTarget.checked)}
              />
              ${N}
            </label>`)}
          ${!e.length&&Ka`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(E?" error":"")} role="status" aria-live="polite">${n(M)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${T||P} onClick=${V}>
          ${P?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${L&&Ka`<${ar}
      initialPath=${i}
      onClose=${()=>h(!1)}
      onChoose=${(N)=>s(N)}
    />`}
  </section>`}var Fr=W.bind(q);function rr({hasPassword:e,onClose:a,onSaved:t}){let{toast:i}=he(ce),[s,r]=p(""),[o,u]=p(""),[l,v]=p(""),[c,S]=p(""),[m,d]=p(!0),[f,T]=p(!1),[g,M]=p(!1),_=async(E)=>{if(E.preventDefault(),S(""),e&&!g&&!s){S(k("Kata sandi saat ini belum diisi.")),d(!1);return}if(o.length<6){S(k("Kata sandi minimal 6 karakter.")),d(!1);return}if(o!==l){S(k("Kata sandi baru tidak sama.")),d(!1);return}T(!0);try{await Tn(g?"":s,o,g),a(),i(n("Kata sandi diperbarui")),t()}catch(y){S(y.message||k("Gagal menyimpan.")),d(!1)}finally{T(!1)}};return Fr`<${De} onClose=${a} labelledBy="passTitle">
    <div class="dialog-head">
      <h2 id="passTitle">${e?n("Ubah kata sandi"):n("Buat kata sandi")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form id="passForm" novalidate onSubmit=${_}>
      <div class="form-grid pass-grid">
        <label class="wide" hidden=${!e||g}>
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
          <button type="button" class="pass-reset-link" onClick=${()=>{M(!g),S("")}}>
            ${g?n("Pakai kata sandi lama"):n("Lupa kata sandi lama?")}
          </button>
          <span class="pass-reset-note" hidden=${!g}>${n("Mode reset — kata sandi lama tidak perlu diisi.")}</span>
        </div>
        <label class="wide">
          ${n("Kata sandi baru")}
          <input
            name="password"
            type="password"
            autocomplete="new-password"
            required
            value=${o}
            onInput=${(E)=>u(E.currentTarget.value)}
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
            onInput=${(E)=>v(E.currentTarget.value)}
          />
        </label>
      </div>
      <p class="hint">${n("Dipakai saat membuka Sawang dari tunnel.")}</p>
      <p id="passMsg" class=${"result "+(m?"ok":"error")} role="status" hidden=${!c}>${n(c)}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" onClick=${a}>${n("Batal")}</button>
        <button type="submit" class="btn primary" disabled=${f}>
          ${f?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>
  <//>`}var Ie=W.bind(q),Gr=[{label:k("Kertas"),value:""},{label:k("Hangat"),value:"#F5F0E6"},{label:k("Sejuk"),value:"#EDF3F8"},{label:k("Mawar"),value:"#F7EEF1"},{label:k("Gelap"),value:"#1F2933"}],bt=/^#[0-9A-Fa-f]{6}$/;function ir({branding:e,contentOnly:a}){let t=xe(e);return Ie`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${mn(t)}
    aria-hidden="true"
  ></div>`}function or({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=he(ce),s=xe(e),[r,o]=p(s.name),[u,l]=p(s.label),[v,c]=p(s.backgroundColor),[S,m]=p({}),[d,f]=p(""),[T,g]=p(!1),[M,_]=p(!1),[E,y]=p(null),[P,R]=p(""),[L,h]=p(""),[C,B]=p(!1),G=H(null),O=H("");A(()=>{if(o(s.name),l(s.label),c(s.backgroundColor),m({}),f(""),g(!1),y(null),R(""),h(""),B(!1),O.current)URL.revokeObjectURL(O.current),O.current=""},[s.name,s.label,s.backgroundColor,s.hasImage,s.imageVersion]),A(()=>()=>{if(O.current)URL.revokeObjectURL(O.current)},[]);let V=s.hasImage&&!C,N=L||(V?it(s):""),K=bt.test(v.trim())?v.trim().toUpperCase():Ye,de=`--brand-preview-color:${K};${N?`--brand-preview-image:url("${N}")`:""}`,Q=(z)=>m((Z)=>Z[z]?Object.assign({},Z,{[z]:""}):Z),fe=()=>{let z={},Z=r.trim(),se=u.trim(),me=v.trim().toUpperCase();if(!Z)z.name=k("Nama aplikasi wajib diisi.");else if(Array.from(Z).length>nt)z.name=k("Nama aplikasi maksimal 24 karakter.");if(Array.from(se).length>rt)z.label=k("Label lokasi maksimal 40 karakter.");if(me&&!bt.test(me))z.color=k("Warna latar harus format #RRGGBB.");return z},re=()=>{if(O.current)URL.revokeObjectURL(O.current),O.current=""},ve=async(z)=>{let Z=z.currentTarget,se=Z.files&&Z.files[0];if(Z.value="",!se)return;Q("image");try{let me=await gn(se,bt.test(v.trim())?v.trim():Ye);re();let ye=URL.createObjectURL(me);O.current=ye,y(me),R(se.name),h(ye),B(!1)}catch(me){m((ye)=>Object.assign({},ye,{image:me.message||k("Gambar gagal diproses.")}))}},Y=()=>{if(re(),y(null),R(""),h(""),s.hasImage)B(!0);Q("image")},_e=async()=>{let z=fe();if(m(z),Object.keys(z).some((Z)=>z[Z]))return;_(!0),f(""),g(!1);try{if(E)await In(E,E.type||"image/jpeg");else if(C&&s.hasImage)await An();let Z=await Bn({name:r.trim(),label:u.trim(),backgroundColor:v.trim().toUpperCase()});re(),y(null),R(""),h(""),B(!1),a(Z),t(n("Tampilan disimpan"))}catch(Z){f(Z.message||k("Gagal menyimpan tampilan.")),g(!0)}finally{_(!1)}},ee=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),f(""),g(!1);try{let Z=await Dn();re(),y(null),R(""),h(""),B(!1),a(Z),t(n("Tampilan dikembalikan ke default"))}catch(Z){f(Z.message||k("Gagal mengembalikan tampilan.")),g(!0)}finally{_(!1)}},oe=r.trim()||"Sawang",ae=u.trim();return Ie`<section id="brandingPage" class="camera-page branding-page">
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
            class=${S.name?"invalid":""}
            value=${r}
            onInput=${(z)=>{o(z.currentTarget.value),Q("name")}}
          />
          ${S.name&&Ie`<span class="field-error" role="alert">${n(S.name)}</span>`}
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
            class=${S.label?"invalid":""}
            value=${u}
            onInput=${(z)=>{l(z.currentTarget.value),Q("label")}}
          />
          ${S.label&&Ie`<span class="field-error" role="alert">${n(S.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${Gr.map((z)=>Ie`<button
                key=${z.value||"default"}
                type="button"
                class=${"brand-swatch"+(v.trim().toUpperCase()===z.value?" active":"")}
                style=${`background:${z.value||Ye};color:${z.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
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
            class=${S.color?"invalid":""}
            value=${v}
            onInput=${(z)=>{c(z.currentTarget.value),Q("color")}}
          />
          ${S.color&&Ie`<span class="field-error" role="alert">${n(S.color)}</span>`}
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
            onChange=${ve}
          />
          <div class="brand-image-row">
            <button type="button" class="btn" disabled=${M} onClick=${()=>G.current&&G.current.click()}>
              ${N?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${N&&Ie`<button type="button" class="btn del" disabled=${M} onClick=${Y}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${P||(V?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${S.image&&Ie`<span class="field-error" role="alert">${n(S.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(T?" error":"")} role="status" aria-live="polite">${n(d)}</p>
        <div class="brand-actions">
          <button type="button" class="btn primary" disabled=${M} onClick=${_e}>
            ${M?n("Menyimpan…"):n("Simpan perubahan")}
          </button>
        </div>
      </div>
      <div class="brand-panel brand-preview-panel">
        <h3>${n("Pratinjau")}</h3>
        <div class=${"brand-preview"+(N?" has-image":"")} style=${de}>
          <div class="brand-preview-mock">
            <div class="brand-preview-top">
              <span class="brand-preview-brand">
                <${J} name="brand" />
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
  </section>`}var kt=W.bind(q),Kr=[k("Unduh pembaruan"),k("Periksa berkas"),k("Pasang")],Vr=60000;function sr({status:e,done:a}){let t=a?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,s=e.progress||0,r=i?Math.min(100,Math.round(s/i*100)):0,[o,u]=p(!1);A(()=>{if(u(!1),t!==2)return;let S=window.setTimeout(()=>u(!0),Vr);return()=>window.clearTimeout(S)},[t]);let l=e.latest,v=[n("Mengunduh {version}",{version:l}),n("Memeriksa {version}",{version:l}),n("Memasang {version}",{version:l}),n("{version} terpasang",{version:l})][t],c=[i?n("{done} dari {total}",{done:Pe(s),total:Pe(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),o?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][t];return kt`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${v}</span>
      ${t===0&&i?kt`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${Kr.map((S,m)=>{let d=m<t?"done":m===t?"active":"",f=m===0&&t===0&&i>0;return kt`<li key=${S} class=${d} aria-current=${d==="active"?"step":null}>
          <span
            class=${"upd-track"+(d==="active"&&!f?" busy":"")}
            role=${f?"progressbar":null}
            aria-valuemin=${f?0:null}
            aria-valuemax=${f?100:null}
            aria-valuenow=${f?r:null}
            aria-label=${f?n(S):null}
          ><span style=${f?`width:${r}%`:null}></span></span>
          <span class="upd-step">${d==="done"?"✓ ":""}${n(S)}</span>
        </li>`})}
    </ol>
  </div>`}var vt=W.bind(q);function lr(){let[e,a]=p(!1),[t,i]=p(!1),[s,r]=p(!1),[o,u]=p("");A(()=>{Vn().then((v)=>{a(!!v.supported),i(!!v.open)}).catch(()=>{})},[]);let l=async()=>{r(!0),u("");try{await zn(),i(!0)}catch(v){u(v.message||k("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{r(!1)}};if(!e)return null;return vt`<div id="adbPanel" class="settings-panel adb-panel">
    <div class="upd-row">
      <div class="upd-info">
        <span class="upd-title">${n("Akses ADB")}</span>
        <span class="upd-state" role="status">
          ${s?n("Layar TV akan menampilkan menu Pengaturan selama beberapa detik."):t?n("Terbuka di {address}",{address:`${location.hostname}:5555`}):n("Tertutup")}
        </span>
        <span class="upd-checked">${n("Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.")}</span>
      </div>
      ${!t&&vt`<div class="upd-actions">
        <button type="button" class="btn" disabled=${s} onClick=${l}>${s?n("Membuka…"):n("Buka ADB")}</button>
      </div>`}
    </div>
    ${o&&vt`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Je=W.bind(q),zr=(e)=>new Date(e*1000).toLocaleString(an(),{dateStyle:"long",timeStyle:"short"}),Wr=500;function dr(){let{askConfirm:e}=he(ce),[a,t]=p(null),[i,s]=p(!1),[r,o]=p(""),[u,l]=p(""),[v,c]=p(!1);A(()=>{pa().then((f)=>{if(t(f),["downloading","verifying","restarting"].indexOf(f.state)>=0)l(f.current)}).catch(()=>{})},[]),A(()=>{if(!u)return;let f=0,T=!0,g=async()=>{try{let{version:M}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!T)return;if(M!==u){c(!0),f=window.setTimeout(()=>location.reload(),1200);return}let _=await pa();if(!T)return;if(_.state==="error"){t(_),o(_.error||k("Pembaruan gagal. Coba lagi.")),l("");return}if(_.state!=="idle")t(_)}catch(M){if(!T)return;t((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}f=window.setTimeout(g,Wr)};return g(),()=>{T=!1,window.clearTimeout(f)}},[u]);let S=async()=>{s(!0),o("");try{t(await Hn())}catch(f){o(f.message||k("Tidak dapat memeriksa pembaruan."))}finally{s(!1)}},m=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;o("");try{t(await Fn()),l(a.current)}catch(T){o(T.message||k("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return Je`<section class="camera-page settings-page">
      <div class="page-head">
        <div class="page-title">
          <h2>${n("Pembaruan")}</h2>
        </div>
      </div>
      <div class="settings-panel">
        <p class="hint settings-hint">${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}</p>
      </div>
    </section>`;let d=!!u;return Je`<section class="camera-page settings-page">
    <div class="page-head">
      <div class="page-title">
        <h2>${n("Pembaruan")}</h2>
      </div>
    </div>
    <div class="settings-panel">
      ${d?Je`<${sr} status=${a} done=${v} />`:Je`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
              </span>
              <span class="upd-state">
                ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${a.checkedAt?Je`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:zr(a.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${S}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${a.updateAvailable&&Je`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:a.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>
    ${!d&&Je`<${lr} />`}
  </section>`}var we=W.bind(q);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function mr(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),s=new Date(a,t-1,i);return s.getFullYear()===a&&s.getMonth()===t-1&&s.getDate()===i?e:void 0}function ur(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),s=mr(i.get("date")),r=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(r)return{type:"cam",name:r[1],date:s};if(t==="/rekaman"){let o=i.get("camera");return{type:"rec",camera:o&&/^[a-z0-9_-]{1,32}$/.test(o)?o:void 0,date:s}}if(t==="/pengaturan-rekaman")return{type:"rec-settings"};if(t==="/tampilan")return{type:"branding"};if(t==="/pembaruan")return{type:"update"};return{type:"live"}}function qr(){let[e,a]=p(null),[t,i]=p(!1),[s,r]=p("login"),[o,u]=p(!1),[l,v]=p([]),[c,S]=p({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,d]=p({}),[f,T]=p(""),[g,M]=p(ur()),[_,E]=p(!1),[y,P]=p(null),[R,L]=p(Qn),h=H(0),[C,B]=p(null),[G,O]=p(""),[V,N]=p(!1),[K,de]=p(0),[Q,fe]=p(!1),[re,ve]=p(!1),[Y,_e]=p(document.documentElement.dataset.theme==="dark"?"dark":"light"),[ee,oe]=p(da()),[ae,z]=p(()=>xe(Ba)),Z=H(0),se=H(new Map),me=H(g);me.current=g;let ye=H(l);ye.current=l;let pe=H(y);pe.current=y;let Ee=H(0),Ue=H(null),je=H(!1),Ne=oa((w)=>{O(w),window.clearTimeout(Ee.current),Ee.current=window.setTimeout(()=>O(""),3000)},[]),He=oa((w)=>new Promise((I)=>{Ue.current=I,B(w)}),[]),$e=(w)=>{B(null);let I=Ue.current;if(Ue.current=null,I)I(w)},U=(w)=>{let I=se.current,ue=[],ge=new Set;for(let le of Object.keys(w)){ge.add(le);let Se=I.get(le);if(Se===void 0)Se=++Z.current,I.set(le,Se);ue.push({id:Se,name:le})}for(let le of Array.from(I.keys()))if(!ge.has(le))I.delete(le);v(ue)},b=oa(async()=>{try{let w=await Nn();d(w||{})}catch(w){}},[]),x=oa(async()=>{T("");try{let w=await Sn(),I=await Cn().catch(()=>null);U(w||{}),S({ptz:new Set(Array.isArray(I&&I.ptz)?I.ptz:[]),diag:new Set(Array.isArray(I&&I.ptzDiag)?I.ptzDiag:[]),vendor:I&&I.vendor?I.vendor:{},serial:I&&I.serial?I.serial:{}}),E(!0),b()}catch(w){T(k("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[b]);A(()=>(st(()=>{i(!1),r("login")}),()=>st(null)),[]),A(()=>{if(!t)return;pa().then((w)=>{fe(!!w.supported),ve(!!w.supported&&!!w.updateAvailable)}).catch(()=>{})},[t]),A(()=>{let w=!0;return dt().then((I)=>{if(!w)return;if(a(I),i(!!I.authed),r(I.setup?"setup":"login"),u(!0),I.authed)x()}).catch(()=>{if(!w)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),u(!0)}),()=>{w=!1}},[]),A(()=>{let w=()=>M(ur());return window.addEventListener("hashchange",w),()=>window.removeEventListener("hashchange",w)},[]),A(()=>{if(!_||g.type!=="cam")return;if(!l.some((w)=>w.name===g.name))history.replaceState(null,"",location.pathname+location.search),M({type:"live"})},[g,l,_]),A(()=>{if(!t)return;b();let w=window.setInterval(b,3000);return()=>window.clearInterval(w)},[t,b]),A(()=>{let w=()=>{if(document.hidden){if(me.current.type!=="rec"&&ye.current.length)N(!0),je.current=!0;return}if(je.current){if(je.current=!1,N(!1),pe.current)return;x()}};return document.addEventListener("visibilitychange",w),()=>document.removeEventListener("visibilitychange",w)},[x]),A(()=>{document.documentElement.dataset.theme=Y;let w=document.querySelector('meta[name="theme-color"]');if(w)w.setAttribute("content",Y==="dark"?"#1A1F27":"#EFF1EE")},[Y]),A(()=>{let w=!0;return Ln().then((I)=>{if(w)z(xe(I))}).catch(()=>{}),()=>{w=!1}},[]),A(()=>{pn(ae)},[ae,ee]),A(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(Ee.current)},[]);let F=async(w,I)=>{try{if(w==="setup")await _n(I);else await $n(I);let ue=await dt().catch(()=>null);if(ue)a(ue),r(ue.setup?"setup":"login");return i(!0),await x(),null}catch(ue){return ue.message||k("Gagal masuk.")}},D=async()=>{await wn(),location.reload()},X=()=>{let w=da()==="en"?"id":"en";tn(w),oe(w)},ie=()=>{let w=Y==="dark"?"light":"dark";_e(w);try{localStorage.setItem("sawang-theme",w)}catch(I){}},be=(w)=>P({type:"add",prefill:w}),Re=(w)=>P({type:"edit",name:w}),Fe=async()=>{let w=++h.current;L({status:k("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let I=await Pn();if(w!==h.current)return;let ue=I.devices||[],ge=I.subnet||n("jaringan lokal");L({devices:ue,scanning:!1,statusError:!1,status:ue.length?n("{count} perangkat ditemukan di {subnet}.",{count:ue.length,subnet:ge}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:ge})})}catch(I){if(w!==h.current)return;L({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(I.message||k("tidak ada keterangan"))})})}},yt=()=>{P({type:"scan"}),Fe()},pr=()=>{if(y&&y.type==="add"&&y.fromScan){P({type:"scan"});return}P(null)},gr=(w,I)=>{let ue=se.current.get(w);if(se.current.delete(w),ue!==void 0)se.current.set(I,ue);if(v((ge)=>ge.map((le)=>le.name===w?{id:le.id,name:I}:le)),S((ge)=>{let le=new Set(ge.ptz),Se=new Set(ge.diag),aa=Object.assign({},ge.vendor),ta=Object.assign({},ge.serial);if(le.delete(w))le.add(I);if(Se.delete(w))Se.add(I);if(w in aa)aa[I]=aa[w],delete aa[w];if(w in ta)ta[I]=ta[w],delete ta[w];return{ptz:le,diag:Se,vendor:aa,serial:ta}}),x(),me.current.type==="cam"&&me.current.name===w){let ge=location.hash.indexOf("?"),le=ge>=0?location.hash.slice(ge):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${I}${le}`);let Se=mr(new URLSearchParams(le.slice(1)).get("date"));M({type:"cam",name:I,date:Se})}},hr=async()=>{if(me.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),M({type:"live"});await x(),b()},$t=async(w)=>{try{if(await Rn(w),Ne(n("Kamera {name} dihapus",{name:w})),se.current.delete(w),v((I)=>I.filter((ue)=>ue.name!==w)),S((I)=>{let ue=new Set(I.ptz),ge=new Set(I.diag),le=Object.assign({},I.vendor),Se=Object.assign({},I.serial);return ue.delete(w),ge.delete(w),delete le[w],delete Se[w],{ptz:ue,diag:ge,vendor:le,serial:Se}}),me.current.type==="cam"&&me.current.name===w)history.replaceState(null,"",location.pathname+location.search),M({type:"live"});b()}catch(I){Ne(n("Gagal menghapus kamera: {reason}",{reason:n(I.message||k("tidak ada keterangan"))}))}},fr=Ta(()=>({toast:Ne,askConfirm:He}),[Ne,He]),_t=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!o)return null;let wt=we`<${ir} branding=${ae} contentOnly=${t} />`;if(!t)return we`<${Le}>
      ${wt}
      <${fn} mode=${s} onAuth=${F} branding=${ae} onToggleLang=${X} />
    <//>`;let ea=g.type==="cam"?l.find((w)=>w.name===g.name):void 0,ga=l.map((w)=>w.name),Tt={};for(let w of ga)Tt[w]=!0;let Ge=null;if(g.type==="branding")Ge=we`<${or}
      branding=${ae}
      onSaved=${(w)=>z(xe(w))}
    />`;else if(g.type==="update")Ge=we`<${dr} />`;else if(g.type==="rec-settings")Ge=we`<${nr}
      streams=${ga}
      onSaved=${()=>{b(),de((w)=>w+1)}}
    />`;else if(g.type==="rec")Ge=we`<${Xn}
      streams=${ga}
      streamsReady=${_}
      initialCamera=${g.camera||""}
      initialDate=${g.date||""}
      recVersion=${K}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/pengaturan-rekaman"}}
    />`;else if(g.type==="cam"){if(ea)Ge=we`<${Yn}
        key=${ea.id}
        camera=${ea}
        hasPtz=${c.ptz.has(ea.name)}
        hasDiag=${c.diag.has(ea.name)}
        paused=${V}
        streams=${ga}
        initialDate=${g.date||""}
        recStatus=${m}
        refreshStatus=${b}
        recVersion=${K}
        onBack=${()=>{location.hash=""}}
        onEdit=${Re}
        onDelete=${$t}
      />`}else Ge=we`<${Le}>
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${l.length===0}>
        ${l.map((w)=>we`<${Ua}
            key=${w.id}
            camera=${w}
            hasPtz=${c.ptz.has(w.name)}
            hasDiag=${c.diag.has(w.name)}
            recording=${!!(m.cameras&&m.cameras[w.name]&&m.cameras[w.name].state==="recording")}
            paused=${V}
            onOpen=${(I)=>{location.hash=`#/cam/${I}`}}
            onEdit=${Re}
            onDelete=${$t}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||l.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${yt}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>be()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return we`<${ce.Provider} value=${fr}>
    ${wt}
    <div class="app-shell">
      <${bn}
        empty=${_&&l.length===0}
        auth=${_t}
        theme=${Y}
        routeType=${g.type}
        brandName=${ae.name}
        brandLabel=${ae.label}
        onToggleTheme=${ie}
        onToggleLang=${X}
        onHome=${()=>{location.hash=""}}
        onScan=${yt}
        onAdd=${()=>be()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onRecordingSettings=${()=>{if(location.hash==="#/pengaturan-rekaman")M({type:"rec-settings"});else location.hash="#/pengaturan-rekaman"}}
        onBranding=${()=>{if(location.hash==="#/tampilan")M({type:"branding"});else location.hash="#/tampilan"}}
        onUpdate=${Q?()=>{if(location.hash==="#/pembaruan")M({type:"update"});else location.hash="#/pembaruan"}:void 0}
        updateBadge=${re}
        onPassword=${()=>P({type:"password"})}
        onLogout=${D}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!f}>${n(f)}</div>
        ${Ge}
      </div>
    ${y&&y.type==="scan"&&we`<${er}
      scan=${R}
      onScan=${Fe}
      onClose=${()=>P(null)}
      onAdd=${(w)=>P({type:"add",prefill:w,fromScan:!0})}
    />`}
    ${y&&(y.type==="add"||y.type==="edit")&&we`<${Jn}
      key=${y.type==="edit"?`edit:${y.name}`:"add"}
      mode=${y.type==="edit"?"edit":"add"}
      editName=${y.type==="edit"?y.name:void 0}
      editMeta=${y.type==="edit"?{vendor:c.vendor[y.name]||"",serial:c.serial[y.name]||""}:void 0}
      prefill=${y.type==="add"?y.prefill:void 0}
      streams=${Tt}
      onClose=${pr}
      onSaved=${async(w)=>{P(null),await hr(w)}}
      onRenamed=${gr}
    />`}
    ${y&&y.type==="password"&&we`<${rr}
      hasPassword=${!!_t.hasPassword}
      onClose=${()=>P(null)}
      onSaved=${()=>a((w)=>w?Object.assign({},w,{hasPassword:!0}):w)}
    />`}
    ${C&&we`<${cn}
      title=${C.title}
      body=${C.body}
      okText=${C.ok}
      onClose=${$e}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!G}>${G}</div>
    </div>
  <//>`}function Jr(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}Jr();var cr=document.getElementById("root");if(cr)It(we`<${qr} />`,cr);})();
