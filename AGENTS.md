# Instruções do projeto StudentLanding

## Público e objetivo

Comece por quem já tentou aprender inglês, sente que pouco ficou ou volta sempre ao básico. Reconheça o esforço anterior e ofereça uma situação simples para experimentar as aulas de Felipe Diniz. Use português brasileiro na interface e reserve o inglês para situações de aula. Explique o serviço também a quem está começando e a quem nunca jogou RPG. Facilite descobrir o formato, chegar aos valores e dar o próximo passo.

## Referências de trabalho

- Comece pelo [folder aberto](prototipo/index.html). O único título de marca da abertura é DLC. Reserve o nome por extenso para a revelação de Felipe. A sigla faz parte da gravura. A fala de Felipe convida a descobrir ou reencontrar o prazer de aprender. **Começar a jornada** leva ao [Atlas](prototipo/jornada.html). Preserve os endereços de destinos já compartilhados e, no Atlas, o tema da conversa.
- Consulte [as decisões](docs/decisoes.md) primeiro. Cada entrada indica se veio do briefing, do guia de marca ou de uma proposta.
- Abra [o guia visual](docs/guia-visual.html) no navegador para conferir cor, tipografia, movimento e seleção por teclado. O HTML é editável e autônomo.
- Use [o fluxo](docs/fluxo-e-conteudo.md) para textos e prioridades e [as interações](docs/interacoes.md) para componentes e alternativas técnicas.
- O guia-mãe de marca fornecido por Felipe é `brand-guide.html`. A aplicação a este projeto está em **4.5 · Página de alunos**. A identidade da plataforma e as instruções de seus portais têm escopo próprio.

## Como registrar uma escolha

Quando Felipe fechar uma decisão, registre a data, o que foi decidido e onde se aplica em `docs/decisoes.md`. Atualize na mesma alteração os exemplos ou especificações afetados. Se a escolha definir marca, texto central ou comportamento característico da landing, atualize também a seção 4.5 do guia-mãe fornecido. Se o guia-mãe estiver em outro ambiente, registre a sincronização pendente com a seção e o texto exatos. Uma proposta pode ser prototipada enquanto está em discussão. Mantenha seu status explícito até a decisão.

## Conteúdo e implementação

- Escreva títulos que informem o que o estudante encontrará. Na navegação, use **Aula**, **Felipe**, **Alunos**, **Loja** e **Contato**. O mapa, os aplicativos e as transmissões devem responder a ações próprias do mundo.
- Integre a apresentação, a aula, a prova social e a ação de contato a um percurso visual contínuo. Antes de entrar na jornada, a pessoa vê quem ensina, por que Felipe ensina, como funcionam as aulas online e o preço mensal por pessoa nos dois formatos. A tabela da abertura mostra ao mesmo tempo as seis mensalidades de referência por pessoa. Ao atualizar preços em `prototipo/oferta.js`, sincronize os valores estáticos do folder e da versão em texto. Felipe percorre a trilha com o visitante. A biografia é uma ficha de personagem, os depoimentos formam uma seleção e a loja permite examinar e equipar um passe. Preserve endereços diretos, o histórico do navegador, a rolagem natural e a leitura em texto.
- Para depoimentos públicos, use a fala aprovada, a atribuição combinada e o retrato ou avatar autorizado. Os personagens e cenários do guia são amostras de interface. Guarde contatos privados e comprovantes de autorização fora deste repositório público.
- Confirme preço, unidade de cobrança, condições e destino do contato com Felipe antes de usá-los como oferta pública. Ofereça a leitura em texto de valores e contato, inclusive com o JavaScript desligado.
- No folder, papel claro, tinta escura e acentos avermelhados acompanham a gravura. Nos mundos do Atlas, reaproveite as cores, os contornos e o movimento de cada direção. Indique seleção também por forma ou texto.
- Ao alterar uma interação, confira o caminho por toque e teclado, a preferência por movimento reduzido e a leitura sem animação. Teste a faixa estreita com zoom e verifique se o foco e os links de seção ficam visíveis. Prefira implementar com o navegador enquanto a biblioteca adicional não resolver uma necessidade concreta.
