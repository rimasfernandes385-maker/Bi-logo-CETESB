export interface TemaDiscursiva {
  id: string;
  titulo: string;
  comando: string;
  textosApoio: { fonte: string; trecho: string }[];
}

export const CRITERIOS_FCC = [
  {
    grupo: "Tema — até 7,0 pontos",
    pontos: "2,0 pontos",
    nome: "Recorte temático",
    descricao:
      "Delimitação consistente do tema e projeto de texto claro, com posicionamento definido.",
  },
  {
    grupo: "Tema — até 7,0 pontos",
    pontos: "2,0 pontos",
    nome: "Interpretação crítica dos textos de apoio",
    descricao:
      "Discussão crítica das ideias de apoio, com problematização e perspectiva própria, sem predomínio de paráfrase.",
  },
  {
    grupo: "Tema — até 7,0 pontos",
    pontos: "3,0 pontos",
    nome: "Progressão textual",
    descricao:
      "Avanço coerente das ideias, conexão lógica entre introdução, desenvolvimento e conclusão, sem proposta desconectada.",
  },
  {
    grupo: "Domínio da norma-padrão — até 3,0 pontos",
    pontos: "0,80 ponto",
    nome: "Propriedade vocabular",
    descricao: "Escolha de palavras adequada, clara e objetiva.",
  },
  {
    grupo: "Domínio da norma-padrão — até 3,0 pontos",
    pontos: "1,60 ponto",
    nome: "Coesão textual",
    descricao:
      "Uso funcional de conectivos, referências e retomadas para dar continuidade à argumentação.",
  },
  {
    grupo: "Domínio da norma-padrão — até 3,0 pontos",
    pontos: "0,60 ponto",
    nome: "Morfossintaxe",
    descricao:
      "Ortografia, acentuação, pontuação, concordância, regência, flexões, tempos verbais e crase.",
  },
] as const;

export const TEMAS_DISCURSIVA: TemaDiscursiva[] = [
  {
    id: "fcc-01",
    titulo: "Celeridade no Licenciamento Ambiental vs. Princípio da Precaução",
    comando:
      "Com base nos textos de apoio e em seus conhecimentos, redija um texto dissertativo-argumentativo (de 20 a 30 linhas) sobre os desafios de conciliar a simplificação dos procedimentos de licenciamento ambiental com a proteção efetiva da biodiversidade e dos recursos hídricos.",
    textosApoio: [
      {
        fonte: "Texto I – Marco Legal do Licenciamento",
        trecho:
          "A ampliação de modalidades autodeclaratórias busca reduzir gargalos administrativos, mas exige fiscalização robusta pós-licença para evitar passivos ambientais irreversíveis.",
      },
      {
        fonte: "Texto II – Princípio da Precaução",
        trecho:
          "Diante de incerteza científica quanto a danos graves ou irreversíveis, a ausência de certeza absoluta não deve ser utilizada como razão para postergar medidas preventivas.",
      },
    ],
  },
  {
    id: "fcc-02",
    titulo: "Poluentes Emergentes e Segurança Hídrica em Regiões Metropolitanas",
    comando:
      "Redija um texto dissertativo-argumentativo (de 20 a 30 linhas) analisando o papel do monitoramento ecotoxicológico e do saneamento básico no enfrentamento de microplásticos, fármacos e desreguladores endócrinos nos mananciais urbanos.",
    textosApoio: [
      {
        fonte: "Texto I – Qualidade das Águas Interiores",
        trecho:
          "Estações convencionais de tratamento de esgoto nem sempre removem compostos farmacêuticos e microplásticos, demandando bioensaios crônicos para detectar efeitos subletais na biota aquática.",
      },
      {
        fonte: "Texto II – Gestão de Bacias Hidrográficas",
        trecho:
          "A proteção de Áreas de Preservação Permanente ciliares atua como barreira natural complementar, reduzindo o carreamento difuso de contaminantes para reservatórios de abastecimento.",
      },
    ],
  },
  {
    id: "fcc-03",
    titulo: "Restauração Ecológica e Resiliência Climática no Estado de São Paulo",
    comando:
      "Elabore um texto dissertativo-argumentativo (de 20 a 30 linhas) discutindo como a recuperação de fragmentos de Mata Atlântica e Cerrado contribui para a adaptação às mudanças climáticas e para a manutenção de serviços ecossistêmicos.",
    textosApoio: [
      {
        fonte: "Texto I – Conectividade da Paisagem",
        trecho:
          "Corredores ecológicos entre fragmentos florestais promovem fluxo gênico, reduzem o efeito de borda e ampliam a capacidade de regulação microclimática e hídrica.",
      },
    ],
  },
];
