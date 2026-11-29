export interface TrilhaFase {
  mundo: string;
  nome: string;
  pista: string;
  alternativas: [string, string, string];
  indiceCorreta: 0 | 1 | 2;
  explicacao: string;
  fonte: { titulo: string; url: string };
}

export const TRILHA_FASES: TrilhaFase[] = [
  {
    mundo: "Novo Código Florestal",
    nome: "Fase 1 · Reserva Legal — a bifurcação amazônica",
    pista:
      "Imóvel rural em área de florestas da Amazônia Legal: qual é o percentual geral mínimo de Reserva Legal?",
    alternativas: ["80% da área do imóvel", "35% da área do imóvel", "20% da área do imóvel"],
    indiceCorreta: 0,
    explicacao:
      "A regra geral para imóvel rural situado em área de florestas na Amazônia Legal é 80%. O percentual depende da localização e do tipo de fitofisionomia; por isso, não se deve aplicar esse número automaticamente a qualquer imóvel da região.",
    fonte: {
      titulo: "Lei nº 12.651/2012, art. 12 — Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm",
    },
  },
  {
    mundo: "Licenciamento Ambiental",
    nome: "Fase 2 · A placa da primeira licença",
    pista:
      "A licença que aprova localização e concepção do empreendimento e atesta sua viabilidade ambiental é a…",
    alternativas: ["Licença Prévia (LP)", "Licença de Instalação (LI)", "Licença de Operação (LO)"],
    indiceCorreta: 0,
    explicacao:
      "No modelo trifásico da Resolução CONAMA nº 237/1997, a LP é concedida na fase preliminar do planejamento; a LI autoriza a instalação conforme os planos aprovados e a LO autoriza a operação após a verificação dos requisitos pertinentes.",
    fonte: {
      titulo: "Resolução CONAMA nº 237/1997 — CONAMA",
      url: "https://sudema.pb.gov.br/servicos/servicos-ao-publico/legislacao-ambienta/caeia/resolucao-conama-237-97.pdf/view",
    },
  },
  {
    mundo: "Ecologia",
    nome: "Fase 3 · A subida da energia",
    pista:
      "Na cadeia alimentar, para qual nível a energia passa primeiro depois de ser captada pelos produtores?",
    alternativas: [
      "Consumidores primários",
      "Decompositores exclusivamente",
      "Consumidores terciários",
    ],
    indiceCorreta: 0,
    explicacao:
      "Os produtores captam energia, principalmente pela fotossíntese, e essa energia pode ser transferida aos consumidores primários. A quantidade disponível diminui a cada transferência trófica, pois parte é dissipada no metabolismo.",
    fonte: {
      titulo: "Ecologia — OpenStax Biology 2e, seção 46.2",
      url: "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
    },
  },
  {
    mundo: "Unidades de Conservação",
    nome: "Fase 4 · Portão da proteção integral",
    pista:
      "Segundo o SNUC, a categoria Proteção Integral busca preservar a natureza e admite, como regra, qual tipo de uso dos recursos naturais?",
    alternativas: [
      "Uso indireto, com as exceções legais",
      "Exploração comercial direta sem restrições",
      "Conversão da área para agricultura",
    ],
    indiceCorreta: 0,
    explicacao:
      "O SNUC define Proteção Integral como manutenção dos ecossistemas livres de alterações causadas por interferência humana, admitido apenas o uso indireto dos atributos naturais, ressalvadas as exceções previstas na própria lei.",
    fonte: {
      titulo: "Lei nº 9.985/2000, arts. 2º e 7º — Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9985.htm",
    },
  },
  {
    mundo: "Recursos Hídricos",
    nome: "Fase 5 · A outorga do rio",
    pista:
      "Na Política Nacional de Recursos Hídricos, qual instrumento controla o direito de uso de recursos hídricos, sem transferir a propriedade da água?",
    alternativas: [
      "Outorga de direito de uso",
      "Licença de operação industrial",
      "Cadastro de Reserva Legal",
    ],
    indiceCorreta: 0,
    explicacao:
      "A outorga é instrumento da Política Nacional de Recursos Hídricos e tem por objetivo assegurar o controle quantitativo e qualitativo dos usos da água e o efetivo exercício dos direitos de acesso. Ela não implica alienação da água, que é bem público.",
    fonte: {
      titulo: "Lei nº 9.433/1997, arts. 18 e 11 — Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9433.htm",
    },
  },
  {
    mundo: "Resíduos Sólidos",
    nome: "Fase 6 · A ordem da rota circular",
    pista: "Qual opção inicia a ordem de prioridade da Política Nacional de Resíduos Sólidos?",
    alternativas: ["Não geração", "Reciclagem", "Disposição final em aterro"],
    indiceCorreta: 0,
    explicacao:
      "A ordem legal começa com não geração, seguida por redução, reutilização, reciclagem, tratamento dos resíduos e disposição final ambientalmente adequada dos rejeitos. Reciclagem é importante, mas não ocupa o primeiro lugar da hierarquia.",
    fonte: {
      titulo: "Lei nº 12.305/2010, art. 9º — Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm",
    },
  },
];
