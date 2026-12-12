/* D0.8 — fictional archive, shared by the turn and the gallery. */
(function(g){
'use strict';
const docs=[
{id:'P-001',year:'2018',title:'Operação Gênesis',kind:'Relatório',at:0,cam:null,body:'A Federação de Vostrávia e a República Popular de Xianlong autorizaram uma operação conjunta na estação antártica Borealis-07. O material recebeu a designação VX-13. A finalidade declarada era ampliar a resistência humana. O conselho de supervisão foi excluído de parte dos registros.'},
{id:'P-002',year:'2018',title:'Registro do voluntário V-04',kind:'Prontuário',at:35,cam:'05',body:'O voluntário V-04 apresentou alterações incompatíveis com os resultados previstos. A equipe registrou mudanças de comportamento e suspendeu a observação pública. V-04 é um indivíduo distinto do paciente 000.1, registrado anos depois.'},
{id:'P-003',year:'2019',title:'O vazamento',kind:'Relatório',at:95,cam:null,body:'A perda de contato com parte da instalação precedeu os primeiros relatos da Síndrome Respiratória V-19. No universo fictício de Prometheus, os arquivos associam a crise ao projeto, mas parte da cadeia documental desapareceu. A população não conhecia a origem dos acontecimentos.'},
{id:'P-004',year:'2023–2024',title:'Variante Beta',kind:'Relatório militar',at:155,cam:'07',body:'Registros do conflito em Zorávia mencionam indivíduos que voltaram a se mover após a confirmação de morte. Os relatos descrevem reconstrução anômala e perda de identidade. A classificação Beta foi introduzida; as causas completas permaneceram sob sigilo.'},
{id:'P-005',year:'2025',title:'Paciente 000.1',kind:'Prontuário',at:235,cam:null,body:'Durante o conflito entre Ashalem e Mehristão, surgiu a variante Delta. O paciente 000.1 manteve consciência e memória segundo os depoimentos recuperados. Seu paradeiro não foi confirmado. Não confundir com V-04.'},
{id:'P-006',year:'2026',title:'O colapso',kind:'Comunicado',at:315,cam:'06',body:'As redes de comunicação, cadeias de abastecimento e instituições civis começaram a desaparecer. Columbia e Auriverde registraram interrupções sucessivas. A CNU perdeu a capacidade de coordenar uma resposta internacional.'},
{id:'P-007',year:'2027',title:'A última transmissão',kind:'Transcrição',at:405,cam:null,body:'As frequências de emergência repetem mensagens sem resposta. A estação Borealis-07 continua operando de forma isolada. Há sinais que podem indicar sobreviventes, mas sua autenticidade não foi estabelecida.'},
{id:'P-008',year:'2027',title:'Índice Ômega',kind:'Metadados',at:510,cam:null,body:'Dez entradas restritas foram identificadas: OMEGA-001 a OMEGA-010. Os conteúdos permanecem criptografados. O índice não revela a origem de X-99 nem confirma a autenticidade de 000.1. Acesso reservado ao próximo protocolo.'},
{id:'VHS-01',year:'2018',title:'A estação sob o gelo',kind:'VHS',at:60,cam:null,body:'Reconstituição visual legendada de um registro incompleto. Sem áudio recuperado.',frames:['BOREALIS-07 // REGISTRO DE CHEGADA','A estação permanece isolada. O projeto recebe autorização.','O acesso ao setor de observação é restrito.','FIM DO REGISTRO // trecho ausente']},
{id:'VHS-02',year:'2025',title:'Entrevista interrompida',kind:'VHS',at:280,cam:'05',body:'Reconstituição textual de um registro atribuído a 000.1. Autenticidade não verificada.',frames:['ARQUIVO DELTA // IDENTIDADE NÃO AUTENTICADA','ENTREVISTADOR: Você se lembra do seu nome?','VOZ: Lembro de antes. Lembro do gelo.','SINAL INTERROMPIDO // origem desconhecida']},
{id:'VHS-03',year:'2027',title:'Silêncio na frequência',kind:'VHS',at:455,cam:null,body:'Reconstituição de fragmentos da última transmissão. Não há confirmação de contato.',frames:['REDE DE EMERGÊNCIA // 2027','Alguma estação consegue nos ouvir?','Repetindo: existe alguém do outro lado?','SEM RESPOSTA // FIM DA FITA']}
];
const bestiary=[
['E-01','Febris','Aproximação gradual pelo oeste. Feche a porta ao receber o alerta.'],
['E-02','Deformados','Avanço pelo leste. A contenção sofre dano ao repelir a ameaça.'],
['E-03','Reconstruídos','Alternam rotas; observação com sinal estável atrasa a movimentação.'],
['M-01','Colossos','A contenção sofre dano pesado. A isca sonora pode desviar a entidade.'],
['M-02','Rastejantes','Utilizam dutos. Bloqueie temporariamente e preserve o ar.'],
['M-03','Silenciosos','Imitam sobreviventes. Verifique a credencial antes de autorizar acesso.'],
['M-04','Amalgamados','Sabotam câmeras. Restaure o canal ou aguarde.'],
['M-05','Bestiais','Reagem ao ruído virtual dos equipamentos. Silêncio ou contenção.'],
['X-00','Lúcidos','Comunicação aparentemente consciente. A identidade alegada de 000.1 permanece incerta.'],
['X-99','Desconhecido','Registros não autenticados. Natureza não estabelecida.']
];
const byId=id=>docs.find(d=>d.id===id);
function sanitize(ids){return [...new Set(Array.isArray(ids)?ids.filter(id=>!!byId(id)):[])]}
function available(d,seconds){return !!d&&Number.isFinite(seconds)&&seconds+1e-7>=d.at}
function recover(ids,id,seconds,source,cam=null){const d=byId(id);if(!available(d,seconds)||ids.includes(id)||(d.cam?(source!=='camera'||cam!==d.cam):source!=='terminal'))return ids;return [...ids,id]}
function merge(a,b){return sanitize([...sanitize(a),...sanitize(b)])}
function frame(id,elapsed){const d=byId(id);return d?.frames?d.frames[Math.min(d.frames.length-1,Math.max(0,Math.floor(elapsed/4)))]:''}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function list(ids,seconds=0,gallery=false,tab='all',night=6){const owned=sanitize(ids);return docs.filter(d=>tab==='all'||(tab==='vhs'?d.kind==='VHS':d.kind!=='VHS')).sort((a,b)=>parseInt(a.year)-parseInt(b.year)||a.at-b.at).map(d=>{const got=owned.includes(d.id),ready=!gallery&&available(d,seconds)&&(!g.PrometheusCampaign||g.PrometheusCampaign.recordAllowed(d.id,night));let msg=got?'RECUPERADO':ready?(d.cam?'RECUPERAR NA CAM '+d.cam:'DISPONÍVEL NO TERMINAL'):'BLOQUEADO';return '<article class="archive-card"><small>'+escape(d.id)+' // '+escape(d.year)+' · '+escape(d.kind)+'</small><h3>'+escape(got||ready?d.title:'Registro restrito')+'</h3><p>'+msg+'</p>'+(got?'<button type="button" data-record="'+d.id+'">Abrir</button>':ready&&!d.cam?'<button type="button" data-recover="'+d.id+'">Recuperar</button>':'')+'</article>'}).join('')}
function detail(id){const d=byId(id);return d?'<small>'+escape(d.id)+' // '+escape(d.year)+'</small><h3>'+escape(d.title)+'</h3><p>'+escape(d.body)+'</p>'+(d.frames?'<div class="vhs-frame" data-vhs-frame>'+escape(d.frames[0])+'</div><button type="button" data-play="'+d.id+'">Reproduzir fita</button> <button type="button" data-stop>Parar</button>':''):''}
g.PrometheusArchive=Object.freeze({docs,bestiary,byId,sanitize,available,recover,merge,frame,escape,list,detail});
})(globalThis);
