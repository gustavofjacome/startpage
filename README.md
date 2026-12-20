# ~ / Startpage

Uma startpage pessoal inspirada em **tiling window managers / Linux rice**, feita em HTML, CSS e JavaScript puro (sem dependências externas), usando a fonte `Iosevka` e artes em pixel art da artista [Waneella](https://twitter.com/waneella_).

## Funcionalidades

- **Barra de Comandos com Bangs**: busca rápida no Google (ou alternando o motor clicando na badge) com suporte a prefixos `!g`, `!mdn`, `!yt`, `!gh`, `!aur`, `!arch`, `!r`, `!ddg` e navegação direta para URLs.
- **Acesso Rápido Editável e Reordenável**: grade fixa com seus links mais usados. No modo `editar`, permite arrastar e soltar (ou mover com `‹` / `›`), renomear, editar URL, adicionar novos itens ou fixar links direto de qualquer pasta com 1 clique (`☆` / `★`).
- **Explorador de Pastas**: favoritos organizados em 9 pastas (`Faculdade`, `Documentações`, `Pacotes & Linux`, `Dev & Tools`, `I.A.`, `Social`, `Mídia & Stream`, `e-Sports`, `Cursos & Utils`), com filtro instantâneo entre todas as pastas e adição/remoção de links direto pela interface.
- **Calendário + Gerenciador de Tarefas**: calendário mensal em PT-BR integrado às pendências — selecione a data pelo seletor do formulário, pelos botões rápidos (`hoje`, `amanhã`) ou clicando diretamente em um dia no calendário. Dias com pendências ganham marcador automático.
- **Timer Pomodoro Integrado**: ciclos de 25 min de foco / 5 min de pausa direto na barra superior, com aviso sonoro discreto ao concluir.
- **5 Paletas de Cores**: alternância em 1 clique entre **Kanagawa**, **Catppuccin**, **Gruvbox**, **Rosé Pine** e **Mono Ink**.
- **Galeria Waneella Otimizada**: carrega apenas 1 GIF por vez (lazy-load) e alterna suavemente de forma automática no intervalo configurado, pausando quando a aba fica em segundo plano.
- **Persistência Local**: preferências, temas, links personalizados, acesso rápido e tarefas são salvos automaticamente no `localStorage`.

## Atalhos de Teclado

| Tecla | Ação |
| :---: | :--- |
| `/` | Focar a barra de pesquisa |
| `f` | Filtrar links em todas as pastas (`Enter` abre o primeiro resultado) |
| `t` | Focar o campo de nova tarefa |
| `1` – `9` | Abrir a pasta correspondente |
| `p` | Iniciar / pausar o Pomodoro |
| `?` | Abrir a lista de atalhos |
| `Esc` | Limpar campo ativo ou fechar janelas |

## Como Usar no Firefox

### Opção 1: Hospedada (GitHub Pages / Vercel) — Recomendada
1. Publique o repositório no **GitHub Pages** (`Settings → Pages → Branch master`) ou importe na **Vercel**.
2. Em **Configurações do Firefox** (`about:preferences#home`), defina a URL publicada como **Página inicial e novas janelas**.
3. Para abrir também em **toda Nova Aba (`Ctrl+T`)**, instale a extensão [New Tab Override](https://addons.mozilla.org/firefox/addon/new-tab-override/) e informe a mesma URL.

### Opção 2: 100% Local
1. Em `about:preferences#home`, selecione **URLs personalizados...** e aponte para o caminho local do `index.html`:
   ```text
   file:///caminho/para/startpage/index.html
   ```
2. Para pré-visualizar localmente via HTTP durante edições:
   ```bash
   python3 -m http.server 8765 --bind 127.0.0.1
   ```

## Personalização

- **Pela interface**: use o botão de engrenagem no canto superior direito para trocar tema, nome exibido, abertura em nova guia e intervalo da galeria, ou restaure as pastas padrão.
- **Pelo código**: edite [config.js](config.js) para alterar os padrões de pastas, acesso rápido, motores de busca e paletas de cores.

## Estrutura do Projeto

```text
startpage/
├── index.html   # Estrutura bento TUI (barra superior, pastas, calendário, tarefas e galeria)
├── style.css    # Estilização matte responsiva e variáveis dos temas
├── config.js    # Configuração padrão de pastas, acesso rápido, buscadores e temas
├── script.js    # Interatividade, persistência em localStorage, Pomodoro e lazy-load da galeria
└── assets/      # Fonte Iosevka, favicon e 33 GIFs da Waneella
```

## Créditos

- Baseado originalmente no fork de [CaffeineOnIce/startpage](https://github.com/CaffeineOnIce/startpage) e [RamenMaestro/startpage](https://github.com/RamenMaestro/startpage).
- Artes em pixel art da barra lateral por [Waneella](https://twitter.com/waneella_).
- Tipografia: [Iosevka](https://typeof.net/Iosevka/).
