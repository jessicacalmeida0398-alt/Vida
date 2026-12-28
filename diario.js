'use strict';
(()=>{
const mais=(k,n)=>iso(soma(data(k),n));
const dd=k=>data(k).getDate()+' de '+MES[data(k).getMonth()].toLowerCase();
const uxDia=()=>mais(hoje(),V.off||0);
const card=(t,c)=>`<div class="card"><h2>${t}</h2>${c}</div>`;
const tem=o=>o&&Object.values(o).some(v=>Array.isArray(v)?v.length:v);
const mesAtual=()=>hoje()<'2027-01-01'?'2027-01':hoje().slice(0,7);
const APL=[['s','Sim'],['p','Um pouco'],['n','Ainda não']];
const aplicar=k=>`<div class="nota">Apliquei?</div><div class="chips">${APL.map(([v,n])=>`<button class="${verDia(k).apliquei===v?'on':''}" data-u="apl" data-d="${k}" data-k="${v}">${n}</button>`).join('')}</div>`;

/* COMO ME SINTO */
const PAL=['calma','grata','orgulhosa','confiante','ansiosa','sobrecarregada','frustrada','insegura','triste','cansada'];
const FR=[['a','Aconteceu…'],['pe','Pensei…'],['pr','Preciso de…'],['fa','Posso fazer…']];
const limpo=t=>{t=String(t||'').trim();return t&&!/[.!?…]$/.test(t)?t+'.':t};
const lista=p=>p.length<2?p.join(''):p.slice(0,-1).join(', ')+' e '+p[p.length-1];
function texto(s){const p=s.p||[];return [p.length?'Hoje senti-me '+lista(p)+'.':'',s.a?'Aconteceu o seguinte: '+limpo(s.a):'',s.pe?'Pensei: '+limpo(s.pe):'',s.pr?'Preciso de: '+limpo(s.pr):'',s.fa?'Posso: '+limpo(s.fa):''].filter(Boolean).join(' ')}
const dizer=s=>(s.p||[]).length?`Sinto-me ${lista(s.p)}. ${s.pr?'Preciso de: '+limpo(s.pr):'Podes ouvir-me um bocadinho?'}`:'';
function sinto(k){const x=verDia(k),s=x.sinto||{};
 return sec('noite','Como me sinto','Organizar o que sinto, à noite',`<div class="nota">1. Escolhe uma ou mais palavras.</div><div class="chips">${PAL.map(w=>`<button class="${(s.p||[]).includes(w)?'on':''}" data-u="pal" data-k="${w}">${w}</button>`).join('')}</div><div class="nota">2. Completa só o que quiseres.</div>${FR.map(([c,n])=>`<label>${n}<textarea rows="2" data-ui="sinto" data-k="${c}">${esc(s[c])}</textarea></label>`).join('')}<h3>O meu texto</h3><div class="como" id="meutexto">${esc(texto(s))||'Aparece aqui.'}</div><h3>Para dizer a alguém</h3><div class="como" id="dizer">${esc(dizer(s))||'Escolhe primeiro uma palavra.'}</div><label>Mais alguma coisa sobre o dia<textarea rows="3" data-ui="noite">${esc(x.noite)}</textarea></label>`)}

/* HOJE: oração da noite, sentimentos e lembretes de resumo */
const ORN=['Obrigada por…','Perdoa-me por…','Ajuda-me em…','Cuida de…'];
const hojeAntes=vHoje;
vHoje=()=>{if(V.licao)return hojeAntes();const k=uxDia(),t=document.createElement('template');t.innerHTML=hojeAntes();const r=t.content;
 r.querySelectorAll('.it b').forEach(b=>{if(/^Sem ecrãs, skincare/.test(b.textContent))b.textContent='Sem ecrãs, pele e leitura';if(b.textContent==='Sem ecrãs e orar')b.textContent='Sem ecrãs'});
 const deitar=[...r.querySelectorAll('.it')].find(e=>/^Deitar/.test(e.querySelector('b').textContent));
 if(deitar){const ok=!!(verDia(k).ag||{}).orar;deitar.insertAdjacentHTML('beforebegin',`<div class="it${ok?' feito':''}"><button class="bola${ok?' on':''}" data-u="tick" data-id="orar" data-h="" data-b="" aria-label="Orar à noite">${ok?'✓':''}</button><div><small>depois de largar o telemóvel</small><b>Orar à noite</b><details data-sec="orn" ${V.abertos.orn?'open':''}><summary>Ver os 4 passos</summary><div>${ORN.map((q,i)=>`<div>${i+1}. ${q}</div>`).join('')}</div></details></div></div>`)}
 const n=r.querySelector('details[data-sec="noite"]');if(n)n.outerHTML=sinto(k);
 const fimMes=mais(k,1).slice(0,7)!==k.slice(0,7),dom=dow(data(k))===7;
 if(k>=FASES[0].de&&(dom||fimMes)){const a=r.querySelector('.card .barra');if(a)a.closest('.card').insertAdjacentHTML('beforebegin',(dom?'<button class="cheio" data-u="iresumo" data-k="s">Fazer o resumo da semana</button>':'')+(fimMes?'<button class="cheio" data-u="iareas">Fazer o balanço do mês</button>':''))}
 const d=document.createElement('div');d.appendChild(r);return d.innerHTML};

/* LEITURA: diário e resumo */
const abasL=()=>`<div class="abas" style="grid-template-columns:repeat(5,1fr)">${[['livro','Livro'],['dev','Devoc.'],['dia','Diário'],['res','Resumo'],['lista','Lista']].map(([k,n])=>`<button style="padding:0 2px" class="${(V.tab.lei||'livro')===k?'on':''}" data-u="tab" data-p2="lei" data-k="${k}">${n}</button>`).join('')}</div>`;
const CAMPOS=[['li','O que li na Bíblia e no devocional'],['apr','O que aprendi'],['prat','Como vou praticar'],['ora','A minha oração']];
const ideia=k=>`<label>A ideia do livro que guardei<textarea rows="2" data-ui="ideia" data-d="${k}">${esc(verDia(k).ideia)}</textarea></label>`;
function diario(){const m=V.dm||mesAtual(),sel=V.dsel&&V.dsel.startsWith(m)?V.dsel:(hoje().startsWith(m)?hoje():periodo('mes',m+'-01').find(k=>k>=FASES[0].de)||m+'-01');
 let c=['S','T','Q','Q','S','S','D'].map(x=>`<b class="nota">${x}</b>`).join('')+'<span></span>'.repeat(dow(data(m+'-01'))-1);
 for(const k of periodo('mes',m+'-01')){const x=D.dias[k],ha=x&&(tem(x.dev)||x.ideia||D.lei.sessoes[k]);c+=`<button data-u="dsel" data-k="${k}" class="${k===sel?'on':''} ${ha?'ha':''}">${data(k).getDate()}</button>`}
 const x=verDia(sel);
 return `<div class="card"><div class="linha"><button data-u="dmes" data-k="-1" aria-label="Mês anterior">‹</button><b>${nomeMes(m)}</b><button data-u="dmes" data-k="1" aria-label="Mês seguinte">›</button></div><div class="cal">${c}</div><div class="nota">O ponto marca os dias com registos.</div></div>`
 +card(dd(sel),CAMPOS.map(([q,n])=>`<label>${n}<textarea rows="2" data-ui="ddev" data-d="${sel}" data-k="${q}">${esc(x.dev[q])}</textarea></label>`).join('')+(D.lei.sessoes[sel]?'<div><b>Li o meu livro ✓</b></div>':'')+ideia(sel)+aplicar(sel))}
function resumo(){const tipo=V.rt||'s',n=V.rn||0,base=hoje()<FASES[0].de?FASES[0].de:hoje();
 let dias,titulo,chave;
 if(tipo==='s'){const a=mais(iso(segunda(data(base))),7*n);dias=periodo('sem',a);titulo=`${data(a).getDate()} a ${dd(dias[6])}`;chave='s:'+a}
 else{const m=mesMais(base.slice(0,7),n);dias=periodo('mes',m+'-01');titulo=nomeMes(m);chave='m:'+m}
 const x=dias.map(k=>[k,verDia(k)]),nd=x.filter(([,q])=>q.h.dev).length,nl=dias.filter(k=>D.lei.sessoes[k]).length,reg=x.filter(([,q])=>q.dev.apr||q.dev.prat||q.ideia);
 const sim=x.filter(([,q])=>q.apliquei==='s').length,pouco=x.filter(([,q])=>q.apliquei==='p').length,r=(D.rev||{})[chave]||{};
 return `<div class="chips">${[['s','Semana'],['m','Mês']].map(([k,t])=>`<button class="${tipo===k?'on':''}" data-u="rtipo" data-k="${k}">${t}</button>`).join('')}</div>`
 +`<div class="card"><div class="linha"><button data-u="rmes" data-k="-1" aria-label="Anterior">‹</button><b>${titulo}</b><button data-u="rmes" data-k="1" aria-label="Seguinte">›</button></div><div class="linha sep"><span>Devocional</span><b>${nd} de ${dias.length} dias</b></div><div class="linha sep"><span>Leitura</span><b>${nl} ${nl===1?'vez':'vezes'}</b></div><div class="linha sep"><span>Apliquei</span><b>${sim} sim · ${pouco} um pouco</b></div></div>`
 +card('O que aprendi',reg.length?reg.map(([k,q])=>`<div class="sep"><b>${DIA[dow(data(k))-1]}, ${dd(k)}</b>${q.dev.apr?`<div>Aprendi: ${esc(q.dev.apr)}</div>`:''}${q.dev.prat?`<div>Vou praticar: ${esc(q.dev.prat)}</div>`:''}${q.ideia?`<div>Do livro: ${esc(q.ideia)}</div>`:''}${aplicar(k)}</div>`).join(''):'<div class="nota">O que escreveres nestes dias aparece aqui.</div>')
 +card('A minha revisão',[['a','O que aprendi e mais me marcou?'],['b','O que apliquei na minha vida?'],['c','O que quero continuar a praticar?']].map(([c,t])=>`<label>${t}<textarea rows="3" data-ui="lrev" data-d="${chave}" data-k="${c}">${esc(r[c])}</textarea></label>`).join(''))}
const leiAntes=vLeitura;
vLeitura=()=>{const t=V.tab.lei||'livro';
 if(t==='dia'||t==='res')return cab('Devagar e sempre','Leitura')+verso()+abasL()+(t==='dia'?diario():resumo());
 const h=document.createElement('template');h.innerHTML=leiAntes();const a=h.content.querySelector('.abas');if(a)a.outerHTML=abasL();
 const d=document.createElement('div');d.appendChild(h.content);return d.innerHTML.replace('<summary>O meu devocional<',`<summary>Hoje · ${DIA[dow(data(hoje()))-1].toLowerCase()}, ${dd(hoje())}<`)+(t==='livro'?card('Hoje',ideia(hoje())):'')};

/* PROGRESSO POR ÁREAS */
const vezes=(dias,re)=>dias.reduce((s,k)=>s+eventos(k).filter(e=>re.test(e.t)&&(verDia(k).ag||{})[e.id]).length,0);
const h=(dias,id)=>dias.filter(k=>verDia(k).h[id]).length;
const AREAS=[
['fe','Fé','Senti-me mais perto de Deus?',d=>[['Devocional',h(d,'dev')+' dias'],['Oração à noite',d.filter(k=>(verDia(k).ag||{}).orar).length+' dias']]],
['corpo','Corpo','Senti-me com energia?',d=>[['Treinos',h(d,'treino')],['Água',h(d,'s0')+' dias'],['Deitei a horas',h(d,'s4')+' dias']]],
['nam','Namorado','Estive presente?',d=>[['Momentos juntos marcados',vezes(d,/^Sexta|^Passeio/)]]],
['fam','Família','Dei atenção e tive paciência?',()=>[]],
['ami','Amiga','Cuidei da amizade?',d=>[['Vezes que estivemos juntas',vezes(d,/^Amiga/)]]],
['casa','Casa','Sinto a casa em ordem?',d=>[['Quarto e limpeza',vezes(d,/^Arrumar|^Limpeza/)]]],
['mente','Mente','Geri melhor a ansiedade?',d=>[['Psicóloga',vezes(d,/^Psic/)],['3 linhas',h(d,'linhas')+' dias'],['Dias em que escrevi como me senti',d.filter(k=>tem(verDia(k).sinto)).length]]],
['din','Dinheiro','Controlei-me nos gastos?',(d,m)=>[['Dias a apontar gastos',h(d,'gastos')],['Cartão deste mês',D.din.cartao&&D.din.cartao.meses[m]?(D.din.cartao.pagos[m]?'pago':'por pagar'):'sem pagamento']]],
['est','Estudo','Usei o que aprendi?',d=>[['Estudos feitos',d.filter(k=>(D.plano.estudo||{})[k]).length],['Vezes que li',d.filter(k=>D.lei.sessoes[k]).length]]],
['org','Organização','Procrastinei menos?',d=>[['Cheguei a horas',h(d,'pont')+' dias'],['Respondi às mensagens',h(d,'msg')+' dias']]]];
const pontos=n=>'●'.repeat(n)+'○'.repeat(5-n);
function areas(){const m=V.am||mesAtual(),ant=mesMais(m,-1),dias=periodo('mes',m+'-01').filter(k=>k<=hoje()),B=(D.balanco||{})[m]||{},A=(D.balanco||{})[ant]||{};
 const conta=mm=>{const o={};periodo('mes',mm+'-01').forEach(k=>((verDia(k).sinto||{}).p||[]).forEach(w=>o[w]=(o[w]||0)+1));return o};
 const s=conta(m),sa=conta(ant),ws=Object.keys(s).sort((a,b)=>s[b]-s[a]);
 return cab(nomeMes(m),'Progresso')+verso()+`<button class="cheio" data-u="fareas">‹ Voltar ao Mês</button><div class="linha"><button data-u="ames" data-k="-1">‹ Mês anterior</button><button data-u="ames" data-k="1">Mês seguinte ›</button></div>`
 +AREAS.map(([id,nome,perg,f])=>{const n=(B.nota||{})[id]||0,p=(A.nota||{})[id]||0;
  return card(nome,f(dias,m).map(([a,b])=>`<div class="linha sep"><span>${a}</span><b>${b}</b></div>`).join('')+`<div>${perg}</div><div class="chips">${[1,2,3,4,5].map(i=>`<button class="${n===i?'on':''}" data-u="nota" data-m="${m}" data-id="${id}" data-k="${i}" style="min-width:48px">${i}</button>`).join('')}</div>${p?`<div class="nota">Mês anterior: ${pontos(p)}${n?` · agora ${pontos(n)} · <b>${n>p?'subiu':n<p?'desceu':'igual'}</b>`:''}</div>`:''}<input data-ui="blinha" data-d="${m}" data-k="${id}" value="${esc((B.linha||{})[id])}" placeholder="Uma linha, se quiseres">`)}).join('')
 +card('O que senti este mês',ws.length?ws.map(w=>`<div class="linha sep"><span>${w}</span><b>${s[w]} ${s[w]===1?'vez':'vezes'}${sa[w]?` (antes ${sa[w]})`:''}</b></div>`).join('')+'<div class="nota">Podes mostrar isto à psicóloga.</div>':'<div class="nota">Aparece quando usares “Como me sinto”.</div>')
 +card('No próximo mês, foco em…',`<div class="nota">Escolhe só uma ou duas áreas.</div><div class="chips">${AREAS.map(([id,nome])=>`<button class="${(B.foco||[]).includes(id)?'on':''}" data-u="foco2" data-m="${m}" data-k="${id}">${nome}</button>`).join('')}</div>`)}
const mesAntes=vMes;
vMes=()=>{if(V.areas)return areas();const s=mesAntes(),i=s.indexOf('<div class="card">');return s.slice(0,i)+'<button class="cheio" data-u="iareas">O meu progresso por áreas</button>'+s.slice(i)};

const bal=m=>{D.balanco=D.balanco||{};return D.balanco[m]=D.balanco[m]||{nota:{},linha:{},foco:[]}};
document.addEventListener('click',e=>{if(e.target.closest('[data-a="aba"],[data-a="sub"]')){if(V.areas){V.areas=false;desenhar()}return}
 const b=e.target.closest('[data-u]');if(!b)return;const a=b.dataset.u,{k,d,m,id}=b.dataset;
 if(a==='pal'){const x=dia(uxDia()),s=x.sinto=x.sinto||{};s.p=(s.p||[]).includes(k)?s.p.filter(w=>w!==k):[...(s.p||[]),k]}
 else if(a==='apl'){const x=dia(d);x.apliquei=x.apliquei===k?'':k}
 else if(a==='dmes'){V.dm=mesMais(V.dm||mesAtual(),+k)} else if(a==='dsel')V.dsel=k;
 else if(a==='rtipo'){V.rt=k;V.rn=0} else if(a==='rmes')V.rn=(V.rn||0)+ +k;
 else if(a==='iresumo'){V.aba='leitura';V.tab.lei='res';V.rt=k;V.rn=0;V.abertos={};guardar();return ir()}
 else if(a==='iareas'){V.aba='planner';V.sub='mes';V.areas=true;V.am=uxDia().slice(0,7)<'2027-01'?'2027-01':uxDia().slice(0,7);guardar();return ir()}
 else if(a==='fareas'){V.areas=false;guardar();return ir()}
 else if(a==='ames'){V.am=mesMais(V.am||mesAtual(),+k)}
 else if(a==='nota'){const q=bal(m);q.nota[id]=q.nota[id]===+k?0:+k}
 else if(a==='foco2'){const q=bal(m);q.foco=q.foco.includes(k)?q.foco.filter(w=>w!==k):[...q.foco,k].slice(-2)}
 else return;
 guardar();desenhar()});
document.addEventListener('input',e=>{const el=e.target,c=el.dataset.ui,{k,d}=el.dataset;
 if(c==='sinto'){const x=dia(uxDia()),s=x.sinto=x.sinto||{};s[k]=el.value;const t=$('#meutexto'),z=$('#dizer');if(t)t.textContent=texto(s)||'Aparece aqui.';if(z)z.textContent=dizer(s)||'Escolhe primeiro uma palavra.'}
 else if(c==='ddev')dia(d).dev[k]=el.value;else if(c==='ideia')dia(d).ideia=el.value;
 else if(c==='lrev'){D.rev=D.rev||{};(D.rev[d]=D.rev[d]||{})[k]=el.value}
 else if(c==='blinha')bal(d).linha[k]=el.value;else return;
 guardar()});
/* DÍVIDAS E AMORTIZAÇÕES */
const somaAm=x=>(x.am||[]).reduce((s,q)=>s+q.v,0);
function divida(x){const d=D.din,am=somaAm(x),pct=x.falta+am>0?am/(x.falta+am)*100:0;
 const de=d.viver.map(p=>`<option value="v:${p.id}">Este mês: ${esc(p.n)}</option>`).join('')+d.poupar.filter(p=>p.saldo>0).map(p=>`<option value="p:${p.id}">Poupança: ${esc(p.n)}</option>`).join('');
 return `<div class="card"><h2>${esc(x.n)}</h2><label>Quanto falta pagar<input data-c="divida" data-i="${d.dividas.indexOf(x)}" inputmode="decimal" value="${x.falta?x.falta.toFixed(2).replace('.',','):''}" placeholder="Escreve o valor"></label>${am?`<div class="barra"><i style="width:${pct}%"></i></div><div class="nota">Já amortizaste ${eur(am)}.</div>`:''}<h3>Amortizar</h3><form data-am="${d.dividas.indexOf(x)}" style="display:flex;flex-direction:column;gap:8px"><input name="v" inputmode="decimal" placeholder="Valor" aria-label="Valor a amortizar" required><select name="de" aria-label="De onde vem o dinheiro"><option value="">Dinheiro extra</option>${de}</select><button class="cheio">Amortizar</button></form>${(x.am||[]).slice().reverse().map(q=>`<div class="linha sep"><span style="flex:1">${dd(q.d)} · <b>${eur(q.v)}</b></span><button data-u="delam" data-i="${d.dividas.indexOf(x)}" data-id="${q.id}">Anular</button></div>`).join('')}</div>`}
const dinAntes=vDinheiro;
vDinheiro=()=>{const s=dinAntes();if((V.tab.din||'mes')!=='car')return s;const t=document.createElement('template');t.innerHTML=s;
 const topo=[...t.content.children].filter(e=>e.tagName==='HEADER'||e.classList.contains('verso')||e.classList.contains('abas')).map(e=>e.outerHTML).join('');
 const c=D.din.cartao,cx=D.din.dividas.find(q=>q.n==='Cartão de crédito');let plano=c?cartaoCartao():'';
 if(c&&cx)plano=plano.replace(/Falta pagar: <b>[^<]*<\/b>/,`Falta pagar: <b>${eur(cx.falta)}</b>`);
 return topo+plano+D.din.dividas.map(divida).join('')+sec('nd','Nova dívida','Acrescentar outra',novo('divida','Nome da dívida'),false)};
const arred=v=>Math.round(v*100)/100;
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.am===undefined)return;e.preventDefault();
 const x=D.din.dividas[+f.dataset.am],q=Object.fromEntries(new FormData(f));let v=arred(num(q.v));if(!(v>0))return;
 if(!x.falta)return alert('Escreve primeiro quanto falta pagar.');v=Math.min(v,x.falta);
 const[tipo,pid]=String(q.de||'').split(':'),a={id:uid(),d:hoje(),v,de:q.de};
 if(tipo==='p'){const p=D.din.poupar.find(z=>z.id===pid);if(v>p.saldo)return alert('Essa poupança só tem '+eur(p.saldo)+'.');p.saldo=arred(p.saldo-v)}
 if(tipo==='v'){const m=hoje()<'2027-01-01'?'2027-01':hoje().slice(0,7);D.din.gastos.push({id:a.id,d:hoje(),m,v,c:pid,nota:'Amortização · '+x.n})}
 x.falta=arred(x.falta-v);(x.am=x.am||[]).push(a);guardar();desenhar()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-u="delam"]');if(!b)return;const x=D.din.dividas[+b.dataset.i],a=(x.am||[]).find(q=>q.id===b.dataset.id);if(!a)return;
 const[tipo,pid]=String(a.de||'').split(':');if(tipo==='p'){const p=D.din.poupar.find(z=>z.id===pid);if(p)p.saldo=arred(p.saldo+a.v)}
 if(tipo==='v')D.din.gastos=D.din.gastos.filter(g=>g.id!==a.id);
 x.falta=arred(x.falta+a.v);x.am=x.am.filter(q=>q!==a);guardar();desenhar()});
desenhar();
})();
/* PROTEÇÃO: arruma dados antigos e mostra o erro em vez de não fazer nada */
(()=>{
const antes=desenhar;
desenhar=()=>{try{sarar();antes()}catch(e){console.error(e);
 $('#app').innerHTML=`<div class="card"><h2>Algo correu mal</h2><div>Tira uma captura deste ecrã e manda ao Claude. Os teus dados estão guardados.</div><div class="nota">${esc(V.aba+': '+e.message)}</div></div>`}};
desenhar();})();
