import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[eV,eN,eD,eR,eA,eU,eC]=['#VALUE!','#NAME?','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!'].map(Object);
const E=v=>v!==null&&typeof v==='object',R=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/,nf=Number.isFinite;
function N(v){let t=typeof v;if(t==='number')return v;if(t==='boolean')return v?1:0;if(v===null)return 0;if(E(v))return v;let s=v.trim(),p=/%$/.test(s);if(!R.test(s))return eV;return+(p?s.slice(0,-1):s)/(p?100:1);}
function S(v){return typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':E(v)?v:''+(+v.toPrecision(15));}
function B(v){let t=typeof v;if(t==='boolean')return v;if(t==='number')return v!==0;if(v===null)return false;if(E(v))return v;return{true:1,false:0}[v.toLowerCase()]??eV;}
function Y(v){return{number:0,string:1,boolean:2}[typeof v]??-1;}
function K(a,b){if(a===null)a=[0,'',false][Y(b)];if(b===null)b=[0,'',false][Y(a)];let x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a===b?0:a?1:-1;}
let T,J,X,M,C;
function tk(s){let t=[];for(let m of s.matchAll(/"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d+\.?\d*|<=|>=|<>|\S/g)){let c=(m=m[0])[0];if(c==='"')t.push(['s',m.slice(1,-1).replace(/""/g,'"')]);else if(c>='0'&&c<='9')t.push(['n',+m]);else if(/\d/.test(m)){let q=m.replace(/\$/g,'');t.push(['r',(+q.slice(1)-1)*26+((q.charCodeAt(0)&31)-1)]);}else if(/[A-Za-z$]/.test(c))t.push(['w',m]);else t.push(['o',m]);}return t;}
const OP=[['=','<>','<','>','<=','>='],'&','+-','*/','^'];
function z(x){let t=T[J];return t&&t[0]==='o'&&t[1]===x;}
function P(l){if(l>4)return U();let n=P(l+1);for(;;){let t=T[J];if(!t||t[0]!=='o'||!OP[l].includes(t[1]))break;J++;n=[t[1],n,P(l+1)];}return n;}
function U(){if(z('-')||z('+')){let s=T[J++][1],e=U();return s==='-'?['-',e]:e;}let e=Q();while(z('%')){J++;e=['%',e];}return e;}
function Q(){let t=T[J++];if(!t)return eN;if(t[0]==='n'||t[0]==='s')return t[1];if(t[0]==='r'){if(z(':')){J++;let u=T[J++];if(u&&u[0]==='r')return['G',t[1],u[1]];}return t;}if(t[0]==='o'&&t[1]==='('){let e=P(0);J++;return e;}if(t[0]==='w'){let u=t[1].toUpperCase();if(z('(')){J++;let a=[];while(!z(')')){a.push(P(0));if(z(','))J++;else break;}J++;return['f',u,a];}return u==='TRUE'?true:u==='FALSE'?false:eN;}return eN;}
function dm(x){let a=(x[1]/26)|0,b=x[1]%26;if(x[0]==='r')return[a,a,b,b];let c=(x[2]/26)|0,d=x[2]%26;return[a<c?a:c,a<c?c:a,b<d?b:d,b<d?d:b];}
function cv(k){if(C.has(k))return eC;if(M.has(k))return M.get(k);let c=X.get(k),v=!c?null:c.f?ev(c.a):c.v;M.set(k,v);return v;}
function rc(x){if(x[0]==='r')return[cv(x[1])];if(x[0]==='G'){let[a,b,c,d]=dm(x),o=[];for(let r=a;r<=b;r++)for(let e=c;e<=d;e++)o.push(cv(r*26+e));return o;}return null;}
function lk(v,cs,t){let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c===null||E(c)||Y(c)!==Y(v))continue;let d=K(c,v);if(t===0){if(d===0)return i+1;}else{if(t===1?d>0:d<0)break;b=i+1;}}return b;}
function gi(x){let v=N(ev(x));return E(v)?v:Math.trunc(v);}
function it(a,g,h){for(let x of a){let cs=rc(x),k=cs?g:h;if(!cs)cs=[ev(x)];for(let v of cs){let z=k(v);if(z)return z;}}}
function tb4(t){return t[0]==='r'||t[0]==='G'?dm(t):0;}
const AL='SUM0AVERAGE0MIN0MAX0COUNT0CONCAT0IF23INDEX23MATCH23VLOOKUP34LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';
function fn(f,a){
 let r=AL.match(f+'(\\d)(\\d)?');if(!r)return eN;let lo=+r[1]||1,hi=+r[2]||99;if(a.length<lo||a.length>hi)return eV;
 switch(f){
  case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{let s=0,n=0,lo=Infinity,hi=-Infinity;function ad(v){if(E(v))return v;if(typeof v==='number'){s+=v;n++;if(v<lo)lo=v;if(v>hi)hi=v;}return 0;}let z=it(a,v=>ad(v),v=>ad(N(v)));if(z)return z;if(!nf(s))return eU;if(f==='SUM')return s;if(f==='AVERAGE')return n===0?eD:s/n;if(f==='MIN')return n===0?0:lo;return n===0?0:hi;}
  case 'COUNT':{let n=0;it(a,v=>{if(typeof v==='number')n++;},v=>{if(!E(v)&&(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!E(N(v)))))n++;});return n;}
  case 'CONCAT':{let s='';let g=v=>{if(E(v))return v;s+=S(v);};let z=it(a,g,g);if(z)return z;return s;}
  case 'IF':{let c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false;}
  case 'VLOOKUP':{let v=ev(a[0]);if(E(v))return v;if(v===null)return eA;let d=tb4(a[1]);if(!d)return eV;let col=gi(a[2]);if(E(col))return col;let ap=true;if(a.length>3){ap=B(ev(a[3]));if(E(ap))return ap;}if(col<1)return eV;if(col>d[3]-d[2]+1)return eR;let fc=[];for(let r=d[0];r<=d[1];r++)fc.push(cv(r*26+d[2]));let p=lk(v,fc,ap?1:0);if(p<0)return eA;return cv((d[0]+p-1)*26+d[2]+col-1);}
  case 'INDEX':{let d=tb4(a[0]);if(!d)return eV;let row=gi(a[1]);if(E(row))return row;let col=1;if(a.length>2){col=gi(a[2]);if(E(col))return col;}let h=d[1]-d[0]+1,w=d[3]-d[2]+1;if(a.length<3&&h===1&&w>1){col=row;row=1;}if(row<1||col<1)return eV;if(row>h||col>w)return eR;return cv((d[0]+row-1)*26+d[2]+col-1);}
  case 'MATCH':{let v=ev(a[0]);if(E(v))return v;if(v===null)return eA;let d=tb4(a[1]);if(!d)return eV;let y=1;if(a.length>2){y=gi(a[2]);if(E(y))return y;y=y>0?1:y<0?-1:0;}if(d[1]-d[0]>0&&d[3]-d[2]>0)return eA;let p=lk(v,rc(a[1]),y);return p<0?eA:p;}
  case 'LEFT':case 'RIGHT':{let t=S(ev(a[0]));if(E(t))return t;let n=1;if(a.length>1){n=gi(a[1]);if(E(n))return n;}if(n<0)return eV;return f==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n);}
  case 'LEN':{let t=S(ev(a[0]));return E(t)?t:t.length;}
  case 'DATE':{let y=gi(a[0]);if(E(y))return y;let m=gi(a[1]);if(E(m))return m;let d=gi(a[2]);if(E(d))return d;if(y<1900||y>9999)return eU;let s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465?eU:s;}
  case 'YEAR':case 'MONTH':case 'DAY':{let s=N(ev(a[0]));if(E(s))return s;s=Math.floor(s);if(s<61||s>2958465)return eU;let c=new Date((s-25569)*864e5);return f==='YEAR'?c.getUTCFullYear():f==='MONTH'?c.getUTCMonth()+1:c.getUTCDate();}
 }
 return eN;
}
function ev(n){
 if(!Array.isArray(n))return n;
 switch(n[0]){
  case 'r':return cv(n[1]);
  case 'G':return eV;
  case '%':{let v=N(ev(n[1]));return E(v)?v:v/100;}
  case '-':if(n.length===2){let v=N(ev(n[1]));return E(v)?v:(v===0?0:-v);}
  case '+':case '*':case '/':case '^':case '=':case '<>':case '<':case '>':case '<=':case '>=':{let a=ev(n[1]);if(E(a))return a;let b=ev(n[2]);if(E(b))return b;let o=n[0];if(OP[0].includes(o)){let d=K(a,b);return[d===0,d!==0,d<0,d>0,d<=0,d>=0][OP[0].indexOf(o)];}a=N(a);if(E(a))return a;b=N(b);if(E(b))return b;if(o==='^'){if(a===0&&b===0)return eU;if(a===0&&b<0)return eD;let r=Math.pow(a,b);return r!==r||!nf(r)?eU:r;}let r=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:a/b;if(o==='/'&&b===0)return eD;return nf(r)?r:eU;}
  case '&':{let a=ev(n[1]);if(E(a))return a;let b=ev(n[2]);if(E(b))return b;return S(a)+S(b);}
  case 'f':return fn(n[1],n[2]);
 }
 return eN;
}
function rf(n,o){if(!Array.isArray(n))return;if(n[0]==='r'){o.push(n[1]);return;}if(n[0]==='G'){let[a,b,c,d]=dm(n);for(let r=a;r<=b;r++)for(let e=c;e<=d;e++)o.push(r*26+e);return;}for(let x of n)rf(x,o);}
function fy(){let A=new Map();for(let[k,v]of X)if(v.f){let o=[];rf(v.a,o);A.set(k,o.filter(w=>X.get(w)?.f));}C=new Set();for(let u of A.keys()){let V=new Set(),s=[u];while(s.length){let w=s.pop();for(let x of A.get(w)||[])if(x===u)C.add(u);else if(!V.has(x)){V.add(x);s.push(x);}}}}
function fm(v){let t=typeof v;return v===null?'0':t==='number'?''+v:t==='string'?JSON.stringify(v):t==='boolean'?v?'TRUE':'FALSE':''+v;}
for(let id of f.readdirSync(I)){let ls=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');ls.pop();X=new Map();let od=[];for(let l of ls){let t=l.indexOf('\t'),q=l.slice(0,t),con=l.slice(t+1),k=(q.charCodeAt(0)-65)+(+q.slice(1)-1)*26;if(con[0]==='='){T=tk(con.slice(1));J=0;X.set(k,{f:1,a:P(0)});od.push(k);}else X.set(k,{v:con[0]==="'"?con.slice(1):con==='TRUE'?true:con==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(con)?+con:con});}M=new Map();fy();f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',od.map(k=>String.fromCharCode(65+k%26)+((k/26|0)+1)+'\t'+fm(cv(k))+'\n').join(''));}
