# Projeto Prometheus
## Episódio I | O Fim da Humanidade
**D0.2 — Sistema Prometheus**

Jogo de ficção survival/analog horror em navegador, com cinco noites de sobrevivência e investigação na estação Borealis-07, em 2027. HTML, CSS e JavaScript sem dependências externas; publicação futura via GitHub Pages.

## Executar
Na raiz: `python -m http.server 8000` e abra http://localhost:8000. O menu D0.2 oferece introdução em quatro registros textuais, seleção de noites, briefing, créditos, configurações e diagnóstico. A campanha permanece indisponível até D0.3.

## Salvamento e acessibilidade
Dados locais versionados em `prometheus.ep1.v1`. Continuar é liberado ao concluir ou pular a introdução. Nova investigação reinicia o progresso mediante confirmação quando a introdução foi concluída, preservando preferências. CRT e redução de movimento funcionam; volumes, legendas e sustos são preferências para implementação futura. O menu tem fallback gráfico quando o pacote não foi extraído. Nenhum progresso de noite é concedido no D0.2.

## Validação D0.2
Sintaxe JavaScript, normalização de salvamentos e oito verificações de navegação/persistência com DOM e armazenamento simulados passaram. Teste visual e execução em navegador real continuam pendentes.

## Assets
Extraia a pasta assets/ do pacote Prometheus_D01_Assets.zip na raiz. O manifesto identifica as imagens e os nomes originais. Os binários não estão neste checkpoint. Não carregar todo o acervo no início; usar carregamento sob demanda. Arte base fixa; portas, luzes e efeitos em camadas. Imagens com datas impressas são referências, não feeds em tempo real.

## Cânone
Universo fictício, sem associação factual com pandemias ou países reais. 2018: projeto na Borealis-07, cooperação Vostrávia/Xianlong. 2019: vazamento e Síndrome V-19. 2023: incidente Beta. 2025: conflito Ashalem/Mehristão e paciente 000.1, variante Delta. 2026–2027: colapso e última transmissão. Episódio II: 2077, reservado. Origem da X-99 não confirmada. Datas e símbolos divergentes em artes não são canônicos. Não adotar origem extraterrestre sem aprovação.

## Roadmap
D0.1 estrutura e dados; D0.2 menu e configurações; D0.3 escritório e relógio; D0.4 câmeras; D0.5 energia e contenção; D0.6 IA; D0.7 anomalias; D0.8 arquivos; D0.9 enigmas; D0.10 áudio; D0.11 campanha; D0.12 finais. Beta e RC antes da publicação.
Cinco noites de 8–12 min (provisório), sexta bônus. Finais Extinção, Renascimento e Evolução. Nenhum final canônico definido para o segundo episódio.

## Pendências
Revisão de arte e cronologia, depósito CAM 07, camadas de portas abertas, representação E-03 (usar prancha), áudio, acessibilidade, teste real no navegador e campanha. Não considerar referências estáticas como gameplay concluído.
