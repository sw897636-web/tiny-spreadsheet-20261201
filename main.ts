import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[DE,VE,RE,ME,NA,NE,CE]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const isE=v=>v?.e;
const CO=['=','<>','<','>','<=','>='];
let RF;
function parse(src){const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const ts=[];let m;while(R.lastIndex<src.length&&(m=R.exec(src)))ts.push(m);
let i=0;RF=[];
const op=v=>ts[i]?.[5]===v;
const L=[CO,['&'],['+','-'],['*','/'],['^']];
const ex=p=>{let x=p===4?uu():ex(p+1);while(L[p].includes(ts[i]?.[5])){const o=ts[i++][5];x=[5,o,x,p===4?uu():ex(p+1)];}return x;};
const prim=()=>{const t=ts[i++];
if(t[1]!==undefined)return[0,+t[1]];
if(t[2]!==undefined)return[0,t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]!==undefined){const[a,b]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0),+s.slice(1)]);const n=b===undefined?[1,a[0],a[1]]:[2,a[0],a[1],b[0],b[1]];RF.push(n);return n;}
if(t[4]!==undefined){const w=t[4].toUpperCase();
if(op('(')){i++;const g=[];if(!op(')')){g.push(ex(0));while(op(',')){i++;g.push(ex(0));}}if(!op(')'))throw 0;i++;return[4,w,g];}
if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];
return[3,w];}
if(t[5]==='('){const e=ex(0);if(!op(')'))throw 0;i++;return e;}
throw 0;};
const uu=()=>{if(op('-')){i++;return[5,'*',[0,-1],uu()];}if(op('+')){i++;return uu();}let a=prim();while(op('%')){i++;a=[5,'/',a,[0,100]];}return a;};
const t=ex(0);if(ts[i])throw 0;return t;}
const NTR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v!=='string')return+v||0;const m=NTR.exec(v);if(!m)throw VE;return+m[1]/(m[2]?100:1);};
const toT=v=>{if(isE(v))throw v;if(typeof v==='string'||v===null)return v||'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);};
const toB=v=>{if(typeof v!=='string')return!!v;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw VE;};
const rank=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ni=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const ord=(a,b)=>{if(a===null)a=ni(b);if(b===null)b=ni(a);const ra=rank(a),rb=rank(b);if(ra!==rb)return ra<rb?-1:1;const f=v=>ra===1?v.toLowerCase():+v,x=f(a),y=f(b);return x<y?-1:x>y?1:0;};
const fin=x=>isFinite(x)?x:NE;
const ct=(a,l,h)=>a.length<l||a.length>h;
function wb(text){
const ce=new Map(),od=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0),r=+ref.slice(1),f=s[0]==='=';
const x={c,r,f,ref};if(f){x.ast=parse(s.slice(1));x.refs=RF;od.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s==s?+s:s;ce.set(r*32+c,x);}
const rect=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const rg=a=>{const q=rect(a);if(!q)throw VE;return q;};
const succ=f=>{if(f.ds)return f.ds;const o=[];for(const n of f.refs){const q=rect(n);if(q)for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const g=ce.get(r*32+c);if(g?.f)o.push(g);}}return f.ds=o;};
const ci=new Set();
for(const f of ce.values()){if(!f.f)continue;const seen=new Set(),st=succ(f);while(st.length){const w=st.pop();if(w===f){ci.add(f);break;}if(!seen.has(w)){seen.add(w);st.push(...succ(w));}}}
const val=(c,r)=>{const x=ce.get(r*32+c)||{v:null};if(!x.f)return x.v;if(ci.has(x))return CE;if(!('v' in x)){try{const v=ev(x.ast);x.v=v===null?0:v;}catch(e){x.v=isE(e)?e:VE;}}return x.v;};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const ns=args=>{const o=[];for(const a of args){const q=rect(a);
if(q){for(const v of cs(q)){if(isE(v))throw v;if(typeof v==='number')o.push(v);}}
else o.push(toN(ev(a)));}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rank(x)!==rank(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ag=(a,f)=>f(ns(a));
const sm=x=>x.reduce((a,b)=>a+b,0);
const mm=(a,h)=>ag(a,x=>x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x[0]||0));
function bin(op,a,b){
if(op==='&'){const s=toT(a),t=toT(b);return s+t;}
if(CO.includes(op)){const o=ord(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][CO.indexOf(op)];}
const x=toN(a),y=toN(b);
if(op==='^'){if(x===0&&y===0)return NE;if(x===0&&y<0)return DE;const p=x**y;return p!==p?NE:fin(p);}
return op==='/'&&y===0?DE:fin(op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:x/y);}
const D=[n=>n[1],n=>val(n[1],n[2]),()=>VE,()=>ME,n=>F[n[1]]?F[n[1]](n[2]):ME,n=>bin(n[1],ev(n[2]),ev(n[3]))];
const ev=n=>{const v=D[n[0]](n);if(isE(v))throw v;return v;};
const wn=x=>Math.trunc(toN(ev(x)));
const pa=k=>a=>part(a,k);
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):DE),
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);
if(q){for(const v of cs(q))if(typeof v==='number')n++;}
else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||NTR.test(v))n++;}}return n;},
IF:a=>{if(ct(a,2,3))return VE;return toB(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{if(ct(a,3,4))return VE;const v=ev(a[0]);if(v==null)return NA;
const q=rg(a[1]);
const col=wn(a[2]);
const ap=a[3]?toB(ev(a[3])):true;
if(col<1||col>q[3]-q[1]+1)return col<1?VE:RE;
const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),+ap);
if(k<0)return NA;return val(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(ct(a,2,3))return VE;const q=rg(a[0]);
let r=wn(a[1]);let c=1;
if(a[2])c=wn(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?VE:RE;
return val(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(ct(a,2,3))return VE;const v=ev(a[0]);if(v==null)return NA;
const q=rg(a[1]);
let t=1;if(a[2]){t=Math.sign(wn(a[2]));}
if(q[2]!==q[4]&&q[1]!==q[3])return NA;
const k=lk(v,cs(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cs(q):[ev(x)]){const t=toT(v);s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ct(a,1,1))return VE;return toT(ev(a[0])).length;},
DATE:a=>{if(ct(a,3,3))return VE;const[y,m,d]=a.map(wn);
if(y<1900||y>9999)return NE;
const dt=new Date(0);dt.setUTCFullYear(y,m-1,1);
const s=dt/864e5+d+25568;
return s!==s||s<61||s>2958465?NE:s;},
YEAR:pa(0),MONTH:pa(1),DAY:pa(2)};
function side(a,l){if(ct(a,1,2))return VE;const t=toT(ev(a[0]));
const n=a[1]?wn(a[1]):1;if(n<0)return VE;
return l?t.slice(0,n):t.slice(-n||t.length);}
function part(a,k){if(ct(a,1,1))return VE;const n=wn(a[0]);
if(n<61||n>2958465)return NE;const d=new Date((n-25569)*864e5);return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate();}
return od.map(x=>{const v=val(x.c,x.r);return x.ref+'\t'+(isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v)+'\n';}).join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});const text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');let o;try{o=wb(text);}catch{o=text.split('\n').map(l=>l.includes('\t=')?l.split('\t')[0]+'\t#VALUE!\n':'').join('');}fs.writeFileSync(O+'/'+id+'/values.txt',o);}
