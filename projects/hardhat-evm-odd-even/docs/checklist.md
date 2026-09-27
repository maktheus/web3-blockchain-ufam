# Checklist de execucao

Use este checklist durante a preparacao, a aula pratica e a avaliacao das
evidencias. Marque apenas itens verificados no ambiente usado pelo grupo.

## Setup

- [ ] O diretorio de trabalho esta em `projects/hardhat-evm-odd-even/`.
- [ ] O projeto HardHat existe dentro desta pasta.
- [ ] `package.json` esta presente, se o projeto usa Node.js.
- [ ] `hardhat.config.js` ou `hardhat.config.ts` esta presente.
- [ ] O contrato principal esta em `contracts/`.
- [ ] Os testes estao em `test/`.
- [ ] O script de deploy esta em `scripts/`.
- [ ] `.env.example` existe e nao contem segredos reais.
- [ ] `.env` local, se existir, nao sera versionado.

## Compilacao

- [ ] Dependencias ja estao disponiveis no ambiente.
- [ ] O comando de compilacao foi identificado.
- [ ] `npx hardhat compile` ou `npm run compile` foi executado.
- [ ] A compilacao terminou sem erro.
- [ ] A versao do Solidity foi registrada.
- [ ] Warnings relevantes foram anotados.

## Testes

- [ ] O comando de testes foi identificado.
- [ ] `npx hardhat test` ou `npm test` foi executado.
- [ ] Teste de deploy passou.
- [ ] Teste de vitoria para `par` passou.
- [ ] Teste de vitoria para `impar` passou.
- [ ] Teste de entrada invalida passou.
- [ ] Teste de evento emitido passou.
- [ ] A quantidade total de testes foi registrada.

## Rede local

- [ ] `npx hardhat node` foi iniciado em um terminal separado.
- [ ] A URL local usada foi registrada.
- [ ] O script de deploy foi executado com `--network localhost`.
- [ ] O endereco do contrato foi registrado.
- [ ] A conta usada no deploy foi registrada.
- [ ] Uma rodada de exemplo foi executada ou simulada.

## Testnet

- [ ] A rede escolhida esta definida no arquivo de configuracao HardHat.
- [ ] A carteira usada e descartavel e contem apenas fundos de teste.
- [ ] O RPC configurado e de testnet.
- [ ] Os testes passaram antes do deploy.
- [ ] O comando de deploy foi registrado.
- [ ] O endereco do contrato foi registrado.
- [ ] O hash da transacao foi registrado.
- [ ] O explorador de blocos foi consultado, se disponivel.

## Evidencias

- [ ] Saida de compilacao foi copiada para o template.
- [ ] Saida dos testes foi copiada para o template.
- [ ] Dados de deploy foram copiados para o template.
- [ ] Evento de uma rodada foi registrado.
- [ ] Uma limitacao de seguranca foi descrita.
- [ ] O grupo revisou se nao ha segredo nas evidencias.

## Criterios de aceite

- [ ] Qualquer pessoa com o repositorio consegue entender o fluxo.
- [ ] Os comandos principais estao documentados.
- [ ] O contrato tem testes automatizados.
- [ ] O deploy local ou testnet foi demonstrado.
- [ ] As evidencias permitem reproduzir ou auditar a execucao.
