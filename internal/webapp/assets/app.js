(()=>{var te,It,Lr,Oe,Qa,_a,Nt,va,Ot,tt,et,jt,sa=Symbol.for("pv"),wa={},Ta=[],Br=/^m(i|n|o|s|text|space)$/,Ht=Array.isArray,nt=Ta.slice,ze=Object.assign;function Ke(e){e&&e.parentNode&&e.remove()}function V(e,a,t){var i,o,r,s={},u=arguments.length;for(r in a)r=="key"?i=a[r]:r=="ref"&&typeof e!="function"?o=a[r]:s[r]=a[r];return u>2&&(s.children=u>3?nt.call(arguments,2):t),Xe(e,s,i,o,null)}function Xe(e,a,t,i,o){var r={type:e,props:a,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:sa,__v:o||++It,__i:-1,__u:0};return!o&&te.vnode&&te.vnode(r),r}function Me(e){return e.children}function ya(e,a){this.props=e,this.context=a,this.__g=0}function Ve(e,a){if(a!=null){for(var t;a<e.__k.length;a++)if((t=e.__k[a])&&t.__e)return t.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Ve(e.__,e.__i+1)}function at(e){(8&e.__g||(e.__g|=8,Oe.push(e),_a++))&&Qa==te.debounceRendering||((Qa=te.debounceRendering)||queueMicrotask)(Ut)}function Ut(){try{for(var e,a,t,i,o,r,s,u=1;Oe.length;)if(te.__k&&te.__k(),Oe.length>u&&Oe.sort(Nt),e=Oe.shift(),u=Oe.length,e&&8&e.__g&&(o=e.__P)&&(i=(a=e.__v).__e,r=[],s=[],(t=ze({constructor:sa},a)).__v=a.__v+1,te.vnode&&te.vnode(t),rt(o,t,a,e.__n,o.namespaceURI,32&a.__u?[i]:null,r,i||Ve(a),32&a.__u,s),t.__v=a.__v,t.__.__k[t.__i]=t,zt(r,t,s),a.__=a.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(d){return d&&(t.__e=d.__e)})}finally{(_a=Oe.length)&&(Qa||queueMicrotask)(Ut)}}function Ft(e,a,t,i,o,r,s,u,d,y,c){var w,m,l,p,b,g,S,_=i.__k||Ta;for(Ht(a)||(a=[a]),d=Dr(t,a,_,d,g=a.length),w=0;w<g;w++)(l=t.__k[w])!=null&&(m=~l.__i&&_[l.__i]||wa,l.__i=w,S=rt(e,l,m,o,r,s,u,d,y,c),p=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&it(m.ref,null,l,m),l.ref&&c.push(l.ref,l.__c||p,l)),b=b||p,!(4&l.__u)||l.__v&&d&&d==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&S!==void 0?d=S:p&&(d=p.nextSibling):d=Gt(l,d,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return t.__e=b,d}function Dr(e,a,t,i,o){var r,s,u,d,y,c,w,m,l,p=t.length,b=p,g=0,S=0,_=e.__k=Array(o);for(r=0;r<o;r++)(s=a[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[r]=Xe(null,s):Ht(s)?s=_[r]=Xe(Me,{children:s}):s.constructor===sa&&s.__b?s=_[r]=Xe(s.type,s.props,s.key,s.ref,s.__v):_[r]=s,d=r+g,s.__=e,s.__b=e.__b+1,u=null,~(y=s.__i=Ar(s,t,d,b))&&(b--,(u=t[y])&&(u.__u|=2)),u&&u.__v?(s.__u|=16,y==d-1?g--:y==d+1?g++:y!=d&&(y>d?g--:g++,S=1)):(~y||(o>p?g--:o<p&&g++),typeof s.type!="function"&&(s.__u|=4))):_[r]=null;if(S){for(c=[],w=[],r=0;r<o;r++)if((s=_[r])&&16&s.__u){for(g=0,m=c.length;g<m;)c[l=g+m>>1]<s.__i?g=l+1:m=l;c[g]=s.__i,w[r]=g+1}for(g=c.length;r--;)w[r]&&(w[r]==g?g--:_[r].__u|=4)}if(b)for(r=0;r<p;r++)!(u=t[r])||2&u.__u||(u.__e==i&&(i=Ve(u)),ot(u,u));return i}function Gt(e,a,t,i){var o,r,s,u,d;if(typeof e.type=="function"){if(e.props.__P)return a;if(o=e.__k)for(r=0;r<o.length;r++)(s=o[r])&&(s.__=e,a=Gt(s,a,t,!1));return a}for(a&&!a.parentNode&&(a=Ve(e))&&!a.parentNode&&(a=null),u=e.__e,d=a;d&&d.nodeType==8;)d=d.nextSibling;for(u!=d&&(!i&&t.moveBefore&&u.parentNode?t.moveBefore(u,a):t.insertBefore(u,a||null)),a=u;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function Ar(e,a,t,i){var o,{key:r,type:s}=e,u=a[t],d=u&&!(2&u.__u);if(u===null&&r==null||d&&r==u.key&&s==u.type)return t;if(i>(d?1:0)){for(o=t-1;o>=0;o--)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o;for(o=t+1;o<a.length;o++)if((u=a[o])&&!(2&u.__u)&&r==u.key&&s==u.type)return o}return-1}function At(e,a,t){t==null&&(t=""),a[0]=="-"?e.setProperty(a,t):e[a]=t}function ka(e,a,t,i,o){var r,s;if(a=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(a in i)t&&a in t||At(e.style,a);if(t)for(a in t)i&&t[a]===i[a]||At(e.style,a,t[a])}else if(a[0]=="o"&&a[1]=="n")typeof t!="function"&&(t=null),(e.__e||(e.__e={}))[a]=t,t&&typeof i=="function"||(s=et[a]||(et[a]=Ir(a)),(e.__a||(e.__a={}))[a]=tt,r=a!=(a=a.replace(Ot,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),t?e.addEventListener(a,s,r):e.removeEventListener(a,s,r));else{if(o=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in e)try{return void(e[a]=t==null?"":t)}catch(u){}if(typeof t=="function")return;t==null||t===!1&&a[4]!="-"?e.removeAttribute(a):e.setAttribute(a,a=="popover"&&t==1?"":t)}}function Ir(e){return function(a){var t=this.__e;if(t){if(t=t[e],a[va]==null)a[va]=tt++;else if(a[va]<this.__a[e])return;return t(te.event?te.event(a):a)}}}function rt(e,a,t,i,o,r,s,u,d,y){var c,w,m,l,p,b,g,S,_,R,P,F,x,M,f,C,I,G,W=a.type;if(a.constructor!==sa)return null;128&t.__u&&(d=32&t.__u,c=t.__c.__z)&&(a.__u|=d,w=r=[],c.nodeType==8?u=$a(c,r):r.push(c),u=r[0]||u),(c=te.__b)&&c(a);e:if(typeof W=="function"){m=s.length;try{if(S=a.props,_=(c=W.prototype)&&c.render,R=(c=W.contextType)&&i[c.__c],P=c?R?R.props.value:c.__:i,(l=t.__c)?(a.__c=l,2&l.__g&&(l.__g|=1)):(_?a.__c=l=new W(S,P):(a.__c=l=new ya(S,P),l.constructor=W,l.render=Or),R&&R.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),_&&(l.__s||(l.__s=l.state),W.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=ze({},l.__s)),ze(l.__s,W.getDerivedStateFromProps(S,l.__s)))),p=l.props,b=l.state,l.__v=a,t.__c){if(S!==p&&_&&!W.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(S,P),a.__v==t.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(S,l.__s,P)===!1){a.__v!=t.__v&&(l.props=S,l.state=l.__s,l.__g&=-9),a.__e=t.__e,a.__k=t.__k,a.__k.some(function(Z){Z&&(Z.__=a)}),Ta.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&s.push(l),u=Ve(t);break e}l.componentWillUpdate&&l.componentWillUpdate(S,l.__s,P),_&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(p,b,g)})}else _&&!W.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),_&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=P,l.props=S,l.__P=e,l.__g&=-5,F=te.__r,x=_?1:25;do l.__g&=-9,F&&F(a),c=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--x);_&&(Ta.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=ze({},i,l.getChildContext())),_&&t.__c&&l.getSnapshotBeforeUpdate&&(g=l.getSnapshotBeforeUpdate(p,b)),M=c&&c.type===Me&&c.key==null?c.props.children:c,S.__P&&(c=u,o=(e=S.__P).namespaceURI,d=r=null,t.props&&t.props.__P!=e&&(t.__k.some(function(Z){Z&&ot(Z,Z)}),t.__k=null),u=t.__k&&Ve(t,0)),u=Ft(e,M,a,t,i,o,r,s,u,d,y),S.__P&&(a.__e=null,u=c),a.__u&=-161,w&&w.some(Ke),l.__h.length&&s.push(l),1&l.__g&&(l.__g&=-4)}catch(Z){if(s.length=m,a.__v=null,d||r)if(Z&&Z.then){if(a.__u|=128|d,r){for(~(I=r.indexOf(u||void 0))||(I=r.length);(G=r[I-1])&&G.nodeType==8;)I--;for(;I<r.length;I++)if(G=r[I])if(r[I]=null,f){if(G==C)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(C=$a(f=G))}}if(!f){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;f=u}(c=$a(f=a.__c.__z||(a.__c.__z=f)))?(a.__e=f,u=c):a.__e=u,u=u&&u.nextSibling}else r&&r.some(Ke);else a.__e=t.__e;a.__k||(a.__k=t.__k||[]),a.__k.some(function(D){D&&(D.__=a)}),Z&&Z.then||Kt(a),(c=t.__c)&&c.__v!=a&&((a.__c=c).__v=a),te.__e(Z,a,t)}}else u=a.__e=Nr(t.__e,a,t,i,o,r,s,d,y,e);return(c=te.diffed)&&c(a),u}function $a(e,a){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var t=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))t++;else if(e.data.startsWith("/$s")&&!--t)return e}a&&a.push(e)}}function Kt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Kt))}function zt(e,a,t){for(var i=0;i<t.length;)it(t[i++],t[i++],t[i++]);te.__c&&te.__c(a,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(r){r.call(o)})}catch(r){te.__e(r,o.__v)}})}function Nr(e,a,t,i,o,r,s,u,d,y){var c,w,m,l,p,b,g,S,_=t.props||wa,{props:R,type:P}=a;if(P=="svg"?o="http://www.w3.org/2000/svg":P=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((p=r[c])&&(P?p.localName==P:p.nodeType==3)){e=p,r[c]=null;break}}if(!e){if(S=y.ownerDocument||document,!P)return S.createTextNode(R);e=S.createElementNS(o,P,R.is?R:y),u&&(te.__m&&te.__m(a,r),u=!1),r=null}if(P){if(y=P=="template"&&e.content||e,r=P=="textarea"&&R.defaultValue!=null?null:r&&nt.call(y.childNodes),!u&&r)for(_={},c=0;c<e.attributes.length;c++)_[(p=e.attributes[c]).name]=p.value;for(c in _)p=_[c],c=="dangerouslySetInnerHTML"?m=p:c=="children"||(c in R)||c=="value"&&("defaultValue"in R)||c=="checked"&&("defaultChecked"in R)||ka(e,c,null,p,o);for(c in R)p=R[c],c=="children"?l=p:c=="dangerouslySetInnerHTML"?w=p:c=="value"?b=p:c=="checked"?g=p:u&&typeof p!="function"||_[c]===p||ka(e,c,p,_[c],o);w?(u||m&&(w.__html==m.__html||w.__html==e.innerHTML)||(e.innerHTML=w.__html),a.__k=[]):(m&&(e.textContent=""),(P=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&Br.test(P))&&(o="http://www.w3.org/1999/xhtml"),Ft(y,l,a,t,i,o,r,s,r?r[0]:t.__k&&Ve(t,0),u,d),r&&r.some(Ke)),u&&P!="textarea"||(c="value",P=="progress"&&b==null?e.removeAttribute(c):b==null||b===e[c]&&(P!="progress"||b)||ka(e,c,b,_[c],o),c="checked",g!=null&&g!=e[c]&&ka(e,c,g,_[c],o))}else _===R||u&&e.data==R||(e.data=R);return e}function it(e,a,t,i){try{typeof e=="function"?a?a.__x=e(a)||1:i&&(i=i.__c||i.__e)&&(a=i.__x)&&(i.__x=null,typeof a=="function"?a():e(null)):e.current=a}catch(o){te.__e(o,t)}}function ot(e,a,t){var i,o,r,s;if(te.unmount&&te.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||it(i,null,a,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(u){te.__e(u,a)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&ot(i[s],a,typeof e.type!="function"||t&&!e.props.__P);t||((i=e.__c)&&(i=i.__z)&&(o=$a(i,r=[]))&&(i==e.__e&&r.some(Ke),Ke(o),Ke(i)),Ke(e.__e)),e.__e=e.__c=e.__=null}function Or(e,a,t){return this.constructor(e,t)}function Vt(e,a){var t,i,o,r;te.__&&te.__(e,a),a.nodeType==9&&(a=a.documentElement),i=(t=e&&32&e.__u)?null:a.__k,a.__k=Xe(Me,{children:[e]}),o=[],r=[],rt(a,a.__k,i||wa,wa,a.namespaceURI,i?null:a.firstChild?nt.call(a.childNodes):null,o,i?i.__e:a.firstChild,t,r),zt(o,a.__k,r),a.__k.props.children=null}function Wt(e){function a(t){var i,o;return this.getChildContext||(i=new Set,(o={})[a.__c]=this,this.getChildContext=function(){return o},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&i.forEach(function(s){s.__g|=4,at(s)})},this.sub=function(r){i.add(r);var s=r.componentWillUnmount;r.componentWillUnmount=function(){i.delete(r),s&&s.call(r)}}),t.children}return a.__c="__cC"+jt++,a.__=e,a.Provider=(a.Consumer=function(t,i){return t.children(i)}).contextType=a,a}function jr(e){return e.children}function qt(e,a){return Xe(jr,{__P:a,children:e})}te={__e:function(e,a,t,i){for(var o,r,s;a=a.__;)if((o=a.__c)&&(a=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(r=o.constructor)&&r.getDerivedStateFromError)&&o.setState(r.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,i||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(u){e=u}}throw _a=0,e}},It=0,Lr=function(e){return e!=null&&e.constructor===sa},ya.prototype.setState=function(e,a){var t=this.__s;t&&t!=this.state||(t=this.__s=ze({},this.state)),typeof e=="function"&&(e=e(ze({},t),this.props)),e&&(ze(t,e),this.__v&&(a&&this.__k.push(a),at(this)))},ya.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),at(this))},ya.prototype.render=Me,Oe=[],_a=0,Nt=function(e,a){return e.__v.__b-a.__v.__b},va=Symbol(),Ot=/(PointerCapture)$|Capture$/i,tt=0,et={},jt=0;var tn,$e,Jt,st=Object.is,ua=0,nn=[],Sa=[],be=te,{__r:Zt,diffed:Yt,__c:Xt,unmount:Qt}=be;function Pa(e){var a=tn++;be.__h&&be.__h($e,a,ua||e),ua=0;var t=$e.__H||($e.__H={__:[],__h:[]});return t.__[a]||(t.__[a]={})}function h(e){return ua=1,Hr(sn,e)}function Hr(e,a,t){var i,o=Pa(2);return o.t=e,o.__c||(o.__=[t?t(a):sn(void 0,a),function(r){var s=(o.__N||o.__)[0],u=o.t(s,r);st(s,u)||(o.__N=[u,o.__[1]],o.__c.setState({}))}],o.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(i=$e.shouldComponentUpdate,function(r,s,u){var d=this.__H;if(!d)return!0;var y=!1,c=this.props!=r;if(d.__.some(function(m){m.__N&&(y=!0,st(m.__[0],m.__N[0])||(c=!0))}),i){var w=i.call(this,r,s,u);return y?w||c:w}return!y||c}))),o.__}function B(e,a){var t=Pa(3);!be.__s&&on(t.__H,a)&&(t.__P=!0,t.__=e,t.u=a,$e.__H.__h.push(t))}function U(e){return ua=5,Qe(function(){return{current:e}},[])}function Qe(e,a){var t=Pa(7);return on(t.__H,a)&&(t.__=e(),t.__H=a),t.__}function da(e,a){return ua=8,Qe(function(){return e},a)}function he(e){var a=$e.context[e.__c],t=Pa(9);return t.c=e,a?(t.__==null&&(t.__=!0,a.sub($e)),a.props.value):e.__}function rn(e){for(var a,t=[],i=function(){try{la(a)}catch(o){e?be.__e(o,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw o},t.push(a))}};a=Sa.shift();)i();Sa=t}function Ur(){var e;do for(rn(1);e=nn.shift();){var a=e.__H;if(e.__P&&a)try{a.__h.some(la),a.__h.some(lt),a.__h=[]}catch(t){a.__h=[],be.__e(t,e.__v)}}while(Sa.length)}be.__k=rn,be.__r=function(e){Zt&&Zt(e);var a=e.__c,t=a.__H;t&&($e==a?a.__h=[]:(t.__h.some(la),t.__h.some(lt)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),$e=a,tn=0},be.diffed=function(e){Yt&&Yt(e);var a=e.__c;a&&a.__H&&(a.__H.__h.length&&an(nn.push(a)),a.__H.__.some(function(t){t.u&&(t.__H=t.u)})),$e=null},be.__c=function(e,a){a.some(function(t){try{t.__h.some(la),t.__h=t.__h.filter(function(i){return!i.__||lt(i)})}catch(i){t.__h=[function(){throw i}]}}),Xt&&Xt(e,a)},be.unmount=function(e){Qt&&Qt(e);var a,t,i=e.__c;i&&i.__H&&(i.__H.__.some(function(o){try{if(o.__P&&o.__c){if(t===void 0){for(t=e.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}o.__P=t,an(Sa.push(o))}else la(o)}catch(r){a=r}}),i.__H=void 0,a&&be.__e(a,i.__v))};var en=typeof requestAnimationFrame=="function";function Fr(e){var a=function(){clearTimeout(t),en&&cancelAnimationFrame(i),setTimeout(e)},t=setTimeout(a,35),i=en&&requestAnimationFrame(a)}function an(e){e!=1&&Jt==be.requestAnimationFrame||((Jt=be.requestAnimationFrame)||Fr)(Ur)}function la(e){var a=e.__c;typeof a=="function"&&(e.__c=void 0,a())}function lt(e){e.__c=e.__()}function on(e,a){return!e||e.length!=a.length||a.some(function(t,i){return!st(t,e[i])})}function sn(e,a){return typeof a=="function"?a(e):a}var un=function(e,a,t,i){var o;a[0]=0;for(var r=1;r<a.length;r++){var s=a[r++],u=a[r]?(a[0]|=s?1:2,t[a[r++]]):a[++r];s===3?i[0]=u:s===4?i[1]=Object.assign(i[1]||{},u):s===5?(i[1]=i[1]||{})[a[++r]]=u:s===6?i[1][a[++r]]+=u+"":s?(o=e.apply(u,un(e,u,t,["",null])),i.push(o),u[0]?a[0]|=2:(a[r-2]=0,a[r]=o)):i.push(u)}return i},ln=new Map;function z(e){var a=ln.get(this);return a||(a=new Map,ln.set(this,a)),(a=un(this,a.get(e)||(a.set(e,a=function(t){for(var i,o,r=1,s="",u="",d=[0],y=function(m){r===1&&(m||(s=s.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,m,s):r===3&&(m||s)?(d.push(3,m,s),r=2):r===2&&s==="..."&&m?d.push(4,m,0):r===2&&s&&!m?d.push(5,0,!0,s):r>=5&&((s||!m&&r===5)&&(d.push(r,0,s,o),r=6),m&&(d.push(r,m,0,o),r=6)),s=""},c=0;c<t.length;c++){c&&(r===1&&y(),y(c));for(var w=0;w<t[c].length;w++)i=t[c][w],r===1?i==="<"?(y(),d=[d],r=3):s+=i:r===4?s==="--"&&i===">"?(r=1,s=""):s=i+s[0]:u?i===u?u="":s+=i:i==='"'||i==="'"?u=i:i===">"?(y(),r=1):r&&(i==="="?(r=5,o=s,s=""):i==="/"&&(r<5||t[c][w+1]===">")?(y(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):i===" "||i==="\t"||i===`
`||i==="\r"?(y(),r=2):s+=i),r===3&&s==="!--"&&(r=4,d=d[0])}return y(),d}(e)),a),arguments,[])).length>1?a:a[0]}var me=Wt({toast:()=>{},askConfirm:async()=>!1});var ca={Tutup:"Close",Batal:"Cancel",Hapus:"Delete",Ubah:"Edit",Tambah:"Add",Simpan:"Save","Menyimpan…":"Saving…","Coba lagi":"Try again",Kamera:"Camera",Tanggal:"Date",Rekaman:"Recordings","tidak ada keterangan":"no details","Gagal menyimpan.":"Could not save.","Buka menu":"Open menu","Tutup menu":"Close menu","Navigasi utama":"Main navigation",Pantau:"Watch","Kelola kamera":"Manage cameras",Aplikasi:"App",Pindai:"Scan","Pindai jaringan":"Scan network","Tambah kamera":"Add camera",Tampilan:"Appearance",Setelan:"Settings","Setelan rekaman":"Recording settings",Pembaruan:"Updates","Ada pembaruan":"Update available",Keluar:"Log out",Masuk:"Log in","Buat kata sandi":"Create a password","Kata sandi":"Password","Ulangi kata sandi":"Repeat password","Simpan kata sandi":"Save password","Kata sandi ini dipakai untuk membuka aplikasi.":"You will use this password to open the app.","Masukkan kata sandi untuk membuka aplikasi.":"Enter the password to open the app.","Sembunyikan kata sandi":"Hide password","Tampilkan kata sandi":"Show password","Kata sandi tidak sama.":"The passwords do not match.","Kata sandi belum diisi.":"Enter the password.","Gagal masuk.":"Could not log in.","Kata sandi saat ini":"Current password","Kata sandi baru":"New password","Ulangi kata sandi baru":"Repeat new password","Kata sandi baru tidak sama.":"The new passwords do not match.","Kata sandi diperbarui":"Password updated","Pakai kata sandi lama":"Use the old password","Lupa kata sandi lama?":"Forgot the old password?","Mode reset — kata sandi lama tidak perlu diisi.":"Reset mode: the old password is not needed.","Dipakai saat membuka Sawang dari tunnel.":"Used when you open Sawang through the tunnel.","Daftar kamera":"Camera list","Belum ada kamera":"No cameras yet","Belum ada kamera.":"No cameras yet.","Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.":"Find cameras on your home network, or add one manually with an RTSP URL.","Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan.":"Could not load the camera list. Check that the go2rtc service is running.","Kamera {name} dihapus":"Camera {name} deleted","Gagal menghapus kamera: {reason}":"Could not delete the camera: {reason}","Hapus kamera":"Delete camera","Hapus kamera {name}?":"Delete camera {name}?","Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.":"The app removes this camera from the list. The physical camera and its recordings are kept.","Memindai jaringan…":"Scanning the network…","jaringan lokal":"the local network","{count} perangkat ditemukan di {subnet}.":"Devices found on {subnet}: {count}.","Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.":"No cameras found on {subnet}. You can add a camera that does not answer ONVIF with its RTSP URL.","Gagal memindai: {reason}":"Scan failed: {reason}","Sudah ditambahkan ({name})":"Already added ({name})","Pindai ulang":"Scan again",Menghubungkan:"Connecting","Menghubungkan…":"Connecting…",Gagal:"Failed","Video langsung {name}":"Live video {name}","Buka detail kamera":"Open camera details","Matikan suara":"Turn sound off","Nyalakan suara":"Turn sound on",Suara:"Sound","Ambil gambar JPG":"Take a JPG snapshot","Simpan gambar JPG":"Save a JPG snapshot","Layar penuh":"Full screen","Keluar layar penuh":"Exit full screen","Zoom digital":"Digital zoom",Perkecil:"Zoom out",Perbesar:"Zoom in","Reset zoom ke 1.0x":"Reset zoom to 1.0x",Detail:"Details","Kontrol PTZ":"PTZ controls","Kiri atas":"Up left",Atas:"Up","Kanan atas":"Up right",Kiri:"Left",Kanan:"Right","Kiri bawah":"Down left",Bawah:"Down","Kanan bawah":"Down right","Gagal menggerakkan kamera: {reason}":"Could not move the camera: {reason}","server tidak bisa dihubungi":"the server cannot be reached","Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi.":"No video appeared. Close other apps that are watching this camera, then try again.","Gagal memuat video.":"Could not load the video.","Gagal memutar video.":"Could not play the video.","Video tersendat.":"The video stalled.","Video tidak dapat diputar.":"The video cannot be played.","Browser tidak mendukung pemutaran video ini.":"This browser cannot play this video.","Gagal menghubungkan.":"Could not connect.","Koneksi terputus.":"Connection lost.","Server tidak bisa dihubungi lewat tunnel. Coba lagi.":"The server cannot be reached through the tunnel. Try again.","Ubah kamera":"Edit camera","Nama kamera":"Camera name","contoh: teras":"example: porch","Merek kamera":"Camera brand",Otomatis:"Automatic","{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.":"{brand}: nothing else to fill in. The camera direction can be controlled through ONVIF.","Nomor seri kamera (SN)":"Camera serial number (SN)","mis. E38485058":"e.g. E38485058","Opsional. Isi kalau ingin bisa menggeser arah kamera (atas/bawah/kiri/kanan) dari aplikasi ini. Kalau kamera sudah mendukung ONVIF, kolom ini boleh dikosongkan. SN ada di stiker kamera.":"Optional. Fill this in to turn the camera (up/down/left/right) from this app. If the camera supports ONVIF, you can leave it empty. The SN is on the camera sticker.","IP kamera":"Camera IP","Nama pengguna":"Username","Alamat video kamera (opsional)":"Camera video address (optional)","rtsp://... atau /live/ch0":"rtsp://... or /live/ch0","Rekam kamera ini":"Record this camera","Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.":"If you leave the video address empty, the app looks for it.","Pratinjau kamera":"Camera preview","Uji koneksi":"Test connection","Menguji…":"Testing…","Menguji koneksi…":"Testing the connection…","Terhubung: {camera}":"Connected: {camera}","Terhubung. Menunggu video…":"Connected. Waiting for video…",Langsung:"Live","Nama kamera belum diisi.":"Enter a camera name.","Alamat video harus diawali rtsp:// atau /.":"The video address must start with rtsp:// or /.","Isi IP kamera atau alamat video kamera.":"Enter the camera IP or the camera video address.","Kamera {name} diperbarui":"Camera {name} updated","Kamera {old} diubah menjadi {name}":"Camera {old} renamed to {name}","Kamera {name} ditambahkan":"Camera {name} added","Kamera {name} ditambahkan ({camera})":"Camera {name} added ({camera})","Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}":"The camera was added, but its recording setting failed: {reason}","← Semua kamera":"← All cameras","Semua kamera":"All cameras","Detail kamera":"Camera details","Menghubungkan perekam…":"Connecting the recorder…","Rekaman gagal: {reason}":"Recording failed: {reason}","Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.":"Recording is off for this camera. Turn it on in Recording settings.","Rekaman {name} diaktifkan":"Recording turned on for {name}","Rekaman {name} dimatikan":"Recording turned off for {name}","Gagal mengubah pengaturan rekaman: {reason}":"Could not change the recording setting: {reason}","Memutar {from}–{to}":"Playing {from}–{to}","Putar dan unduh hasil rekaman":"Play and download recordings","Pilih rekaman untuk memutar.":"Choose a recording to play.","Tutup pemutaran":"Close player","Memuat rekaman…":"Loading recordings…","Gagal memuat rekaman: {reason}":"Could not load recordings: {reason}","Belum ada rekaman pada tanggal ini.":"No recordings on this date.",Unduh:"Download","Posisi video":"Video position",Bisukan:"Mute",Jeda:"Pause",Putar:"Play","Kembali ke kamera":"Back to camera","Rekaman tidak dapat diputar di browser ini (kode {code}).":"This browser cannot play the recording (code {code}).","Folder, retensi, durasi segmen, dan kamera yang direkam":"Folder, retention, segment length, and recorded cameras","Berlaku untuk semua kamera.":"Applies to all cameras.","Folder rekaman":"Recording folder","Ganti folder":"Change folder","Hapus rekaman setelah (hari)":"Delete recordings after (days)","Batas total ukuran rekaman (GB)":"Total size limit for recordings (GB)","Durasi tiap video rekaman (menit)":"Length of each recorded video (minutes)","Kamera yang direkam":"Recorded cameras","Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.":"Selected cameras record continuously. Each video holds 1–15 minutes, as set above.","Simpan pengaturan":"Save settings","Setelan rekaman disimpan":"Recording settings saved","Gagal memuat setelan rekaman.":"Could not load the recording settings.","Gagal menyimpan setelan rekaman.":"Could not save the recording settings.","Pemakaian penyimpanan":"Storage usage","terpakai dari batas {limit} ({percent})":"used of the {limit} limit ({percent})","Rekaman {name}":"{name} recordings","Rekaman {name} (kamera sudah dihapus)":"{name} recordings (camera deleted)","Hapus rekaman":"Delete recordings","Menghapus…":"Deleting…","Hapus semua rekaman {name}?":"Delete all {name} recordings?","{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.":"{size} of recordings from this deleted camera will be deleted permanently.","Rekaman {name} dihapus":"{name} recordings deleted","Gagal menghapus rekaman: {reason}":"Could not delete the recordings: {reason}","Kamera ini masih ada. Hapus kameranya dulu.":"This camera still exists. Delete the camera first.","Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.":"Some recordings could not be deleted. Check the permissions of the recording folder.","Ruang tersisa untuk rekaman":"Space left for recordings","Rekaman terlama otomatis dihapus saat penyimpanan penuh.":"The oldest recordings are deleted automatically when storage is full.","Disk tempat rekaman: {free} kosong dari kapasitas {total}.":"Recording disk: {free} free of {total}.","Batas {limit} lebih besar dari ruang kosong di disk ini.":"The {limit} limit is larger than the free space on this disk.","Gagal memuat pemakaian penyimpanan.":"Could not load the storage usage.","Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.":"The recording folder was not found. Check that the USB drive is connected.","Pilih folder":"Choose a folder","Path folder":"Folder path",Buka:"Open","Memuat daftar folder…":"Loading folders…","Tidak ada subfolder.":"No subfolders.","tidak bisa ditulis":"read-only","Nama folder baru":"New folder name","Buat folder":"Create folder","Pilih folder ini":"Choose this folder","Nama folder belum diisi.":"Enter a folder name.","Gagal membuka folder.":"Could not open the folder.","Kembalikan default":"Restore defaults","Nama aplikasi*":"App name*","Label lokasi":"Location label","Contoh: Restoran A":"Example: Restaurant A","Warna latar":"Background color","Pilihan warna latar":"Background color choices",Kertas:"Paper",Hangat:"Warm",Sejuk:"Cool",Mawar:"Rose",Gelap:"Dark","Dipakai jika gambar latar kosong.":"Used when there is no background image.","Gambar latar":"Background image","Pilih gambar latar":"Choose a background image","Ganti gambar":"Change image","Pilih gambar":"Choose image","Hapus gambar":"Remove image","Gambar aktif":"Image in use","Belum ada gambar":"No image yet","JPG, PNG, atau WebP · maks. 2 MB":"JPG, PNG, or WebP · max. 2 MB","Simpan perubahan":"Save changes",Pratinjau:"Preview","Berlaku di halaman utama, halaman masuk, judul tab, dan nama aplikasi terpasang.":"Applies to the main page, login page, tab title, and installed app name.","Tampilan disimpan":"Appearance saved","Kembalikan tampilan ke default?":"Restore the default appearance?","Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal.":"The app name, location label, color, and background image go back to their defaults.",Kembalikan:"Restore","Tampilan dikembalikan ke default":"Default appearance restored","Gambar gagal diproses.":"Could not process the image.","Gambar tidak bisa dibaca.":"The image cannot be read.","Gambar kosong.":"The image is empty.","Gambar terlalu besar. Pilih gambar lain.":"The image is too large. Choose another one.","Gambar terlalu besar setelah diperkecil. Pilih gambar lain.":"The image is still too large after resizing. Choose another one.","{title} — Pantau kamera rumah":"{title} — Watch your home cameras","Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.":"This device cannot update from the app. Run git pull, then docker compose up -d --build on the server.","Sawang {version} tersedia":"Sawang {version} is available","Versi terpasang: {version}":"Installed version: {version}","Anda menggunakan versi terbaru.":"You are using the latest version.","Pembaruan belum pernah diperiksa.":"Updates have not been checked yet.","Terakhir diperiksa {time}":"Last checked {time}","Memeriksa…":"Checking…","Periksa pembaruan":"Check for updates",Perbarui:"Update","Perbarui ke {version}":"Update to {version}","Perbarui ke {version}?":"Update to {version}?","Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut.":"The app will restart. Recording stops while it does.","Unduh pembaruan":"Download","Periksa berkas":"Check",Pasang:"Install","Mengunduh {version}":"Downloading {version}","Memeriksa {version}":"Checking {version}","Memasang {version}":"Installing {version}","{version} terpasang":"{version} is installed","{done} dari {total}":"{done} of {total}","Menghubungi GitHub…":"Contacting GitHub…","Memastikan berkas utuh dan asli.":"Making sure the file is complete and genuine.","Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri.":"The app is restarting. This page reloads by itself.","Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat.":"This is taking longer than usual. If the app is not back in a few minutes, unplug the device, then plug it back in.","Memuat ulang halaman…":"Reloading the page…","Kemajuan pembaruan":"Update progress","Pembaruan gagal. Coba lagi.":"The update failed. Try again.","Tidak dapat memeriksa pembaruan.":"Could not check for updates.","Bagian setelan":"Settings sections","Kembali ke daftar setelan":"Back to the settings list",Bahasa:"Language","Bahasa aplikasi":"App language","Berlaku di perangkat ini saja.":"Applies to this device only.",Tema:"Theme",Terang:"Light","Tema, nama, label lokasi, dan latar aplikasi":"Theme, app name, location label, and background","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.",ADB:"ADB","ADB sudah terbuka":"ADB is already open","ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.":"ADB can only be opened from the home Wi-Fi, on a set-top box that supports it.","Akses ADB":"ADB access","Untuk perbaikan STB dari komputer. Tertutup lagi setiap STB dinyalakan ulang.":"For repairing the set-top box from a computer. It closes again whenever the box restarts.","Terbuka di {address}":"Open at {address}",Tertutup:"Closed","Buka ADB":"Open ADB","Membuka…":"Opening…","Layar TV akan menampilkan menu Pengaturan selama beberapa detik.":"The TV shows the settings menu for a few seconds.","ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.":"ADB did not open. Try again, or open it from the settings menu on the TV.","ADB sedang dibuka. Tunggu sebentar.":"ADB is being opened. Wait a moment.","Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.":"This device cannot open ADB from the app.","ADB hanya bisa dibuka dari jaringan lokal.":"ADB can only be opened from the local network.","Permintaan ditolak.":"The request was refused.","Ada rekaman: {day}":"Recordings: {day}","Ada rekaman: {from} – {to} ({count} hari)":"Recordings: {from} – {to} ({count} days)","ada rekaman":"has recordings","Pilih jam":"Choose an hour","Semua jam ({count})":"All hours ({count})","Halaman rekaman":"Recording pages","Halaman {page}":"Page {page}","Halaman sebelumnya":"Previous page","Halaman berikutnya":"Next page","Ke halaman":"Go to page","Zona waktu tidak valid.":"The timezone is not valid.","Pilih tanggal":"Choose a date","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month","Hari ini":"Today",Januari:"January",Februari:"February",Maret:"March",April:"April",Mei:"May",Juni:"June",Juli:"July",Agustus:"August",September:"September",Oktober:"October",November:"November",Desember:"December",Min:"Sun",Sen:"Mon",Sel:"Tue",Rab:"Wed",Kam:"Thu",Jum:"Fri",Sab:"Sat","Data tidak valid.":"The data is not valid.","Data yang dikirim tidak valid.":"The submitted data is not valid.","Data JSON tidak valid.":"The JSON data is not valid.","Metode tidak didukung.":"This method is not supported.","Tidak ditemukan.":"Not found.","Perlu masuk.":"You need to log in.","Fitur ini belum tersedia di port Go.":"This feature is not available in the Go version yet.","Terlalu banyak percobaan. Coba lagi nanti.":"Too many attempts. Try again later.","Kata sandi belum dibuat.":"No password has been created yet.","Kata sandi salah.":"The password is wrong.","Kata sandi sudah dibuat.":"A password already exists.","Kata sandi minimal 6 karakter.":"The password must be at least 6 characters.","Kata sandi hanya bisa diubah dari jaringan lokal.":"The password can only be changed from the local network.","Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD.":"The password is set by the SAWANG_PASSWORD environment variable.","Kata sandi saat ini belum diisi.":"Enter the current password.","Kata sandi saat ini salah.":"The current password is wrong.","Kata sandi gagal disimpan.":"Could not save the password.","Gagal menyimpan kata sandi.":"Could not save the password.","Gagal membuat sesi.":"Could not create a session.","Layanan go2rtc tidak berjalan.":"The go2rtc service is not running.","Gagal memindai jaringan.":"Could not scan the network.","Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.":"A camera name can only use lowercase letters, numbers, - or _, up to 32 characters.","Nama kamera tidak valid.":"The camera name is not valid.","Nama kamera tidak boleh berakhiran _sub.":"A camera name cannot end with _sub.","Nama kamera sudah dipakai.":"This camera name is already in use.","Merek kamera tidak valid.":"The camera brand is not valid.","Nomor seri tidak valid.":"The serial number is not valid.","Pilih merek kamera kalau ingin mengisi nomor seri.":"Choose a camera brand to use a serial number.","Nama pengguna tidak boleh berisi baris baru.":"The username cannot contain line breaks.","Kata sandi tidak boleh berisi baris baru.":"The password cannot contain line breaks.","URL harus dimulai dengan rtsp:// atau rtsps://.":"The URL must start with rtsp:// or rtsps://.","Path harus dimulai dengan /.":"The path must start with /.","Alamat ONVIF harus dimulai dengan http:// atau https://.":"The ONVIF address must start with http:// or https://.","Port harus antara 1 dan 65535.":"The port must be between 1 and 65535.","Alamat IP tidak valid.":"The IP address is not valid.","Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.":"The username or password is wrong. Try again in a few minutes.","Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.":"The camera cannot be reached. Check the IP, port, and network connection.","Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera.":"The camera sent an RTSP answer that was not recognized. Check the RTSP URL or camera path.","Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP.":"The RTSP path was not found. Check the camera path or RTSP URL.","path RTSP tidak ditemukan":"RTSP path not found","Koneksi ke kamera terputus.":"The connection to the camera was lost.","Video tidak bisa dibuka.":"The video cannot be opened.","Tidak bisa membuat preview.":"Could not create a preview.","Nama preview tidak valid.":"The preview name is not valid.","Gagal menyimpan kamera.":"Could not save the camera.","Gagal mengubah kamera.":"Could not change the camera.","Kamera tidak ditemukan.":"The camera was not found.","Sumber kamera tidak ditemukan.":"The camera source was not found.","Konfigurasi kamera tidak bisa dibaca.":"The camera configuration cannot be read.","Konfigurasi kamera tidak bisa diubah.":"The camera configuration cannot be changed.","Gagal menyimpan metadata kamera.":"Could not save the camera details.","Protokol tidak didukung.":"This protocol is not supported.","Tidak ada video.":"There is no video.","Video belum siap.":"The video is not ready yet.","Nomor segmen tidak valid.":"The segment number is not valid.","Segmen tidak ditemukan.":"The segment was not found.","jawaban RTSP tidak dikenali: {reason}":"RTSP answer not recognized: {reason}","SETUP gagal: {reason}":"SETUP failed: {reason}","PLAY gagal: {reason}":"PLAY failed: {reason}","Kamera menolak permintaan ONVIF.":"The camera rejected the ONVIF request.","Kamera menolak permintaan ONVIF: {reason}":"The camera rejected the ONVIF request: {reason}","Permintaan ONVIF ditolak kamera (HTTP 400{detail}). Periksa alamat ONVIF, nama pengguna, dan kata sandi.":"The camera rejected the ONVIF request (HTTP 400{detail}). Check the ONVIF address, username, and password.","Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit.":"The ONVIF username or password is wrong. Try again in a few minutes.","Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya.":"The ONVIF address was not found (HTTP 404). Check the address.","Alamat itu bukan layanan ONVIF (HTTP {status}). Periksa lagi alamatnya.":"That address is not an ONVIF service (HTTP {status}). Check the address.","Kamera bermasalah saat menjawab ONVIF (HTTP {status}).":"The camera had a problem answering ONVIF (HTTP {status}).","Kamera menjawab HTTP {status} untuk permintaan ONVIF{detail}.":"The camera answered the ONVIF request with HTTP {status}{detail}.","ONVIF tersambung, tetapi kamera tidak punya profil video.":"ONVIF connected, but the camera has no video profile.","ONVIF tersambung, tetapi URL video tidak ditemukan.":"ONVIF connected, but the video URL was not found.","Perintah tidak valid.":"The command is not valid.","Kredensial kamera tidak ditemukan.":"The camera credentials were not found.","PTZ melewati batas waktu.":"PTZ timed out.","Output helper tidak valid.":"The helper output is not valid.","Helper berhenti.":"The helper stopped.","Helper PTZ berhenti sebelum perintah dijalankan.":"The PTZ helper stopped before running the command.","Helper PTZ berhenti sebelum perintah dijalankan: {reason}":"The PTZ helper stopped before running the command: {reason}","Helper PTZ gagal menjalankan perintah.":"The PTZ helper could not run the command.","Helper PTZ tidak dapat dijalankan: {reason}":"The PTZ helper could not start: {reason}","Helper PTZ untuk merek {brand} tidak ditemukan.":"No PTZ helper was found for the brand {brand}.","Direktori sementara helper PTZ tidak dapat dibuat: {reason}":"The temporary folder for the PTZ helper could not be created: {reason}","Berkas sandi helper PTZ tidak dapat dibuat: {reason}":"The password file for the PTZ helper could not be created: {reason}","Pipa input helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper input could not be created: {reason}","Pipa output helper PTZ tidak dapat dibuat: {reason}":"The PTZ helper output could not be created: {reason}","Python untuk helper PTZ tidak dapat dijalankan: {reason}":"Python for the PTZ helper could not start: {reason}","Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.":"Python for the PTZ helper was not found. Set SAWANG_PYTHON or provide a .venv.","Folder harus path absolut.":"The folder must be an absolute path.","Umur simpan harus 1–365 hari.":"Recordings must be kept for 1–365 days.","Batas ukuran harus 1–10000 GB.":"The size limit must be 1–10000 GB.","Durasi rekaman harus 1–15 menit.":"The recording length must be 1–15 minutes.","Daftar kamera tidak valid.":"The camera list is not valid.","Ruang penyimpanan hampir penuh.":"Storage is almost full.","Video terputus.":"The video was interrupted.","Tanggal tidak valid.":"The date is not valid.","ID rekaman tidak valid.":"The recording ID is not valid.","Rekaman tidak ditemukan.":"The recording was not found.","Path rekaman tidak valid.":"The recording path is not valid.","File rekaman tidak ada.":"The recording file does not exist.","Gagal memuat rekaman.":"Could not load recordings.","Gagal menyimpan pengaturan.":"Could not save the settings.","Gagal membuat folder rekaman.":"Could not create the recording folder.","Gagal membuka file rekaman.":"Could not open the recording file.","Gagal membuat file rekaman.":"Could not create the recording file.","Gagal menulis rekaman.":"Could not write the recording.","Gagal menulis audio rekaman.":"Could not write the recording audio.","Gagal menyimpan file rekaman.":"Could not save the recording file.","Server tidak mendukung event realtime.":"The server does not support realtime events.","Path harus absolut.":"The path must be absolute.","Path bukan folder.":"The path is not a folder.","Folder tidak ditemukan.":"The folder was not found.","Folder tidak bisa dibaca.":"The folder cannot be read.","Folder tidak bisa ditulis.":"The folder is not writable.","Nama folder tidak valid.":"The folder name is not valid.","Gagal membuat folder.":"Could not create the folder.","Nama aplikasi wajib diisi.":"Enter an app name.","Nama aplikasi maksimal 24 karakter.":"The app name can be up to 24 characters.","Nama aplikasi berisi karakter yang tidak didukung.":"The app name contains unsupported characters.","Label lokasi maksimal 40 karakter.":"The location label can be up to 40 characters.","Label lokasi berisi karakter yang tidak didukung.":"The location label contains unsupported characters.","Warna latar harus format #RRGGBB.":"The background color must use the format #RRGGBB.","Belum ada gambar latar.":"There is no background image yet.","Gambar belum dipilih.":"No image was chosen.","Ukuran gambar maksimal 2 MB.":"The image can be up to 2 MB.","Format gambar harus JPG, PNG, atau WebP.":"The image must be JPG, PNG, or WebP.","Gambar gagal dibaca.":"Could not read the image.","Gagal menyimpan tampilan.":"Could not save the appearance.","Gagal mengembalikan tampilan.":"Could not restore the appearance.","Gagal menyimpan gambar latar.":"Could not save the background image.","Gagal menghapus gambar latar.":"Could not delete the background image.","Perangkat ini tidak mendukung pembaruan dari aplikasi.":"This device cannot update from the app.","Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.":"Could not connect to GitHub. Check the internet connection of the device.","Belum ada rilis di GitHub.":"There is no release on GitHub yet.","GitHub menolak permintaan (HTTP {status}). Coba lagi nanti.":"GitHub rejected the request (HTTP {status}). Try again later.","Informasi versi tidak terbaca. Coba lagi nanti.":"The version information cannot be read. Try again later.","Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan.":"Could not save the update. Check the storage space.","Unduhan gagal. Coba lagi.":"The download failed. Try again.","Unduhan terputus. Coba lagi.":"The download was interrupted. Try again.","Berkas unduhan rusak. Coba lagi.":"The downloaded file is damaged. Try again.","Tidak dapat memasang pembaruan.":"Could not install the update.","Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat.":"The update is installed, but the app could not restart. Unplug the device, then plug it back in."};var dn="sawang-lang";function Gr(){try{return localStorage.getItem(dn)==="en"?"en":"id"}catch(e){return"id"}}var ma=Gr();function cn(){if(typeof document<"u")document.documentElement.lang=ma}cn();var We=()=>ma,Ca=()=>ma==="en"?"en-GB":"id-ID";function mn(e){ma=e,cn();try{localStorage.setItem(dn,e)}catch(a){}}var pn=(e,a)=>e.replace(/\{(\w+)\}/g,(t,i)=>(i in a)?String(a[i]):t),ut=null;function Kr(e){if(!ut)ut=Object.keys(ca).filter((a)=>a.indexOf("{")>=0).map((a)=>{let t=[],i=a.split(/\{(\w+)\}/).map((o,r)=>{if(r%2===0)return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return t.push(o),"([\\s\\S]*?)"}).join("");return{re:new RegExp(`^${i}$`),names:t,en:ca[a]}});for(let a of ut){let t=e.match(a.re);if(!t)continue;let i={};return a.names.forEach((o,r)=>{i[o]=t[r+1]}),pn(a.en,i)}return null}function n(e,a){let t=e;if(ma==="en"&&e)t=(Object.prototype.hasOwnProperty.call(ca,e)?ca[e]:null)||(a?null:Kr(e))||e;return a?pn(t,a):t}var v=(e)=>e;var H=z.bind(V),xa="PointerEvent"in window?"pointerdown":("ontouchstart"in window)?"touchstart":"mousedown";function Se(e=new Date){let a=(t)=>String(t).padStart(2,"0");return`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}`}function De(e){let a=new Date(e),t=(i)=>String(i).padStart(2,"0");return`${t(a.getHours())}:${t(a.getMinutes())}:${t(a.getSeconds())}`}function Pe(e){if(e>=1e9)return(e/1e9).toFixed(2)+" GB";if(e>=1e6)return(e/1e6).toFixed(1)+" MB";return Math.round(e/1000)+" KB"}function kn(e){if(e&&typeof e.catch==="function")e.catch(()=>{})}function pa(){let e=document;return e.fullscreenElement||e.webkitFullscreenElement||null}function Ea(e){let a=e,t=a.requestFullscreen||a.webkitRequestFullscreen;if(t){try{kn(t.call(a))}catch(r){}return}let o=a.tagName==="VIDEO"?a:a.querySelector("video");if(o&&o.webkitEnterFullscreen)try{o.webkitEnterFullscreen()}catch(r){}}function Ma(){let e=document,a=e.exitFullscreen||e.webkitExitFullscreen;if(!a)return;try{kn(a.call(e))}catch(t){}}var gn={brand:H`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,live:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>`,recordings:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>`,scan:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`,add:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8.5v7M8.5 12h7"/></svg>`,appearance:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none"/><path d="m20 16.5-4.5-4.5-6.5 6.5"/></svg>`,settings:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,eye:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,calendar:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,chevron:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,key:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3m-3 3l2 2m-4 0l2 2"/></svg>`,logout:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,menu:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,close:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,play:H`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,pause:H`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>`,vol:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,mute:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg>`,full:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,detail:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>`,ptz:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>`,edit:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l4 4"/></svg>`,trash:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/></svg>`,location:H`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,language:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,adb:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/></svg>`,update:H`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`},hn={soundOff:H`<span class="off"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><line x1="14" y1="9" x2="19" y2="14"/><line x1="19" y1="9" x2="14" y2="14"/></svg></span><span class="on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h3l4-3v12l-4-3H3z"/><path d="M14.5 9a4 4 0 0 1 0 6"/><path d="M17 6.5a7.5 7.5 0 0 1 0 11"/></svg></span>`,snap:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/></svg>`,full:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,minus:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,plus:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>`,up:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`,down:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,left:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,right:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,upLeft:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 17L7 7"/><path d="M7 11V7h4"/></svg>`,upRight:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M13 7h4v4"/></svg>`,downLeft:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L7 17"/><path d="M7 13v4h4"/></svg>`,downRight:H`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7L17 17"/><path d="M17 13v4h-4"/></svg>`};function J({name:e}){if(gn[e])return gn[e];if(hn[e])return hn[e];return null}function vn({onToggle:e}){let a=We()==="en";return H`<button
    type="button"
    class="lang-toggle"
    lang=${a?"id":"en"}
    aria-label=${a?"Ganti bahasa ke Indonesia":"Switch language to English"}
    title=${a?"Bahasa Indonesia":"English"}
    onClick=${e}
  >
    <span class=${a?"":"on"}>ID</span><span class=${a?"on":""}>EN</span>
  </button>`}function Ra(){return H`<svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg class="eye-shut" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
      <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.6 0 3-.3 4.3-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`}var qe=[],fn=!1,zr='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function yn(e){if(!e)return[];return Array.from(e.querySelectorAll(zr)).filter((a)=>a.getClientRects().length>0&&!a.hasAttribute("hidden"))}function Vr(){if(fn)return;fn=!0,document.addEventListener("keydown",(e)=>{if(!qe.length)return;let a=qe[qe.length-1];if(e.key==="Escape"){if(document.querySelector(".date-pop, .select-menu"))return;if(e.preventDefault(),e.stopPropagation(),a&&a.onClose)a.onClose();return}if(e.key!=="Tab"||!a.card)return;let t=yn(a.card);if(!t.length){e.preventDefault(),a.card.focus();return}let i=t[0],o=t[t.length-1],r=document.activeElement;if(e.shiftKey&&(r===i||!a.card.contains(r)))e.preventDefault(),o.focus();else if(!e.shiftKey&&(r===o||!a.card.contains(r)))e.preventDefault(),i.focus()},!0)}function Je({onClose:e,className:a,labelledBy:t,children:i}){let o=U(e);o.current=e;let r=U(null);return B(()=>{Vr();let s=document.activeElement,u={onClose:()=>o.current&&o.current(),card:r.current};qe.push(u),document.body.classList.add("modal-open");let d=r.current;if(d&&(!document.activeElement||!d.contains(document.activeElement))){let y=yn(d)[0];if(y)y.focus();else d.focus()}return()=>{let y=qe.indexOf(u);if(y>=0)qe.splice(y,1);if(!qe.length)document.body.classList.remove("modal-open");if(s&&s.focus&&document.contains(s))s.focus()}},[]),H`<div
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
  </div>`}function ea({value:e,options:a,onChange:t,invalid:i,ariaLabel:o}){let[r,s]=h(!1),u=U(null),d=U(null),y=U(null),c=a.find((m)=>m.value===e)||a[0]||{value:"",label:""};return B(()=>{if(!r)return;let m=u.current,l=(g)=>{if(m&&!m.contains(g.target))s(!1)},p=(g)=>{if(g.key==="Escape"){if(s(!1),g.stopPropagation(),y.current)y.current.focus()}};document.addEventListener(xa,l),document.addEventListener("keydown",p,!0);let b=d.current;if(b){let g=b.querySelector(".select-opt.active")||b.querySelector(".select-opt");if(g)g.focus()}return()=>{document.removeEventListener(xa,l),document.removeEventListener("keydown",p,!0)}},[r]),H`<div class="select-field" ref=${u} onKeyDown=${(m)=>{if(!r){if(m.key==="ArrowDown"||m.key==="ArrowUp")m.preventDefault(),s(!0);return}let l=d.current;if(!l)return;let p=Array.from(l.querySelectorAll(".select-opt"));if(!p.length)return;let b=p.indexOf(document.activeElement);if(m.key==="ArrowDown")m.preventDefault(),p[(b+1)%p.length].focus();else if(m.key==="ArrowUp")m.preventDefault(),p[(b-1+p.length)%p.length].focus();else if(m.key==="Home")m.preventDefault(),p[0].focus();else if(m.key==="End")m.preventDefault(),p[p.length-1].focus();else if(m.key==="Tab")s(!1)}}>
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
    ${r&&H`<ul class="select-menu" role="listbox" ref=${d}>
      ${a.map((m)=>H`<li key=${m.value}>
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
  </div>`}var bn=[v("Januari"),v("Februari"),v("Maret"),v("April"),v("Mei"),v("Juni"),v("Juli"),v("Agustus"),v("September"),v("Oktober"),v("November"),v("Desember")],Wr=[v("Min"),v("Sen"),v("Sel"),v("Rab"),v("Kam"),v("Jum"),v("Sab")];function La({value:e,onChange:a,ariaLabel:t,days:i}){let[o,r]=h(!1),[s,u]=h(new Date),[d,y]=h({left:8,top:8}),c=U(null),w=U(null),m=U(null),l=(x)=>{let[M,f,C]=x.split("-");return`${C}/${f}/${M}`},p=()=>{if(o){r(!1);return}if(e){let[G,W]=e.split("-").map(Number);u(new Date(G,W-1,1))}else u(new Date);let x=m.current.getBoundingClientRect(),M=268,f=Math.min(Math.max(8,x.left),window.innerWidth-M-8),C=320,I=x.bottom+6+C>window.innerHeight-8?Math.max(8,x.top-C-6):x.bottom+6;y({left:f,top:I}),r(!0)},b=(x)=>{if(r(!1),a)a(x)};B(()=>{if(!o)return;let x=(f)=>{let C=c.current,I=w.current;if(C&&C.contains(f.target))return;if(I&&I.contains(f.target))return;r(!1)},M=(f)=>{if(f.key==="Escape")r(!1),f.stopPropagation()};return document.addEventListener(xa,x),document.addEventListener("keydown",M,!0),()=>{document.removeEventListener(xa,x),document.removeEventListener("keydown",M,!0)}},[o]);let g=s.getFullYear(),S=s.getMonth(),_=new Date(g,S,1).getDay(),R=new Date(g,S+1,0).getDate(),P=Se(),F=[];for(let x=0;x<_;x++)F.push(H`<span key=${"e"+x}></span>`);for(let x=1;x<=R;x++){let M=`${g}-${String(S+1).padStart(2,"0")}-${String(x).padStart(2,"0")}`;F.push(H`<button
      key=${M}
      type="button"
      class=${"date-day"+(M===P?" today":"")+(M===e?" selected":"")+(i?i.indexOf(M)>=0?" has-rec":" no-rec":"")}
      aria-label=${`${x} ${n(bn[S])} ${g}`+(i&&i.indexOf(M)>=0?`, ${n("ada rekaman")}`:"")}
      aria-current=${M===e?"date":null}
      onClick=${()=>b(M)}
    >
      ${String(x)}
    </button>`)}return H`<div class="date-field" ref=${c}>
    <button
      type="button"
      class="date-btn"
      ref=${m}
      aria-haspopup="dialog"
      aria-label=${t||n("Pilih tanggal")}
      aria-expanded=${String(o)}
      onClick=${p}
    >
      <span class="date-label">${e?l(e):n("Pilih tanggal")}</span>
      <${J} name="calendar" />
    </button>
    ${o&&qt(H`<div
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
            onClick=${()=>u(new Date(g,S-1,1))}
          >
            ‹
          </button>
          <span class="date-title">${n(bn[S])} ${g}</span>
          <button type="button" class="date-nav" aria-label=${n("Bulan berikutnya")} onClick=${()=>u(new Date(g,S+1,1))}>
            ›
          </button>
        </div>
        <div class="date-grid">
          ${Wr.map((x)=>H`<span key=${x} class="date-dow">${n(x)}</span>`)}
          ${F}
        </div>
        <div class="date-foot">
          <button type="button" class="date-today" onClick=${()=>b(Se())}>
            ${n("Hari ini")}
          </button>
        </div>
      </div>`,document.body)}
  </div>`}function $n({title:e,body:a,okText:t,onClose:i}){return H`<${Je} onClose=${()=>i(!1)} labelledBy="confirmTitle">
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
  <//>`}var Da={name:"Sawang",label:"",backgroundColor:"",hasImage:!1,imageVersion:""},ga="#EFF1EE",dt=2097152,ct=24,mt=40;function Ce(e){let a=e||{};return{name:(a.name||Da.name).trim()||Da.name,label:(a.label||"").trim(),backgroundColor:(a.backgroundColor||"").trim(),hasImage:!!a.hasImage,imageVersion:a.imageVersion||""}}function qr(e){let a=Ce(e);return a.label?`${a.name} · ${a.label}`:a.name}function pt(e){if(!e.hasImage||!e.imageVersion)return"";return`/api/branding/background?v=${encodeURIComponent(e.imageVersion)}`}function _n(e){let a=Ce(e),t=a.backgroundColor?[`--brand-bg-color:${a.backgroundColor}`]:[],i=pt(a);if(i)t.push(`--brand-bg-image:url("${i}")`);return t.join(";")}function Ba(e,a,t){let i=document.querySelector(`meta[${e}="${a}"]`);if(i)i.setAttribute("content",t)}function wn(e){let a=Ce(e),t=qr(a);document.title=t,Ba("name","apple-mobile-web-app-title",a.name),Ba("property","og:site_name",a.name),Ba("property","og:title",n("{title} — Pantau kamera rumah",{title:t})),Ba("name","twitter:title",n("{title} — Pantau kamera rumah",{title:t}))}function Jr(e){return new Promise((a,t)=>{let i=new Image;i.onload=()=>a(i),i.onerror=()=>t(Error(v("Gambar tidak bisa dibaca."))),i.src=e})}function Zr(e,a){return new Promise((t)=>{if(typeof e.toBlob!=="function"){t(null);return}e.toBlob((i)=>t(i),"image/jpeg",a)})}async function Tn(e,a){let t=(e.type||"").toLowerCase(),i=/\.(jpe?g|png|webp)$/i.test(e.name||"");if(!/^image\/(jpeg|jpg|png|webp)$/.test(t)&&!((!t||t==="application/octet-stream")&&i))throw Error(v("Format gambar harus JPG, PNG, atau WebP."));if(!e.size)throw Error(v("Gambar kosong."));let o=URL.createObjectURL(e);try{let r=await Jr(o),s=r.naturalWidth||r.width,u=r.naturalHeight||r.height;if(!s||!u)throw Error(v("Gambar tidak bisa dibaca."));let d=document.createElement("canvas"),y=d.getContext("2d");if(!y){if(e.size<=dt)return e;throw Error(v("Gambar terlalu besar. Pilih gambar lain."))}let c=Math.min(1,1920/Math.max(s,u));d.width=Math.max(1,Math.round(s*c)),d.height=Math.max(1,Math.round(u*c));let w=/^#[0-9A-Fa-f]{6}$/.test(a)?a:ga;y.fillStyle=w,y.fillRect(0,0,d.width,d.height),y.drawImage(r,0,0,d.width,d.height);for(let m of[0.86,0.74,0.62]){let l=await Zr(d,m);if(l&&l.size>0&&l.size<=dt)return l}if(e.size<=dt)return e;throw Error(v("Gambar terlalu besar setelah diperkecil. Pilih gambar lain."))}finally{URL.revokeObjectURL(o)}}var Sn=z.bind(V);function Pn({mode:e,onAuth:a,branding:t,onToggleLang:i}){let o=Ce(t),[r,s]=h(""),[u,d]=h(""),[y,c]=h(!1),[w,m]=h(""),[l,p]=h(!1),b=U(null);B(()=>{if(s(""),d(""),c(!1),m(""),b.current)b.current.focus()},[e]);let g=async(_)=>{if(_.preventDefault(),m(""),e==="setup"){if(r.length<6){m(v("Kata sandi minimal 6 karakter."));return}if(r!==u){m(v("Kata sandi tidak sama."));return}}else if(!r){m(v("Kata sandi belum diisi."));return}p(!0);try{let R=await a(e,r);if(R)m(R||v("Gagal masuk."))}finally{p(!1)}},S=e==="setup";return Sn`<div id="authScreen" class="auth-screen">
    <form id="authForm" class="auth-card" novalidate onSubmit=${g}>
      <div class="brand" title=${o.label?`${o.name} · ${o.label}`:o.name}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${o.name}</h1>
          ${o.label&&Sn`<span class="brand-label">${o.label}</span>`}
        </span>
        <${vn} onToggle=${i} />
      </div>
      <h2 id="authTitle">${S?n("Buat kata sandi"):n("Masuk")}</h2>
      <p id="authSub" class="auth-sub">
        ${S?n("Kata sandi ini dipakai untuk membuka aplikasi."):n("Masukkan kata sandi untuk membuka aplikasi.")}
      </p>
      <label class="auth-field">
        ${n("Kata sandi")}
        <span class="pass-wrap">
          <input
            ref=${b}
            id="authPass"
            name="password"
            type=${y?"text":"password"}
            autocomplete=${S?"new-password":"current-password"}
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
            <${Ra} />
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
          value=${u}
          onInput=${(_)=>d(_.currentTarget.value)}
        />
      </label>
      <button id="authSubmit" type="submit" class="btn primary auth-submit" disabled=${l}>
        ${S?n("Simpan kata sandi"):n("Masuk")}
      </button>
      <p id="authMsg" class="auth-msg" role="alert">${n(w)}</p>
    </form>
  </div>`}var Aa=z.bind(V);function Cn({empty:e,routeType:a,brandName:t,brandLabel:i,onHome:o,onScan:r,onAdd:s,onRecordings:u,onSettings:d,updateBadge:y,canLogout:c,onLogout:w}){let[m,l]=h(!1);B(()=>{if(document.body.classList.toggle("nav-open",m),!m)return;let _=(R)=>{if(R.key==="Escape")l(!1)};return document.addEventListener("keydown",_),()=>{document.body.classList.remove("nav-open"),document.removeEventListener("keydown",_)}},[m]),B(()=>{if(typeof window>"u"||typeof document>"u")return;let _=!1,R=0,P=0,F=(f)=>{if(!window.matchMedia("(max-width: 760px)").matches)return;let C=f.touches[0];if(!C)return;if(!m&&C.clientX>24)return;_=!0,R=C.clientX,P=C.clientY},x=(f)=>{if(!_)return;_=!1;let C=f.changedTouches[0];if(!C)return;let I=C.clientX-R,G=C.clientY-P;if(Math.abs(G)>50||Math.abs(I)<Math.abs(G)*1.5)return;if(!m&&I>=60)l(!0);else if(m&&I<=-60)l(!1)},M=()=>{_=!1};return document.addEventListener("touchstart",F,{passive:!0}),document.addEventListener("touchend",x,{passive:!0}),document.addEventListener("touchcancel",M,{passive:!0}),()=>{document.removeEventListener("touchstart",F),document.removeEventListener("touchend",x),document.removeEventListener("touchcancel",M)}},[m]);let p=(_)=>()=>{l(!1),_()},b=a==="live"||a==="cam",g=a==="rec",S=i?`${t} · ${i}`:t;return Aa`<${Me}>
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
      <div class="brand" title=${S}>
        <${J} name="brand" />
        <span class="brand-text">
          <h1>${t}</h1>
          ${i&&Aa`<span class="brand-label">${i}</span>`}
        </span>
      </div>
    </header>
    <div class="nav-backdrop" hidden=${!m} onClick=${()=>l(!1)}></div>
    <aside class=${"sidebar"+(m?" open":"")} aria-label=${n("Navigasi utama")}>
      <div class="side-head">
        <div class="brand" title=${S}>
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
          onClick=${p(o)}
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
          ${y&&Aa`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
        </button>
      </nav>
      ${c&&Aa`<div class="side-foot">
        <button id="logoutBtn" type="button" class="btn side-link" title=${n("Keluar")} onClick=${p(w)}>
          <${J} name="logout" />
          <span class="side-label">${n("Keluar")}</span>
        </button>
      </div>`}
    </aside>
  <//>`}var Yr=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Xr=typeof window.ManagedMediaSource<"u"||typeof window.MediaSource<"u",ha=new URLSearchParams(location.search).get("mode")||(Yr||!Xr?"hls":"mse");function xn(e){return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/api/ws?src=${encodeURIComponent(e)}`}function Qr(e){if(/wrong user\/pass|user\/pass not provided/i.test(e))return v("Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit.");if(/no route to host|connection refused|dial tcp/i.test(e))return v("Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan.");return e.replace(/^(webrtc\/offer|mse):\s*streams:\s*/i,"")}function En(e,a,t){let i=!1,o=!1,r=null,s=null,u=()=>{},d=setTimeout(()=>{if(!o)m(v("Video tidak muncul. Tutup aplikasi lain yang sedang menonton kamera ini, lalu coba lagi."))},ha==="hls"?15000:12000),y=(l,p,b)=>{if(t)t(l,p,b)};y("",v("Menghubungkan"),v("Menghubungkan…"));let c=()=>{if(o||i)return;o=!0,clearTimeout(d),y("live","Live","")};e.onresize=()=>{if(e.videoWidth>0)c()},e.onloadedmetadata=()=>{if(e.videoWidth>0)c()};let w=()=>{if(i)return;i=!0,clearTimeout(d);try{if(s)s.close()}catch(l){}try{if(r)r.close()}catch(l){}u()},m=(l)=>{if(i)return;i=!0,clearTimeout(d),y("error",v("Gagal"),Qr(l||v("Gagal memuat video.")));try{if(s)s.close()}catch(p){}try{if(r)r.close()}catch(p){}u()};if(ha==="mse"){let l=a();s=new WebSocket(xn(l)),s.binaryType="arraybuffer";let p="ManagedMediaSource"in window?window.ManagedMediaSource:window.MediaSource,b=new p;e.src=URL.createObjectURL(b);let g=null,S=!1,_=0,R=[],P=()=>{if(!g||g.updating||!R.length||i)return;let M=R.shift();_-=M.byteLength;try{g.appendBuffer(M)}catch(f){if(f.name==="QuotaExceededError")if(R.unshift(M),_+=M.byteLength,e.buffered.length)try{g.remove(0,Math.max(0,e.currentTime-10))}catch(I){}else m(v("Video tersendat."));else m(f.message||v("Gagal memutar video."))}},F=()=>{if(!g||g.updating||i)return;let M=e.buffered;if(!M.length)return;let f=e.currentTime-15;if(f>M.start(0)+5)try{g.remove(M.start(0),f)}catch(C){}},x=()=>{if(S||s.readyState!==1||b.readyState!=="open")return;S=!0;let M=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac"].filter((f)=>p.isTypeSupported(`video/mp4; codecs="${f}"`));s.send(JSON.stringify({type:"mse",value:M.join(",")}))};u=()=>{if(e.src.indexOf("blob:")===0)URL.revokeObjectURL(e.src)},b.addEventListener("sourceopen",x,{once:!0}),s.onopen=x,s.onmessage=(M)=>{if(i)return;if(typeof M.data==="string"){let f;try{f=JSON.parse(M.data)}catch(C){return}if(f.type==="error")m(f.value||v("Gagal memuat video."));else if(f.type==="mse")try{g=b.addSourceBuffer(f.value),g.mode="segments",g.addEventListener("updateend",()=>{if(i)return;let C=e.buffered;if(C.length){let I=C.end(C.length-1);if(Math.abs(e.currentTime-I)>1.5)e.currentTime=Math.max(0,I-0.2)}F(),P()}),e.play().catch(()=>{}),P()}catch(C){m(C.message||v("Browser tidak mendukung pemutaran video ini."))}}else{let f=new Uint8Array(M.data);if(R.push(f),_+=f.byteLength,R.length>240||_>8388608)R.splice(0,Math.floor(R.length/2)),_=R.reduce((C,I)=>C+I.byteLength,0);P()}}}else if(ha==="hls")e.onerror=()=>m(v("Video tidak dapat diputar.")),e.src=`/api/stream.m3u8?src=${encodeURIComponent(a())}`,e.play().catch(()=>{}),u=()=>{e.onerror=null,e.removeAttribute("src"),e.load()};else{let l=a();s=new WebSocket(xn(l)),s.binaryType="arraybuffer",r=new RTCPeerConnection({iceServers:[]});let p=typeof r.addTransceiver==="function";if(p){let b=new MediaStream,g=r.addTransceiver("video",{direction:"recvonly"});b.addTrack(g.receiver.track);let S=r.addTransceiver("audio",{direction:"recvonly"});b.addTrack(S.receiver.track),e.srcObject=b}else r.onaddstream=(b)=>{e.srcObject=b.stream};s.onopen=async()=>{try{r.onicecandidate=(g)=>{if(g.candidate&&s.readyState===1)s.send(JSON.stringify({type:"webrtc/candidate",value:g.candidate.candidate}))};let b=p?await r.createOffer():await r.createOffer({offerToReceiveAudio:!0,offerToReceiveVideo:!0});await r.setLocalDescription(b),s.send(JSON.stringify({type:"webrtc/offer",value:r.localDescription.sdp}))}catch(b){m(v("Gagal menghubungkan."))}},s.onmessage=async(b)=>{try{let g=JSON.parse(b.data);if(g.type==="webrtc/candidate")await r.addIceCandidate({candidate:g.value,sdpMid:"0"});else if(g.type==="webrtc/answer")await r.setRemoteDescription({type:"answer",sdp:g.value});else if(g.type==="error")m(g.value||v("Gagal memuat video."))}catch(g){}}}if(s)s.onclose=()=>m(v("Koneksi terputus.")),s.onerror=()=>m(v("Gagal menghubungkan."));return w}var ei=z.bind(V);function Ia({videoRef:e,streamKey:a,getName:t,paused:i,onState:o,retry:r,style:s,ariaLabel:u,muted:d}){let y=U(t);y.current=t;let c=U(o);c.current=o;let w=U(d!==!1);return w.current=d!==!1,B(()=>{let m=e.current;if(m)m.muted=d!==!1},[d]),B(()=>{let m=e.current;if(!m||i)return;m.muted=w.current;let l=En(m,()=>y.current(),(p,b,g)=>{if(c.current)c.current(p,b,g)});return()=>{l()}},[a,i,r]),ei`<video ref=${e} autoplay playsinline style=${s} aria-label=${u}></video>`}var gt=null;function ht(e){gt=e}async function ft(e,a){return window.fetch(e,Object.assign({credentials:"same-origin"},a))}async function Mn(e,a){let t=await ft(e,a);if(t.status===401&&e.indexOf("/api/auth/")!==0){if(gt)gt()}return t}async function ee(e,a){let t=await Mn(e,a),i={};try{i=await t.json()}catch(o){}if(!t.ok){let o=t.status===502||t.status===503||t.status===504?v("Server tidak bisa dihubungi lewat tunnel. Coba lagi."):`HTTP ${t.status}`,r=Error(i.error||o);throw r.status=t.status,r}return i}var bt=()=>ft("/api/auth/status").then((e)=>e.json()),Rn=(e)=>ee("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Ln=(e)=>ee("/api/auth/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})}),Bn=()=>ft("/api/auth/logout",{method:"POST"}).catch(()=>{}),Dn=(e,a,t=!1)=>ee("/api/auth/password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current:e,password:a,reset:t})}),An=()=>ee("/api/streams"),In=()=>ee("/api/meta"),Nn=()=>ee("/api/scan"),On=(e)=>ee("/api/cameras/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),kt=(e)=>Mn("/api/cameras/test?name="+encodeURIComponent(e),{method:"DELETE"}).catch(()=>{}),jn=(e)=>ee("/api/cameras",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Hn=(e,a,t,i)=>ee("/api/cameras",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,newName:a,vendor:t,serial:i})}),Un=(e)=>ee("/api/cameras?name="+encodeURIComponent(e),{method:"DELETE"});var Fn=()=>ee("/api/branding",{cache:"no-store"}),Gn=(e)=>ee("/api/branding",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Kn=()=>ee("/api/branding",{method:"DELETE"}),zn=()=>ee("/api/branding/background",{method:"DELETE"}),Vn=(e,a="image/jpeg")=>ee("/api/branding/background",{method:"PUT",headers:{"Content-Type":a},body:e}),vt=()=>ee("/api/recordings/settings"),yt=(e)=>ee("/api/recordings/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Wn=()=>ee("/api/recordings/status"),qn=()=>ee("/api/recordings/usage"),Jn=(e)=>ee("/api/recordings?camera="+encodeURIComponent(e),{method:"DELETE"});function aa(e){if("EventSource"in window){let t=new EventSource("/api/recordings/events");return t.addEventListener("refresh",e),()=>t.close()}let a=window.setInterval(e,15000);return()=>window.clearInterval(a)}var Na=(e,a)=>{let[t,i,o]=a.split("-").map(Number),r=new URLSearchParams({camera:e||"",from:String(new Date(t,i-1,o).getTime()),to:String(new Date(t,i-1,o+1).getTime())});return ee("/api/recordings?"+r.toString())},Zn=(e)=>{let a=new URLSearchParams({camera:e,offset:String(-new Date().getTimezoneOffset())});return ee("/api/recordings/days?"+a.toString())},Oa=(e,a)=>`/api/recordings/file/${e}.mp4`+(a?"?dl=1":""),Yn=(e,a,t,i=4)=>ee("/api/ptz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,dir:a,action:t,speed:i})}),fa=()=>ee("/api/update/status"),Xn=()=>ee("/api/update/check",{method:"POST"}),Qn=()=>ee("/api/update/apply",{method:"POST"}),er=(e)=>ee("/api/fs/dirs?path="+encodeURIComponent(e||"")),ar=(e,a)=>ee("/api/fs/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({parent:e,name:a})});async function ja(e,a,t){let i=await vt(),o=new Set(e.concat([a])),r=new Set(i.cameras===null?o:i.cameras);if(t)r.add(a);else r.delete(a);let s=Array.from(o).every((u)=>r.has(u))?null:Array.from(r);return yt(Object.assign({},i,{cameras:s}))}var Ha=()=>ee("/api/adb"),tr=()=>ee("/api/adb/open",{method:"POST"});var Ua=z.bind(V),Ae="PointerEvent"in window;function Fa({camera:e,hasPtz:a,hasDiag:t,recording:i,paused:o,onOpen:r,onEdit:s,onDelete:u}){let{toast:d,askConfirm:y}=he(me),c=U(null),w=U(null),m=U(null),l=U(e.name);l.current=e.name;let[p,b]=h({state:"",label:v("Menghubungkan"),msg:""}),[g,S]=h(0),[_,R]=h(!1),[P,F]=h({s:1,x:0,y:0}),[x,M]=h(!1),[f,C]=h(!1),[I,G]=h(null),[W,Z]=h(!1),D=U(null),L=U(null),le=U(0),ne=U(0),pe=(k,E,K)=>{let A=w.current;if(!A)return{s:k,x:E,y:K};let Q=(k-1)*A.clientWidth/2,ie=(k-1)*A.clientHeight/2;return{s:k,x:Math.max(-Q,Math.min(Q,E)),y:Math.max(-ie,Math.min(ie,K))}},oe=(k)=>{let E=Math.max(1,Math.min(5,Math.round(k*100)/100));if(E===1)F({s:1,x:0,y:0});else F(pe(E,P.x,P.y))},ke=(k,E,K,A)=>{if(P.s===1||k&&k.closest&&k.closest(".overlay, button"))return!1;return D.current={id:E,x:K,y:A,vx:P.x,vy:P.y,s:P.s},M(!0),!0},X=(k,E,K)=>{let A=D.current;if(!A||k!==A.id)return;let Q=A.vx+(E-A.x),ie=A.vy+(K-A.y);F(pe(A.s,Q,ie))},ve=(k)=>{let E=D.current;if(!E||k!==E.id)return;D.current=null,M(!1)},Le=(k)=>{if(!ke(k.target,k.pointerId,k.clientX,k.clientY))return;k.currentTarget.setPointerCapture(k.pointerId)},_e=(k)=>X(k.pointerId,k.clientX,k.clientY),re=(k)=>ve(k.pointerId),q=(k)=>{let E=k.touches[0];if(E&&ke(k.target,E.identifier,E.clientX,E.clientY))k.preventDefault()},O=(k)=>{let E=D.current;if(!E)return;for(let K=0;K<k.touches.length;K++){let A=k.touches[K];if(A.identifier===E.id){k.preventDefault(),X(A.identifier,A.clientX,A.clientY);return}}},Y=(k)=>{for(let E=0;E<k.changedTouches.length;E++)ve(k.changedTouches[E].identifier)},ae=(k)=>{if(k.button!==0)return;if(!ke(k.target,-1,k.clientX,k.clientY))return;k.preventDefault();let E=(A)=>X(-1,A.clientX,A.clientY),K=()=>{window.removeEventListener("mousemove",E),window.removeEventListener("mouseup",K),ve(-1)};window.addEventListener("mousemove",E),window.addEventListener("mouseup",K)},ue=async(k,E)=>{try{let K=await Yn(l.current,k,E,4);if(K&&K.ok===!1)d(n("Gagal menggerakkan kamera: {reason}",{reason:n(K.error||v("tidak ada keterangan"))}))}catch(K){let A=K&&K.status?K.message||v("tidak ada keterangan"):v("server tidak bisa dihubungi");d(n("Gagal menggerakkan kamera: {reason}",{reason:n(A)}))}},se=()=>{let k=L.current;if(!k)return;let E=Math.max(0,500-(performance.now()-le.current));if(L.current=null,G(null),window.clearTimeout(ne.current),E>0)ne.current=window.setTimeout(()=>ue(k,"stop"),E);else ue(k,"stop")},xe=(k)=>{if(window.clearTimeout(ne.current),L.current===k)return;if(L.current){let E=L.current;L.current=null,G(null),ue(E,"stop")}L.current=k,le.current=performance.now(),G(k),ue(k,"start")};B(()=>{let k=()=>se();window.addEventListener("blur",k);let E=()=>Z(pa()===c.current);return document.addEventListener("fullscreenchange",E),document.addEventListener("webkitfullscreenchange",E),()=>{if(window.removeEventListener("blur",k),document.removeEventListener("fullscreenchange",E),document.removeEventListener("webkitfullscreenchange",E),window.clearTimeout(ne.current),L.current){let K=L.current;L.current=null,ue(K,"stop")}}},[]);let He=()=>{if(f)se();C(!f)},Ue=()=>{let k=m.current;if(!k||!k.videoWidth)return;let E=document.createElement("canvas");E.width=k.videoWidth,E.height=k.videoHeight;let K=E.getContext("2d");if(!K)return;K.drawImage(k,0,0),E.toBlob((A)=>{if(!A)return;let Q=document.createElement("a"),ie=URL.createObjectURL(A),fe="download"in HTMLAnchorElement.prototype;if(Q.href=ie,Q.download=`${l.current}-${Date.now()}.jpg`,!fe)Q.target="_blank";Q.click(),setTimeout(()=>URL.revokeObjectURL(ie),fe?1000:1e4)},"image/jpeg",0.9)},Ne=()=>{let k=c.current;if(!k)return;if(pa()===k)Ma();else Ea(k)},Fe=async()=>{let k=l.current;if(await y({title:n("Hapus kamera {name}?",{name:k}),body:n("Aplikasi menghapus kamera ini dari daftar. Kamera fisik dan rekaman tidak dihapus.")}))await u(k)},ye=(k,E,K)=>Ua`<button
    type="button"
    key=${k}
    data-dir=${k}
    class=${I===k?"active":""}
    aria-label=${E}
    onPointerDown=${(A)=>{A.preventDefault(),A.currentTarget.setPointerCapture(A.pointerId),xe(k)}}
    onPointerUp=${se}
    onPointerCancel=${se}
    onLostPointerCapture=${se}
    onTouchStart=${Ae?null:(A)=>{A.preventDefault(),xe(k)}}
    onTouchEnd=${Ae?null:se}
    onTouchCancel=${Ae?null:se}
    onMouseDown=${Ae?null:(A)=>{if(A.button!==0)return;if(A.preventDefault(),L.current===k)return;xe(k);let Q=()=>{window.removeEventListener("mouseup",Q),se()};window.addEventListener("mouseup",Q)}}
    onKeyDown=${(A)=>{if((A.key==="Enter"||A.key===" ")&&!A.repeat)A.preventDefault(),xe(k)}}
    onKeyUp=${(A)=>{if(A.key==="Enter"||A.key===" ")se()}}
    onBlur=${se}
  >
    <${J} name=${K} />
  </button>`,j="cam"+(ha==="mse"?" mse":"")+(P.s>1?" zoomed":"")+(x?" dragging":"");return Ua`<article class=${j} data-name=${e.name} ref=${c}>
    <div
      class="stage"
      ref=${w}
      onPointerDown=${Le}
      onPointerMove=${_e}
      onPointerUp=${re}
      onPointerCancel=${re}
      onTouchStart=${Ae?null:q}
      onTouchMove=${Ae?null:O}
      onTouchEnd=${Ae?null:Y}
      onTouchCancel=${Ae?null:Y}
      onMouseDown=${Ae?null:ae}
    >
      <${Ia}
        videoRef=${m}
        streamKey=${e.id}
        muted=${!_}
        getName=${()=>l.current}
        paused=${o}
        retry=${g}
        style=${`transform:translate(${P.x}px, ${P.y}px) scale(${P.s})`}
        ariaLabel=${n("Video langsung {name}",{name:e.name})}
        onState=${(k,E,K)=>b({state:k,label:E,msg:K||""})}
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
          <button type="button" class="iconbtn snap" aria-label=${n("Ambil gambar JPG")} title=${n("Simpan gambar JPG")} onClick=${Ue}>
            <${J} name="snap" />
          </button>
          <button
            type="button"
            class="iconbtn full"
            aria-label=${W?n("Keluar layar penuh"):n("Layar penuh")}
            title=${n("Layar penuh")}
            onClick=${Ne}
          >
            <${J} name="full" />
          </button>
        </div>
      </div>
      <div class=${"msg"+(p.msg?" show":"")}>
        <span class="msg-text">${n(p.msg)}</span>
        <button type="button" class="retry" hidden=${p.state!=="error"} onClick=${()=>S(g+1)}>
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
        ${a&&Ua`<button type="button" class="btn ptz-toggle" aria-expanded=${String(f)} onClick=${He}>
          <${J} name="ptz" /><span>PTZ</span>
        </button>`}
        <button type="button" class="btn edit" onClick=${()=>s(e.name)}>
          <${J} name="edit" /><span>${n("Ubah")}</span>
        </button>
        <button type="button" class="btn del" aria-label=${n("Hapus kamera")} onClick=${Fe}>
          <${J} name="trash" /><span>${n("Hapus")}</span>
        </button>
      </div>
      ${a&&Ua`<div class="ptz" role="group" aria-label=${n("Kontrol PTZ")} hidden=${!f}>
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
  </article>`}var $t=z.bind(V),nr=[{value:"",label:v("Otomatis")},{value:"ezviz",label:"EZVIZ"},{value:"hikvision",label:"Hikvision"},{value:"dahua",label:"Dahua"},{value:"imou",label:"Imou"},{value:"reolink",label:"Reolink"},{value:"tapo",label:"TP-Link Tapo"},{value:"xiaomi",label:"Xiaomi"},{value:"v380",label:"V380"}];function rr(e){if(!e)return v("Nama kamera belum diisi.");if(!/^[a-z0-9_-]{1,32}$/.test(e))return v("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.");return""}function ir({mode:e,editName:a,editMeta:t,prefill:i,streams:o,onClose:r,onSaved:s,onRenamed:u}){let{toast:d}=he(me),y=e==="edit"?a||"":"",[c,w]=h({name:y,ip:e==="add"&&i&&i.ip?i.ip:"",user:"",pass:"",url:"",serial:e==="edit"&&t?t.serial:"",record:!0}),[m,l]=h(e==="edit"&&t?t.vendor:""),[p,b]=h({}),[g,S]=h(!1),[_,R]=h(null),[P,F]=h(0),[x,M]=h(!1),[f,C]=h(""),[I,G]=h("preview-state"),[W,Z]=h({state:"",label:"",msg:""}),[D,L]=h(!1),[le,ne]=h(!1),[pe,oe]=h({text:"",ok:!0}),ke=U(e==="add"&&i&&i.xaddr?i.xaddr:""),X=U(null);X.current=_;let ve=U(null),Le=U(null),_e=U({});_e.current.name=ve.current;let re=(j,k)=>(E)=>{if(_e.current[j]=E,k)k.current=E};B(()=>{if(ve.current){if(ve.current.focus(),y)ve.current.select()}return()=>{if(X.current&&X.current.name)kt(X.current.name)}},[]);let q=(j)=>{b((k)=>{if(!(j in k))return k;let E=Object.assign({},k);return delete E[j],E})},O=(j)=>{if(j&&X.current&&X.current.name)kt(X.current.name);R(null),M(!1),C(""),G("preview-state"),Z({state:"",label:"",msg:""})},Y=(j,k)=>{if(w((E)=>{let K=Object.assign({},E);return K[j]=k,K}),q(j),X.current)O(!0)},ae=(j)=>{if(l(j),q("vendor"),j!=="ezviz")w((k)=>Object.assign({},k,{serial:""}));if(X.current)O(!0)},ue=(j)=>{let k={},E=c.name.trim();if(j){let Be=rr(E);if(Be)k.name=Be}let K=c.ip.trim(),A=c.url.trim(),Q=c.serial.trim();if(Q&&!/^[A-Za-z0-9_-]{4,64}$/.test(Q))k.serial=v("Nomor seri tidak valid.");if(Q&&!m)k.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");let ie="",fe="";if(A.indexOf("rtsp://")===0||A.indexOf("rtsps://")===0)ie=A;else if(A.indexOf("/")===0)fe=A;else if(A)k.url=v("Alamat video harus diawali rtsp:// atau /.");if(!K&&!ie&&!ke.current&&!k.url)k.ip=v("Isi IP kamera atau alamat video kamera.");if(Object.keys(k).length)return{errors:k};return{errors:k,body:{name:E,ip:K,user:c.user,pass:c.pass,url:ie,path:fe,xaddr:ke.current,vendor:m,serial:Q}}},se=(j)=>{b(j);let k=Object.keys(j)[0];if(k){let E=_e.current[k];if(E&&E.focus)E.focus()}},xe=async()=>{oe({text:"",ok:!0}),b({});let j=ue(!1);if(Object.keys(j.errors).length){se(j.errors);return}let k=c.name.trim()||"preview",E=Object.assign({},j.body,{name:k});O(!0),L(!0),M(!0),C("Menguji koneksi…"),G("preview-state");try{let K=await On(E),A={name:K.preview,brand:K.brand||"",model:K.model||""};X.current=A,R(A),F((ie)=>ie+1);let Q=[A.brand,A.model].filter(Boolean).join(" ");C(Q?n("Terhubung: {camera}",{camera:Q}):n("Terhubung. Menunggu video…"))}catch(K){G("preview-state error"),C(K.message||v("Gagal menghubungkan."))}finally{L(!1)}},He=(j,k,E)=>{if(Z({state:j,label:k,msg:E||""}),j==="live"){let K=X.current,A=K?[K.brand,K.model].filter(Boolean).join(" "):"";G("preview-state ok"),C(A?n("Terhubung: {camera}",{camera:A}):n("Langsung"))}else if(j==="error")G("preview-state error"),C(E||v("Gagal menghubungkan."))},Ue=async(j)=>{j.preventDefault(),oe({text:"",ok:!0});let k=c.name.trim();if(y){let Q=rr(k);if(Q){se({name:Q});return}let ie=c.serial.trim(),fe={};if(ie&&!/^[A-Za-z0-9_-]{4,64}$/.test(ie))fe.serial=v("Nomor seri tidak valid.");if(ie&&!m)fe.vendor=v("Pilih merek kamera kalau ingin mengisi nomor seri.");if(Object.keys(fe).length){se(fe);return}let Be=m!==(t?.vendor||"")||ie!==(t?.serial||"");if(k===y&&!Be){r();return}ne(!0);try{await Hn(y,k,m,ie);let Ge=y;r(),d(k===y?n("Kamera {name} diperbarui",{name:k}):n("Kamera {old} diubah menjadi {name}",{old:Ge,name:k})),u(Ge,k)}catch(Ge){oe({text:Ge.message||v("Gagal menyimpan."),ok:!1})}finally{ne(!1)}return}b({});let E=ue(!0);if(Object.keys(E.errors).length){se(E.errors);return}ne(!0);let K=X.current?Object.assign({},E.body,{preview:X.current.name}):E.body,A=c.record;try{let Q=await jn(K),ie=[Q.brand,Q.model].filter(Boolean).join(" "),fe="";try{await ja(Object.keys(o),k,A)}catch(Be){fe=Be.message||v("tidak ada keterangan")}if(O(!0),r(),s(k),d(ie?n("Kamera {name} ditambahkan ({camera})",{name:k,camera:ie}):n("Kamera {name} ditambahkan",{name:k})),fe)d(n("Kamera ditambahkan, tapi pengaturan rekaman gagal: {reason}",{reason:n(fe)}))}catch(Q){if(I.indexOf("error")>=0)C(""),G("preview-state"),M(!1),R(null);oe({text:Q.message||v("Gagal menyimpan."),ok:!1})}finally{ne(!1)}},Ne=m==="ezviz",Fe=m&&m!=="ezviz"?n("{brand}: tidak perlu isian tambahan. Arah kamera bisa dikontrol otomatis lewat ONVIF.",{brand:(nr.find((j)=>j.value===m)||{label:m}).label}):"",ye=(j)=>$t`<span class="field-error" data-error-for=${j} hidden=${!p[j]}>${n(p[j]||"")}</span>`;return $t`<${Je} onClose=${()=>{O(!0),r()}} labelledBy="addTitle">
    <form id="addForm" class=${y?"editing":""} novalidate onSubmit=${Ue}>
      <div class="dialog-head">
        <h2 id="addTitle">${y?n("Ubah kamera"):n("Tambah kamera")}</h2>
        <button
          type="button"
          class="iconbtn"
          aria-label=${n("Tutup")}
          onClick=${()=>{O(!0),r()}}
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
            onInput=${(j)=>Y("name",j.currentTarget.value)}
          />
          ${ye("name")}
        </label>
        <div class="vendor-field">
          <span class="field-label">${n("Merek kamera")}</span>
          <${ea}
            value=${m}
            options=${nr.map((j)=>({value:j.value,label:n(j.label)}))}
            invalid=${!!p.vendor}
            ariaLabel=${n("Merek kamera")}
            onChange=${ae}
          />
          <span class="field-hint" id="vendorHint" hidden=${!Fe}>${Fe}</span>
          ${ye("vendor")}
        </div>
        <label class="wide" id="serialWrap" hidden=${!Ne}>
          ${n("Nomor seri kamera (SN)")}
          <input
            ref=${re("serial")}
            name="serial"
            id="serialInput"
            autocomplete="off"
            placeholder=${n("mis. E38485058")}
            class=${p.serial?"invalid":null}
            value=${c.serial}
            onInput=${(j)=>Y("serial",j.currentTarget.value)}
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
            onInput=${(j)=>Y("ip",j.currentTarget.value)}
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
            onInput=${(j)=>Y("user",j.currentTarget.value)}
          />
        </label>
        <label>
          ${n("Kata sandi")}
          <span class="pass-wrap">
            <input
              ref=${re("pass")}
              name="pass"
              type=${g?"text":"password"}
              autocomplete="off"
              value=${c.pass}
              onInput=${(j)=>Y("pass",j.currentTarget.value)}
            />
            <button
              type="button"
              class="pass-toggle"
              aria-label=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              aria-pressed=${String(g)}
              title=${g?n("Sembunyikan kata sandi"):n("Tampilkan kata sandi")}
              onClick=${()=>{S(!g),window.setTimeout(()=>{if(_e.current.pass)_e.current.pass.focus()},0)}}
            >
              <${Ra} />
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
            onInput=${(j)=>Y("url",j.currentTarget.value)}
          />
          ${ye("url")}
        </label>
        <label class="rec-toggle add-rec-toggle">
          <span>${n("Rekam kamera ini")}</span>
          <input
            type="checkbox"
            name="record"
            checked=${c.record}
            onChange=${(j)=>w((k)=>Object.assign({},k,{record:j.currentTarget.checked}))}
          />
        </label>
      </div>
      <p class="hint add-hint">${n("Kalau alamat video dikosongkan, aplikasi mencarinya otomatis.")}</p>
      <div id="addPreview" class="preview" hidden=${!x}>
        <div id="previewMount">
          ${_&&$t`<div class="preview-cam">
            <${Ia}
              videoRef=${Le}
              streamKey=${P}
              getName=${()=>X.current?X.current.name:""}
              retry=${P}
              ariaLabel=${n("Pratinjau kamera")}
              onState=${He}
            />
            <span class=${"state "+W.state} hidden=${!W.label}>${n(W.label)}</span>
            <div class=${"msg"+(W.msg?" show":"")}>
              <span class="msg-text">${n(W.msg)}</span>
              <button type="button" class="retry" hidden=${W.state!=="error"} onClick=${xe}>
                ${n("Coba lagi")}
              </button>
            </div>
          </div>`}
        </div>
        <p id="previewState" class=${I} role="status" aria-live="polite">${n(f)}</p>
      </div>
      <p id="addResult" class=${"result "+(pe.ok?"ok":"error")} role="status" hidden=${!pe.text}>
        ${n(pe.text)}
      </p>
      <div class="dialog-actions">
        <button
          id="addCancel"
          type="button"
          class="btn"
          onClick=${()=>{O(!0),r()}}
        >
          ${n("Batal")}
        </button>
        <button id="addTest" type="button" class="btn" disabled=${D} onClick=${xe}>
          ${D?n("Menguji…"):n("Uji koneksi")}
        </button>
        <button id="addSave" type="submit" class="btn primary" disabled=${le}>
          ${le?n("Menyimpan…"):n("Simpan")}
        </button>
      </div>
    </form>
  <//>`}var Ga=z.bind(V),or=7;function ai(e,a){if(a<=or)return Array.from({length:a},(t,i)=>i+1);if(e<=4)return[1,2,3,4,5,0,a];if(e>=a-3)return[1,0,a-4,a-3,a-2,a-1,a];return[1,0,e-1,e,e+1,0,a]}function sr({page:e,pages:a,onPage:t}){let i=(o)=>{o.preventDefault();let r=o.currentTarget.elements.namedItem("page"),s=Math.floor(Number(r.value));if(r.value="",s>=1)t(Math.min(s,a))};return Ga`<nav class="rec-pager" aria-label=${n("Halaman rekaman")}>
    <div class="pager-row">
      <button type="button" class="pager-btn" aria-label=${n("Halaman sebelumnya")} disabled=${e===1} onClick=${()=>t(e-1)}>‹</button>
      ${ai(e,a).map((o,r)=>o?Ga`<button
              key=${o}
              type="button"
              class=${"pager-btn"+(o===e?" active":"")}
              aria-label=${n("Halaman {page}",{page:o})}
              aria-current=${o===e?"page":void 0}
              onClick=${()=>t(o)}
            >
              ${o}
            </button>`:Ga`<span key=${"gap"+r} class="pager-gap" aria-hidden="true">…</span>`)}
      <button type="button" class="pager-btn" aria-label=${n("Halaman berikutnya")} disabled=${e===a} onClick=${()=>t(e+1)}>›</button>
    </div>
    ${a>or&&Ga`<form class="pager-jump" onSubmit=${i}>
      <label>${n("Ke halaman")} <input name="page" type="number" inputmode="numeric" min="1" max=${a} required /></label>
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>`}
  </nav>`}var je=z.bind(V),Ka=15,Ze={hour:"",page:1};function lr(e){let a=e.get("hour")||"",t=e.get("page")||"";return{hour:/^([01]\d|2[0-3])$/.test(a)?a:"",page:/^[1-9]\d{0,4}$/.test(t)?Number(t):1}}function za(e,{hour:a,page:t}){if(a)e.set("hour",a);if(t>1)e.set("page",String(t))}function ti(e){let a=new Date(e.startedAt).getHours(),t=new Date(e.endedAt).getHours(),i=[a];for(let o=a+1;o<=(t<a?23:t);o++)i.push(o);return i}function Va({segments:e,loading:a,error:t,activeId:i,showCamera:o,position:r,onPosition:s,onPick:u}){let{hour:d,page:y}=r,c=Qe(()=>{let b=new Map;for(let g of e)for(let S of ti(g)){let _=String(S).padStart(2,"0"),R=b.get(_);if(R)R.push(g);else b.set(_,[g])}return b},[e]);if(a)return je`<p class="rec-empty">${n("Memuat rekaman…")}</p>`;if(t)return je`<p class="rec-empty">${n("Gagal memuat rekaman: {reason}",{reason:n(t)})}</p>`;if(!e.length)return je`<p class="rec-empty">${n("Belum ada rekaman pada tanggal ini.")}</p>`;let w=c.get(d)||e,m=Math.ceil(w.length/Ka),l=Math.min(y,m),p=[{value:"",label:n("Semua jam ({count})",{count:e.length})}].concat(Array.from(c.keys()).sort().map((b)=>({value:b,label:`${b}:00–${b}:59 (${c.get(b).length})`})));return je`<${Me}>
    ${e.length>Ka&&je`<div class="rec-hour">
      <${ea}
        value=${c.has(d)?d:""}
        options=${p}
        ariaLabel=${n("Pilih jam")}
        onChange=${(b)=>s({hour:b,page:1})}
      />
    </div>`}
    <ul class="rec-list" key=${d+"/"+l}>
      ${w.slice((l-1)*Ka,l*Ka).map((b)=>je`<li key=${b.id} class=${i===b.id?"rec-active":""}>
          <button
            type="button"
            class=${"rec-item"+(i===b.id?" active":"")}
            onClick=${()=>u(b)}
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
    ${m>1&&je`<${sr} page=${l} pages=${m} onPage=${(b)=>s({hour:d,page:b})} />`}
  <//>`}var ni=z.bind(V);function Wa(e,a){let[t,i]=h(null);return B(()=>{let o=!0;return Zn(e).then((r)=>o&&i(r.days||[])).catch(()=>o&&i(null)),()=>{o=!1}},[e,a]),t}var ur=(e)=>{let[a,t,i]=e.split("-").map(Number);return new Date(a,t-1,i).toLocaleDateString(Ca(),{day:"numeric",month:"short",year:"numeric"})};function qa({days:e}){if(!e||!e.length)return null;let a=ur(e[0]),t=ur(e[e.length-1]);return ni`<p class="rec-days">
    ${e.length===1?n("Ada rekaman: {day}",{day:a}):n("Ada rekaman: {from} – {to} ({count} hari)",{from:a,to:t,count:e.length})}
  </p>`}var _t=z.bind(V),Ja="PointerEvent"in window;function dr(e){if(!Number.isFinite(e))return"0:00";let a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${String(t).padStart(2,"0")}`}function Za({src:e,label:a,variant:t,onBackLive:i,onClose:o,toast:r}){let s=U(null),u=U(null),d=U(null),y=U(!1),[c,w]=h(!1),[m,l]=h(!1),[p,b]=h({text:"0:00 / 0:00",seek:0}),g=U(r);g.current=r,B(()=>{let f=u.current;if(!f||!e)return;f.muted=!1,l(!1),f.src=e,y.current=!1,b({text:"0:00 / 0:00",seek:0}),f.play().catch(()=>{});let C=()=>w(!f.paused),I=()=>l(f.muted),G=()=>{let Z=`${dr(f.currentTime)} / ${dr(f.duration)}`;if(!y.current&&Number.isFinite(f.duration)&&f.duration>0){let D=Math.round(f.currentTime/f.duration*1000);b({text:Z,seek:D})}else b((D)=>({text:Z,seek:D.seek}))},W=()=>{let Z=f.error&&f.error.code;if(Z&&g.current)g.current(n("Rekaman tidak dapat diputar di browser ini (kode {code}).",{code:Z}))};return f.addEventListener("play",C),f.addEventListener("pause",C),f.addEventListener("timeupdate",G),f.addEventListener("loadedmetadata",G),f.addEventListener("durationchange",G),f.addEventListener("volumechange",I),f.addEventListener("error",W),C(),I(),G(),()=>{f.removeEventListener("play",C),f.removeEventListener("pause",C),f.removeEventListener("timeupdate",G),f.removeEventListener("loadedmetadata",G),f.removeEventListener("durationchange",G),f.removeEventListener("volumechange",I),f.removeEventListener("error",W),f.pause(),f.removeAttribute("src"),f.load()}},[e]);let S=()=>{let f=u.current;if(!f)return;if(f.paused)f.play().catch(()=>{});else f.pause()},_=()=>{let f=u.current;if(!f)return;f.muted=!f.muted,l(f.muted)},R=()=>{if(pa()){Ma();return}let f=s.current&&s.current.closest(".cam-playback")||s.current;if(f)Ea(f)},P=()=>{y.current=!0},F=(f)=>{let C=u.current,I=Number(f.currentTarget.value);if(b((G)=>({text:G.text,seek:I})),C&&Number.isFinite(C.duration)&&C.duration>0)C.currentTime=I/1000*C.duration},x=()=>{y.current=!1},M=_t`<input
    ref=${d}
    type="range"
    class="pseek"
    min="0"
    max="1000"
    step="1"
    value=${String(p.seek)}
    aria-label=${n("Posisi video")}
    onPointerDown=${P}
    onInput=${F}
    onPointerUp=${x}
    onPointerCancel=${x}
    onTouchStart=${Ja?null:P}
    onTouchEnd=${Ja?null:x}
    onTouchCancel=${Ja?null:x}
    onMouseDown=${Ja?null:()=>{P();let f=()=>{window.removeEventListener("mouseup",f),x()};window.addEventListener("mouseup",f)}}
    onBlur=${x}
  />`;if(t==="cam")return _t`<div class="cam-playback player" ref=${s}>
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
        <button type="button" class="btn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${S}>
          <${J} name=${c?"pause":"play"} />
        </button>
        <span class="ptime">${p.text}</span>
        ${M}
        <button type="button" class="btn pb-live" onClick=${i}>
          ${n("Kembali ke kamera")}
        </button>
      </div>
    </div>`;return _t`<div class="player" ref=${s}>
    <video ref=${u} playsinline aria-label=${a||n("Rekaman")}></video>
    <div class="pctl">
      <button type="button" class="pbtn pplay" aria-label=${c?n("Jeda"):n("Putar")} onClick=${S}>
        <${J} name=${c?"pause":"play"} />
      </button>
      <span class="ptime">${p.text}</span>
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
  </div>`}var wt=z.bind(V);function cr({camera:e,hasPtz:a,hasDiag:t,paused:i,streams:o,initialDate:r="",initialPosition:s=Ze,recStatus:u,refreshStatus:d,recVersion:y,onBack:c,onEdit:w,onDelete:m}){let{toast:l}=he(me),[p,b]=h(r||Se()),[g,S]=h(s),[_,R]=h([]),[P,F]=h(!0),[x,M]=h(""),[f,C]=h(null),[I,G]=h(null),W=Wa(e.name,`${y}/${p}/${_.length>0}`),Z=U(null);B(()=>{b(r||Se()),S(s)},[s]),B(()=>{let O=new URLSearchParams({date:p||Se()});za(O,g);let Y=`#/cam/${e.name}?${O.toString()}`;if(location.hash!==Y)history.replaceState(null,"",Y)},[e.name,p,g]);let D=u&&u.cameras?u.cameras[e.name]:void 0,L=!!D&&D.state==="recording",le=!u||!u.settings?!0:u.settings.cameras===null||u.settings.cameras.indexOf(e.name)>=0,[ne,pe]=h(le);B(()=>{pe(le)},[le,e.name]);let oe=!!(u&&u.cameras),ke=!1,X="",ve="rec-note";if(oe)if(D&&D.state==="recording")ke=!1;else if(D&&D.state==="connecting")ke=!0,X=n("Menghubungkan perekam…");else if(D&&D.state==="error")ke=!0,X=n("Rekaman gagal: {reason}",{reason:n(D.error||v("tidak ada keterangan"))}),ve="rec-note error";else ke=!0,X=n("Rekaman mati untuk kamera ini. Aktifkan di Setelan rekaman.");B(()=>{let O=!0,Y=async(ue=!1)=>{if(!ue)F(!0),M("");try{let se=await Na(e.name,p||Se());if(!O)return;R(se.segments||[])}catch(se){if(!O||ue)return;R([]),M(se.message||v("tidak ada keterangan"))}finally{if(O&&!ue)F(!1)}};Y();let ae=aa(()=>{Y(!0)});return()=>{O=!1,ae()}},[e.name,p,y]),B(()=>{if(D&&D.state==="connecting"){let O=setTimeout(()=>d(),1000);return()=>clearTimeout(O)}},[u,e.name]),B(()=>{if(I&&Z.current){let O=Z.current.getBoundingClientRect(),Y=window.innerHeight||document.documentElement.clientHeight,ae=0;if(O.top<0)ae=O.top;else if(O.bottom>Y)ae=Math.min(O.bottom-Y,O.top);if(ae)window.scrollBy(0,ae)}},[I]);let Le=(O)=>{G(null),C(null),b(O),S(Ze)},_e=(O)=>{C(O.id),G(O)},re=()=>{G(null),C(null),d()},q=async(O)=>{let Y=O.currentTarget.checked;pe(Y);try{await ja(o,e.name,Y),l(n(Y?v("Rekaman {name} diaktifkan"):v("Rekaman {name} dimatikan"),{name:e.name})),d(),setTimeout(()=>d(),1500)}catch(ae){pe(!Y),l(n("Gagal mengubah pengaturan rekaman: {reason}",{reason:n(ae.message||v("tidak ada keterangan"))}))}};return wt`<section id="cameraPage" class="camera-page">
    <div class="page-head">
      <button id="camBack" type="button" class="btn" onClick=${c}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2 id="camPageTitle">${e.name}</h2>
        <span class="page-sub">${n("Detail kamera")}</span>
      </div>
      <span id="camRecBadge" class="rec page-rec" hidden=${!L}>REC</span>
    </div>
    <div class="cam-layout">
      <div class="cam-tile">
        <div id="camPageTile" hidden=${!!I}>
          ${!I&&wt`<${Fa}
            key=${e.id}
            camera=${e}
            hasPtz=${a}
            hasDiag=${t}
            recording=${L}
            paused=${i}
            onOpen=${()=>{}}
            onEdit=${w}
            onDelete=${m}
          />`}
        </div>
        ${I&&wt`<div ref=${Z}>
          <${Za}
            key=${I.id}
            src=${Oa(I.id,!1)}
            variant="cam"
            label=${n("Memutar {from}–{to}",{from:De(I.startedAt),to:De(I.endedAt)})}
            onBackLive=${re}
            toast=${l}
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
                onChange=${q}
              />
              <span>${n("Rekam kamera ini")}</span>
            </label>
            <${La} value=${p} ariaLabel=${n("Pilih tanggal")} days=${W} onChange=${Le} />
          </div>
        </div>
        <${qa} days=${W} />
        <p id="camRecNote" class=${ve} hidden=${!ke}>${X}</p>
        <${Va}
          segments=${_}
          loading=${P}
          error=${x}
          activeId=${f}
          showCamera=${!1}
          position=${g}
          onPosition=${S}
          onPick=${_e}
        />
      </div>
    </div>
  </section>`}var Tt=z.bind(V);function mr({streams:e,streamsReady:a=!0,initialCamera:t="",initialDate:i="",initialPosition:o=Ze,recVersion:r,onBack:s,onOpenSettings:u}){let{toast:d}=he(me),[y,c]=h(t),[w,m]=h(i||Se()),[l,p]=h(o),[b,g]=h([]),[S,_]=h(!0),[R,P]=h(""),[F,x]=h(null),[M,f]=h(null),C=Wa(y,`${r}/${w}/${b.length>0}`),I=[{value:"",label:n("Semua kamera")}].concat(e.map((L)=>({value:L,label:L}))),G=e.join("|");B(()=>{c(t),m(i||Se()),p(o)},[o]),B(()=>{if(!a||!y)return;if(e.indexOf(y)<0)c("")},[a,G,y]),B(()=>{let L=new URLSearchParams;if(y)L.set("camera",y);L.set("date",w||Se()),za(L,l);let le=`#/rekaman?${L.toString()}`;if(location.hash!==le)history.replaceState(null,"",le)},[y,w,l]),B(()=>{f(null),x(null);let L=!0,le=async(pe=!1)=>{if(!pe)_(!0),P("");try{let oe=await Na(y,w||Se());if(!L)return;g(oe.segments||[])}catch(oe){if(!L||pe)return;g([]),P(oe.message||v("tidak ada keterangan"))}finally{if(L&&!pe)_(!1)}};le();let ne=aa(()=>{le(!0)});return()=>{L=!1,ne()}},[y,w,r]);let W=(L)=>{c(L),p(Ze)},Z=(L)=>{m(L),p(Ze)},D=(L)=>{x(L.id),f(L)};return Tt`<section id="recordingsPage" class="camera-page recordings-page">
    <div class="page-head">
      <button id="recBack" type="button" class="btn" onClick=${s}>${n("← Semua kamera")}</button>
      <div class="page-title">
        <h2>${n("Rekaman")}</h2>
        <span class="page-sub">${n("Putar dan unduh hasil rekaman")}</span>
      </div>
      <button id="recOpenSettings" type="button" class="btn rec-settings" onClick=${u}>
        ${n("Setelan rekaman")}
      </button>
    </div>
    <div class="rec-page-panel rec-two">
      <div class="rec-left">
        <div class="rec-filter">
          <div class="field">
            <span class="field-label">${n("Kamera")}</span>
            <${ea} value=${y} options=${I} ariaLabel=${n("Kamera")} onChange=${W} />
          </div>
          <div class="date-field-wrap">
            <span class="field-label">${n("Tanggal")}</span>
            <${La} value=${w} ariaLabel=${n("Pilih tanggal")} days=${C} onChange=${Z} />
          </div>
        </div>
        <${qa} days=${C} />
        <${Va}
          segments=${b}
          loading=${S}
          error=${R}
          activeId=${F}
          showCamera=${!y}
          position=${l}
          onPosition=${p}
          onPick=${D}
        />
      </div>
      <div class=${"rec-right"+(M?" has-player":"")}>
        ${M?Tt`<div id="recNowRow" class="rec-now-row">
                <p id="recNow" class="rec-now">
                  ${n("Memutar {from}–{to}",{from:De(M.startedAt),to:De(M.endedAt)})}
                </p>
                <button
                  id="recClosePlay"
                  type="button"
                  class="btn"
                  onClick=${()=>{f(null),x(null)}}
                >
                  ${n("Tutup pemutaran")}
                </button>
              </div>
              <${Za}
                key=${M.id}
                src=${Oa(M.id,!1)}
                variant="page"
                toast=${d}
              />`:Tt`<div id="recPreviewEmpty" class="rec-preview-empty">${n("Pilih rekaman untuk memutar.")}</div>`}
      </div>
    </div>
  </section>`}var Ya=z.bind(V),pr={status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!1};function gr({scan:e,onScan:a,onClose:t,onAdd:i}){let{status:o,statusError:r,devices:s,scanning:u}=e;return Ya`<${Je} onClose=${t} labelledBy="scanTitle">
    <div class="dialog-head">
      <h2 id="scanTitle">${n("Pindai jaringan")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${t}>×</button>
    </div>
    <p class=${"scan-status"+(r?" error":"")} role="status" aria-live="polite">${n(o)}</p>
    <ul class="device-list">
      ${s.map((d)=>{let y=[d.onvif||d.ports&&d.ports.indexOf(8899)>=0?"ONVIF":"RTSP",d.ports&&d.ports.length?`port ${d.ports.join(", ")}`:""].filter(Boolean).join(", ");return Ya`<li class="device" key=${d.ip}>
          <div class="device-info">
            <span class="device-ip">${d.ip}</span>
            <span class="device-meta">${y}</span>
          </div>
          ${d.existing?Ya`<span class="badge">${n("Sudah ditambahkan ({name})",{name:d.existing})}</span>`:Ya`<button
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
  <//>`}var St=z.bind(V);function hr(){let[e,a]=h(null),[t,i]=h(!1),[o,r]=h("");B(()=>{Ha().then(a).catch(()=>a({}))},[]);let s=async()=>{i(!0),r("");try{await tr(),a({supported:!0,open:!0})}catch(u){r(u.message||v("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV."))}finally{i(!1)}};if(!e)return null;if(!e.supported)return St`<p class="settings-panel hint">${n("ADB hanya bisa dibuka dari WiFi rumah, di STB yang mendukungnya.")}</p>`;return St`<div id="adbPanel" class="settings-panel">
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
    ${o&&St`<p class="settings-msg error" role="alert">${n(o)}</p>`}
  </div>`}var Ie=z.bind(V),ri=[{label:v("Kertas"),value:""},{label:v("Hangat"),value:"#F5F0E6"},{label:v("Sejuk"),value:"#EDF3F8"},{label:v("Mawar"),value:"#F7EEF1"},{label:v("Gelap"),value:"#1F2933"}],Pt=/^#[0-9A-Fa-f]{6}$/;function fr({branding:e,contentOnly:a}){let t=Ce(e);return Ie`<div
    class=${"brand-bg"+(t.hasImage?" has-image":"")+(a?" content-only":"")}
    style=${_n(t)}
    aria-hidden="true"
  ></div>`}function br({branding:e,onSaved:a}){let{toast:t,askConfirm:i}=he(me),o=Ce(e),[r,s]=h(o.name),[u,d]=h(o.label),[y,c]=h(o.backgroundColor),[w,m]=h({}),[l,p]=h(""),[b,g]=h(!1),[S,_]=h(!1),[R,P]=h(null),[F,x]=h(""),[M,f]=h(""),[C,I]=h(!1),G=U(null),W=U("");B(()=>{if(s(o.name),d(o.label),c(o.backgroundColor),m({}),p(""),g(!1),P(null),x(""),f(""),I(!1),W.current)URL.revokeObjectURL(W.current),W.current=""},[o.name,o.label,o.backgroundColor,o.hasImage,o.imageVersion]),B(()=>()=>{if(W.current)URL.revokeObjectURL(W.current)},[]);let Z=o.hasImage&&!C,D=M||(Z?pt(o):""),L=Pt.test(y.trim())?y.trim().toUpperCase():ga,le=`--brand-preview-color:${L};${D?`--brand-preview-image:url("${D}")`:""}`,ne=(q)=>m((O)=>O[q]?Object.assign({},O,{[q]:""}):O),pe=()=>{let q={},O=r.trim(),Y=u.trim(),ae=y.trim().toUpperCase();if(!O)q.name=v("Nama aplikasi wajib diisi.");else if(Array.from(O).length>ct)q.name=v("Nama aplikasi maksimal 24 karakter.");if(Array.from(Y).length>mt)q.label=v("Label lokasi maksimal 40 karakter.");if(ae&&!Pt.test(ae))q.color=v("Warna latar harus format #RRGGBB.");return q},oe=()=>{if(W.current)URL.revokeObjectURL(W.current),W.current=""},ke=async(q)=>{let O=q.currentTarget,Y=O.files&&O.files[0];if(O.value="",!Y)return;ne("image");try{let ae=await Tn(Y,Pt.test(y.trim())?y.trim():ga);oe();let ue=URL.createObjectURL(ae);W.current=ue,P(ae),x(Y.name),f(ue),I(!1)}catch(ae){m((ue)=>Object.assign({},ue,{image:ae.message||v("Gambar gagal diproses.")}))}},X=()=>{if(oe(),P(null),x(""),f(""),o.hasImage)I(!0);ne("image")},ve=async()=>{let q=pe();if(m(q),Object.keys(q).some((O)=>q[O]))return;_(!0),p(""),g(!1);try{if(R)await Vn(R,R.type||"image/jpeg");else if(C&&o.hasImage)await zn();let O=await Gn({name:r.trim(),label:u.trim(),backgroundColor:y.trim().toUpperCase()});oe(),P(null),x(""),f(""),I(!1),a(O),t(n("Tampilan disimpan"))}catch(O){p(O.message||v("Gagal menyimpan tampilan.")),g(!0)}finally{_(!1)}},Le=async()=>{if(!await i({title:n("Kembalikan tampilan ke default?"),body:n("Nama aplikasi, label lokasi, warna, dan gambar latar akan dikembalikan ke tampilan awal."),ok:n("Kembalikan")}))return;_(!0),p(""),g(!1);try{let O=await Kn();oe(),P(null),x(""),f(""),I(!1),a(O),t(n("Tampilan dikembalikan ke default"))}catch(O){p(O.message||v("Gagal mengembalikan tampilan.")),g(!0)}finally{_(!1)}},_e=r.trim()||"Sawang",re=u.trim();return Ie`<div id="brandingPage">
    <div class="brand-layout">
      <div class="brand-panel brand-form">
        <div class="brand-field">
          <label for="brandName">${n("Nama aplikasi*")}</label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            maxlength=${ct}
            autocomplete="off"
            class=${w.name?"invalid":""}
            value=${r}
            onInput=${(q)=>{s(q.currentTarget.value),ne("name")}}
          />
          ${w.name&&Ie`<span class="field-error" role="alert">${n(w.name)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandLabel">${n("Label lokasi")}</label>
          <input
            id="brandLabel"
            name="brandLabel"
            type="text"
            maxlength=${mt}
            autocomplete="off"
            placeholder=${n("Contoh: Restoran A")}
            class=${w.label?"invalid":""}
            value=${u}
            onInput=${(q)=>{d(q.currentTarget.value),ne("label")}}
          />
          ${w.label&&Ie`<span class="field-error" role="alert">${n(w.label)}</span>`}
        </div>
        <div class="brand-field">
          <label for="brandColor">${n("Warna latar")}</label>
          <div class="brand-swatches" role="group" aria-label=${n("Pilihan warna latar")}>
            ${ri.map((q)=>Ie`<button
                key=${q.value||"default"}
                type="button"
                class=${"brand-swatch"+(y.trim().toUpperCase()===q.value?" active":"")}
                style=${`background:${q.value||ga};color:${q.value==="#1F2933"?"#FFFFFF":"#202A28"}`}
                aria-pressed=${String(y.trim().toUpperCase()===q.value)}
                title=${n(q.label)}
                onClick=${()=>{c(q.value),ne("color")}}
              ><span>${n(q.label)}</span></button>`)}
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
            value=${y}
            onInput=${(q)=>{c(q.currentTarget.value),ne("color")}}
          />
          ${w.color&&Ie`<span class="field-error" role="alert">${n(w.color)}</span>`}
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
            <button type="button" class="btn" disabled=${S} onClick=${()=>G.current&&G.current.click()}>
              ${D?n("Ganti gambar"):n("Pilih gambar")}
            </button>
            ${D&&Ie`<button type="button" class="btn del" disabled=${S} onClick=${X}>${n("Hapus gambar")}</button>`}
            <span class="brand-image-state">
              ${F||(Z?n("Gambar aktif"):n("Belum ada gambar"))}
            </span>
          </div>
          ${w.image&&Ie`<span class="field-error" role="alert">${n(w.image)}</span>`}
          <span class="field-hint">${n("JPG, PNG, atau WebP · maks. 2 MB")}</span>
        </div>
        <p class=${"brand-msg"+(b?" error":"")} role="status" aria-live="polite">${n(l)}</p>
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
                  <strong>${_e}</strong>
                  ${re&&Ie`<small>${re}</small>`}
                </span>
              </span>
              <span class="brand-preview-chip brand-preview-color" aria-live="polite" title=${n("Warna latar")}>
                <span class="brand-preview-color-dot" style=${`background:${L}`}></span>
                <span>${L}</span>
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
  </div>`}var ii=z.bind(V);function kr({hasPassword:e,onSaved:a}){let{toast:t}=he(me),[i,o]=h(""),[r,s]=h(""),[u,d]=h(""),[y,c]=h(""),[w,m]=h(!0),[l,p]=h(!1),[b,g]=h(!1);return ii`<form id="passForm" class="settings-panel" novalidate onSubmit=${async(_)=>{if(_.preventDefault(),c(""),e&&!b&&!i){c(v("Kata sandi saat ini belum diisi.")),m(!1);return}if(r.length<6){c(v("Kata sandi minimal 6 karakter.")),m(!1);return}if(r!==u){c(v("Kata sandi baru tidak sama.")),m(!1);return}p(!0);try{await Dn(b?"":i,r,b),o(""),s(""),d(""),g(!1),t(n("Kata sandi diperbarui")),a()}catch(R){c(R.message||v("Gagal menyimpan.")),m(!1)}finally{p(!1)}}}>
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
      <p id="passMsg" class=${"result "+(w?"ok":"error")} role="status" hidden=${!y}>${n(y)}</p>
      <div class="settings-actions">
        <button type="submit" class="btn primary" disabled=${l}>
          ${l?n("Menyimpan…"):n("Simpan kata sandi")}
        </button>
      </div>
    </form>`}var Ye=z.bind(V);function vr({initialPath:e,onClose:a,onChoose:t}){let[i,o]=h(""),[r,s]=h(null),[u,d]=h([]),[y,c]=h([]),[w,m]=h(""),[l,p]=h(""),[b,g]=h(""),[S,_]=h(!1),[R,P]=h(!0),F=async(f)=>{g(""),_(!1),P(!0);try{let C=await er(f||"");o(C.path),s(C.parent),m(C.path),c(C.shortcuts||[]),d(C.dirs||[]),p("")}catch(C){d([]),g(C.message||v("Gagal membuka folder.")),_(!0)}finally{P(!1)}};B(()=>{F(e||"")},[]);let x=async()=>{let f=l.trim();if(!f){g(v("Nama folder belum diisi.")),_(!0);return}try{let C=await ar(i,f);await F(C.path)}catch(C){g(C.message||v("Gagal membuat folder.")),_(!0)}},M=(f,C,I)=>Ye`<li key=${f}>
      <button type="button" onClick=${C}>
        <span>${f}</span>
        ${I&&Ye`<span class="ro">${n("tidak bisa ditulis")}</span>`}
        <span class="dir-arrow">→</span>
      </button>
    </li>`;return Ye`<${Je} onClose=${a} className="dir-dialog" labelledBy="dirTitle">
    <div class="dialog-head">
      <h2 id="dirTitle">${n("Pilih folder")}</h2>
      <button type="button" class="iconbtn" aria-label=${n("Tutup")} onClick=${a}>×</button>
    </div>
    <form
      class="dir-path-row"
      onSubmit=${(f)=>{f.preventDefault(),F(w.trim())}}
    >
      <input
        value=${w}
        placeholder="/recordings"
        autocomplete="off"
        spellcheck=${!1}
        aria-label=${n("Path folder")}
        onInput=${(f)=>m(f.currentTarget.value)}
      />
      <button type="submit" class="btn">${n("Buka")}</button>
    </form>
    <div class="dir-shortcuts">
      ${y.map((f)=>Ye`<button key=${f.path} type="button" class="btn" onClick=${()=>F(f.path)}>${f.name}</button>`)}
    </div>
    <ul class="dir-list">
      ${R?Ye`<li class="dir-empty">${n("Memuat daftar folder…")}</li>`:Ye`
            ${r?M("..",()=>F(r)):null}
            ${u.map((f)=>M(f.name,()=>F(f.path),!f.writable))}
            ${!r&&!u.length?Ye`<li class="dir-empty">${n("Tidak ada subfolder.")}</li>`:null}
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
      <button type="button" class="btn" onClick=${x}>${n("Buat folder")}</button>
    </div>
    <p class=${"rec-msg dir-msg"+(S?" error":"")} role="status" aria-live="polite">${n(b)}</p>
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
  <//>`}var Re=z.bind(V),oi=536870912,si=6;function yr({streams:e,version:a}){let{toast:t,askConfirm:i}=he(me),[o,r]=h(""),[s,u]=h(0),[d,y]=h(null),[c,w]=h("");B(()=>{let x=!0,M=()=>qn().then((C)=>{if(!x)return;y(C),w("")}).catch((C)=>{if(x)w(C.message||v("Gagal memuat pemakaian penyimpanan."))});M();let f=aa(M);return()=>{x=!1,f()}},[a,s]);let m=async(x,M)=>{if(!await i({title:n("Hapus semua rekaman {name}?",{name:x}),body:n("{size} rekaman dari kamera yang sudah dihapus ini akan dihapus permanen.",{size:Pe(M)}),ok:n("Hapus rekaman")}))return;r(x);try{await Jn(x),t(n("Rekaman {name} dihapus",{name:x}))}catch(C){t(n("Gagal menghapus rekaman: {reason}",{reason:n(C.message||v("tidak ada keterangan"))}))}finally{r(""),u((C)=>C+1)}};if(!d&&!c)return null;let l=d?d.totalBytes:0,p=d?d.limitBytes:0,b=`${Math.round(p/1e9)} GB`,g=Math.max(0,p-l),S=d&&d.disk?Math.max(0,d.disk.free-oi):g,_=Math.min(g,S),R=p>0?l/p*100:0,P=l>0&&R<1?"<1%":`${Math.min(100,Math.round(R))}%`,F=(x)=>`usage-c${x%si}`;return Re`<div id="storageUsage" class="settings-panel usage-panel">
    <span class="field-label">${n("Pemakaian penyimpanan")}</span>
    ${c&&Re`<p class="usage-note error" role="alert">${n(c)}</p>`}
    ${d&&Re`<div class="usage-body">
      <p class="usage-total">
        <strong>${Pe(l)}</strong> ${n("terpakai dari batas {limit} ({percent})",{limit:b,percent:P})}
      </p>
      <div class="usage-bar" aria-hidden="true">
        ${d.cameras.map((x,M)=>Re`<span
            key=${x.name}
            class=${F(M)}
            style=${`width:${p>0?Math.min(100,x.bytes/p*100):0}%`}
          ></span>`)}
      </div>
      <ul class="usage-list">
        ${d.cameras.map((x,M)=>Re`<li key=${x.name}>
            <i class=${"usage-dot "+F(M)}></i>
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
        ${S<g&&Re` ${n("Batas {limit} lebih besar dari ruang kosong di disk ini.",{limit:b})}`}
      </p>`}
      ${!d.folderOk&&Re`<p class="usage-note error" role="alert">${n("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")}</p>`}
    </div>`}
  </div>`}var Xa=z.bind(V);function $r({streams:e,onSaved:a}){let{toast:t}=he(me),[i,o]=h(""),[r,s]=h("7"),[u,d]=h("30"),[y,c]=h("1"),[w,m]=h(new Set(e)),[l,p]=h(!0),[b,g]=h(!0),[S,_]=h(""),[R,P]=h(!1),[F,x]=h(!1),[M,f]=h(!1),[C,I]=h(0),G=e.join("|");B(()=>{let D=!0;return vt().then((L)=>{if(!D)return;o(L.dir||""),s(String(L.maxDays||7)),d(String(L.maxGB||30)),c(String(L.segmentMinutes||1)),p(L.cameras===null),m(new Set(L.cameras===null?e:L.cameras||[]))}).catch((L)=>{if(!D)return;_(L.message||v("Gagal memuat setelan rekaman.")),P(!0)}).finally(()=>{if(D)g(!1)}),()=>{D=!1}},[]),B(()=>{if(!l)return;m(new Set(G?G.split("|"):[]))},[G,l]);let W=(D,L)=>{p(!1),m((le)=>{let ne=new Set(le);if(L)ne.add(D);else ne.delete(D);return ne})},Z=async()=>{_(""),P(!1);let D=e.every((L)=>w.has(L))?null:Array.from(w);x(!0);try{await yt({dir:i.trim(),maxDays:Number(r),maxGB:Number(u),segmentMinutes:Number(y),cameras:D}),t(n("Setelan rekaman disimpan")),I((L)=>L+1),a()}catch(L){_(L.message||v("Gagal menyimpan setelan rekaman.")),P(!0)}finally{x(!1)}};return Xa`<div id="recSettingsPage">
    <${yr} streams=${e} version=${C} />
    <div class="settings-panel">
      <p class="hint settings-hint">${n("Berlaku untuk semua kamera.")}</p>
      <div class="form-grid settings-grid">
        <div class="rec-dir-field">
          <span class="field-label">${n("Folder rekaman")}</span>
          <div class="rec-dir-row">
            <input name="recDir" readonly aria-label=${n("Folder rekaman")} value=${i} />
            <button type="button" class="btn" disabled=${b||F} onClick=${()=>f(!0)}>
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
            value=${u}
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
            value=${y}
            onInput=${(D)=>c(D.currentTarget.value)}
          />
        </label>
      </div>
      <div class="rec-cams-field">
        <span class="field-label">${n("Kamera yang direkam")}</span>
        <div class="rec-cams">
          ${e.map((D)=>Xa`<label key=${D}>
              <input
                type="checkbox"
                value=${D}
                checked=${w.has(D)}
                onChange=${(L)=>W(D,L.currentTarget.checked)}
              />
              ${D}
            </label>`)}
          ${!e.length&&Xa`<span class="rec-empty">${n("Belum ada kamera.")}</span>`}
        </div>
        <p class="hint rec-hint">
          ${n("Kamera yang dipilih direkam terus-menerus. Tiap video rekaman berisi 1–15 menit sesuai durasi yang dipilih.")}
        </p>
      </div>
      <p class=${"rec-msg settings-msg"+(R?" error":"")} role="status" aria-live="polite">${n(S)}</p>
      <div class="settings-actions">
        <button type="button" class="btn primary" disabled=${b||F} onClick=${Z}>
          ${F?n("Menyimpan…"):n("Simpan pengaturan")}
        </button>
      </div>
    </div>
    ${M&&Xa`<${vr}
      initialPath=${i}
      onClose=${()=>f(!1)}
      onChoose=${(D)=>o(D)}
    />`}
  </div>`}var Ct=z.bind(V),li=[v("Unduh pembaruan"),v("Periksa berkas"),v("Pasang")],ui=60000;function _r({status:e,done:a}){let t=a?3:e.state==="restarting"?2:e.state==="verifying"?1:0,i=e.total&&e.total>0?e.total:0,o=e.progress||0,r=i?Math.min(100,Math.round(o/i*100)):0,[s,u]=h(!1);B(()=>{if(u(!1),t!==2)return;let w=window.setTimeout(()=>u(!0),ui);return()=>window.clearTimeout(w)},[t]);let d=e.latest,y=[n("Mengunduh {version}",{version:d}),n("Memeriksa {version}",{version:d}),n("Memasang {version}",{version:d}),n("{version} terpasang",{version:d})][t],c=[i?n("{done} dari {total}",{done:Pe(o),total:Pe(i)}):n("Menghubungi GitHub…"),n("Memastikan berkas utuh dan asli."),s?n("Lebih lama dari biasanya. Kalau aplikasi tidak kembali dalam beberapa menit, cabut lalu sambungkan kembali daya perangkat."):n("Aplikasi dimulai ulang. Halaman ini memuat ulang sendiri."),n("Memuat ulang halaman…")][t];return Ct`<div class="upd-live">
    <div class="upd-live-head">
      <span class="upd-title" role="status">${y}</span>
      ${t===0&&i?Ct`<span class="upd-percent">${r}%</span>`:null}
    </div>
    <p class="upd-state">${c}</p>
    <ol class="upd-steps" aria-label=${n("Kemajuan pembaruan")}>
      ${li.map((w,m)=>{let l=m<t?"done":m===t?"active":"",p=m===0&&t===0&&i>0;return Ct`<li key=${w} class=${l} aria-current=${l==="active"?"step":null}>
          <span
            class=${"upd-track"+(l==="active"&&!p?" busy":"")}
            role=${p?"progressbar":null}
            aria-valuemin=${p?0:null}
            aria-valuemax=${p?100:null}
            aria-valuenow=${p?r:null}
            aria-label=${p?n(w):null}
          ><span style=${p?`width:${r}%`:null}></span></span>
          <span class="upd-step">${l==="done"?"✓ ":""}${n(w)}</span>
        </li>`})}
    </ol>
  </div>`}var ta=z.bind(V),di=(e)=>new Date(e*1000).toLocaleString(Ca(),{dateStyle:"long",timeStyle:"short"}),ci=500;function wr(){let{askConfirm:e}=he(me),[a,t]=h(null),[i,o]=h(!1),[r,s]=h(""),[u,d]=h(""),[y,c]=h(!1);B(()=>{fa().then((p)=>{if(t(p),["downloading","verifying","restarting"].indexOf(p.state)>=0)d(p.current)}).catch(()=>{})},[]),B(()=>{if(!u)return;let p=0,b=!0,g=async()=>{try{let{version:S}=await(await fetch("/api/version",{cache:"no-store"})).json();if(!b)return;if(S!==u){c(!0),p=window.setTimeout(()=>location.reload(),1200);return}let _=await fa();if(!b)return;if(_.state==="error"){t(_),s(_.error||v("Pembaruan gagal. Coba lagi.")),d("");return}if(_.state!=="idle")t(_)}catch(S){if(!b)return;t((_)=>_&&(_.state==="verifying"||!!_.total&&_.progress===_.total)?Object.assign({},_,{state:"restarting"}):_)}p=window.setTimeout(g,ci)};return g(),()=>{b=!1,window.clearTimeout(p)}},[u]);let w=async()=>{o(!0),s("");try{t(await Xn())}catch(p){s(p.message||v("Tidak dapat memeriksa pembaruan."))}finally{o(!1)}},m=async()=>{if(!a)return;if(!await e({title:n("Perbarui ke {version}?",{version:a.latest}),body:n("Aplikasi akan dimulai ulang. Perekaman berhenti selama proses tersebut."),ok:n("Perbarui")}))return;s("");try{t(await Qn()),d(a.current)}catch(b){s(b.message||v("Pembaruan gagal. Coba lagi."))}};if(!a)return null;if(!a.supported)return ta`<p class="settings-panel hint">
      ${n("Perangkat ini tidak mendukung pembaruan dari aplikasi. Jalankan git pull lalu docker compose up -d --build di server.")}
    </p>`;return ta`<div class="settings-panel">
      ${!!u?ta`<${_r} status=${a} done=${y} />`:ta`<div class="upd-row">
            <div class="upd-info">
              <span class="upd-title">
                ${a.updateAvailable?n("Sawang {version} tersedia",{version:a.latest}):`Sawang ${a.current}`}
              </span>
              <span class="upd-state">
                ${a.updateAvailable?n("Versi terpasang: {version}",{version:a.current}):a.checkedAt?n("Anda menggunakan versi terbaru."):n("Pembaruan belum pernah diperiksa.")}
              </span>
              ${a.checkedAt?ta`<span class="upd-checked">${n("Terakhir diperiksa {time}",{time:di(a.checkedAt)})}</span>`:null}
            </div>
            <div class="upd-actions">
              <button type="button" class="btn" disabled=${i} onClick=${w}>
                ${i?n("Memeriksa…"):n("Periksa pembaruan")}
              </button>
              ${a.updateAvailable&&ta`<button type="button" class="btn primary" disabled=${i} onClick=${m}>
                ${n("Perbarui ke {version}",{version:a.latest})}
              </button>`}
            </div>
          </div>`}
      <p class=${"settings-msg"+(r?" error":"")} role="status" aria-live="polite">${n(r)}</p>
    </div>`}var we=z.bind(V),xt=[{id:"recording",path:"rekaman",icon:"recordings",label:v("Rekaman"),note:v("Folder, retensi, durasi segmen, dan kamera yang direkam")},{id:"appearance",path:"tampilan",icon:"appearance",label:v("Tampilan"),note:v("Tema, nama, label lokasi, dan latar aplikasi")},{id:"language",path:"bahasa",icon:"language",label:v("Bahasa"),note:""},{id:"password",path:"kata-sandi",icon:"key",label:v("Kata sandi"),note:""},{id:"update",path:"pembaruan",icon:"update",label:v("Pembaruan"),note:""},{id:"adb",path:"adb",icon:"adb",label:v("ADB"),note:""}];function Sr(e){if(e==="/pengaturan-rekaman")return{tab:"recording"};if(e==="/tampilan")return{tab:"appearance"};if(e==="/pembaruan")return{tab:"update"};let a=e.match(/^\/setelan(?:\/([a-z-]+))?$/);return a&&{tab:xt.find((t)=>t.path===a[1])?.id}}function Tr({name:e,legend:a,options:t,value:i,onChange:o}){return we`<div class="settings-panel choice" role="radiogroup" aria-label=${a}>
    <span class="field-label">${a}</span>
    ${t.map((r)=>we`<label key=${r.value} lang=${e==="lang"?r.value:void 0}>
        <input type="radio" name=${e} value=${r.value} checked=${i===r.value} onChange=${()=>o(r.value)} />
        <span>${r.label}</span>
      </label>`)}
    <p class="hint">${n("Berlaku di perangkat ini saja.")}</p>
  </div>`}function Pr({tab:e,streams:a,branding:t,theme:i,auth:o,updateSupported:r,updateBadge:s,onRecordingSaved:u,onBrandingSaved:d,onTheme:y,onLang:c,onPasswordSaved:w}){let[m,l]=h(!1);B(()=>{Ha().then((S)=>l(!!S.supported)).catch(()=>{})},[]),B(()=>window.scrollTo(0,0),[e]);let p={password:!o.canChangePassword,update:!r,adb:!m},b=xt.find((S)=>S.id===(e||"recording")),g;if(b.id==="recording")g=we`<${$r} streams=${a} onSaved=${u} />`;else if(b.id==="appearance")g=we`<${Tr}
        name="theme"
        legend=${n("Tema")}
        options=${[{value:"light",label:n("Terang")},{value:"dark",label:n("Gelap")}]}
        value=${i}
        onChange=${y}
      />
      <${br} branding=${t} onSaved=${d} />`;else if(b.id==="language")g=we`<${Tr}
      name="lang"
      legend=${n("Bahasa aplikasi")}
      options=${[{value:"id",label:"Bahasa Indonesia"},{value:"en",label:"English"}]}
      value=${We()}
      onChange=${c}
    />`;else if(b.id==="password")g=o.canChangePassword?we`<${kr} hasPassword=${!!o.hasPassword} onSaved=${w} />`:we`<p class="settings-panel hint">${n("Kata sandi hanya bisa diubah dari jaringan lokal.")}</p>`;else if(b.id==="update")g=we`<${wr} />`;else g=we`<${hr} />`;return we`<section id="settingsPage" class=${"camera-page settings-page"+(e?" has-tab":"")}>
    <div class="settings-layout">
      <div class="settings-side">
        <div class="page-head">
          <h2>${n("Setelan")}</h2>
        </div>
        <nav class="settings-nav" aria-label=${n("Bagian setelan")}>
          ${xt.filter((S)=>!p[S.id]).map((S)=>we`<a
              key=${S.id}
              href=${"#/setelan/"+S.path}
              class=${"settings-link"+(S.id===b.id?" active":"")}
              aria-current=${S.id===b.id?"page":void 0}
            >
              <${J} name=${S.icon} />
              <span>${n(S.label)}</span>
              ${S.id==="update"&&s&&we`<span class="upd-dot" role="img" aria-label=${n("Ada pembaruan")}></span>`}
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
  </section>`}var Te=z.bind(V);if(typeof window.queueMicrotask!=="function")window.queueMicrotask=(e)=>{Promise.resolve().then(e)};function mi(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return;let[a,t,i]=e.split("-").map(Number),o=new Date(a,t-1,i);return o.getFullYear()===a&&o.getMonth()===t-1&&o.getDate()===i?e:void 0}function Et(){let e=location.hash.replace(/^#/,""),a=e.indexOf("?"),t=a>=0?e.slice(0,a):e,i=new URLSearchParams(a>=0?e.slice(a+1):""),o=mi(i.get("date")),r=lr(i),s=t.match(/^\/cam\/([a-z0-9_-]{1,32})$/);if(s)return{type:"cam",name:s[1],date:o,position:r};if(t==="/rekaman"){let d=i.get("camera");return{type:"rec",camera:d&&/^[a-z0-9_-]{1,32}$/.test(d)?d:void 0,date:o,position:r}}let u=Sr(t);if(u)return{type:"settings",tab:u.tab};return{type:"live"}}function pi(){let[e,a]=h(null),[t,i]=h(!1),[o,r]=h("login"),[s,u]=h(!1),[d,y]=h([]),[c,w]=h({ptz:new Set,diag:new Set,vendor:{},serial:{}}),[m,l]=h({}),[p,b]=h(""),[g,S]=h(Et()),[_,R]=h(!1),[P,F]=h(null),[x,M]=h(pr),f=U(0),[C,I]=h(null),[G,W]=h(""),[Z,D]=h(!1),[L,le]=h(0),[ne,pe]=h(!1),[oe,ke]=h(!1),[X,ve]=h(document.documentElement.dataset.theme==="dark"?"dark":"light"),[Le,_e]=h(We()),[re,q]=h(()=>Ce(Da)),O=U(0),Y=U(new Map),ae=U(g);ae.current=g;let ue=U(d);ue.current=d;let se=U(P);se.current=P;let xe=U(0),He=U(null),Ue=U(!1),Ne=da((T)=>{W(T),window.clearTimeout(xe.current),xe.current=window.setTimeout(()=>W(""),3000)},[]),Fe=da((T)=>new Promise((N)=>{He.current=N,I(T)}),[]),ye=(T)=>{I(null);let N=He.current;if(He.current=null,N)N(T)},j=(T)=>{let N=Y.current,de=[],ge=new Set;for(let ce of Object.keys(T)){ge.add(ce);let Ee=N.get(ce);if(Ee===void 0)Ee=++O.current,N.set(ce,Ee);de.push({id:Ee,name:ce})}for(let ce of Array.from(N.keys()))if(!ge.has(ce))N.delete(ce);y(de)},k=da(async()=>{try{let T=await Wn();l(T||{})}catch(T){}},[]),E=da(async()=>{b("");try{let T=await An(),N=await In().catch(()=>null);j(T||{}),w({ptz:new Set(Array.isArray(N&&N.ptz)?N.ptz:[]),diag:new Set(Array.isArray(N&&N.ptzDiag)?N.ptzDiag:[]),vendor:N&&N.vendor?N.vendor:{},serial:N&&N.serial?N.serial:{}}),R(!0),k()}catch(T){b(v("Gagal memuat daftar kamera. Pastikan layanan go2rtc berjalan."))}},[k]);B(()=>(ht(()=>{i(!1),r("login")}),()=>ht(null)),[]),B(()=>{if(!t)return;fa().then((T)=>{pe(!!T.supported),ke(!!T.supported&&!!T.updateAvailable)}).catch(()=>{})},[t]),B(()=>{let T=!0;return bt().then((N)=>{if(!T)return;if(a(N),i(!!N.authed),r(N.setup?"setup":"login"),u(!0),N.authed)E()}).catch(()=>{if(!T)return;a({authed:!1,setup:!1,hasPassword:!0,protected:!1,canChangePassword:!1}),i(!1),r("login"),u(!0)}),()=>{T=!1}},[]),B(()=>{let T=()=>S(Et());return window.addEventListener("hashchange",T),()=>window.removeEventListener("hashchange",T)},[]),B(()=>{if(!_||g.type!=="cam")return;if(!d.some((T)=>T.name===g.name))history.replaceState(null,"",location.pathname+location.search),S({type:"live"})},[g,d,_]),B(()=>{if(!t)return;k();let T=window.setInterval(k,3000);return()=>window.clearInterval(T)},[t,k]),B(()=>{let T=()=>{if(document.hidden){if(ae.current.type!=="rec"&&ue.current.length)D(!0),Ue.current=!0;return}if(Ue.current){if(Ue.current=!1,D(!1),se.current)return;E()}};return document.addEventListener("visibilitychange",T),()=>document.removeEventListener("visibilitychange",T)},[E]),B(()=>{document.documentElement.dataset.theme=X;let T=document.querySelector('meta[name="theme-color"]');if(T)T.setAttribute("content",X==="dark"?"#1A1F27":"#EFF1EE")},[X]),B(()=>{let T=!0;return Fn().then((N)=>{if(T)q(Ce(N))}).catch(()=>{}),()=>{T=!1}},[]),B(()=>{wn(re)},[re,Le]),B(()=>{if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});return()=>window.clearTimeout(xe.current)},[]);let K=async(T,N)=>{try{if(T==="setup")await Ln(N);else await Rn(N);let de=await bt().catch(()=>null);if(de)a(de),r(de.setup?"setup":"login");return i(!0),await E(),null}catch(de){return de.message||v("Gagal masuk.")}},A=async()=>{await Bn(),location.reload()},Q=(T)=>{mn(T),_e(T)},ie=(T)=>{ve(T);try{localStorage.setItem("sawang-theme",T)}catch(N){}},fe=(T)=>F({type:"add",prefill:T}),Be=(T)=>F({type:"edit",name:T}),Ge=async()=>{let T=++f.current;M({status:v("Memindai jaringan…"),statusError:!1,devices:[],scanning:!0});try{let N=await Nn();if(T!==f.current)return;let de=N.devices||[],ge=N.subnet||n("jaringan lokal");M({devices:de,scanning:!1,statusError:!1,status:de.length?n("{count} perangkat ditemukan di {subnet}.",{count:de.length,subnet:ge}):n("Tidak ada kamera ditemukan di {subnet}. Kamera yang tidak merespons ONVIF bisa ditambah lewat URL RTSP.",{subnet:ge})})}catch(N){if(T!==f.current)return;M({devices:[],scanning:!1,statusError:!0,status:n("Gagal memindai: {reason}",{reason:n(N.message||v("tidak ada keterangan"))})})}},Mt=()=>{F({type:"scan"}),Ge()},xr=()=>{if(P&&P.type==="add"&&P.fromScan){F({type:"scan"});return}F(null)},Er=(T,N)=>{let de=Y.current.get(T);if(Y.current.delete(T),de!==void 0)Y.current.set(N,de);if(y((ge)=>ge.map((ce)=>ce.name===T?{id:ce.id,name:N}:ce)),w((ge)=>{let ce=new Set(ge.ptz),Ee=new Set(ge.diag),ia=Object.assign({},ge.vendor),oa=Object.assign({},ge.serial);if(ce.delete(T))ce.add(N);if(Ee.delete(T))Ee.add(N);if(T in ia)ia[N]=ia[T],delete ia[T];if(T in oa)oa[N]=oa[T],delete oa[T];return{ptz:ce,diag:Ee,vendor:ia,serial:oa}}),E(),ae.current.type==="cam"&&ae.current.name===T){let ge=location.hash.indexOf("?"),ce=ge>=0?location.hash.slice(ge):"";history.replaceState(null,"",`${location.pathname}${location.search}#/cam/${N}${ce}`),S(Et())}},Mr=async()=>{if(ae.current.type==="cam")history.replaceState(null,"",location.pathname+location.search),S({type:"live"});await E(),k()},Rt=async(T)=>{try{if(await Un(T),Ne(n("Kamera {name} dihapus",{name:T})),Y.current.delete(T),y((N)=>N.filter((de)=>de.name!==T)),w((N)=>{let de=new Set(N.ptz),ge=new Set(N.diag),ce=Object.assign({},N.vendor),Ee=Object.assign({},N.serial);return de.delete(T),ge.delete(T),delete ce[T],delete Ee[T],{ptz:de,diag:ge,vendor:ce,serial:Ee}}),ae.current.type==="cam"&&ae.current.name===T)history.replaceState(null,"",location.pathname+location.search),S({type:"live"});k()}catch(N){Ne(n("Gagal menghapus kamera: {reason}",{reason:n(N.message||v("tidak ada keterangan"))}))}},Rr=Qe(()=>({toast:Ne,askConfirm:Fe}),[Ne,Fe]),Lt=e||{authed:!0,setup:!1,hasPassword:!1,protected:!1,canChangePassword:!1};if(!s)return null;let Bt=Te`<${fr} branding=${re} contentOnly=${t} />`;if(!t)return Te`<${Me}>
      ${Bt}
      <${Pn} mode=${o} onAuth=${K} branding=${re} onToggleLang=${()=>Q(We()==="en"?"id":"en")} />
    <//>`;let na=g.type==="cam"?d.find((T)=>T.name===g.name):void 0,ba=d.map((T)=>T.name),Dt={};for(let T of ba)Dt[T]=!0;let ra=null;if(g.type==="settings")ra=Te`<${Pr}
      tab=${g.tab}
      streams=${ba}
      branding=${re}
      theme=${X}
      auth=${Lt}
      updateSupported=${ne}
      updateBadge=${oe}
      onRecordingSaved=${()=>{k(),le((T)=>T+1)}}
      onBrandingSaved=${(T)=>q(Ce(T))}
      onTheme=${ie}
      onLang=${Q}
      onPasswordSaved=${()=>a((T)=>T?Object.assign({},T,{hasPassword:!0}):T)}
    />`;else if(g.type==="rec")ra=Te`<${mr}
      streams=${ba}
      streamsReady=${_}
      initialCamera=${g.camera||""}
      initialDate=${g.date||""}
      initialPosition=${g.position}
      recVersion=${L}
      onBack=${()=>{location.hash=""}}
      onOpenSettings=${()=>{location.hash="#/setelan/rekaman"}}
    />`;else if(g.type==="cam"){if(na)ra=Te`<${cr}
        key=${na.id}
        camera=${na}
        hasPtz=${c.ptz.has(na.name)}
        hasDiag=${c.diag.has(na.name)}
        paused=${Z}
        streams=${ba}
        initialDate=${g.date||""}
      initialPosition=${g.position}
        recStatus=${m}
        refreshStatus=${k}
        recVersion=${L}
        onBack=${()=>{location.hash=""}}
        onEdit=${Be}
        onDelete=${Rt}
      />`}else ra=Te`<${Me}>
      ${re.label&&Te`<h2 class="live-label"><${J} name="location" /><span>${re.label}</span></h2>`}
      <main id="grid" class="grid" aria-label=${n("Daftar kamera")} hidden=${d.length===0}>
        ${d.map((T)=>Te`<${Fa}
            key=${T.id}
            camera=${T}
            hasPtz=${c.ptz.has(T.name)}
            hasDiag=${c.diag.has(T.name)}
            recording=${!!(m.cameras&&m.cameras[T.name]&&m.cameras[T.name].state==="recording")}
            paused=${Z}
            onOpen=${(N)=>{location.hash=`#/cam/${N}`}}
            onEdit=${Be}
            onDelete=${Rt}
          />`)}
      </main>
      <section id="empty" class="empty" hidden=${!_||d.length>0}>
        <h2>${n("Belum ada kamera")}</h2>
        <p>${n("Cari kamera di jaringan rumah, atau tambah manual pakai URL RTSP.")}</p>
        <div class="empty-actions">
          <button id="emptyScan" type="button" class="btn primary" onClick=${Mt}>
            ${n("Pindai jaringan")}
          </button>
          <button id="emptyAdd" type="button" class="btn" onClick=${()=>fe()}>
            ${n("Tambah kamera")}
          </button>
        </div>
      </section>
    <//>`;return Te`<${me.Provider} value=${Rr}>
    ${Bt}
    <div class="app-shell">
      <${Cn}
        empty=${_&&d.length===0}
        routeType=${g.type}
        brandName=${re.name}
        brandLabel=${re.label}
        onHome=${()=>{location.hash=""}}
        onScan=${Mt}
        onAdd=${()=>fe()}
        onRecordings=${()=>{if(!location.hash.startsWith("#/rekaman"))location.hash="#/rekaman"}}
        onSettings=${()=>{location.hash="#/setelan"}}
        updateBadge=${oe}
        canLogout=${Lt.protected}
        onLogout=${A}
      />
      <div class="app-main">
        <div id="banner" class="banner" role="alert" hidden=${!p}>${n(p)}</div>
        ${ra}
      </div>
    ${P&&P.type==="scan"&&Te`<${gr}
      scan=${x}
      onScan=${Ge}
      onClose=${()=>F(null)}
      onAdd=${(T)=>F({type:"add",prefill:T,fromScan:!0})}
    />`}
    ${P&&(P.type==="add"||P.type==="edit")&&Te`<${ir}
      key=${P.type==="edit"?`edit:${P.name}`:"add"}
      mode=${P.type==="edit"?"edit":"add"}
      editName=${P.type==="edit"?P.name:void 0}
      editMeta=${P.type==="edit"?{vendor:c.vendor[P.name]||"",serial:c.serial[P.name]||""}:void 0}
      prefill=${P.type==="add"?P.prefill:void 0}
      streams=${Dt}
      onClose=${xr}
      onSaved=${async(T)=>{F(null),await Mr(T)}}
      onRenamed=${Er}
    />`}
    ${C&&Te`<${$n}
      title=${C.title}
      body=${C.body}
      okText=${C.ok}
      onClose=${ye}
    />`}
    <div id="toast" role="status" aria-live="polite" hidden=${!G}>${G}</div>
    </div>
  <//>`}function gi(){if(!document.body)return;let e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.rowGap="1px",e.style.position="absolute",e.style.visibility="hidden",e.style.pointerEvents="none",e.appendChild(document.createElement("div")),e.appendChild(document.createElement("div")),document.body.appendChild(e);let a=e.scrollHeight===1;if(document.body.removeChild(e),!a)document.documentElement.classList.add("no-flexgap")}gi();var Cr=document.getElementById("root");if(Cr)Vt(Te`<${pi} />`,Cr);})();
