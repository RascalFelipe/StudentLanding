# Fontes tipográficas do protótipo

Os arquivos WOFF2 são hospedados com o site. O diretório `licenses/` contém um aviso SIL Open Font License 1.1 completo para cada família.

| Arquivo | Família declarada no CSS | Peso | Origem |
| --- | --- | --- | --- |
| `chakra-petch-600.woff2` | Chakra Petch | 600 | Face semibold incorporada no guia visual da BEST, extraída sem alteração. [Chakra Petch no Google Fonts](https://github.com/google/fonts/tree/main/ofl/chakrapetch) |
| `space-grotesk-variable.woff2` | Space Grotesk | 300–700 | [Space Grotesk no Google Fonts](https://github.com/google/fonts/tree/main/ofl/spacegrotesk), arquivo `SpaceGrotesk[wght].ttf`, blob `a1b2e6c26093066510a31147e7aec9abdc8d6c5e`. |
| `pixelify-sans-variable.woff2` | Pixelify Sans | 400–700 | [Pixelify Sans no Google Fonts](https://github.com/google/fonts/tree/main/ofl/pixelifysans), arquivo `PixelifySans[wght].ttf`, blob `2d7eb388ee499fbcf3e992723ec409c095640104`. |
| `atkinson-hyperlegible-400.woff2` | Atkinson Hyperlegible | 400 | [Atkinson Hyperlegible no Google Fonts](https://github.com/google/fonts/tree/main/ofl/atkinsonhyperlegible), arquivo `AtkinsonHyperlegible-Regular.ttf`, blob `b3cc4200fcf09d600eac74002ab4ea65b404a536`. |
| `atkinson-hyperlegible-700.woff2` | Atkinson Hyperlegible | 700 | [Atkinson Hyperlegible no Google Fonts](https://github.com/google/fonts/tree/main/ofl/atkinsonhyperlegible), arquivo `AtkinsonHyperlegible-Bold.ttf`, blob `ca3f613847de62b8da83d2dab500ec391c8fe477`. |

Os arquivos do Google Fonts foram verificados pelo SHA do blob, reduzidos aos caracteres latinos e à pontuação em uso e convertidos para WOFF2 pelo fontTools. O eixo de peso das duas famílias variáveis foi preservado. As cinco faces contêm os caracteres ASCII imprimíveis e os acentos, o til e a cedilha usados em português brasileiro.
