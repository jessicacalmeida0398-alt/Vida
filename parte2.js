'use strict';
function completar(){D.corpo=Object.assign({dias:{},exercicios:[],treinoDias:[1,3,5,6],peso:{},periodos:[],gravidez:false,testes:{},consultas:[],exames:[],meds:[],perguntas:''},D.corpo);
 D.apr=Object.assign({palavras:[],notas:[],ideias:[],feitas:{}},D.apr);
 D.lei=Object.assign({atual:'',pagina:'',seguinte:[],lidos:[],sessoes:{}},D.lei)}
completar();
const vc=k=>D.corpo.dias[k]||{};
const dc=k=>D.corpo.dias[k]||(D.corpo.dias[k]={});
const campo=(y,val,ph,extra='')=>`<input data-y="${y}" value="${esc(val)}" placeholder="${ph}" ${extra}>`;
const caixa=(y,n,val)=>`<label>${n}<textarea rows="3" data-y="${y}">${esc(val)}</textarea></label>`;
const chips=(x,ops,on)=>`<div class="chips">${ops.map(([k,n])=>`<button class="${on(k)?'on':''}" data-x="${x}" data-k="${k}">${n}</button>`).join('')}</div>`;
const marca=(k,n,on)=>`<div class="linha"><input type="checkbox" data-y="marca:${k}" ${on?'checked':''} aria-label="${n}"><span style="flex:1">${n}</span></div>`;
const vv=(t,r)=>`<div class="verso"><div>${t}<small>${r}</small></div></div>`;
const habito=(id,on)=>{if(!D.habitos.some(h=>h.id===id))return;const x=dia(hoje());on?x.h[id]=1:delete x.h[id]};
const dm=k=>data(k).getDate()+' de '+MES[data(k).getMonth()].toLowerCase();
const semanaMes=()=>Math.min(3,Math.floor((data(hoje()).getDate()-1)/7));
const mesPlano=()=>hoje()<'2027-01-01'?0:data(hoje()).getMonth();

/* CORPO */
function ciclo(){const p=[...D.corpo.periodos].sort();if(!p.length)return null;
 const dif=p.slice(1).map((q,i)=>Math.round((data(q)-data(p[i]))/864e5)).filter(n=>n>=18&&n<=45).slice(-6);
 const media=dif.length?Math.round(dif.reduce((a,b)=>a+b,0)/dif.length):28;
 let ini=p[p.length-1];const h=hoje();const atraso=Math.round((data(h)-data(ini))/864e5)-media;
 const prox=iso(soma(data(ini),media)),ov=iso(soma(data(prox),-14)),fa=iso(soma(data(ov),-5)),fb=iso(soma(data(ov),1));
 return{ini,media,prox,ov,fa,fb,atraso,n:Math.round((data(h)-data(ini))/864e5)+1,registos:dif.length}}
const prob=(c,k)=>k>=iso(soma(data(c.ov),-2))&&k<=c.ov?'alta':k>=c.fa&&k<=c.fb?'média':'baixa';
function calCiclo(c){const m=V.cmes||(V.cmes=hoje().slice(0,7)),p=data(m+'-01'),n=new Date(p.getFullYear(),p.getMonth()+1,0).getDate();
 let h=['S','T','Q','Q','S','S','D'].map(x=>`<b class="nota">${x}</b>`).join('')+'<span></span>'.repeat(dow(p)-1);
 for(let i=1;i<=n;i++){const k=m+'-'+String(i).padStart(2,'0');let cl='';
  if(D.corpo.periodos.some(q=>k>=q&&k<iso(soma(data(q),5))))cl='per';else if(c){if(k===c.ov)cl='ovu';else if(k>=c.fa&&k<=c.fb)cl='fer';else if(k>=c.prox&&k<iso(soma(data(c.prox),5)))cl='prev'}
  h+=`<span class="d ${cl} ${k===hoje()?'hj':''}">${i}</span>`}
 return `<div class="linha"><button data-x="cmes" data-k="-1">‹</button><b>${nomeMes(m)}</b><button data-x="cmes" data-k="1">›</button></div><div class="cal">${h}</div><div class="leg nota"><i class="per"></i>Período <i class="prev"></i>Previsto <i class="fer"></i>Fértil <i class="ovu"></i>Ovulação</div>`}
function vCorpo(){const C=D.corpo,h=hoje(),x=vc(h),c=ciclo(),sem=periodo('sem',h);
 const agua=x.agua||0;
 const treinos=sem.filter(k=>vc(k).treino).length;
 const horas=k=>{const q=vc(k);if(!q.deitar||!q.acordar)return 0;const m=t=>{const[a,b]=t.split(':');return a*60+ +b};return((m(q.acordar)-m(q.deitar)+1440)%1440)/60};
 const fmt=v=>`${Math.floor(v)}h${String(Math.round(v%1*60)).padStart(2,'0')}`;
 const reg=sem.map(horas).filter(Boolean);
 const grupo=['Pernas e glúteos','Costas','Peito e ombros','Braços','Abdominais'];
 const ex=grupo.map(g=>`<h3>${g}</h3>`+C.exercicios.filter(e=>e.g===g).map(e=>{const u=e.cargas[e.cargas.length-1];return `<div class="linha sep"><span style="flex:1">${esc(e.n)}<br><span class="nota">${e.cargas.slice(-4).map(q=>`${esc(q.v)} kg (${data(q.d).getDate()}/${data(q.d).getMonth()+1})`).join(' → ')||'sem carga'}</span></span><input data-y="carga:${e.id}" inputmode="decimal" value="${u?esc(u.v):''}" placeholder="kg" style="width:80px"><button class="x" data-x="delEx" data-k="${e.id}">×</button></div>`}).join('')).join('');
 return cab('Saúde','Corpo')+vv('O vosso corpo é o templo do Espírito Santo.','1 Coríntios 6:19')
 +`<div class="card"><h2>Hoje</h2><div class="linha"><span>Água</span><b>${agua} de 8 copos</b></div><div class="barra"><i style="width:${Math.min(100,agua/8*100)}%"></i></div><div class="chips"><button data-x="agua" data-k="1">+ 1 copo</button><button data-x="agua" data-k="-1">− 1</button><button data-x="treinei" class="${x.treino?'on':''}">Treinei</button><button data-x="comi" class="${x.comi?'on':''}">Comi bem</button></div></div>`
 +sec('tr','Treino',`${treinos} de 4 esta semana`,'<h3>Os meus dias</h3>'+chips('tdia',['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map((n,i)=>[i+1,n]),k=>C.treinoDias.includes(+k))+ex+`<h3>Novo exercício</h3><form data-z="ex" style="display:flex;flex-direction:column;gap:8px"><input name="n" placeholder="Exercício" required><select name="g">${grupo.map(g=>`<option>${g}</option>`).join('')}</select><button>Adicionar</button></form>`)
 +sec('com','Comida','Hábitos do dia',['Pequeno-almoço com calma','Legumes ao almoço e ao jantar','Fruta','Lanche preparado em casa'].map((n,i)=>marca('com'+i,n,x['com'+i])).join('')+'<div class="nota">Sem dietas extremas.</div>')
 +sec('sono','Sono e peso','Registar a noite e o mês',`<div class="linha"><label style="flex:1">Deitei-me às<input type="time" data-y="c:deitar" value="${esc(x.deitar)}"></label><label style="flex:1">Acordei às<input type="time" data-y="c:acordar" value="${esc(x.acordar)}"></label></div><div class="linha"><span>Dormi</span><b>${horas(h)?fmt(horas(h)):'—'}</b></div><div class="linha"><span>Média desta semana</span><b>${reg.length?fmt(reg.reduce((a,b)=>a+b,0)/reg.length):'—'}</b></div><h3>Peso deste mês</h3>${campo('peso',C.peso[h.slice(0,7)]||'','kg','inputmode="decimal"')}${Object.keys(C.peso).sort().reverse().map(m=>`<div class="linha sep"><span>${nomeMes(m)}</span><b>${esc(C.peso[m])} kg</b></div>`).join('')}`)
 +sec('pele','Pele e cabelo','Rotina de manhã e de noite','<h3>Manhã</h3>'+marca('m0','Limpar',x.m0)+marca('m1','Hidratar',x.m1)+marca('m2','Protetor solar',x.m2)+'<h3>Noite</h3>'+marca('n0','Limpar',x.n0)+marca('n1','Hidratar',x.n1)+'<h3>Cabelo</h3>'+chips('cabelo',[['lavei','Lavei'],['masc','Máscara'],['corte','Cortei as pontas']],k=>x[k]))
 +sec('mente','Mente','Como estou e o que levo à psicóloga','<h3>Como estou hoje</h3>'+chips('humor',['Calma','Feliz','Ansiosa','Triste','Irritada','Cansada','Sensível','Com dores'].map(n=>[n,n]),k=>(x.humor||[]).includes(k))+caixa('c:afetou','O que me afetou',x.afetou)+caixa('c:psi','Para levar à psicóloga',x.psi)+caixa('c:limite','Um limite que respeitei',x.limite)+Object.keys(C.dias).filter(k=>k<h&&C.dias[k].psi).sort().reverse().slice(0,8).map(k=>`<div class="sep"><b>${dm(k)}</b><div class="nota">${esc(C.dias[k].psi)}</div></div>`).join(''))
 +sec('ciclo','Ciclo',c?(c.atraso>0?`Período ${c.atraso} dias depois do previsto`:`Dia ${c.n} do ciclo`):'Registar e prever',
   `<div class="linha"><input type="date" id="ini" value="${h}" max="${h}" aria-label="Primeiro dia"><button data-x="periodo">Registar menstruação</button></div>`
   +(c?`<div class="linha"><span>Probabilidade de engravidar hoje</span><b>${c.atraso>0?'—':prob(c,h)}</b></div><div class="linha"><span>Ovulação (estimada)</span><b>${dm(c.ov)}</b></div><div class="linha"><span>Dias férteis</span><b>${dm(c.fa)} a ${dm(c.fb)}</b></div><div class="linha"><span>Próximo período</span><b>${dm(c.prox)}</b></div><div class="linha"><span>Ciclo médio</span><b>${c.media} dias${c.registos?'':' (por defeito)'}</b></div>`:'<div class="nota">Regista o primeiro dia do último período. Com mais meses, a previsão melhora.</div>')
   +calCiclo(c)
   +C.periodos.slice().sort().reverse().slice(0,6).map(q=>`<div class="linha sep"><span>${data(q).toLocaleDateString('pt-PT')}</span><button class="x" data-x="delPer" data-k="${q}">×</button></div>`).join('')
   +`<button data-x="grav" class="${C.gravidez?'on':''}">Quando quiser engravidar</button>`
   +(C.gravidez?`<div class="nota">Antes de tentar, marca consulta. Regista aqui o teste de ovulação de hoje.</div>${chips('teste',[['pos','Positivo'],['neg','Negativo']],k=>C.testes[h]===k)}`:'')
   +'<div class="nota"><b>São estimativas, não servem como contraceção.</b> A ovulação pode mudar de mês para mês. Para evitar uma gravidez, usar proteção em qualquer dia.</div>')
 +sec('saude','Saúde','Consultas e exames','<h3>Consultas</h3>'+C.consultas.map(q=>`<div class="linha sep"><span>${esc(q.n)}<br><span class="nota">${data(q.d).toLocaleDateString('pt-PT')} ${esc(q.h)}</span></span><button class="x" data-x="delCons" data-k="${q.id}">×</button></div>`).join('')
   +`<form data-z="cons" style="display:flex;flex-direction:column;gap:8px"><input name="n" placeholder="Que consulta" required><div class="linha"><input type="date" name="d" required><input type="time" name="h"></div><button>Marcar (aparece no calendário)</button></form><h3>Exames e análises</h3>`
   +C.exames.map((q,i)=>`<div class="linha sep"><span>${esc(q)}</span><button class="x" data-x="delExame" data-k="${i}">×</button></div>`).join('')+'<form data-z="exame" class="linha"><input name="n" placeholder="Exame, data, quando repetir" required><button>+</button></form><h3>Medicação e suplementos</h3>'
   +C.meds.map((q,i)=>`<div class="linha sep"><span>${esc(q)}</span><button class="x" data-x="delMed" data-k="${i}">×</button></div>`).join('')+'<form data-z="med" class="linha"><input name="n" placeholder="Nome, horário, até quando" required><button>+</button></form>'+caixa('perg','A perguntar na próxima consulta',C.perguntas))}

/* APRENDER */
const abasA=()=>`<div class="abas" style="grid-template-columns:repeat(3,1fr)">${[['lin','Línguas'],['con','Saber'],['ig','Instagram']].map(([k,n])=>`<button class="${(V.apr||'lin')===k?'on':''}" data-x="apr" data-k="${k}">${n}</button>`).join('')}</div>`;
const semanas=(tipo,m,arr)=>arr.map((t,i)=>marca0(`${tipo}-${m}-${i}`,`<b>${i+1}.ª semana</b> · ${t}`)).join('');
const marca0=(k,n)=>`<div class="linha sep"><input type="checkbox" data-y="feita:${k}" ${D.apr.feitas[k]?'checked':''}><span style="flex:1">${n}</span></div>`;
const listaA=(nome,ph,area)=>(D.apr[nome].slice().reverse().map(q=>`<div class="linha sep"><span style="flex:1">${esc(q.t)}<br><span class="nota">${data(q.d).toLocaleDateString('pt-PT')}</span></span><button class="x" data-x="delApr" data-k="${q.id}" data-l="${nome}">×</button></div>`).join(''))+`<form data-z="apr" data-l="${nome}" class="linha">${area?`<textarea name="t" rows="2" placeholder="${ph}" required></textarea>`:`<input name="t" placeholder="${ph}" required>`}<button>+</button></form>`;
function vAprender(){const t=V.apr||'lin',m=mesPlano(),s=semanaMes();let c='';
 if(t==='lin'){const q=m===0?INGLES[s]:null;const tema=m===0?q[0]:m<3?ING23[m-1][s]:BLOCOS[Math.floor(m/3)][1];
  c=`<div class="card"><h2>Esta semana</h2><b>${tema}</b>${q?q[1].map(f=>`<div>${f}</div>`).join('')+`<div class="nota">Palavras: ${q[2]}</div>`:''}<div class="nota">Terça: ouvir e repetir 3 vezes. Quinta: ler em voz alta e escrever as palavras.</div>${marca0('ing-'+m+'-'+s,'Feito esta semana')}</div>`
  +sec('jan','Janeiro','Frases e palavras',INGLES.map((w,i)=>`<h3>${i+1}. ${w[0]}</h3>${w[1].join('<br>')}<div class="nota">${w[2]}</div>`).join(''))
  +sec('iano','O meu ano','4 blocos',BLOCOS.map(b=>`<div class="sep"><b>${b[0]}</b><div class="nota">${b[1]}</div></div>`).join(''))
  +sec('pal','Palavras novas','A minha lista',listaA('palavras','Palavra = significado'))
  +sec('ging','Guia de estudo','Explicações e exercícios',GUIA.ing+GUIA.provas)}
 if(t==='con')c=`<div class="card"><h2>Esta semana</h2>${marca0('cur-'+m+'-'+s,CUR[m][s])}<div class="nota">10 minutos numa fonte fiável, 3 linhas e contar a alguém.</div><div>Tema de dinheiro deste mês: <b>${TEMAS[m]}</b></div></div>`
  +sec('cur','Curiosidades',nomeMes('2027-'+String(m+1).padStart(2,'0')).split(' ')[0],semanas('cur',m,CUR[m]))
  +sec('curano','O ano todo','Mês a mês',CUR.map((w,i)=>`<h3>${MES[i]} · ${TEMAS[i]}</h3><div class="nota">${w.join('<br>')}</div>`).join(''))
  +sec('notas','O que aprendi','As minhas notas',listaA('notas','Nova nota',true))
  +sec('gcon','Guia de estudo','Janeiro e o ano',GUIA.con+GUIA.ano);
 if(t==='ig')c=`<div class="card"><h2>Este sábado</h2>${m<3?marca0('ig-'+m+'-'+s,IG[m][s]):`<b>${IGR[Math.floor(m/3)-1]}</b>`}<div class="nota">${m<3?'20 minutos. Publicar nada até ao fim de março.':'20 minutos.'}</div></div>`
  +sec('igp','Plano de estudo','Mês a mês',IG.map((w,i)=>`<h3>${MES[i]}</h3>${semanas('ig',i,w)}`).join('')+'<h3>O resto do ano</h3>'+IGR.map(q=>`<div class="sep">${q}</div>`).join(''))
  +sec('ideias','Ideias','Guardar assim que surgem',listaA('ideias','Nova ideia'))
  +sec('gig','Guia de estudo','Explicações e exercícios',GUIA.ig);
 return cab('Um pouco de cada vez','Aprender')+vv('A sabedoria é a coisa principal; adquire pois a sabedoria.','Provérbios 4:7')+abasA()+c}

/* LEITURA */
function vLeitura(){const L=D.lei,sem=periodo('sem',hoje()),n=sem.filter(k=>L.sessoes[k]).length,x=verDia(hoje());
 return cab('Devagar e sempre','Leitura')+vv('Lâmpada para os meus pés é tua palavra, e luz para o meu caminho.','Salmo 119:105')
 +`<div class="card"><h2>A ler agora</h2>${campo('livro',L.atual,'Título do livro')}<div class="linha"><span>Vou na página</span>${campo('pagina',L.pagina,'','inputmode="numeric" style="width:90px"')}</div><div class="linha"><span>Esta semana: 10 páginas, duas vezes</span><b>${n} de 2</b></div><button data-x="li" class="${L.sessoes[hoje()]?'on':''}">Li 10 páginas hoje</button><button data-x="acabei">Acabei este livro</button></div>`
 +sec('ldev','O meu devocional','O que li e o que aprendi',[['li','O que li'],['apr','O que aprendi'],['prat','Como vou praticar'],['ora','A minha oração']].map(([k,q])=>caixa('dev:'+k,q,x.dev[k])).join('')+Object.keys(D.dias).filter(q=>q<hoje()&&Object.values(D.dias[q].dev||{}).some(Boolean)).sort().reverse().slice(0,30).map(q=>`<div class="sep"><b>${dm(q)}</b><div class="nota">${Object.values(D.dias[q].dev).filter(Boolean).map(esc).join('<br>')}</div></div>`).join(''))
 +sec('seg','A seguir','Os livros que quero ler',L.seguinte.map((q,i)=>`<div class="linha sep"><span style="flex:1">${esc(q)}</span><button data-x="comecar" data-k="${i}">Começar</button><button class="x" data-x="delSeg" data-k="${i}">×</button></div>`).join('')+'<form data-z="livro" class="linha"><input name="n" placeholder="Título" required><button>+</button></form>')
 +sec('lid','Lidos',L.lidos.length===1?"1 livro":`${L.lidos.length} livros`,L.lidos.map((q,i)=>`<div class="sep"><b>${esc(q.n)}</b> <span class="nota">${data(q.d).toLocaleDateString('pt-PT')}</span>${caixa('lido:'+i,'O que achei',q.o)}</div>`).reverse().join('')||'<div class="nota">Os livros terminados ficam aqui.</div>')}

document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;e.preventDefault();const a=b.dataset.x,k=b.dataset.k,C=D.corpo,L=D.lei,h=hoje();
 if(a.startsWith('del')&&!confirm('Apagar?'))return;
 if(a==='apr'){V.apr=k;V.abertos={}}
 else if(a==='cmes')V.cmes=mesMais(V.cmes,+k);
 else if(a==='agua'){const x=dc(h);x.agua=Math.max(0,(x.agua||0)+ +k);habito('s0',x.agua>=8)}
 else if(a==='treinei'){const x=dc(h);x.treino=!x.treino;habito('treino',x.treino)}
 else if(a==='comi'){const x=dc(h);x.comi=!x.comi;habito('s1',x.comi)}
 else if(a==='tdia'){const i=+k;C.treinoDias=C.treinoDias.includes(i)?C.treinoDias.filter(q=>q!==i):[...C.treinoDias,i].sort();D.agenda.filter(q=>q.t==='Treino'&&q.dias).forEach(q=>q.dias=C.treinoDias)}
 else if(a==='cabelo'){const x=dc(h);x[k]=!x[k];if(x[k])habito('cabelo',true)}
 else if(a==='humor'){const x=dc(h),l=x.humor||[];x.humor=l.includes(k)?l.filter(q=>q!==k):[...l,k]}
 else if(a==='periodo'){const d=$('#ini').value;if(d&&d<=h&&!C.periodos.includes(d))C.periodos.push(d)}
 else if(a==='grav')C.gravidez=!C.gravidez; else if(a==='teste')C.testes[h]=k;
 else if(a==='li'){L.sessoes[h]?delete L.sessoes[h]:L.sessoes[h]=1;habito('ler',!!L.sessoes[h])}
 else if(a==='acabei'){if(!L.atual.trim()||!confirm('Passar este livro para os Lidos?'))return;L.lidos.push({n:L.atual,d:h,o:''});L.atual='';L.pagina=''}
 else if(a==='comecar'){if(L.atual.trim()&&!confirm('Trocar o livro atual?'))return;L.atual=L.seguinte.splice(+k,1)[0];L.pagina=''}
 else if(a==='delSeg')L.seguinte.splice(+k,1);
 else if(a==='delEx')C.exercicios=C.exercicios.filter(q=>q.id!==k);
 else if(a==='delPer')C.periodos=C.periodos.filter(q=>q!==k);
 else if(a==='delCons'){C.consultas=C.consultas.filter(q=>q.id!==k);D.agenda=D.agenda.filter(q=>q.id!==k)}
 else if(a==='delExame')C.exames.splice(+k,1); else if(a==='delMed')C.meds.splice(+k,1);
 else if(a==='delApr')D.apr[b.dataset.l]=D.apr[b.dataset.l].filter(q=>q.id!==k);
 guardar();desenhar()});
document.addEventListener('input',e=>{const el=e.target,y=el.dataset.y;if(!y)return;const[t,k]=y.split(':'),C=D.corpo,L=D.lei,h=hoje();
 if(t==='c'){const x=dc(h);x[k]=el.value;if((k==='deitar'||k==='acordar')&&x.deitar&&x.acordar){const m=q=>{const[a,b]=q.split(':');return a*60+ +b};habito('s2',(m(x.acordar)-m(x.deitar)+1440)%1440>=480)}}
 else if(t==='marca'){const x=dc(h);x[k]=el.checked;habito('skin',['m0','m1','m2','n0','n1'].every(q=>x[q]))}
 else if(t==='feita'){el.checked?D.apr.feitas[k]=1:delete D.apr.feitas[k]}
 else if(t==='peso')el.value?C.peso[h.slice(0,7)]=el.value:delete C.peso[h.slice(0,7)];
 else if(t==='perg')C.perguntas=el.value; else if(t==='livro')L.atual=el.value; else if(t==='pagina')L.pagina=el.value;
 else if(t==='dev')dia(h).dev[k]=el.value; else if(t==='lido')L.lidos[+k].o=el.value;
 guardar()});
document.addEventListener('change',e=>{const y=e.target.dataset.y;if(!y)return;
 if(y.startsWith('carga:')){const x=D.corpo.exercicios.find(q=>q.id===y.slice(6)),v=e.target.value.trim(),h=hoje();if(x&&v){x.cargas=x.cargas.filter(q=>q.d!==h);x.cargas.push({d:h,v});guardar()}}
 if(/^(carga|c|marca|feita|peso):?/.test(y))setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('input,select,textarea'))desenhar()},60)});
document.addEventListener('submit',e=>{const f=e.target,z=f.dataset.z;if(!z)return;const q=Object.fromEntries(new FormData(f)),C=D.corpo;
 if(z==='ex')C.exercicios.push({id:uid(),n:q.n,g:q.g,cargas:[]});
 if(z==='cons'){const id=uid();C.consultas.push({id,n:q.n,d:q.d,h:q.h});D.agenda.push({id,t:q.n,hora:q.h,data:q.d})}
 if(z==='exame')C.exames.push(q.n); if(z==='med')C.meds.push(q.n); if(z==='livro')D.lei.seguinte.push(q.n);
 if(z==='apr')D.apr[f.dataset.l].push({id:uid(),t:q.t,d:hoje()});
 guardar();desenhar()});
desenhar();
