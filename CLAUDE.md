# CLAUDE.md

## Commands

```bash
npm run dev        # Dev server at http://localhost:5173 (Vite HMR)
npm run build      # Production build → dist/
npm run preview    # Preview the production build locally
npm run lint       # ESLint (js + jsx)
```

## Architecture

Single-page landing page — no router, no state management library. Everything lives in two files:

- **`src/App.jsx`** — the entire app. Sections: sticky header → optional `PromoCarousel` → `#apresentacao` (hero) → diferenciais → `#combos` → `#especialidades` → `#endereco` → `#contato` → footer. When `?admin` is in the URL, renders `AdminPanel` exclusively.

- **`src/App.css`** — all visual styles. CSS custom properties in `:root`. No CSS modules, no Tailwind.

- **`src/index.css`** — global reset only.

## Key constants

- `WHATSAPP_CONTATO` / `WHATSAPP_FORM` — WhatsApp number: `5514996478787`
- `BANNERS_KEY` — localStorage key: `espacodosalgado_banners`
- `ADMIN_SESSION_KEY` — sessionStorage key: `espacodosalgado_admin_auth`

## Admin panel

Access via `/?admin`. Credentials from `.env.local` (gitignored):
```
VITE_ADMIN_USER=admin
VITE_ADMIN_PASS=espacodosalgado2025
```

## Colors

```
--primario: #e53935    (vermelho — CTA, destaque)
--secundario: #ffb300  (amarelo ouro — nav, bordas, badges)
--dark: #212121        (header, footer, fundo escuro)
--light: #fffdf9       (fundo aquecido geral)
```

## Breakpoints

- `960px` — tablet: hero em coluna, combos 2 colunas, especialidades 1 coluna
- `768px` — diferenciais e combos 1 coluna
- `600px` — mobile: ajustes de padding, form em coluna, footer contatos em coluna
