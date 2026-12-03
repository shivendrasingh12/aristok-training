{
const P=PAGE,$=id=>document.getElementById(id),app=$('app');
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,y]of Object.entries(a)){if(x=='html')e.innerHTML=y;else if(x=='cls')e.className=y;else if(x.startsWith('on'))e.addEventListener(x.slice(2),y);else e.setAttribute(x,y)}k.flat().forEach(c=>c!=null&&e.append(c.nodeType?c:document.createTextNode(c)));return e};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const fmt=(n,d=0)=>isFinite(n)?Number(n).toLocaleString('en-IN',{maximumFractionDigits:d,minimumFractionDigits:0}):'–';
const pct=(n,d=1)=>isFinite(n)?(n*100).toFixed(d)+'%':'–';
window.U={inr,fmt,pct};

/* nav + hero */
const nav=h('nav',{cls:'top band'},h('div',{cls:'wrap'},h('a',{href:'index.html',cls:'home'},'← All sessions'),h('b',{},P.short),...P.sections.map(s=>h('a',{href:'#'+s.id},s.nav||s.q)),P.quiz?h('a',{href:'#quiz'},'Quiz'):null));
const hero=h('header',{cls:'hero band'},h('div',{cls:'wrap'},h('h1',{},P.title),h('p',{cls:'sub',html:P.sub}),h('p',{cls:'meta',html:P.meta}),
 h('div',{cls:'route',style:`--n:${P.sections.length}`},h('ol',{},...P.sections.map((s,i)=>h('li',{},h('span',{cls:'dot'},i+1),h('div',{},h('a',{href:'#'+s.id},s.nav||s.q),h('div',{cls:'lab-n'},s.lab?s.lab.title.replace(/^Lab: /,''):'Read')))))) ));
const main=h('main',{cls:'band'},h('div',{cls:'wrap',id:'mw'}));
app.append(nav,hero,main);const mw=main.firstChild;

/* lab renderers */
const L={};
const labBox=(lab,body)=>h('div',{cls:'lab'},h('div',{cls:'lh'},h('h3',{},lab.title),h('span',{},lab.hint||'')),h('div',{cls:'lb'},body));
L.pick=lab=>{const out=h('div',{cls:'out','aria-live':'polite'});const chips=lab.layout=='chips'||lab.items.length>7;
 const list=h('div',{cls:chips?'chips':'seg'});
 const show=i=>{[...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));const it=lab.items[i];out.innerHTML=`<h4>${it.h||it.label}</h4>${it.body}`};
 lab.items.forEach((it,i)=>list.append(chips?h('button',{type:'button',cls:'chip',onclick:()=>show(i)},it.label):h('button',{type:'button',cls:'opt',onclick:()=>show(i)},h('span',{cls:'d'}),h('span',{html:`<b>${it.label}</b>${it.sub?`<small>${it.sub}</small>`:''}`}))));
 show(lab.start||0);return chips?h('div',{style:'display:grid;gap:14px'},list,out):h('div',{cls:'two'},list,out)};
L.calc=lab=>{const v={},ins=h('div',{cls:'ins'}),out=h('div',{cls:'out','aria-live':'polite'});
 const run=()=>{try{out.innerHTML=lab.out(v)}catch(e){out.innerHTML='<p class="note">Check the inputs.</p>'}};
 lab.inputs.forEach(x=>{v[x.k]=x.v;let el;
  if(x.t=='select'){el=h('select',{id:'i_'+lab.id+x.k},...x.opts.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];const op=h('option',{value:a},b);if(a==x.v)op.selected=true;return op}))}
  else if(x.t=='text'){el=h('input',{type:'text',value:x.v,id:'i_'+lab.id+x.k})}
  else if(x.t=='area'){el=h('textarea',{id:'i_'+lab.id+x.k});el.value=x.v}
  else if(x.t=='range'){el=h('input',{type:'range',min:x.min,max:x.max,step:x.step||1,value:x.v,id:'i_'+lab.id+x.k})}
  else el=h('input',{type:'number',value:x.v,step:x.step||'any',min:x.min??0,id:'i_'+lab.id+x.k});
  const isNum=!['select','text','area'].includes(x.t)||x.num;
  el.addEventListener('input',()=>{v[x.k]=isNum?+el.value:el.value;if(x.t=='range')lb.querySelector('em').textContent=el.value;run()});
  if(isNum)v[x.k]=+x.v;
  const lb=h('label',{cls:'f'+(x.wide||x.t=='area'?' wide':''),html:x.label+(x.t=='range'?`: <em style="font-style:normal">${x.v}</em>`:'')});lb.append(el);ins.append(lb)});
 run();return h('div',{cls:lab.stack?'':'two',style:lab.stack?'display:grid;gap:14px':''},ins,out)};
L.sort=lab=>{let sel=null;const asg=lab.items.map(()=>-1);let checked=false;const wrap=h('div',{style:'display:grid;gap:14px'});
 const render=()=>{wrap.innerHTML='';const pool=h('div',{cls:'pool'});
  const itemBtn=i=>{const it=lab.items[i];const c=checked&&asg[i]>=0?(asg[i]==it[1]?' ok':' no'):'';return h('button',{type:'button',cls:'item'+c,'aria-pressed':sel===i,onclick:()=>{sel=sel===i?null:i;checked=false;render()},html:it[0]+(checked&&asg[i]>=0?`<span class="why">${asg[i]==it[1]?'✓':'✗ Belongs in '+lab.buckets[it[1]]+'.'} ${it[2]||''}</span>`:'')})};
  lab.items.forEach((_,i)=>{if(asg[i]<0)pool.append(itemBtn(i))});
  const bk=h('div',{cls:'bk'});lab.buckets.forEach((b,j)=>{const box=h('div',{cls:'bucket'+(sel!==null?' ready':'')},h('button',{type:'button',cls:'place',onclick:()=>{if(sel!==null){asg[sel]=j;sel=null;checked=false;render()}}},b+(sel!==null?'  ← place here':'')));lab.items.forEach((_,i)=>{if(asg[i]==j)box.append(itemBtn(i))});bk.append(box)});
  const done=asg.every(a=>a>=0),right=asg.filter((a,i)=>a==lab.items[i][1]).length;
  wrap.append(h('p',{cls:'fine'},'Click an item, then click the box it belongs in.'),pool,bk,h('div',{cls:'chips'},h('button',{type:'button',cls:'chip acc',onclick:()=>{checked=true;render()}},'Check answers'),h('button',{type:'button',cls:'chip',onclick:()=>{asg.fill(-1);sel=null;checked=false;render()}},'Reset'),h('button',{type:'button',cls:'chip',onclick:()=>{lab.items.forEach((it,i)=>asg[i]=it[1]);checked=true;render()}},'Show all')),
   checked?h('p',{cls:right==lab.items.length?'good':'note'},`${right} of ${lab.items.length} correct${done?'':' so far'}.`):'')};
 render();return wrap};
L.flow=lab=>{const wrap=h('div',{cls:'flow',style:'display:grid;gap:12px'});let path=[];
 const go=k=>{const n=lab.nodes[k];wrap.innerHTML='';wrap.append(h('div',{cls:'path'},...path.map(p=>h('span',{},p))));
  if(n.r){wrap.append(h('div',{cls:'out',html:`<h4>${n.r}</h4>${n.body||''}`}))}else{wrap.append(h('div',{cls:'qbox'},n.q),h('div',{cls:'chips'},...n.opts.map(([l,nx])=>h('button',{type:'button',cls:'chip',onclick:()=>{path.push(n.q.replace(/\?$/,'')+': '+l);go(nx)}},l))))}
  if(path.length)wrap.append(h('div',{cls:'chips'},h('button',{type:'button',cls:'chip',onclick:()=>{path=[];go(lab.start)}},'Start again')))};
 go(lab.start);return wrap};
L.steps=lab=>{let i=0;const sl=h('div',{cls:'sl'}),out=h('div',{cls:'out','aria-live':'polite'});
 const show=()=>{sl.innerHTML='';lab.steps.forEach((s,j)=>sl.append(h('button',{type:'button','aria-current':i==j,cls:j<i?'done':'',onclick:()=>{i=j;show()}},`${j+1}. ${s[0]}`)));
  out.innerHTML=`<h4>${lab.steps[i][0]}</h4>${lab.steps[i][1]}`;const nb=h('div',{cls:'chips'});if(i>0)nb.append(h('button',{type:'button',cls:'chip',onclick:()=>{i--;show()}},'Back'));if(i<lab.steps.length-1)nb.append(h('button',{type:'button',cls:'chip acc',onclick:()=>{i++;show()}},'Next'));out.append(nb)};
 show();return h('div',{cls:'steps'},sl,out)};
L.table=lab=>h('div',{cls:'tw',html:`<table><tr>${lab.cols.map(c=>`<th>${c}</th>`).join('')}</tr>${lab.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`});
L.check=lab=>{const list=h('div',{cls:'ckl'}),ring=h('div',{cls:'ring','aria-live':'polite'});const st=lab.items.map(x=>x[3]!==false);
 const render=()=>{list.innerHTML='';lab.items.forEach((x,i)=>{const cb=h('input',{type:'checkbox'});cb.checked=st[i];cb.onchange=()=>{st[i]=cb.checked;render()};
  list.append(h('label',{cls:'cki'},cb,h('span',{html:`<b>${x[0]}</b>${x[1]?`<br><span class="fine" style="font-size:14px">${x[1]}</span>`:''}<span class="r ${st[i]?'ok':'bad'}">${st[i]?'✓ '+(x[4]||'Done'):'Risk: '+x[2]}</span>`})))});
  const n=st.filter(Boolean).length,t=st.length,c=n==t?'var(--good)':n>=t*.7?'var(--or)':'var(--grey)';
  const v=n==t?lab.verdicts[0]:n>=t*.7?lab.verdicts[1]:lab.verdicts[2];
  ring.innerHTML=`<svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="60" fill="none" stroke="var(--panel2)" stroke-width="14"/><circle cx="75" cy="75" r="60" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round" stroke-dasharray="377" stroke-dashoffset="${377*(1-n/t)}" transform="rotate(-90 75 75)" style="transition:stroke-dashoffset .4s"/><text x="75" y="86" text-anchor="middle" font-size="30" font-weight="700" fill="currentColor" font-family="Geist,system-ui,sans-serif">${n}/${t}</text></svg><span class="v">${v[0]}</span><span class="fine">${v[1]}</span>`};
 render();return h('div',{cls:'ck'},list,ring)};
L.html=lab=>{const d=h('div',{html:lab.html});if(lab.init)setTimeout(()=>lab.init(d),0);return d};

/* sections */
P.sections.forEach((s,si)=>{const sec=h('section',{cls:'ch',id:s.id},h('p',{cls:'q'},s.q),h('h2',{},s.h),h('div',{cls:'ans',html:s.ans}));
 if(s.lab){s.lab.id=s.lab.id||'l'+si;sec.append(labBox(s.lab,L[s.lab.type](s.lab)))}
 (s.labs||[]).forEach((lb,k)=>{lb.id=lb.id||'l'+si+'_'+k;sec.append(labBox(lb,L[lb.type](lb)))});
 if(s.extra)sec.append(h('div',{cls:'extra',html:s.extra}));mw.append(sec)});

/* quiz */
if(P.quiz){const qs=h('p',{cls:'fine',style:'margin:8px 0 14px'},`0 of ${P.quiz.length} answered`),qz=h('div',{cls:'qz'});let qa=0,qr=0;
 P.quiz.forEach((q,i)=>{const fb=h('p',{cls:'fb'});fb.hidden=true;const o=h('div',{cls:'o'});const card=h('div',{cls:'qq'},h('p',{cls:'qt'},`${i+1}. ${q[0]}`),o,fb);
  q[1].forEach((t,j)=>o.append(h('button',{type:'button',onclick:e=>{if(card.dataset.done)return;card.dataset.done=1;qa++;const ok=j==q[2];if(ok)qr++;[...o.children].forEach((b,k)=>{if(k==q[2])b.classList.add('r');else if(k==j)b.classList.add('w');b.disabled=true});fb.hidden=false;fb.innerHTML=`<b>${ok?'Right.':'Not quite.'}</b> ${q[3]}`;qs.textContent=qa<P.quiz.length?`${qa} of ${P.quiz.length} answered, ${qr} right`:`Done: ${qr} of ${P.quiz.length} right`}},t)));qz.append(card)});
 mw.append(h('section',{cls:'ch',id:'quiz'},h('h2',{},P.quizTitle||'Check yourself'),qs,qz))}
if(P.verify)mw.append(h('section',{cls:'ch'},h('div',{cls:'verify',html:`<b>Before the session</b><ul>${P.verify.map(v=>`<li>${v}</li>`).join('')}</ul>`})));
const pn=(P.prev||P.next)?`<div class="pn">${P.prev?`<a href="${P.prev.f}">← ${P.prev.t}</a>`:'<span></span>'}${P.next?`<a href="${P.next.f}">${P.next.t} →</a>`:''}</div>`:'';
app.append(h('footer',{cls:'band'},h('div',{cls:'wrap',html:pn+P.footer})));
}
