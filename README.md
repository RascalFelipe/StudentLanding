# Aulas de inglês com Felipe Diniz · Protótipo DLC

Protótipo para quem já estudou inglês e sente que vive recomeçando. Felipe acompanha o visitante enquanto ele experimenta uma conversa, encontra outros viajantes e escolhe um ritmo de aulas.

## A proposta em uma tela

A [abertura](prototipo/index.html) apresenta Felipe, seu motivo para ensinar, o formato das aulas e as mensalidades. A frequência alterna entre uma, duas e três aulas por semana e atualiza os dois formatos lado a lado. **Começar a jornada** leva ao [Atlas](prototipo/jornada.html) e leva a frequência escolhida para a loja.

O controle **Testar o C de DLC** permite experimentar Club, Classes, Corp. e Cia. Club é o ponto de partida do teste. Para revisar uma combinação, abra a página com parâmetros como `?nome=classes&aulas=2`. O nome e a direção de arte da abertura seguem em estudo.

## Experimente os mundos

Abra a [prévia privada](https://best-ingles-retomada-visual.felipe-sa-diniz1.chatgpt.site) com a conta proprietária ou sirva a pasta `prototipo` com `python -m http.server --directory prototipo`. O protótipo e a [leitura em texto](prototipo/guia-rapido.html) usam arquivos locais.

| Mundo | Ação do visitante |
| --- | --- |
| Jornada RPG | Role nos dois sentidos para mover os dois viajantes pela trilha pintada. Clique em um lugar para chegar e entrar. |
| Computador | Abra os aplicativos, mova as janelas pela barra de título e use minimizar, maximizar e restaurar. Digite `ajuda` no terminal para ver os comandos. |
| Cyberpunk | Sintonize a cidade com rolagem ou com o controle de frequência. **Reproduzir trajeto** percorre a próxima transmissão. O mesmo controle pausa a viagem. |

Os destinos são Felipe, aula, alunos, loja e contato. Os atalhos funcionam assim que a pessoa entra no Atlas. A loja equipa um passe na mochila. A mensagem reúne o tema da prática e o passe equipado, aceita edição e pode ser copiada. Os perfis de alunos são ilustrativos e os valores são referências da prévia.

Os links aceitam `?mundo=jornada|computador|cyberpunk` e os destinos `#felipe`, `#aula`, `#alunos`, `#loja` e `#contato`. As escolhas duram durante a visita e atravessam as trocas de mundo. Consulte **Diário → Tipografia da prévia** para experimentar os títulos.

## Guias do projeto

| Arquivo | Uso |
| --- | --- |
| [Guia visual](docs/guia-visual.html) | Identidade-base da BEST, aplicação aos três mundos e amostra de personagens. |
| [Fluxo e conteúdo](docs/fluxo-e-conteudo.md) | Público, destinos, atividade de inglês e oferta. |
| [Interações](docs/interacoes.md) | Viagem, computador, sintonia, redução de movimento e tecnologia. |
| [Decisões](docs/decisoes.md) | Decisões de Felipe, referências de design e escolhas ainda em teste. |
| [Instruções](AGENTS.md) | Como manter o projeto e o guia-mãe em sincronia. |
