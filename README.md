# Karla Vizone · Portfólio

Site estático publicado pelo GitHub Pages a partir da pasta `docs/`.

## Como editar

O texto fica em `conteudo/` (um `.md` por página). Depois de mexer:

```bash
npm install          # só na primeira vez
npm run build        # versão pública: esconde o que ainda está marcado
npm run build:rascunho   # mostra [preencher], [confirmar] e [imagem] em amarelo
```

Antes de subir, rode `npm run build` (não o rascunho) e faça o commit da pasta `docs/` junto.

- `templates/` estrutura das páginas
- `assets/` CSS, JS, imagens e o currículo em PDF (`assets/cv-karla-vizone.pdf`)
- `scripts/build.js` transforma os `.md` em HTML

Marcações que ainda faltam preencher somem da versão pública sozinhas, então dá pra publicar antes de ter tudo.
