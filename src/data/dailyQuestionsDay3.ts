import type { Questao } from "./questions";

/** Terceiro lote de 50 questões diárias, distribuídas conforme o edital CETESB 2026. */
export const DAILY_QUESTIONS_DAY3: Questao[] = [
  {
    alternativas: [
      "Os técnicos leem o relatório, tiveram uma ideia e registraram o voo de teste.",
      "Os técnicos lêem o relatório, tiveram uma idéia e registraram o vôo de teste.",
      "Os técnicos lêem o relatório, tiveram uma ideia e registraram o vôo de teste.",
      "Os técnicos leem o relatório, tiveram uma idéia e registraram o vôo de teste.",
      "Os técnicos lêem o relatório, tiveram uma ideia e registraram o voo de teste.",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Assinale a alternativa em que as três formas estão grafadas conforme o Acordo Ortográfico vigente.",
    explicacao:
      "A forma verbal ‘leem’ perdeu o acento circunflexo, ‘ideia’ não recebe acento por ser paroxítona com ditongo ei, e ‘voo’ se escreve sem circunflexo. As demais opções mantêm ao menos uma grafia anterior ao Acordo.",
    fonte: {
      titulo: "Acordo Ortográfico da Língua Portuguesa — Academia Brasileira de Letras",
      url: "https://www.academia.org.br/sites/default/files/conteudo/o_acordo_ortogr_fico_da_lngua_portuguesa_anexoi_e_ii.pdf",
    },
    id: "cetesb-dia3-01",
    indiceCorreta: 0,
    nivel: 1,
    subtema: "Ortografia e acentuação",
  },
  {
    alternativas: [
      "Derivação prefixal, com acréscimo de elemento antes da base.",
      "Composição por justaposição, com união de duas palavras autônomas.",
      "Derivação sufixal, com acréscimo de sufixo à base.",
      "Derivação regressiva, com redução da forma verbal para nomear uma ação.",
      "Derivação parassintética, com acréscimo simultâneo de prefixo e sufixo.",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Na palavra ‘monitoramento’, empregada em ‘O monitoramento da água foi ampliado’, o processo de formação que acrescenta o elemento ‘-mento’ à base verbal é denominado:",
    explicacao:
      "A formação de ‘monitoramento’ inclui o sufixo ‘-mento’ associado à base verbal ‘monitorar’, formando um substantivo de ação. Não há prefixo nem união de duas palavras autônomas.",
    fonte: {
      titulo:
        "Redação Oficial: Fundamentos da Norma-Padrão — Escola de Serviço Público do Espírito Santo",
      url: "https://esesp.es.gov.br/Media/esesp/Apostilas/Reda%C3%A7%C3%A3o%20Oficial-2.pdf",
    },
    id: "cetesb-dia3-02",
    indiceCorreta: 2,
    nivel: 2,
    subtema: "Formação de palavras: derivação sufixal",
  },
  {
    alternativas: [
      "Sentido denotativo, pois descreve a remoção física de material pela água.",
      "Sentido denotativo, pois identifica uma ação técnica de análise dos sedimentos.",
      "Sentido conotativo, por indicar que as incertezas foram transportadas pela enxurrada.",
      "Sentido denotativo, pois nomeia uma etapa laboratorial de lavagem de amostras.",
      "Sentido conotativo, por aproximar a redução de dúvidas de uma limpeza física.",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Em um relatório de campo, lê-se: ‘A chuva lavou a encosta e expôs o solo; no boletim, porém, a equipe escreveu que a chuva “lavou” as incertezas sobre a origem dos sedimentos.’ No segundo uso entre aspas, ‘lavou’ produz principalmente: ",
    explicacao:
      "No primeiro uso, ‘lavou’ descreve ação física da chuva. No segundo, a palavra é figurada: associa a diminuição das dúvidas à ideia de limpeza, constituindo metáfora e sentido conotativo.",
    fonte: {
      titulo: "Denotação e conotação — Ciberdúvidas da Língua Portuguesa, ISCTE",
      url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/denotacao-e-conotacao/14631",
    },
    id: "cetesb-dia3-03",
    indiceCorreta: 4,
    nivel: 3,
    subtema: "Denotação, conotação e metáfora",
  },
  {
    alternativas: [
      "Na segunda-feira, a técnica afirmou que amanhã repetiremos a coleta neste ponto.",
      "Na segunda-feira, a técnica afirmou que no dia seguinte repetiriam a coleta naquele ponto.",
      "Na segunda-feira, a técnica afirmou: amanhã repetiriam a coleta naquele ponto.",
      "Na segunda-feira, a técnica afirmou que no dia anterior repetiriam a coleta naquele ponto.",
      "Na segunda-feira, a técnica afirmou que no dia seguinte repetiremos a coleta neste ponto.",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Na segunda-feira, a técnica afirmou: ‘Amanhã repetiremos a coleta neste ponto.’ Qual alternativa transpõe adequadamente a fala para o discurso indireto, mantendo a referência temporal original?",
    explicacao:
      "Na passagem ao discurso indireto, a primeira pessoa plural ajusta-se ao sujeito da oração subordinada (‘repetiriam’), ‘amanhã’ passa a ‘no dia seguinte’ e ‘neste ponto’ a ‘naquele ponto’, preservando a referência feita na segunda-feira.",
    fonte: {
      titulo:
        "Redação Oficial: Fundamentos da Norma-Padrão — Escola de Serviço Público do Espírito Santo",
      url: "https://esesp.es.gov.br/Media/esesp/Apostilas/Reda%C3%A7%C3%A3o%20Oficial-2.pdf",
    },
    id: "cetesb-dia3-04",
    indiceCorreta: 1,
    nivel: 4,
    subtema: "Discurso direto e discurso indireto",
  },
  {
    alternativas: ["encaminhassem-lhe", "encaminhassem a ele", "se lhe", "lhe", "lhe os"],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Complete a frase conforme a colocação pronominal recomendada na norma-padrão: ‘A equipe solicitou que ___ encaminhassem os resultados até o fim do expediente.’",
    explicacao:
      "A conjunção subordinativa ‘que’ favorece a próclise: ‘que lhe encaminhassem’. O pronome átono fica antes do verbo; as demais formas deslocam ou duplicam inadequadamente o pronome no contexto.",
    fonte: {
      titulo: "Manual de Redação Oficial e Diplomática do Itamaraty — colocação do pronome átono",
      url: "https://www.gov.br/mre/pt-br/arquivos/manual-de-redacao-2026",
    },
    id: "cetesb-dia3-05",
    indiceCorreta: 3,
    nivel: 1,
    subtema: "Colocação pronominal",
  },
  {
    alternativas: [
      "anexas; preenchidas",
      "anexo; preenchida",
      "em anexo; preenchido",
      "anexa; preenchidas",
      "anexos; preenchido",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Complete a frase com a forma adequada: ‘Seguem ___ ao parecer as fichas de campo ___ pela equipe.’",
    explicacao:
      "‘Anexas’ concorda com ‘fichas’, e ‘preenchidas’ também concorda com esse substantivo feminino plural. ‘Em anexo’ seria invariável, mas as outras opções combinam formas que não concordam com o nome a que se referem.",
    fonte: {
      titulo: "Manual de Redação Oficial e Diplomática do Itamaraty — femininos e concordância",
      url: "https://www.gov.br/mre/pt-br/arquivos/manual-de-redacao-2026",
    },
    id: "cetesb-dia3-06",
    indiceCorreta: 0,
    nivel: 2,
    subtema: "Concordância nominal e flexão",
  },
  {
    alternativas: [
      "revisasse; será",
      "revisou; seria",
      "tivesse revisado; teria sido",
      "teria revisado; fosse",
      "revisaria; teria sido",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Complete a frase de modo a expressar uma condição passada que não se realizou e sua consequência hipotética: ‘Se a equipe ___ os dados a tempo, o parecer ___ encaminhado na reunião anterior.’",
    explicacao:
      "A condição irreal no passado é expressa pelo mais-que-perfeito do subjuntivo (‘tivesse revisado’), correlacionado ao futuro do pretérito composto (‘teria sido encaminhado’). As outras combinações deslocam o tempo ou o modo da hipótese.",
    fonte: {
      titulo:
        "Redação Oficial: Fundamentos da Norma-Padrão — Escola de Serviço Público do Espírito Santo",
      url: "https://esesp.es.gov.br/Media/esesp/Apostilas/Reda%C3%A7%C3%A3o%20Oficial-2.pdf",
    },
    id: "cetesb-dia3-07",
    indiceCorreta: 2,
    nivel: 3,
    subtema: "Correlação de tempos e modos verbais",
  },
  {
    alternativas: [
      "A analista redigiu o parecer, embora tivesse conferido as planilhas.",
      "A analista redigiu o parecer para conferir as planilhas.",
      "A analista conferiu as planilhas depois de redigir o parecer.",
      "A analista redigiu o parecer porque conferiria as planilhas.",
      "A analista redigiu o parecer depois que conferiu as planilhas.",
    ],
    categoria: "Língua Portuguesa",
    disciplinasIntegradas: [],
    enunciado:
      "Assinale a reescrita que preserva o sentido e a relação temporal de ‘Depois de conferir as planilhas, a analista redigiu o parecer.’",
    explicacao:
      "‘Depois que conferiu’ converte a oração reduzida de infinitivo em oração temporal desenvolvida e conserva a sequência: primeiro a conferência, depois a redação. As demais opções introduzem contraste, finalidade, ordem inversa ou causalidade diferente.",
    fonte: {
      titulo:
        "Redação Oficial: Fundamentos da Norma-Padrão — Escola de Serviço Público do Espírito Santo",
      url: "https://esesp.es.gov.br/Media/esesp/Apostilas/Reda%C3%A7%C3%A3o%20Oficial-2.pdf",
    },
    id: "cetesb-dia3-08",
    indiceCorreta: 4,
    nivel: 4,
    subtema: "Reescrita e equivalência de estruturas",
  },
  {
    alternativas: ["28", "35", "21", "42", "49"],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Uma equipe técnica será formada por 3 pessoas escolhidas entre 7 candidatas, sem atribuição de cargos distintos. Quantas equipes diferentes podem ser formadas?",
    explicacao:
      "Como as funções são iguais, a ordem de escolha não altera a equipe. O número é C(7,3) = 7 × 6 × 5 ÷ (3 × 2 × 1) = 35. Os valores próximos podem resultar de contar ordens parcialmente ou multiplicar escolhas sem retirar repetições de ordenação.",
    fonte: {
      titulo: "7.3 Combinations — Contemporary Mathematics, OpenStax",
      url: "https://openstax.org/books/contemporary-mathematics/pages/7-3-combinations",
    },
    id: "cetesb-dia3-09",
    indiceCorreta: 1,
    nivel: 1,
    subtema: "Contagem combinatória: combinações",
  },
  {
    alternativas: [
      "Todas as amostras do lote M foram encaminhadas ao laboratório.",
      "Nenhuma amostra do lote M foi encaminhada ao laboratório.",
      "Toda amostra encaminhada ao laboratório foi preservada em baixa temperatura.",
      "Algumas amostras encaminhadas ao laboratório pertencem ao lote M.",
      "Algumas amostras do lote M não foram preservadas em baixa temperatura.",
    ],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Considere verdadeiras as afirmações: algumas amostras do lote M foram preservadas em baixa temperatura; toda amostra preservada em baixa temperatura foi encaminhada ao laboratório. Qual conclusão decorre necessariamente?",
    explicacao:
      "Existe ao menos uma amostra de M preservada em baixa temperatura, e toda amostra com essa propriedade foi encaminhada ao laboratório. Logo, essa amostra pertence simultaneamente ao lote M e ao grupo encaminhado. A conclusão não se estende a todas as amostras nem autoriza inverter a relação entre encaminhamento e preservação.",
    fonte: {
      titulo: "2.1 Statements and Quantifiers — Contemporary Mathematics, OpenStax",
      url: "https://openstax.org/books/contemporary-mathematics/pages/2-1-statements-and-quantifiers",
    },
    id: "cetesb-dia3-10",
    indiceCorreta: 3,
    nivel: 2,
    subtema: "Quantificadores e conclusões válidas",
  },
  {
    alternativas: [
      "O resultado excede o limite e a amostra não é submetida a nova análise.",
      "O resultado não excede o limite e a amostra é submetida a nova análise.",
      "O resultado excede o limite ou a amostra não é submetida a nova análise.",
      "O resultado não excede o limite ou a amostra é submetida a nova análise.",
      "Se o resultado não excede o limite, então a amostra não é submetida a nova análise.",
    ],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Uma regra de triagem é expressa por: “Se o resultado excede o limite, então a amostra é submetida a nova análise”. Qual formulação expressa a negação lógica dessa regra?",
    explicacao:
      "A negação de uma condicional ‘se P, então Q’ é ‘P e não Q’: a regra falha quando o resultado excede o limite, mas a nova análise não ocorre. A alternativa condicional com antecedentes negados é a inversa, não a negação lógica.",
    fonte: {
      titulo: "Ch. 2 Key Concepts — Contemporary Mathematics, OpenStax",
      url: "https://openstax.org/books/contemporary-mathematics/pages/2-key-concepts",
    },
    id: "cetesb-dia3-11",
    indiceCorreta: 0,
    nivel: 3,
    subtema: "Equivalência lógica e negação",
  },
  {
    alternativas: ["R$ 21.000", "R$ 22.000", "R$ 22.050", "R$ 22.500", "R$ 22.100"],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Um fundo de pesquisa tem saldo de R$ 20.000 e recebe acréscimo de 5% ao fim de cada ano, calculado sobre o saldo então existente. Sem depósitos ou retiradas, qual será o saldo após dois anos?",
    explicacao:
      "A taxa incide sobre o saldo atualizado em cada período: 20.000 × 1,05 × 1,05 = R$ 22.050. R$ 22.000 corresponde a somar duas vezes 5% do valor inicial; outros valores refletem erro na multiplicação ou na base de cálculo.",
    fonte: {
      titulo: "6.4 Compound Interest — Contemporary Mathematics, OpenStax",
      url: "https://openstax.org/books/contemporary-mathematics/pages/6-4-compound-interest",
    },
    id: "cetesb-dia3-12",
    indiceCorreta: 2,
    nivel: 4,
    subtema: "Taxas compostas",
  },
  {
    alternativas: ["Igual", "2% menor", "4% maior", "2% maior", "4% menor"],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Após uma redução de 20% em uma medida de referência, uma revisão elevou o valor resultante em 20%. Ao final das duas alterações, o valor ficou como em relação à referência inicial?",
    explicacao:
      "Tomando 100 como referência, a redução leva a 80; o aumento seguinte é 20% de 80, ou 16. O resultado é 96, isto é, 4% menor que 100. Percentuais sucessivos usam bases diferentes, por isso não se anulam.",
    fonte: {
      titulo: "Ch. 2 Key Concepts — Intermediate Algebra 2e, OpenStax",
      url: "https://openstax.org/books/intermediate-algebra-2e/pages/2-key-concepts",
    },
    id: "cetesb-dia3-13",
    indiceCorreta: 4,
    nivel: 1,
    subtema: "Percentuais sucessivos",
  },
  {
    alternativas: ["12", "24", "18", "36", "48"],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Duas rotinas de manutenção de instrumentos são realizadas hoje. A primeira se repete a cada 6 dias e a segunda, a cada 8 dias. Em quantos dias voltarão a ocorrer no mesmo dia?",
    explicacao:
      "O próximo encontro dos ciclos ocorre no menor múltiplo comum de 6 e 8. Como MMC(6,8) = 24, as duas rotinas coincidirão novamente em 24 dias. 12 e 18 não são múltiplos de ambos; 36 e 48 são coincidências posteriores, mas não a primeira.",
    fonte: {
      titulo: "2.5 Prime Factorization and the Least Common Multiple — Prealgebra 2e, OpenStax",
      url: "https://openstax.org/books/prealgebra-2e/pages/2-5-prime-factorization-and-the-least-common-multiple",
    },
    id: "cetesb-dia3-14",
    indiceCorreta: 1,
    nivel: 2,
    subtema: "Ciclos e agenda periódica",
  },
  {
    alternativas: [
      "Lab. 1: Davi; 2: Bia; 3: Ana; 4: Caio.",
      "Lab. 1: Caio; 2: Ana; 3: Bia; 4: Davi.",
      "Lab. 1: Davi; 2: Caio; 3: Bia; 4: Ana.",
      "Lab. 1: Davi; 2: Ana; 3: Caio; 4: Bia.",
      "Lab. 1: Ana; 2: Caio; 3: Bia; 4: Davi.",
    ],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Quatro laboratórios, numerados de 1 a 4, receberão individualmente Ana, Bia, Caio e Davi, uma pessoa por laboratório. Ana ficará no laboratório 2 e Davi no laboratório 1; Bia ficará em laboratório de número maior que o de Caio. Qual distribuição atende às condições?",
    explicacao:
      "Ana ocupa o laboratório 2 e Davi o 1; restam 3 e 4 para Bia e Caio. Como Bia deve ficar em número maior que Caio, Caio ocupa o 3 e Bia o 4. As demais distribuições violam uma ou mais dessas condições.",
    fonte: {
      titulo: "2.7 Logical Arguments — Contemporary Mathematics, OpenStax",
      url: "https://openstax.org/books/contemporary-mathematics/pages/2-7-logical-arguments",
    },
    id: "cetesb-dia3-15",
    indiceCorreta: 3,
    nivel: 3,
    subtema: "Organização sob restrições",
  },
  {
    alternativas: ["42", "40", "36", "44", "48"],
    categoria: "Raciocínio Lógico",
    disciplinasIntegradas: [],
    enunciado:
      "Em um quadro de planejamento, a quantidade acumulada de parcelas previstas segue o padrão 2, 6, 12, 20, 30, ... Qual é o termo seguinte?",
    explicacao:
      "Os termos correspondem aos produtos 1×2, 2×3, 3×4, 4×5 e 5×6. O seguinte é 6×7 = 42. A sequência das diferenças é 4, 6, 8 e 10; a próxima diferença é 12, levando também a 30 + 12 = 42.",
    fonte: {
      titulo: "9.1 Sequences and Their Notations — College Algebra 2e, OpenStax",
      url: "https://openstax.org/books/college-algebra-2e/pages/9-1-sequences-and-their-notations",
    },
    id: "cetesb-dia3-16",
    indiceCorreta: 0,
    nivel: 4,
    subtema: "Padrão quantitativo multiplicativo",
  },
  {
    alternativas: [
      "Acessar Exibir > Painel de detalhes e ativar Mostrar tipo de conteúdo.",
      "Acessar Exibir > Classificar por e selecionar Extensão do arquivo.",
      "Acessar Exibir > Mostrar e marcar Extensões de nomes de arquivo.",
      "Acessar Página Inicial > Propriedades e ativar Identificar formato.",
      "Acessar Opções de pasta > Pesquisar e habilitar Mostrar formatos conhecidos.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "No Explorador de Arquivos do Windows 11, uma servidora quer conferir a extensão completa dos arquivos para distinguir, por exemplo, documentos .docx de arquivos habilitados para macro. Qual procedimento exibe essas extensões?",
    explicacao:
      "No Explorador, Exibir > Mostrar > Extensões de nomes de arquivo torna visíveis sufixos como .docx e .docm. Classificar por extensão apenas ordena itens; não revela os sufixos ocultos.",
    fonte: {
      titulo: "Common file name extensions in Windows — Microsoft Support",
      url: "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows",
    },
    id: "cetesb-dia3-17",
    indiceCorreta: 2,
    nivel: 1,
    subtema: "Windows 11 — extensões de arquivo",
  },
  {
    alternativas: [
      "Aplicar uma cor diferente a cada coluna e manter a primeira linha sem rótulos.",
      "Converter a primeira linha em nota de rodapé e repetir a tabela em cada página.",
      "Inserir uma caixa de texto sobre a tabela com os títulos e manter células sem cabeçalhos.",
      "Mesclar as células superiores em uma única faixa com o título geral da tabela.",
      "Marcar a opção Linha de Cabeçalho nas opções de estilo da tabela e inserir os títulos das colunas nessa linha.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "Ao inserir no Word 2024 uma tabela com resultados de amostras, a equipe quer que leitores de tela possam identificar os nomes das colunas ao percorrê-la. Qual configuração atende melhor a esse objetivo?",
    explicacao:
      "A opção Linha de Cabeçalho e os rótulos nas células da primeira linha fornecem informação estrutural que tecnologias assistivas podem usar para identificar colunas. Cor ou um título geral não substituem cabeçalhos de coluna.",
    fonte: {
      titulo: "Make your Word documents accessible to people with disabilities — Microsoft Support",
      url: "https://support.microsoft.com/en-us/accessibility/word/make-your-word-documents-accessible-to-people-with-disabilities",
    },
    id: "cetesb-dia3-18",
    indiceCorreta: 4,
    nivel: 2,
    subtema: "Word 2024 — acessibilidade de tabelas",
  },
  {
    alternativas: [
      "Alterar o nome da planilha para o mesmo identificador e preservar o nome padrão da tabela.",
      "Renomear a tabela na guia Design da Tabela usando um nome descritivo válido, sem espaços.",
      "Inserir um título acima da tabela, pois fórmulas passam a reconhecer automaticamente o texto do título.",
      "Aplicar um estilo visual à tabela e usar o nome da primeira coluna como referência.",
      "Criar uma nova pasta de trabalho com o identificador desejado no nome do arquivo.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "Em uma pasta de trabalho do Excel 2024, a tabela criada para consolidar resultados aparece com o nome padrão Table1. A equipe quer referenciá-la de forma mais clara em fórmulas. Qual ação é adequada?",
    explicacao:
      "O nome da tabela pode ser substituído por um identificador descritivo na guia Design da Tabela e usado em fórmulas. Título, nome de planilha ou estilo visual não alteram o nome estrutural da tabela.",
    fonte: {
      titulo: "Rename an Excel table — Microsoft Support",
      url: "https://support.microsoft.com/en-us/excel/rename-an-excel-table",
    },
    id: "cetesb-dia3-19",
    indiceCorreta: 1,
    nivel: 3,
    subtema: "Excel 2024 — identificação de tabelas",
  },
  {
    alternativas: [
      "O painel de Animação, reorganizando os efeitos para definir a leitura dos elementos.",
      "O modo Classificador de Slides, movendo miniaturas para atualizar a ordem dos objetos.",
      "A guia Design, escolhendo um tema com nova sequência de leitura para todos os slides.",
      "O painel Ordem de Leitura, reorganizando os objetos na sequência pretendida para tecnologias assistivas.",
      "O painel Seleção, alterando a ordem alfabética dos nomes dos objetos no arquivo.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "Uma apresentação do PowerPoint 2024 contém objetos que visualmente aparecem na ordem desejada, mas o leitor de tela os anuncia em sequência confusa. Que recurso permite verificar e ajustar a ordem em que os objetos serão lidos?",
    explicacao:
      "A ordem exibida no painel Ordem de Leitura orienta a sequência em que o leitor de tela anuncia os objetos. Animações e posição das miniaturas afetam a apresentação visual, mas não definem por si a ordem de leitura assistiva.",
    fonte: {
      titulo:
        "Make your PowerPoint presentations accessible to people with disabilities — Microsoft Support",
      url: "https://support.microsoft.com/en-us/accessibility/powerpoint/make-your-powerpoint-presentations-accessible-to-people-with-disabilities",
    },
    id: "cetesb-dia3-20",
    indiceCorreta: 3,
    nivel: 4,
    subtema: "PowerPoint 2024 — ordem de leitura",
  },
  {
    alternativas: [
      "Tratar o aviso com cautela e avaliar a origem e a necessidade do arquivo antes de qualquer decisão.",
      "Desativar o Safe Browsing e reiniciar o navegador antes de concluir o download.",
      "Renomear o arquivo antes de abri-lo para reduzir o alerta de segurança.",
      "Transferir o arquivo para outra pasta e executar uma verificação após abri-lo.",
      "Prosseguir com o download se a página de origem usar conexão HTTPS.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "O Chrome exibe um aviso de que um arquivo baixado pode ser perigoso. Qual conduta é mais apropriada diante desse aviso?",
    explicacao:
      "O Chrome pode bloquear arquivos por suspeita de malware, software enganoso ou outros sinais de risco; a orientação é levar os avisos a sério. HTTPS protege a conexão, mas não torna confiável todo arquivo oferecido no site.",
    fonte: {
      titulo: "Google Chrome blocks some downloads — Ajuda do Google Chrome",
      url: "https://support.google.com/chrome/answer/6261569?hl=en",
    },
    id: "cetesb-dia3-21",
    indiceCorreta: 0,
    nivel: 1,
    subtema: "Chrome — aviso de download",
  },
  {
    alternativas: [
      "O histórico de versões do Drive registra alterações de arquivos PDF apenas quando o arquivo é convertido em Documento Google.",
      "O histórico de alterações de Documentos Google reúne também as versões dos PDFs mantidos na mesma pasta.",
      "O histórico de arquivos do Drive é separado do histórico de alterações próprio de Documentos, Planilhas e Apresentações Google.",
      "O Drive mantém versões anteriores de arquivos PDF no painel Atividade, junto aos comentários do documento.",
      "O histórico do Drive exibe apenas alterações de compartilhamento, não versões de arquivos enviados.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "Uma equipe precisa recuperar uma versão anterior de um arquivo PDF armazenado no Google Drive. A opção de histórico de edições usada em um Documento Google não apresenta as versões do PDF. Qual explicação é compatível com a documentação do Drive?",
    explicacao:
      "O Drive diferencia as versões de arquivos armazenados, como PDFs, do histórico de alterações nativo de Docs, Sheets e Slides. Por isso, o histórico do documento Google não é a tela para consultar as versões do PDF.",
    fonte: {
      titulo: "Check activity & file versions — Google Drive Help",
      url: "https://support.google.com/drive/answer/2409045?hl=en",
    },
    id: "cetesb-dia3-22",
    indiceCorreta: 2,
    nivel: 2,
    subtema: "Google Drive — versões de arquivos",
  },
  {
    alternativas: [
      "Alterar o lembrete padrão nas configurações do calendário e depois criar novamente todos os compromissos existentes.",
      "Ativar notificações gerais do Outlook e escolher um intervalo único para mensagens e eventos.",
      "Definir um sinalizador de acompanhamento para o compromisso e programar o aviso na caixa de entrada.",
      "Criar uma regra de mensagens para o horário do compromisso e associá-la ao calendário.",
      "Abrir o compromisso e selecionar 30 minutos no menu Lembrete desse evento.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "No Outlook 2024, uma analista quer que um compromisso específico gere um lembrete 30 minutos antes, sem alterar o padrão dos demais eventos. Que configuração deve usar?",
    explicacao:
      "O lembrete pode ser definido individualmente ao abrir o evento e escolher o intervalo desejado. Mudar o padrão afeta outros eventos; sinalizadores e regras de email não configuram o lembrete do calendário.",
    fonte: {
      titulo: "Add or delete notifications or reminders in Outlook — Microsoft Support",
      url: "https://support.microsoft.com/en-us/outlook/calendar/add-or-delete-notifications-or-reminders-in-outlook",
    },
    id: "cetesb-dia3-23",
    indiceCorreta: 4,
    nivel: 3,
    subtema: "Outlook 2024 — lembrete de evento",
  },
  {
    alternativas: [
      "Abrir o arquivo no aplicativo associado e iniciar uma verificação na guia Exibir.",
      "No Explorador, clicar com o botão direito no arquivo, escolher Mostrar mais opções e selecionar Verificar com Microsoft Defender.",
      "Mover o arquivo para a Lixeira e usar Restaurar para iniciar uma verificação automática.",
      "Abrir o Gerenciador de Tarefas, localizar o nome do arquivo e escolher Examinar processo.",
      "Acessar o Windows Update e iniciar uma atualização de definições para analisar o arquivo selecionado.",
    ],
    categoria: "Informática",
    disciplinasIntegradas: [],
    enunciado:
      "Após receber um arquivo de origem incerta, uma servidora quer analisá-lo com o Microsoft Defender no Windows 11 antes de abri-lo. Qual procedimento corresponde ao recurso de verificação de item?",
    explicacao:
      "O Windows Security permite verificar arquivos ou pastas específicos pelo menu de contexto do Explorador, usando Mostrar mais opções e Verificar com Microsoft Defender. Atualizar definições ou examinar processos não inicia essa verificação do item selecionado.",
    fonte: {
      titulo: "Scan an item with Windows Security — Microsoft Support",
      url: "https://support.microsoft.com/en-us/windows/experience/scan-an-item-with-windows-security",
    },
    id: "cetesb-dia3-24",
    indiceCorreta: 1,
    nivel: 4,
    subtema: "Windows 11 — verificação de arquivo com Defender",
  },
  {
    alternativas: [
      "Estrutura funcional, em que cada servidor responde a uma chefia de área e as interfaces são tratadas entre departamentos.",
      "Estrutura divisional por território, com unidades autônomas responsáveis por todas as entregas em cada região.",
      "Estrutura linear, em que uma cadeia única de comando concentra decisões e execução do projeto.",
      "Estrutura matricial, que combina vínculos funcionais com coordenação temporária orientada ao projeto.",
      "Estrutura por clientes, com equipes permanentes organizadas segundo os perfis de usuários atendidos.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma diretoria ambiental precisa conduzir por seis meses um projeto de integração de dados com especialistas de tecnologia, fiscalização e atendimento. As unidades funcionais manterão a gestão técnica dos servidores, enquanto a coordenação do projeto organizará as entregas conjuntas. Que arranjo estrutural é mais compatível com essa necessidade?",
    explicacao:
      "A matriz articula a especialização funcional com a coordenação de um projeto que exige contribuições de várias áreas, embora demande clareza sobre responsabilidades e prioridades. As demais opções enfatizam um único critério de agrupamento ou uma cadeia de comando que não descreve essa combinação.",
    fonte: {
      titulo: "Estruturas Organizacionais do Poder Executivo Federal — ENAP",
      url: "https://repositorio.enap.gov.br/bitstreams/2f7eabc8-fd69-4eef-9c82-c41d46a98700/download",
    },
    id: "cetesb-dia3-25",
    indiceCorreta: 3,
    nivel: 1,
    subtema: "Estruturas organizacionais e departamentalização",
  },
  {
    alternativas: [
      "Modelo burocrático weberiano, pela formalização de competências, regras e decisões impessoais.",
      "Teoria das relações humanas, pela ênfase em grupos informais e necessidades sociais dos trabalhadores.",
      "Administração científica, pela análise de tempos e movimentos para padronizar tarefas operacionais.",
      "Abordagem contingencial, pela adaptação da estrutura às condições específicas do ambiente.",
      "Teoria comportamental, pela análise das necessidades individuais e dos processos de escolha.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Ao revisar a tramitação de autorizações, uma equipe propõe explicitar competências, adotar critérios impessoais e manter registros que permitam previsibilidade e responsabilização. Qual referencial teórico fundamenta mais diretamente esse desenho?",
    explicacao:
      "A burocracia weberiana associa a organização formal a regras, competências definidas, impessoalidade e previsibilidade. As outras teorias tratam de aspectos relevantes, mas não são o fundamento mais direto do arranjo descrito.",
    fonte: {
      titulo: "Módulo 1 — Administração Pública e o Contexto Institucional Contemporâneo, ENAP",
      url: "https://repositorio.enap.gov.br/bitstream/1/2260/1/1.%20Apostila%20-%20M%C3%B3dulo%201%20-%20Administra%C3%A7%C3%A3o%20P%C3%BAblica.pdf",
    },
    id: "cetesb-dia3-26",
    indiceCorreta: 0,
    nivel: 2,
    subtema: "Teorias organizacionais: burocracia weberiana",
  },
  {
    alternativas: [
      "O órgão pode adotar a finalidade comercial da empresa se a demanda justificar a ampliação do serviço.",
      "O órgão deve evitar critérios de custo e qualidade, pois são próprios de organizações privadas.",
      "O órgão deve priorizar a finalidade pública e atuar nos limites jurídicos, podendo empregar ferramentas gerenciais de análise de custos e qualidade.",
      "A empresa e o órgão têm a mesma liberdade de atuação, desde que divulguem os resultados do serviço.",
      "O órgão deve priorizar a conveniência interna, enquanto a empresa responde às necessidades gerais da sociedade.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma empresa e um órgão público estudam ampliar um serviço de orientação ambiental. A equipe pública avalia demanda, custos e qualidade, mas também precisa justificar que o desenho atende à finalidade coletiva e respeita as competências e normas aplicáveis. Qual análise distingue adequadamente a gestão pública da privada nesse caso?",
    explicacao:
      "A gestão pública orienta-se por finalidades coletivas e está juridicamente vinculada, mas pode usar instrumentos gerenciais para avaliar custos, demanda e qualidade. As alternativas confundem métodos de gestão com a finalidade institucional ou atribuem à Administração liberdade equivalente à privada.",
    fonte: {
      titulo: "Módulo 1 — Administração Pública e o Contexto Institucional Contemporâneo, ENAP",
      url: "https://repositorio.enap.gov.br/bitstream/1/2260/1/1.%20Apostila%20-%20M%C3%B3dulo%201%20-%20Administra%C3%A7%C3%A3o%20P%C3%BAblica.pdf",
    },
    id: "cetesb-dia3-27",
    indiceCorreta: 2,
    nivel: 3,
    subtema: "Gestão pública e gestão privada",
  },
  {
    alternativas: [
      "Substituir os canais institucionais por um grupo informal e considerar suas mensagens como deliberações conjuntas.",
      "Centralizar a circulação de dados em um órgão e suspender o compartilhamento até a conclusão de sua análise.",
      "Permitir que cada órgão divulgue conclusões sem alinhar termos, fontes ou destinatários das informações.",
      "Reunir os órgãos em uma equipe única e atribuir à rede a competência decisória de todos os participantes.",
      "Definir pontos de contato, formatos de registro e rotinas de compartilhamento, preservando atribuições e decisões próprias de cada órgão.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Após um evento de mortandade de peixes, equipes de diferentes órgãos precisam compartilhar observações, coordenar coletas e encaminhar informações às respectivas autoridades. Qual prática favorece a comunicação em rede sem confundir cooperação com transferência de competências?",
    explicacao:
      "Pontos de contato e padrões de troca tornam a comunicação entre organizações mais coordenada, sem deslocar competências formais. A rede apoia articulação e circulação de informações; não transforma por si só mensagens informais ou uma equipe conjunta em autoridade decisória substituta.",
    fonte: {
      titulo: "Módulo V — Gestão de Pessoas, ENAP",
      url: "https://repositorio.enap.gov.br/items/d8093ecf-6222-40c6-975c-3fc85527c025",
    },
    id: "cetesb-dia3-28",
    indiceCorreta: 4,
    nivel: 4,
    subtema: "Redes organizacionais e comunicação interorganizacional",
  },
  {
    alternativas: [
      "A remuneração determina por si só o nível de motivação, tornando desnecessário investigar outros fatores.",
      "A motivação varia entre pessoas e pode relacionar-se a necessidades, valores e condições do ambiente de trabalho.",
      "A motivação decorre principalmente do cumprimento de procedimentos formais e independe da percepção dos servidores.",
      "A motivação pode ser inferida diretamente pelo volume de tarefas atribuídas a cada servidor.",
      "A motivação é uniforme entre integrantes de uma equipe quando todos ocupam funções equivalentes.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma unidade percebe queda de participação em atividades de revisão técnica. Para compreender o problema antes de propor mudanças, a chefia conversa com a equipe sobre obstáculos, interesses profissionais e condições de trabalho. Qual interpretação sobre motivação é mais adequada?",
    explicacao:
      "A motivação é influenciada por fatores diversos, incluindo necessidades e valores individuais, além de estímulos do ambiente; por isso, a escuta ajuda a identificar fatores pertinentes. Remuneração e volume de trabalho podem importar, mas não determinam sozinhos a motivação nem a tornam uniforme.",
    fonte: {
      titulo: "Módulo V — Gestão de Pessoas, ENAP",
      url: "https://repositorio.enap.gov.br/bitstreams/939a4a54-71e0-4712-be2f-1369871cc508/download",
    },
    id: "cetesb-dia3-29",
    indiceCorreta: 1,
    nivel: 1,
    subtema: "Motivação no trabalho",
  },
  {
    alternativas: [
      "Manter as decisões concentradas na chefia e limitar as perguntas para uniformizar a execução.",
      "Aguardar que a equipe resolva suas dúvidas sem orientação, para estimular autonomia desde o início.",
      "Distribuir tarefas sem discutir dependências e avaliar o grupo apenas ao final da campanha.",
      "Esclarecer papéis e expectativas, ouvir dificuldades, oferecer orientação e ajustar o apoio conforme o grupo ganha domínio.",
      "Substituir a orientação técnica por incentivo geral, deixando que cada servidor defina suas prioridades.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma equipe recém-formada está insegura sobre papéis e sequência de trabalho em uma campanha de campo. A liderança quer fortalecer a capacidade do grupo sem perder de vista as entregas institucionais. Qual conduta é mais apropriada?",
    explicacao:
      "A liderança pode dar clareza inicial de papéis e expectativas, manter escuta e feedback e desenvolver gradualmente a equipe, ajustando o apoio às necessidades observadas. O controle rígido, a ausência de orientação ou a delegação sem alinhamento não atendem ao contexto apresentado.",
    fonte: {
      titulo: "Módulo V — Gestão de Pessoas, ENAP",
      url: "https://repositorio.enap.gov.br/bitstreams/939a4a54-71e0-4712-be2f-1369871cc508/download",
    },
    id: "cetesb-dia3-30",
    indiceCorreta: 3,
    nivel: 2,
    subtema: "Liderança e desenvolvimento de equipes",
  },
  {
    alternativas: [
      "A triagem é operação recorrente; a implantação é projeto temporário com entrega específica.",
      "A triagem é projeto por envolver etapas definidas; a implantação é processo por gerar registros recorrentes.",
      "As duas frentes são processos, pois ambas contribuem para a prestação de um serviço público.",
      "A triagem e a implantação são projetos, pois ambas envolvem atividades coordenadas por servidores.",
      "A triagem é atividade ocasional; a implantação é processo contínuo enquanto houver sistema em uso.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma unidade realiza regularmente a triagem de denúncias ambientais e, em paralelo, recebeu prazo definido para implantar um novo sistema de registro. Como classificar essas duas frentes de trabalho?",
    explicacao:
      "A triagem descrita é uma atividade recorrente que sustenta o serviço, enquanto a implantação tem prazo e entrega definidos, características de projeto temporário. O uso contínuo do sistema após sua implantação não transforma a iniciativa de implantação em processo operacional.",
    fonte: {
      titulo:
        "What is a Project, Examples and the Project Lifecycle — Project Management Institute",
      url: "https://www.pmi.org/about/what-is-a-project",
    },
    id: "cetesb-dia3-31",
    indiceCorreta: 0,
    nivel: 3,
    subtema: "Processos e projetos",
  },
  {
    alternativas: [
      "Decisão ótima, pois a adoção de requisitos mínimos comprova que todas as opções foram comparadas.",
      "Decisão intuitiva, pois a existência de informação incompleta dispensa critérios explícitos de escolha.",
      "Decisão satisfatória, compatível com racionalidade limitada, pois seleciona opção aceitável diante de limites de informação e tempo.",
      "Decisão incremental, pois qualquer escolha sob prazo curto consiste em manter a alternativa vigente.",
      "Decisão participativa, pois a análise de opções demonstra que a decisão foi tomada por consenso.",
    ],
    categoria: "Administração Pública",
    disciplinasIntegradas: [],
    enunciado:
      "Uma coordenação precisa escolher um protocolo para atender uma demanda crescente. Há prazo curto, dados incompletos e várias alternativas; a equipe definiu requisitos mínimos de segurança e viabilidade, comparou opções e identificou uma que os atende, embora não seja possível demonstrar que seja a melhor entre todas as concebíveis. Qual interpretação descreve melhor essa decisão?",
    explicacao:
      "Com tempo e informação limitados, pode ser racional selecionar uma alternativa que satisfaça critérios relevantes, sem afirmar que se encontrou a melhor solução possível entre todas. Isso corresponde à decisão satisfatória; as demais classificações presumem otimização, intuição sem critérios, continuidade automática ou consenso não informado pelo caso.",
    fonte: {
      titulo: "Teorias da Administração Pública — Bacharelado em Administração Pública, CECIERJ",
      url: "https://canal.cecierj.edu.br/012016/bff2116121f3abd748394c59eea14c03.pdf",
    },
    id: "cetesb-dia3-32",
    indiceCorreta: 2,
    nivel: 4,
    subtema: "Análise de decisão sob racionalidade limitada",
  },
  {
    alternativas: [
      "Demonstra que o composto causou doença clínica em todos os participantes avaliados.",
      "Identifica a instalação emissora quando a concentração urinária supera a média populacional.",
      "Substitui a avaliação ambiental porque quantifica diretamente a concentração no solo e na água.",
      "Permite estimar a dose externa sem considerar metabolismo ou modelo toxicocinético.",
      "Pode indicar exposição interna integrada, mas não identifica por si só a fonte ou a via responsável.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em estudo de exposição humana a contaminantes, foram medidos metabólitos de um composto na urina de moradores. Qual interpretação do biomarcador é mais adequada?",
    explicacao:
      "Biomonitoramento mede substâncias, metabólitos ou marcadores em matrizes biológicas e pode refletir exposição por múltiplas vias. Sem informação adicional, não determina fonte, rota ou efeito clínico causal.",
    fonte: {
      titulo: "EPA ExpoBox — Exposure Reconstruction: Biomonitoring and Reverse Dosimetry",
      url: "https://www.epa.gov/expobox/exposure-reconstruction-biomonitoring-and-reverse-dosimetry",
    },
    id: "cetesb-dia3-33",
    indiceCorreta: 4,
    nivel: 1,
    subtema: "Biomonitoramento e biomarcadores de exposição",
  },
  {
    alternativas: [
      "A tendência comprova que qualquer concentração detectável causará efeito idêntico em ecossistemas naturais.",
      "A tendência é compatível com associação dose-resposta no intervalo avaliado, sem estabelecer sozinha causalidade ambiental ou risco em campo.",
      "A tendência permite definir um limite seguro universal sem considerar espécie, duração ou desfecho.",
      "A tendência demonstra que os organismos do controle também receberam dose biologicamente relevante.",
      "A tendência torna desnecessário comparar o ensaio com controles e condições de exposição.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em ensaio com organismos aquáticos, a curva de dose-resposta mostra aumento da frequência de efeitos à medida que cresce a concentração testada. Qual conclusão é cientificamente mais apropriada?",
    explicacao:
      "A relação observada sustenta uma associação entre concentração e resposta nas condições experimentais. A extrapolação para ambiente natural exige considerar endpoint, duração, espécie, exposição e incerteza; o controle continua necessário.",
    fonte: {
      titulo: "Technical Overview of Ecological Risk Assessment — EPA",
      url: "https://www.epa.gov/pesticide-science-and-assessing-pesticide-risks/technical-overview-ecological-risk-assessment-0",
    },
    id: "cetesb-dia3-34",
    indiceCorreta: 1,
    nivel: 2,
    subtema: "Ecotoxicologia e relação dose-resposta",
  },
  {
    alternativas: [
      "O nitrato indica prioritariamente intrusão salina marinha, sem relação com uso agrícola ou saneamento.",
      "A elevação comprova que o aquífero está confinado e protegido por camada argilosa contínua.",
      "A concentração elevada demonstra que a desnitrificação foi completa antes da chegada ao poço.",
      "O nitrato pode indicar aporte difuso associado à agricultura ou ao esgoto e persistir em condições anaeróbias.",
      "O nitrato é instável em condições anaeróbias e, por isso, não serve como indicador de poluição difusa.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em poços de uma área rural paulista, o nitrato apresentou aumento espacial e temporal. Qual interpretação inicial é consistente com a avaliação da CETESB?",
    explicacao:
      "A CETESB relaciona nitrato em água subterrânea a atividades agrícolas e esgotos sanitários e observa sua persistência em condições anaeróbias. O dado é indicador de possível poluição difusa, não prova isolada de uma fonte única.",
    fonte: {
      titulo: "CETESB — Poluição das águas subterrâneas",
      url: "https://www.cetesb.sp.gov.br/cetesb/qualidade_ambiental/agua/aguas_subterraneas/informacoes_basicas/poluicao_das_aguas_subterraneas",
    },
    id: "cetesb-dia3-35",
    indiceCorreta: 3,
    nivel: 3,
    subtema: "Ciclos biogeoquímicos: nitrogênio em águas subterrâneas",
  },
  {
    alternativas: [
      "Definir frascos, filtração quando pertinente, preservação e prazo conforme analito e método, registrando os procedimentos em campo.",
      "Usar um frasco único sem preservação para todos os analitos e ajustar a preparação após a chegada ao laboratório.",
      "Filtrar todas as amostras no laboratório, inclusive as destinadas à fração total, para uniformizar o processamento.",
      "Manter as amostras sob luz direta para estabilizar os metais antes da análise instrumental.",
      "Aumentar o tempo de armazenamento sem registro, desde que a amostra permaneça visualmente inalterada.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Uma equipe planeja analisar metais dissolvidos e metais totais em amostras de água. Qual procedimento favorece a representatividade e a comparabilidade dos resultados?",
    explicacao:
      "A preservação é dependente do analito e do método; filtração altera a fração medida, distinguindo metal dissolvido de total. Procedimentos e prazos controlados reduzem alterações e permitem interpretar resultados.",
    fonte: {
      titulo:
        "CETESB — Guia Nacional de Coleta e Preservação de Amostras: Água, Sedimento, Comunidades Aquáticas e Efluentes Líquidos",
      url: "https://www.cetesb.sp.gov.br/dx/api/dam/v1/collections/6e5e4c47-2a23-486e-973f-ba9a1395e865/items/9d3d3f74-b4df-4f8f-9923-0e69a85a0690/renditions/633536b7-1a7d-4228-81f0-8ac0964388ba?binary=true",
    },
    id: "cetesb-dia3-36",
    indiceCorreta: 0,
    nivel: 4,
    subtema: "Coleta e preservação de amostras ambientais",
  },
  {
    alternativas: [
      "O banco de sementes é conservação in situ, e a proteção no habitat é ex situ.",
      "Ambas são ex situ, pois dependem de planejamento e manejo institucional.",
      "O banco de sementes é conservação ex situ, e a proteção das populações no habitat é in situ.",
      "Ambas são in situ, pois preservam material genético de espécies nativas.",
      "A proteção de populações no habitat é restauração, e o banco de sementes é manejo de fauna.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Um programa mantém sementes viáveis de espécies ameaçadas em banco de germoplasma e, em paralelo, protege populações em áreas naturais. Como se classificam essas estratégias?",
    explicacao:
      "Conservação ex situ mantém componentes da biodiversidade fora do habitat natural, como em bancos de sementes. A proteção de espécies em seus ambientes naturais corresponde à conservação in situ.",
    fonte: {
      titulo: "Convenção sobre Diversidade Biológica — texto da Convenção, artigo 2º",
      url: "https://www.cbd.int/convention/text/",
    },
    id: "cetesb-dia3-37",
    indiceCorreta: 2,
    nivel: 1,
    subtema: "Conservação in situ e ex situ",
  },
  {
    alternativas: [
      "Menor proporção de borda e maior área interior, devido ao aumento do perímetro do fragmento.",
      "Conectividade funcional automaticamente maior, pois recortes ampliam a área de contato entre habitats.",
      "Redução de efeitos de borda, pois formas estreitas distribuem os impactos por mais área.",
      "Fluxo gênico necessariamente superior, independentemente da distância entre fragmentos e da matriz.",
      "Maior proporção de borda em relação ao interior, com maior exposição a alterações microclimáticas nas margens.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Uma análise de paisagem compara dois fragmentos florestais de área semelhante: um compacto e outro estreito e recortado. Qual expectativa é mais consistente para o fragmento recortado?",
    explicacao:
      "Mantida área semelhante, uma forma alongada ou recortada tende a apresentar mais perímetro e maior razão borda/interior. Isso pode ampliar efeitos de borda; conectividade e fluxo gênico também dependem da matriz, das espécies e da configuração espacial.",
    fonte: {
      titulo:
        "Haddad et al. — Habitat fragmentation and its lasting impact on Earth's ecosystems, Science Advances",
      url: "https://www.science.org/doi/10.1126/sciadv.1500052",
    },
    id: "cetesb-dia3-38",
    indiceCorreta: 4,
    nivel: 2,
    subtema: "Ecologia da paisagem e efeitos de borda",
  },
  {
    alternativas: [
      "Adotar plantio uniforme de alta densidade em toda a área, sem avaliar solo, histórico ou vegetação remanescente.",
      "Diagnosticar limitações locais e combinar controle de fatores de degradação com técnicas de nucleação, semeadura ou plantio conforme o potencial de regeneração.",
      "Aplicar fertilização intensiva antes de identificar a limitação ecológica e as espécies de referência.",
      "Remover a vegetação remanescente para padronizar as condições de estabelecimento das mudas.",
      "Interromper o monitoramento após o plantio, pois a implantação representa a conclusão do processo ecológico.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em uma área degradada, a regeneração natural é escassa, há solo exposto e fontes de propágulos distantes. Qual decisão técnica tende a ser mais apropriada no planejamento da restauração?",
    explicacao:
      "A escolha de técnicas deve partir do diagnóstico e das barreiras à regeneração; medidas podem incluir controle de degradação e estímulo à regeneração, semeadura ou plantio. O monitoramento permite avaliar estabelecimento e ajustar o manejo.",
    fonte: {
      titulo:
        "Embrapa/Jardim Botânico do Rio de Janeiro — Manual Técnico para a Restauração de Áreas Degradadas",
      url: "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/944591/1/manualtecnicorestauracao.pdf",
    },
    id: "cetesb-dia3-39",
    indiceCorreta: 1,
    nivel: 3,
    subtema: "Restauração ecológica e seleção de técnicas",
  },
  {
    alternativas: [
      "A presença de estrato herbáceo contínuo caracteriza floresta ombrófila densa em estágio maduro.",
      "Árvores tortuosas indicam necessariamente uma comunidade pioneira de restinga sobre areia marinha.",
      "O mosaico demonstra que a área não pertence ao Cerrado, pois biomas apresentam estrutura uniforme.",
      "A variação estrutural pode corresponder a um gradiente de fisionomias savânicas, condicionado por fatores ambientais e histórico de perturbação.",
      "A baixa altura do estrato arbóreo confirma que o local é uma formação de manguezal interiorana.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em uma área do interior paulista, o levantamento registra árvores baixas e tortuosas, arbustos e estrato herbáceo contínuo, em mosaico com manchas mais abertas. Qual interpretação fisionômica é compatível com o Cerrado?",
    explicacao:
      "O Cerrado inclui formações com variação de cobertura lenhosa e componente herbáceo, formando gradiente de campo a savana e formações florestais. Uma fisionomia deve ser interpretada com contexto ambiental e composição, não por um único traço isolado.",
    fonte: {
      titulo: "IBGE — Manual Técnico da Vegetação Brasileira",
      url: "https://biblioteca.ibge.gov.br/visualizacao/livros/liv63011.pdf",
    },
    id: "cetesb-dia3-40",
    indiceCorreta: 3,
    nivel: 4,
    subtema: "Fisionomias do Cerrado paulista",
  },
  {
    alternativas: [
      "Integra espécies lenhosas com cultivos agrícolas e/ou criação animal na mesma unidade de manejo, no espaço ou no tempo.",
      "Mantém um único cultivo anual e elimina componentes arbóreos para simplificar a colheita.",
      "Substitui o manejo do solo por adubação mineral e dispensa planejamento da sucessão de espécies.",
      "Utiliza exclusivamente árvores nativas em plantio homogêneo sem produção agrícola associada.",
      "Concentra a produção em uma espécie arbórea e exclui cultivos temporários durante toda a rotação.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em um sistema agroflorestal implantado para recuperar área rural, qual característica distingue o arranjo de uma monocultura agrícola convencional?",
    explicacao:
      "Sistemas agroflorestais combinam componentes arbóreos com culturas agrícolas e, em alguns modelos, animais, de modo integrado no espaço ou ao longo do tempo. A composição e o manejo variam conforme os objetivos produtivos e ambientais.",
    fonte: {
      titulo: "Embrapa — Sistemas Agroflorestais e Código Florestal",
      url: "https://www.embrapa.br/codigo-florestal/sistemas-agroflorestais-safs",
    },
    id: "cetesb-dia3-41",
    indiceCorreta: 0,
    nivel: 1,
    subtema: "Manejo florestal e sistemas agroflorestais",
  },
  {
    alternativas: [
      "Instalar placas de advertência em intervalos regulares sem relacioná-las aos registros de ocorrência ou ao uso da paisagem.",
      "Construir passagens de fauna sem avaliar espécies-alvo, localização, acessos ou conectividade com habitats.",
      "Priorizar os trechos críticos com base em registros e implantar medidas adequadas ao local, como passagens associadas a cercas direcionadoras.",
      "Aumentar a velocidade permitida nos trechos críticos para reduzir o tempo de exposição dos animais à pista.",
      "Concentrar a intervenção em áreas sem registros, pois os pontos de atropelamento indicam ausência de fauna residente.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Após identificar trechos rodoviários com concentração de atropelamentos de fauna, qual medida combina melhor diagnóstico e mitigação?",
    explicacao:
      "O planejamento de mitigação começa pela identificação dos segmentos críticos e das espécies e condições locais. Passagens podem ser combinadas com cercas direcionadoras, com posicionamento e monitoramento adequados; sinalização isolada pode não resolver o risco.",
    fonte: {
      titulo: "DNIT — Segurança Viária e Conservação da Fauna: medidas de mitigação de impactos",
      url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/meio-ambiente/livro-seguranca-viaria-e-conservacao-da-fauna/livro-dnit-mitigacao-de-impacto_digital_072026.pdf",
    },
    id: "cetesb-dia3-42",
    indiceCorreta: 2,
    nivel: 2,
    subtema: "Mitigação de impactos viários sobre a fauna",
  },
  {
    alternativas: [
      "A composição demonstra que a concentração de um contaminante específico excedeu um limite regulatório conhecido.",
      "O aumento de táxons tolerantes comprova enriquecimento por fósforo como causa única da mudança.",
      "A resposta substitui a identificação taxonômica e dispensa a avaliação de condições do hábitat.",
      "A redução de organismos sensíveis indica melhora, pois diminui a competição por recursos no riacho.",
      "O padrão pode sinalizar alteração da qualidade ambiental e deve ser interpretado com dados físico-químicos, habitat e sazonalidade.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em um riacho, o monitoramento encontrou redução de táxons de macroinvertebrados sensíveis e aumento relativo de táxons tolerantes. Qual inferência é mais adequada?",
    explicacao:
      "A composição de macroinvertebrados bentônicos pode refletir condições integradas do ambiente, mas sua interpretação depende de identificação, habitat, época e outras medidas. Ela não determina isoladamente o contaminante ou a causa da alteração.",
    fonte: {
      titulo: "CETESB — Guia Nacional de Coleta e Preservação de Amostras: comunidades aquáticas",
      url: "https://www.cetesb.sp.gov.br/dx/api/dam/v1/collections/6e5e4c47-2a23-486e-973f-ba9a1395e865/items/9d3d3f74-b4df-4f8f-9923-0e69a85a0690/renditions/633536b7-1a7d-4228-81f0-8ac0964388ba?binary=true",
    },
    id: "cetesb-dia3-43",
    indiceCorreta: 4,
    nivel: 3,
    subtema: "Comunidades aquáticas: indicadores biológicos",
  },
  {
    alternativas: [
      "Considerar a falha como causa confirmada e atribuir todos os casos relatados ao sistema de abastecimento.",
      "Definir caso e período, comparar exposições entre grupos e integrar dados clínicos, laboratoriais e da água.",
      "Analisar apenas uma amostra de água coletada após o reparo e usar o resultado para excluir exposição anterior.",
      "Restringir a investigação às pessoas que procuraram atendimento e desconsiderar a população exposta.",
      "Contar relatos sem definir caso ou denominador e comparar diretamente com totais de outro município.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Após uma falha no abastecimento e relatos de gastroenterite em um bairro, a vigilância precisa investigar possível associação com água de consumo. Qual abordagem epidemiológica inicial é mais consistente?",
    explicacao:
      "Uma investigação deve definir caso, população e janela temporal, avaliar exposições e reunir evidências epidemiológicas e ambientais. Uma associação temporal justifica investigação, mas não estabelece por si só a fonte causal.",
    fonte: {
      titulo: "Ministério da Saúde — Guia de Vigilância em Saúde, investigação de surtos",
      url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_vigilancia_saude_6ed_v1.pdf",
    },
    id: "cetesb-dia3-44",
    indiceCorreta: 1,
    nivel: 4,
    subtema: "Epidemiologia ambiental e saneamento",
  },
  {
    alternativas: [
      "Cor da água, direção predominante dos ventos e cobertura de nuvens na área de estudo.",
      "Uso recreativo do poço, distância até a sede municipal e densidade de tráfego local.",
      "Concentração do contaminante no ar externo, temperatura média anual e declividade regional.",
      "Tipo de aquífero, profundidade do nível d’água e propriedades dos estratos acima da zona saturada.",
      "Número de poços cadastrados, sem considerar a geologia ou a profundidade do aquífero.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em avaliação de risco de contaminação de aquífero, qual conjunto de características contribui para estimar a vulnerabilidade intrínseca?",
    explicacao:
      "A CETESB destaca o tipo de aquífero, a profundidade do nível d’água e as características litológicas e de consolidação das camadas sobrejacentes como aspectos da vulnerabilidade. Esses fatores condicionam a possibilidade de contaminantes alcançarem a zona saturada.",
    fonte: {
      titulo: "CETESB — Poluição das águas subterrâneas",
      url: "https://www.cetesb.sp.gov.br/cetesb/qualidade_ambiental/agua/aguas_subterraneas/informacoes_basicas/poluicao_das_aguas_subterraneas",
    },
    id: "cetesb-dia3-45",
    indiceCorreta: 3,
    nivel: 1,
    subtema: "Hidrogeologia e migração de contaminantes",
  },
  {
    alternativas: [
      "Caracterizar contaminante, hidrogeologia e condições geoquímicas, verificando se microrganismos podem degradá-lo no local.",
      "Aplicar nutrientes em toda a área antes de definir a extensão da pluma ou avaliar a resposta biológica.",
      "Presumir que a biodegradação eliminará todo contaminante sem gerar produtos intermediários.",
      "Escolher a técnica apenas pelo custo inicial, sem avaliar receptores ou metas de remediação.",
      "Interromper a amostragem após detectar microrganismos, pois sua presença comprova remediação completa.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em um aquífero com pluma dissolvida de contaminante biodegradável, a equipe avalia biorremediação in situ. Qual condição favorece uma decisão tecnicamente fundamentada?",
    explicacao:
      "A biorremediação requer diagnóstico da pluma, meio geológico, condições redox e nutrientes, além de evidência de biodegradação e acompanhamento de produtos e metas. A presença de microrganismos, isoladamente, não comprova a redução do risco ou a conclusão da remediação.",
    fonte: {
      titulo: "CETESB — Manual de Gerenciamento de Áreas Contaminadas",
      url: "https://cetesb.sp.gov.br/areas-contaminadas/documentacao/manual-de-gerenciamento-de-areas-contaminadas/",
    },
    id: "cetesb-dia3-46",
    indiceCorreta: 0,
    nivel: 2,
    subtema: "Remediação de áreas contaminadas",
  },
  {
    alternativas: [
      "Emissão direta de ozônio por motores a combustão, seguida de acúmulo junto ao solo durante o dia.",
      "Reação de dióxido de enxofre com vapor d’água, que produz ozônio como principal produto atmosférico.",
      "Reações fotoquímicas envolvendo óxidos de nitrogênio e compostos orgânicos voláteis formam oxidantes secundários, entre eles o ozônio.",
      "Liberação de ozônio pela ressuspensão de partículas minerais em vias urbanas sob insolação.",
      "Transformação noturna de monóxido de carbono em ozônio sem participação de precursores nitrogenados.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Em dias ensolarados, medições urbanas indicam formação de ozônio na baixa atmosfera. Qual mecanismo é compatível com a descrição da CETESB?",
    explicacao:
      "A CETESB caracteriza o ozônio troposférico como poluente secundário: forma-se em reações fotoquímicas envolvendo NOx e COVs na presença de luz solar, em vez de ser emitido diretamente pelos veículos.",
    fonte: {
      titulo: "CETESB — Poluentes atmosféricos",
      url: "https://www.cetesb.sp.gov.br/cetesb/qualidade_ambiental/ar/informacoes_basicas/poluentes",
    },
    id: "cetesb-dia3-47",
    indiceCorreta: 2,
    nivel: 3,
    subtema: "Poluentes atmosféricos secundários",
  },
  {
    alternativas: [
      "Reduzir danos de cheias é mitigação; conservar carbono corresponde à adaptação.",
      "Ambas são adaptação, pois as ações ocorrem em ecossistemas terrestres.",
      "Ambas são mitigação, pois podem modificar a cobertura vegetal local.",
      "A primeira é restauração sem relação climática e a segunda é adaptação por reduzir riscos de inundação.",
      "Reduzir danos de cheias é adaptação; aumentar ou conservar estoques de carbono contribui para mitigação.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Um município propõe restaurar várzeas para reduzir danos de cheias futuras e, ao mesmo tempo, contabilizar carbono armazenado na vegetação e no solo. Como se classificam os objetivos?",
    explicacao:
      "Adaptação reduz vulnerabilidade ou danos associados aos impactos climáticos, como cheias. Mitigação reduz emissões ou aumenta remoções e estoques de gases de efeito estufa; uma mesma ação pode oferecer co-benefícios, mas os objetivos aqui são distintos.",
    fonte: {
      titulo: "IPCC — AR6 WGII, Summary for Policymakers",
      url: "https://www.ipcc.ch/report/ar6/wg2/chapter/summary-for-policymakers/",
    },
    id: "cetesb-dia3-48",
    indiceCorreta: 4,
    nivel: 4,
    subtema: "Adaptação e mitigação das mudanças climáticas",
  },
  {
    alternativas: [
      "Tratamento de fim de tubo, com controle após a geração de efluentes e resíduos.",
      "Prevenção da poluição, com uso mais eficiente de insumos e redução de resíduos na fonte.",
      "Compensação ambiental, com reposição de recursos sem alterar o processo produtivo.",
      "Diluição de poluentes, com aumento de vazões para reduzir concentrações medidas.",
      "Remediação corretiva, com retirada de contaminantes do solo após o encerramento da atividade.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Uma indústria revisa seu processo para reduzir perdas de matéria-prima, recircular água de processo e diminuir o consumo de energia por unidade produzida. Qual abordagem descreve melhor essa estratégia?",
    explicacao:
      "Reduzir perdas e consumo de insumos na origem é prevenção da poluição e eficiência de recursos. Tratamento de fim de tubo atua após a geração do resíduo e não descreve as mudanças de processo indicadas.",
    fonte: {
      titulo: "UNEP — Resource Efficient and Cleaner Production",
      url: "https://www.unep.org/explore-topics/resource-efficiency/what-we-do/resource-efficient-and-cleaner-production",
    },
    id: "cetesb-dia3-49",
    indiceCorreta: 1,
    nivel: 1,
    subtema: "Prevenção da poluição e eficiência energética",
  },
  {
    alternativas: [
      "Comparar imagens de sensores diferentes sem correção, pois a classificação temática remove diferenças radiométricas.",
      "Escolher datas com estações distintas para maximizar contraste e assumir que toda diferença representa mudança real.",
      "Usar apenas o número de pixels classificados como vegetação, sem validar limites ou erros do mapa.",
      "Harmonizar resolução, sistema de referência, época fenológica e critérios de classificação, avaliando a acurácia com dados de referência.",
      "Sobrepor imagens sem georreferenciamento, pois a escala visual permite corrigir deslocamentos durante a interpretação.",
    ],
    categoria: "Conhecimentos Específicos - Biologia",
    disciplinasIntegradas: [],
    enunciado:
      "Uma equipe usa imagens de satélite de duas datas para mapear mudança de cobertura vegetal. Qual procedimento melhora a comparabilidade da classificação?",
    explicacao:
      "Comparações temporais exigem compatibilidade geométrica e espectral e consideração da sazonalidade, além de classificação consistente. Avaliação com dados de referência permite estimar erros e distinguir mudança real de diferença metodológica.",
    fonte: {
      titulo: "IBGE — Contas de Ecossistemas: o uso da terra nos biomas brasileiros 2000–2018",
      url: "https://biblioteca.ibge.gov.br/visualizacao/livros/liv101753.pdf",
    },
    id: "cetesb-dia3-50",
    indiceCorreta: 3,
    nivel: 2,
    subtema: "Sensoriamento remoto e cartografia ambiental",
  },
];
