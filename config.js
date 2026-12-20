// =============================================================================
// Configuração da Startpage — Edite seus links, motores de busca e preferências
// =============================================================================

window.STARTPAGE_CONFIG = {
  userName: "Gustavo",

  // Quantidade de GIFs em assets/side1.gif ... assets/sideN.gif
  totalSlides: 33,

  // Motores de busca suportados (também acessíveis via !bang na barra)
  searchEngines: [
    {
      id: "google",
      name: "Google",
      bang: "!g",
      placeholder: "Pesquisar no Google...",
      url: "https://www.google.com/search?q="
    },
    {
      id: "youtube",
      name: "YouTube",
      bang: "!yt",
      placeholder: "Pesquisar no YouTube...",
      url: "https://www.youtube.com/results?search_query="
    },
    {
      id: "github",
      name: "GitHub",
      bang: "!gh",
      placeholder: "Pesquisar repositórios no GitHub...",
      url: "https://github.com/search?q="
    },
    {
      id: "aur",
      name: "AUR",
      bang: "!aur",
      placeholder: "Pesquisar pacotes no AUR...",
      url: "https://aur.archlinux.org/packages?K="
    },
    {
      id: "reddit",
      name: "Reddit",
      bang: "!r",
      placeholder: "Pesquisar no Reddit...",
      url: "https://www.reddit.com/search/?q="
    },
    {
      id: "ddg",
      name: "DuckDuckGo",
      bang: "!ddg",
      placeholder: "Pesquisar no DuckDuckGo...",
      url: "https://duckduckgo.com/?q="
    }
  ],

  // Paletas de cor de destaque
  accents: [
    { id: "blue",   name: "Azul",     hex: "#3b82f6", glow: "rgba(59, 130, 246, 0.28)" },
    { id: "cyan",   name: "Ciano",    hex: "#06b6d4", glow: "rgba(6, 182, 212, 0.28)" },
    { id: "purple", name: "Roxo",     hex: "#a855f7", glow: "rgba(168, 85, 247, 0.28)" },
    { id: "green",  name: "Verde",    hex: "#22c55e", glow: "rgba(34, 197, 94, 0.28)" },
    { id: "red",    name: "Vermelho", hex: "#ef4444", glow: "rgba(239, 68, 68, 0.28)" },
    { id: "amber",  name: "Âmbar",    hex: "#eab308", glow: "rgba(234, 179, 8, 0.28)" }
  ],

  // Abas de favoritos organizadas (importadas dos seus favoritos do Firefox + modelo anterior)
  tabs: [
    {
      id: "principal",
      label: "Principal",
      groups: [
        {
          id: "social",
          title: "Social",
          color: "blue",
          links: [
            { name: "WhatsApp",  url: "https://web.whatsapp.com/" },
            { name: "YouTube",   url: "https://www.youtube.com/" },
            { name: "Reddit",    url: "https://www.reddit.com/" },
            { name: "Bluesky",   url: "https://bsky.app/" },
            { name: "X",         url: "https://x.com/" },
            { name: "Instagram", url: "https://www.instagram.com/" },
            { name: "LinkedIn",  url: "https://www.linkedin.com/feed/" }
          ]
        },
        {
          id: "faculdade",
          title: "Faculdade",
          color: "red",
          links: [
            { name: "AVA IFRN",   url: "https://ava.ifrn.edu.br/" },
            { name: "SUAP",       url: "https://suap.ifrn.edu.br/" },
            { name: "SIGAA",      url: "https://sigaa.ufrn.br/sigaa/portais/discente/discente.jsf" },
            { name: "Classroom",  url: "https://classroom.google.com/u/4/" },
            { name: "Gmail",      url: "https://mail.google.com/mail/u/1/#inbox" },
            { name: "Codeforces", url: "https://codeforces.com/" },
            { name: "LoP",        url: "https://lop.natalnet.br/aluno" }
          ]
        },
        {
          id: "ia",
          title: "I.A.",
          color: "amber",
          links: [
            { name: "Claude",     url: "https://claude.ai/new" },
            { name: "ChatGPT",    url: "https://chatgpt.com/" },
            { name: "Gemini",     url: "https://gemini.google.com/app?hl=pt-BR" },
            { name: "DeepSeek",   url: "https://chat.deepseek.com/" },
            { name: "NotebookLM", url: "https://notebooklm.google.com/" }
          ]
        },
        {
          id: "dev",
          title: "Dev & Linux",
          color: "cyan",
          links: [
            { name: "GitHub",     url: "https://github.com/" },
            { name: "AUR",        url: "https://aur.archlinux.org/packages" },
            { name: "CachyOS",    url: "https://packages.cachyos.org/" },
            { name: "Rust Book",  url: "https://rust-br.github.io/rust-book-pt-br/title-page.html" },
            { name: "Excalidraw", url: "https://excalidraw.com/" },
            { name: "Figma",      url: "https://www.figma.com/" }
          ]
        },
        {
          id: "midia",
          title: "Mídia & Stream",
          color: "green",
          links: [
            { name: "Twitch",       url: "https://www.twitch.tv/" },
            { name: "Kick",         url: "https://kick.com/" },
            { name: "Last.fm",      url: "https://www.last.fm/pt/user/GutzIron" },
            { name: "Letterboxd",   url: "https://letterboxd.com/Gustavo_Jacome/" },
            { name: "Música Inst.", url: "http://musicainstantanea.com.br/" },
            { name: "Rolling Stone",url: "https://rollingstone.com.br/" }
          ]
        },
        {
          id: "outros",
          title: "Notícias & Utils",
          color: "purple",
          links: [
            { name: "Proton Mail",    url: "https://mail.proton.me/u/1/inbox" },
            { name: "Tuta",           url: "https://mail.tutanota.com/mail/ORX4tR2-1J-9" },
            { name: "g1",             url: "https://g1.globo.com/" },
            { name: "UOL",            url: "https://www.uol.com.br/" },
            { name: "Outras Palavras",url: "https://outraspalavras.net/" },
            { name: "Invertexto",     url: "https://www.invertexto.com/" },
            { name: "Cobalt",         url: "https://cobalt.tools/" }
          ]
        }
      ]
    },
    {
      id: "extras",
      label: "e-Sports & Docs",
      groups: [
        {
          id: "esports",
          title: "e-Sports",
          color: "red",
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
          id: "cursos",
          title: "Cursos & Estudos",
          color: "blue",
          links: [
            { name: "Curso Java",  url: "https://aluno.java10x.dev/" },
            { name: "DIO",         url: "https://web.dio.me/track/decola-tech-2025" },
            { name: "Coursera",    url: "https://www.coursera.org/" },
            { name: "CC50",        url: "https://ead.estudar.org.br/c/cc50-o-curso-de-ciencia-da-computacao-de-harvard-no-brasil" },
            { name: "Wokwi",       url: "https://wokwi.com/makers/ninho" },
            { name: "Portal IFRN", url: "https://portal.ifrn.edu.br/campus/natalcentral/" }
          ]
        },
        {
          id: "docs",
          title: "Docs & Referência",
          color: "cyan",
          links: [
            { name: "Comprehensive Rust", url: "https://google.github.io/comprehensive-rust/pt-BR/running-the-course/translations.html" },
            { name: "Rust Book PT-BR",    url: "https://rust-br.github.io/rust-book-pt-br/title-page.html" },
            { name: "Linux Syscalls",     url: "https://linasm.sourceforge.net/docs/syscalls/filesystem.php#dir" },
            { name: "SS64 CLI Ref",       url: "https://ss64.com/" },
            { name: "Balcão IFRN",        url: "https://balcaodigital.ifrn.edu.br/proxy/servicos/instituicao/439/meus_servicos/" }
          ]
        },
        {
          id: "design",
          title: "Design & Extra",
          color: "purple",
          links: [
            { name: "Kigen Color",  url: "https://kigen.design/color" },
            { name: "Paletton",     url: "https://paletton.com/" },
            { name: "Particles.js", url: "https://vincentgarreau.com/particles.js/" },
            { name: "Pinterest",    url: "https://br.pinterest.com/" },
            { name: "System24",     url: "https://github.com/refact0r/system24" }
          ]
        }
      ]
    }
  ]
};
