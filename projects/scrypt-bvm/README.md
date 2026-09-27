# Bloco sCrypt e BVM

Esta pasta reune os materiais executaveis do bloco pratico sobre sCrypt
e BVM. A ideia e manter aqui tudo que permite repetir a atividade depois:
contratos, testes, comandos, anotacoes de execucao, saidas relevantes e
evidencias.

O foco deste bloco e conectar tres camadas:

- escrita de contratos inteligentes em sCrypt;
- execucao local de testes automatizados;
- leitura conceitual da BVM como maquina de validacao de scripts Bitcoin.

## O que deve ficar aqui

- Projeto HelloWorld sCrypt ou outro contrato minimo usado em aula.
- Testes de smart contracts sCrypt.
- Estudos guiados do contador BVM.
- Logs ou notas de deploy BSV, quando a rede for usada em outro momento.
- Prints, hashes, saidas de terminal e comandos relevantes.
- Notas de erros, hipoteses, correcao aplicada e resultado final.

## Estrutura sugerida

```text
projects/scrypt-bvm/
|-- README.md
|-- docs/
|   |-- checklist-execucao.md
|   |-- template-evidencias.md
|   |-- template-notas.md
|   `-- resumo-latex.tex
|-- hello-world/
|   |-- src/
|   |-- tests/
|   `-- package.json
`-- evidencias/
    |-- terminal/
    |-- prints/
    `-- resultados/
```

Crie as pastas de projeto e evidencias apenas quando elas forem usadas na
execucao. Os arquivos em `docs/` ja servem como base para orientar a pratica.

## Roteiro pratico

1. Abra o checklist em `docs/checklist-execucao.md`.
2. Confirme que as dependencias ja estao disponiveis localmente.
3. Copie ou crie o projeto sCrypt dentro desta pasta.
4. Execute os comandos do projeto em modo local.
5. Registre comandos, saidas e decisoes em `docs/template-notas.md`.
6. Salve evidencias seguindo `docs/template-evidencias.md`.
7. Atualize o resumo em `docs/resumo-latex.tex` com os resultados obtidos.

## Comandos esperados

Os comandos abaixo sao referencias para quando o projeto sCrypt ja estiver
preparado localmente. Eles nao devem baixar dependencias durante a aula.

```bash
cd projects/scrypt-bvm/hello-world
npm test
```

Se o projeto usar scripts diferentes, registre o comando real nas notas de
execucao. O criterio principal e que outra pessoa consiga repetir a mesma
sequencia sem depender de memoria oral.

## Criterios de conclusao

- O contrato sCrypt compila ou o erro de compilacao esta documentado.
- Pelo menos um teste local foi executado.
- A saida relevante do terminal foi registrada.
- A relacao entre contrato, script e validacao BVM foi descrita em texto curto.
- As evidencias foram nomeadas com data, etapa e resultado.
- O resumo LaTeX possui objetivo, procedimento, resultado e observacoes.

## Proximas acoes

1. Preparar ou copiar o projeto sCrypt quando for executar o bloco.
2. Registrar cada comando que funcionou, com diretorio de execucao.
3. Registrar erro e solucao quando algo quebrar.
4. Guardar evidencias finais em `evidencias/`.
5. Revisar `docs/resumo-latex.tex` para inclusao no relatorio final.
