# Resumo para relatorio

Este bloco pratico apresenta o desenvolvimento de um contrato inteligente EVM
com HardHat a partir do jogo Par ou Impar. A atividade usa um dominio simples
para exercitar conceitos essenciais de Web3: estado de contrato, transacoes,
eventos, validacao de entrada, testes automatizados, deploy em rede local e
registro de evidencias tecnicas.

O fluxo proposto inicia com a organizacao do projeto HardHat, incluindo
contratos Solidity, testes, scripts de deploy e variaveis de ambiente de
exemplo. Em seguida, o contrato e compilado e validado por testes automatizados
que cobrem deploy, resultados para par e impar, rejeicao de entradas invalidas
e emissao de eventos. Por fim, o contrato pode ser publicado em rede local ou
testnet, com registro do endereco, hash de transacao, rede usada e saidas de
execucao.

A pratica tambem introduz uma discussao de seguranca importante: jogos on-chain
nao devem depender de numeros previsiveis ou manipulaveis. Assim, o exemplo
deve ser tratado como recurso didatico. Em um cenario de producao, seria
necessario adotar mecanismos como commit-reveal, oraculos verificaveis ou outro
protocolo auditavel para reduzir manipulacao do resultado.

Como evidencias, espera-se que cada grupo apresente a saida de compilacao, a
saida dos testes, os dados de deploy e ao menos uma rodada executada ou
simulada. Esses registros permitem avaliar a reprodutibilidade da solucao e a
compreensao dos limites tecnicos do contrato.
