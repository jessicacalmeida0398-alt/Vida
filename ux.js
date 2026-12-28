'use strict';
(()=>{
const dd=k=>data(k).getDate()+' de '+MES[data(k).getMonth()].toLowerCase();
const mais=(k,n)=>iso(soma(data(k),n));
const fim=k=>k<FASES[0].de?FASES[0].de:k;
const uxDia=()=>mais(hoje(),V.off||0);
const abre=(id,t,s,c,o=true)=>`<details data-sec="${id}" ${(V.abertos[id]??o)?'open':''}><summary>${t}<small>${s}</small></summary><div>${c}</div></details>`;
const card=(t,c)=>`<div class="card"><h2>${t}</h2>${c}</div>`;
const tabs=(pag,lista)=>`<div class="abas" style="grid-template-columns:repeat(${lista.length},1fr)">${lista.map(([k,n])=>`<button class="${(V.tab[pag]||lista[0][0])===k?'on':''}" data-u="tab" data-p2="${pag}" data-k="${k}">${n}</button>`).join('')}</div>`;
V.tab={};
const blocos=html=>{const t=document.createElement('template');t.innerHTML=html;const o={};for(const e of t.content.children){const k=e.tagName==='HEADER'?'cab':e.dataset.sec||(e.classList.contains('verso')?'verso':(e.querySelector('h2')||{}).textContent||e.className||e.tagName);if(e.tagName==='DETAILS'&&(V.abertos[k]??true)&&!['ging','hist','quando','div'].includes(k))e.setAttribute('open','');o[k]=(o[k]||'')+e.outerHTML}return o};

/* HOJE */
const HABITO=[[/^Acordar/,'s3'],[/^Devocional/,'dev'],[/^Treino/,'treino'],[/^Deitar/,'s4'],[/^Sair/,'pont'],[/mensagens/,'msg'],[/^Sem ecrãs/,'s5']];
const SO_INFO=/^(Trabalho|Jantar|Almoço|No caminho|Tempo para mim|Domingo de lazer|Arranjar|Feriado)/;
const habDe=t=>(HABITO.find(([r])=>r.test(t))||[])[1];
const periodoDia=(h,t)=>!h?(/Deitar/.test(t)?'Noite':'Neste dia'):h<'12:00'?'Manhã':h<'19:00'?'Tarde':'Noite';
function itens(k){const x=verDia(k),ag=x.ag||{},fase=faseEm(k),ids=idsAte(fase),temHab=i=>ids.includes(i)&&D.habitos.some(h=>h.id===i),L=[],usados=new Set();
 const t=estudoEm(k);
 for(const e of eventos(k)){const h=habDe(e.t);
  if(/^Estudo/.test(e.t))continue;
  if(h)usados.add(h);
  const info=SO_INFO.test(e.t);
  L.push({id:e.id,hora:e.hora,t:e.t,info,h,ok:h&&h!=='msg'?!!x.h[h]:!!ag[e.id]})}
 if(t){const p=passos(t);L.push({id:'estudo',hora:'07:15',t:NOMES[t]+': '+p.tema,estudo:t,p,ok:!!(D.plano.estudo||{})[k]})}
 if(k>=FASES[0].de){const bf=(D.belFeito||{})[k]||{};
  const extra=(id,hora,tx,o)=>L.push(Object.assign({id,hora,t:tx,ok:!!x.h[id]},o));
  if(temHab('s0')&&!usados.has('s0'))extra('s0','13:00','Beber 8 copos de água');
  if(temHab('skin')&&D.beleza){extra('pm','06:35','Pele: rotina da manhã',{bel:'m',ok:!!bf.m});extra('pn','21:35','Pele: rotina da noite',{bel:'n',ok:!!bf.n})}
  if(temHab('cabelo')&&D.beleza&&D.beleza.cabelo.dias.includes(dow(data(k))))extra('cab','19:50','Cabelo: dia de lavar',{bel:'c',ok:!!bf.c});
  if(temHab('gastos'))extra('gastos','21:00','Apontar os gastos do dia');
  if(temHab('linhas'))extra('linhas','21:45','3 linhas sobre o dia')}
 return L.sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99'))}
const essencial=i=>i.h==='dev'||i.h==='s4'||i.h==='treino'||!!i.estudo;
function linha(i,k){const passosH=i.estudo?abre('ver','Ver como fazer',i.p.passos.length===1?'1 passo':`${i.p.passos.length} passos`,i.p.passos.map((q,n)=>`<div>${n+1}. ${esc(q)}</div>`).join('')+(i.p.extra||''),false):'';
 const bola=i.info?'<span class="bola info"></span>':`<button class="bola${i.ok?' on':''}" data-u="tick" data-id="${i.id}" data-h="${i.h||''}" data-b="${i.bel||''}" aria-label="${i.ok?'Feito':'Marcar'}: ${esc(i.t)}">${i.ok?'✓':''}</button>`;
 return `<div class="it${i.ok?' feito':''}">${bola}<div><small>${i.hora&&!['pm','pn','cab','gastos','linhas','s0'].includes(i.id)?esc(i.hora):''}${!i.info&&essencial(i)?' ★ essencial':''}</small><b>${esc(i.t)}</b>${i.bel?'<button class="liga" data-u="passos" data-k="'+(i.bel==='c'?'cabelo':i.bel==='m'?'manha':'noite')+'">ver passos ›</button>':''}${passosH}</div></div>`}
function uxLista(k){return eventos(k).map(e=>{const ed=document.documentElement.classList.contains('editar');
  return `<div class="linha sep">${ed?`<input type="time" data-ui="evh" data-id="${e.id}" value="${esc(e.hora||'')}" style="width:112px" aria-label="Hora"><input data-ui="evt" data-id="${e.id}" value="${esc(e.t)}" aria-label="Nome">`:`<span style="flex:1"><b>${esc(e.hora||'')}</b> ${esc(e.t)}</span>`}<button class="x" data-a="delEv" data-id="${e.id}" data-d="${k}" aria-label="Apagar">×</button></div>`}).join('')||'<div class="nota">Nada marcado.</div>'}
vHoje=()=>{const k=uxDia(),d=data(k),x=verDia(k),L=itens(k),conta=L.filter(i=>!i.info),f=conta.filter(i=>i.ok).length,es=conta.filter(essencial),fe=es.filter(i=>i.ok).length;
 const inicio=!D.habitos.length?card('Bem-vinda','<div>Carrega o teu ficheiro de dados para começar.</div><button class="cheio" data-a="importar">Carregar os meus dados</button>'):'';
 const prio=x.prio;
 return cab(DIA[dow(d)-1]+' · '+dd(k),V.off?(V.off===-1?'Ontem':'Antes'):'Hoje')+verso('God’s plan')+abas()+inicio
 +`<div class="linha"><button data-u="off" data-k="-1">‹ Dia anterior</button>${V.off?'<button class="cheio" data-u="off" data-k="0">Voltar a hoje</button>':'<button class="cheio" data-a="sub" data-k="plano">O meu plano</button>'}</div>`
 +(k<FASES[0].de?card('O plano começa a 4 de janeiro','<div class="nota">Até lá, não há nada para cumprir.</div>'):'')
 +(es.length?card(`Essenciais: ${fe} de ${es.length}`,`<div class="barra"><i style="width:${fe/es.length*100}%"></i></div><div class="nota">${fe===es.length?'O dia já conta. Muito bem!':'Se fizeres os ★, o dia já conta.'} No total: ${f} de ${conta.length}.</div>`):'')
 +['Neste dia','Manhã','Tarde','Noite'].map(g=>{const q=L.filter(i=>periodoDia(i.hora,i.t)===g);return q.length?card(g,q.map(i=>linha(i,k)).join('')):''}).join('')
 +card('3 prioridades',prio.map((p,i)=>`<div class="linha"><input type="checkbox" data-ui="prok" data-i="${i}" ${p.ok?'checked':''} aria-label="Feita"><input data-ui="pro" data-i="${i}" value="${esc(p.t)}" placeholder="Prioridade ${i+1}"></div>`).join(''))
 +sec('novo','Marcar algo novo','Compromisso ou tarefa',novoEv(k)+'<h3>Marcado neste dia</h3>'+uxLista(k))
 +sec('dev','O que aprendi','O meu devocional',[['li','O que li'],['apr','O que aprendi'],['prat','Como vou praticar'],['ora','A minha oração']].map(([c,n])=>`<label>${n}<textarea rows="3" data-ui="dev" data-k="${c}">${esc(x.dev[c])}</textarea></label>`).join('')+'<h3>Como orar</h3>'+ORAR.map((q,i)=>`<div>${i+1}. ${q}</div>`).join(''))
 +sec('noite','À noite','3 linhas sobre o dia',`<textarea rows="4" data-ui="noite" placeholder="O que senti e porquê…">${esc(x.noite)}</textarea>`)
 +sec('hab','Os meus hábitos','Criar, mudar o nome ou remover',D.habitos.map(h=>document.documentElement.classList.contains('editar')?`<div class="linha sep"><input data-ui="hab" data-id="${h.id}" value="${esc(h.n)}" aria-label="Nome"><button class="x" data-a="delHab" data-id="${h.id}" aria-label="Apagar">×</button></div>`:`<div class="sep">${esc(h.n)}</div>`).join('')+`<form data-f="hab" class="linha"><input name="n" placeholder="Novo hábito" required><input name="s" inputmode="numeric" placeholder="x/semana" style="width:110px"><button>+</button></form>`)
 +sec('dados','Os meus dados','Cópia de segurança',`<div class="nota">Ficam só neste aparelho. Guarda uma cópia todos os domingos.</div><button class="cheio" data-a="exportar">Guardar cópia</button><button data-a="importar">Juntar atualização ou repor uma cópia</button>`)};

/* SEMANA */
vSemana=()=>{const a=iso(segunda(data(fim(mais(hoje(),7*(V.sem||0)))))),b=mais(a,6),s=D.semanas[a]||{};
 return cab(data(a).getDate()+(data(a).getMonth()===data(b).getMonth()?'':' de '+MES[data(a).getMonth()].toLowerCase())+' a '+dd(b),'Semana')+verso()+abas()
 +`<div class="linha"><button data-u="sem" data-k="-1">‹ Anterior</button><button data-u="sem" data-k="0">Esta semana</button><button data-u="sem" data-k="1">Seguinte ›</button></div>`
 +Array.from({length:7},(_,i)=>{const k=mais(a,i);return abre('d'+i,DIA[i]+' '+data(k).getDate(),eventos(k).length+' marcações',uxLista(k),k===hoje())}).join('')
 +sec('rev','Revisão de domingo','3 perguntas e 3 prioridades',[['a','O que consegui?'],['b','O que falhou, e porquê?'],['c','O que mudo na próxima semana?']].map(([c,n])=>`<label>${n}<textarea rows="3" data-ui="rev" data-s="${a}" data-k="${c}">${esc(s[c])}</textarea></label>`).join('')+'<h3>Prioridades da próxima semana</h3>'+[1,2,3].map(i=>`<input data-ui="rev" data-s="${a}" data-k="p${i}" value="${esc(s['p'+i])}" placeholder="Prioridade ${i}">`).join(''))
 +progresso('sem',a,'Hábitos desta semana')};

/* RESUMO DO MÊS */
const vMesAntes=vMes;
vMes=()=>{const m=V.mes,dias=periodo('mes',m+'-01').filter(k=>k<=hoje()&&k>=FASES[0].de),ids=idsAte(faseEm(m+'-28'));
 const q=ids.map(i=>D.habitos.find(h=>h.id===i)).filter(Boolean).map(h=>({n:h.n,f:feitos(h,dias),p:dias.length?feitos(h,dias)/Math.max(1,Math.min(dias.length,(h.mes||31)*dias.length/31)):0}));
 const li=l=>l.map(i=>`<div class="linha sep"><span>${esc(i.n)}</span><b>${i.f} dias</b></div>`).join('')||'<div class="nota">Ainda nada aqui.</div>';
 const r=card('Resumo do mês',dias.length?`<h3>Correu bem</h3>${li(q.filter(i=>i.p>=.7))}<h3>A melhorar</h3>${li(q.filter(i=>i.p<.7))}`:'<div class="nota">Aparece quando o mês começar.</div>')
  .replace(/<\/div>$/,`<label>O que vou mudar no próximo mês<textarea rows="3" data-ui="mudar">${esc((D.meses[m]||{}).mudar)}</textarea></label><button data-a="sub" data-k="ano">Ver os meus objetivos</button></div>`);
 let h=vMesAntes();const d=data(V.sel);
 h=h.replace(/<div class="card"><h2>\d+ de [^<]*<\/h2>[\s\S]*?<h3>Novo compromisso<\/h3>/,()=>`<div class="card"><h2>${d.getDate()} de ${MES[d.getMonth()]}</h2>${uxLista(V.sel)}<h3>Novo compromisso</h3>`);
 const i=h.indexOf('<details');return h.slice(0,i)+r+h.slice(i)};

/* O MEU PLANO */
vPlano=()=>{const k=fim(hoje()),n=faseEm(k),nomes=ids=>ids.map(i=>(D.habitos.find(h=>h.id===i)||{}).n).filter(Boolean).map(q=>`<div class="sep">${esc(q)}</div>`).join('');
 const futuro=FASES.filter(f=>f.n>n).map((f,j)=>card(`${j?'Depois':'A seguir'}, a partir de ${dd(inicioFase(f))}`,'<div class="nota">Juntas ao que já fazes:</div>'+nomes(f.ids)+`<div class="linha"><button data-p="adiar" data-k="${f.n}">Ainda não: adiar 2 semanas</button>${D.plano.adiar[f.n]?`<button data-p="anular" data-k="${f.n}">Anular</button>`:''}</div>`)).join('');
 const sem=n===1?'<div class="nota">O estudo começa a 25 de janeiro.</div>':[1,2,3,4,5,6,7].map(i=>`<div class="linha sep"><b>${DIA[i-1]}</b><span>${ESTUDO[n][i]?NOMES[ESTUDO[n][i]]:'livre'}</span></div>`).join('');
 return cab('O que faço, e quando','O meu plano')+verso()+`<button class="cheio" data-a="sub" data-k="hoje">‹ Voltar ao Hoje</button>`
 +card(hoje()<FASES[0].de?'Para começar, a 4 de janeiro':'Agora',nomes(idsAte(n)))+futuro
 +sec('pest','O que estudo','Um tema por dia',sem)
 +sec('como','Como funciona','A app explicada em 1 minuto',COMO.map(([a,b])=>`<div class="sep"><b>${a}</b><div>${b}</div></div>`).join(''))};

/* APRENDER */
const INSTA=[
['Observar quem já faz bem','É perceber porque certas contas prendem a atenção.',['Escolhe 3 criadoras de que gostas','Vê 3 vídeos de cada uma','Anota como começam e porque viste até ao fim'],'“Começa com uma pergunta, mostra o resultado e só depois explica.”'],
['Os primeiros 3 segundos, luz e som','O início de um vídeo decide se a pessoa fica.',['Escreve 3 frases de abertura','Grava junto a uma janela, de frente para a luz','Vê se a voz se ouve sem ruído'],'“3 coisas que aprendi a organizar a minha semana.”'],
['Editar e legendar','Um vídeo curto, claro e com texto no ecrã.',['Grava 3 clipes de poucos segundos','Corta as pausas','Acrescenta legendas e guarda, sem publicar'],'Início: a frase. Meio: os 3 pontos. Fim: “Qual fazes tu?”'],
['Publicidade, perfil e decisão','Uma parceria paga tem de estar identificada como publicidade.',['Escreve a tua bio em 2 linhas','Escolhe foto e destaques','Decide se queres publicar e quantas vezes por semana'],'Bio: quem és, o que mostras e para quem.']];
const NEG=[
['Clientes e vendas','Perceber quem compra e porquê.',['Descreve o teu cliente ideal','Escreve as 5 perguntas que mais te fazem','Prepara uma resposta curta para cada uma','Contacta um cliente antigo']],
['Custos, preços e margens','Saber quanto ganhas, de facto, em cada venda.',['Lista os custos de um produto','Calcula: preço menos custos','Divide o que sobra pelo preço','Revê um preço']],
['Marketing digital','Chegar às pessoas certas pela internet.',['Escolhe um público','Define um objetivo com número','Planeia 3 conteúdos','Vê o que resultou']],
['Marca','O que as pessoas sentem e reconhecem em ti.',['Escolhe 3 palavras para a marca','Revê cores e tom de voz','Compara com 2 concorrentes','Muda uma coisa']],
['Organização','Trabalhar menos à pressa.',['Lista as tarefas da semana','Escolhe as 3 que trazem dinheiro','Cria um modelo para o que repetes','Marca horas certas']]];
const FRASES=[[
['This is my family.','I have a big family.','My best friend is very kind.','We see each other on weekends.','I miss you.'],
['I like music.','I love coffee.','I don’t like waking up late.','My favourite series is very good.','What do you like?'],
['I have breakfast at eight.','I am hungry.','Can I see the menu, please?','This is delicious.','The bill, please.'],
['My name is… and I like…','I have a small family.','I usually have lunch at home.','Can you repeat, please?','I am learning English.']],[
['On Saturday I train in the morning.','I have lunch with my family.','I rest on Sunday.','I like going for a walk.','What do you do on weekends?'],
['Yesterday I worked.','Yesterday I went to the gym.','I watched a series.','I cooked dinner.','What did you do yesterday?'],
['Excuse me, where is the station?','Go straight ahead.','Turn left.','Turn right.','Is it far from here?'],
['Today I speak better than in January.','I can talk about my day.','I can ask for directions.','I want to practise more.','See you next week!']]];
const passosAntes=passos;
passos=t=>{if(t==='ing'&&(mesPlano()===1||mesPlano()===2)){const p=passosAntes(t);return Object.assign(p,{extra:FRASES[mesPlano()-1][semanaMes()].join('<br>')})}
 if(t!=='ig')return passosAntes(t);const m=mesPlano(),s=semanaMes();
 if(m<=2){const l=INSTA[s];return{tema:l[0],passos:l[2],extra:`<div class="nota">${l[1]}<br>Exemplo: ${l[3]}</div>`}}
 const n=NEG[(m-3)%5];return{tema:n[0],passos:[n[2][s]],extra:`<div class="nota">${n[1]}</div>`}};
const diasDe=(m,dw)=>periodo('mes','2027-'+String(m+1).padStart(2,'0')+'-01').filter(k=>dow(data(k))===dw);
const feitaB=(id)=>`<button class="${D.apr.feitas[id]?'on':''}" data-u="feita" data-k="${id}">${D.apr.feitas[id]?'Feito ✓':'Marcar como feito'}</button>`;
vAprender=()=>{const t=V.tab.apr||'lin',m=mesPlano(),s=semanaMes(),k=fim(hoje());let c='';
 if(t==='lin'){const a=iso(segunda(data(k))),q=m===0?INGLES[s]:m<3?[ING23[m-1][s],FRASES[m-1][s]]:null,tema=q?q[0]:m<3?ING23[m-1][s]:BLOCOS[Math.floor(m/3)][1];
  c=card(`Esta semana · ${data(a).getDate()} a ${dd(mais(a,6))}`,`<div class="grande" style="font-size:22px">${tema}</div>${k<'2027-01-25'?'<div class="nota">O estudo começa a 25 de janeiro. Podes espreitar.</div>':''}<div class="sep"><b>Terça, ${dd(mais(a,1))}: falar</b><div>Lê cada frase em voz alta 3 vezes. Depois diz sem olhar.</div></div><div class="sep"><b>Quinta, ${dd(mais(a,3))}: escrever</b><div>Copia as frases e inventa uma tua.</div></div>${q?`<h3>Frases</h3>${q[1].map(f=>`<div>${f}</div>`).join('')}${q[2]?`<div class="nota">Palavras: ${q[2]}</div>`:''}`:''}${feitaB('ing-'+m+'-'+s)}`)
  +sec('pal','As minhas palavras','Palavra = significado',listaA('palavras','Palavra = significado'))
  +sec('ging','Para consultar','Guia, temas do ano e exercícios',BLOCOS.map(b=>`<div class="sep"><b>${b[0]}</b><div class="nota">${b[1]}</div></div>`).join('')+GUIA.ing+GUIA.provas)}
 if(t==='con'){const mm=hoje()<'2027-01-25'?0:m,sextas=diasDe(mm,5).filter(d=>d>='2027-01-25');
  c=card('Curiosidades de '+MES[mm].toLowerCase(),'<div class="nota">Uma por sexta-feira, desde 25 de janeiro.</div>'+sextas.map(d=>[d,Math.min(3,Math.floor((data(d).getDate()-1)/7))]).filter(([,i],n,l)=>l.findIndex(q=>q[1]===i)===n).map(([d,i])=>`<div class="sep"><b>Sexta, ${dd(d)}</b><div>${CUR[mm][i]}</div>${feitaB('cur-'+mm+'-'+i)}</div>`).join('')+'<div class="nota">Vê 10 minutos, escreve 3 linhas e conta a alguém.</div>')
  +card('Dinheiro · às segundas',`<b>${TEMAS[mm]}</b><div class="nota">${mm<2?'Começa em março. ':''}Lê ou ouve 10 minutos e escreve o que percebeste.</div>`)
  +sec('notas','O que aprendi','As minhas notas',listaA('notas','Nova nota',true))
  +sec('gcon','Para consultar','O ano todo',CUR.map((w,i)=>`<h3>${MES[i]}</h3><div class="nota">${w.join('<br>')}</div>`).join('')+GUIA.con+GUIA.ano,false)}
 if(t==='ig')c=diasDe(2,6).map((d,i)=>{const l=INSTA[i];return abre('ig'+i,`Sábado, ${dd(d)}`,l[0],`<div><b>O que é:</b> ${l[1]}</div><b>Faz assim:</b>${l[2].map((q,n)=>`<div>${n+1}. ${q}</div>`).join('')}<div class="nota">Exemplo: ${l[3]}</div>${feitaB('ig-'+i)}`,i===0)}).join('')
  +sec('ideias','Ideias','Guardar assim que surgem',listaA('ideias','Nova ideia'))+sec('gig','Para consultar','Guia completo',GUIA.ig);
 if(t==='neg'){const mm=Math.max(3,m),n=NEG[(mm-3)%5];
  c=card(n[0]+' · '+MES[mm].toLowerCase(),`<div>${n[1]}</div>`+diasDe(mm,6).slice(0,4).map((d,i)=>`<div class="sep"><b>Sábado, ${dd(d)}</b><div>${n[2][i]}</div>${feitaB('neg-'+mm+'-'+i)}</div>`).join(''))
  +sec('nano','Os meses seguintes','Um tema por mês',NEG.map((q,i)=>`<div class="sep"><b>${MES[3+i]}: ${q[0]}</b><div class="nota">${q[1]}</div></div>`).join(''))}
 return cab('Um pouco de cada vez','Aprender')+verso()+tabs('apr',[['lin','Inglês'],['con','Cultura'],['ig','Instagram'],['neg','Negócios']])+c};

/* LEITURA */
const vLeituraAntes=vLeitura;
vLeitura=()=>{const b=blocos(vLeituraAntes()),t=V.tab.lei||'livro';
 let c=t==='livro'?b['A ler agora']:t==='dev'?b.ldev:b.seg+b.lid;
 if(t==='lista')c=c.replace(/(<textarea rows="3" data-y="lido:(\d+)">[\s\S]*?<\/textarea><\/label>)/g,(m,a,i)=>a+`<button data-u="reler" data-i="${i}">Voltar a ler</button>`);
 return b.cab+verso()+tabs('lei',[['livro','Livro'],['dev','Devocional'],['lista','A minha lista']])+c};

/* DINHEIRO */
const vDinAntes=vDinheiro;
vDinheiro=()=>{V.dres=false;const b=blocos(vDinAntes()),t=V.tab.din||'mes';V.dres=true;const r=blocos(vResumo());V.dres=false;
 const disp=b['Disponível este mês']||'',mes=b['O meu mês · o que resta']||'';
 const c=t==='mes'?(r['Ainda posso gastar']||'')+mes+abre('pe','Em que pé estou','Este mês e os próximos',(r['O meu mês']||'')+(r['Os próximos 6 meses']||''),false)+(b.hist||'')+(b.quando||'')
  :t==='car'?(b['Pagar o cartão']||'')+(r['Cartão']||'')+(b.dividas||'')
  :t==='pou'?(r['Poupanças']||'')+(b.poup||'')+(b.des||'')
  :disp+(b.rend||'')+(b.fixas||'')+(b.div||'');
 return b.cab+verso()+tabs('din',[['mes','Mês'],['car','Cartão'],['pou','Poupar'],['fix','Valores']])+c};

/* CORPO E PELE */
const COMO_USAR=[
[/Gel de limpeza/,'Uma noz de gel na cara húmida. Massaja 30 a 60 segundos, passa por água morna e seca sem esfregar.'],
[/Tónico/,'Poucas gotas nas mãos. Pressiona levemente na cara e no pescoço. Espera 1 minuto.'],
[/Creme/,'Do tamanho de uma ervilha grande. Espalha do centro para fora, com menos nas zonas oleosas. Espera 1 minuto.'],
[/Protetor/,'Dois dedos cheios, para cara e pescoço. É o último cuidado. Ao ar livre, volta a pôr de 2 em 2 horas.'],
[/BB Cream/,'Uma pequena quantidade, a dar toques, 5 minutos depois do protetor.'],
[/Sérum, só/,'Pele limpa e seca. Poucas gotas, a dar toques, sem a zona dos olhos. Segue a embalagem.'],
[/Champô/,'Cabelo bem molhado. Só na raiz, com a ponta dos dedos, 1 minuto. Passa por água; repete se ainda estiver oleoso. A espuma chega para lavar as pontas.'],
[/Amaciador/,'Espreme o excesso de água. Só do meio às pontas, desembaraça com os dedos, espera 2 minutos e passa bem por água.'],
[/Máscara/,'Espreme a água. Uma noz do meio às pontas, penteia com pente largo, espera 5 minutos e passa bem por água. Segue a embalagem.'],
[/Olaplex/,'Cabelo húmido, antes do champô. Do meio às pontas, espera 3 minutos, passa por água e lava como sempre.'],
[/Sérum Genesis/,'Cabelo seco com toalha. Aplica às riscas no couro cabeludo e massaja. Não passes por água.'],
[/Raise the Root/,'Poucas borrifadelas só na raiz, antes de secar. Seca levantando a raiz.'],
[/Défense/,'Do meio às pontas, com o cabelo húmido. Penteia e só depois usa o secador.']];
const PASSO=[[/Gel/,'Lavar'],[/Creme/,'Hidratar'],[/Protetor/,'Proteger'],[/BB/,'Cor']];
const passo=(q,i)=>`<div class="sep"><b>${i+1}. ${(PASSO.find(([r])=>r.test(q))||[,''])[1]}${PASSO.some(([r])=>r.test(q))?' · ':''}${esc(q)}</b><div>${(COMO_USAR.find(([r])=>r.test(q))||[,''])[1]}</div></div>`;
function beleza(){const B=D.beleza,t=V.tab.pele||'manha',k=hoje(),n=dow(data(k)),f=(D.belFeito||{})[k]||{};
 const bt=(c,tx)=>`<button class="${f[c]?'on':'cheio'}" data-p="bel" data-k="${c}">${f[c]?'Feito ✓':tx}</button>`;
 let h=tabs('pele',[['manha','Manhã'],['noite','Noite'],['cabelo','Cabelo']]);
 if(t==='manha')h+=card(`${B.manha.length} passos · cerca de 5 minutos`,B.manha.map(passo).join('')+bt('m','Fiz a da manhã'));
 if(t==='noite')h+=card(`${B.noite.length} passos · cerca de 5 minutos`,B.noite.map(passo).join('')+`<div class="nota"><b>Sérum de hoje:</b> ${esc(B.extra[n]||'nenhum, salta o passo 3')}</div>`+bt('n','Fiz a da noite'));
 if(t==='cabelo'){const lista=d=>(B.cabelo.antes[d]?[B.cabelo.antes[d]]:[]).concat(B.cabelo.base.map(q=>q.startsWith('Amaciador')&&B.cabelo.troca[d]?B.cabelo.troca[d]:q));
  const prox=[0,1,2,3,4,5,6].map(i=>mais(k,i)).find(q=>B.cabelo.dias.includes(dow(data(q))));
  h+=card(prox===k?'Hoje lavas o cabelo':`A próxima lavagem: ${DIA[dow(data(prox))-1].toLowerCase()}`,lista(dow(data(prox))).map(passo).join('')+(prox===k?bt('c','Cabelo tratado'):''))
   +card('A semana',[1,2,3,4,5,6,7].map(i=>`<div class="linha sep"><b>${DIA[i-1]}</b><span>${!B.cabelo.dias.includes(i)?'descanso':B.cabelo.antes[i]?'lavar + Olaplex':B.cabelo.troca[i]?'lavar + máscara':'lavar'}</span></div>`).join(''))}
 return h+sec('dicas','Para não esquecer','Cuidados',B.dicas.map(q=>`<div class="sep">${esc(q)}</div>`).join(''))}
vCorpo=()=>{const b=blocos(vCorpoBase()),t=V.tab.cor||'tre';
 const c=t==='tre'?(b.Hoje||'')+(b.tr||''):t==='pel'?(D.beleza?beleza():b.pele):t==='son'?(b.com||'')+(b.sono||''):(b.ciclo||'')+(b.saude||'')+(b.mente||'');
 return b.cab+verso()+tabs('cor',[['tre','Treino'],['pel','Pele'],['son','Sono'],['sau','Saúde']])+c};

/* ANULAR, EDITAR, APAGAR REPETIDOS */
const barraA=document.createElement('div');barraA.id='anular';document.body.appendChild(barraA);
const lapis=document.createElement('button');lapis.id='editar';document.body.appendChild(lapis);
const janela=document.createElement('div');janela.id='janela';document.body.appendChild(janela);
let antes=null,relogio=0;
const vigiar=()=>{const p=JSON.stringify(D);setTimeout(()=>{if(JSON.stringify(D)===p)return;antes=p;barraA.innerHTML='<span>Guardado</span><button data-u="desfaz">Anular</button>';barraA.className='ver';clearTimeout(relogio);relogio=setTimeout(()=>barraA.className='',7000)},0)};
const confirmar=window.confirm.bind(window);window.confirm=m=>m==='Apagar?'?true:confirmar(m);
const NAV=['aba','sub','mes','dia','dmes','importar','exportar','foto','gerir'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-x],[data-p],[data-u]');if(!b)return;const a=b.dataset.a||b.dataset.x||b.dataset.p||b.dataset.u;
 if(a==='desfaz'||NAV.includes(a)||['tab','off','sem','passos','cancela','cmes','apr','resumo','abrirbel','fecharbel'].includes(a))return;
 if(a==='delEv'){const ev=D.agenda.find(q=>q.id===b.dataset.id);if(ev&&ev.dias){e.stopPropagation();e.preventDefault();const d=b.dataset.d||(V.sub==='mes'?V.sel:uxDia());
  janela.innerHTML=`<div class="card"><h2>Apagar “${esc(ev.t)}”</h2><button data-u="ap" data-m="um" data-id="${ev.id}" data-d="${d}">Só ${DIA[dow(data(d))-1].toLowerCase()}, ${dd(d)}</button><button data-u="ap" data-m="frente" data-id="${ev.id}" data-d="${d}">Deste dia em diante</button><button data-u="ap" data-m="tudo" data-id="${ev.id}">Sempre</button><button class="cheio" data-u="cancela">Não apagar</button></div>`;janela.className='ver';return}}
 vigiar()},true);
document.addEventListener('submit',vigiar,true);
document.addEventListener('click',e=>{if(e.target.closest('[data-a="aba"],[data-a="sub"]')){barraA.className='';document.documentElement.classList.remove('editar');V.off=0;V.sem=0;V.abertos={};desenhar()}
 const b=e.target.closest('[data-u]');if(!b)return;const{id,k,h,i,m,d}=b.dataset,a=b.dataset.u;
 if(a==='tab'){V.tab[b.dataset.p2]=k;V.abertos={};return desenhar()}
 if(a==='off'){V.off=+k?Math.max(-7,(V.off||0)-1):0;return desenhar()}
 if(a==='sem'){V.sem=+k?(V.sem||0)+ +k:0;V.abertos={};return desenhar()}
 if(a==='passos'){V.aba='corpo';V.tab.cor='pel';V.tab.pele=k;V.abertos={};return ir()}
 if(a==='cancela'){janela.className='';return}
 if(a==='editar'){document.documentElement.classList.toggle('editar');return desenhar()}
 if(a==='desfaz'){D=JSON.parse(antes);barraA.className='';guardar();return desenhar()}
 if(a==='ap'){const ev=D.agenda.find(q=>q.id===id);if(m==='um')(ev.exc=ev.exc||[]).push(d);else if(m==='frente')ev.ate=mais(d,-1);else D.agenda=D.agenda.filter(q=>q!==ev);janela.className=''}
 if(a==='feita')D.apr.feitas[k]?delete D.apr.feitas[k]:D.apr.feitas[k]=1;
 if(a==='reler'){const L=D.lei;if(L.atual.trim())L.seguinte.unshift(L.atual);L.atual=L.lidos.splice(+i,1)[0].n;L.pagina=''}
 if(a==='tick'){const dk=uxDia(),x=dia(dk);x.ag=x.ag||{};const liga=(q,on)=>{on?x.h[q]=1:delete x.h[q]};
  if(b.dataset.b){D.belFeito=D.belFeito||{};const f=D.belFeito[dk]=D.belFeito[dk]||{};const c=b.dataset.b;f[c]=!f[c];c==='c'?liga('cabelo',f.c):liga('skin',f.m&&f.n)}
  else if(id==='estudo'){const t=estudoEm(dk),on=!D.plano.estudo[dk];on?D.plano.estudo[dk]=1:delete D.plano.estudo[dk];if(HAB[t])liga(HAB[t],on);if(t==='ler')on?D.lei.sessoes[dk]=1:delete D.lei.sessoes[dk]}
  else if(h==='msg'){x.ag[id]=!x.ag[id];liga('msg',eventos(dk).filter(q=>/mensagens/.test(q.t)).every(q=>x.ag[q.id]))}
  else if(h)liga(h,!x.h[h]);
  else if(['s0','gastos','linhas'].includes(id))liga(id,!x.h[id]);
  else x.ag[id]=!x.ag[id]}
 guardar();desenhar()});
document.addEventListener('input',e=>{const el=e.target,c=el.dataset.ui;if(!c||c.startsWith('ev'))return;const{i,k,s,id}=el.dataset;
 if(c==='pro'||c==='prok'){const x=dia(uxDia());c==='pro'?x.prio[+i].t=el.value:x.prio[+i].ok=el.checked}
 else if(c==='noite')dia(uxDia()).noite=el.value;else if(c==='dev')dia(uxDia()).dev[k]=el.value;
 else if(c==='rev')(D.semanas[s]||(D.semanas[s]={}))[k]=el.value;
 else if(c==='mudar')(D.meses[V.mes]||(D.meses[V.mes]={})).mudar=el.value;
 else if(c==='hab'){const h=D.habitos.find(q=>q.id===id);if(el.value.trim())h.n=el.value}
 guardar()});
document.addEventListener('change',e=>{const el=e.target,c=el.dataset.ui;if(!c||!c.startsWith('ev'))return;const ev=D.agenda.find(q=>q.id===el.dataset.id);vigiar();
 if(c==='evh')ev.hora=el.value;else if(el.value.trim())ev.t=el.value.trim();guardar()});
lapis.dataset.u='editar';
const desenharAntes=desenhar;
desenhar=()=>{desenharAntes();const on=document.documentElement.classList.contains('editar');lapis.textContent=on?'✓ Concluir':'✎ Editar';lapis.style.display=on||document.querySelector('#app .x')?'':'none'};
desenhar();
})();
