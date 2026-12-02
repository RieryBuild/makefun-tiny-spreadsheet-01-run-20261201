import{readFileSync as R,mkdirSync as M,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=e=>{throw e},U=Math.trunc;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:((m=NR.exec(v))||E('#VALUE!'),m[2]?+m[1]/100:+m[1]);
const T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E('#VALUE!');
const Y=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const C=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',false][Y(b)];if(b==null)b=[0,'',false][Y(a)];if(Y(a)!=Y(b))return Y(a)-Y(b);if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const EP0=Date.UTC(1899,11,30);
let CL={};
const V=k=>{const c=CL[k];if(!c)return null;if(c.c)E('#CIRC!');if(!c.f)return c.v;const v=c.f();c.f=()=>v;return v;};
const P2=s=>[s.charCodeAt(0)-65,+s.slice(1)-1];
let S='',P=0,K=null,DP=[],m;
const TK=()=>{m=/^\s*(\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]+\$?\d*|[<>]=|<>|.)/i.exec(S.slice(P));if(!m)return null;P+=m[0].length;const t=m[1];return/^\d/.test(t)?+t:t;};
const NX=()=>{K=TK();};
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const AO=(o,a,b)=>{if(o=='&')return T(a)+T(b);if('=<>'.includes(o[0])){const c=C(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}const x=N(a),y=N(b);let z;if(o=='^'){if(x==0){if(y==0)E('#NUM!');if(y<0)E('#DIV/0!');}z=x**y;}else{if(o=='/'&&y==0)E('#DIV/0!');z=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y;}if(!isFinite(z))E('#NUM!');return z;};
const NU=a=>{const o=[];for(const t of a){if(t.cells)for(const k of t.cells){const v=V(k);if(typeof v=='number')o.push(v);}else o.push(N(t()));}return o;};
const CN=a=>{let n=0;for(const t of a){if(t.cells)for(const k of t.cells){try{if(typeof V(k)=='number')n++;}catch(e){}}else{try{const v=t();if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++;}catch(e){}}}return n;};
const CC=a=>{let s='';for(const t of a){if(t.cells)for(const k of t.cells)s+=T(V(k));else s+=T(t());}return s;};
const LK=(v,cl,t,s=1)=>{const r=Y(v);let b=-1;for(let i=0;i<cl.length;i+=s){let c;try{c=V(cl[i]);}catch(e){continue;}if(c==null||Y(c)!=r)continue;const p=C(c,v);if(t==0){if(p==0)return i/s;}else if(p*t>0)break;else b=i/s;}return b;};
const RG=(a,b)=>{const c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]),cells=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){const k=String.fromCharCode(65+c)+(r+1);cells.push(k),DP.push(k);}const th=()=>E('#VALUE!');th.cells=cells;th.w=c2-c1+1;return th;};
const X=p=>{let t=U_();while(true){const o=K,pr=OP[o];if(pr==undefined||pr<p)break;NX();const r=X(pr+1),l=t;t=()=>AO(o,l(),r());}return t;};
const U_=()=>{if(K=='-'){NX();const t=U_();return()=>-N(t());}if(K=='+'){NX();return U_();}let t=EP();while(K=='%'){NX();const x=t;t=()=>N(x())/100;}return t;};
const EP=()=>{const t=K;if(typeof t=='number')return NX(),()=>t;if(t=='('){NX();const e=X(1);return NX(),e;}if(typeof t=='string'){if(t[0]=='"')return NX(),()=>t.slice(1,-1).replace(/""/g,'"');const w=t.toUpperCase();NX();if(K=='('){NX();const a=[];while(K!=')'){a.push(X(1));if(K==',')NX();}NX();return FN(w,a);}if(w=='TRUE'||w=='FALSE')return()=>w=='TRUE';const k=w.replace(/\$/g,'');if(/^[A-Z]\d+$/.test(k)){if(K==':'){NX();const q=K.toUpperCase().replace(/\$/g,'');return NX(),RG(P2(k),P2(q));}DP.push(k);const th=()=>V(k);th.cells=[k],th.w=1;return th;}return()=>E('#NAME?');}E('#NAME?');};
const AC=(a,l,h,f)=>a.length<l||a.length>h?()=>E('#VALUE!'):f;
const FN=(n,a)=>{
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX')return AC(a,1,99,()=>{const s=NU(a);if(n=='MIN')return s.length?Math.min(...s):0;if(n=='MAX')return s.length?Math.max(...s):0;const t=s.reduce((p,q)=>p+q,0);if(!isFinite(t))E('#NUM!');if(n=='SUM')return t;if(!s.length)E('#DIV/0!');return t/s.length;});
if(n=='COUNT')return AC(a,1,99,()=>CN(a));
if(n=='IF')return AC(a,2,3,()=>B(a[0]())?a[1]():a.length>2?a[2]():false);
if(n=='VLOOKUP')return AC(a,3,4,()=>{const[v,t,co,ap]=a;const vv=v();if(vv==null)E('#N/A');if(!t.cells)E('#VALUE!');const c=U(N(co()));const ax=ap?B(ap()):true;if(c<1)E('#VALUE!');const w=t.w;if(c>w)E('#REF!');const ix=LK(vv,t.cells,ax?1:0,w);if(ix<0)E('#N/A');return V(t.cells[ix*w+(c-1)]);});
if(n=='INDEX')return AC(a,2,3,()=>{const[rg,ro,co]=a;if(!rg.cells)E('#VALUE!');const w=rg.w,h=rg.cells.length/w;let row=U(N(ro())),col=1;if(a.length==3)col=U(N(co()));else if(h==1&&w>1){col=row;row=1;}if(row<1||col<1)E('#VALUE!');if(row>h||col>w)E('#REF!');return V(rg.cells[(row-1)*w+(col-1)]);});
if(n=='MATCH')return AC(a,2,3,()=>{const[v,rg,ty]=a;const vv=v();if(vv==null)E('#N/A');if(!rg.cells)E('#VALUE!');const tt=ty?Math.sign(U(N(ty()))):1;const w=rg.w,h=rg.cells.length/w;if(h>1&&w>1)E('#N/A');const ix=LK(vv,rg.cells,tt);if(ix<0)E('#N/A');return ix+1;});
if(n=='CONCAT')return AC(a,1,99,()=>CC(a));
if(n=='LEFT'||n=='RIGHT')return AC(a,1,2,()=>{const s=T(a[0]());const nn=a[1]?U(N(a[1]())):1;if(nn<0)E('#VALUE!');return n=='LEFT'?s.slice(0,nn):nn?s.slice(-nn):'';});
if(n=='LEN')return AC(a,1,1,()=>T(a[0]()).length);
if(n=='DATE')return AC(a,3,3,()=>{const[y,m,d]=a;const yy=U(N(y())),mm=U(N(m())),dd=U(N(d()));if(yy<1900||yy>9999)E('#NUM!');const s=(Date.UTC(yy,mm-1,dd)-EP0)/864e5;if(s<61||s>2958465)E('#NUM!');return s;});
if(n=='YEAR'||n=='MONTH'||n=='DAY')return AC(a,1,1,()=>{const s=U(N(a[0]()));if(s<61||s>2958465)E('#NUM!');const d=new Date(EP0+s*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();});
return()=>E('#NAME?');};
const CV=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const FM=v=>v==null?'0':typeof v=='number'?(v==0?'0':''+v):typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);
for(let i=1;i<=10;i++){
const id='i'+('00'+i).slice(-3);
const txt=R(I+'/'+id+'/workbook.txt','utf8');
CL={};
const order=[];
for(const line of txt.split('\n')){
if(!line)continue;
const t=line.indexOf('\t');
const ref=line.slice(0,t),ct=line.slice(t+1);
if(ct[0]=='='){S=ct.slice(1);P=0;DP=[];NX();CL[ref]={f:X(1),deps:DP.slice()};order.push(ref);}
else CL[ref]={v:CV(ct)};
}
for(const k of order){
const seen={},st=CL[k].deps.slice();
while(st.length){const n=st.pop();if(n==k){CL[k].c=1;break;}if(!seen[n]&&CL[n]?.f){seen[n]=1;st.push(...CL[n].deps);}}
}
let out='';
for(const k of order){
let s;
try{s=FM(V(k));}catch(e){s=e;}
out+=k+'\t'+s+'\n';
}
M(O+'/'+id,{recursive:true});
W(O+'/'+id+'/values.txt',out);
}
