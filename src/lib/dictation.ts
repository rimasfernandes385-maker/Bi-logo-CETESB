const COMANDOS_DE_VOZ: ReadonlyArray<[RegExp, string]> = [
  [/\bponto e v[ií]rgula\b/gi, ";"],
  [/\bponto de interroga[cç][aã]o\b/gi, "?"],
  [/\bponto de exclama[cç][aã]o\b/gi, "!"],
  [/\bretic[eê]ncias\b/gi, "..."],
  [/\b(?:novo par[aá]grafo|par[aá]grafo novo)\b/gi, "\n\n"],
  [/\b(?:nova linha|quebra de linha)\b/gi, "\n"],
  [/\b(?:abre|abrir) aspas\b/gi, "“"],
  [/\b(?:fecha|fechar) aspas\b/gi, "”"],
  [/\b(?:abre|abrir) par[eê]nteses\b/gi, "("],
  [/\b(?:fecha|fechar) par[eê]nteses\b/gi, ")"],
  [/\b(?:abre|abrir) colchetes\b/gi, "["],
  [/\b(?:fecha|fechar) colchetes\b/gi, "]"],
  [/\btravess[aã]o\b/gi, "—"],
  [/\bdois pontos\b/gi, ":"],
  [/\bv[ií]rgula\b/gi, ","],
  [/\bponto final\b/gi, "."],
];

export function normalizarComandosDeVoz(transcricao: string): string {
  let resultado = transcricao;

  for (const [comando, sinal] of COMANDOS_DE_VOZ) {
    resultado = resultado.replace(comando, sinal);
  }

  return resultado
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]+([,.;:!?])/g, "$1")
    .replace(/([,;:!?])(?=[^\s\n])/g, "$1 ")
    .replace(/[ \t]{2,}/g, " ");
}

export function anexarTranscricao(textoAtual: string, transcricao: string): string {
  const novoTrecho = normalizarComandosDeVoz(transcricao).replace(/^[ \t]+|[ \t]+$/g, "");
  if (!novoTrecho) return textoAtual;
  if (!textoAtual) return novoTrecho;

  const base = textoAtual.replace(/[ \t]+$/g, "");
  const comecaComSinal = /^[,.;:!?]/.test(novoTrecho);
  const separador =
    comecaComSinal || novoTrecho.startsWith("\n") || /\s$/.test(textoAtual) ? "" : " ";

  return `${base}${separador}${novoTrecho}`;
}

export function estimarLinhasRedacao(texto: string, caracteresPorLinha = 75): number {
  if (!texto) return 0;

  return texto.split(/\r?\n/).reduce((total, linha) => {
    const caracteres = Array.from(linha).length;
    return total + Math.max(1, Math.ceil(caracteres / caracteresPorLinha));
  }, 0);
}
