import type { CategoriaQuestao, Questao } from "./questions";

type RawQuestion = {
  id: string;
  categoria: string;
  subtema: string;
  enunciado: string;
  alternativas: string[];
  indiceCorreta: number;
  explicacao: string;
  fonte: { titulo: string; url: string };
  disciplinasIntegradas: CategoriaQuestao[];
};

/** Segundo lote de 50 questões diárias, distribuídas conforme o Anexo III do edital CETESB 2026. */
const raw = [
  {
    id: "cetesb-dia2-01",
    categoria: "Língua Portuguesa",
    subtema: "Interpretação de texto",
    enunciado:
      "Leia o trecho: ‘A série de medições do córrego mostrou aumento de turbidez após as chuvas. Como o fenômeno também foi observado em pontos a montante, a equipe recomendou ampliar a amostragem antes de atribuí-lo a uma fonte local.’ A recomendação decorre principalmente da necessidade de",
    alternativas: [
      "confirmar que a chuva foi a única causa das alterações observadas.",
      "identificar uma fonte local antes de considerar os demais pontos.",
      "evitar uma conclusão causal sem ampliar a base de observações.",
      "substituir os resultados da série por medições de outros períodos.",
      "desconsiderar a turbidez, pois ela variou em mais de um ponto.",
    ],
    indiceCorreta: 2,
    explicacao:
      "A observação em pontos a montante torna prematura a atribuição do aumento a uma fonte local; ampliar a amostragem ajuda a sustentar uma conclusão causal mais segura. As demais alternativas distorcem a cautela expressa no trecho.",
    fonte: {
      titulo: "Qualidade das águas interiores no estado de São Paulo 2019 — CETESB",
      url: "https://repositorio.cetesb.sp.gov.br/handle/123456789/3275",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-02",
    categoria: "Língua Portuguesa",
    subtema: "Crase e regência",
    enunciado:
      "Complete a frase do relatório segundo a norma-padrão: ‘A equipe retornou ___ área de coleta e comunicou ___ coordenação que as amostras seriam encaminhadas ___ laboratório central.’",
    alternativas: ["à — à — ao", "a — à — ao", "à — a — ao", "à — à — à", "a — a — no"],
    indiceCorreta: 0,
    explicacao:
      "Retornar exige a preposição ‘a’ e ‘área’ admite artigo feminino, resultando em ‘à área’. Comunicar algo a alguém: ‘à coordenação’. Já ‘encaminhar ao laboratório’ combina a preposição ‘a’ com artigo masculino ‘o’.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-03",
    categoria: "Língua Portuguesa",
    subtema: "Morfossintaxe: concordância verbal",
    enunciado: "Assinale a frase em que a concordância verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Houveram duas campanhas de coleta no trecho monitorado.",
      "Fazem três meses que o laboratório recebeu as amostras.",
      "Existe, nos anexos, resultados de diferentes estações.",
      "Foram identificadas alterações em duas estações de monitoramento.",
      "Segue anexas as planilhas consolidadas pela equipe.",
    ],
    indiceCorreta: 3,
    explicacao:
      "Em ‘foram identificadas’, o verbo concorda com o sujeito posposto ‘alterações’. ‘Haver’ com sentido de existir e ‘fazer’ indicando tempo decorrido são impessoais; nas outras opções também há desacordo entre verbo e sujeito ou entre ‘anexas’ e ‘planilhas’.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-04",
    categoria: "Língua Portuguesa",
    subtema: "Coesão referencial",
    enunciado:
      "Considere: ‘O laboratório recebeu amostras de três afluentes. Esses pontos foram incluídos na etapa seguinte de monitoramento.’ Para que a retomada seja inequívoca, qual substituição deve ser feita em ‘Esses pontos’ sem alterar o sentido pretendido?",
    alternativas: [
      "Esses resultados",
      "Essas amostras",
      "Esses afluentes",
      "Esses laboratórios",
      "Esses monitoramentos",
    ],
    indiceCorreta: 2,
    explicacao:
      "‘Esses pontos’ retoma os três afluentes, isto é, os locais mencionados no período anterior. As amostras e os resultados são elementos distintos, e a substituição precisa preservar a referência aos locais monitorados.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-05",
    categoria: "Língua Portuguesa",
    subtema: "Pontuação: oração subordinada adverbial",
    enunciado:
      "Assinale a alternativa em que a pontuação está adequada e preserva a relação de condição expressa no enunciado: ‘Se o nível do rio subir, a equipe repetirá a coleta.’",
    alternativas: [
      "A equipe, se o nível do rio subir repetirá a coleta.",
      "A equipe repetirá, a coleta se o nível do rio subir.",
      "Se o nível do rio subir a equipe, repetirá a coleta.",
      "A equipe repetirá a coleta, se o nível do rio subir.",
      "A equipe repetirá a coleta se, o nível do rio subir.",
    ],
    indiceCorreta: 3,
    explicacao:
      "A oração condicional anteposta fica separada da oração principal por vírgula. Quando a oração condicional vem depois, como na alternativa correta, a vírgula pode marcar a separação entre as orações; não se deve separar por vírgula o verbo de seu complemento.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-06",
    categoria: "Língua Portuguesa",
    subtema: "Regência verbal",
    enunciado:
      "Assinale a frase em que a regência verbal está adequada à norma-padrão, considerando o sentido indicado pelo contexto.",
    alternativas: [
      "O relatório visou à caracterização dos sedimentos do reservatório.",
      "A equipe assistiu os resultados do monitoramento na reunião.",
      "Os técnicos preferiram revisar os dados do que emitir uma conclusão.",
      "A pesquisadora informou aos gestores de que houve atraso na coleta.",
      "O parecer implicou em novas análises laboratoriais.",
    ],
    indiceCorreta: 0,
    explicacao:
      "No sentido de ter por objetivo, ‘visar’ rege a preposição ‘a’: ‘visou à caracterização’. ‘Assistir’, no sentido de presenciar, rege ‘a’; prefere-se uma coisa ‘a’ outra; ‘informar’ não admite simultaneamente ‘aos gestores de que’; e ‘implicar’, no sentido de acarretar, é transitivo direto.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-07",
    categoria: "Língua Portuguesa",
    subtema: "Conectivos: relação lógico-semântica",
    enunciado:
      "No trecho ‘Os valores de oxigênio dissolvido permaneceram dentro da faixa observada nos meses anteriores; contudo, a equipe recomendou nova coleta após a chuva’, o conectivo ‘contudo’ estabelece uma relação de",
    alternativas: [
      "explicação do motivo da estabilidade dos valores.",
      "conclusão decorrente da estabilidade das medições.",
      "adição de uma informação compatível com a anterior.",
      "alternância entre duas hipóteses de monitoramento.",
      "contraste entre a estabilidade observada e a recomendação de nova coleta.",
    ],
    indiceCorreta: 4,
    explicacao:
      "‘Contudo’ é conjunção adversativa: introduz uma ideia que contrasta com a expectativa sugerida pela estabilidade dos valores, isto é, a recomendação de repetir a coleta após a chuva.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-08",
    categoria: "Língua Portuguesa",
    subtema: "Reescrita: voz passiva e preservação de sentido",
    enunciado:
      "Assinale a reescrita que mantém o sentido e a correção gramatical de ‘A equipe técnica revisou os resultados antes da publicação do relatório.’",
    alternativas: [
      "Os resultados revisaram a equipe técnica antes da publicação do relatório.",
      "Os resultados foram revisados pela equipe técnica antes da publicação do relatório.",
      "A equipe técnica foi revisada pelos resultados antes da publicação do relatório.",
      "Antes da publicação do relatório, revisou-se os resultados pela equipe técnica.",
      "A revisão dos resultados pela equipe técnica antecederam a publicação do relatório.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A transformação para a voz passiva torna ‘os resultados’ sujeito paciente, mantém ‘pela equipe técnica’ como agente e preserva o marco temporal ‘antes da publicação’. As demais opções alteram os papéis semânticos ou apresentam erro de concordância/regência.",
    fonte: {
      titulo: "Manual de Redação da Presidência da República — consulta oficial",
      url: "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-09",
    categoria: "Raciocínio Lógico",
    subtema: "Dedução a partir de condicionais",
    enunciado:
      "Em um protocolo, são verdadeiras as premissas: se uma amostra é classificada como prioritária, então recebe análise ampliada; se recebe análise ampliada, então tem seus resultados revisados por dois analistas. A amostra X não teve seus resultados revisados por dois analistas. Qual conclusão decorre necessariamente das premissas?",
    alternativas: [
      "A amostra X não foi classificada como prioritária.",
      "A amostra X recebeu análise ampliada, mas não teve revisão dupla.",
      "A amostra X foi classificada como prioritária, mas não recebeu análise ampliada.",
      "A amostra X foi classificada como prioritária e teve revisão dupla.",
      "A amostra X recebeu análise ampliada e teve revisão dupla.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Se X tivesse recebido análise ampliada, teria seus resultados revisados por dois analistas. Como isso não ocorreu, X não recebeu análise ampliada. Pela primeira premissa, toda amostra prioritária receberia análise ampliada; portanto, X não foi classificada como prioritária.",
    fonte: {
      titulo:
        "Mathematics for Computer Science — Propositional Logic and Contrapositives, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session4.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-10",
    categoria: "Raciocínio Lógico",
    subtema: "Ordenação de relações",
    enunciado:
      "Quatro análises, A, B, C e D, serão feitas em sequência, uma por vez. Sabe-se que A ocorre antes de C, C antes de B, e D depois de B. Qual é a ordem determinada pelas condições?",
    alternativas: ["A, C, B, D.", "A, B, C, D.", "C, A, B, D.", "D, A, C, B.", "A, C, D, B."],
    indiceCorreta: 0,
    explicacao:
      "As relações formam a cadeia A antes de C, C antes de B e B antes de D. Portanto, a única ordem compatível é A, C, B, D.",
    fonte: {
      titulo: "Propositional Logic — validade e encadeamento de implicações, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session4.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-11",
    categoria: "Raciocínio Lógico",
    subtema: "Raciocínio verbal e validade de argumentos",
    enunciado:
      "Considere verdadeiras as afirmações: “Todos os relatórios revisados foram assinados” e “Nenhum relatório assinado está pendente de correção”. Um relatório R foi revisado. O que se conclui validamente?",
    alternativas: [
      "R foi assinado e não está pendente de correção.",
      "R está pendente, embora tenha sido assinado.",
      "R pode estar sem assinatura e sem correção pendente.",
      "Todo relatório não pendente foi revisado.",
      "Todo relatório assinado foi revisado.",
    ],
    indiceCorreta: 0,
    explicacao:
      "A primeira premissa implica que R foi assinado. A segunda estabelece que nenhum relatório assinado está pendente de correção; assim, R não está pendente.",
    fonte: {
      titulo: "Mathematics for Computer Science — Propositional Logic, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session4.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-12",
    categoria: "Raciocínio Lógico",
    subtema: "Raciocínio matemático com restos",
    enunciado:
      "Um número inteiro positivo N, ao ser dividido por 8, deixa resto 5. Qual é o resto da divisão de N + 19 por 8?",
    alternativas: ["0", "1", "2", "4", "6"],
    indiceCorreta: 0,
    explicacao:
      "N deixa resto 5 quando dividido por 8, e 19 deixa resto 3. Logo, N + 19 deixa resto 5 + 3 = 8, equivalente a resto 0 na divisão por 8.",
    fonte: {
      titulo:
        "Number Theory: Modular Arithmetic, Mathematics for Computer Science, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session12.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-13",
    categoria: "Raciocínio Lógico",
    subtema: "Orientação espacial",
    enunciado:
      "Uma equipe parte de um ponto voltada para o norte. Caminha 4 km para a frente, gira 90° à direita e percorre 3 km; depois gira 180° e percorre 3 km. Em relação ao ponto de partida, onde termina?",
    alternativas: [
      "4 km ao norte.",
      "3 km a leste.",
      "4 km ao sul.",
      "3 km a oeste.",
      "No ponto de partida.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Os dois deslocamentos horizontais têm sentidos opostos e o mesmo comprimento: 3 km para leste e 3 km para oeste. Eles se anulam, restando o deslocamento inicial de 4 km para norte.",
    fonte: {
      titulo: "Relative Motion, Distance, and Displacement, OpenStax Physics",
      url: "https://openstax.org/books/physics/pages/2-1-relative-motion-distance-and-displacement",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-14",
    categoria: "Raciocínio Lógico",
    subtema: "Conclusões necessárias e princípio das gavetas",
    enunciado:
      "Em um levantamento, 19 pontos de coleta são distribuídos entre 6 setores. Qual afirmação é necessariamente verdadeira, independentemente de como os pontos forem distribuídos?",
    alternativas: [
      "Pelo menos um setor contém 4 ou mais pontos.",
      "Cada setor contém pelo menos 3 pontos.",
      "Exatamente um setor contém 4 pontos.",
      "Pelo menos dois setores contêm 4 ou mais pontos.",
      "Um setor contém 19 pontos e os demais ficam vazios.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Se cada um dos seis setores tivesse no máximo três pontos, haveria no máximo 18 pontos. Como existem 19, ao menos um setor precisa conter quatro ou mais.",
    fonte: {
      titulo: "Counting: Pigeonhole Principle, Purdue University",
      url: "https://www.cs.purdue.edu/homes/ayg/CS182/Chapter6_2_pigeonhole.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-15",
    categoria: "Raciocínio Lógico",
    subtema: "Orientação temporal e ciclos semanais",
    enunciado:
      "Uma atividade começou numa segunda-feira, considerada o dia 1. Se ocorreu diariamente, em que dia da semana ocorreu a 45ª realização?",
    alternativas: [
      "Segunda-feira.",
      "Terça-feira.",
      "Quarta-feira.",
      "Quinta-feira.",
      "Sexta-feira.",
    ],
    indiceCorreta: 2,
    explicacao:
      "Entre a primeira e a 45ª realização decorrem 44 dias. Como 44 = 6 × 7 + 2, avançam-se dois dias da semana a partir de segunda-feira: quarta-feira.",
    fonte: {
      titulo:
        "Number Theory: Modular Arithmetic, Mathematics for Computer Science, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session12.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-16",
    categoria: "Raciocínio Lógico",
    subtema: "Raciocínio sequencial",
    enunciado:
      "Na sequência 6, 10, 17, 27, 40, cada termo após o primeiro é obtido somando ao anterior um incremento que cresce de 3 em 3. Qual é o próximo termo?",
    alternativas: ["53", "54", "55", "56", "57"],
    indiceCorreta: 3,
    explicacao:
      "Os incrementos apresentados são 4, 7, 10 e 13, crescendo de 3 em 3. O próximo incremento é 16; portanto, o termo seguinte é 40 + 16 = 56.",
    fonte: {
      titulo: "Sequences and Series, College Algebra, OpenStax",
      url: "https://openstax.org/books/college-algebra-2e/pages/9-1-sequences-and-their-notations",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-17",
    categoria: "Informática",
    subtema: "Windows 11 e gestão de arquivos",
    enunciado:
      "No Windows 11, uma servidora precisa recuperar uma versão anterior de um documento que foi alterado por engano. A pasta estava incluída em uma biblioteca protegida pelo Histórico de Arquivos, configurado previamente. Qual procedimento corresponde ao recurso?",
    alternativas: [
      "Abrir o Explorador de Arquivos, clicar com o botão direito na pasta original, escolher Restaurar versões anteriores e selecionar uma cópia disponível.",
      "Abrir o Gerenciador de Tarefas, localizar o documento na lista de processos e solicitar a recuperação do conteúdo anterior.",
      "Abrir as Propriedades do arquivo, selecionar Compatibilidade e retornar o documento ao estado salvo na sessão anterior.",
      "Abrir o Windows Update, consultar o histórico de atualizações e restaurar o documento junto com a atualização selecionada.",
      "Abrir a Lixeira, selecionar o documento alterado e recuperar automaticamente a versão gravada antes da edição.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O Histórico de Arquivos guarda versões de arquivos e pastas incluídos na configuração de backup. Para recuperar uma versão, acessa-se a pasta que continha o item e escolhe-se uma versão disponível; a Lixeira, por si, não recupera o histórico de edições de um arquivo que não foi excluído.",
    fonte: {
      titulo: "Fazer backup e restaurar com o Histórico de Arquivos",
      url: "https://support.microsoft.com/en-us/windows/recover-lost-or-deleted-files-7bf065bf-f1ea-0a78-c1cf-7dcf51cc8bfc",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-18",
    categoria: "Informática",
    subtema: "Word 2024 — revisão de documentos",
    enunciado:
      "Uma equipe está revisando um relatório no Word 2024. É necessário que inserções e exclusões feitas pelos revisores fiquem identificáveis para posterior avaliação, sem substituir imediatamente o texto original. Qual recurso atende a essa necessidade?",
    alternativas: [
      "Usar Controlar Alterações durante a edição e, depois, aceitar ou rejeitar cada alteração registrada.",
      "Usar Localizar e Substituir durante a edição e, depois, restaurar as ocorrências com o painel de navegação.",
      "Usar Comparar Documentos durante a edição e, depois, apagar as diferenças exibidas no documento combinado.",
      "Usar Controlar Alterações após a edição e, depois, converter o texto final em comentários marginais.",
      "Usar Restringir Edição durante a revisão e, depois, considerar cada bloqueio como uma alteração pendente.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Controlar Alterações registra inserções, exclusões e outras mudanças para revisão posterior. A equipe pode então aceitar ou rejeitar as marcações; o recurso não equivale a uma substituição imediata do texto original.",
    fonte: {
      titulo: "Controlar alterações no Word",
      url: "https://support.microsoft.com/en-us/word/training/track-changes-in-word",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-19",
    categoria: "Informática",
    subtema: "Excel 2024 — pesquisa e referência",
    enunciado:
      "Em uma planilha do Excel 2024, os códigos de amostra estão na coluna D e os resultados correspondentes na coluna B. A servidora precisa pesquisar um código e retornar o resultado localizado à esquerda. Qual solução é apropriada?",
    alternativas: [
      "Aplicar XLOOKUP, indicando a coluna D como matriz de pesquisa e a coluna B como matriz de retorno.",
      "Aplicar VLOOKUP, indicando a coluna D como primeira coluna e a coluna B como matriz de retorno.",
      "Aplicar HLOOKUP, indicando os códigos como primeira linha e os resultados como última linha da tabela.",
      "Aplicar MATCH, indicando a coluna D e esperando que a função retorne o conteúdo correspondente da coluna B.",
      "Aplicar INDEX, indicando apenas a coluna D e esperando que a função localize o código na coluna B.",
    ],
    indiceCorreta: 0,
    explicacao:
      "XLOOKUP permite pesquisar em uma matriz e retornar o valor correspondente de outra matriz, inclusive quando a coluna de retorno está à esquerda da coluna pesquisada. VLOOKUP exige que a pesquisa ocorra na primeira coluna da matriz usada.",
    fonte: {
      titulo: "Funções de pesquisa e referência do Excel",
      url: "https://support.microsoft.com/en-us/excel/lookup-and-reference-functions-reference",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-20",
    categoria: "Informática",
    subtema: "Navegadores — navegação InPrivate",
    enunciado:
      "Ao usar uma janela InPrivate no Microsoft Edge em um computador compartilhado, qual expectativa sobre dados locais da sessão é mais adequada?",
    alternativas: [
      "Ao fechar todas as janelas InPrivate, o Edge remove do dispositivo os dados de navegação associados àquela sessão, sem ocultar a atividade dos sites ou da rede.",
      "Ao abrir uma janela InPrivate, o Edge impede que os sites consultados registrem visitas e que a rede identifique os destinos acessados.",
      "Ao fechar uma janela InPrivate, o Edge apaga arquivos baixados e favoritos criados durante a sessão junto com os dados temporários.",
      "Ao usar uma janela InPrivate, o Edge mantém cookies e dados de formulário disponíveis em sessões InPrivate futuras do mesmo perfil.",
      "Ao usar uma janela InPrivate, o Edge substitui a conexão com a internet por um canal criptografado que oculta o endereço IP.",
    ],
    indiceCorreta: 0,
    explicacao:
      "A navegação InPrivate limita o armazenamento local de informações de navegação após o encerramento das janelas InPrivate, mas não torna a atividade invisível para sites, empregadores, escolas ou provedores de rede. Downloads e favoritos podem permanecer no dispositivo.",
    fonte: {
      titulo: "Navegar no modo InPrivate no Microsoft Edge",
      url: "https://support.microsoft.com/en-us/edge/browse-inprivate-in-microsoft-edge",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-21",
    categoria: "Informática",
    subtema: "Outlook — regras de mensagens",
    enunciado:
      "Uma analista quer organizar automaticamente mensagens recebidas de um remetente específico em uma pasta. No Outlook 2024, qual configuração descreve corretamente uma regra de caixa de entrada para essa tarefa?",
    alternativas: [
      "Definir uma condição relacionada ao remetente e uma ação para mover as mensagens correspondentes à pasta escolhida.",
      "Definir uma categoria para o remetente e uma ação para mover todas as mensagens já enviadas à pasta escolhida.",
      "Definir uma assinatura para o remetente e uma ação para arquivar automaticamente todos os anexos recebidos.",
      "Definir um indicador para o remetente e uma ação para encaminhar toda mensagem recebida à lista de contatos.",
      "Definir um filtro de pesquisa para o remetente e uma ação para eliminar as mensagens correspondentes ao recebimento.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Regras do Outlook combinam condições e ações sobre mensagens recebidas; uma condição pode identificar o remetente e a ação pode mover a mensagem para uma pasta. Uma categoria ou assinatura não executa por si só essa automação.",
    fonte: {
      titulo: "Gerenciar mensagens de email usando regras no Outlook",
      url: "https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-22",
    categoria: "Informática",
    subtema: "Nuvem e compartilhamento — OneDrive",
    enunciado:
      "Uma equipe precisa compartilhar um arquivo do OneDrive com três pessoas identificadas por seus endereços de email, permitindo que façam alterações. A organização permite esse tipo de compartilhamento. Qual opção configura o acesso de forma alinhada ao pedido?",
    alternativas: [
      "Adicionar as três pessoas como destinatárias e conceder a permissão Can edit ao arquivo compartilhado.",
      "Criar um link Anyone com permissão Can view e enviar o endereço aos três destinatários indicados.",
      "Criar um link para toda a organização com permissão Can edit e encaminhá-lo aos três destinatários indicados.",
      "Adicionar as três pessoas como destinatárias e conceder a permissão Can view ao arquivo compartilhado.",
      "Criar um link Only people added com permissão Can view e enviá-lo sem adicionar as três pessoas ao acesso.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Adicionar destinatários específicos e atribuir Can edit permite que as pessoas indicadas visualizem e alterem o arquivo. Um link aberto a qualquer pessoa ou a toda a organização amplia o público; Can view não concede edição.",
    fonte: {
      titulo: "Compartilhar arquivos e pastas no OneDrive",
      url: "https://support.microsoft.com/en-us/onedrive/share-files-and-folders-in-microsoft-onedrive",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-23",
    categoria: "Informática",
    subtema: "Uso responsável de IA — proteção de informações",
    enunciado:
      "Uma analista pretende usar um serviço externo de IA generativa para resumir um relatório interno que contém dados pessoais identificáveis e informações ainda não divulgadas. Qual conduta é mais prudente antes de inserir o conteúdo?",
    alternativas: [
      "Verificar as regras institucionais e as condições de tratamento do serviço; usar versão sem dados identificáveis se houver autorização para isso.",
      "Inserir o relatório integral e solicitar ao serviço que não armazene a conversa no histórico visível da conta.",
      "Substituir apenas o título do relatório e enviar o conteúdo restante, pois a retirada do título elimina os riscos de exposição.",
      "Enviar o relatório integral após converter o arquivo em PDF, pois o formato impede a reutilização do conteúdo pelo serviço.",
      "Inserir os dados em mensagens separadas e solicitar a exclusão ao final, pois a divisão reduz a exposição das informações.",
    ],
    indiceCorreta: 0,
    explicacao:
      "Antes de submeter informações sensíveis a uma ferramenta externa, é necessário avaliar as regras institucionais e as condições de uso e tratamento de dados do serviço. Remover identificadores e minimizar o conteúdo, quando permitido, reduz a exposição; trocar o formato ou dividir o envio não elimina o risco.",
    fonte: {
      titulo:
        "NIST AI 600-1: Artificial Intelligence Risk Management Framework — Generative Artificial Intelligence Profile",
      url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-24",
    categoria: "Informática",
    subtema: "Privacidade e LGPD — direitos do titular",
    enunciado:
      "Uma pessoa identifica que uma informação pessoal mantida por uma organização está desatualizada e incorreta. Considerando os direitos previstos na LGPD, qual pedido pode apresentar ao controlador?",
    alternativas: [
      "Solicitar a correção dos dados incompletos, inexatos ou desatualizados relativos à sua pessoa.",
      "Solicitar a eliminação imediata de todo dado pessoal, sem considerar a finalidade ou a hipótese legal de tratamento.",
      "Solicitar a divulgação pública dos dados mantidos pela organização, para que terceiros confirmem sua exatidão.",
      "Solicitar a transferência automática dos dados a qualquer destinatário, mesmo sem observar requisitos aplicáveis.",
      "Solicitar que a organização suspenda todo tratamento de dados de todas as pessoas cadastradas em seus sistemas.",
    ],
    indiceCorreta: 0,
    explicacao:
      "A LGPD prevê o direito de requerer a correção de dados pessoais incompletos, inexatos ou desatualizados. Isso é diferente de uma eliminação geral e automática de todos os dados, que depende das hipóteses legais aplicáveis.",
    fonte: {
      titulo: "Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais, art. 18, III",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-25",
    categoria: "Administração Pública",
    subtema: "Planejamento estratégico, tático e operacional",
    enunciado:
      "Uma autarquia ambiental definiu como objetivo estratégico reduzir o tempo de resposta a denúncias. Para desdobrá-lo, uma diretoria formula iniciativas e metas intermediárias, enquanto as equipes locais organizam as tarefas e prazos de execução. Qual interpretação caracteriza adequadamente esses níveis?",
    alternativas: [
      "O objetivo institucional é estratégico, as iniciativas e metas da diretoria são táticas, e a organização cotidiana das tarefas é operacional.",
      "O objetivo institucional é operacional, as iniciativas e metas da diretoria são estratégicas, e as tarefas cotidianas são táticas.",
      "O objetivo institucional é tático, as iniciativas da diretoria são operacionais, e as tarefas cotidianas são estratégicas.",
      "O objetivo institucional é estratégico, as iniciativas da diretoria são operacionais, e as tarefas cotidianas são táticas.",
      "O objetivo institucional é operacional, as iniciativas da diretoria são táticas, e as tarefas cotidianas são estratégicas.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O nível estratégico estabelece resultados e direções institucionais. O nível tático desdobra essa orientação em iniciativas e metas para unidades, e o operacional organiza a execução cotidiana.",
    fonte: {
      titulo:
        "Planejamento Estratégico para Organizações Públicas — Módulo 5: Desenvolvendo a Estratégia",
      url: "https://repositorio.enap.gov.br/bitstream/1/8397/2/M%C3%B3dulo%205%20-%20Desenvolvendo%20a%20Estrat%C3%A9gia.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-26",
    categoria: "Administração Pública",
    subtema: "Avaliação de desempenho e indicadores",
    enunciado:
      "Uma equipe monitora dois indicadores de um programa: o número de inspeções realizadas no mês e a redução, ao longo do ano, dos focos de degradação identificados. Considerando a distinção entre indicadores de processo e de resultado, como se classificam, respectivamente?",
    alternativas: [
      "Resultado e processo, pois as inspeções demonstram efeito e a redução descreve atividade executada.",
      "Processo e resultado, pois as inspeções acompanham a execução e a redução expressa um efeito pretendido.",
      "Processo e processo, pois ambos descrevem exclusivamente as atividades da equipe.",
      "Resultado e resultado, pois ambos permitem comparar dados em períodos sucessivos.",
      "Insumo e processo, pois as inspeções medem recursos e a redução mede a execução do programa.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A quantidade de inspeções acompanha a atividade realizada, caracterizando indicador de processo. A redução da degradação acompanha o efeito alcançado, caracterizando indicador de resultado.",
    fonte: {
      titulo: "ENAP — Planejamento Estratégico para Organizações Públicas, Módulo 5",
      url: "https://repositorio.enap.gov.br/bitstream/1/8397/2/M%C3%B3dulo%205%20-%20Desenvolvendo%20a%20Estrat%C3%A9gia.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-27",
    categoria: "Administração Pública",
    subtema: "Avaliação de desempenho e indicadores",
    enunciado:
      "Uma unidade pretende acompanhar o gasto com deslocamentos de campo. Qual proposta atende melhor à função gerencial de um indicador de desempenho institucional?",
    alternativas: [
      "Registrar o total anual de pagamentos, sem relacioná-lo a objetivo ou padrão de análise.",
      "Reunir em arquivo os comprovantes de viagem de todas as equipes da unidade.",
      "Divulgar o orçamento autorizado, sem confrontá-lo com dados de execução ou metas.",
      "Acompanhar periodicamente o gasto médio por vistoria e compará-lo com uma referência definida para a gestão.",
      "Listar os servidores que realizaram deslocamentos, sem analisar frequência ou custo.",
    ],
    indiceCorreta: 3,
    explicacao:
      "Indicadores devem focalizar variáveis relevantes para a gestão, permitindo acompanhamento e interpretação. O gasto médio por vistoria relaciona recursos e atividade e pode ser comparado com uma referência gerencial; um dado isolado ou arquivo documental, por si só, não cumpre essa função.",
    fonte: {
      titulo: "ENAP — Elaboração de Indicadores de Desempenho Institucional",
      url: "https://repositorio.enap.gov.br/bitstream/1/2403/1/Elabora%C3%A7%C3%A3o%20de%20indicadores%20de%20desempenho_apostila%20exerc%C3%ADcios.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-28",
    categoria: "Administração Pública",
    subtema: "Qualidade e melhoria contínua",
    enunciado:
      "Após constatar atrasos recorrentes na emissão de pareceres, uma unidade estabelece uma meta de prazo, testa um novo fluxo de trabalho, verifica os resultados e decide padronizar ou ajustar a mudança. Qual ciclo de melhoria está sendo aplicado?",
    alternativas: [
      "Ciclo PDCA, com planejamento, execução, verificação e atuação corretiva ou de padronização.",
      "Análise SWOT, com avaliação de forças, fraquezas, oportunidades e ameaças externas.",
      "Benchmarking, com comparação de resultados sem testar mudanças no próprio processo.",
      "Organograma funcional, com distribuição de autoridade entre níveis hierárquicos.",
      "Pesquisa de clima, com mensuração de percepções e expectativas dos servidores.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O ciclo PDCA organiza a melhoria contínua em planejar, executar, verificar os resultados e agir a partir do que foi observado, seja para corrigir o processo, seja para consolidar a melhoria.",
    fonte: {
      titulo: "ENAP — Introdução à Gestão de Processos: Ferramentas para Gestão de Processos",
      url: "https://repositorio.enap.gov.br/bitstream/1/2443/4/Apostila%20An%C3%A1lise%20e%20Melhoria%20de%20Processos%20-%202016.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-29",
    categoria: "Administração Pública",
    subtema: "Processo organizacional e decisão",
    enunciado:
      "Ao revisar um fluxo de atendimento, uma equipe identifica repetição de conferências e demora na transferência entre setores. Qual encaminhamento é mais consistente com a gestão por processos?",
    alternativas: [
      "Preservar as etapas e avaliar cada setor por seus próprios volumes, sem mapear as transferências.",
      "Transferir a decisão para a chefia e manter o fluxo atual até que surja uma reclamação formal.",
      "Mapear entradas, atividades, transferências e saídas, e analisar onde reduzir retrabalho sem comprometer os requisitos do serviço.",
      "Separar todas as atividades em projetos temporários, ainda que sejam rotinas recorrentes.",
      "Reduzir a quantidade de registros sem examinar como as informações apoiam as decisões.",
    ],
    indiceCorreta: 2,
    explicacao:
      "A visão por processos examina o fluxo de trabalho de ponta a ponta, incluindo etapas e transferências, para identificar oportunidades de melhoria e preservar os requisitos do serviço. A análise proposta fundamenta decisões em evidências sobre o próprio fluxo.",
    fonte: {
      titulo: "ENAP — Análise e Melhoria de Processos",
      url: "https://repositorio.enap.gov.br/bitstream/1/2443/4/Apostila%20An%C3%A1lise%20e%20Melhoria%20de%20Processos%20-%202016.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-30",
    categoria: "Administração Pública",
    subtema: "Equipes e decisão organizacional",
    enunciado:
      "Para avaliar uma contratação de apoio técnico, a alta administração considera constituir um comitê com representantes da área finalística e da área administrativa. Qual é a contribuição organizacional mais direta dessa composição?",
    alternativas: [
      "Concentrar a decisão na área administrativa, reduzindo a participação das unidades demandantes.",
      "Agregar perspectivas de diferentes setores para apoiar uma decisão orientada ao interesse da organização como um todo.",
      "Transferir ao comitê a execução dos serviços que serão objeto da contratação.",
      "Eliminar a necessidade de definir competências e responsabilidades no processo decisório.",
      "Substituir o planejamento da contratação por deliberações informais dos representantes.",
    ],
    indiceCorreta: 1,
    explicacao:
      "O TCU registra como boa prática a possibilidade de comitê com representantes de diferentes setores para auxiliar a alta administração nas decisões de aquisições, buscando o melhor resultado para a organização em conjunto.",
    fonte: {
      titulo:
        "TCU — Licitações e Contratos: Orientações e Jurisprudência, seção sobre estrutura e processos de trabalho",
      url: "https://licitacoesecontratos.tcu.gov.br/2-3-1-1-estrutura-e-processos-de-trabalho/",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-31",
    categoria: "Administração Pública",
    subtema: "Terceirização e gestão de contratos",
    enunciado:
      "Durante a execução de um contrato de serviço terceirizado, a equipe de fiscalização identifica um risco que não havia sido registrado no planejamento. Qual providência corresponde a uma gestão de riscos integrada ao ciclo contratual?",
    alternativas: [
      "Registrar o risco apenas no encerramento do contrato, para compor o relatório final.",
      "Manter o mapa inicial sem alterações, pois riscos novos pertencem à fase de planejamento.",
      "Suspender o acompanhamento do contrato até que o risco se materialize e produza efeito.",
      "Atualizar a análise dos riscos e acompanhar medidas de tratamento durante a gestão contratual.",
      "Transferir a análise do risco integralmente à contratada, sem registro pela Administração.",
    ],
    indiceCorreta: 3,
    explicacao:
      "O referencial do TCU contempla gestão de riscos ao longo das fases da contratação. Na gestão contratual, riscos identificados anteriormente podem ser reavaliados e novos riscos podem ser identificados, analisados e tratados.",
    fonte: {
      titulo: "TCU — Manual de Licitações e Contratos, gestão de riscos das contratações",
      url: "https://licitacoesecontratos.tcu.gov.br/2-2-gestao-de-riscos-das-contratacoes/",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-32",
    categoria: "Administração Pública",
    subtema: "Gestão pública e orientação a resultados",
    enunciado:
      "Uma secretaria avalia um serviço de atendimento ambiental. Além de contabilizar os atendimentos concluídos, a gestão acompanha se os usuários obtiveram orientação adequada e se o serviço contribuiu para o objetivo público definido. Qual característica da gestão pública por resultados esse procedimento evidencia?",
    alternativas: [
      "A avaliação dos serviços pelo volume de trabalho executado, sem considerar efeitos ou finalidade pública.",
      "A adoção de metas de produtividade como substitutas da avaliação da qualidade do atendimento.",
      "A ênfase no cumprimento de rotinas internas, independentemente da experiência dos usuários.",
      "A utilização de indicadores apenas para prestação de contas financeira, sem apoiar decisões.",
      "A combinação de medidas de execução e de resultados relevantes para orientar decisões e avaliar a contribuição do serviço.",
    ],
    indiceCorreta: 4,
    explicacao:
      "A gestão por resultados não se limita à contagem de atividades. A ENAP descreve o uso de indicadores de processo e de resultado, que apoiam monitoramento, decisões e avaliação da contribuição das ações institucionais.",
    fonte: {
      titulo: "ENAP — Planejamento Estratégico para Organizações Públicas, Módulo 5",
      url: "https://repositorio.enap.gov.br/bitstream/1/8397/2/M%C3%B3dulo%205%20-%20Desenvolvendo%20a%20Estrat%C3%A9gia.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-33",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Desenho amostral e réplicas",
    enunciado:
      "Em um estudo para avaliar o efeito de um gradiente de contaminação sobre a ictiofauna, foram amostradas várias vezes duas praias, uma situada a montante e outra a jusante de uma fonte. As repetições de arrasto dentro de cada praia foram tratadas como réplicas independentes do gradiente. Qual ajuste é mais adequado para sustentar uma inferência sobre o efeito da contaminação, separando-o da variação própria de cada praia?",
    alternativas: [
      "Aumentar apenas o número de arrastos dentro das mesmas duas praias, mantendo uma praia em cada condição do gradiente.",
      "Amostrar praias independentes em cada condição do gradiente e tratar a praia, e não cada arrasto, como unidade replicada para o contraste.",
      "Somar todos os arrastos de cada praia e considerar cada peixe capturado como réplica independente.",
      "Concentrar as coletas em mais meses nas mesmas praias e interpretar cada mês como réplica espacial.",
      "Aumentar o número de peixes identificados em cada arrasto e dispensar a replicação entre praias.",
    ],
    indiceCorreta: 1,
    explicacao:
      "Arrastos repetidos em uma única praia não replicam a condição ambiental em praias distintas: tratá-los como independentes para testar o gradiente pode configurar pseudorreplicação. Replicar praias por condição permite estimar a variação espacial dentro de cada condição e torna o contraste mais defensável. A quantidade de réplicas e o modelo analítico ainda devem corresponder à hipótese e à estrutura dos dados.",
    fonte: {
      titulo:
        "Importância do planejamento amostral em estudos ecológicos: um estudo de caso no litoral do Paraná",
      url: "https://periodicos.pucpr.br/estudosdebiologia/article/download/22740/21841/40048",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-34",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Fauna silvestre e métodos de amostragem",
    enunciado:
      "Em levantamento de mamíferos de médio e grande porte, uma equipe instala câmeras automáticas em trilhas e registra uma espécie em algumas noites, mas não em outras. Qual interpretação do resultado é metodologicamente mais apropriada?",
    alternativas: [
      "A ausência de registro em uma noite demonstra que a espécie não utiliza o trecho amostrado.",
      "O número de fotografias equivale diretamente ao número de indivíduos residentes no local.",
      "As câmeras permitem registros de ocorrência e atividade, mas a falta de detecção não comprova ausência; a inferência depende do esforço e da probabilidade de detecção.",
      "A instalação em trilhas elimina diferenças de detectabilidade entre espécies e habitats.",
      "A repetição de imagens de um indivíduo deve ser contabilizada como observações independentes de abundância.",
    ],
    indiceCorreta: 2,
    explicacao:
      "Câmeras automáticas registram animais que passam pelo campo de detecção, mas a chance de registro depende do esforço, da localização, do comportamento e de outros fatores. Assim, não detectar em uma ocasião não prova ausência, e contagens de imagens não equivalem automaticamente a estimativas de abundância ou de indivíduos distintos.",
    fonte: {
      titulo: "Laudo Complementar de Levantamento Faunístico – Prefeitura de Santana de Parnaíba",
      url: "https://www.santanadeparnaiba.sp.gov.br/meioambiente/programas-ambientais/pdf/RELAT%C3%93RIO%20DO%20LAUDO%20FAUNA.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-35",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Conectividade e corredores ecológicos",
    enunciado:
      "Na priorização de áreas para restauração em uma paisagem paulista, duas áreas degradadas apresentam custo e viabilidade semelhantes. Uma delas ocupa posição estratégica entre remanescentes nativos isolados. À luz das diretrizes estaduais para restauração ecológica, qual justificativa favorece essa localização?",
    alternativas: [
      "A restauração nessa posição pode ampliar a conectividade da paisagem regional, sendo um critério de priorização, sem assegurar por si só o deslocamento de todas as espécies.",
      "A restauração nessa posição converte automaticamente os remanescentes em uma unidade de conservação formal.",
      "A posição entre remanescentes torna desnecessário avaliar a adequação das espécies e das técnicas ao local.",
      "A localização assegura fluxo gênico equivalente para todas as espécies, independentemente de sua ecologia.",
      "A conectividade é pertinente apenas quando a área restaurada contém vegetação madura antes da intervenção.",
    ],
    indiceCorreta: 0,
    explicacao:
      "A Resolução SMA nº 32/2014 inclui entre as áreas prioritárias aquelas que promovam aumento da conectividade da paisagem regional e melhorem a forma dos fragmentos. Isso sustenta priorizar a localização estratégica, mas não permite afirmar que o corredor garantirá deslocamento ou fluxo gênico para toda espécie.",
    fonte: {
      titulo:
        "Resolução SMA nº 32, de 03 de abril de 2014 – orientações, diretrizes e critérios sobre restauração ecológica",
      url: "https://www.infraestruturameioambiente.sp.gov.br/institutodebotanica/wp-content/uploads/sites/235/2014/05/resolu%C3%A7%C3%A3o-SMA-32-2014.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-36",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Comunidades aquáticas e bioindicação",
    enunciado:
      "Em um riacho, o monitoramento pretende avaliar efeitos ecológicos de assoreamento e de lançamento de efluentes sobre organismos associados ao substrato. Qual comunidade corresponde mais diretamente ao objetivo?",
    alternativas: [
      "Fitoplâncton, formado por organismos fotossintetizantes suspensos na coluna d’água.",
      "Zooplâncton, formado por pequenos animais que vivem na coluna d’água.",
      "Macrófitas aquáticas, cuja análise substitui a avaliação de organismos colonizadores do substrato.",
      "Macroinvertebrados bentônicos, que colonizam substratos e podem indicar efeitos de alterações físicas e químicas.",
      "Clorofila/feofitina, que quantifica diretamente a diversidade de animais associados ao substrato.",
    ],
    indiceCorreta: 3,
    explicacao:
      "A CETESB descreve macroinvertebrados aquáticos ou comunidade bentônica como organismos que colonizam substratos e cuja análise permite avaliar efeitos ecológicos de alterações químicas e físicas, incluindo assoreamento. Fitoplâncton e zooplâncton são avaliados na coluna d’água; clorofila/feofitina estima aspectos da produção e do estado fisiológico do fitoplâncton.",
    fonte: {
      titulo: "Setor de Comunidades Aquáticas – CETESB",
      url: "https://www.cetesb.sp.gov.br/cetesb/qualidade_ambiental/laboratorios/laboratorios_sede/setor_de_comunidades_aquaticas",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-37",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Vegetação paulista e estágios de regeneração",
    enunciado:
      "Em vistoria de vegetação secundária de Floresta Ombrófila no Estado de São Paulo, observam-se fisionomia florestal fechada, copas tendendo à continuidade, grande número de estratos, serapilheira com intensa decomposição e elevada diversidade biológica. Qual estágio de regeneração é mais compatível com esse conjunto de características da Resolução Conjunta SMA-IBAMA/SP nº 1/1994?",
    alternativas: [
      "Pioneiro, caracterizado em geral por fisionomia campestre e predomínio de estratos herbáceos.",
      "Inicial, caracterizado por baixa diversidade e plantas lenhosas geralmente entre 1,5 e 8 metros.",
      "Médio, caracterizado por diversidade significativa e árvores com DAP médio que pode atingir até 20 centímetros.",
      "Avançado, caracterizado, entre outros aspectos, por fisionomia florestal fechada, múltiplos estratos e grande diversidade.",
      "Primário, definido apenas pela presença de dossel contínuo e serapilheira decomposta.",
    ],
    indiceCorreta: 3,
    explicacao:
      "A resolução conjunta paulista descreve o estágio avançado por fisionomia florestal fechada, tendência de continuidade de copas, vários estratos, serapilheira com intensa decomposição e grande diversidade biológica. O enquadramento deve considerar o conjunto dos parâmetros e suas possíveis variações regionais, não um único indicador isolado.",
    fonte: {
      titulo: "Resolução Conjunta SMA-IBAMA/SP nº 001, de 17 de fevereiro de 1994",
      url: "https://smastr16.blob.core.windows.net/resolucao/1994/1994_Res_Conjunta01.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-38",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "PNRS, logística reversa e resíduos perigosos",
    enunciado:
      "Uma oficina de manutenção gera resíduos contendo solvente cuja composição e propriedades indicam risco à saúde ou ao ambiente. Também recebe pilhas e baterias portáteis usadas de consumidores. À luz da PNRS, qual alternativa apresenta a interpretação correta?",
    alternativas: [
      "A classificação de periculosidade depende exclusivamente de o resíduo ser encaminhado a aterro, e pilhas usadas só entram em logística reversa quando houver coleta municipal seletiva.",
      "A periculosidade está associada às características do resíduo que, em razão de inflamabilidade, corrosividade, reatividade, toxicidade, patogenicidade, carcinogenicidade, teratogenicidade ou mutagenicidade, podem apresentar risco; pilhas e baterias integram sistemas de logística reversa.",
      "A periculosidade decorre apenas da origem industrial do resíduo, enquanto pilhas e baterias podem ser descartadas com resíduos domiciliares se estiverem descarregadas.",
      "A classificação considera exclusivamente a presença de metais pesados, e a devolução de pilhas e baterias é facultativa para os consumidores mesmo quando há sistema de logística reversa.",
      "A periculosidade é determinada pela quantidade anual gerada, e a logística reversa de pilhas e baterias se aplica somente a resíduos recolhidos em estabelecimentos públicos.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A PNRS define resíduos perigosos pelas características que podem apresentar risco à saúde pública ou à qualidade ambiental, incluindo as propriedades enumeradas na alternativa. A lei também inclui pilhas e baterias entre os produtos sujeitos à logística reversa, independentemente do serviço público de limpeza urbana.",
    fonte: {
      titulo: "Lei nº 12.305/2010 — Política Nacional de Resíduos Sólidos, arts. 13 e 33",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-39",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Qualidade da água — CONAMA 357/2005",
    enunciado:
      "Em uma campanha de monitoramento de um rio de água doce enquadrado na classe 2, uma amostra apresentou oxigênio dissolvido de 4,8 mg/L. Considerando o padrão de qualidade estabelecido pela Resolução CONAMA nº 357/2005 para esse parâmetro, qual conclusão é adequada?",
    alternativas: [
      "O resultado atende ao padrão, pois o limite mínimo de oxigênio dissolvido para classe 2 é 4 mg/L em qualquer amostra.",
      "O resultado atende ao padrão se a média anual de oxigênio dissolvido permanecer acima de 5 mg/L.",
      "O resultado não atende ao padrão, que exige oxigênio dissolvido não inferior a 5 mg/L em qualquer amostra.",
      "O resultado não atende somente se a demanda bioquímica de oxigênio também exceder 5 mg/L.",
      "O resultado atende ao padrão se o rio tiver velocidade de escoamento elevada, pois o limite varia conforme a vazão.",
    ],
    indiceCorreta: 2,
    explicacao:
      "Para águas doces de classe 2, a resolução estabelece oxigênio dissolvido não inferior a 5 mg/L O₂ em qualquer amostra. O resultado informado está abaixo desse limite; o critério não é uma média anual nem depende da DBO ou da vazão.",
    fonte: {
      titulo: "Resolução CONAMA nº 357/2005, art. 15",
      url: "https://licenciamento.cetesb.sp.gov.br/legislacao/federal/resolucoes/2005_Res_CONAMA_357.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-40",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Efluentes — CONAMA 430/2011",
    enunciado:
      "Uma estação industrial pretende lançar diretamente seu efluente tratado em um corpo receptor. Em condições gerais, sem considerar eventual regra específica mais restritiva ou estudo de autodepuração, qual conjunto corresponde às condições de lançamento previstas no art. 16 da Resolução CONAMA nº 430/2011?",
    alternativas: [
      "pH entre 5 e 9 e remoção mínima de 60% da DBO; a resolução admite redução desse percentual se estudo de autodepuração comprovar atendimento às metas do enquadramento do receptor.",
      "pH entre 6 e 9 e remoção mínima de 50% da DBO; o percentual pode ser reduzido por decisão unilateral do responsável pela estação.",
      "pH entre 5 e 10 e remoção mínima de 60% da DBO, sem possibilidade de ajuste mesmo com estudo do corpo receptor.",
      "pH entre 6 e 9 e remoção mínima de 80% da DBO, salvo quando o corpo receptor for de água salina.",
      "pH entre 5 e 9 e remoção mínima de 40% da DBO, desde que o efluente não contenha materiais sedimentáveis.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O art. 16 determina pH entre 5 e 9 e remoção mínima de 60% da DBO para lançamento direto de efluentes de fontes poluidoras. A própria regra permite reduzir esse limite somente quando estudo de autodepuração comprovar atendimento às metas de enquadramento do corpo receptor.",
    fonte: {
      titulo: "Resolução CONAMA nº 430/2011, art. 16",
      url: "https://www.suape.pe.gov.br/images/publicacoes/CONAMA_n.430.2011.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-41",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Microbiologia e saneamento — lodos ativados",
    enunciado:
      "Em um sistema de lodos ativados operado com aeração, a equipe observa conversão de nitrogênio amoniacal em nitrito e, posteriormente, em nitrato. Qual processo microbiológico explica diretamente essa sequência?",
    alternativas: [
      "Desnitrificação, realizada em condições anóxicas, que converte nitrato em nitrogênio gasoso passando obrigatoriamente por nitrito e amônia.",
      "Fermentação anaeróbia, que converte nitrato em matéria orgânica solúvel e libera oxigênio para a biomassa.",
      "Nitrificação, processo aeróbio em que microrganismos oxidam amônia a nitrito e outros oxidam nitrito a nitrato.",
      "Amonificação, processo que oxida amônia a nitrato sem formar intermediários nitrogenados.",
      "Fixação biológica de nitrogênio, que transforma nitrito em amônia e ocorre como etapa principal da remoção de carbono orgânico.",
    ],
    indiceCorreta: 2,
    explicacao:
      "A sequência amônia → nitrito → nitrato é nitrificação, uma oxidação biológica em etapas que requer ambiente aeróbio. Desnitrificação, em contraste, reduz formas oxidadas de nitrogênio, sobretudo nitrato, em condições anóxicas.",
    fonte: {
      titulo: "U.S. EPA — Nutrient Control Design Manual: State of Technology Review Report",
      url: "https://www.epa.gov/sites/default/files/2019-02/documents/nutrient-control-design-manual.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-42",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Áreas contaminadas — avaliação preliminar e investigação confirmatória",
    enunciado:
      "Uma antiga área industrial foi identificada como potencialmente contaminada. A avaliação preliminar levantou histórico de uso e possíveis fontes, mas ainda não há confirmação analítica da contaminação. Qual é a finalidade central da etapa de investigação confirmatória no gerenciamento conduzido conforme o procedimento da CETESB?",
    alternativas: [
      "Definir de imediato a tecnologia de remediação e executar sua implantação, antes de verificar a presença dos contaminantes.",
      "Confirmar ou não a existência de contaminação por meio de investigação e amostragem orientadas pelo modelo conceitual da área.",
      "Estabelecer apenas o uso futuro do imóvel, sem coleta de amostras de solo ou água subterrânea.",
      "Determinar os valores naturais de referência regional, substituindo a avaliação preliminar e a investigação detalhada.",
      "Encerrar o gerenciamento sempre que não houver contaminação visível na superfície, independentemente dos resultados analíticos.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A investigação confirmatória sucede a avaliação preliminar e busca verificar, com investigação e dados analíticos, se há contaminação na área suspeita. A definição de medidas de intervenção depende das etapas subsequentes e da avaliação dos resultados e riscos, não antecede a confirmação.",
    fonte: {
      titulo: "CETESB — Áreas Contaminadas: procedimentos e gerenciamento",
      url: "https://www.cetesb.sp.gov.br/cetesb/qualidade_ambiental/areas_contaminadas",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-43",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Poluição atmosférica — controle de emissões particuladas",
    enunciado:
      "Uma fonte estacionária emite poeira fina em uma corrente gasosa. Considerando o princípio de funcionamento de um filtro de mangas, qual descrição do controle é tecnicamente correta?",
    alternativas: [
      "As partículas são removidas principalmente por dissolução química no gás de exaustão, sem acúmulo de material no filtro.",
      "O equipamento reduz principalmente gases como dióxido de enxofre por reação com um reagente alcalino aplicado sobre as mangas.",
      "A separação ocorre pela sedimentação gravitacional das partículas em um tanque, sendo o tecido utilizado apenas para distribuir o fluxo.",
      "O gás atravessa o meio filtrante e as partículas se depositam na superfície, formando uma camada de pó que também contribui para capturar partículas finas; a camada é removida periodicamente.",
      "As partículas são convertidas em vapor por aquecimento das mangas e depois condensadas em uma chaminé secundária.",
    ],
    indiceCorreta: 3,
    explicacao:
      "Filtros de mangas removem material particulado por filtração: as partículas se depositam no tecido, e a camada de pó acumulada melhora a coleta de partículas pequenas. Essa camada precisa ser removida periodicamente para controlar a perda de carga; o equipamento não é, por esse mecanismo, um lavador de gases para SO₂.",
    fonte: {
      titulo: "U.S. EPA — Monitoring by Control Technique: Fabric Filters",
      url: "https://www.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-fabric-filters",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-44",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Mudanças climáticas — adaptação e mitigação",
    enunciado:
      "Um município avalia duas medidas: (I) ampliar áreas de retenção e drenagem para reduzir danos de enchentes intensificadas por chuvas extremas; e (II) substituir equipamentos consumidores de combustível fóssil por tecnologias de menor emissão de gases de efeito estufa. De acordo com as definições da Política Nacional sobre Mudança do Clima, como se classificam as medidas?",
    alternativas: [
      "I é mitigação, pois reduz a vulnerabilidade; II é adaptação, pois altera a matriz tecnológica.",
      "Ambas são adaptação, pois são respostas locais a efeitos ambientais.",
      "I é adaptação, pois busca reduzir vulnerabilidade a efeitos climáticos; II é mitigação, pois reduz emissões de gases de efeito estufa.",
      "Ambas são mitigação, pois contribuem para reduzir impactos futuros das mudanças climáticas.",
      "I é mitigação e II não se enquadra na política climática, pois substituição tecnológica não é medida de redução de emissões.",
    ],
    indiceCorreta: 2,
    explicacao:
      "A Lei nº 12.187/2009 define adaptação como iniciativas e medidas para reduzir a vulnerabilidade dos sistemas naturais e humanos aos efeitos atuais e esperados da mudança do clima. Mitigação abrange mudanças tecnológicas e medidas que reduzem emissões de gases de efeito estufa; portanto, I é adaptação e II é mitigação.",
    fonte: {
      titulo: "Lei nº 12.187/2009 — Política Nacional sobre Mudança do Clima, art. 2º",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12187.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-45",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "PNMA, LC 140/2011 e competência licenciadora",
    enunciado:
      "Uma atividade é sujeita a licenciamento ambiental, mas não se enquadra nas hipóteses de competência da União previstas na LC nº 140/2011. O município não dispõe de órgão ambiental capacitado nem de conselho de meio ambiente. Considerando também que a PNMA prevê o licenciamento como instrumento, assinale a alternativa correta.",
    alternativas: [
      "A ausência de estrutura municipal transfere o licenciamento ao Estado, e a União passa a exercê-lo apenas se houver delegação estadual.",
      "O Estado deve atuar supletivamente no licenciamento municipal até que o município disponha de órgão capacitado ou conselho de meio ambiente.",
      "A competência permanece com o município, pois a LC nº 140/2011 não admite atuação supletiva em licenciamento.",
      "A União licencia necessariamente toda atividade sujeita à PNMA quando o município não possui órgão capacitado.",
      "O empreendimento fica dispensado de licenciamento até que o município institua conselho ambiental.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A PNMA inclui o licenciamento entre seus instrumentos. Pela LC nº 140/2011, art. 15, II, se inexistem órgão ambiental capacitado ou conselho municipal, o Estado desempenha supletivamente as ações administrativas municipais até sua criação; isso não desloca automaticamente a atribuição à União.",
    fonte: {
      titulo: "Lei nº 6.938/1981, art. 9º, IV; Lei Complementar nº 140/2011, arts. 13 e 15",
      url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp140.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-46",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "EIA/RIMA e audiência pública",
    enunciado:
      "Após o recebimento do RIMA, uma entidade civil solicita audiência pública dentro do prazo regulamentar. O órgão licenciador estadual decide não realizá-la. À luz da Resolução CONAMA nº 9/1987, qual consequência está prevista para essa situação?",
    alternativas: [
      "A licença poderá ser emitida, desde que o RIMA tenha sido disponibilizado por período mínimo de 45 dias.",
      "A solicitação obriga à realização de consulta escrita, mas não de audiência pública.",
      "A licença não terá validade se, havendo solicitação de audiência pública, o órgão estadual não a realizar.",
      "A audiência será substituída por manifestação vinculante do Ministério Público.",
      "O prazo para solicitar audiência começa após a emissão da licença ambiental.",
    ],
    indiceCorreta: 2,
    explicacao:
      "O art. 2º da Resolução CONAMA nº 9/1987 prevê audiência quando solicitada por entidade civil, Ministério Público ou pelo menos 50 cidadãos, observada a abertura de prazo mínimo de 45 dias a partir do recebimento do RIMA. Seu § 2º estabelece que, solicitada a audiência e não realizada pelo órgão estadual, a licença não terá validade.",
    fonte: {
      titulo: "Resolução CONAMA nº 9/1987, arts. 2º e 3º, arquivo disponibilizado pela CETESB",
      url: "https://licenciamento.cetesb.sp.gov.br/legislacao/federal/resolucoes/1987_Res_CONAMA_9.pdf",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-47",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "SNUC e autorização para pesquisa científica em UC",
    enunciado:
      "Uma equipe pretende realizar pesquisa científica em um Parque Nacional e propõe instalar parcelas de estudo, sem visitação pública associada. Segundo a Lei nº 9.985/2000, qual requisito se aplica à pesquisa?",
    alternativas: [
      "A pesquisa depende de autorização prévia do órgão responsável pela administração da unidade e se sujeita às condições e restrições por ele estabelecidas e às previstas em regulamento.",
      "A pesquisa pode começar após comunicação ao conselho consultivo, pois a autorização prévia é exigida somente para coleta de fauna.",
      "A pesquisa é vedada em Parques Nacionais, categoria destinada exclusivamente a turismo ecológico.",
      "A pesquisa depende de autorização municipal, independentemente da esfera que instituiu a unidade.",
      "A autorização prévia é necessária apenas para pesquisas que alterem permanentemente o ecossistema.",
    ],
    indiceCorreta: 0,
    explicacao:
      "O art. 11, § 3º, da Lei do SNUC determina que a pesquisa científica em Parque Nacional depende de autorização prévia do órgão administrador e fica sujeita às condições e restrições estabelecidas por ele e às previstas em regulamento. A regra não se limita a pesquisas com coleta ou impacto permanente.",
    fonte: {
      titulo: "Lei nº 9.985/2000, art. 11, § 3º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9985.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-48",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Código Florestal: PRA e regularização ambiental",
    enunciado:
      "Proprietário rural pretende aderir ao Programa de Regularização Ambiental (PRA) previsto no Código Florestal. Considerando a redação vigente do art. 59, assinale a alternativa correta sobre um requisito da adesão.",
    alternativas: [
      "A inscrição do imóvel no CAR é facultativa quando o proprietário apresenta laudo técnico de passivo ambiental.",
      "A adesão ao PRA decorre automaticamente da assinatura do termo de compromisso, sem requerimento do interessado.",
      "A inscrição no CAR é condição obrigatória, e o proprietário ou possuidor deve requerer a adesão no prazo de um ano contado da notificação pelo órgão competente, após validação prévia do cadastro e identificação dos passivos.",
      "O PRA é acessível apenas a imóveis sem passivo ambiental em APP ou Reserva Legal.",
      "A inscrição no CAR substitui o termo de compromisso e dispensa o cumprimento das obrigações de regularização.",
    ],
    indiceCorreta: 2,
    explicacao:
      "O art. 59, § 2º, da Lei nº 12.651/2012, com redação dada pela Lei nº 14.595/2023, estabelece a inscrição do imóvel rural no CAR como condição obrigatória para adesão ao PRA. O requerimento deve ocorrer no prazo de um ano contado da notificação pelo órgão, que previamente valida o cadastro e identifica passivos ambientais.",
    fonte: {
      titulo: "Lei nº 12.651/2012, art. 59, § 2º, redação da Lei nº 14.595/2023",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-49",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Fauna silvestre: crime e agravante",
    enunciado:
      "Uma pessoa, sem licença ou autorização, captura espécime nativo da fauna silvestre. A conduta é praticada dentro de unidade de conservação. Conforme a Lei nº 9.605/1998, qual enquadramento corresponde à situação descrita?",
    alternativas: [
      "A captura é infração exclusivamente administrativa, pois o crime exige que o espécime seja ameaçado de extinção.",
      "A captura pode configurar crime contra a fauna, e a pena prevista no art. 29 é aumentada de metade quando o crime é praticado em unidade de conservação.",
      "A captura configura crime apenas se houver comercialização do espécime, e a pena é aumentada em até um terço na unidade de conservação.",
      "A captura é permitida sem autorização quando o espécime não está ameaçado, mas pode gerar apreensão do equipamento.",
      "A conduta configura crime com pena de reclusão de dois a cinco anos, sem previsão de aumento em razão do local.",
    ],
    indiceCorreta: 1,
    explicacao:
      "O art. 29 da Lei nº 9.605/1998 criminaliza, entre outras condutas, apanhar espécimes da fauna silvestre sem a devida permissão, licença ou autorização. O § 4º, V, prevê aumento de metade se o crime é praticado em unidade de conservação. A espécie não precisa ser ameaçada para que a conduta básica seja típica.",
    fonte: {
      titulo: "Lei nº 9.605/1998, art. 29, caput e § 4º, V",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9605.htm",
    },
    disciplinasIntegradas: [],
  },
  {
    id: "cetesb-dia2-50",
    categoria: "Conhecimentos Específicos - Biologia",
    subtema: "Serviços ambientais, clima e planejamento territorial com SIG/ZEE",
    enunciado:
      "Em um plano regional de conservação, a equipe combina incentivos a proprietários que mantenham ou recuperem serviços ecossistêmicos com zoneamento ecológico-econômico apoiado por informações geográficas. Qual alternativa descreve corretamente os instrumentos legais envolvidos?",
    alternativas: [
      "A PNPSA admite pagamento somente monetário, e o ZEE tem caráter meramente informativo, sem orientar planos e atividades.",
      "A PNPSA define pagamento por serviços ambientais como transação voluntária, que pode prever remuneração monetária ou não monetária; o ZEE organiza o território e deve ser observado na implantação de planos, obras e atividades públicas e privadas.",
      "A PNPSA exige que o pagador seja sempre órgão público, e o ZEE é instrumento exclusivo de licenciamento de empreendimentos.",
      "A PNPSA substitui instrumentos de comando e controle, e o ZEE limita-se à cartografia de unidades de conservação.",
      "A PNPSA permite pagamento apenas após redução certificada de emissões, enquanto o ZEE não pode utilizar informações de SIG.",
    ],
    indiceCorreta: 1,
    explicacao:
      "A Lei nº 14.119/2021, arts. 2º e 3º, define o pagamento por serviços ambientais como transação voluntária em que se transfere recurso financeiro ou outra forma de remuneração, e prevê pagamento direto monetário ou não monetário, entre modalidades. O Decreto nº 4.297/2002, arts. 1º e 2º, caracteriza o ZEE como instrumento de organização do território, a ser observado na implantação de planos, obras e atividades públicas e privadas; o decreto também prevê informações de SIG entre os componentes do diagnóstico.",
    fonte: {
      titulo: "Lei nº 14.119/2021, arts. 2º–3º; Decreto nº 4.297/2002, arts. 1º–2º e 12",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14119.htm",
    },
    disciplinasIntegradas: [],
  },
] as RawQuestion[];

export const DAILY_QUESTIONS_DAY2: Questao[] = raw.map((questao, index) => ({
  ...questao,
  categoria: questao.categoria as CategoriaQuestao,
  alternativas: questao.alternativas as Questao["alternativas"],
  indiceCorreta: questao.indiceCorreta as Questao["indiceCorreta"],
  nivel: ((index % 4) + 1) as Questao["nivel"],
}));
