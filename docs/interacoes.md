# Como se percorre o Atlas

## Da proposta para a jornada

A abertura mostra a proposta e os dois preços de uma aula por semana mesmo com JavaScript desligado. Com JavaScript, os seletores de nome e frequência atualizam o texto no lugar e a combinação fica no endereço. **Começar a jornada** abre o Atlas e preenche a frequência da loja. O visitante equipa o passe quando escolhe guardá-lo na mochila. A marca no canto do Atlas permite voltar à proposta.

## Três comportamentos para os mesmos destinos

| Mundo | Movimento | Entrada e saída |
| --- | --- | --- |
| Vale da Retomada | A rolagem nativa move aluno e guia pela estrada desenhada no terreno. A câmera acompanha a dupla e volta com ela quando a pessoa sobe. | O toque em um marco percorre a distância e abre o destino. Fechar ou Esc retorna ao mapa. O diário e a barra inferior dão caminhos diretos. |
| BEST.OS | O visitante abre aplicativos por ícone ou digitando no terminal. As janelas aceitam foco, movimento pela barra de título em telas amplas, maximização, minimização e restauração. | A barra de tarefas reabre um aplicativo minimizado. Em telas pequenas, as janelas ocupam a área disponível. `ajuda` mostra os comandos e `mapa` retorna ao vale. |
| Cidade Sinal | Um sinal percorre uma orla ilustrada. Rolagem e controle de frequência movem a câmera nos dois sentidos. A reprodução percorre uma estação e pode ser pausada ou interrompida pelo visitante. | Cada estação traz uma transmissão de Felipe. O visitante pode abrir a estação atual ou a próxima e usar os atalhos para as demais. |

## O que cada lugar faz

- **Acampamento.** Retrato ilustrado, função do guia, especialidade, formação e abordagem. A ficha leva diretamente à oficina.
- **Oficina.** Três situações, uma pista opcional por situação e duas escolhas por fala. A resposta do interlocutor muda conforme a escolha. Felipe comenta a tentativa.
- **Guilda.** Seletor de personagens por clique, toque ou setas. Home e End chegam aos extremos. Cada retrato abre o objetivo e a história correspondente, com identificação da natureza ilustrativa na prévia.
- **Loja.** Prateleira de passes individual e em grupo. A frequência muda preço e resumo. Guardar na mochila equipa uma única opção e prepara o próximo contato. Examinar outro passe preserva o equipado.
- **Farol.** A mensagem inicial reúne o objetivo e o passe guardado. Uma edição manual permanece ao mudar de mundo. Restaurar o texto das escolhas é uma ação explícita. O envio externo depende do futuro canal escolhido por Felipe.
- **Diário.** Mostra os destinos visitados, o passe guardado, a comparação tipográfica e a versão em texto.

## Movimento e tecnologia

O protótipo é feito com HTML, CSS e JavaScript locais. A estrada e a faixa de sinal usam curvas interpoladas e uma posição única para o desenho da rota, os viajantes e a câmera. O relógio de animação do navegador conduz viagens voluntárias e reprodução. A Web Animations API liga a posição de um marco à entrada da interface. Os painéis de leitura usam diálogo nativo, e o computador mantém suas janelas independentes.

A opção de movimento reduzido exibe a chegada imediatamente ao escolher um destino, dispensa o ciclo de caminhada e a entrada animada e avança uma estação por comando de reprodução. A pessoa pode escolher todos os destinos sem rolar. Para leitura linear, há uma versão em texto que funciona sem JavaScript.

Se o roteiro ganhar coreografias longas com eventos sincronizados, GSAP pode coordená-las como no site da BEST. Uma cena com câmera tridimensional, oclusão e profundidade real poderia justificar Three.js. O mapa atual usa arte bidimensional autoral e pontos colocados na estrada pintada.

[Loop da BEST](https://github.com/RascalFelipe/best-landpage/blob/main/assets/orbit/orbit-arrival.js) · [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) · [GSAP](https://gsap.com/docs/v3/) · [Three.js](https://threejs.org/)
