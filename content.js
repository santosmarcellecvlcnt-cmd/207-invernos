/* =========================================================
   207 INVERNOS — content.js
   Todo o texto literário do site (fichas de personagem,
   documentos da Ordem, legendas de mapa, cartas) vive aqui,
   separado do HTML/CSS/JS de interação — pra editar o texto
   sem mexer em layout.
   ========================================================= */

const CONTEUDO = {
  personagens: [
    {
      id: 'edmund',
      arquivo: '001',
      nome: 'Edmund Lincoln',
      identificacao: 'EDMUND · HAMPSTEAD',
      imagem: 'assets/personagens/edmund.png',
      fraseCurta: 'Um homem que passou dois séculos aprendendo a parecer sozinho.',
      textoArquivo: [
        'Edmund Lincoln tem 207 anos.',
        'Em Londres, ele é conhecido como um neurocirurgião reservado, rico e respeitado. A casa em Hampstead é antiga, silenciosa e cercada por árvores. Para quem olha de fora, parece apenas a casa de um homem que prefere a própria companhia.',
        'Mas Edmund já viveu outras vidas antes dessa.',
        'Em 1819, ele era um carregador nas docas de Wapping. Estava noivo de Charlotte. A morte dela, a dívida com agiotas e tudo o que aconteceu naquela época nunca deixaram de existir completamente.',
        'Ele aprendeu a sobreviver escondendo aquilo que sente.',
        'Até Bárbara aparecer.',
        'E o mais perigoso é que Edmund começa a amá-la como Bárbara antes mesmo de compreender por quê.',
      ],
    },
    {
      id: 'barbara',
      arquivo: '002',
      nome: 'Bárbara Mon',
      identificacao: 'MON · LONDRES',
      imagem: 'assets/personagens/barbara.png',
      cardObjectPosition: '50% 12%',
      fraseCurta: 'Ela aprendeu cedo que pedir ajuda também pode ser uma forma de se colocar em perigo.',
      textoArquivo: [
        'Bárbara tem 20 anos e vive em Londres.',
        'A vida que ela leva parece comum. Um apartamento, uma rotina, pessoas ao redor e a tentativa constante de continuar vivendo como se tudo estivesse no lugar.',
        'Mas há coisas que Bárbara não consegue explicar.',
        'Sonhos que não parecem apenas sonhos. Sensações que chegam antes das lembranças. E uma estranha impressão de reconhecer coisas que nunca deveria ter conhecido.',
        'Ela não sabe por que algumas noites parecem pertencer a outra pessoa.',
        'Nem por que Edmund a olha como se estivesse tentando reconhecer alguém que ela nunca foi.',
        'Bárbara aprendeu a não depender dos outros. Logan sempre tentou protegê-la, às vezes mais do que ela gostaria. Bea foi a primeira pessoa fora da família por quem ela realmente conseguiu criar um vínculo de confiança.',
        'E agora existe alguma coisa em Londres que parece ter começado a encontrá-la.',
      ],
    },
    {
      id: 'charlotte',
      arquivo: '003',
      nome: 'Charlotte',
      identificacao: '1819 · DIÁRIO',
      imagem: 'assets/personagens/charlotte.png',
      cardObjectPosition: '50% 22%',
      fraseCurta: 'Flores, ervas, uma casa e um amor que se construía em pequenas coisas.',
      textoArquivo: [
        '1819.',
        'Charlotte conhecia o mundo através das pequenas coisas.',
        'Flores. Ervas. Uma casa. As tarefas simples de todos os dias. E Edmund.',
        'Antes de existir qualquer lenda, havia apenas duas pessoas tentando construir uma vida.',
        'Charlotte escrevia. Guardava coisas. Observava mais do que dizia.',
        'Havia planos para o futuro.',
        'Havia um homem que a amava.',
        'E havia uma noite depois da qual ela nunca mais voltou para casa.',
        'O restante permanece nos registros da Ordem.',
        'Ou deveria permanecer.',
      ],
    },
    {
      id: 'beatrice',
      arquivo: '004',
      nome: 'Beatrice Clark',
      identificacao: 'CLARK · SOHO',
      imagem: 'assets/personagens/beatrice.png',
      cardObjectPosition: '50% 14%',
      fraseCurta: 'Ela não acredita em finais felizes. Acredita em pagar a própria conta e aparecer quando uma amiga precisa.',
      textoArquivo: [
        'Beatrice nunca precisou de muito para viver.',
        'Saiu de casa aos 18 anos e aprendeu cedo a cuidar de si mesma. Mora sozinha, trabalha em uma cafeteria e leva uma vida simples, construída por ela mesma.',
        'Ela não acredita muito em relacionamentos. Nunca se apaixonou e não parece particularmente interessada em começar agora.',
        'Bea é independente, tem espírito livre e não leva desaforo para casa.',
        'Mas existe uma coisa que ela leva a sério: lealdade.',
        'Bárbara foi a primeira pessoa, além dela mesma, com quem Bea realmente se preocupou.',
        'E quando alguém que ela ama está em perigo, Beatrice não costuma esperar alguém aparecer para salvá-lo.',
        'Ela aparece primeiro.',
      ],
    },
    {
      id: 'logan',
      arquivo: '005',
      nome: 'Logan Mon',
      identificacao: 'MON · LONDRES',
      imagem: 'assets/personagens/logan.png',
      fraseCurta: 'Adrenalina, uma moto e uma irmã que ele protegeria mesmo quando ela não pedisse.',
      textoArquivo: [
        'Logan é o irmão mais velho de Bárbara.',
        'Moto, adrenalina e velocidade fazem parte da vida dele. Ele gosta do risco e nunca teve muita dificuldade em deixar relacionamentos para trás.',
        'Mas com Bárbara é diferente.',
        'Logan é extremamente protetor. Desde que ela era mais nova, tentou mantê-la dentro de uma espécie de bolha, convencido de que estava fazendo aquilo para protegê-la de um mundo que poderia machucá-la.',
        'Ele quer que a irmã tenha uma vida boa. Não quer vê-la sendo usada, descartada ou perdida em festas e relacionamentos passageiros.',
        'O problema é que proteger alguém demais também pode se tornar uma prisão.',
        'Logan nunca sentiu algo realmente profundo por outra garota.',
        'Até conhecer Beatrice.',
      ],
    },
  ],
  locais: {
    atlasLondres: [
      {
        id: 'edmund-casa',
        nome: 'Casa de Edmund · Hampstead',
        texto: 'Uma casa antiga cercada por árvores. Há mais portas do que visitantes.',
        x: 190, y: 90,
        imagem: 'assets/locais/edmund-casa.png',
      },
      {
        id: 'hospital',
        nome: "St. George's Hospital",
        texto: 'Onde o cotidiano ainda parece capaz de explicar tudo.',
        x: 430, y: 470,
        imagem: 'assets/locais/hospital.png',
      },
      {
        id: 'big-coffee',
        nome: 'Big Coffee · Soho',
        texto: 'Café, rotina, conversas e coisas que não deveriam ter sido ouvidas.',
        x: 380, y: 250,
        imagem: 'assets/locais/big-coffee.png',
      },
      {
        id: 'predio',
        nome: 'Prédio de Bárbara, Beatrice e Logan',
        texto: 'Antigo, apertado e longe de ser bonito. Um prédio onde três vidas tentam parecer normais.',
        x: 590, y: 340,
        imagem: 'assets/locais/predio.png',
      },
    ],
    // transilvania: [...] — Etapa 6
  },
  ordem: {
    lema: {
      latim: 'Per sanguinem, pro sanguine.',
      traducao: 'Pelo sangue. Para o sangue.',
    },
    documentos: [
      {
        id: 'a-ordem',
        numero: 'I',
        titulo: 'A Ordem',
        texto: 'Uma sociedade antiga. Cinco pilares. Um silêncio que atravessa séculos.',
        imagem: 'assets/ordem/mosteiro.png',
        fundoDesfocado: true,
      },
      {
        id: 'regras',
        numero: 'II',
        titulo: 'As Regras',
        texto: 'Vestimenta, conduta, juramentos e o que nunca deve ser dito.',
        imagem: 'assets/ordem/salao-regras.png',
        clausulas: [
          {
            rotulo: 'Vestimenta',
            valor: 'Nada que reflita luz. Nada que atraia o olhar. O anonimato é a primeira forma de lealdade.',
          },
          {
            rotulo: 'Conduta',
            valor: 'Sentimentos podem ser sentidos. Nunca podem ser vistos.',
          },
          {
            rotulo: 'Juramentos',
            valor: 'Feitos uma única vez. A Ordem não aceita segunda promessa.',
          },
          {
            rotulo: 'O que nunca deve ser dito',
            valor: 'O nome verdadeiro de um membro. O paradeiro do mosteiro. A existência da Ordem.',
          },
        ],
      },
      {
        id: 'selo',
        numero: 'III',
        titulo: 'O Selo',
        texto: 'O símbolo da Ordem. Presente onde uma verdade é considerada perigosa.',
        imagem: 'assets/ordem/selo.png',
        legenda: 'A beleza morre. O dever permanece.',
      },
      {
        id: 'conclave',
        numero: 'IV',
        titulo: 'O Conclave',
        texto: 'Cinco sombras. Um mosteiro. A noite em que Charlotte não voltou para casa.',
        imagem: 'assets/ordem/cinco-sombras.png',
      },
    ],
    artefatos: [
      {
        id: 'mapa-transilvania',
        tag: 'Documento encontrado',
        legenda: 'Mapa da Transilvânia',
        imagem: 'assets/ordem/mapa-transilvania.png',
      },
    ],
  },
  memorias: {
    titulo: 'Memórias de Edmund',
    subtitulo: 'Algumas coisas o tempo não conseguiu levar.',
    carta: {
      saudacao: 'Charlotte,',
      paragrafos: [
        'Não sei se cartas alcançam quem já não pode mais lê-las. Não sei, depois de duzentos e sete anos, se ainda faço sentido nomeando isso como carta e não como confissão. Mas escrevo assim mesmo, porque é a única coisa que ainda me resta fazer por você — e eu já não tenho o direito de escolher o que seria suficiente.',
        'Eu deveria ter cedido antes.',
        'Você me pediu, mais de uma vez, que aceitássemos a proposta de seu pai enquanto ainda havia tempo — uma cerimônia simples, sem cerimônia nenhuma, se fosse preciso, contanto que fosse logo. E eu, com todo o orgulho de um homem que achava que tinha o mundo inteiro à sua disposição, insisti em esperar. Eu queria lhe dar o casamento que você merecia, não o que as circunstâncias exigiam. Queria uma aliança digna do nome que você levaria, uma vida que não a envergonhasse diante de ninguém. Eu queria lhe dar tudo — e por querer lhe dar tudo, não lhe dei o que realmente importava: tempo.',
        'Foi meu orgulho quem a matou, Charlotte. Não a noite. Não o que me transformou naquele chão coberto de madeira estilhaçada. Fui eu, muito antes disso, ao decidir que você podia esperar.',
        'Eu tentei lutar. Isso ao menos posso lhe jurar, com a pouca honra que ainda me resta: eu tentei. Mas não houve força, não houve súplica, não houve nada que o mundo me permitisse fazer além de assistir. E assisti. Vi o meu próprio mundo desabar diante de mim, e segui existindo depois disso — o que sempre me pareceu a parte mais cruel de tudo. Que eu tenha continuado.',
        'Por muito tempo, acreditei que essa seria a única coisa que eu carregaria pelo resto da minha existência: a lembrança de você, e a certeza de que eu jamais voltaria a sentir nada que se parecesse com o que senti por você. Fiz dessa certeza um tipo de descanso. Se eu não podia mais perder nada, também não podia mais falhar com ninguém.',
        'Eu não sei se isso é traição ou é simplesmente o que sobrou de mim depois de duzentos e sete invernos. Só sei que não escrevo essa carta para me perdoar. Escrevo porque, pela primeira vez em muito tempo, eu senti algo — e não suportei sentir sem antes lhe pedir perdão por isso.',
      ],
      assinatura: '— E.',
    },
    guardados: {
      titulo: 'O que ele guardou',
      subtitulo: 'Algumas lembranças sobrevivem de formas inesperadas.',
      itens: [
        {
          id: 'diario',
          titulo: 'Diário de Charlotte',
          frase: 'Algumas páginas sobreviveram. Outras ficaram apenas na memória.',
          imagem: 'assets/memorias/diario.png',
        },
        {
          id: '1819',
          titulo: '1819',
          frase: 'Antes que tudo mudasse.',
          imagem: 'assets/memorias/1819.png',
        },
        {
          id: 'relicario',
          titulo: 'O Relicário',
          frase: 'Ele nunca deixou que o tempo levasse tudo.',
          imagem: 'assets/memorias/relicario.png',
        },
      ],
    },
  },
  submundo: {
    titulo: 'O Submundo de Edmund',
    linha1: 'Ele parece viver sozinho.',
    linha2: 'Mas Hampstead guarda coisas que não aparecem nos mapas.',
    cartoes: [
      {
        id: 'sentinelas',
        titulo: 'Os Sentinelas',
        imagem: 'assets/submundo/sentinelas.png',
        objectPosition: '50% 50%',
        linhas: [
          'Eles não são animais de estimação.',
          'São sentinelas.',
          'E conhecem os limites da floresta melhor do que qualquer humano.',
        ],
      },
      {
        id: 'serpente',
        titulo: 'A Serpente',
        imagem: 'assets/submundo/serpente.png',
        objectPosition: '50% 40%',
        linhas: [
          'Há coisas na floresta que não precisam ser vistas para saberem que você está ali.',
        ],
      },
      {
        id: 'lago',
        titulo: 'O Lago',
        imagem: 'assets/submundo/lago.png',
        objectPosition: '50% 45%',
        linhas: [
          'Alguns lugares parecem existir entre um mundo e outro.',
          'O lago é um deles.',
        ],
      },
    ],
  },
  encerramento: {
    titulo: '207 Invernos',
    linha1: 'Algumas histórias não terminam quando a vida acaba.',
    linha2: 'A história continua.',
    botaoTexto: 'Ler no Wattpad',
    link: 'https://www.wattpad.com/story/413869957?utm_source=android&utm_medium=link&utm_content=share_writing&wp_page=create&wp_uname=Atenamrcll',
  },
};
