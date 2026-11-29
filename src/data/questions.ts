import { DAILY_QUESTIONS } from "./dailyQuestions";

export type NivelQuestao = 1 | 2 | 3 | 4;

export type CategoriaQuestao =
  | "Conhecimentos Específicos - Biologia"
  | "Língua Portuguesa"
  | "Raciocínio Lógico"
  | "Informática"
  | "Administração Pública";

export interface Questao {
  id: string;
  nivel: NivelQuestao;
  categoria: CategoriaQuestao;
  subtema: string;
  enunciado: string;
  alternativas: [string, string, string, string, string];
  indiceCorreta: 0 | 1 | 2 | 3 | 4;
  explicacao: string;
  fonte?: { titulo: string; url: string };
  disciplinasIntegradas?: CategoriaQuestao[];
}

/**
 * Banco de questões do concurso CETESB 2026 (Analista Ambiental - Biologia, banca FCC).
 * Para adicionar novas questões, basta incluir novos objetos neste array seguindo a interface Questao.
 */
export const QUESTIONS: Questao[] = [
  {
    id: "cetesb-n1-01",
    nivel: 1,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Licenciamento Ambiental",
    enunciado:
      "No procedimento trifásico clássico do licenciamento ambiental adotado pela CETESB no Estado de São Paulo, a licença concedida na fase preliminar do planejamento do empreendimento, que aprova sua localização e concepção, atesta a viabilidade ambiental e estabelece os requisitos básicos e condicionantes para as próximas fases, denomina-se:",
    alternativas: [
      "Licença Prévia (LP).",
      "Licença de Instalação (LI).",
      "Licença de Operação (LO).",
      "Licença Ambiental Simplificada (LAS).",
      "Autorização de Supressão de Vegetação (ASV).",
    ],
    indiceCorreta: 0,
    explicacao:
      "Conforme a Resolução CONAMA nº 237/1997 (art. 8º, I) e o Regulamento da Lei Estadual nº 997/1976 (Decreto Estadual nº 8.468/1976), a Licença Prévia (LP) é expedida na fase preliminar, aprovando localização e concepção e atestando a viabilidade ambiental.",
  },
  {
    id: "cetesb-n1-02",
    nivel: 1,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Código Florestal",
    enunciado:
      "De acordo com a Lei Federal nº 12.651/2012 (Código Florestal), a área protegida, coberta ou não por vegetação nativa, com a função ambiental de preservar os recursos hídricos, a paisagem, a estabilidade geológica e a biodiversidade, facilitar o fluxo gênico de fauna e flora, proteger o solo e assegurar o bem-estar das populações humanas é definida como:",
    alternativas: [
      "Reserva Legal (RL).",
      "Área de Preservação Permanente (APP).",
      "Unidade de Conservação de Uso Sustentável.",
      "Servidão Ambiental.",
      "Zona de Amortecimento.",
    ],
    indiceCorreta: 1,
    explicacao:
      "O art. 3º, inciso II, da Lei nº 12.651/2012 traz exatamente essa definição legal para Área de Preservação Permanente (APP), distinguindo-a da Reserva Legal (inciso III), que corresponde a um percentual mínimo da propriedade rural.",
  },
  {
    id: "cetesb-n2-01",
    nivel: 2,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Ecotoxicologia",
    enunciado:
      "Nos ensaios ecotoxicológicos agudos realizados pela CETESB com microcrustáceos dulcícolas (como Daphnia similis) para avaliação da qualidade de efluentes líquidos, o parâmetro CE50 (Concentração Efetiva Mediana) representa:",
    alternativas: [
      "A maior concentração da amostra que não causa efeito deletério estatisticamente significativo aos organismos-teste.",
      "A concentração nominal ou medida da amostra que causa imobilidade ou efeito agudo a 50% dos organismos expostos em determinado tempo.",
      "A menor concentração da amostra capaz de reduzir em 100% a taxa de reprodução dos organismos em ensaio crônico.",
      "O fator de diluição máximo permitido para lançamento de efluentes em corpos d'água classe 1.",
      "A concentração letal mínima observada após 28 dias de exposição contínua em bioensaio de bioacumulação.",
    ],
    indiceCorreta: 1,
    explicacao:
      "Segundo a norma ABNT NBR 12713 e os protocolos de ecotoxicologia aquática da CETESB, a CE50 (geralmente em 48h para Daphnia similis) é a concentração da amostra que provoca efeito agudo (imobilidade) a 50% dos organismos-teste.",
  },
  {
    id: "cetesb-n2-02",
    nivel: 2,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Lei 15.190/2025",
    enunciado:
      "À luz da Lei Federal nº 15.190/2025 (Lei Geral do Licenciamento Ambiental), a modalidade de licenciamento em que o empreendedor declara a adesão e o compromisso de cumprimento dos requisitos pré-estabelecidos pela autoridade licenciadora, aplicável a atividades de baixo ou médio potencial poluidor conforme critérios legais, é conhecida como:",
    alternativas: [
      "Licença Ambiental Única (LAU).",
      "Licença de Operação Corretiva (LOC).",
      "Licença por Adesão e Compromisso (LAC).",
      "Licença Ambiental Especial (LAE).",
      "Certificado de Dispensa de Licença (CDL).",
    ],
    indiceCorreta: 2,
    explicacao:
      "A Lei nº 15.190/2025 institucionaliza em âmbito nacional a Licença por Adesão e Compromisso (LAC), baseada em autodeclaração de conformidade a requisitos previamente definidos pelo órgão licenciador, sujeita a fiscalização e sanções em caso de falsidade.",
  },
  {
    id: "cetesb-n3-01",
    nivel: 3,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Ecotoxicologia",
    enunciado:
      "Em ensaios ecotoxicológicos crônicos com Ceriodaphnia dubia utilizados no monitoramento de corpos hídricos e efluentes, a determinação da CENO (Concentração de Efeito Não Observado) e da CEO (Concentração de Efeito Observado) baseia-se prioritariamente na avaliação estatística de:",
    alternativas: [
      "Sobrevivência e número de neonatos produzidos por fêmea ao longo do ciclo reprodutivo do ensaio.",
      "Taxa de fotossíntese líquida e teor de clorofila-a após 96 horas de exposição.",
      "Inibição da bioluminescência bacteriana em intervalos de 15 e 30 minutos.",
      "Frequência de aberrações cromossômicas em células meristemáticas radiculares.",
      "Consumo de oxigênio dissolvido em câmara respirométrica durante 5 dias (DBO5).",
    ],
    indiceCorreta: 0,
    explicacao:
      "Conforme a ABNT NBR 13373, o ensaio crônico com Ceriodaphnia dubia avalia a sobrevivência e a reprodução (número de neonatos por fêmea) durante cerca de 7 a 8 dias (três ninhadas), definindo estatisticamente a CENO e a CEO.",
  },
  {
    id: "cetesb-n3-02",
    nivel: 3,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Código Florestal",
    enunciado:
      "No tocante à intervenção ou supressão de vegetação nativa em Área de Preservação Permanente (APP), a Lei nº 12.651/2012 estabelece que tais ações somente poderão ocorrer nas hipóteses de:",
    alternativas: [
      "Utilidade pública, interesse social ou baixo impacto ambiental, previstas expressamente em lei.",
      "Utilidade pública ou interesse econômico regional, mediante simples comunicação prévia ao município.",
      "Interesse social ou expansão urbana consolidada, independentemente de compensação ambiental.",
      "Baixo impacto ambiental ou atividade agrossilvipastoril de grande porte, dispensada autorização prévia.",
      "Qualquer empreendimento licenciado por rito trifásico, desde que fora de unidades de conservação.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O art. 8º da Lei nº 12.651/2012 determina taxativamente que a intervenção ou a supressão de vegetação nativa em APP somente ocorrerá nas hipóteses de utilidade pública, de interesse social ou de baixo impacto ambiental previstas na própria Lei.",
  },
  {
    id: "cetesb-n4-01",
    nivel: 4,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Lei 15.190/2025",
    enunciado:
      "Considerando o regime jurídico estabelecido pela Lei nº 15.190/2025 (Lei Geral do Licenciamento Ambiental) para a atuação dos órgãos e entidades envolvidos (como órgãos gestores de unidades de conservação, patrimônio cultural e povos indígenas), é correto afirmar que suas manifestações no processo de licenciamento:",
    alternativas: [
      "Possuem caráter vinculante absoluto em qualquer fase, impedindo a decisão final da autoridade licenciadora caso haja divergência técnica.",
      "Devem observar prazos definidos em lei e ater-se às competências legais de cada órgão envolvido, não vinculando a decisão final da autoridade licenciadora, que deverá motivar eventual não acolhimento.",
      "Substituem integralmente o Estudo de Impacto Ambiental (EIA) sempre que o empreendimento estiver em zona de amortecimento.",
      "São facultativas mesmo quando há intervenção direta em terra indígena homologada, cabendo apenas ciência posterior à emissão da LO.",
      "Transferem automaticamente a competência licenciadora do órgão estadual para o IBAMA em todos os empreendimentos industriais.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A Lei nº 15.190/2025 disciplina a participação das autoridades envolvidas com prazos objetivos e delimitação estrita às suas atribuições legais, estabelecendo que a manifestação não vincula a decisão final da autoridade licenciadora, que precisa fundamentar tecnicamente sua decisão.",
  },
  {
    id: "cetesb-n4-02",
    nivel: 4,
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Licenciamento Ambiental",
    enunciado:
      "Na avaliação de impacto ambiental de empreendimentos potencialmente causadores de significativa degradação no Estado de São Paulo, a relação entre o Estudo de Impacto Ambiental (EIA), o Relatório de Impacto Ambiental (RIMA) e o princípio da prevenção implica que:",
    alternativas: [
      "O RIMA pode substituir o EIA nos casos de renovação de Licença de Operação com ampliação de área construída.",
      "O EIA deve ser elaborado por equipe multidisciplinar habilitada, contemplando diagnóstico ambiental, análise de alternativas tecnológicas e locacionais e medidas mitigadoras, sendo o RIMA sua síntese em linguagem acessível ao público.",
      "A audiência pública é obrigatória em todo e qualquer licenciamento, inclusive nas atividades dispensadas de EIA/RIMA.",
      "A compensação ambiental prevista na Lei do SNUC (Lei nº 9.985/2000) dispensa a adoção de medidas mitigadoras quando o impacto é reversível.",
      "O parecer técnico conclusivo da CETESB prescinde de análise da área de influência indireta quando a área diretamente afetada não possui vegetação nativa.",
    ],
    indiceCorreta: 1,
    explicacao:
      "Conforme a Resolução CONAMA nº 01/1986 e o art. 225, §1º, IV da Constituição Federal, o EIA é o estudo técnico-científico aprofundado (incluindo alternativas tecnológicas e locacionais), enquanto o RIMA reflete suas conclusões em linguagem objetiva e acessível para o controle social.",
  },
  ...DAILY_QUESTIONS,
];
