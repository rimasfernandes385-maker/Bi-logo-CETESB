# Biólogo CETESB

Boa noite. Por gentileza, crie a estrutura do projeto Biólogo da CETESB, conforme conteúdo em anexo.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0b856f3e-ebbb-4b6e-ae24-33609c012acb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## Jogo em arquivo HTML para uso offline

O jogo completo também pode ser empacotado em um único arquivo: [`public/show-do-milhao-cetesb-offline.html`](public/show-do-milhao-cetesb-offline.html). Baixe o arquivo e abra-o em um navegador moderno; perguntas, editor de redação, estilos e código do jogo ficam incorporados no próprio HTML.

Depois de qualquer atualização do jogo ou do conteúdo, gere novamente o arquivo com:

```sh
npm run build:offline
```

O ditado por voz depende do suporte do navegador e pode precisar de permissão de microfone e conexão com a internet; a digitação e as partidas ficam disponíveis offline.
