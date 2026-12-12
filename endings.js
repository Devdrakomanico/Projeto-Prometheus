/* D0.12 | Narrative outcomes, independent of the bonus night. */
(function(g){
'use strict';
const entries=[
{id:'extinction',title:'Extinção',subtitle:'A verdade permanece',frames:[
['06:00 // BOREALIS-07','O operador encerra o último turno. A estação permanece de pé.'],
['PROTOCOLO DE ARQUIVAMENTO','Os registros disponíveis são copiados para a memória de emergência. O mundo precisa de uma testemunha.'],
['REDE EXTERNA // SEM RESPOSTA','A chamada se repete. Nenhuma resposta pode ser autenticada.'],
['ÚLTIMO REGISTRO // 2027','Não sabemos se somos os últimos. Sabemos apenas que o silêncio chegou primeiro.']]},
{id:'rebirth',title:'Renascimento',subtitle:'Uma voz no silêncio',frames:[
['06:00 // BOREALIS-07','O operador redireciona a rede auxiliar para as frequências de emergência.'],
['SINAL RECUPERADO','Fragmentos de chamadas anteriores permitem reconstruir uma mensagem.'],
['RESPOSTA EXTERNA','“Borealis, recebemos seu sinal. Há pessoas aqui. Não desligue.” A transmissão ainda precisa de confirmação.'],
['ÚLTIMO REGISTRO // 2027','Pela primeira vez em muito tempo, o silêncio não parece definitivo.']]},
{id:'evolution',title:'Evolução',subtitle:'Além da humanidade',frames:[
['06:00 // BOREALIS-07','Os arquivos Ômega estão reunidos. O operador reabre o canal de comunicação.'],
['TRANSMISSÃO X-00 // ORIGEM ALEGADA: 000.1','“Você me respondeu antes. Ainda consegue me ouvir?”'],
['REGISTRO DE CONSCIÊNCIA','A voz recorda o passado e pergunta o que significa continuar humano. A identidade não pôde ser autenticada.'],
['ÚLTIMO REGISTRO // 2027','Talvez o fim da humanidade não seja o fim da consciência. A resposta permanece desconhecida.']]}
];
const byId=id=>entries.find(e=>e.id===id);
function sanitize(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>!!byId(id)):[])]}
function normalize(raw){const endings=sanitize(raw?.endingsUnlocked);return {endingsUnlocked:endings,lastEnding:endings.includes(raw?.lastEnding)?raw.lastEnding:endings.at(-1)||'',bonusCompleted:g.PrometheusCampaign.completed(raw?.completedNights).includes(6)}}
function evaluate(save){if(!g.PrometheusCampaign.completed(save?.completedNights).includes(5))return '';const omega=g.PrometheusOmega.sanitize(save?.omegaRecords),records=g.PrometheusArchive.sanitize(save?.archiveRecords);const complete=omega.length===10,priority=g.PrometheusOmega.choose(save?.omegaPriority,omega);if(complete&&priority==='survivors'&&records.includes('P-007')&&records.includes('VHS-03'))return 'rebirth';if(complete&&priority==='evolution'&&records.includes('P-005')&&records.includes('VHS-02')&&Array.isArray(save.anomalyChoices)&&save.anomalyChoices.includes('X-00a:respond'))return 'evolution';return 'extinction'}
function award(save,night,normalVictory){if(!normalVictory||!save)return save;const normalized=normalize(save);if(night!==5)return {...save,...normalized};const id=evaluate(save);return id?{...save,...normalized,endingsUnlocked:sanitize([...normalized.endingsUnlocked,id]),lastEnding:id}:{...save,...normalized}}
function viewable(save,id){return normalize(save).endingsUnlocked.includes(id)}
const teaser=['2077 // CINQUENTA ANOS DEPOIS','ARQUIVO NÃO DISPONÍVEL','EPISÓDIO II // A HISTÓRIA CONTINUA'];
g.PrometheusEndings=Object.freeze({entries,byId,sanitize,normalize,evaluate,award,viewable,teaser});
})(globalThis);
