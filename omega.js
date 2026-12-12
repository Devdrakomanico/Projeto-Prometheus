/* D0.9 — fictional puzzle gate, not security or encryption. */
(function(g){
'use strict';
const entries=[
['OMEGA-001','As intenções',['P-001'],'','Qual era o codinome da operação conjunta?',['GENESIS','OPERACAO GENESIS'],'A finalidade pública não correspondia a todos os objetivos internos. Uma nota de supervisão exige que os registros de 2018 sejam preservados.'],
['OMEGA-002','Sob o gelo',['P-001','VHS-01'],'OMEGA-001','Identificador da estação, sem pontuação.',['BOREALIS07'],'As origens do material encontrado sob o gelo permanecem inconclusivas. O relatório contém páginas ausentes. Não há confirmação de origem extraterrestre.'],
['OMEGA-003','A traição',['P-003'],'OMEGA-002','Nome abreviado da síndrome de 2019.',['V19','SINDROME RESPIRATORIA V19'],'Um memorando interno registra uma ordem de silêncio após a perda de contato. A autoria e o alcance da ordem ainda precisam de confirmação.'],
['OMEGA-004','Diário do voluntário',['P-002'],'OMEGA-003','Identificador do voluntário de 2018.',['V04'],'Fragmento atribuído ao voluntário: “As pessoas atrás do vidro já não me chamam pelo nome.” A autenticidade deste diário é incerta.'],
['OMEGA-005','A última entrevista',['P-005','VHS-02'],'OMEGA-004','Identificador do paciente lúcido de 2025.',['0001','PACIENTE0001'],'O entrevistado afirma lembrar-se do passado. O registro não permite confirmar sua identidade ou explicar suas lembranças.'],
['OMEGA-006','O registro impossível',['P-004'],'OMEGA-005','Classificação da variante de 2023–2024.',['BETA','VARIANTE BETA'],'Uma anotação posterior associa a classificação X-99 a dados contraditórios. A natureza da entidade não foi determinada.'],
['OMEGA-007','A instalação desconhecida',['P-006'],'OMEGA-006','Sigla do conselho que perdeu capacidade de coordenação.',['CNU'],'Um pacote de dados menciona uma instalação fora do inventário. Coordenadas ausentes. Existência não confirmada.'],
['OMEGA-008','Sinais interceptados',['P-007','VHS-03'],'OMEGA-007','Complete a pergunta da última fita: existe alguém do outro __?',['LADO'],'Há uma resposta incompleta a uma chamada de emergência. Pode ser um sinal humano, uma repetição ou uma imitação.'],
['OMEGA-009','O encobrimento',['P-001','P-005'],'OMEGA-008','Designação da variante associada ao paciente 000.1.',['DELTA','VARIANTE DELTA'],'Ordens e registros contraditórios sugerem que parte das decisões foi ocultada. Nenhum documento isolado comprova quem ordenou tudo.'],
['OMEGA-010','O protocolo final',['P-008'],'OMEGA-009','Nome do nível restrito identificado no índice.',['OMEGA','NIVEL OMEGA'],'O terminal oferece três prioridades operacionais: preservar a verdade, procurar sobreviventes ou investigar a consciência dos infectados. Nenhuma confirma ainda o destino da humanidade.']
].map(([id,title,requires,previous,hint,answers,body])=>({id,title,requires,previous,hint,answers,body}));
const byId=id=>entries.find(e=>e.id===id);
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function sanitize(ids){const valid=new Set(Array.isArray(ids)?ids:[]);return entries.filter(e=>valid.has(e.id)).map(e=>e.id)}
const merge=(a,b)=>sanitize([...sanitize(a),...sanitize(b)]);
const priorities=[['truth','Preservar a verdade'],['survivors','Buscar sobreviventes'],['evolution','Investigar a consciência']];
const cleanChoice=v=>priorities.some(p=>p[0]===v)?v:'';
function eligibility(id,records,unlocked){const e=byId(id);if(!e)return 'invalid';if(unlocked.includes(id))return 'open';if(e.previous&&!unlocked.includes(e.previous))return 'previous';if(!e.requires.every(r=>records.includes(r)))return 'records';return 'ready'}
function solve(id,answer,records,unlocked){const status=eligibility(id,records,unlocked);if(status!=='ready')return {status,unlocked};if(!byId(id).answers.some(a=>norm(a)===norm(answer)))return {status:'wrong',unlocked};return {status:'solved',unlocked:merge(unlocked,[id])}}
function choose(value,unlocked){return unlocked.includes('OMEGA-010')?cleanChoice(value):''}
function mount(root,{get,onSolve,onChoose,readonly=false}){const esc=g.PrometheusArchive.escape;let selected='',last='',msg='';
root.innerHTML='<h2>NÍVEL ÔMEGA // ACESSO RESTRITO</h2><p data-o-count></p><div data-o-list class="omega-list"></div><section data-o-detail class="archive-detail" hidden></section><p data-o-status role="status"></p>';
const q=s=>root.querySelector(s);
function render(force=false){const c=get(),ids=sanitize(c.unlocked),records=c.records||[],choice=cleanChoice(c.choice);const key=[ids.join(','),records.join(','),selected,choice,c.active].join('|');if(!force&&key===last)return;last=key;q('[data-o-count]').textContent=ids.length+' / 10 arquivos confidenciais · '+(readonly?'acervo preservado':'autenticação fictícia');q('[data-o-list]').innerHTML=entries.map(e=>{const st=eligibility(e.id,records,ids);return '<button type="button" data-o-select="'+e.id+'" '+(selected===e.id?'aria-pressed="true"':'aria-pressed="false"')+'>'+e.id+' · '+(st==='open'?esc(e.title):st==='ready'&&!readonly?'CHAVE DISPONÍVEL':'BLOQUEADO')+'</button>'}).join('');
const detail=q('[data-o-detail]'),e=byId(selected);detail.hidden=!e;if(!e){detail.innerHTML='';return}const st=eligibility(e.id,records,ids);
detail.innerHTML='<small>'+e.id+'</small><h3>'+esc(st==='open'?e.title:'Registro confidencial')+'</h3>';
if(st==='open'){detail.innerHTML+='<p>'+esc(e.body)+'</p>';if(e.id==='OMEGA-010'){detail.innerHTML+='<p>Prioridade registrada: '+esc(priorities.find(p=>p[0]===choice)?.[1]||'Nenhuma')+'</p>';if(!readonly)detail.innerHTML+=priorities.map(([v,t])=>'<button type="button" data-o-choice="'+v+'" '+(!c.active?'disabled':'')+'>'+esc(t)+'</button>').join(' ');detail.innerHTML+='<p><small>A prioridade só determina o desfecho ao vencer a quinta noite. Consulte a galeria após a vitória.</small></p>'}}
else if(readonly){detail.innerHTML+='<p>Recupere este arquivo durante um turno normal e sobreviva.</p>'}
else if(st==='previous'){detail.innerHTML+='<p>Desbloqueie '+e.previous+' primeiro.</p>'}
else if(st==='records'){detail.innerHTML+='<p>Registros necessários: '+e.requires.filter(r=>!records.includes(r)).join(', ')+'</p>'}
else if(st==='ready'){detail.innerHTML+='<p>PISTA: '+esc(e.hint)+'</p><p><small>Consulte '+e.requires.join(' / ')+' no acervo.</small></p><form data-o-form><label>Chave de acesso <input name="answer" maxlength="80" autocomplete="off" '+(!c.active?'disabled':'')+'></label> <button type="submit" '+(!c.active?'disabled':'')+'>Autenticar</button></form>'}
q('[data-o-status]').textContent=msg;}
root.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.oSelect){selected=b.dataset.oSelect;msg='';render(true)}else if(b.dataset.oChoice&&!readonly){const c=get();if(!c.active)return;msg=onChoose(b.dataset.oChoice)?'Prioridade registrada nesta sessão.':'Escolha indisponível.';render(true)}});
root.addEventListener('submit',ev=>{if(!ev.target.matches('[data-o-form]'))return;ev.preventDefault();if(readonly||!get().active)return;const result=onSolve(selected,ev.target.elements.answer.value);msg=result==='solved'?'ACESSO CONCEDIDO // Registro recuperado.':result==='wrong'?'CHAVE INCORRETA // Consulte as pistas.':'Acesso indisponível.';if(result==='wrong'){q('[data-o-status]').textContent=msg;ev.target.elements.answer.select()}else render(true)});
return {render,reset(){selected='';last='';msg='';render(true)}};
}
g.PrometheusOmega=Object.freeze({entries,byId,norm,sanitize,merge,eligibility,solve,choose,cleanChoice,mount});
})(globalThis);
