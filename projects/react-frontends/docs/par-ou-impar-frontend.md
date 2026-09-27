# Guia pratico do frontend Par ou Impar

Este guia prepara uma interface React para o jogo Par ou Impar em EVM. A meta e
conectar a tela ao contrato, validar o fluxo do jogo e registrar evidencias que
mostrem a interacao do usuario com a aplicacao.

## Resultado esperado

- Projeto React TypeScript em `projects/react-frontends/oddorevenfrontend/`.
- Dependencias `react-router-dom` e `web3` instaladas no projeto.
- ABI do contrato e endereco de deploy disponiveis para a interface.
- Tela local iniciada com `npm start`.
- Fluxo principal do jogo documentado com prints ou logs.

## Preparacao

Antes do frontend, confirme se o contrato Par ou Impar ja tem:

- compilacao HardHat concluida;
- ABI disponivel em artifacts;
- endereco de deploy, quando a pratica usar rede local ou testnet;
- rede e chain id conhecidos;
- contas de teste com saldo, se o fluxo exigir transacao.

Registre tambem:

```bash
node --version
npm --version
```

## Criacao do projeto

Execute a partir de `projects/react-frontends/`:

```bash
npx create-react-app@latest oddorevenfrontend --template typescript
cd oddorevenfrontend
npm install react-router-dom
npm install web3
```

Depois de criar o projeto, confirme se as dependencias aparecem no
`package.json`.

## Arquivos de contrato

Separe as informacoes do contrato antes de codar a tela:

```text
src/contracts/
  OddOrEven.json
```

Tambem mantenha um local claro para o endereco do contrato. Opcoes comuns:

- `.env` para valores de ambiente sem segredos;
- arquivo `src/config/contracts.ts`;
- constante no componente principal durante uma demonstracao curta.

Nunca coloque chave privada, seed phrase ou token sensivel no frontend.

## Configuracao sugerida

Use nomes simples para facilitar a apresentacao:

```ts
export const CONTRACT_ADDRESS = "0x...";
export const CHAIN_ID = 0;
```

Substitua `CHAIN_ID` pelo identificador correto da rede usada na aula. Se for
uma rede local, registre como ela foi iniciada no modelo de evidencias.

## Fluxo de tela esperado

A interface deve deixar claro:

- status de conexao da carteira ou provider;
- endereco da conta conectada;
- escolha do jogador entre par e impar;
- valor ou numero escolhido, se o contrato exigir;
- botao para iniciar ou confirmar jogada;
- retorno da transacao ou mensagem de erro;
- resultado final do jogo.

## Roteiro de implementacao

1. Criar um componente de conexao com provider.
2. Ler conta do usuario.
3. Criar instancia `web3`.
4. Carregar ABI e endereco do contrato.
5. Instanciar o contrato.
6. Expor a chamada principal do jogo em um botao.
7. Mostrar estado de carregamento enquanto a chamada esta pendente.
8. Exibir hash de transacao, evento ou retorno.
9. Registrar falhas no console e na tela.

## Execucao local

Inicie a aplicacao:

```bash
npm start
```

Valide:

- navegador abre a aplicacao;
- carteira ou provider e detectado;
- conta aparece na tela;
- contrato e instanciado sem erro;
- chamada principal do jogo retorna resultado, evento, recibo ou erro legivel.

## Testes manuais

Use esta matriz durante a validacao:

| Cenario | Entrada | Resultado esperado | Evidencia |
| --- | --- | --- | --- |
| Sem carteira | Abrir app sem provider | Mensagem orientando conexao | Print |
| Conta conectada | Conectar carteira | Endereco aparece na tela | Print |
| Rede errada | Usar chain id diferente | App mostra aviso de rede | Print |
| Jogada valida | Escolher par/impar e enviar | Retorno ou hash da transacao | Log |
| Erro de contrato | Enviar entrada invalida | Mensagem de erro legivel | Log |

## Evidencias recomendadas

- Print da tela inicial.
- Print da carteira/provider conectado, ocultando dados sensiveis.
- Print ou log da chamada ao contrato.
- Hash de transacao ou mensagem de retorno.
- ABI e endereco utilizados.
- Descricao curta do fluxo do jogo.
- Problemas encontrados e correcoes.

## Criterios de aceite

- [ ] Projeto criado em `projects/react-frontends/oddorevenfrontend/`.
- [ ] `react-router-dom` e `web3` estao no `package.json`.
- [ ] ABI e endereco do contrato foram registrados.
- [ ] Tela iniciou localmente.
- [ ] Fluxo principal foi testado ou simulado.
- [ ] Evidencias foram preenchidas.

## Falhas comuns

| Sintoma | Verificacao | Acao possivel |
| --- | --- | --- |
| Provider indefinido | `window.ethereum` | Abrir com carteira instalada |
| Rede incorreta | Chain id da carteira | Trocar rede ou ajustar config |
| ABI incompatibilidade | Artifact usado | Recompilar contrato e copiar ABI correta |
| Transacao rejeitada | Carteira do usuario | Registrar rejeicao como teste manual |
| Erro de gas ou saldo | Conta conectada | Usar conta de teste com saldo |

