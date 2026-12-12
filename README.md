# Projeto Prometheus
## Episódio I | O Fim da Humanidade
**D0.4 — Os Olhos da Estação**

Jogo de ficção survival/analog horror em navegador, com cinco noites de sobrevivência e investigação na estação Borealis-07, em 2027. HTML, CSS e JavaScript sem dependências externas; publicação futura via GitHub Pages.

## Executar
Na raiz: `python -m http.server 8000` e abra http://localhost:8000. O menu D0.2 oferece introdução em quatro registros textuais, seleção de noites, briefing, créditos, configurações e diagnóstico. A Noite 01 possui um turno de treinamento acessível pelo briefing; a campanha com ameaças ainda não está disponível.

## Salvamento e acessibilidade
Dados locais versionados em `prometheus.ep1.v1`. Continuar é liberado ao concluir ou pular a introdução. Nova investigação reinicia o progresso mediante confirmação quando a introdução foi concluída, preservando preferências. CRT e redução de movimento funcionam; volumes, legendas e sustos são preferências para implementação futura. O menu tem fallback gráfico quando o pacote não foi extraído. O treinamento registra apenas `operatorTrainingCompleted`, sem liberar outras noites. Nova investigação limpa esse registro.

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

## Assets
Extraia a pasta assets/ do pacote Prometheus_D01_Assets.zip na raiz. O manifesto identifica as imagens e os nomes originais. Os binários não estão neste checkpoint. Não carregar todo o acervo no início; usar carregamento sob demanda. Arte base fixa; portas, luzes e efeitos em camadas. Imagens com datas impressas são referências, não feeds em tempo real.

## Cânone
Universo fictício, sem associação factual com pandemias ou países reais. 2018: projeto na Borealis-07, cooperação Vostrávia/Xianlong. 2019: vazamento e Síndrome V-19. 2023: incidente Beta. 2025: conflito Ashalem/Mehristão e paciente 000.1, variante Delta. 2026–2027: colapso e última transmissão. Episódio II: 2077, reservado. Origem da X-99 não confirmada. Datas e símbolos divergentes em artes não são canônicos. Não adotar origem extraterrestre sem aprovação.

## Roadmap
D0.1 estrutura e dados; D0.2 menu e configurações; D0.3 escritório e relógio; D0.4 câmeras; D0.5 energia e contenção; D0.6 IA; D0.7 anomalias; D0.8 arquivos; D0.9 enigmas; D0.10 áudio; D0.11 campanha; D0.12 finais. Beta e RC antes da publicação.
Cinco noites de 8–12 min (provisório), sexta bônus. Finais Extinção, Renascimento e Evolução. Nenhum final canônico definido para o segundo episódio.

## Pendências
Revisão de arte e cronologia, depósito CAM 07, camadas de portas abertas, representação E-03 (usar prancha), áudio, acessibilidade, teste real no navegador e campanha. Não considerar referências estáticas como gameplay concluído.
