/* D0.11 | Campaign profiles and local progression */
(function(g){
'use strict';
const all=['E-01','E-02','M-02','E-03','M-01','M-05'],events=['sabotage','silent','lucid','unknown'];
const nights=[
{number:1,title:'O Despertar',duration:480,enemies:all.slice(0,2),events:[],speed:.78,warning:1.25,damage:.65,energy:1,consumption:.85,brief:'2018. Aprenda a operar as portas e recuperar os primeiros registros da estação.'},
{number:2,title:'Eles Estão Aqui',duration:540,enemies:all.slice(0,4),events:[],speed:.90,warning:1.12,damage:.85,energy:1,consumption:.92,brief:'2019. O vazamento revela novas ameaças. Proteja também os dutos e observe os Reconstruídos.'},
{number:3,title:'A Guerra dos Mortos',duration:600,enemies:all,events:[],speed:1,warning:1,damage:1,energy:1,consumption:1,brief:'2023–2024. Os relatos Beta coincidem com ataques pesados. Use a isca e controle o ruído.'},
{number:4,title:'O Paciente 000.1',duration:660,enemies:all,events:events.slice(0,3),speed:1.08,warning:.95,damage:1,energy:.95,consumption:1.05,brief:'2025. Sabotagens e pedidos de acesso suspeitos. Uma voz afirma lembrar-se do gelo.'},
{number:5,title:'O Fim da Humanidade',duration:720,enemies:all,events,speed:1.16,warning:.88,damage:1,energy:.90,consumption:1.12,brief:'2026–2027. Todas as ameaças estão ativas. Recupere os últimos registros e decida sua prioridade Ômega.'},
{number:6,title:'Protocolo Ômega',duration:720,enemies:all,events,speed:1.30,warning:.78,damage:1.05,energy:.80,consumption:1.20,brief:'Turno secreto. Recursos reduzidos e aproximações mais frequentes. Desafio bônus independente dos três destinos.'}
];
const documentNight={'P-001':1,'P-002':1,'VHS-01':1,'P-003':2,'P-004':3,'P-005':4,'VHS-02':4,'P-006':5,'P-007':5,'P-008':5,'VHS-03':5};
function completed(raw){const set=new Set(Array.isArray(raw)?raw:[]);const result=[];for(let i=1;i<=6;i++){if(!set.has(i))break;result.push(i)}return result}
function canPlay(n,save={}){if(!Number.isInteger(n)||n<1||n>6)return false;const done=completed(save?.completedNights);return n===1||(n<=5?done.includes(n-1):done.includes(5)&&g.PrometheusOmega.sanitize(save?.omegaRecords).length===10)}
function next(save={}){for(let n=1;n<=6;n++)if(canPlay(n,save)&&!completed(save.completedNights).includes(n))return n;return 5}
function profile(n){return nights[(Number.isInteger(n)&&n>=1&&n<=6?n:1)-1]}
function recordAllowed(id,n){return !!documentNight[id]&&documentNight[id]<=n}
function enemy(def,n){const p=profile(n);return {...def,first:def.first/p.speed,step:def.step/p.speed,cool:def.cool/p.speed,warning:def.warning*p.warning,damage:Math.round(def.damage*p.damage)}}
function mergeChoices(a,b){const result=new Map();for(const x of [...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])]){if(typeof x==='string'&&/^(M-04:restored|M-03[ab]:(ignored|rejected)|X-00a:(respond|archive))$/.test(x))result.set(x.split(':')[0],x)}return [...result.values()]}
g.PrometheusCampaign=Object.freeze({nights,documentNight,completed,canPlay,next,profile,recordAllowed,enemy,mergeChoices});
})(globalThis);
