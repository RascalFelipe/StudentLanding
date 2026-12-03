# Componentes e movimento

O protótipo usa uma linha de leitura contínua e leva a situação escolhida até o contato. A barra de comparação troca arte e tipografia no lugar, com endereços HTTP que guardam a combinação. O destaque interativo é o seletor de depoimentos. A moldura âmbar, o foco e o encaixe dos painéis dão continuidade visual ao restante da página. Os tempos abaixo são propostas para testar, alinhadas à regra geral de até 250 ms do guia-mãe. O guia visual já permite experimentar a troca de perfil com CSS e JavaScript nativo.

## Comportamentos propostos

| Componente | Gesto e resposta | Teclado, toque e movimento reduzido |
| --- | --- | --- |
| Ação principal e link de preço | Ao apontar, a borda ganha contraste. Ao pressionar, o botão responde em cerca de 100 ms. O clique segue o link imediatamente. | Foco de 2 px com folga. Alvo de 44 px proposto. Os rótulos explicam o destino. |
| Navegação por seção | Links para âncoras. Ao cruzar uma seção, o marcador passa ao título atual. | Expor a seção com `aria-current="location"`, testar o histórico e ajustar `scroll-margin` se houver cabeçalho fixo. |
| Amostra de aula | A situação e a tarefa ficam abertas. **Ver uma resposta em inglês** revela uma fala possível e uma observação de Felipe. | Usar `details` e `summary`. A amostra e o controle funcionam sem JavaScript. |
| Seletor de depoimentos | Ao tocar ou clicar, a moldura muda no mesmo instante e a nova ficha entra em cerca de 180 ms. O retrato, o nome e o texto mudam juntos. | Abas verticais no desktop e horizontais no celular. As setas acompanham a orientação, com Home e End para os extremos. Tab leva ao painel e segue pela página. A primeira ficha vem aberta. Na preferência reduzida, trocar diretamente. |
| Valores | Comparação em colunas no desktop e blocos empilhados no celular. Mostrar a frequência ao lado do preço e a unidade de cobrança em cada opção. | Leitura completa sem carrossel, animação de contagem ou gestos laterais. |
| Dúvidas | O título de cada pergunta abre a resposta por ação da pessoa. | O controle nativo comunica o estado. Os links do rodapé continuam acessíveis com a resposta aberta. |

Na galeria, combinar o estado selecionado (`aria-selected`), uma marca visível e uma borda. Separar foco de teclado e seleção visual. Usar retrato decorativo quando o nome autorizado já estiver no rótulo. Se o script falhar, apresentar os relatos como artigos em ordem. Reservar espaço para os retratos e acomodar diferentes comprimentos de fala. Em telas estreitas, manter opções nomeadas e acionáveis por toque; rolar a página continua sendo um gesto vertical.

[Padrão de abas da WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) · [Preferência de movimento no CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

## Escolha de tecnologia

| Opção | Quando faz sentido | Custo e limite |
| --- | --- | --- |
| HTML + CSS + JavaScript nativo | Começar pelas âncoras, pelo exemplo de aula, pelo feedback e pela galeria. Usar Intersection Observer para o marcador de seção. | O conteúdo chega no HTML e os estados simples são fáceis de manter. O observer informa mudanças de visibilidade. Uma trajetória contínua precisa de outra técnica. |
| Motion para React | Se a página adotar React e a galeria pedir transições coordenadas entre retrato, moldura e texto, testar `layoutId` e `AnimatePresence` somente nessa área. | Introduz a dependência de animação e a integração com React. Respeitar movimento reduzido e interromper a animação anterior em escolhas rápidas. |
| GSAP + ScrollTrigger | Se o teste do personagem justificar uma trajetória ilustrada com vários eventos sincronizados, vincular uma linha do tempo ao progresso da rolagem natural. | Requer mapa responsivo e cuidado com redimensionamento. Carregar só no trecho que o usa. Evitar duas bibliotecas fazendo a mesma transição. |

[Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [Motion e transições de layout](https://motion.dev/docs/react-layout-animations) · [AnimatePresence](https://motion.dev/docs/react-animate-presence) · [Movimento reduzido no Motion](https://motion.dev/docs/react-use-reduced-motion) · [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

## Dois experimentos independentes

**Personagem no caminho.** Começar com uma pequena faixa entre a amostra e os depoimentos. Na opção simples, três marcos indicam a posição. Na alternativa, um sprite original acompanha o mesmo trajeto enquanto a pessoa rola e para quando ela para. Inverter a direção ao subir. Pular direto para Valores precisa atualizar a posição em um único passo. No celular ou com movimento reduzido, usar os marcos estáticos e o nome da seção. Comparar se a pessoa encontra valores e contato com a mesma facilidade nas duas versões.

**Abertura de telas de RPG.** Começar com a troca voluntária de perfil. Se fizer sentido levar o efeito às seções, testar a entrada curta apenas na moldura de um painel quando ele passa pelo campo de visão. Títulos, preço e links já chegam desenhados. Preservar a rolagem nativa, os links de seção, o zoom e o botão Voltar. Conferir se a pessoa entende que pode continuar descendo depois do primeiro painel.

## Leitura e desempenho

Separar ilustração e texto em camadas diferentes. O brilho, a retícula e as marcas de registro ficam restritos à área visual. Um fundo sólido sustenta os parágrafos. Animar preferencialmente opacidade e transformações pequenas e cessar o efeito quando a interação termina. Na preferência por movimento reduzido, usar moldura, texto e troca de estado imediata.

Na página de produção, carregar retratos abaixo da dobra com dimensões reservadas e entregar o conteúdo principal no HTML. No primeiro protótipo, conferir celular estreito, navegação por âncora, teclado completo, bloqueio de scripts e preferência de movimento. Para a produção, acompanhar LCP, INP e CLS. As referências de bom desempenho no 75º percentil são, respectivamente, até 2,5 s, 200 ms e 0,1.

[Core Web Vitals](https://web.dev/articles/vitals)
