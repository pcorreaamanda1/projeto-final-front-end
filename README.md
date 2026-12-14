# Amanda Correa — Eficiência operacional ("Character Select")

## Sobre
- Tema: Portfólio pessoal / profissional.
- Público: donos de pequenos negócios, gestores de médias empresas e lideranças de grandes organizações que querem processos mais eficientes, além de recrutadores.
- Objetivo: apresentar minha atuação em eficiência operacional, padronização de processos, gestão estratégica e dados como se eu fosse uma personagem a ser escolhida num jogo. Quem visita vê meus resultados, áreas de atuação, cases e soluções por porte de empresa, e pode entrar em contato pelo formulário.

## Planejamento
- Esboço do layout: docs/esboco.jpg (versão computador e versão celular)
- Paleta: #A855F7 (principal, roxo neon), #8E8E9E (secundária, cinza metálico), #0A0A0F (fundo, preto), #E7E7EE (texto, cinza bem claro)
- Tipografia: títulos em Audiowide; textos em Exo 2
- Visual: Bootstrap 5, porque o grid e os componentes prontos (navbar, cards e modal) agilizam o layout responsivo e me deixam focar no CSS próprio do tema de jogo.

## Tecnologias
HTML, CSS, JavaScript e Bootstrap 5.3.3

Componentes do Bootstrap usados: navbar (com menu sanduíche no celular), cards e modal. O grid (container, row, col-12 col-md-6 col-lg-4…) organiza todas as seções. O visual de jogo é todo do css/style.css: painéis com brilho neon, palco da personagem, placar de resultados, abas, linha do tempo, filtros, "modos" por porte e formulário.

## Seções (todas no menu)
1. Início (#selecao): chamada principal, vídeo da personagem, ficha e elenco.
2. Sobre (#sobre): sobre mim, resultados (100%, 99%, 95%) e linha do tempo.
3. Atuação (#atuacao): áreas de atuação, soft skills, ferramentas e certificados, em abas.
4. Cases (#cases): 6 cases com filtro e briefing.
5. Soluções (#solucoes): soluções por porte (pequenos, médios e grandes).
6. Contato (#contato): formulário.

## Funcionalidades em JavaScript (e onde testar)
1. Validação do formulário: seção Contato. Envie com os campos vazios, só com espaços ou com um e-mail sem @. Os campos ficam vermelhos e aparece uma mensagem embaixo de cada um, sem alert.
2. Mensagem de agradecimento com o nome: seção Contato. Preencha tudo e envie. Aparece "Obrigada, [nome]! Sua mensagem foi enviada." e o formulário é limpo.
3. Placar de resultados: seção Sobre. Os números 100%, 99% e 95% sobem de 0 até o valor quando aparecem na tela.
4. Abas das habilidades: seção Atuação. Os botões Áreas de atuação, Soft skills, Inventário e Certificados trocam o painel (também funciona com as setas do teclado).
5. Filtro dos cases: seção Cases. Os botões Processos, Gestão e Dados mostram só os cards daquela categoria e atualizam a contagem.
6. Briefing dos cases: seção Cases. "Ver briefing" abre um modal com os detalhes do card clicado (o main.js escolhe o conteúdo e abre o modal).
7. "Escolher este modo": seção Soluções. Destaca o card, já marca o porte no formulário e leva até o Contato.
8. Seleção de personagem: seção Início. "Selecionar personagem" dá um "power-up" no palco e leva até o Sobre. Os slots bloqueados do elenco tremem e mostram dicas.
9. "Ver todas as fases": seção Sobre. Mostra e esconde as fases mais antigas da linha do tempo.
10. Contador de caracteres: seção Contato, no campo do desafio (fica amarelo perto do limite de 500).
11. Botão "Voltar ao topo": aparece no canto inferior direito depois de rolar a página.

## Como abrir
Descompacte o .zip e abra o arquivo index.html no navegador.

## Estrutura de pastas
```
projeto-final/
├── index.html
├── README.md
├── css/style.css
├── js/main.js
├── img/        (vídeo da personagem, capa do vídeo e foto)
├── fonts/      (Audiowide e Exo 2, arquivos .woff2)
├── bootstrap/  (Bootstrap 5.3.3: css, js e licença)
└── docs/esboco.jpg
```

## Créditos e apoio
- Imagens e vídeo: meu próprio vídeo como personagem futurista (img/amanda-personagem.mp4), que eu fiz com a IA do Canva. A capa e a foto do Sobre são quadros desse vídeo. Comprimi o vídeo para 1280px de largura e tirei o áudio.
- Fontes: Audiowide e Exo 2 (Google Fonts, licença SIL Open Font License), baixadas pelo projeto Fontsource.
- Framework: Bootstrap 5.3.3 (licença MIT, em bootstrap/LICENSE).
- Conteúdo: textos do meu briefing de posicionamento profissional e da minha trajetória no LinkedIn.
- Referência visual: a ideia de "tela de atributos de jogo" veio de uma seção de soft skills que uma amiga fez. O código, o layout e as funcionalidades deste site são outros, feitos para este projeto.
- Apoio usado: documentação do Bootstrap 5 (navbar, cards, modal e classes de validação is-invalid/invalid-feedback), apostilas da disciplina e o Claude (IA da Anthropic) como apoio na estruturação do código, na revisão e nos testes a 375px e 1280px.

## Links
- Repositório no GitHub: https://github.com/pcorreaamanda1/projeto-final-front-end
- Site publicado: https://pcorreaamanda1.github.io/projeto-final-front-end/
- LinkedIn: https://www.linkedin.com/in/amanda-pereira-correa-8589b7218/
