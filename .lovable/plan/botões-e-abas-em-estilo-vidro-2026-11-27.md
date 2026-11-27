# Botões e abas em estilo vidro

Aplicar o visual da imagem (vidro transparente, borda fina clara, brilho nas bordas superior e inferior, leve desfoque do fundo) em todos os botões e abas do site.

## O que muda
- Todos os botões "Comprar", "Comprar agora", "Assinar agora", "Cadastrar", "VER OFERTAS BLACK", "Ver todos", "USAR".
- Abas/menus: barra de ícones do topo, barra de busca, botões de redes sociais (YouTube, Telegram, Instagram, TikTok), selos como "OFERTA BLACK" e "POPULAR".
- Cada botão mantém um leve toque da cor original (amarelo, rosa, azul etc.) por trás do vidro, para continuar identificável; texto em branco/cor clara para leitura.
- Ao passar o mouse, o brilho fica um pouco mais forte.
- Cartões e textos não mudam.

## Detalhes técnicos
- Criar `@utility glass` em `src/styles.css`: fundo translúcido branco (~8%), `backdrop-filter: blur + saturate` (sem prefixo -webkit), borda 1px branca ~25%, sombra interna, e dois pseudo-elementos `::before/::after` com gradiente radial branco nas bordas superior e inferior (brilho da imagem). Variante `glass-tint` usando `--glass-tint` para a cor de cada botão.
- Substituir as classes de fundo sólido dos botões/abas em `src/routes/index.tsx` por `glass` + tint correspondente.
