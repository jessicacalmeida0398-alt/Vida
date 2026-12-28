'use strict';
const KEY='minhaVida';
const vazio=()=>({v:1,visao:'',habitos:[],dias:{},agenda:[],semanas:{},meses:{},objetivos:[],quadro:'',
 din:{inicio:'',rend:[{id:'r1',n:'Ordenado',val:{}}],fixas:[],
  viver:[['mim','Para mim'],['lazer','Jantares e lazer'],['casa','Casa'],['outros','Outros']].map(([id,n])=>({id,n,pct:0})),
  poupar:[['avanco','Mês de avanço'],['futuro','Futuro'],['viagens','Viagens'],['g1','Geral 1'],['g2','Geral 2'],['investir','Investir']].map(([id,n])=>({id,n,pct:0,saldo:0})),
  excecoes:{},gastos:[],dividas:[],desejos:[],fechados:{}}});
let D=vazio();
try{const s=localStorage.getItem(KEY);if(s)D=JSON.parse(s)}catch(e){alert('Não consegui ler os dados guardados.')}
function sarar(){const obj=v=>v&&typeof v==='object'&&!Array.isArray(v),lista=v=>Array.isArray(v)?v:[],hj=new Date().toISOString().slice(0,10);
const L=D.lei=obj(D.lei)?D.lei:{};L.atual=typeof L.atual==='string'?L.atual:'';L.pagina=L.pagina||'';
 L.seguinte=lista(L.seguinte).filter(Boolean).map(q=>typeof q==='string'?q:q.n||q.t||'').filter(Boolean);
 L.lidos=lista(L.lidos).filter(Boolean).map(q=>typeof q==='string'?{n:q,d:hj,o:''}:{n:q.n||q.t||'',d:/^\d{4}-\d\d-\d\d$/.test(q.d)?q.d:hj,o:q.o||''});
 L.sessoes=obj(L.sessoes)?L.sessoes:{};
 D.agenda=lista(D.agenda).filter(obj);D.agenda.forEach(q=>{if(typeof q.t!=='string')q.t=String(q.t||'')});D.habitos=lista(D.habitos).filter(obj);
 D.dias=obj(D.dias)?D.dias:{};for(const k in D.dias){const x=obj(D.dias[k])?D.dias[k]:(D.dias[k]={});x.h=obj(x.h)?x.h:{};x.dev=obj(x.dev)?x.dev:{};x.prio=Array.isArray(x.prio)?x.prio:[{t:''},{t:''},{t:''}]}}
sarar();
function guardar(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){alert('Não há espaço para guardar. Faz uma cópia e remove o quadro.')}}

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const data=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c||1,12)};
const soma=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const hoje=()=>iso(new Date());
const dow=d=>(d.getDay()+6)%7+1;
const segunda=d=>soma(d,1-dow(d));
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIA=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const nomeMes=m=>MES[+m.slice(5)-1]+' '+m.slice(0,4);
const mesMais=(m,n)=>iso(new Date(+m.slice(0,4),+m.slice(5)-1+n,1,12)).slice(0,7);
const eur=v=>(Math.round(v*100)/100).toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
const num=s=>{let t=String(s).replace(/[€\s]/g,'');if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');const n=parseFloat(t);return isFinite(n)?n:0};
const dia=k=>D.dias[k]||(D.dias[k]={h:{},prio:[{t:'',ok:false},{t:'',ok:false},{t:'',ok:false}],noite:'',dev:{}});
const verDia=k=>D.dias[k]||{h:{},prio:[{t:''},{t:''},{t:''}],noite:'',dev:{}};

let V={aba:'planner',sub:'hoje',mes:hoje().slice(0,7),sel:hoje(),dmes:'',abertos:{}};
const sec=(id,t,s,c)=>`<details data-sec="${id}" ${V.abertos[id]?'open':''}><summary>${t}<small>${esc(s)}</small></summary><div>${c}</div></details>`;
const cab=(k,t)=>`<header><small>${esc(k)}</small><h1>${esc(t)}</h1></header>`;
const verso=(big)=>{const n=Math.floor((data(hoje())-data('2027-01-01'))/864e5);const v=VERSOS[((n%VERSOS.length)+VERSOS.length)%VERSOS.length];
 return `<div class="verso"><div>${big?`<b>${big}</b>`:''}${esc(v[0])}<small>${esc(v[1])}</small></div></div>`};
const abas=()=>`<div class="abas">${[['hoje','Hoje'],['semana','Semana'],['mes','Mês'],['ano','Ano']].map(([k,n])=>`<button class="${V.sub===k?'on':''}" data-a="sub" data-k="${k}">${n}</button>`).join('')}</div>`;

/* compromissos e agenda */
const eventos=k=>{const d=data(k);return D.agenda.filter(e=>!(e.exc||[]).includes(k)&&!(e.ate&&k>e.ate)).filter(e=>e.data?e.data===k:(e.dias||[]).includes(dow(d))&&(!e.desde||k>=e.desde)&&!(/^Treino/.test(e.t)&&((dow(d)===1&&k<'2027-01-25')||D.agenda.some(q=>q.data===k&&/sem treino/.test(q.t))))).map(e=>e.t==='Treino'&&!e.hora&&dow(d)!==6?{...e,hora:'18:15'}:e).sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99'))};
const listaEv=(k,apagar)=>eventos(k).map(e=>`<div class="linha sep"><span><b>${esc(e.hora||'')}</b> ${esc(e.t)}</span>${apagar?`<button class="x" data-a="delEv" data-id="${e.id}" aria-label="Apagar">×</button>`:''}</div>`).join('')||'<div class="nota">Nada marcado.</div>';
const novoEv=k=>`<form data-f="ev" data-k="${k}" style="display:flex;flex-direction:column;gap:8px"><input name="t" placeholder="O que é" required><div class="linha"><input name="hora" type="time" aria-label="Hora"><select name="rep" aria-label="Repetir"><option value="">Só neste dia</option><option value="sem">Todas as semanas</option><option value="todos">Todos os dias</option></select></div><button>Adicionar</button></form>`;

/* hábitos e progresso */
function periodo(tipo,ref){const d=data(ref);let a,n;
 if(tipo==='sem'){a=segunda(d);n=7}else if(tipo==='mes'){a=new Date(d.getFullYear(),d.getMonth(),1,12);n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate()}else{a=new Date(d.getFullYear(),0,1,12);n=Math.round((new Date(d.getFullYear()+1,0,1,12)-a)/864e5)}
 return Array.from({length:n},(_,i)=>iso(soma(a,i)))}
const feitos=(h,dias)=>dias.filter(k=>D.dias[k]&&D.dias[k].h[h.id]).length;
const barra=(h,dias,tipo)=>{const f=feitos(h,dias),m=h[tipo]||1;return `<div><div class="linha"><span>${esc(h.n)}</span><b>${f} de ${m}</b></div><div class="barra"><i style="width:${Math.min(100,f/m*100)}%"></i></div></div>`};
const grupos=()=>[...new Set(D.habitos.map(h=>h.g))];
function progresso(tipo,ref,titulo){const dias=periodo(tipo,ref);const top=D.habitos.filter(h=>h.top);
 const tudo=grupos().map(g=>`<h3>${esc(g)}</h3>`+D.habitos.filter(h=>h.g===g).map(h=>barra(h,dias,tipo)).join('')).join('');
 return `<div class="card"><h2>${titulo}</h2>${(top.length?top:D.habitos.slice(0,3)).map(h=>barra(h,dias,tipo)).join('')||'<div class="nota">Ainda não há hábitos.</div>'}</div>`+sec('prog'+tipo,'Todo o progresso','Todos os hábitos',tudo)}

/* PLANNER */
function vHoje(){const k=hoje(),x=verDia(k),d=data(k);const agora=new Date().toTimeString().slice(0,5);
 const prox=eventos(k).find(e=>e.hora&&e.hora>=agora);
 const dv=D.habitos.find(h=>h.id==='dev');
 let prio=x.prio;const s=D.semanas[iso(soma(segunda(d),-7))];
 if(dow(d)===1&&!D.dias[k]&&s&&(s.p1||s.p2||s.p3))prio=[s.p1,s.p2,s.p3].map(t=>({t:t||'',ok:false}));
 const inicio=!D.habitos.length?`<div class="card"><h2>Bem-vinda</h2><div>Carrega o teu ficheiro de dados para começar.</div><button class="cheio" data-a="importar">Carregar os meus dados</button></div>`:'';
 return cab(DIA[dow(d)-1]+' · '+d.getDate()+' de '+MES[d.getMonth()].toLowerCase(),'Hoje')+verso('God’s plan')+abas()+inicio
 +(dv?`<div class="card"><div class="linha"><h2>Devocional</h2><button class="${x.h.dev?'on':''}" data-a="hab" data-id="dev">${x.h.dev?'Feito ✓':'Marcar'}</button></div></div>`:'')
 +`<div class="card"><h2>3 prioridades</h2>${prio.map((p,i)=>`<div class="linha"><input type="checkbox" data-c="prioOk" data-i="${i}" ${p.ok?'checked':''} aria-label="Feita"><input data-c="prio" data-i="${i}" value="${esc(p.t)}" placeholder="Prioridade ${i+1}"></div>`).join('')}</div>`
 +sec('agenda','Agenda',prox?`A seguir: ${prox.hora}, ${prox.t}`:'O dia de hoje',listaEv(k,true)+'<h3>Adicionar</h3>'+novoEv(k))
 +sec('hab','Hábitos','Marcar o que fiz hoje',grupos().map(g=>`<h3>${esc(g)}</h3><div class="chips">${D.habitos.filter(h=>h.g===g).map(h=>`<button class="${x.h[h.id]?'on':''}" data-a="hab" data-id="${h.id}">${esc(h.n)}</button>`).join('')}</div>`).join('')
   +`<h3>Novo hábito</h3><form data-f="hab" class="linha"><input name="n" placeholder="Nome" required><input name="s" inputmode="numeric" placeholder="x/semana" style="width:110px"><button>+</button></form>`
   +(V.gerir?D.habitos.map(h=>`<div class="linha sep"><span>${esc(h.n)}</span><button class="x" data-a="delHab" data-id="${h.id}" aria-label="Apagar">×</button></div>`).join(''):'')+`<button data-a="gerir">${V.gerir?'Fechar':'Remover hábitos'}</button>`)
 +sec('dev','O que aprendi','O meu devocional',[['li','O que li'],['apr','O que aprendi'],['prat','Como vou praticar'],['ora','A minha oração']].map(([c,n])=>`<label>${n}<textarea rows="3" data-c="dev" data-k="${c}">${esc(x.dev[c])}</textarea></label>`).join('')
   +Object.keys(D.dias).filter(q=>q<k&&Object.values(D.dias[q].dev||{}).some(Boolean)).sort().reverse().slice(0,30).map(q=>`<div class="sep"><b>${data(q).toLocaleDateString('pt-PT')}</b><div class="nota">${Object.values(D.dias[q].dev).filter(Boolean).map(esc).join('<br>')}</div></div>`).join(''))
 +sec('noite','À noite','3 linhas sobre o dia',`<textarea rows="4" data-c="noite" placeholder="O que senti e porquê…">${esc(x.noite)}</textarea>`)
 +sec('dados','Os meus dados','Cópia de segurança',`<div class="nota">Ficam só neste aparelho. Guarda uma cópia todos os domingos.</div><button class="cheio" data-a="exportar">Guardar cópia</button><button data-a="importar">Repor uma cópia</button>`)}
function vSemana(){const a=segunda(data(hoje())),ka=iso(a),s=D.semanas[ka]||{};
 return cab('Planner','Semana')+verso()+abas()+progresso('sem',hoje(),'Esta semana')
 +sec('dias','A minha semana','O que tenho em cada dia',Array.from({length:7},(_,i)=>{const d=soma(a,i);return `<h3>${DIA[i]} ${d.getDate()}</h3>${listaEv(iso(d))}`}).join(''))
 +sec('rev','Revisão de domingo','3 perguntas e 3 prioridades',[['a','O que consegui?'],['b','O que falhou, e porquê?'],['c','O que mudo na próxima semana?']].map(([c,n])=>`<label>${n}<textarea rows="3" data-c="sem" data-k="${c}">${esc(s[c])}</textarea></label>`).join('')+'<h3>Prioridades da próxima semana</h3>'+[1,2,3].map(i=>`<input data-c="sem" data-k="p${i}" value="${esc(s['p'+i])}" placeholder="Prioridade ${i}">`).join(''))}
function vMes(){const m=V.mes,p=data(m+'-01'),n=new Date(p.getFullYear(),p.getMonth()+1,0).getDate(),vaz=dow(p)-1;
 let c=['S','T','Q','Q','S','S','D'].map(x=>`<b class="nota">${x}</b>`).join('')+'<span></span>'.repeat(vaz);
 for(let i=1;i<=n;i++){const k=m+'-'+String(i).padStart(2,'0');c+=`<button data-a="dia" data-k="${k}" class="${k===V.sel?'on':''} ${D.agenda.some(e=>e.data===k)?'ha':''}">${i}</button>`}
 const sel=data(V.sel);
 return cab('Planner',nomeMes(m).split(' ')[0])+verso()+abas()
 +`<div class="card"><div class="linha"><button data-a="mes" data-n="-1" aria-label="Mês anterior">‹</button><b>${nomeMes(m)}</b><button data-a="mes" data-n="1" aria-label="Mês seguinte">›</button></div><div class="cal">${c}</div></div>`
 +`<div class="card"><h2>${sel.getDate()} de ${MES[sel.getMonth()]}</h2>${listaEv(V.sel,true)}<h3>Novo compromisso</h3>${novoEv(V.sel)}</div>`
 +progresso('mes',m+'-01','O progresso do mês')
 +sec('foco','Foco do mês','O que quero deste mês',`<textarea rows="3" data-c="foco">${esc((D.meses[m]||{}).foco)}</textarea>`)}
function vAno(){const ano=hoje()<'2027-01-01'?'2027':hoje().slice(0,4);
 const obj=[...new Set(D.objetivos.map(o=>o.g))].map(g=>`<h3>${esc(g)}</h3>`+D.objetivos.map((o,i)=>o.g===g?`<div class="linha sep"><input type="checkbox" data-c="obj" data-i="${i}" ${o.ok?'checked':''}><span style="flex:1">${esc(o.t)}</span><button class="x" data-a="delObj" data-i="${i}" aria-label="Apagar">×</button></div>`:'').join('')).join('');
 return cab('Planner',ano)+verso('God is good<br>all the time')+abas()
 +(D.visao?`<div class="card">${esc(D.visao)}</div>`:'')
 +sec('obj','Objetivos','O que quero para o ano',obj+`<form data-f="obj" style="display:flex;flex-direction:column;gap:8px"><input name="g" placeholder="Área" required><input name="t" placeholder="Objetivo" required><button>Adicionar</button></form>`)
 +progresso('ano',ano+'-01-01','O progresso do ano')
 +sec('quadro','Vision board','O meu quadro',(D.quadro?`<img class="quadro" src="${esc(D.quadro)}" alt="O meu vision board">`:'<div class="nota">Escolhe a imagem do teu quadro nas fotografias.</div>')+`<button data-a="foto">${D.quadro?'Trocar imagem':'Escolher imagem'}</button>`)}

/* DINHEIRO */
const valor=(it,m)=>{const k=Object.keys(it.val).filter(k=>k<=m).sort().pop();return k?it.val[k]:0};
function contas(m){const d=D.din,rec=d.rend.reduce((s,i)=>s+valor(i,m),0),fix=d.fixas.reduce((s,i)=>s+valor(i,m),0),disp=rec-fix;
 const todos=[...d.viver,...d.poupar],plano={},cent=Math.max(0,Math.round(disp*100)),ex=d.excecoes[m];
 if(ex){let r=cent;todos.forEach(p=>{const v=Math.min(r,Math.round((ex.val[p.id]||0)*100));plano[p.id]=v/100;r-=v});plano[ex.resto]=(Math.round((plano[ex.resto]||0)*100)+r)/100}
 else{const tot=todos.reduce((s,p)=>s+p.pct,0);let r=cent,ult=todos.filter(p=>p.pct>0).pop();
  todos.forEach(p=>{let v=p.pct?Math.min(r,Math.round(cent*p.pct/100)):0;if(p===ult&&tot===100)v=r;plano[p.id]=v/100;r-=v})}
 const gastos=d.gastos.filter(g=>g.m===m),gasto=gastos.reduce((s,g)=>s+g.v,0),poupado=d.poupar.reduce((s,p)=>s+plano[p.id],0);
 return{rec,fix,disp,plano,gastos,gasto,poupado}}
const linhaVal=(tipo,it,m)=>`<div class="linha"><span style="flex:1">${esc(it.n)}</span><input data-c="val" data-t="${tipo}" data-id="${it.id}" inputmode="decimal" value="${valor(it,m)?String(valor(it,m).toFixed(2)).replace('.',','):''}" placeholder="0,00" style="width:110px;text-align:right" aria-label="${esc(it.n)}"><button class="x" data-a="delVal" data-t="${tipo}" data-id="${it.id}" aria-label="Apagar">×</button></div>`;
const novo=(f,ph,extra='')=>`<form data-f="${f}" class="linha"><input name="n" placeholder="${ph}" required>${extra}<button>+</button></form>`;
function vDinheiro(){const d=D.din;if(!V.dmes)V.dmes=hoje().slice(0,7)<d.inicio?d.inicio:hoje().slice(0,7);
 const m=V.dmes,c=contas(m),ex=d.excecoes[m];
 const potes=d.viver.map(p=>{const g=c.gastos.filter(x=>x.c===p.id).reduce((s,x)=>s+x.v,0),r=c.plano[p.id]-g;return `<div class="pote">${esc(p.n)}<b>${eur(r)}</b><span class="nota">de ${eur(c.plano[p.id])}</span></div>`}).join('');
 return cab(nomeMes(m),'Dinheiro')+verso()
 +`<div class="card"><div class="linha"><button data-a="dmes" data-n="-1" aria-label="Mês anterior">‹</button><h2>Disponível este mês</h2><button data-a="dmes" data-n="1" aria-label="Mês seguinte">›</button></div><div class="grande">${eur(c.disp)}</div><div class="linha"><span>Recebo ${eur(c.rec)}</span><span>Fixas ${eur(c.fix)}</span></div>${c.disp<0?'<div class="nota"><b>As despesas fixas passam o que recebes. Vê o que podes adiar.</b></div>':''}</div>`
 +`<div class="card"><h2>O meu mês · o que resta</h2><div class="grelha">${potes}</div><form data-f="gasto" style="display:flex;flex-direction:column;gap:8px"><h3>Apontar gasto</h3><div class="linha"><input name="v" inputmode="decimal" placeholder="Valor" required><select name="c" aria-label="Categoria">${d.viver.map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select></div><input name="nota" placeholder="O que foi (opcional)"><button class="cheio">Guardar gasto</button></form>
 ${c.gastos.slice().reverse().map(g=>`<div class="linha sep"><span>${data(g.d).getDate()}/${data(g.d).getMonth()+1} · ${esc(g.nota||(d.viver.find(p=>p.id===g.c)||{}).n)}</span><span class="linha"><b>${eur(g.v)}</b><button class="x" data-a="delGasto" data-id="${g.id}" aria-label="Apagar">×</button></span></div>`).join('')}</div>`
 +sec('fixas','Despesas fixas','O que sai todos os meses','<div class="nota">O valor vale deste mês em diante.</div>'+d.fixas.map(i=>linhaVal('fixas',i,m)).join('')+novo('fixas','Nova despesa'))
 +sec('rend','O que recebo','O que paga este mês','<div class="nota">O ordenado recebido a 30 conta para o mês seguinte.</div>'+d.rend.map(i=>linhaVal('rend',i,m)).join('')+novo('rend','Novo rendimento'))
 +sec('div','A minha divisão',ex?'Este mês tem valores especiais':'Como reparto o que sobra',(ex?'<div class="nota">Este mês usa valores fixos; o resto vai para o mês de avanço.</div>':'')+[...d.viver,...d.poupar].map(p=>`<div class="linha"><span style="flex:1">${esc(p.n)}</span><span>${eur(c.plano[p.id])}</span><input data-c="pct" data-id="${p.id}" inputmode="numeric" value="${p.pct}" style="width:64px;text-align:right" aria-label="Percentagem ${esc(p.n)}">%</div>`).join('')+`<div class="nota">Total: ${[...d.viver,...d.poupar].reduce((s,p)=>s+p.pct,0)}% (deve dar 100%).</div>`)
 +sec('poup','Poupanças','Quanto tenho em cada uma',d.poupar.map(p=>`<div class="linha"><span style="flex:1">${esc(p.n)}${c.plano[p.id]?`<br><span class="nota">+ ${eur(c.plano[p.id])} este mês</span>`:''}</span><input data-c="saldo" data-id="${p.id}" inputmode="decimal" value="${p.saldo.toFixed(2).replace('.',',')}" style="width:110px;text-align:right" aria-label="Saldo ${esc(p.n)}"></div>`).join('')
   +(d.fechados[m]?`<div class="nota">Já somaste as poupanças de ${nomeMes(m)}.</div><button data-a="desfazer">Anular</button>`:`<button class="cheio" data-a="somar">Já transferi: somar ${eur(c.poupado)}</button>`))
 +sec('dividas','Dívidas','O que falta pagar',d.dividas.map((x,i)=>`<div class="linha"><span style="flex:1">${esc(x.n)}</span><input data-c="divida" data-i="${i}" inputmode="decimal" value="${x.falta?x.falta.toFixed(2).replace('.',','):''}" placeholder="falta" style="width:110px;text-align:right"><button class="x" data-a="delDivida" data-i="${i}" aria-label="Apagar">×</button></div>`).join('')+novo('divida','Nova dívida'))
 +sec('des','Lista de desejos','O que quero e quando posso',d.desejos.map((x,i)=>{const n=x.mes>0?Math.ceil(x.preco/x.mes):0;return `<div class="linha sep"><span style="flex:1">${esc(x.n)} · ${eur(x.preco)}<br><span class="nota">${n?`Guardando ${eur(x.mes)} por mês: ${nomeMes(mesMais(m,n))}`:'Define quanto guardas por mês'}</span></span><button class="x" data-a="delDesejo" data-i="${i}" aria-label="Apagar">×</button></div>`}).join('')
   +`<form data-f="desejo" style="display:flex;flex-direction:column;gap:8px"><input name="n" placeholder="O que quero" required><div class="linha"><input name="preco" inputmode="decimal" placeholder="Preço" required><input name="mes" inputmode="decimal" placeholder="Por mês"></div><button>Adicionar</button></form>`)
 +sec('hist','Meses anteriores','O histórico, mês a mês',(()=>{const ult=V.dmes>hoje().slice(0,7)?V.dmes:hoje().slice(0,7);let o='';for(let k=ult;d.inicio&&k>=d.inicio;k=mesMais(k,-1)){const q=contas(k);o+=`<div class="sep"><b>${nomeMes(k)}</b><div class="nota">Recebi ${eur(q.rec)} · Fixas ${eur(q.fix)} · Gastei ${eur(q.gasto)} · ${d.fechados[k]?'Poupei '+eur(d.fechados[k].total):'Poupanças por somar'}</div></div>`}return o||'<div class="nota">Aparece aqui.</div>'})())}

function desenhar(){document.body.className=['planner','leitura','corpo'].includes(V.aba)?'parede':'creme';
 try{sarar();
 $('#app').innerHTML=V.aba==='planner'?({hoje:vHoje,semana:vSemana,mes:vMes,ano:vAno,plano:vPlano})[V.sub]():({dinheiro:vDinheiro,corpo:vCorpo,aprender:vAprender,leitura:vLeitura})[V.aba]()
 }catch(e){console.error(e);$('#app').innerHTML=`<div class="card"><h2>Algo correu mal</h2><div>Tira uma captura deste ecrã e manda ao Claude. Os teus dados estão guardados.</div><div class="nota" style="overflow-wrap:anywhere">${esc(V.aba+' '+V.sub+': '+e.message+' | '+String(e.stack||'').split('\n').slice(0,3).join(' | ').replace(/https?:\/\/[^ )|]*\//g,''))}</div></div>`}
 $('#nav').innerHTML=[['planner','Planner'],['aprender','Aprender'],['leitura','Leitura'],['dinheiro','Dinheiro'],['corpo','Corpo']].map(([k,n])=>`<button class="${V.aba===k?'on':''}" data-a="aba" data-k="${k}">${n}</button>`).join('')}
function ir(){desenhar();scrollTo(0,0)}

async function exportar(){const nome='a-minha-vida-'+hoje()+'.json',f=new File([JSON.stringify(D)],nome,{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
$('#ficheiro').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const n=JSON.parse(await f.text());if(n.atualizar)return juntar(n);if(n.v!==1||!n.din||!Array.isArray(n.habitos))throw 0;
  if((D.habitos.length||Object.keys(D.dias).length)&&!confirm('Substituir o que está neste aparelho por esta cópia?'))return;
  D=n;completar();arrumar();guardar();V.dmes='';ir()}catch(x){alert('Este ficheiro não é uma cópia desta app.')}});
$('#foto').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const img=new Image(),u=URL.createObjectURL(f);
 img.onload=()=>{const w=Math.min(1200,img.width),c=document.createElement('canvas');c.width=w;c.height=img.height*w/img.width;c.getContext('2d').drawImage(img,0,0,c.width,c.height);D.quadro=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);guardar();desenhar()};img.src=u});

document.addEventListener('toggle',e=>{const s=e.target.dataset&&e.target.dataset.sec;if(s)V.abertos[s]=e.target.open},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,k,id,i,n,t}=b.dataset,d=D.din;
 if(a==='aba'){V.aba=k;V.abertos={};return ir()} if(a==='sub'){V.sub=k;V.abertos={};return ir()}
 if(a==='importar')return $('#ficheiro').click(); if(a==='exportar')return exportar(); if(a==='foto')return $('#foto').click();
 if(a==='hab'){const x=dia(hoje());x.h[id]?delete x.h[id]:x.h[id]=1}
 else if(a==='gerir')V.gerir=!V.gerir;
 else if(a==='mes'){V.mes=mesMais(V.mes,+n);V.sel=V.mes+'-01'} else if(a==='dia')V.sel=k; else if(a==='dmes')V.dmes=mesMais(V.dmes,+n);
 else if(a==='somar'){const c=contas(V.dmes),v={};d.poupar.forEach(p=>{v[p.id]=c.plano[p.id];p.saldo=Math.round((p.saldo+v[p.id])*100)/100});d.fechados[V.dmes]={total:c.poupado,v}}
 else if(a==='desfazer'){const f=d.fechados[V.dmes];d.poupar.forEach(p=>p.saldo=Math.round((p.saldo-(f.v[p.id]||0))*100)/100);delete d.fechados[V.dmes]}
 else{if(!confirm('Apagar?'))return;
  if(a==='delEv')D.agenda=D.agenda.filter(x=>x.id!==id);if(a==='delHab')D.habitos=D.habitos.filter(x=>x.id!==id);
  if(a==='delObj')D.objetivos.splice(+i,1);if(a==='delGasto')d.gastos=d.gastos.filter(x=>x.id!==id);
  if(a==='delVal'){const it=d[t].find(x=>x.id===id);it.val[V.dmes]=0;if(Object.keys(it.val).every(q=>q>=V.dmes))d[t]=d[t].filter(x=>x!==it)}
  if(a==='delDivida')d.dividas.splice(+i,1);if(a==='delDesejo')d.desejos.splice(+i,1)}
 guardar();desenhar()});
document.addEventListener('input',e=>{const el=e.target,{c,i,k}=el.dataset;if(!c)return;
 if(c==='prio'||c==='prioOk'){const h=hoje();const novoDia=!D.dias[h];const x=dia(h);
  if(novoDia)document.querySelectorAll('[data-c=prio]').forEach(q=>x.prio[+q.dataset.i].t=q.value);
  if(c==='prio')x.prio[+i].t=el.value;else x.prio[+i].ok=el.checked}
 else if(c==='noite')dia(hoje()).noite=el.value;else if(c==='dev')dia(hoje()).dev[k]=el.value;
 else if(c==='sem'){const s=iso(segunda(data(hoje())));(D.semanas[s]||(D.semanas[s]={}))[k]=el.value}
 else if(c==='foco')(D.meses[V.mes]||(D.meses[V.mes]={})).foco=el.value;
 else if(c==='obj')D.objetivos[+i].ok=el.checked;else return;
 guardar()});
/* valores de dinheiro: guardam ao sair do campo */
document.addEventListener('change',e=>{const el=e.target,{c,t,id,i}=el.dataset,d=D.din;
 if(c==='val'){d[t].find(x=>x.id===id).val[V.dmes]=num(el.value);if(!d.inicio||V.dmes<d.inicio)d.inicio=V.dmes}
 else if(c==='pct')[...d.viver,...d.poupar].find(p=>p.id===id).pct=Math.max(0,num(el.value));
 else if(c==='saldo')d.poupar.find(p=>p.id===id).saldo=num(el.value);
 else if(c==='divida')d.dividas[+i].falta=num(el.value);else return;
 guardar();setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('input,select,textarea'))desenhar()},60)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,q=Object.fromEntries(new FormData(f)),t=f.dataset.f,d=D.din;
 if(t==='ev'){const k=f.dataset.k,ev={id:uid(),t:q.t,hora:q.hora};if(!q.rep)ev.data=k;else{ev.dias=q.rep==='todos'?[1,2,3,4,5,6,7]:[dow(data(k))];ev.desde=k}D.agenda.push(ev)}
 if(t==='hab'){const s=Math.min(7,Math.max(1,num(q.s)||7));D.habitos.push({id:uid(),g:'Outros',n:q.n,sem:s,mes:Math.round(s*30/7),ano:s*52})}
 if(t==='obj')D.objetivos.push({g:q.g,t:q.t,ok:false});
 if(t==='gasto'){const v=num(q.v);if(v<=0)return;const h=hoje();d.gastos.push({id:uid(),d:h,m:V.dmes,v,c:q.c,nota:q.nota})}
 if(t==='fixas'||t==='rend'){d[t].push({id:uid(),n:q.n,val:{}})}
 if(t==='divida')d.dividas.push({n:q.n,falta:0});
 if(t==='desejo')d.desejos.push({n:q.n,preco:num(q.preco),mes:num(q.mes)});
 guardar();desenhar()});
let ultimoDia=hoje();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&hoje()!==ultimoDia){ultimoDia=hoje();V.sel=hoje();V.mes=hoje().slice(0,7);V.dmes='';desenhar()}});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
