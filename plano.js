'use strict';
const FASES=[
 {n:1,nome:'Começar',de:'2027-01-04',ids:['dev','gastos','treino'],txt:'Devocional, apontar gastos e treinar se der'},
 {n:2,nome:'Rotina',de:'2027-01-25',ids:['s3','s4','s0','pont','msg','skin','cabelo'],txt:'Horários, pontualidade, mensagens, pele, cabelo e os primeiros estudos'},
 {n:3,nome:'Crescer',de:'2027-03-01',ids:['linhas','eu'],txt:'Tempo para mim; mais temas de estudo e negócios'}];
const ESTUDO={2:{1:null,2:'ing',3:'ler',4:'ing',5:'cur',6:'ig',7:'ler'},3:{1:'din',2:'ing',3:'ler',4:'ing',5:'cur',6:'ig',7:'ler'}};
const NOMES={ing:'Inglês',ler:'Leitura',din:'Dinheiro',cur:'Curiosidade',ig:'Instagram e negócios'};
const HAB={ing:'ing',ler:'ler',din:null,cur:'cur',ig:'insta'};
function arrumar(){D.plano=Object.assign({adiar:{},estudo:{}},D.plano);
 D.agenda=D.agenda.filter(e=>!String(e.t).startsWith('Estudo 20 min'));
 const cedo=D.agenda.find(e=>/^Estudo \(vê/.test(e.t)&&e.desde==='2027-01-25'),tarde=D.agenda.find(e=>/^Estudo \(vê/.test(e.t)&&e.desde==='2027-03-01');
 if(cedo&&tarde&&!cedo.dias.includes(5)){cedo.dias=[...cedo.dias,5];tarde.dias=tarde.dias.filter(q=>q!==5)}
 D.agenda.forEach(e=>{if(e.t==='Foco: inglês, leitura ou negócios')e.t='Estudo (nos dias marcados) ou tempo livre'})}
const inicioFase=f=>iso(soma(data(f.de),14*(D.plano.adiar[f.n]||0)));
const faseEm=k=>FASES.filter((f,i)=>i===0||k>=inicioFase(f)).pop().n;
const idsAte=n=>FASES.filter(f=>f.n<=n).flatMap(f=>f.ids);
const estudoEm=k=>{const n=faseEm(k);return k>=inicioFase(FASES[1])?ESTUDO[n===3?3:2][dow(data(k))]:null};
function passos(t){const m=mesPlano(),s=semanaMes();
 if(t==='ing'){const q=m===0?INGLES[s]:null,tema=q?q[0]:m<3?ING23[m-1][s]:BLOCOS[Math.floor(m/3)][1];
  return{tema,passos:(dow(data(hoje()))===2?['Ler cada frase em voz alta 3 vezes']:['Ler as frases em voz alta','Escrever as palavras e uma frase tua']),extra:q?q[1].join('<br>')+`<div class="nota">${q[2]}</div>`:''}}
 if(t==='ler')return{tema:D.lei.atual||'O teu livro',passos:['Ler 10 páginas','Guardar uma ideia que gostaste'],extra:''};
 if(t==='din')return{tema:TEMAS[m],passos:['Ler ou ouvir 10 minutos sobre o tema','Escrever 3 linhas do que percebeste'],extra:''};
 if(t==='cur')return{tema:CUR[m][s],passos:['10 minutos numa fonte fiável','Escrever 3 linhas','Contar a alguém'],extra:''};
 return{tema:m<3?IG[m][s]:['Clientes e vendas','Custos, preços e margens','Marketing digital','Marca','Organização'][(m-3)%5],passos:['Estudar o tema','Guardar uma ideia para os negócios'].concat(m<3?['Não publicar nada até ao fim de março']:[]),extra:''}}
function cartaoEstudo(k){const t=estudoEm(k);
 if(!t){const prox=Array.from({length:60},(_,i)=>iso(soma(data(k),i+1))).find(estudoEm);
  return `<div class="card"><h2>Estudo</h2><div>Hoje é dia livre.</div><div class="nota">A seguir: ${NOMES[estudoEm(prox)]}, ${DIA[dow(data(prox))-1].toLowerCase()}, ${dm(prox)}.</div></div>`}
 const p=passos(t),f=D.plano.estudo[k];
 return `<div class="card"><h2>Hoje estudas · ${NOMES[t]} · 25 min</h2><b>${p.tema}</b>${p.passos.map((q,i)=>`<div>${i+1}. ${esc(q)}</div>`).join('')}${p.extra?sec('frases','Ver as frases','Desta semana',p.extra):''}<button class="${f?'on':'cheio'}" data-p="estudei" data-k="${t}">${f?'Feito ✓':'Feito'}</button></div>`}
const chipH=(h,x)=>`<button class="${x.h[h.id]?'on':''}" data-a="hab" data-id="${h.id}">${esc(h.n)}</button>`;
function vHoje(){const k=hoje(),x=verDia(k),d=data(k),n=faseEm(k),ids=idsAte(n),antes=k<FASES[0].de;
 const meus=ids.map(i=>D.habitos.find(h=>h.id===i)).filter(Boolean),outros=D.habitos.filter(h=>!ids.includes(h.id));
 let prio=x.prio;const s=D.semanas[iso(soma(segunda(d),-7))];
 if(dow(d)===1&&!D.dias[k]&&s&&(s.p1||s.p2||s.p3))prio=[s.p1,s.p2,s.p3].map(t=>({t:t||'',ok:false}));
 if(V.abertos.agenda===undefined)V.abertos.agenda=true;
 const inicio=!D.habitos.length?`<div class="card"><h2>Bem-vinda</h2><div>Carrega o teu ficheiro de dados para começar.</div><button class="cheio" data-a="importar">Carregar os meus dados</button></div>`:'';
 return cab(DIA[dow(d)-1]+' · '+d.getDate()+' de '+MES[d.getMonth()].toLowerCase(),'Hoje')+verso('God’s plan')+abas()+inicio
 +`<button class="cheio" data-a="sub" data-k="plano">O meu plano</button>`
 +(antes?`<div class="card"><h2>O plano começa a 4 de janeiro</h2><div class="nota">Até lá, não há nada para cumprir.</div></div>`:cartaoEstudo(k))
 +`<div class="card"><h2>Hábitos · fase ${n}</h2><div class="chips">${meus.map(h=>chipH(h,x)).join('')}</div></div>`
 +`<div class="card"><h2>3 prioridades</h2>${prio.map((p,i)=>`<div class="linha"><input type="checkbox" data-c="prioOk" data-i="${i}" ${p.ok?'checked':''} aria-label="Feita"><input data-c="prio" data-i="${i}" value="${esc(p.t)}" placeholder="Prioridade ${i+1}"></div>`).join('')}</div>`
 +sec('agenda','O meu dia','Por ordem de horas',listaEv(k,true)+'<h3>Adicionar</h3>'+novoEv(k))
 +sec('hab','Outros hábitos','Só se quiseres',`<div class="chips">${outros.map(h=>chipH(h,x)).join('')}</div><h3>Novo hábito</h3><form data-f="hab" class="linha"><input name="n" placeholder="Nome" required><input name="s" inputmode="numeric" placeholder="x/semana" style="width:110px"><button>+</button></form>`+(V.gerir?D.habitos.map(h=>`<div class="linha sep"><span>${esc(h.n)}</span><button class="x" data-a="delHab" data-id="${h.id}">×</button></div>`).join(''):'')+`<button data-a="gerir">${V.gerir?'Fechar':'Remover hábitos'}</button>`)
 +sec('dev','O que aprendi','O meu devocional',[['li','O que li'],['apr','O que aprendi'],['prat','Como vou praticar'],['ora','A minha oração']].map(([c,q])=>`<label>${q}<textarea rows="3" data-c="dev" data-k="${c}">${esc(x.dev[c])}</textarea></label>`).join(''))
 +sec('noite','À noite','3 linhas sobre o dia',`<textarea rows="4" data-c="noite" placeholder="O que senti e porquê…">${esc(x.noite)}</textarea>`)
 +sec('dados','Os meus dados','Cópia de segurança',`<div class="nota">Ficam só neste aparelho. Guarda uma cópia todos os domingos.</div><button class="cheio" data-a="exportar">Guardar cópia</button><button data-a="importar">Juntar atualização</button><button data-a="importar">Repor uma cópia</button>`)}
function vPlano(){const k=hoje(),atual=faseEm(k);
 const ult=Array.from({length:14},(_,i)=>iso(soma(data(k),-i-1))).filter(q=>q>=FASES[0].de);
 const ids=idsAte(atual).filter(i=>i!=='treino'),taxa=ult.length&&ids.length?Math.round(ult.reduce((s,q)=>s+ids.filter(i=>D.dias[q]&&D.dias[q].h[i]).length,0)/(ult.length*ids.length)*100):null;
 const fases=FASES.map(f=>{const nomes=f.ids.map(i=>(D.habitos.find(h=>h.id===i)||{}).n).filter(Boolean);
  return `<div class="card"><h2>Fase ${f.n} · ${f.nome}${f.n===atual&&k>=FASES[0].de?' · agora':''}</h2><div>Desde ${dm(inicioFase(f))}</div><div class="nota">${f.txt}</div><div class="chips">${nomes.map(q=>`<span class="pote">${esc(q)}</span>`).join('')}</div>${f.n>1&&f.n>atual?`<div class="linha"><button data-p="adiar" data-k="${f.n}">Adiar 2 semanas</button>${D.plano.adiar[f.n]?`<button data-p="anular" data-k="${f.n}">Anular</button>`:''}</div>`:''}</div>`}).join('');
 const tab=[1,2,3,4,5,6,7].map(i=>`<div class="linha sep"><b>${DIA[i-1]}</b><span style="text-align:right">${ESTUDO[2][i]?NOMES[ESTUDO[2][i]]:(ESTUDO[3][i]?'<span class="nota">livre · em março: '+NOMES[ESTUDO[3][i]]+'</span>':'livre')}</span></div>`).join('');
 const dias=Array.from({length:7},(_,i)=>{const q=iso(soma(segunda(data(k<FASES[0].de?FASES[0].de:k)),i));return `<h3>${DIA[i]}</h3>${listaEv(q)}`}).join('');
 return cab('Para teres a noção do todo','O meu plano')+verso()+`<button class="cheio" data-a="sub" data-k="hoje">‹ Voltar ao Hoje</button>`
 +(taxa===null?'':`<div class="card"><h2>Como está a correr</h2><div class="grande">${taxa}%</div><div class="nota">Hábitos da fase nos últimos ${ult.length} dias (sem contar o treino). Perto de 80% está pronto para avançar. Menos do que isso, adia a fase seguinte: não é falhar.</div></div>`)
 +fases
 +sec('pest','O que estudo','Um tema por dia, 25 minutos',tab+'<div class="nota">Começa na fase 2.</div>')
 +sec('pdia','A minha semana','Horários dia a dia',dias)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const a=b.dataset.p,k=b.dataset.k,h=hoje();
 if(a==='resumo'){V.dres=!V.dres;guardar();desenhar();return scrollTo(0,0)}
 if(a==='adiar')D.plano.adiar[k]=(D.plano.adiar[k]||0)+1;
 if(a==='anular')delete D.plano.adiar[k];
 if(a==='abrirbel'||a==='fecharbel'){V.bel=a==='abrirbel';desenhar();return scrollTo(0,0)}
 if(a==='bel'){D.belFeito=D.belFeito||{};const f=D.belFeito[h]=D.belFeito[h]||{};f[k]=!f[k];if(k==='c')habito('cabelo',f.c);else habito('skin',!!(f.m&&f.n))}
 if(a==='paguei'){const c=D.din.cartao,x=D.din.dividas.find(q=>q.n==='Cartão de crédito'),on=!c.pagos[k];on?c.pagos[k]=1:delete c.pagos[k];if(x)x.falta=Math.max(0,Math.round((x.falta+(on?-1:1)*c.meses[k].v)*100)/100)}
 if(a==='estudei'){const on=!D.plano.estudo[h];on?D.plano.estudo[h]=1:delete D.plano.estudo[h];
  if(HAB[k])habito(HAB[k],on); if(k==='ler'){on?D.lei.sessoes[h]=1:delete D.lei.sessoes[h]}
  if(k==='cur'||k==='ig'){const q=k+'-'+mesPlano()+'-'+semanaMes();on?D.apr.feitas[q]=1:delete D.apr.feitas[q]}}
 guardar();desenhar()});
function juntar(u){if(!D.habitos.length)return alert('Carrega primeiro os teus dados.');
 D.upd=D.upd||{};if(D.upd[u.atualizar])return alert('Esta atualização já estava feita.');
 const d=D.din,c=u.cartao;
 if(c){const ja=!!d.cartao;d.cartao={meses:c.meses,pagos:(d.cartao||{}).pagos||{}};
  let x=d.dividas.find(q=>q.n===c.nome);if(!x){x={n:c.nome,falta:0};d.dividas.push(x)}x.falta=Math.max(0,Math.round((c.total-Object.keys(d.cartao.pagos).reduce((s,m)=>s+((c.meses[m]||{}).v||0),0))*100)/100);
  d.fixas=d.fixas.filter(q=>q.id!==c.fixa.id).concat(c.fixa);Object.assign(d.excecoes,c.excecoes);
  const p=d.poupar.find(q=>q.id===c.usar.id);if(p&&!ja&&!d.fechados[c.usar.mes])p.saldo=Math.max(0,Math.round((p.saldo-c.usar.v)*100)/100)}
 for(const t of ['rend','fixas'])(u[t]||[]).forEach(q=>d[t]=d[t].filter(e=>e.id!==q.id).concat(q));
 if(u.substituir)D.agenda=D.agenda.filter(e=>!(/^[au]\d+$/.test(e.id)&&e.dias));
 (u.dias||[]).forEach(q=>D.agenda.filter(e=>e.t===q.t&&e.dias).forEach(e=>e.dias=q.dias));
 (u.agenda||[]).forEach(q=>{if(!D.agenda.some(e=>e.id===q.id))D.agenda.push(q)});
 (u.habitos||[]).forEach(q=>{const h=D.habitos.find(e=>e.id===q.id);if(h)h.n=q.n;else if(q.g)D.habitos.push(q)});
 if(u.beleza)D.beleza=u.beleza;
 (u.livros||[]).forEach(t=>{if(!D.lei.seguinte.includes(t)&&D.lei.atual!==t)D.lei.seguinte.push(t)});
 for(const[id,v]of Object.entries(u.saldos||{})){const p=d.poupar.find(q=>q.id===id);if(p&&!d.fechados[d.inicio])p.saldo=v}
 D.upd[u.atualizar]=1;guardar();V.dmes='';ir();alert('Atualização feita. O que tinhas escrito mantém-se.')}
function cartaoCartao(){const c=D.din.cartao;if(!c)return'';
 return `<div class="card"><h2>Pagar o cartão</h2>${Object.entries(c.meses).map(([m,q])=>`<div class="linha sep"><span style="flex:1"><b>${nomeMes(m)} · ${eur(q.v)}</b><br><span class="nota">${esc(q.txt)}</span></span><button class="${c.pagos[m]?'on':''}" data-p="paguei" data-k="${m}">${c.pagos[m]?'Pago ✓':'Paguei'}</button></div>`).join('')}<div class="nota">Falta pagar: <b>${eur(Math.max(0,c.meses&&Object.entries(c.meses).reduce((s,[m,q])=>s+(c.pagos[m]?0:q.v),0)))}</b>. Enquanto pagas, o cartão fica em casa.</div></div>`}
const vDinheiroBase=vDinheiro;
const barraDin=(v,t)=>`<div style="height:12px;border-radius:6px;background:#e8e6da;overflow:hidden;margin:6px 0"><div style="height:100%;width:${t>0?Math.min(100,Math.max(0,v/t*100)):0}%;background:#51663f"></div></div>`;
const par=(a,b)=>`<div class="linha sep"><span>${a}</span><b style="white-space:nowrap">${b}</b></div>`;
function vResumo(){const d=D.din,h=hoje().slice(0,7),m=h<d.inicio?d.inicio:h,c=contas(m),
  viver=d.viver.reduce((s,p)=>s+c.plano[p.id],0),resta=viver-c.gasto,saldo=d.poupar.reduce((s,p)=>s+p.saldo,0);
 let card='';if(d.cartao){const l=Object.entries(d.cartao.meses),tot=l.reduce((s,[,q])=>s+q.v,0),pago=l.reduce((s,[k,q])=>s+(d.cartao.pagos[k]?q.v:0),0),falta=Math.max(0,tot-pago),prox=l.find(([k])=>!d.cartao.pagos[k]);
  card=`<div class="card"><h2>Cartão</h2><div class="grande">${falta<0.005?'Pago ✓':eur(falta)}</div>${barraDin(pago,tot)}<div class="nota">Pagaste ${eur(pago)} de ${eur(tot)}.${prox?` A seguir: ${eur(prox[1].v)} em ${nomeMes(prox[0]).toLowerCase()}. Acaba em ${nomeMes(l[l.length-1][0]).toLowerCase()}.`:''}</div></div>`}
 const maior=Math.max(1,...d.poupar.map(p=>p.saldo));
 let ac=saldo;const prox6=Array.from({length:6},(_,i)=>{const k=mesMais(m,i),q=contas(k);if(!d.fechados[k])ac+=q.poupado;
  return `<div class="linha sep"><span style="flex:1"><b>${nomeMes(k)}</b><br><span class="nota">Para gastar ${eur(q.disp-q.poupado)} · Poupo ${eur(q.poupado)}</span></span><span style="text-align:right;white-space:nowrap"><b>${eur(ac)}</b><br><span class="nota">guardados</span></span></div>`}).join('');
 const dividas=d.dividas.filter(x=>x.nome!=='Cartão de crédito'&&x.n!=='Cartão de crédito');
 return cab(nomeMes(m),'Resumo')+verso()+`<button class="cheio" data-p="resumo">‹ Voltar ao Dinheiro</button>`
 +`<div class="card"><h2>Ainda posso gastar</h2><div class="grande">${eur(resta)}</div>${barraDin(resta,viver)}<div class="nota">Gastei ${eur(c.gasto)} de ${eur(viver)}.</div></div>`
 +`<div class="card"><h2>O meu mês</h2>${par('Recebo',eur(c.rec))}${par('Despesas fixas','− '+eur(c.fix))}${par('Para poupar','− '+eur(c.poupado))}${par('Para gastar',eur(viver))}</div>`
 +card
 +`<div class="card"><h2>Poupanças</h2><div class="grande">${eur(saldo)}</div>${d.poupar.filter(p=>p.saldo||c.plano[p.id]).map(p=>`<div class="linha"><span>${esc(p.n)}</span><b>${eur(p.saldo)}</b></div>${barraDin(p.saldo,maior)}`).join('')}</div>`
 +(dividas.length?`<div class="card"><h2>Outras dívidas</h2>${dividas.map(x=>par(esc(x.n),x.falta?eur(x.falta):'por preencher')).join('')}</div>`:'')
 +`<div class="card"><h2>Os próximos 6 meses</h2>${prox6}<div class="nota">Estimativa, se cumprires o plano.</div></div>`}
vDinheiro=()=>V.dres?vResumo():vDinheiroBase()
 .replace('<div class="card">',()=>'<button class="cheio" data-p="resumo">Ver o meu resumo</button><div class="card">')
 .replace('<details',()=>cartaoCartao()+'<details');
document.addEventListener('click',e=>{if(e.target.closest('[data-a="aba"]'))V.dres=false},true);
const ORAR=['Obrigada: agradecer três coisas','Perdão: o que gostava de ter feito diferente','Ajuda: pedir por mim e pelo que me preocupa','Pelos outros: quem eu amo'];
const vHojeBase=vHoje;
vHoje=()=>vHojeBase().replace('<details data-sec="noite"',m=>sec('orar','Como orar','4 passos simples',ORAR.map((q,i)=>`<div>${i+1}. ${q}</div>`).join('')+'<div class="nota">Não há forma certa: fala como com alguém em quem confias. O Pai Nosso (Mateus 6:9-13) é um bom guia.</div>')+m);
const COMO=[['Hoje','O que fazer hoje: o estudo, os hábitos, 3 prioridades e o dia por horas. Carrego no que fiz.'],['O meu plano','Para ver o todo: fases, o que estudo e a semana.'],['Aprender e Leitura','Os temas de estudo e os livros.'],['Dinheiro','Aponto os gastos. O resumo mostra em que pé estou.'],['Corpo','Treino, comida, sono, ciclo, saúde, pele e cabelo.'],['Ao domingo','Revejo a semana e guardo uma cópia.']];
const vPlanoBase=vPlano;
vPlano=()=>vPlanoBase().replace('Voltar ao Hoje</button>',m=>m+sec('como','Como funciona','A app explicada em 1 minuto',COMO.map(([a,b])=>`<div class="sep"><b>${a}</b><div>${b}</div></div>`).join('')));
const vDinheiroPlano=vDinheiro;
vDinheiro=()=>{const h=vDinheiroPlano();return V.dres?h:h+sec('quando','Quando atualizar','As contas são automáticas; isto é contigo',[['No próprio dia','Apontar cada gasto'],['Dia 30','Confirmar o que recebi'],['Ao pagar o cartão','Carregar em Paguei'],['Quando transferir para a poupança','Carregar em Já transferi'],['Se um valor mudar','Alterá-lo nesse mês'],['Domingo','Guardar uma cópia']].map(([a,b])=>`<div class="sep"><b>${a}</b><div>${b}</div></div>`).join(''))};
const lista=a=>a.map((q,i)=>`<div class="linha sep"><span>${i+1}. ${esc(q)}</span></div>`).join('');
function vBeleza(){const B=D.beleza,k=hoje(),n=dow(data(k)),f=(D.belFeito||{})[k]||{},lava=B.cabelo.dias.includes(n);
 const bt=(c,t)=>`<button class="${f[c]?'on':'cheio'}" data-p="bel" data-k="${c}">${f[c]?'Feito ✓':t}</button>`;
 const semana=`<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">${[1,2,3,4,5,6,7].map(i=>`<div class="pote" style="padding:8px 2px${i===n?';outline:2px solid #4f6344':''}">${DIA[i-1].slice(0,3)}<b style="font-size:16px">${B.cabelo.dias.includes(i)?'♥':'·'}</b></div>`).join('')}</div>`;
 return cab(DIA[n-1],'Pele e cabelo')+verso()+`<button class="cheio" data-p="fecharbel">‹ Voltar ao Corpo</button>`
 +(k<'2027-01-25'?'<div class="card"><div class="nota">Entra no plano a 25 de janeiro. Podes ir experimentando, um produto de cada vez.</div></div>':'')
 +`<div class="card"><h2>De manhã</h2>${lista(B.manha)}${bt('m','Fiz a da manhã')}</div>`
 +`<div class="card"><h2>À noite</h2>${lista(B.noite)}${B.extra[n]?`<div class="nota"><b>Hoje também:</b> ${esc(B.extra[n])}</div>`:''}${bt('n','Fiz a da noite')}</div>`
 +`<div class="card"><h2>Cabelo esta semana</h2>${semana}<div class="nota">♥ dia de lavar</div></div>`
 +`<div class="card"><h2>${lava?'Hoje lavas o cabelo':'Hoje não é dia de lavar'}</h2>${lava?lista((B.cabelo.antes[n]?[B.cabelo.antes[n]]:[]).concat(B.cabelo.base.map(q=>q.startsWith('Amaciador')&&B.cabelo.troca[n]?B.cabelo.troca[n]:q)))+bt('c','Cabelo tratado'):'<div class="nota">Deixa o cabelo descansar.</div>'}</div>`
 +sec('dicas','Para não esquecer','Cuidados',B.dicas.map(q=>`<div class="sep">${esc(q)}</div>`).join(''))}
const vCorpoBase=vCorpo;
vCorpo=()=>!D.beleza?vCorpoBase():V.bel?vBeleza():vCorpoBase().replace('<div class="card">',m=>'<button class="cheio" data-p="abrirbel">O meu plano de pele e cabelo</button>'+m);
document.addEventListener('click',e=>{if(e.target.closest('[data-a="aba"]'))V.bel=false},true);
arrumar();
desenhar();
