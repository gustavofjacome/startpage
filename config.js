// =============================================================================
// Configuração da Startpage — Pastas, Acesso Rápido, Buscadores e Temas
// =============================================================================

window.STARTPAGE_CONFIG = {
  userName: "Gustavo",

  // Galeria Waneella (assets/side1.gif ... assets/side33.gif)
  totalSlides: 33,
  slideIntervalMs: 45000, // troca automática suave a cada 45 segundos

  // Paletas inspiradas em temas clássicos de terminal / Linux rice
  themes: [
    {
      id: "kanagawa",
      name: "Kanagawa",
      vars: {
        "--bg": "#111217",
        "--tile": "#16171e",
        "--tile-elev": "#1d1f28",
        "--border": "#272a36",
        "--border-strong": "#383c4d",
        "--text": "#dcd7ba",
        "--text-muted": "#a6a293",
        "--text-dim": "#6e6c65",
        "--accent": "#7e9cd8",
        "--accent-soft": "rgba(126, 156, 216, 0.15)",
        "--ok": "#98bb6c",
        "--warn": "#e6c384",
        "--danger": "#e46876"
      }
    },
    {
      id: "catppuccin",
      name: "Catppuccin",
      vars: {
        "--bg": "#11111b",
        "--tile": "#181825",
        "--tile-elev": "#1e1e2e",
        "--border": "#2a2b3d",
        "--border-strong": "#3c3e55",
        "--text": "#cdd6f4",
        "--text-muted": "#a6adc8",
        "--text-dim": "#6c7086",
        "--accent": "#cba6f7",
        "--accent-soft": "rgba(203, 166, 247, 0.15)",
        "--ok": "#a6e3a1",
        "--warn": "#f9e2af",
        "--danger": "#f38ba8"
      }
    },
    {
      id: "gruvbox",
      name: "Gruvbox",
      vars: {
        "--bg": "#161616",
        "--tile": "#1d2021",
        "--tile-elev": "#282828",
        "--border": "#32302f",
        "--border-strong": "#45403d",
        "--text": "#ebdbb2",
        "--text-muted": "#bdae93",
        "--text-dim": "#7c6f64",
        "--accent": "#d79921",
        "--accent-soft": "rgba(215, 153, 33, 0.16)",
        "--ok": "#98971a",
        "--warn": "#fabd2f",
        "--danger": "#cc241d"
      }
    },
    {
      id: "rosepine",
      name: "Rosé Pine",
      vars: {
        "--bg": "#12101c",
        "--tile": "#191724",
        "--tile-elev": "#211e30",
        "--border": "#2c283f",
        "--border-strong": "#403a58",
        "--text": "#e0def4",
        "--text-muted": "#908caa",
        "--text-dim": "#6e6a86",
        "--accent": "#ebbcba",
        "--accent-soft": "rgba(235, 188, 186, 0.15)",
        "--ok": "#9ccfd8",
        "--warn": "#f6c177",
        "--danger": "#eb6f92"
      }
    },
    {
      id: "mono",
      name: "Mono Ink",
      vars: {
        "--bg": "#0b0b0c",
        "--tile": "#121214",
        "--tile-elev": "#1a1a1d",
        "--border": "#242428",
        "--border-strong": "#38383f",
        "--text": "#ededed",
        "--text-muted": "#9a9aa2",
        "--text-dim": "#66666f",
        "--accent": "#e4e4e7",
        "--accent-soft": "rgba(228, 228, 231, 0.13)",
        "--ok": "#a3e635",
        "--warn": "#facc15",
        "--danger": "#f87171"
      }
    }
  ],

  // Motores de busca (ativados por !bang na barra de comandos)
  searchEngines: [
    { id: "google",  name: "Google",     bang: "!g",    url: "https://www.google.com/search?q=" },
    { id: "mdn",     name: "MDN",        bang: "!mdn",  url: "https://developer.mozilla.org/pt-BR/search?q=" },
    { id: "youtube", name: "YouTube",    bang: "!yt",   url: "https://www.youtube.com/results?search_query=" },
    { id: "github",  name: "GitHub",     bang: "!gh",   url: "https://github.com/search?q=" },
    { id: "aur",     name: "AUR",        bang: "!aur",  url: "https://aur.archlinux.org/packages?K=" },
    { id: "arch",    name: "Arch Wiki",  bang: "!arch", url: "https://wiki.archlinux.org/index.php?search=" },
    { id: "reddit",  name: "Reddit",     bang: "!r",    url: "https://www.reddit.com/search/?q=" },
    { id: "ddg",     name: "DuckDuckGo", bang: "!ddg",  url: "https://duckduckgo.com/?q=" }
  ],

  // Barra de Acesso Rápido padrão (editável e reordenável direto na interface)
  pinned: [
    { name: "WhatsApp",  url: "https://web.whatsapp.com/" },
    { name: "YouTube",   url: "https://www.youtube.com/" },
    { name: "GitHub",    url: "https://github.com/" },
    { name: "Claude",    url: "https://claude.ai/new" },
    { name: "Gemini",    url: "https://gemini.google.com/app?hl=pt-BR" },
    { name: "AVA IFRN",  url: "https://ava.ifrn.edu.br/" },
    { name: "SUAP",      url: "https://suap.ifrn.edu.br/" },
    { name: "Classroom", url: "https://classroom.google.com/u/3/" }
  ],

  // 9 Pastas organizadas (atalhos 1 a 9 no teclado)
  folders: [
    {
      id: "faculdade",
      name: "faculdade",
      label: "Faculdade",
      links: [
        { name: "AVA IFRN",    url: "https://ava.ifrn.edu.br/" },
        { name: "SUAP",        url: "https://suap.ifrn.edu.br/" },
        { name: "Classroom",   url: "https://classroom.google.com/u/3/" },
        { name: "SIGAA",       url: "https://sigaa.ufrn.br/sigaa/portais/discente/discente.jsf" },
        { name: "Gmail",       url: "https://mail.google.com/mail/u/1/#inbox" },
        { name: "Codeforces",  url: "https://codeforces.com/" },
        { name: "LoP",         url: "https://lop.natalnet.br/aluno" },
        { name: "Portal IFRN", url: "https://portal.ifrn.edu.br/campus/natalcentral/" },
        { name: "Balcão IFRN", url: "https://balcaodigital.ifrn.edu.br/proxy/servicos/instituicao/439/meus_servicos/" }
      ]
    },
    {
      id: "docs",
      name: "docs",
      label: "Documentações",
      links: [
        { name: "MDN Web Docs",       url: "https://developer.mozilla.org/pt-BR/" },
        { name: "Django Docs",        url: "https://docs.djangoproject.com/pt-br/stable/" },
        { name: "Java 21 API Docs",   url: "https://docs.oracle.com/en/java/javase/21/docs/api/" },
        { name: "Spring Boot Docs",   url: "https://docs.spring.io/spring-boot/index.html" },
        { name: "Python Docs PT-BR",  url: "https://docs.python.org/pt-br/3/" },
        { name: "Rust Book PT-BR",    url: "https://rust-br.github.io/rust-book-pt-br/title-page.html" },
        { name: "Comprehensive Rust", url: "https://google.github.io/comprehensive-rust/pt-BR/running-the-course/translations.html" },
        { name: "DevDocs",            url: "https://devdocs.io/" },
        { name: "Arch Wiki",          url: "https://wiki.archlinux.org/" },
        { name: "PostgreSQL Docs",    url: "https://www.postgresql.org/docs/current/" },
        { name: "Git Docs",           url: "https://git-scm.com/doc" },
        { name: "Linux Syscalls",     url: "https://linasm.sourceforge.net/docs/syscalls/filesystem.php#dir" }
      ]
    },
    {
      id: "pacotes",
      name: "pacotes",
      label: "Pacotes & Linux",
      links: [
        { name: "CachyOS Packages", url: "https://packages.cachyos.org/" },
        { name: "AUR (Arch User)",  url: "https://aur.archlinux.org/packages" },
        { name: "Arch Packages",    url: "https://archlinux.org/packages/" },
        { name: "Flathub",          url: "https://flathub.org/" },
        { name: "Debian / APT",     url: "https://packages.debian.org/" },
        { name: "Ubuntu Packages",  url: "https://packages.ubuntu.com/" },
        { name: "PyPI (Python)",    url: "https://pypi.org/" },
        { name: "crates.io (Rust)", url: "https://crates.io/" },
        { name: "npm (Node/JS)",    url: "https://www.npmjs.com/" },
        { name: "Repology",         url: "https://repology.org/" }
      ]
    },
    {
      id: "dev",
      name: "dev",
      label: "Dev & Tools",
      links: [
        { name: "GitHub",           url: "https://github.com/" },
        { name: "Roadmap.sh",       url: "https://roadmap.sh/" },
        { name: "Regex101",         url: "https://regex101.com/" },
        { name: "Transform.tools",  url: "https://transform.tools/" },
        { name: "JSON Crack",       url: "https://jsoncrack.com/editor" },
        { name: "Excalidraw",       url: "https://excalidraw.com/" },
        { name: "Figma",            url: "https://www.figma.com/" },
        { name: "Wokwi Simulador",  url: "https://wokwi.com/makers/ninho" },
        { name: "SS64 CLI Ref",     url: "https://ss64.com/" },
        { name: "Kigen Color",      url: "https://kigen.design/color" },
        { name: "Paletton",         url: "https://paletton.com/" },
        { name: "System24 Discord", url: "https://github.com/refact0r/system24" }
      ]
    },
    {
      id: "ia",
      name: "ia",
      label: "I.A.",
      links: [
        { name: "Claude",     url: "https://claude.ai/new" },
        { name: "ChatGPT",    url: "https://chatgpt.com/" },
        { name: "Gemini",     url: "https://gemini.google.com/app?hl=pt-BR" },
        { name: "DeepSeek",   url: "https://chat.deepseek.com/" },
        { name: "NotebookLM", url: "https://notebooklm.google.com/" },
        { name: "Perplexity", url: "https://www.perplexity.ai/" }
      ]
    },
    {
      id: "social",
      name: "social",
      label: "Social",
      links: [
        { name: "WhatsApp",  url: "https://web.whatsapp.com/" },
        { name: "YouTube",   url: "https://www.youtube.com/" },
        { name: "Reddit",    url: "https://www.reddit.com/" },
        { name: "Bluesky",   url: "https://bsky.app/" },
        { name: "X",         url: "https://x.com/" },
        { name: "Instagram", url: "https://www.instagram.com/" },
        { name: "LinkedIn",  url: "https://www.linkedin.com/feed/" },
        { name: "Pinterest", url: "https://br.pinterest.com/" }
      ]
    },
    {
      id: "midia",
      name: "midia",
      label: "Mídia & Stream",
      links: [
        { name: "Twitch",             url: "https://www.twitch.tv/" },
        { name: "Kick",               url: "https://kick.com/" },
        { name: "Last.fm",            url: "https://www.last.fm/pt/user/GutzIron" },
        { name: "Letterboxd",         url: "https://letterboxd.com/Gustavo_Jacome/" },
        { name: "Música Instantânea", url: "http://musicainstantanea.com.br/" },
        { name: "Rolling Stone",      url: "https://rollingstone.com.br/" }
      ]
    },
    {
      id: "esports",
      name: "esports",
      label: "e-Sports",
      links: [
        { name: "LoL Esports",      url: "https://lolesports.com/pt-BR/" },
        { name: "VALORANT Esports", url: "https://valorantesports.com/pt-BR?leagues=vct_americas" },
        { name: "OP.GG",            url: "https://www.op.gg/champions" },
        { name: "VLR.gg",           url: "https://www.vlr.gg/" },
        { name: "Leaguepedia",      url: "https://lol.fandom.com/wiki/League_of_Legends_Esports_Wiki" },
        { name: "LTA Fantasy",      url: "https://ltafantasy.com/pt" }
      ]
    },
    {
      id: "utils",
      name: "utils",
      label: "Cursos & Utils",
      links: [
        { name: "Curso Java",      url: "https://aluno.java10x.dev/" },
        { name: "DIO",             url: "https://web.dio.me/track/decola-tech-2025" },
        { name: "Coursera",        url: "https://www.coursera.org/" },
        { name: "CC50 Harvard",    url: "https://ead.estudar.org.br/c/cc50-o-curso-de-ciencia-da-computacao-de-harvard-no-brasil" },
        { name: "Proton Mail",     url: "https://mail.proton.me/u/1/inbox" },
        { name: "Tuta",            url: "https://mail.tutanota.com/mail/ORX4tR2-1J-9" },
        { name: "g1",              url: "https://g1.globo.com/" },
        { name: "UOL",             url: "https://www.uol.com.br/" },
        { name: "Outras Palavras", url: "https://outraspalavras.net/" },
        { name: "Invertexto",      url: "https://www.invertexto.com/" },
        { name: "Cobalt",          url: "https://cobalt.tools/" }
      ]
    }
  ]
};
