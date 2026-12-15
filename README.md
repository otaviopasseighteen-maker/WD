# Watch Dogs Universe

Portal interativo inspirado na franquia Watch Dogs. O desenvolvimento ativo acontece na branch `feature/immersive-dedsec-interface`, mantendo a branch `main` preservada.

## Stack
- React + TypeScript
- Vite
- GSAP para animações de entrada e parallax
- SVG para a rede de conexões e pulsos de dados
- CSS para foco localizado, iluminação e responsividade

## Executar localmente
```bash
npm install
npm run dev
```

## Protótipo atual
A primeira entrega estabelece a linguagem visual e a interação principal: parallax de camadas, nós selecionáveis, conexões animadas, pulsos de dados, detecção de proximidade do cursor e painel contextual.

## Próxima etapa de arte
O protótipo usa uma paisagem de São Francisco como imagem temporária e uma silhueta estilizada como marcador de composição. Substituir por arte promocional/licenciada de Marcus Holloway e imagem panorâmica aprovada antes da versão pública. Organizar os assets finais em `public/assets/wd1`, `public/assets/wd2` e `public/assets/legion`.

## Acessibilidade e desempenho
A interface respeita `prefers-reduced-motion`, oferece alvos clicáveis e adapta os pontos para telas menores. Efeitos de cursor são exclusivos de dispositivos com ponteiro.
