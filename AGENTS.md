# Instruções do projeto StudentLanding

## Público e objetivo

Escreva para a pessoa que cogita fazer aulas de inglês com Felipe Diniz. Use português brasileiro na interface e reserve o inglês para situações de aula. Explique o serviço também a quem está começando e a quem nunca jogou RPG. Facilite descobrir o formato, chegar aos valores e dar o próximo passo.

## Referências de trabalho

- Consulte [as decisões](docs/decisoes.md) primeiro. Cada entrada indica se veio do briefing, do guia de marca ou de uma proposta.
- Abra [o guia visual](docs/guia-visual.html) no navegador para conferir cor, tipografia, movimento e seleção por teclado. O HTML é editável e autônomo.
- Use [o fluxo](docs/fluxo-e-conteudo.md) para textos e prioridades e [as interações](docs/interacoes.md) para componentes e alternativas técnicas.
- O guia-mãe de marca fornecido por Felipe é `brand-guide.html`. A aplicação a este projeto está em **4.5 · Página de alunos**. A identidade da plataforma e as instruções de seus portais têm escopo próprio.

## Como registrar uma escolha

Quando Felipe fechar uma decisão, registre a data, o que foi decidido e onde se aplica em `docs/decisoes.md`. Atualize na mesma alteração os exemplos ou especificações afetados. Se a escolha definir marca, texto central ou comportamento característico da landing, atualize também a seção 4.5 do guia-mãe fornecido. Se o guia-mãe estiver em outro ambiente, registre a sincronização pendente com a seção e o texto exatos. Uma proposta pode ser prototipada enquanto está em discussão. Mantenha seu status explícito até a decisão.

## Conteúdo e implementação

- Escreva títulos que informem o que o estudante encontrará. Na navegação, prefira palavras como **Aulas**, **Depoimentos** e **Valores**. Use o vocabulário de jogo na apresentação visual e nas interações.
- Mantenha a oferta e o contato legíveis no primeiro quadro. Use links normais para as seções. A pessoa pode ir direto ao preço, voltar pelo navegador e ler no próprio ritmo.
- Para depoimentos públicos, use a fala aprovada, a atribuição combinada e o retrato ou avatar autorizado. Os personagens e cenários do guia são amostras de interface. Guarde contatos privados e comprovantes de autorização fora deste repositório público.
- Confirme preço, unidade de cobrança, condições e destino do contato com Felipe antes de usá-los como oferta pública. Cuide para que os links de valores e contato continuem funcionando com o JavaScript desligado.
- Reaproveite os tokens de cor, contorno, texto e movimento do guia. Reserve o dourado preenchido para a ação principal da área e mostre seleção também por forma ou texto.
- Ao alterar uma interação, confira o caminho por toque e teclado, a preferência por movimento reduzido e a leitura sem animação. Teste a faixa estreita com zoom e verifique se o foco e os links de seção ficam visíveis. Prefira implementar com o navegador enquanto a biblioteca adicional não resolver uma necessidade concreta.
