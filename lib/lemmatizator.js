/* Oʻzbek tili lemmatizatori — lemmatizator.py (foydalanuvchi kodi) ning JavaScript varianti.
   Bazalar: lib/bazalar.js (asoslar, fonetik, lugat). */
(function(){
const KL={"а":"a","б":"b","в":"v","г":"g","д":"d","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"s","ч":"ch","ш":"sh","щ":"sh","ъ":"’","ы":"i","ь":"","э":"e","ю":"yu","я":"ya","ў":"o‘","қ":"q","ғ":"g‘","ҳ":"h"};
const UNLI=new Set('aeiou'.split(''));
function kirillLotin(m){let o='';for(let i=0;i<m.length;i++){const h=m[i];
  if(h==='е'){const old=i?m[i-1]:' ';o+=(!/\p{L}/u.test(old)||'аоуэиеёюяў'.includes(old))?'ye':'e';}else o+=(h in KL)?KL[h]:h;}return o;}
function normallash(s){s=String(s==null?'':s).trim().toLowerCase();
  if(/[а-яўқғҳё]/.test(s))s=kirillLotin(s);
  return s.replace(/(?<=[og])[ʻʼ’‘'`´]/g,'‘').replace(/(?<![og])[ʻʼ’‘'`´]/g,'’');}
const oxirgi=s=>s.endsWith('o‘')?'o':s.endsWith('g‘')?'g‘':s.slice(-1);
const boginSoni=s=>(s.match(/o‘|[aeiou]/g)||[]).length;
const Q=(...a)=>a;
const KOPLIK = Q(["lar",null,.9])
const EGALIK = Q(["imiz","D",.9], ["miz","U",.75], ["ingiz","D",.95], ["ngiz","U",.9],
            ["lari",null,.9], ["im","D",.45], ["m","U",.45], ["ing","D",.45],
            ["ng","U",.45], ["i","D",.55], ["si","U",.7], ["yi","U",.3])
const KELISHIK = Q(["ning",null,.95], ["ni",null,.8], ["ga","G",.9], ["ka","K",.9], ["qa","Q",.9],
              ["da",null,.8], ["dan",null,.9], ["gacha","G",.9], ["kacha","K",.9],
              ["qacha","Q",.9], ["dagi",null,.9], ["niki",null,.9], ["day",null,.5],
              ["dek",null,.6], ["cha",null,.3])
const OT_KESIM = Q(["man",null,.8], ["san",null,.8], ["miz",null,.5], ["siz",null,.3],
              ["dir",null,.6], ["dirlar",null,.9])
const YUKLAMA = Q(["mi",null,.2], ["ku",null,.5], ["ki",null,.3], ["yu","U",.5],
             ["gina","G",.8], ["kina","K",.8], ["qina","Q",.8], ["yoq","U",.6])
const SON_SHAKL = Q(["ov","D",.7], ["ovlon","D",.9], ["ala","D",.7], ["inchi","D",.8],
               ["nchi","U",.8], ["ta",null,.5], ["tadan",null,.8])
const OT_LUGAVIY = Q(["jon",null,.5])
const NISBAT = Q(["il","D",.6], ["l","U",.6], ["in","D",.5], ["n","U",.5], ["ish","D",.4],
            ["sh","U",.4], ["tir",null,.6], ["dir",null,.6], ["t","U",.5], ["it","D",.4],
            ["ir","D",.3], ["ar","D",.3], ["iz","D",.3], ["giz",null,.4], ["kaz",null,.4],
            ["qaz",null,.4], ["gaz",null,.4])
const BIRGALIK = Q(["ish","D",.4], ["sh","U",.4])
const KOMAKCHI = Q(["aver","D",.8], ["yver","U",.8])
const IMKONIYAT = Q(["ol","D",.5], ["yol","U",.6])
const INKOR = Q(["ma",null,.6])
const ZAMON_MAYL = Q(
    ["di",null,.85], ["yapti",null,.95], ["yap",null,.9], ["moqda",null,.95],
    ["moqchi",null,.95], ["adi","D",.9], ["ydi","U",.9], ["a","D",.35], ["y","U",.35],
    ["ar","D",.5], ["r","U",.4], ["mas",null,.6], ["sa",null,.6], ["sin",null,.6],
    ["sinlar",null,.9], ["ing","D",.5], ["ng","U",.5], ["inglar","D",.9], ["nglar","U",.9],
    ["gin","G",.6], ["kin","K",.6], ["qin","Q",.6], ["ay","D",.4], ["aylik","D",.9],
    ["ylik","U",.9], ["ib","D",.6], ["b","U",.5], ["gach","G",.9], ["kach","K",.9],
    ["qach","Q",.9], ["guncha","G",.9], ["kuncha","K",.9], ["quncha","Q",.9],
    ["gancha","G",.9], ["kancha","K",.9], ["qancha","Q",.9], ["gudek",null,.9],
    ["ajak","D",.8], ["mish",null,.7], ["ayotir","D",.9], ["yotir","U",.9])
const OTLASHGAN = Q(
    ["gan","G",.85], ["kan","K",.85], ["qan","Q",.85], ["ganlik","G",.9],
    ["kanlik","K",.9], ["qanlik","Q",.9], ["ganlig","G",.9], ["kanlig","K",.9],
    ["qanlig","Q",.9], ["maslig",null,.9], ["ayotgan","D",.9], ["yotgan","U",.9],
    ["digan",null,.9], ["adigan","D",.9], ["ydigan","U",.9], ["moq",null,.9],
    ["ish","D",.5], ["sh","U",.5], ["maslik",null,.9], ["mas",null,.6],
    ["gani","G",.8], ["kani","K",.8], ["qani","Q",.8])
const TOLIQSIZ = Q(["di",null,.6], ["kan",null,.6], ["mish",null,.5])
const SHAXS_SON = Q(["man",null,.9], ["san",null,.9], ["miz",null,.8], ["siz",null,.7],
               ["lar",null,.6], ["sizlar",null,.9], ["m","U",.6], ["ng","U",.5],
               ["k","U",.6], ["ngiz","U",.8], ["ngizlar","U",.9])

const TOLIQSIZDAN_OLDIN = new Set(["gan", "kan", "qan", "ar", "r", "yap", "moqda", "moqchi", "mas", "ib", "b",
                     "adi", "ydi", "ayotgan", "yotgan", "digan", "adigan", "ydigan", "mish"])
const OT_YOLI = [["yuklama",YUKLAMA,0,1,"s"], ["kesim",OT_KESIM,0,1,"s"],
           ["kelishik",KELISHIK,0,1,"s"], ["egalik",EGALIK,0,1,"s"],
           ["ko‘plik",KOPLIK,0,1,"s"], ["lug‘aviy",OT_LUGAVIY,0,1,"l"],
           ["son",SON_SHAKL,0,1,"l"]]
const FEL_YOLI = [["yuklama",YUKLAMA,0,1,"s"], ["shaxs-son",SHAXS_SON,0,1,"s"],
            ["to‘liqsiz",TOLIQSIZ,0,1,"s"], ["zamon",ZAMON_MAYL,1,1,"f"],
            ["birgalik",BIRGALIK,0,1,"n"], ["inkor",INKOR,0,1,"f"], ["imkoniyat",IMKONIYAT,0,1,"f"],
            ["ko‘makchi",KOMAKCHI,0,1,"f"], ["nisbat",NISBAT,0,3,"n"]]
const FEL_OT_YOLI = [["yuklama",YUKLAMA,0,1,"s"], ["kesim",OT_KESIM,0,1,"s"],
               ["kelishik",KELISHIK,0,1,"s"], ["egalik",EGALIK,0,1,"s"],
               ["ko‘plik",KOPLIK,0,1,"s"], ["otlashgan",OTLASHGAN,1,1,"f"],
               ["birgalik",BIRGALIK,0,1,"n"], ["inkor",INKOR,0,1,"f"], ["imkoniyat",IMKONIYAT,0,1,"f"],
               ["ko‘makchi",KOMAKCHI,0,1,"f"], ["nisbat",NISBAT,0,3,"n"]]
const FEL_NISBAT_YOLI = [["nisbat",NISBAT,1,3,"n"]]
const FEL_INKOR_YOLI = [["yuklama",YUKLAMA,0,1,"s"], ["inkor",INKOR,1,1,"f"],
                  ["imkoniyat",IMKONIYAT,0,1,"f"], ["nisbat",NISBAT,0,3,"n"]]
const OT_YASOVCHI = ["chilik", "garchilik", "lik", "siz", "li", "chi", "dor", "kor", "xona", "dosh", "zor",
               "goh", "iy", "viy", "simon", "kash", "parvar", "shunos", "gar", "bon", "boz",
               "uvchi", "vchi", "uv", "gi", "ki", "qi", "dagi"]
const FEL_YASOVCHI = ["lash", "la", "ay", "ar", "ik", "ir", "sira", "ira", "iq", "sin", "y", "r"]

class Nomzod{constructor(a,q,t){this.asos=a;this.qoshimchalar=q;this.turkum=t;this.ball=0;this.lemma='';this.izoh='';}}

class Bazalar{
  constructor(B){this.lugat=new Map();this.fel=new Set();this.ot=new Set();this.son=new Set();
    this.unli=new Map();this.y=new Map();this.n=new Map();this.kq=new Set();this.leksik=new Set();
    for(const nom of ['asoslar','fonetik','lugat'])for(const {v,r} of (B[nom]||[]))for(let q of r){
      q=q.filter(k=>k!=='');if(!q.length||/^(?:so'z|so‘z|soz|to'liq|asos|olmosh)/i.test(q[0]))continue;
      if(nom==='lugat'&&q.length>=2)this.qosh(q[0],q[1]);
      else if(nom==='asoslar')this.asosQosh(q[0],q.length>1?q[1]:'');
      else if(nom==='fonetik'){const w=v.toLowerCase();
        if(w.includes('unli')&&q.length>=2)this.unli.set(normallash(q[1]),normallash(q[0]));
        else if(w.startsWith('y ')&&q.length>=2)this.y.set(normallash(q[1]),normallash(q[0]));
        else if(w.startsWith('n ')&&q.length>=2)this.n.set(normallash(q[1]),normallash(q[0]));
        else if(w.startsWith('k'))this.kq.add(normallash(q[0]));
        else if(w.startsWith('leks'))this.leksik.add(normallash(q[0]));}}
    this.tugat();}
  qosh(s,l){s=normallash(s);l=normallash(l);if(!this.lugat.has(s))this.lugat.set(s,l);this.asosQosh(l,l.endsWith('moq')?'fe’l':'');}
  tugat(){for(const [,t] of this.unli)if(['ikki','olti','yetti'].includes(t))this.son.add(t);for(const l of this.leksik)this.asosQosh(l);}
  asosQosh(soz,turkum=''){soz=normallash(soz);if(!soz||soz.includes(' '))return;const t=normallash(turkum);
    if(t.includes('fe')||(!t&&soz.endsWith('moq')&&soz.length>4))this.fel.add(soz.endsWith('moq')?soz.slice(0,-3):soz);
    else{this.ot.add(soz);if(t.includes('son'))this.son.add(soz);}}
}

const OLMOSH={meni:'men',mening:'men',meniki:'men',seni:'sen',sening:'sen',seniki:'sen',bitta:'bir',birinchi:'bir'};
const N_ORT=new Set(['da','dan','day','dagi','ga','gacha','cha','ing','i','ingiz','aqa','imiz','im','isi']);
const SON_SOZ=new Set(['bir','ikki','uch','to‘rt','besh','olti','yetti','sakkiz','to‘qqiz','o‘n','yuz','ming','kilo','litr','gramm','metr','bitta','ikkita','uchta','har','necha','ko‘p','oz','yarim']);
const KORSATISH=new Set(['bu','shu','u','o‘sha','mana','ana','har','qaysi','qanday','bitta','shunday']);

function* yolBoyicha(soz,yol,i=0,kes=[],takror=0){
  if(i===yol.length){yield [soz,kes];return;}
  const [nomi,yoz,maj,maxT,turi]=yol[i];
  if(!maj||takror>0)yield* yolBoyicha(soz,yol,i+1,kes,0);
  if(takror>=maxT)return;
  for(const [shakl,shart,ish] of yoz){
    if(!soz.endsWith(shakl)||soz.length-shakl.length<1)continue;
    const qolgan=soz.slice(0,-shakl.length);
    if(!/[aeiou]/.test(qolgan))continue;
    const h=oxirgi(qolgan);
    if(shart==='U'&&!UNLI.has(h))continue;
    if(shart==='D'&&UNLI.has(h))continue;
    if(shart==='K'&&h!=='k')continue;
    if(shart==='Q'&&h!=='q')continue;
    if(shart==='G'&&(h==='k'||h==='q'))continue;
    const yangi=[[shakl,nomi,ish,turi]].concat(kes);
    if(maxT>1)yield* yolBoyicha(qolgan,yol,i,yangi,takror+1);else yield* yolBoyicha(qolgan,yol,i+1,yangi,0);
  }
}

class Lemmatizator{
  constructor(B){this.b=new Bazalar(B||window.BAZA);this.dinamik=new Set();this._m=new Map();this.kesh=new Map();}
  setDinamik(set){this.dinamik=set;this._m.clear();this.kesh.clear();}
  qoshLugat(rows){for(const q of rows){if(q.length>=2)this.b.qosh(q[0],q[1]);else if(q.length===1)this.b.asosQosh(q[0],'');}this.b.tugat();this._m.clear();this.kesh.clear();}
  nomzodlar(soz){
    const natija=[new Nomzod(soz,[],'ot')];
    if(this.b.fel.has(soz))natija.push(new Nomzod(soz,[],'fe’l'));
    const korilgan=new Set();
    for(const [yol,turkum] of [[OT_YOLI,'ot'],[FEL_YOLI,'fe’l'],[FEL_OT_YOLI,'fe’l'],[FEL_NISBAT_YOLI,'fe’l'],[FEL_INKOR_YOLI,'fe’l']]){
      for(const [asos,kes] of yolBoyicha(soz,yol)){
        if(!kes.length)continue;
        const kalit=asos+'|'+kes.map(k=>k[0]).join('+')+'|'+turkum;
        if(korilgan.has(kalit))continue;korilgan.add(kalit);
        const nomlar=kes.map(k=>k[1]);
        if(nomlar.includes('imkoniyat')&&!nomlar.includes('inkor'))continue;
        if(kes[0][0]==='cha'||(kes.length>1&&kes[1][0]==='cha'&&kes[0][1]!=='egalik')){
          if(kes[0][0]==='cha'&&!this.b.n.has(asos))continue;}
        if(nomlar.includes('to‘liqsiz')){const j=nomlar.indexOf('to‘liqsiz');
          if(j===0||!TOLIQSIZDAN_OLDIN.has(kes[j-1][0]))continue;}
        natija.push(new Nomzod(asos,kes,turkum));
      }}
    return natija;
  }
  tiklash(n){
    const asos=n.asos,kes=n.qoshimchalar,birinchi=kes.length?kes[0][0]:'';
    const v=[[asos,'']];if(!kes.length)return v;
    const unliBilan=UNLI.has(birinchi[0]),b=this.b;
    if(b.n.has(asos)&&(N_ORT.has(birinchi)||/^(da|ga|cha|ing)/.test(birinchi)))return [[b.n.get(asos),'n orttirilishi tiklandi']];
    if(b.y.has(asos)&&['i','im','ing','imiz','ingiz'].includes(birinchi))return [[b.y.get(asos),'y orttirilishi tiklandi']];
    if(asos.slice(-1)===birinchi.slice(0,1)&&b.ot.has(asos+asos.slice(-1)))v.unshift([asos+asos.slice(-1),'qo‘sh undosh tiklandi']);
    if(unliBilan||['ov','ala','ovlon'].includes(birinchi)){
      if(b.unli.has(asos))v.unshift([b.unli.get(asos),'tushgan unli tiklandi']);
      if(boginSoni(asos)>=2||asos==='beg'||asos==='yo‘g‘'){
        if(asos.endsWith('g‘')&&!b.ot.has(asos))v.unshift([asos.slice(0,-2)+'q','g‘ → q tiklandi']);
        else if(asos.endsWith('g')&&!/(log|gog|nog|rog)$/.test(asos)&&!b.ot.has(asos))v.unshift([asos.slice(0,-1)+'k','g → k tiklandi']);}}
    return v;
  }
  malum(asos,turkum){
    const key=asos+'|'+turkum;if(this._m.has(key))return this._m.get(key);
    const b=this.b;let r=0,done=false;
    if(turkum==='fe’l'){
      if(b.fel.has(asos)){r=3;done=true;}
      else for(const q of FEL_YASOVCHI){if(asos.endsWith(q)&&asos.length-q.length>=2){const ich=asos.slice(0,-q.length);
        if(b.ot.has(ich)||b.fel.has(ich)||b.ot.has(b.unli.get(ich))){r=2.5;done=true;break;}}}
    }else{
      if(b.ot.has(asos)){r=3;done=true;}
      else for(const q of OT_YASOVCHI){if(asos.endsWith(q)&&asos.length-q.length>=2){const ich=asos.slice(0,-q.length);
        if(b.ot.has(ich)||b.fel.has(ich)){r=2.8;done=true;break;}}}
    }
    if(!done&&this.dinamik.has(asos))r=turkum!=='fe’l'?1.5:0.7;
    this._m.set(key,r);return r;
  }
  baholash(soz,nomzodlar){
    const b=this.b,oltin=b.lugat.get(soz),tayyor=[];
    for(const n of nomzodlar)for(const [asos,izoh] of this.tiklash(n)){
      const m=new Nomzod(asos,n.qoshimchalar,n.turkum);m.izoh=izoh;
      if(asos.length<2&&asos!=='u')continue;
      m.lemma=n.turkum==='fe’l'?asos+'moq':asos;
      const kes=n.qoshimchalar;let ball=kes.length?kes.reduce((a,k)=>a+k[2],0):0.5;
      let malum=this.malum(asos,n.turkum);
      if(!kes.length&&this.dinamik.has(asos)&&(malum===1.5||malum===0.7))malum=0;
      if(!malum&&n.turkum==='fe’l'&&b.ot.has(asos))malum=0.5;
      if(!malum&&n.turkum!=='fe’l'&&b.fel.has(asos)&&kes.length)malum=0.3;
      ball+=malum;
      if(!malum&&asos.length<=2)ball-=1;
      if(kes.some(k=>k[1]==='son')&&!b.son.has(asos))continue;
      const nis=kes.filter(k=>k[3]==='n');
      if(nis.length){ball-=0.3*nis.length;if(malum<3)ball-=0.8;}
      let oraliq=asos;
      for(const k of kes){oraliq+=k[0];if(b.leksik.has(oraliq)||b.leksik.has(oraliq+'moq')){ball-=3;break;}if(oraliq===soz)break;}
      if(izoh)ball+=0.3;
      if(!izoh&&kes.length&&kes[0][1]==='egalik'&&UNLI.has(kes[0][0][0])&&['k','q'].includes(asos.slice(-1))&&boginSoni(asos)>=2&&!b.kq.has(asos))ball-=1;
      if(oltin&&m.lemma===oltin)ball+=4;
      ball-=0.25*kes.length;
      m.ball=ball;tayyor.push(m);
    }
    if(oltin&&!tayyor.some(m=>m.lemma===oltin)){const m=new Nomzod(soz,[],'lug‘at');m.lemma=oltin;m.ball=10;m.izoh='lug‘atdan';tayyor.push(m);}
    const eng=new Map();
    for(const m of tayyor){if(!eng.has(m.lemma)||m.ball>eng.get(m.lemma).ball)eng.set(m.lemma,m);}
    return [...eng.values()].sort((a,c)=>c.ball-a.ball);
  }
  tahlil(soz){
    if(this.kesh.has(soz))return this.kesh.get(soz);
    let r;
    if(OLMOSH[soz]){const m=new Nomzod(OLMOSH[soz],[],'olmosh');m.lemma=OLMOSH[soz];m.ball=10;r=[m];}
    else r=this.baholash(soz,this.nomzodlar(soz));
    this.kesh.set(soz,r);return r;
  }
  muqobillar(nom){
    if(nom.length<2)return [];const b0=nom[0].ball;
    return nom.slice(1).filter(m=>m.ball>=b0-1.2&&this.malum(m.asos,m.turkum)>=2.5&&m.lemma!==nom[0].lemma);
  }
  /* kontekstsiz (chastotali lugʻat rejimi): [lemma, muqobillar, tanlangan nomzod] */
  lemma(soz){
    soz=normallash(soz);
    if(!/[a-z]/.test(soz))return [soz,[],null];
    const nom=this.tahlil(soz);if(!nom.length)return [soz,[],null];
    let t=nom[0];const mq=this.muqobillar(nom);
    if(mq.length&&!this.b.lugat.has(soz)&&!t.qoshimchalar.length){
      const kes=mq.filter(m=>m.qoshimchalar.length&&Math.max(...m.qoshimchalar.map(k=>k[2]))>=0.5);
      if(kes.length)t=kes[0];}
    const alt=nom.filter(m=>m.lemma!==t.lemma&&(mq.includes(m)||(m===nom[0]&&m.lemma!==t.lemma))).map(m=>m.lemma);
    return [t.lemma,alt,t];
  }
  /* gap ichida kontekst bilan: sozlar — normallashgan soʻzlar massivi -> lemmalar massivi */
  gap(sozlar){
    const g=sozlar.map(normallash),T=g.map(s=>/[a-z]/.test(s)?this.tahlil(s):[]);
    return g.map((n,i)=>{const nom=T[i];if(!nom.length)return n;
      const mq=this.muqobillar(nom);let t=nom[0];
      if(mq.length)t=this.kontekst(g,i,[nom[0]].concat(mq),T);return t.lemma;});
  }
  kontekst(gap,i,nomzodlar,T){
    const old=i>0?gap[i-1]:'',kel=i+1<gap.length?gap[i+1]:'',oxirgiS=i===gap.length-1;
    const kt=i+1<gap.length?T[i+1]:null,kelFel=!!(kt&&kt.length)&&kt[0].turkum==='fe’l';
    let best=null,bb=-1e9;
    for(const m of nomzodlar){let b=m.ball;const fel=m.turkum==='fe’l',kes=new Set(m.qoshimchalar.map(k=>k[1]));
      if(SON_SOZ.has(old)||/(ta|tacha)$/.test(old)||KORSATISH.has(old))b+=!fel?2.5:-1;
      if(old.endsWith('ning')&&kes.has('egalik'))b+=2;
      if(old.endsWith('ni')&&!old.endsWith('ning')&&fel)b+=2.5;
      if(oxirgiS&&fel)b+=1.5;
      if(!oxirgiS&&!m.qoshimchalar.length&&kel&&!kelFel)b+=1.5;
      const so=m.qoshimchalar[m.qoshimchalar.length-1];
      if(so&&so[0].endsWith('siz')&&['kesim','shaxs-son'].includes(so[1])&&gap.slice(0,i).includes('siz'))b+=3;
      if(kelFel&&!fel&&so&&so[1]==='kelishik')b+=0.5;
      if(b>bb){bb=b;best=m;}}
    return best;
  }
}
window.Lemmatizator=Lemmatizator;window.lemNorm=normallash;
})();
