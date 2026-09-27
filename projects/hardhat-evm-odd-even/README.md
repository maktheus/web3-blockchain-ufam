# HardHat, EVM e Par ou Impar

Este material prepara um bloco pratico para implementar, testar e publicar um
contrato EVM simples usando HardHat. O exemplo sugerido e um jogo de Par ou
Impar, porque ele permite discutir estado, validacao de entrada, eventos,
transacoes, custo de gas e limites de aleatoriedade em blockchain.

O conteudo desta pasta deve ser usado como guia executavel: cada etapa tem um
resultado esperado e um espaco para registrar evidencias. Nenhum segredo real
deve ser versionado.

## Objetivos da pratica

Ao final do bloco, a turma deve conseguir:

- Criar ou revisar um projeto HardHat para contratos Solidity.
- Compilar contratos e interpretar artefatos gerados.
- Escrever testes automatizados para regras de negocio EVM.
- Executar testes em rede local simulada pelo HardHat.
- Preparar configuracao para deploy em rede local ou testnet.
- Registrar evidencias tecnicas de compilacao, teste e deploy.
- Explicar riscos de seguranca de um jogo simples on-chain.

## Estrutura recomendada do projeto

Quando o projeto HardHat for criado dentro desta pasta, use uma estrutura como:

```text
projects/hardhat-evm-odd-even/
  contracts/
    OddEven.sol
  scripts/
    deploy.js
  test/
    OddEven.test.js
  hardhat.config.js
  package.json
  .env.example
  docs/
    checklist.md
    evidence-template.md
    latex-summary.md
```

Os nomes podem variar, mas a separacao entre contrato, testes, scripts e
documentacao deve ser preservada.

## Fluxo rapido

Use este roteiro quando as dependencias ja estiverem instaladas no ambiente:

```bash
npm install
npm run compile
npm test
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
```

Se o projeto nao tiver scripts no `package.json`, os comandos equivalentes sao:

```bash
npx hardhat compile
npx hardhat test
npx hardhat run scripts/deploy.js --network localhost
```

Para testnet, configure um `.env` local baseado em `.env.example` e use apenas
uma carteira de teste sem fundos relevantes.

## Contrato sugerido

O contrato Par ou Impar pode ter o seguinte comportamento minimo:

- Um jogador escolhe `par` ou `impar`.
- O jogador envia um numero inteiro dentro de uma faixa documentada.
- O contrato combina a jogada com uma fonte controlada para testes.
- O vencedor e decidido pelo resto da soma modulo 2.
- O contrato emite evento com jogador, escolha, numeros e resultado.

Para uma primeira pratica, evite prometer aleatoriedade real. Em aula, trate a
fonte de numero como simplificacao didatica. Em producao, jogos on-chain
precisam de commit-reveal, oraculos verificaveis ou outro mecanismo auditavel.

## Requisitos funcionais

- Deve existir uma funcao publica ou externa para jogar uma rodada.
- A entrada deve rejeitar escolhas invalidas.
- A entrada deve rejeitar numeros fora da faixa definida.
- Cada rodada deve registrar evento de resultado.
- O contrato deve expor informacoes suficientes para testes verificarem o
  comportamento esperado.

## Requisitos de teste

Os testes devem cobrir pelo menos:

- Deploy do contrato.
- Jogada vencedora para `par`.
- Jogada vencedora para `impar`.
- Rejeicao de escolha invalida.
- Rejeicao de numero fora da faixa.
- Emissao de evento com campos esperados.

Casos extras recomendados:

- Contagem de rodadas por jogador.
- Saldo ou premiacao, se houver valor em ether.
- Controle de acesso, se o contrato tiver administrador.
- Mensagens de erro ou custom errors.

## Variaveis de ambiente

Copie `.env.example` para `.env` apenas no ambiente local:

```bash
cp .env.example .env
```

Preencha somente valores de teste. Nunca use chave privada principal,
mnemonic pessoal, token de conta institucional ou RPC com segredo sensivel em
material versionado.

## Deploy local

Terminal 1:

```bash
npx hardhat node
```

Terminal 2:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Registre em `docs/evidence-template.md`:

- comando usado;
- rede;
- endereco do contrato;
- hash de transacao, quando existir;
- bloco;
- data e hora;
- observacoes de erro ou divergencia.

## Deploy em testnet

Antes de usar uma testnet:

- confirme que o `.env` local esta preenchido;
- confira se a carteira tem apenas fundos de teste;
- rode `npm test`;
- rode `npx hardhat compile`;
- confira `hardhat.config.js`;
- confira se a rede escolhida aparece no checklist.

Comando esperado:

```bash
npx hardhat run scripts/deploy.js --network <nome-da-rede>
```

Substitua `<nome-da-rede>` pelo identificador definido no `hardhat.config.js`.

## Evidencias esperadas

Ao final da pratica, cada grupo deve entregar:

- Saida de compilacao sem erros.
- Saida dos testes automatizados.
- Endereco de deploy local ou testnet.
- Hash de transacao de deploy, se aplicavel.
- Captura ou copia textual dos eventos emitidos em pelo menos uma rodada.
- Breve explicacao de uma limitacao de seguranca do jogo.

Use `docs/evidence-template.md` para padronizar a coleta.

## Checklist

O checklist principal esta em `docs/checklist.md`. Ele foi separado do README
para ser usado durante a execucao da aula, revisao por pares ou avaliacao.

## Resumo para relatorio

O arquivo `docs/latex-summary.md` contem um texto curto, em ASCII, que pode ser
adaptado depois para uma secao de relatorio em LaTeX.

## Cuidados

- Nunca commitar `.env` real.
- Nunca commitar chaves privadas, seeds, mnemonics ou tokens.
- Nunca usar carteira pessoal em demonstracoes.
- Registrar a rede usada em cada evidencia.
- Diferenciar rede local, testnet e mainnet.
- Tratar aleatoriedade on-chain como tema de seguranca, nao como detalhe.
