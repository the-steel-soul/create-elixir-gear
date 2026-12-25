# Create: Elixir Gear — site

Website of **Create: Elixir Gear**, a steampunk exoskeleton add-on for the Create mod (Minecraft 1.21.1 NeoForge and 1.20.1 Forge). Made by a Brazilian 🇧🇷.

**https://the-steel-soul.github.io/create-elixir-gear/**

English, Português, Español, 简体中文, Deutsch, Français, 日本語, हिन्दी. The site always opens in English.

## Editar

- Textos: `i18n/textos.txt` (8 linhas por bloco: pt, en, es, zh, de, fr, ja, hi).
- Página: `src/`. O português em `src/` é a chave de cada texto.
- `config.json`: `donate` é o link de doação. `em_analise` mostra o aviso de análise no CurseForge.
- Gerar: `python3 build.py`. O site publicado fica em `docs/`.

## Rights

The mod, its art and this site: all rights reserved. `docs/assets/three.min.js` is three.js (MIT). Item icons of Minecraft and Create belong to their owners.

NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.

## GIFs

`docs/gif/` holds the GIFs used in the CurseForge description. Keep the names.

## More mods block

Keep `<script src="https://the-steel-soul.github.io/kit/more.js" defer></script>` in the head of every page. It shows the other mods before the footer. Texts and links live only in `kit/more.js`, in the main site repository.
