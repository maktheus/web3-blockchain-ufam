# Web3 e Aplicacoes Descentralizadas em Blockchain

Repo de trabalho para organizar e executar as atividades da materia de Web3.

Este repo usa nomes descritivos de materia e atividade. Codigos de turma ficam fora dos titulos principais para facilitar leitura no kanban, nos commits e nos documentos.

## Objetivo

Completar, em 25 dias, o roteiro pratico baseado nas aulas atuais e na oferta anterior da mesma materia:

- Smart contracts em Bitcoin com sCrypt.
- Testes de smart contracts sCrypt.
- Contador BVM: testes e deploy.
- Frontend React para contrato HelloWorld sCrypt.
- Contrato de jogo Par ou Impar com HardHat/EVM.
- Frontend React/Web3 para interagir com contrato.
- Revisao comparativa de BVM, EVM e SVM.
- Organizacao de evidencias para entrega ou apresentacao.

## Estrutura

- `app/`, `components/`, `data/`: aulas interativas em Next.js.
- `docs/plan-25-days.md`: plano diario de execucao.
- `docs/classroom-2025-map.md`: mapa da oferta anterior usado como roteiro provavel.
- `docs/commands.md`: comandos citados nas aulas e avisos.
- `docs/checklists.md`: checklists de ambiente, execucao e entrega.
- `docs/links.md`: links de aulas, repositorios e materiais.
- `projects/scrypt-bvm/`: area para contratos e testes sCrypt/BVM.
- `projects/hardhat-evm-odd-even/`: area para contrato Par ou Impar em HardHat/EVM.
- `projects/react-frontends/`: area para frontends React.
- `tasks/kanban-web3-25-days.json`: tarefas estruturadas do plano.

## Como usar

### Aulas interativas

Site publicado: https://maktheus.github.io/web3-blockchain-ufam/

Links diretos:

- Aula 1: https://maktheus.github.io/web3-blockchain-ufam/aulas/smart-contracts-scrypt/
- Aula 2: https://maktheus.github.io/web3-blockchain-ufam/aulas/testes-e-deploy-bvm/
- Aula 3: https://maktheus.github.io/web3-blockchain-ufam/aulas/frontend-helloworld-scrypt/
- Aula 4: https://maktheus.github.io/web3-blockchain-ufam/aulas/hardhat-evm-par-ou-impar/
- Aula 5: https://maktheus.github.io/web3-blockchain-ufam/aulas/frontend-web3-par-ou-impar/
- Aula 6: https://maktheus.github.io/web3-blockchain-ufam/aulas/comparativo-bvm-evm-svm/

Rodar localmente:

```bash
npm install
npm run dev
```

Build estatico para GitHub Pages:

```bash
NEXT_PUBLIC_BASE_PATH=/web3-blockchain-ufam npm run build
```

### Plano de estudo

1. Abra `docs/plan-25-days.md`.
2. Execute o dia atual.
3. Registre comandos, erros e evidencias no README da area correspondente em `projects/`.
4. Ao final de cada bloco, atualize o checklist em `docs/checklists.md`.

## Observacao importante

O plano de 25 dias e um plano operacional de estudo e producao. Ele nao substitui prazos oficiais do Classroom. Antes de submeter qualquer entrega, confirmar no Classroom/Gmail atual.
