---
description: Regras do site Sul da Ilha Surf Bar seguindo o padrão global cinema-scroll-sites (Ember & Bun + Sabor e Mar).
---

# Sul da Ilha Surf Bar

- Palco escuro cinematográfico: `#0A1418` (`--bg`), tinta `#F5EFE2` (`--ink`), acento único `#E89E3C` (`--accent`).
- Tipografia: `Castoro` (títulos) + `Jost` (interface e labels).
- Todos os dados reais vivem em `lib/data.ts`. **Nunca invente preços, avaliações ou prêmios.**
- Imagens em `public/assets/` (`hero-burger.jpg`, `hero-exploded.jpg`, `plate-lineup.jpg`) compartilham fundo sólido `#0A1418`.
- Sempre que novos clipes MP4 (`A`, `B`, `C`) forem gerados no Higgsfield (com cotação prévia e aprovação de créditos), substitua o crossfade por decodificação WebCodecs/`mp4box` mantendo `feather()` e fallback estático.
- Valide sempre com `npm run typecheck` e `npm run build`.
