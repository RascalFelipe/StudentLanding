# DLC

Protótipo para quem já estudou inglês e sente que vive recomeçando. Felipe acompanha o visitante enquanto ele experimenta uma conversa, encontra outros viajantes e escolhe um ritmo de aulas.

## O folder de apresentação

A [abertura](prototipo/index.html) mostra dois viajantes em uma gravura com a sigla DLC. No folder aberto, Felipe conta por que ensina, apresenta suas credenciais e a equipe de professores de idiomas. O visitante vê os dois formatos de aula e as seis mensalidades em uma tabela. **Ver mensalidades** leva direto à comparação, inclusive na tela estreita. **Começar a jornada** abre o [Atlas](prototipo/jornada.html).

O nome por extenso será revelado em outra etapa. A tabela identifica as mensalidades de referência por pessoa para uma, duas ou três aulas semanais. Todos os valores ficam disponíveis com JavaScript desligado.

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
