# Projeto Prometheus
## Episódio I | O Fim da Humanidade
**Beta 0.1.2 | A Estação Borealis**

Jogo de ficção survival/analog horror em navegador, com cinco noites de sobrevivência e investigação na estação Borealis-07, em 2027. HTML, CSS e JavaScript sem dependências externas; publicação futura via GitHub Pages.

## Executar
No Windows, execute `INICIAR.bat` na pasta extraída (Python 3 necessário) e mantenha a janela aberta; endereço http://127.0.0.1:8765/. Alternativamente, na raiz: `python -m http.server 8765 --bind 127.0.0.1`. Use sempre o mesmo endereço e porta para preservar o armazenamento local. Evite abrir index.html diretamente por file://, pois fetch e compartilhamento de progresso entre páginas podem falhar. O menu D0.2 oferece introdução em quatro registros textuais, seleção de noites, briefing, créditos, configurações e diagnóstico. Cinco noites sequenciais e uma noite secreta são acessíveis pelos briefings do menu, com ameaças, recursos e investigação progressivos. O menu Arquivos recuperados abre a galeria permanente; Os três destinos abre a galeria de desfechos.

## Salvamento e acessibilidade
Dados locais versionados em `prometheus.ep1.v1`. Continuar é liberado ao concluir ou pular a introdução. Nova investigação reinicia o progresso mediante confirmação quando a introdução foi concluída, preservando preferências. CRT, redução de movimento, volumes e legendas de efeitos funcionam; a opção de sustos suaviza o som de derrota. O menu tem fallback gráfico quando o pacote não foi extraído. A conclusão normal de uma noite registra `completedNights` e libera a próxima conforme as regras da campanha; indicadores legados dos protótipos são mantidos por compatibilidade, sem conceder vitórias retroativas. D0.7 acrescenta `anomalyPrototypeCompleted` e `anomalyChoices` ao concluir um turno normal. D0.8 acrescenta `archiveRecords` e `archivePrototypeCompleted`; nova investigação limpa os registros de progresso, acervo e escolhas, incluindo `omegaRecords`, `omegaPriority`, `endingsUnlocked`, `lastEnding` e `bonusCompleted`.

## Validação D0.2
Sintaxe JavaScript, normalização de salvamentos e oito verificações de navegação/persistência com DOM e armazenamento simulados passaram. Teste visual e execução em navegador real continuam pendentes.

## D0.3: turno operacional
- `operator.html`: escritório fixo, HUD, portas animadas, iluminação, relógio 00:00–06:00 e tela de conclusão.
- Duração padrão 600 segundos; modo teste de 30 segundos não salva progresso. Pausa manual e ao ocultar aba, reinício e atalhos A/D/L/Esc.
- Sem ameaças, consumo de energia ou danos nesta versão: indicadores marcados como demonstrativos.
- Arte local opcional; fallback SVG e camadas provisórias. Alinhamento definitivo das portas com a fotografia ainda pendente.
- 11 testes de lógica e 12 testes de interação com DOM simulado passaram, além da validação sintática. Teste visual em navegador real ainda pendente.

## D0.4: vigilância
- Abra ou recolha o monitor com C ou pelo botão da central. Selecione CAM 01–07 pelo mapa, pelos botões ou pelas teclas 1–7. V alterna o filtro de visão noturna.
- O turno continua enquanto o monitor está aberto; portas e iluminação são operadas na central. Esc pausa o relógio e o monitor. Reiniciar restaura CAM 01 e desativa o filtro.
- O mapa usa as conexões da configuração do episódio. As sete câmeras possuem esquemas gráficos próprios e carregam imagens locais quando presentes. CAM 07 ainda não possui fotografia. As imagens são registros de referência, não vídeo ao vivo.
- Transição de 0,55 s e interferência simulada de 2 s a cada 45 s de turno, sem flashes rápidos. Parâmetros iniciais documentados na configuração; implementação ainda usa constantes equivalentes no código.
- 13 verificações de lógica e 20 de interação com DOM e armazenamento simulados passaram; sintaxe validada. Teste visual em navegador real pendente. Sem inimigos, falhas reais de equipamento ou consumo elétrico até os blocos seguintes.

## D0.5: recursos de sobrevivência
- Energia, ar e integridade agora são estados reais, iniciados em 100%. Portas fechadas, iluminação, monitor, visão noturna e duto bloqueado aumentam consumo.
- B bloqueia/libera o duto; bloquear reduz ar, liberar com energia recupera ar. G reinicia o gerador quando energia é de até 70%, uma vez por turno. O ciclo de 8 segundos de referência desliga equipamentos e abre portas; ao concluir recupera até 35 pontos de energia (limitado a 100%).
- Apagão derruba câmeras, abre portas e reduz integridade e ar. Sem recuperação em 20 segundos de referência, ou ao esgotar ar/integridade, o turno falha. Alertas visuais ativos; áudio ainda pendente.
- Modo teste de 30 s escala os recursos em relação ao turno de 600 s e não salva conclusão. Pausa interrompe também consumo e reinício. A derrota não desbloqueia noites.
- 20 verificações de lógica e 20 de interação simulada passaram. Validação sintática concluída; teste visual em navegador real e calibração de dificuldade pendentes. Os valores de equilíbrio estão documentados no JSON, mas ainda são constantes equivalentes no código. Infectados ainda não implementados.

## D0.6: inteligência dos infectados
- Quatro ameaças com estados de espera, movimentação, aproximação e recuo, rotas conectadas às câmeras, tempo de reação e ataques repetidos.
- E-01 Febril aproxima-se pelo oeste; E-02 Deformado pelo leste, causando 9 pontos de dano à integridade quando repelido; M-02 Rastejante usa o duto; E-03 Reconstruído alterna entradas e pode ser atrasado por observação em sinal estável, até 8 segundos por nó.
- Alertas textuais e indicadores de entrada, silhuetas esquemáticas no CCTV e identificação em sinal estável. Defenda com A/D/B após recolher o monitor. Sem defesa, invasão encerra o turno.
- As ameaças avançam durante monitoramento e reinicialização do gerador; pausas congelam IA e recursos. Modo teste agora dura 120 s, sem salvar vitória. Turno normal de 600 s.
- 18 verificações de lógica, 12 de interação em DOM simulado e 3 simulações completas com passos de 0,2/0,5/1 s aprovadas. Nas três simulações, 13 aproximações repelidas, energia final ~63%, integridade 64%, ar 100%, usando defesas sob demanda e luz desligada. Não equivale a teste humano.
- IA determinística, silhuetas provisórias, equilíbrio e validação em navegador real pendentes. D0.7 acrescentará anomalias. Campanha completa e dificuldade progressiva ficam para D0.11.

## D0.7: anomalias e terror psicológico
- M-01 Colosso: rota depósito/oeste; contenção causa 18 pontos de dano, ou desvie com H durante a aproximação (5 pontos de energia e 8 segundos de ruído elevado).
- M-05 Bestial: reage ao ruído de equipamentos e isca, avança 1,6x em ruído alto. Silêncio ou porta oeste repelem; porta causa 4 pontos de dano. O ruído é uma variável simulada, não captura microfone.
- M-03 Silencioso: solicita acesso pelo rádio, credencial revogada após verificação. Negar ou ignorar é seguro; autorizar provoca derrota. X-00: mensagem de origem alegada 000.1, responder ou arquivar registra a escolha, sem definir finais.
- M-04 Amalgamado: sabotagem temporária de CAM 02/05, sem silhuetas visíveis no canal afetado. Restaure no monitor por 2 pontos de energia ou aguarde 28 segundos de referência. X-99: pacote falso de segurança na CAM 05, explicitamente não autenticado, sem ocultar alertas reais.
- Agenda e rotas determinísticas no protótipo. Eventos, ruído e IA pausam com o turno. Reinício limpa escolhas da sessão; vitória normal salva escolhas; teste acelerado não salva. Áudio, artes definitivas, narrativa dos finais e demais noites pendentes.
- 29 verificações de lógica, 20 de interação com DOM simulado, 1 de normalização de salvamento e 3 simulações completas aprovadas. Estratégia automatizada: 17 aproximações repelidas, energia final ~53%, integridade 64%, ar 100%. Teste humano em navegador real e dificuldade ainda pendentes.

## D0.8: investigação
- `archive.js` contém 8 documentos fictícios de 2018–2027, 3 fitas reconstituídas em quadros legendados, e o bestiário de 10 classificações. Cronologia ordenada por ano. V-04 e 000.1 são distintos; origem X-99 permanece desconhecida.
- Durante o turno, F abre/fecha o terminal; o relógio e ameaças continuam ativos. Capturas locais exigem terminal aberto; quatro registros remotos exigem a câmera indicada e sinal estável. Registros tornam-se disponíveis com o avanço da noite e não expiram. Defesas permanecem operáveis enquanto se lê o terminal; abrir o monitor fecha os arquivos.
- Vitória normal preserva registros, combinando novos IDs com o acervo anterior. Derrota, reinício e teste acelerado não persistem as descobertas da sessão. `archive.html` oferece galeria fora do turno, com cronologia, documentos, fitas legendadas e bestiário sem relógio. Bestiário é briefing acessível desde o início.
- Índice Ômega lista as dez entradas, sem acesso aos conteúdos até D0.9. VHS são reconstituições textuais animadas, não vídeos históricos nem gravações de voz. Arte original e áudio ainda não integrados.
- 12 verificações de catálogo, 15 de lógica de integração, 18 de interação em DOM simulado, 1 de normalização e 1 de ordenação aprovadas; 1 simulação integrada concluiu 11/11 registros e 17 aproximações repelidas, ~52,7% energia, 64% integridade e 100% ar. Não é teste humano. Validação visual em navegador real e balanceamento pendentes.

## D0.9: Nível Ômega
- `omega.js` contém 10 arquivos ficcionais, de OMEGA-001 a OMEGA-010. Aba Nível Ômega do terminal (F), com enigmas sequenciais, pré-requisitos de registros comuns, pistas e respostas tolerantes a acentos, espaços e pontuação. Respostas erradas não consomem energia adicional nem desbloqueiam conteúdo; o turno continua.
- Ao liberar OMEGA-010, escolha uma prioridade: preservar a verdade, buscar sobreviventes ou investigar a consciência. São dados preparatórios para D0.12, não finais implementados. Nenhuma confirmação de origem X-99 ou autenticidade de 000.1.
- Novos arquivos e prioridade são preservados apenas após vitória normal; mesclagem com acervo anterior, sem duplicação. Modo acelerado e derrota não alteram progresso. Galeria permanente permite consultar arquivos Ômega já preservados, sem resolver novos enigmas.
- Autenticação é mecânica ficcional em JavaScript cliente, não criptografia real. Atalhos de gameplay não capturam letras digitadas no campo de resposta.
- 21 verificações do catálogo, 14 de integração, 9 de interface simulada, 2 de normalização de salvamento e 1 simulação completa aprovadas (47 verificações). Simulação automatizada: 11/11 registros comuns, 10/10 Ômega, prioridade buscar sobreviventes, 17 aproximações repelidas, energia ~52,7%, integridade 64%, ar 100%. Não equivale a teste humano de enigmas.
- Áudio, arte definitiva, teste visual em navegador real, campanha e finais pendentes. Os documentos incluem alegações e fragmentos não autenticados; novas revelações canônicas ficam reservadas.

## D0.10: Ecos do Fim
- `audio.js`: síntese original via Web Audio API, sem arquivos externos; ambiente tonal com intensidade dependente de ameaças, energia e silêncio operacional. Sons procedurais de portas, dutos, passos, impactos, isca, gerador, apagão, rádio, câmeras, alarmes, arquivos, vitória, derrota e VHS.
- Mixagem independente de volume geral, música/ambiente e efeitos. Panorâmica estéreo esquerda/direita quando disponível. Legendas opcionais de efeitos e alertas essenciais preservados. Desativar sustos suaviza o áudio da derrota.
- Ative o áudio explicitamente no turno; a falta de suporte ou bloqueio de reprodução não impede jogar. Configurações oferecem teste sonoro. Introdução e rádio permitem leitura sintética opcional em português, dependente das vozes disponíveis no navegador; não são gravações de atores.
- Fitas recebem ruído procedural na reprodução, inclusive na galeria. Pausa, aba oculta, reinício e saída interrompem/mutam áudio e fala conforme o contexto. Sem captura de microfone.
- 13 verificações de regras/fallback/eventos, 15 verificações de mixagem com API simulada, 11 de integração do turno com DOM e áudio simulados: 39 aprovadas. Sintaxe validada nos scripts alterados. Não houve audição real, medição acústica, teste humano ou validação de vozes no navegador. Trilha musical composta, dublagem gravada, arte definitiva, campanha e finais ainda pendentes.

## D0.11: Cinco Noites
- `campaign.js` é a fonte dos perfis: O Despertar (8 min; Febril/Deformado), Eles Estão Aqui (9 min; inclui Rastejante/Reconstruído), A Guerra dos Mortos (10 min; inclui Colosso/Bestial), O Paciente 000.1 (11 min; inclui sabotagem, Silencioso e Lúcido), O Fim da Humanidade (12 min; todas as ameaças e X-99), Protocolo Ômega (12 min; bônus).
- Progressão sequencial por vitórias normais. A sexta noite exige cinco vitórias e 10 arquivos Ômega preservados. Seleção, repetição, briefing e próxima noite integrados. Acesso direto a noite bloqueada usa a próxima disponível. Modo teste de 120 s não libera noites nem preserva arquivos.
- Registros comuns aparecem a partir de sua noite histórica; os anteriores permanecem recuperáveis em noites seguintes. Acervo prévio e escolhas são preservados; decisões de rádio são mescladas por identificador, com a última escolha registrada. Progresso de protótipos não equivale a vitória de campanha. Nova investigação limpa progresso, preserva configurações.
- Perfis ajustam frequência de inimigos, janelas de reação, dano, energia inicial e consumo. Todos os parâmetros são provisórios; IA continua determinística. Noite 5 encerra o turno, mas não apresenta final narrativo até D0.12.
- 15 verificações de campanha, 26 do operador, 5 de normalização, 4 de disponibilidade de arquivos e 10 de menu simulado aprovadas. Seis simulações sequenciais de turno foram vencidas, com todos os 11 registros comuns e 10 Ômega preservados até a noite 5. Noite 6: 23 aproximações repelidas, 57,9% energia após reserva do gerador, 55% integridade, 100% ar. Total: 66 verificações/simulações. Estratégia automatizada não equivale a teste humano; dificuldade e apresentação ainda precisam de validação.
- Finais Extinção, Renascimento e Evolução, arte definitiva, publicação GitHub Pages e validação humana pendentes.

## D0.12: Os Três Destinos
- `endings.js` decide o desfecho ao concluir normalmente a quinta noite. Extinção é o padrão (prioridade verdade ou requisitos alternativos incompletos); Renascimento exige 10 Ômega, prioridade buscar sobreviventes, P-007 e VHS-03; Evolução exige 10 Ômega, prioridade investigar consciência, P-005, VHS-02 e resposta registrada à transmissão X-00a. Uma vitória na quinta noite após mudar escolhas pode conquistar outro final sem apagar os anteriores.
- `endings.html` apresenta a galeria de três destinos, quatro quadros legendados por final, reprodução manual ou automática, áudio procedural e narração sintética opcionais, créditos e teaser de 2077. Apenas destinos conquistados são exibidos. O sexto turno é independente; registra conquista bônus sem alterar o último final. Derrota e teste acelerado não concedem finais.
- Salvamentos anteriores preservam arquivos e vitórias, mas exigem nova vitória na quinta noite para conquistar um destino. Nenhum final é declarado canônico; teaser não define os acontecimentos do Episódio II.
- 20 verificações de regras, 10 de integração de vitória, 5 de normalização e 12 da galeria simulada aprovadas. Quatro simulações completas a partir de um salvamento de teste com quatro vitórias: quinta noite três vezes (Renascimento, Evolução, Extinção), seguida da sexta; três destinos preservados, 21 registros, bônus concluído. Total: 51 verificações/simulações. Não houve teste humano nem validação visual/acústica real.
- Fase D0.1–D0.12 implementada. Próxima fase: Beta 0.1, integração das artes, teste em navegador real, auditoria de interface, regressões e equilíbrio. GitHub Pages ainda não publicado.

## Beta 0.1.1: HUD Total
- `hud.css` reorganiza menu e partida em viewport fixo: menu de duas colunas, oito opções em grade; seleção de noites 3x2 no desktop, cards resumidos e briefing separado; tela operacional em grid vertical com HUD de quatro recursos, sala flexível e painel lateral de oito ações.
- Portas, luz, duto, monitor, arquivos, gerador e isca permanecem no painel lateral, com status e atalhos. Câmeras e arquivos ocupam a área central; terminal tem rolagem interna, não empurra a página. Rádio e anomalias ficam em área lateral com overflow próprio. Alertas de ameaça e recursos ficam em faixa inferior; ajuda e briefing acessíveis em Atalhos / missão. Pausa, teste, reinício, áudio e menu no cabeçalho.
- Corrigido ID duplicado `light` do gradiente SVG e botão de iluminação. Foco da tela de vitória não é mais forçado a cada renderização se o usuário já está em um controle da sobreposição.
- `INICIAR.bat` inicia servidor local ligado apenas a 127.0.0.1:8765. Requer Python 3; não testado em Windows. A tela identifica abertura por file:// quando a configuração falha. O armazenamento é por origem do navegador; progresso de file:// ou porta antiga não migra automaticamente.
- 12 verificações estruturais/sintáticas, 6 de navegação simulada e 13 de interação HUD simulada aprovadas (31). Alvos de viewport: 1366x768, 1600x900, 1920x1080, com adaptação compacta; medições visuais reais ainda pendentes, pois o ambiente de testes não conseguiu baixar o repositório para o Chromium local. Em telas pequenas, rolagem interna pode ser necessária. Arte e proporção da cena ainda provisórias; não altera mecânicas nem regras de progressão.
- Próximo: testar em navegador real, ajustar proporções e integrar artes. Galeria de arquivos e finais fora do turno ainda usam seus layouts anteriores, com rolagem permitida.

## Beta 0.1.2: A Estação Borealis
- Seleção visual das 147 artes originais: central, corredor leste, corredor oeste, ventilação, gerador, laboratório e exterior. Sete WebP efetivamente publicados em main, 419.300 bytes no total, hashes Git conferidos após publicação. Manifesto em `assets/gameplay/borealis-manifest.json`. Não é necessário baixar um pacote separado.
- A central usa uma única base de 1280x720, enquadrada em 16:9 sem deformação. Máscaras independentes simulam portas abertas sobre a foto; portas fechadas usam a própria fotografia, com indicadores de estado e ameaça. Alinhamento aproximado, sem animações fotográficas de abertura. Efeitos de luz/apagão e HUD preservados.
- CAM 01–06 usam imagens de ambiente; alguns registros foram recortados para reduzir inscrições antigas. CAM 07 (depósito) permanece esquemática, por falta de arte específica. Silhuetas dinâmicas dos inimigos continuam provisórias; próxima fase visual. As cenas não são vídeo ao vivo.
- Carregamento sob demanda, fallback por arquivo, proteção contra callbacks de câmeras antigas, caminhos locais mesmo se fetch da configuração falhar. Menu e briefing exibem a central.
- 7 verificações estruturais, 15 interações de estado simuladas e 7 verificações de integridade de arquivos aprovadas. Teste isolado das regras de enquadramento no Chromium passou em 1366x640, 1366x768, 1600x900 e 1920x1080 (proporção 16:9, cena contida, sem scroll externo no protótipo de teste, estados de porta e monitor). Não é teste do jogo completo; download do repositório para o navegador local indisponível. Validação humana de gameplay e artes restantes pendentes.

## Assets
Extraia a pasta assets/ do pacote Prometheus_D01_Assets.zip na raiz. O manifesto identifica as imagens e os nomes originais. Os binários não estão neste checkpoint. Não carregar todo o acervo no início; usar carregamento sob demanda. Arte base fixa; portas, luzes e efeitos em camadas. Imagens com datas impressas são referências, não feeds em tempo real.

## Cânone
Universo fictício, sem associação factual com pandemias ou países reais. 2018: projeto na Borealis-07, cooperação Vostrávia/Xianlong. 2019: vazamento e Síndrome V-19. 2023: incidente Beta. 2025: conflito Ashalem/Mehristão e paciente 000.1, variante Delta. 2026–2027: colapso e última transmissão. Episódio II: 2077, reservado. Origem da X-99 não confirmada. Datas e símbolos divergentes em artes não são canônicos. Não adotar origem extraterrestre sem aprovação.

## Roadmap
D0.1 estrutura e dados; D0.2 menu e configurações; D0.3 escritório e relógio; D0.4 câmeras; D0.5 energia e contenção; D0.6 IA; D0.7 anomalias; D0.8 arquivos; D0.9 enigmas; D0.10 áudio; D0.11 campanha; D0.12 finais. Beta e RC antes da publicação.
Cinco noites de 8–12 min (provisório), sexta bônus. Finais Extinção, Renascimento e Evolução. Nenhum final canônico definido para o segundo episódio.

## Pendências
Revisão de arte e cronologia, depósito CAM 07, camadas de portas abertas, representação E-03 (usar prancha), validação acústica e visual, acessibilidade, testes humanos em navegador real, polimento audiovisual e publicação. Não considerar referências estáticas como gameplay concluído.
