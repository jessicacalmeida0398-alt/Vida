'use strict';
(()=>{
const L=(tema,tipo,aprender,frases,praticar,sol)=>({tema,tipo,aprender,frases,praticar,sol});
const LIC={
'2027-01-26':L('Café e pedidos','Falar','Para pedir com educação usa <b>Can I have…, please?</b> Ainda mais delicado: <b>Could I have…?</b>',
 [['Can I have a coffee, please?','Pode dar-me um café, por favor?','quén ai rév a cófi, pliz'],['Could I have a tea with milk?','Podia dar-me um chá com leite?','cud ai rév a ti uid milk'],['Without sugar, please.','Sem açúcar, por favor.','uidáut xúga, pliz'],['How much is it?','Quanto é?','ráu match iz it'],['Can I pay by card?','Posso pagar com cartão?','quén ai pei bai card']],
 ['Pede um chá sem açúcar.','Pergunta o preço e se podes pagar com cartão.','Faz o pedido todo em voz alta, do “olá” ao “obrigada”.'],['Can I have a tea without sugar, please?','How much is it? Can I pay by card?','Hello! Can I have…, please? … Thank you!']),
'2027-01-28':L('Café e pedidos','Ler e escrever','<b>I’d like…</b> quer dizer “eu queria”. É <b>I would like</b> abreviado.',
 [['I’d like a sandwich, please.','Queria uma sandes, por favor.','aid láic a sénduidj, pliz'],['Anything else?','Mais alguma coisa?','énifing éls'],['That’s all, thank you.','É tudo, obrigada.','déts ól, ténquiu'],['To take away, please.','Para levar, por favor.','tu teic auei, pliz']],
 ['Lê o diálogo: “Hello, what would you like?” “I’d like a coffee, please.” “Anything else?” “No, that’s all.”','Escreve o mesmo diálogo, a pedir outra coisa.','Traduz: “Queria um bolo para levar.”'],['Atenção a <b>would like</b>: é a forma educada de “querer”.','Exemplo: I’d like a juice, please.','I’d like a cake to take away, please.']),
'2027-02-02':L('Família e amigas','Falar','<b>This is my…</b> apresenta alguém. Com ele usa-se <b>He is</b>, com ela <b>She is</b>.',
 [['This is my boyfriend.','Este é o meu namorado.','dis iz mai bóifrend'],['She is my best friend.','Ela é a minha melhor amiga.','xi iz mai bést frend'],['I live with my family.','Vivo com a minha família.','ai liv uid mai fémili'],['We see each other on weekends.','Vemo-nos aos fins de semana.','ui si itch áder on uíquendz'],['My cousin is getting married.','A minha prima vai casar.','mai cázan iz guéting mérid']],
 ['Apresenta a tua mãe.','Diz duas coisas sobre uma amiga, com “She is”.','Fala 1 minuto sobre a tua família.'],['This is my mum.','She is funny. She is very kind.','I live with… My best friend is…']),
'2027-02-04':L('Família e amigas','Ler e escrever','No presente, com <b>he/she</b>, o verbo ganha um <b>s</b>: I work → she work<b>s</b>.',
 [['My mum lives with us.','A minha mãe vive connosco.','mai mâm livz uid âs'],['He works a lot.','Ele trabalha muito.','ri uârks a lót'],['She likes series.','Ela gosta de séries.','xi láics síriz'],['I call my friend on Thursdays.','Ligo à minha amiga às quintas.','ai cól mai frend on fârzdeiz']],
 ['Completa: She ___ (like) coffee.','Completa: He ___ (work) on Saturdays.','Escreve 3 frases sobre alguém de quem gostas.'],['likes','works','Exemplo: She is my friend. She lives in… She likes…']),
'2027-02-09':L('Do que gosto','Falar','<b>I like</b> (gosto), <b>I love</b> (adoro), <b>I don’t like</b> (não gosto). Depois de um verbo, junta <b>-ing</b>.',
 [['I love watching series.','Adoro ver séries.','ai lâv uótching síriz'],['I like training after work.','Gosto de treinar depois do trabalho.','ai láic treining áfter uârk'],['I don’t like waking up late.','Não gosto de acordar tarde.','ai dount láic ueiquing âp leit'],['What do you like doing?','O que gostas de fazer?','uót du iú láic duing'],['My favourite is…','O meu preferido é…','mai feivrit iz']],
 ['Diz 3 coisas que adoras fazer.','Diz 1 coisa de que não gostas.','Responde em voz alta: What do you like doing?'],['I love… I love… I love…','I don’t like…','I like… because…']),
'2027-02-11':L('Do que gosto','Ler e escrever','<b>Because</b> (porque) serve para explicar. Torna as frases mais completas.',
 [['I like Sundays because I can rest.','Gosto de domingos porque posso descansar.','ai láic sândeiz bicóz ai quén rést'],['I love reading because it relaxes me.','Adoro ler porque me relaxa.','ai lâv riding bicóz it riláxiz mi'],['I don’t like rain.','Não gosto de chuva.','ai dount láic rein']],
 ['Completa: I like training because ___.','Escreve 3 gostos, cada um com “because”.','Traduz: “Adoro viajar porque aprendo coisas novas.”'],['Exemplo: it makes me feel strong.','Exemplo: I like coffee because it wakes me up.','I love travelling because I learn new things.']),
'2027-02-16':L('Comida e refeições','Falar','Para as refeições: <b>have breakfast</b> (pequeno-almoço), <b>have lunch</b> (almoçar), <b>have dinner</b> (jantar).',
 [['I have breakfast at quarter past eight.','Tomo o pequeno-almoço às 8h15.','ai rév bréqfâst ét cuórter pást eit'],['I usually have lunch at home.','Costumo almoçar em casa.','ai iújuali rév lântch ét roum'],['Can I see the menu, please?','Posso ver a ementa, por favor?','quén ai si da méniu, pliz'],['This is delicious.','Isto está delicioso.','dis iz dilíxâs'],['Could we have the bill?','Podia trazer a conta?','cud ui rév da bil']],
 ['Diz a que horas fazes as 3 refeições.','Faz de conta que estás num restaurante: pede a ementa e a conta.','Diz o teu prato preferido.'],['I have breakfast at… lunch at… dinner at eight.','Can I see the menu, please? … Could we have the bill?','My favourite dish is…']),
'2027-02-18':L('Comida e refeições','Ler e escrever','<b>Some</b> usa-se nas frases afirmativas e <b>any</b> nas negativas e perguntas.',
 [['I have some fruit.','Tenho alguma fruta.','ai rév sâm frut'],['I don’t have any milk.','Não tenho leite.','ai dount rév éni milk'],['Is there any water?','Há água?','iz der éni uóter'],['I need to buy some vegetables.','Preciso de comprar alguns legumes.','ai nid tu bai sâm védjtâbolz']],
 ['Completa: I don’t have ___ eggs.','Completa: I want ___ rice.','Escreve a tua lista de compras com “I need…”.'],['any','some','Exemplo: I need some bread and some fruit.']),
'2027-02-23':L('Rever','Falar','Hoje não há matéria nova. Vais juntar tudo numa apresentação tua.',
 [['My name is…','Chamo-me…','mai neim iz'],['I live with my family.','Vivo com a minha família.','ai liv uid mai fémili'],['I love watching series.','Adoro ver séries.','ai lâv uótching síriz'],['I’m learning English.','Estou a aprender inglês.','aim lârning ínglish']],
 ['Apresenta-te em voz alta durante 1 minuto.','Grava-te no telemóvel e ouve uma vez.','Repete e tenta não olhar.'],['Nome, família, gostos e um dia normal.','Repara só numa coisa a melhorar.','Guarda a gravação para comparar em março.']),
'2027-02-25':L('Rever','Ler e escrever','Vais escrever sobre ti com o que aprendeste: <b>because</b>, <b>I like</b>, o <b>s</b> de he/she.',
 [['I usually wake up at half past six.','Costumo acordar às 6h30.','ai iújuali ueic âp ét ráf pást sics'],['Then I read and I pray.','Depois leio e oro.','den ai rid énd ai prei'],['After work, I train.','Depois do trabalho, treino.','áfter uârk, ai trein']],
 ['Escreve 6 frases sobre um dia teu.','Sublinha os verbos.','Lê o texto em voz alta.'],['Exemplo: I wake up… I have… I go to work… I train… I have dinner… I sleep…','wake, have, go, train, sleep','Guarda o texto: é o teu primeiro em inglês!'])};
const DICAS=['Séries em degraus: legendas em português, depois em inglês e, por fim, sem legendas.','Vê 10 minutos de um episódio que já conheces, com áudio e legendas em inglês.','Escolhe uma frase da série, pausa e repete como a personagem.','No caminho para o trabalho, ouve o mesmo áudio 2 ou 3 dias seguidos.','Põe o telemóvel em inglês quando já te sentires à vontade.','Aponta no máximo 3 palavras novas por dia.','Fala sozinha: descreve o que estás a fazer, em inglês.'];
const curto=d=>data(d).getDate()+' de '+MES[data(d).getMonth()].toLowerCase();
function vLicao(d){const q=LIC[d],n=Object.keys(LIC).indexOf(d),feita=D.apr.feitas['lic-'+d];
 return cab(DIA[dow(data(d))-1]+', '+curto(d),'Lição '+(n+1))+`<button class="cheio" data-u="fecharlic">‹ Voltar</button>`
 +`<div class="card"><h2>${q.tema} · ${q.tipo}</h2><div class="nota">25 minutos</div></div>`
 +`<div class="card"><h2>1. Aprender · 5 min</h2><div>${q.aprender}</div></div>`
 +`<div class="card"><h2>2. Ouvir e repetir · 8 min</h2>${q.frases.map(([en,pt,dz])=>`<div class="sep"><div class="linha"><b style="flex:1">${en}</b><button data-u="ouvir" data-t="${esc(en)}">▶ Ouvir</button></div><div>${pt}</div><div class="nota">Diz-se: <i>${dz}</i></div></div>`).join('')}</div>`
 +`<div class="card"><h2>3. Praticar · 10 min</h2>${q.praticar.map((p,i)=>`<div class="sep">${i+1}. ${p}</div>`).join('')}<details data-sec="sol"><summary>Ver soluções</summary><div>${q.sol.map((p,i)=>`<div>${i+1}. ${p}</div>`).join('')}</div></details></div>`
 +`<div class="card"><h2>4. Guardar · 2 min</h2><label>A frase mais útil de hoje<textarea rows="2" data-ui="frase" data-k="${d}">${esc((D.apr.frases||{})[d])}</textarea></label><button class="${feita?'on':'cheio'}" data-u="licfeita" data-k="${d}">${feita?'Lição feita ✓':'Feito'}</button></div>`
 +`<div class="card"><h2>Dica</h2><div>${DICAS[n%DICAS.length]}</div></div>`}
const LER=['Lê 10 páginas, sem telemóvel por perto.','Sublinha ou aponta uma frase que te ficou.','Pergunta-te: o que posso usar disto na minha vida?','Escreve a resposta em 2 linhas, em “O que aprendi”.'];
const hojeAntes=vHoje;
vHoje=()=>{if(V.licao)return vLicao(V.licao);let h=hojeAntes();const d=mais();
 const extra=LIC[d]?`<button class="cheio" data-u="licao" data-k="${d}">Abrir a lição de hoje · ${LIC[d].tema}</button>`:estudoEm(d)==='ler'?`<details data-sec="guia"><summary>Guia da leitura de hoje<small>4 passos, 25 minutos</small></summary><div>${LER.map((q,i)=>`<div>${i+1}. ${q}</div>`).join('')}</div></details>`:'';
 const i=h.indexOf('<div class="card">');return i<0?h:h.slice(0,i)+extra+h.slice(i)};
const mais=()=>iso(soma(data(hoje()),V.off||0));
const aprAntes=vAprender;
vAprender=()=>{if(V.licao)return vLicao(V.licao);let h=aprAntes();if((V.tab.apr||'lin')!=='lin')return h;
 const lista=`<details data-sec="lics" open><summary>As minhas lições<small>25 de janeiro a 28 de fevereiro</small></summary><div>${Object.entries(LIC).map(([d,q],n)=>`<button data-u="licao" data-k="${d}">${D.apr.feitas['lic-'+d]?'✓ ':''}Lição ${n+1} · ${curto(d)} · ${q.tema}</button>`).join('')}</div></details>`
  +`<details data-sec="dicas"><summary>Dicas para aprender<small>Séries, caminho e telemóvel</small></summary><div>${DICAS.map(q=>`<div class="sep">${q}</div>`).join('')}</div></details>`;
 const i=h.indexOf('<details'),j=h.indexOf('<div class="card">');const a=iso(segunda(data(hoje()))),b=iso(soma(data(a),6));
 const sem=Object.entries(LIC).filter(([d])=>d>=a&&d<=b);
 const topo=sem.length?`<div class="card"><h2>Esta semana · ${sem[0][1].tema}</h2>${sem.map(([d,q])=>`<button class="cheio" data-u="licao" data-k="${d}">${D.apr.feitas['lic-'+d]?'✓ ':''}${DIA[dow(data(d))-1]}, ${curto(d)} · ${q.tipo}</button>`).join('')}</div>`:h.slice(j,i);
 return h.slice(0,j)+topo+lista+h.slice(i)};
const passosDantes=passos;
passos=t=>{const q=t==='ing'&&LIC[mais()];return q?{tema:q.tema,passos:['Carrega em “Abrir a lição de hoje”, no topo'],extra:''}:passosDantes(t)};
function falar(t){const s=window.speechSynthesis;const v=s&&s.getVoices().filter(q=>q.localService&&/^en/i.test(q.lang));
 if(!v||!v.length)return alert('Este aparelho ainda não tem uma voz em inglês disponível. Tenta outra vez daqui a uns segundos.');
 s.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v.find(q=>q.lang==='en-GB')||v[0];u.lang=u.voice.lang;u.rate=.85;s.speak(u)}
if(window.speechSynthesis)speechSynthesis.getVoices();
document.addEventListener('click',e=>{if(e.target.closest('[data-a="aba"],[data-a="sub"],[data-u="tab"]')){if(V.licao){V.licao='';desenhar()}return}
 const b=e.target.closest('[data-u]');if(!b)return;const a=b.dataset.u,k=b.dataset.k;
 if(a==='ouvir')return falar(b.dataset.t);
 if(a==='licao'){V.licao=k;V.abertos={};desenhar();return scrollTo(0,0)}
 if(a==='fecharlic'){V.licao='';V.abertos={};desenhar();return scrollTo(0,0)}
 if(a==='licfeita'){const on=!D.apr.feitas['lic-'+k];on?D.apr.feitas['lic-'+k]=1:delete D.apr.feitas['lic-'+k];
  if(k===hoje()){on?D.plano.estudo[k]=1:delete D.plano.estudo[k];if(D.habitos.some(h=>h.id==='ing')){const x=dia(k);on?x.h.ing=1:delete x.h.ing}}
  guardar();desenhar()}});
document.addEventListener('input',e=>{if(e.target.dataset.ui!=='frase')return;D.apr.frases=D.apr.frases||{};D.apr.frases[e.target.dataset.k]=e.target.value;guardar()});
arrumar();desenhar();
})();
