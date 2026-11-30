export type InimigoVisual = "croc" | "barril" | "nuvem" | "besouro" | "polvo";

export interface TrilhaInimigo {
  nome: string;
  visual: InimigoVisual;
  acaoVitoria: "pular" | "desviar" | "vencer";
  fala: string;
}

export interface TrilhaFase {
  mundo: string;
  nome: string;
  pista: string;
  alternativas: [string, string, string];
  indiceCorreta: 0 | 1 | 2;
  explicacao: string;
  fonte: { titulo: string; url: string };
  tempoSegundos: number;
  inimigo: TrilhaInimigo;
}

export interface TrilhaContinente {
  id: string;
  nome: string;
  pais: string;
  bioma: string;
  temaCss: "amazonia" | "europa" | "africa" | "oceania";
  x: number;
  y: number;
  fases: TrilhaFase[];
}

export const TRILHA_CONTINENTES: TrilhaContinente[] = [
  {
    id: "america-sul",
    nome: "América do Sul",
    pais: "Brasil · Floresta Amazônica",
    bioma: "Florestas & Licenciamento",
    temaCss: "amazonia",
    x: 28,
    y: 66,
    fases: [
      {
        mundo: "Novo Código Florestal",
        nome: "Fase 1 · Reserva Legal — a bifurcação amazônica",
        pista:
          "Imóvel rural em área de florestas da Amazônia Legal: qual é o percentual geral mínimo de Reserva Legal?",
        alternativas: ["80% da área do imóvel", "35% da área do imóvel", "20% da área do imóvel"],
        indiceCorreta: 0,
        explicacao:
          "A regra geral para imóvel rural situado em área de florestas na Amazônia Legal é 80%. O percentual depende da localização e do tipo de fitofisionomia.",
        fonte: {
          titulo: "Lei nº 12.651/2012, art. 12 — Planalto",
          url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm",
        },
        tempoSegundos: 20,
        inimigo: {
          nome: "Kroc do Desmate",
          visual: "croc",
          acaoVitoria: "pular",
          fala: "Responda rápido para pular sobre o Kroc!",
        },
      },
      {
        mundo: "Licenciamento Ambiental",
        nome: "Fase 2 · A placa da primeira licença",
        pista:
          "A licença que aprova localização e concepção do empreendimento e atesta sua viabilidade ambiental é a…",
        alternativas: [
          "Licença Prévia (LP)",
          "Licença de Instalação (LI)",
          "Licença de Operação (LO)",
        ],
        indiceCorreta: 0,
        explicacao:
          "No modelo trifásico da Resolução CONAMA nº 237/1997, a LP é concedida na fase preliminar; a LI autoriza a instalação e a LO autoriza a operação.",
        fonte: {
          titulo: "Resolução CONAMA nº 237/1997 — CONAMA",
          url: "https://sudema.pb.gov.br/servicos/servicos-ao-publico/legislacao-ambienta/caeia/resolucao-conama-237-97.pdf/view",
        },
        tempoSegundos: 18,
        inimigo: {
          nome: "Barril Clandestino",
          visual: "barril",
          acaoVitoria: "desviar",
          fala: "Acerte antes que o barril role até você!",
        },
      },
    ],
  },
  {
    id: "africa",
    nome: "África",
    pais: "Quênia · Savana & Parques",
    bioma: "Ecologia & Conservação",
    temaCss: "africa",
    x: 53,
    y: 56,
    fases: [
      {
        mundo: "Ecologia",
        nome: "Fase 1 · A subida da energia",
        pista:
          "Na cadeia alimentar, para qual nível a energia passa primeiro depois de ser captada pelos produtores?",
        alternativas: [
          "Consumidores primários",
          "Decompositores exclusivamente",
          "Consumidores terciários",
        ],
        indiceCorreta: 0,
        explicacao:
          "Os produtores captam energia, principalmente pela fotossíntese, e essa energia é transferida primeiro aos consumidores primários.",
        fonte: {
          titulo: "Ecologia — OpenStax Biology 2e, seção 46.2",
          url: "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
        },
        tempoSegundos: 18,
        inimigo: {
          nome: "Besouro Invasor",
          visual: "besouro",
          acaoVitoria: "pular",
          fala: "Salte sobre o Besouro Invasor acertando a cadeia!",
        },
      },
      {
        mundo: "Unidades de Conservação",
        nome: "Fase 2 · Portão da proteção integral",
        pista:
          "Segundo o SNUC, a categoria Proteção Integral busca preservar a natureza e admite, como regra, qual tipo de uso dos recursos naturais?",
        alternativas: [
          "Uso indireto, com as exceções legais",
          "Exploração comercial direta sem restrições",
          "Conversão da área para agricultura",
        ],
        indiceCorreta: 0,
        explicacao:
          "O SNUC define Proteção Integral admitindo apenas o uso indireto dos atributos naturais, ressalvadas as exceções previstas na lei.",
        fonte: {
          titulo: "Lei nº 9.985/2000, arts. 2º e 7º — Planalto",
          url: "https://www.planalto.gov.br/ccivil_03/leis/l9985.htm",
        },
        tempoSegundos: 20,
        inimigo: {
          nome: "Nuvem de Queimada",
          visual: "nuvem",
          acaoVitoria: "vencer",
          fala: "Dissipe a Nuvem de Queimada antes que o tempo zere!",
        },
      },
    ],
  },
  {
    id: "europa",
    nome: "Europa",
    pais: "Noruega · Fiordes & Cidades",
    bioma: "Resíduos & Atmosfera",
    temaCss: "europa",
    x: 52,
    y: 26,
    fases: [
      {
        mundo: "Resíduos Sólidos",
        nome: "Fase 1 · A ordem da rota circular",
        pista: "Qual opção inicia a ordem de prioridade da Política Nacional de Resíduos Sólidos?",
        alternativas: ["Não geração", "Reciclagem", "Disposição final em aterro"],
        indiceCorreta: 0,
        explicacao:
          "A ordem legal começa com não geração, seguida por redução, reutilização, reciclagem, tratamento dos resíduos e disposição final adequada dos rejeitos.",
        fonte: {
          titulo: "Lei nº 12.305/2010, art. 9º — Planalto",
          url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm",
        },
        tempoSegundos: 16,
        inimigo: {
          nome: "Barril de Rejeito",
          visual: "barril",
          acaoVitoria: "desviar",
          fala: "Desvie do Barril de Rejeito escolhendo a prioridade certa!",
        },
      },
      {
        mundo: "Poluição Atmosférica",
        nome: "Fase 2 · O escudo da estratosfera",
        pista:
          "Qual grupo de substâncias foi alvo principal do Protocolo de Montreal por destruir a camada de ozônio estratosférico?",
        alternativas: [
          "Clorofluorcarbonos (CFCs)",
          "Oxigênio molecular (O₂)",
          "Nitrogênio atmosférico (N₂)",
        ],
        indiceCorreta: 0,
        explicacao:
          "O Protocolo de Montreal estabeleceu a eliminação progressiva de substâncias que destroem o ozônio, como os CFCs.",
        fonte: {
          titulo: "Protocolo de Montreal — MMA",
          url: "https://www.gov.br/mma/pt-br/assuntos/meio-ambiente-urbano-recursos-hidricos-qualidade-ambiental/protecao-da-camada-de-ozonio/o-protocolo-de-montreal",
        },
        tempoSegundos: 18,
        inimigo: {
          nome: "Névoa Ácida",
          visual: "nuvem",
          acaoVitoria: "vencer",
          fala: "Bloqueie a Névoa Ácida antes do fim do tempo!",
        },
      },
    ],
  },
  {
    id: "oceania",
    nome: "Oceania",
    pais: "Austrália · Grande Barreira",
    bioma: "Recursos Hídricos & Oceanos",
    temaCss: "oceania",
    x: 82,
    y: 72,
    fases: [
      {
        mundo: "Recursos Hídricos",
        nome: "Fase 1 · A outorga do rio",
        pista:
          "Na Política Nacional de Recursos Hídricos, qual instrumento controla o direito de uso de recursos hídricos, sem transferir a propriedade da água?",
        alternativas: [
          "Outorga de direito de uso",
          "Licença de operação industrial",
          "Cadastro de Reserva Legal",
        ],
        indiceCorreta: 0,
        explicacao:
          "A outorga assegura o controle quantitativo e qualitativo dos usos da água sem transferir sua propriedade, pois a água é bem de domínio público.",
        fonte: {
          titulo: "Lei nº 9.433/1997, arts. 11 e 18 — Planalto",
          url: "https://www.planalto.gov.br/ccivil_03/leis/l9433.htm",
        },
        tempoSegundos: 18,
        inimigo: {
          nome: "Polvo de Óleo",
          visual: "polvo",
          acaoVitoria: "pular",
          fala: "Salte sobre o Polvo de Óleo para proteger as águas!",
        },
      },
      {
        mundo: "Qualidade da Água",
        nome: "Fase 2 · O alerta da eutrofização",
        pista:
          "O enriquecimento excessivo de nutrientes (como fósforo e nitrogênio) em um corpo d'água, causando proliferação de algas e queda de oxigênio, é chamado de…",
        alternativas: ["Eutrofização", "Salinização", "Dessalinização"],
        indiceCorreta: 0,
        explicacao:
          "A eutrofização ocorre pelo excesso de nutrientes, gerando florações de algas e cianobactérias que reduzem o oxigênio dissolvido na água.",
        fonte: {
          titulo: "Qualidade das Águas Interiores — CETESB",
          url: "https://cetesb.sp.gov.br/aguas-interiores/informacoes-basicas/tpos-de-agua/eutrofizacao/",
        },
        tempoSegundos: 16,
        inimigo: {
          nome: "Kroc da Espuma",
          visual: "croc",
          acaoVitoria: "vencer",
          fala: "Vença o Kroc da Espuma antes que o oxigênio acabe!",
        },
      },
    ],
  },
];

export const TRILHA_FASES: TrilhaFase[] = TRILHA_CONTINENTES.flatMap((c) => c.fases);
