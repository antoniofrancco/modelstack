# Fundo com o eclipse em movimento suave

## O que muda
- A imagem do eclipse que você enviou vira o fundo de todo o site, cobrindo a tela inteira e fixa atrás do conteúdo.
- Movimento leve e contínuo: um "respirar" lento (zoom de ~1 a 1.06) com um pequeno deslocamento, em ciclo de ~20 segundos, ida e volta. Nada brusco.
- O brilho azul pulsa de leve junto com o movimento.
- Quem tem "reduzir movimento" ativado no aparelho vê o fundo parado.
- Nenhum texto, cartão ou seção da página muda.

## Detalhes técnicos
- Subir a imagem via lovable-assets (`src/assets/eclipse-bg.png.asset.json`).
- Remover o background atual do `body` em `src/styles.css` e criar uma camada fixa (`div` com `position: fixed; inset: 0; z-index: -1`) renderizada no `RootComponent` de `__root.tsx`, com a URL do asset.
- Animação via `@keyframes` (transform scale/translate + leve filter brightness), `will-change: transform`, e `@media (prefers-reduced-motion: reduce)` desliga.
