# Fontes tipográficas do protótipo

Os arquivos WOFF2 são hospedados com o site. O diretório `licenses/` contém um aviso SIL Open Font License 1.1 completo para cada família.

| Arquivo | Família declarada no CSS | Peso | Origem |
| --- | --- | --- | --- |
| `chakra-petch-600.woff2` | Chakra Petch | 600 | Face semibold incorporada no guia visual da BEST, extraída sem alteração. [Chakra Petch no Google Fonts](https://github.com/google/fonts/tree/main/ofl/chakrapetch) |
| `space-grotesk-variable.woff2` | Space Grotesk | 300–700 | [Space Grotesk no Google Fonts](https://github.com/google/fonts/tree/main/ofl/spacegrotesk), arquivo `SpaceGrotesk[wght].ttf`, blob `a1b2e6c26093066510a31147e7aec9abdc8d6c5e`. |
| `pixelify-sans-variable.woff2` | Pixelify Sans | 400–700 | [Pixelify Sans no Google Fonts](https://github.com/google/fonts/tree/main/ofl/pixelifysans), arquivo `PixelifySans[wght].ttf`, blob `2d7eb388ee499fbcf3e992723ec409c095640104`. |

Os arquivos do Google Fonts foram verificados pelo SHA do blob, reduzidos aos caracteres latinos e à pontuação em uso e convertidos para WOFF2 pelo fontTools. O eixo de peso das duas famílias variáveis foi preservado. As três faces contêm os caracteres ASCII imprimíveis e os acentos, o til e a cedilha usados em português brasileiro.

# Tipografia da jornada

As três faces WOFF2 vêm do subconjunto latino distribuído pela Fontsource. Os arquivos estão intactos. A integridade de cada pacote foi conferida pelo SHA-512 publicado no registro npm. Os dois avisos SIL Open Font License 1.1 completos acompanham os arquivos em `licenses/`.

| Arquivo | Uso | Distribuição |
| --- | --- | --- |
| `crimson-text-600.woff2` | Crimson Text semibold, normal. Título do mapa. | [Fontsource Crimson Text 5.3.0](https://www.npmjs.com/package/@fontsource/crimson-text/v/5.3.0) |
| `crimson-text-600-italic.woff2` | Crimson Text semibold, itálica desenhada. Título e falas curtas. | [Fontsource Crimson Text 5.3.0](https://www.npmjs.com/package/@fontsource/crimson-text/v/5.3.0) |
| `inter-variable.woff2` | Inter, estilo normal, eixo de peso de 100 a 900. Controles e conteúdo. | [Fontsource Variable Inter 5.3.0](https://www.npmjs.com/package/@fontsource-variable/inter/v/5.3.0) |

A cobertura inclui acentos, til, cedilha, ordinais, algarismos, aspas tipográficas e travessão em português brasileiro.
