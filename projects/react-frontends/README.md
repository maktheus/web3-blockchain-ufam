# Frontends React para contratos Web3

Esta pasta organiza o bloco pratico de frontends React da disciplina. O foco e
preparar duas interfaces executaveis, uma para o contrato HelloWorld em sCrypt e
outra para o jogo Par ou Impar em EVM, com passos de criacao, execucao,
validacao e coleta de evidencias.

Os comandos abaixo sao um roteiro de aula. Eles devem ser executados somente no
momento da pratica, dentro do projeto correto, e depois registrados nos modelos
de evidencia. Este material nao instala dependencias por si so.

## Estrutura sugerida

```text
projects/react-frontends/
  README.md
  docs/
    hello-world-scrypt-frontend.md
    par-ou-impar-frontend.md
    evidencias-template.md
    resumo-para-latex.md
  helloworld/
  oddorevenfrontend/
```

As pastas `helloworld/` e `oddorevenfrontend/` sao criadas durante a pratica,
usando os comandos dos guias. Caso o professor forneca arquivos de referencia,
copie-os para o projeto indicado pelo guia e registre a origem nas evidencias.

## Objetivos do bloco

- Criar projetos React com TypeScript para interagir com contratos.
- Entender o papel dos artifacts, ABI, endereco de contrato e provider.
- Executar as telas localmente e registrar o funcionamento minimo.
- Mapear o caminho entre acao do usuario, chamada Web3/sCrypt e retorno na UI.
- Separar evidencias suficientes para entrega, apresentacao ou relatorio.

## Ordem de execucao

1. Ler este README e preparar o ambiente.
2. Executar o guia do HelloWorld sCrypt:
   `docs/hello-world-scrypt-frontend.md`.
3. Preencher uma copia do modelo de evidencias para o HelloWorld:
   `docs/evidencias-template.md`.
4. Executar o guia do Par ou Impar:
   `docs/par-ou-impar-frontend.md`.
5. Preencher outra copia do modelo de evidencias para o Par ou Impar.
6. Usar `docs/resumo-para-latex.md` como base textual para o relatorio.

## Pre-requisitos

- Node.js e npm instalados.
- Git configurado, pois algumas ferramentas esperam commits locais.
- Contrato HelloWorld sCrypt compilavel.
- Contrato Par ou Impar EVM compilado e, quando necessario, com endereco de
  deploy disponivel.
- Navegador com acesso ao frontend local.
- Carteira ou provider configurado somente quando a etapa exigir interacao real
  com uma rede.

## Projetos esperados

### Frontend HelloWorld sCrypt

Resultado esperado: uma aplicacao React TypeScript que inicializa o ambiente
sCrypt, compila o contrato, carrega artifacts e permite demonstrar a integracao
entre tela e contrato HelloWorld.

Comandos de referencia:

```bash
npx create-react-app@latest helloworld --template typescript
cd helloworld
npx scrypt-cli@latest init
npx scrypt-cli@latest compile
npm start
```

Guia detalhado: `docs/hello-world-scrypt-frontend.md`.

### Frontend do jogo Par ou Impar

Resultado esperado: uma aplicacao React TypeScript com `react-router-dom` e
`web3`, capaz de conectar a uma carteira/provider, ler dados do contrato e
executar o fluxo principal do jogo.

Comandos de referencia:

```bash
npx create-react-app@latest oddorevenfrontend --template typescript
cd oddorevenfrontend
npm install react-router-dom
npm install web3
npm start
```

Guia detalhado: `docs/par-ou-impar-frontend.md`.

## Evidencias esperadas

Para cada frontend, salve uma copia preenchida de
`docs/evidencias-template.md`. O registro deve conter:

- objetivo do teste;
- data, ambiente e versoes;
- comandos executados;
- prints da tela iniciada sem erro;
- logs relevantes do terminal ou console do navegador;
- descricao do fluxo de interacao com o contrato;
- problemas encontrados e solucoes aplicadas;
- pendencias para a proxima aula.

## Checklist rapido

- [ ] Projeto React criado no diretorio correto.
- [ ] Dependencias documentadas no `package.json`.
- [ ] Aplicacao inicia com `npm start`.
- [ ] Tela inicial carrega sem erro.
- [ ] Conexao com contrato ou provider foi validada.
- [ ] Fluxo principal foi executado ou simulado.
- [ ] Evidencias foram preenchidas.
- [ ] Pendencias foram anotadas.

## Cuidados

- Nao misture arquivos dos dois frontends.
- Nao cole segredos, chaves privadas ou seeds nas evidencias.
- Registre enderecos publicos, transaction hashes e redes somente quando forem
  necessarios para reproducao.
- Quando usar material externo do professor, mantenha uma nota de origem.
- Se um comando falhar, salve a mensagem de erro antes de corrigir.
