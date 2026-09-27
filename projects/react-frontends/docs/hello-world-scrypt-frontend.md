# Guia pratico do frontend HelloWorld sCrypt

Este guia prepara uma interface React para o contrato HelloWorld em sCrypt. A
meta e sair com um frontend local executando, artifacts organizados e um roteiro
claro para demonstrar a integracao entre tela e contrato.

## Resultado esperado

- Projeto React TypeScript em `projects/react-frontends/helloworld/`.
- sCrypt inicializado no projeto.
- Contrato compilado com artifacts disponiveis para o frontend.
- Aplicacao aberta localmente com `npm start`.
- Evidencias preenchidas a partir de `evidencias-template.md`.

## Preparacao

Confirme o ambiente antes de criar o projeto:

```bash
node --version
npm --version
git --version
```

Registre as versoes na evidencia. Se o Git ainda nao estiver configurado no
ambiente local, configure antes de inicializar o sCrypt:

```bash
git config --global user.email "email@example.com"
git config --global user.name "Nome"
```

## Criacao do projeto

Execute os comandos a partir de `projects/react-frontends/`:

```bash
npx create-react-app@latest helloworld --template typescript
cd helloworld
```

Se a ferramenta criar arquivos sem um commit inicial e o sCrypt reclamar da
ausencia de repositorio Git, inicialize o repositorio local do projeto:

```bash
git init
git add .
git commit -m "Initialize React frontend"
```

## Inicializacao e compilacao sCrypt

Ainda dentro de `projects/react-frontends/helloworld/`, rode:

```bash
npx scrypt-cli@latest init
npx scrypt-cli@latest compile
```

Ao final, verifique:

- se os arquivos do contrato foram criados em `src`;
- se a pasta de artifacts existe;
- se o contrato HelloWorld compila sem erro.

Quando a aula fornecer arquivos de referencia, substitua somente os arquivos
orientados pelo professor e registre a origem do material na evidencia.

## Ajuste comum no Linux

Se o projeto usar `config-overrides.js` e ocorrer erro relacionado ao plugin de
escopo, aplique a condicao abaixo no ponto em que o plugin e removido:

```js
if (scopePluginIndex != -1) {
  config.resolve.plugins.splice(scopePluginIndex, 1);
}
```

Depois disso, limpe caches somente se o erro persistir e registre o que foi
apagado. Um procedimento citado nas aulas envolve remover caches e substituir
pacotes locais de `bsv` e `scrypt-ts` por uma versao auxiliar. Use esse caminho
apenas quando for necessario para reproduzir a aula.

## Organizacao dos artifacts

Quando a compilacao gerar artifacts fora do ponto esperado pelo frontend, copie
os arquivos para:

```text
src/contracts/
```

Checklist minimo:

- [ ] `src/contracts` existe.
- [ ] Artifacts do HelloWorld foram copiados.
- [ ] Imports do frontend apontam para o caminho correto.
- [ ] Nomes de contrato e classe batem com o codigo TypeScript.

## Execucao local

Inicie a aplicacao:

```bash
npm start
```

Valide no navegador:

- a tela abre sem erro visual;
- o console do navegador nao mostra erro bloqueante;
- o terminal do React continua rodando;
- a interacao esperada com o contrato aparece na UI ou nos logs.

## Fluxo a demonstrar

Use este roteiro para explicar a integracao:

1. Usuario abre a tela React.
2. Frontend carrega configuracoes, artifacts e classes do contrato.
3. Usuario executa a acao principal do HelloWorld.
4. Codigo TypeScript monta ou chama a funcao do contrato.
5. Resultado retorna para a tela ou aparece no console.
6. Evidencia registra print, log e observacao tecnica.

## Evidencias recomendadas

- Print da aplicacao carregada.
- Print ou copia do terminal com `npm start`.
- Print ou copia da compilacao `npx scrypt-cli@latest compile`.
- Trecho de console mostrando a chamada principal, se houver.
- Nota curta explicando onde os artifacts ficam.
- Lista de erros e correcoes.

## Criterios de aceite

- [ ] O projeto foi criado em `projects/react-frontends/helloworld/`.
- [ ] O contrato foi compilado.
- [ ] O frontend iniciou localmente.
- [ ] A integracao foi descrita em linguagem propria.
- [ ] Evidencias suficientes foram salvas.

## Falhas comuns

| Sintoma | Verificacao | Acao possivel |
| --- | --- | --- |
| sCrypt reclama do Git | `git status` no projeto | Fazer commit inicial local |
| Import de artifact falha | Caminho em `src/contracts` | Copiar artifacts e ajustar import |
| Erro de plugin no Linux | `config-overrides.js` | Usar condicao `scopePluginIndex != -1` |
| Tela branca | Console do navegador | Registrar erro e revisar imports |
| Contrato nao compila | Saida do sCrypt CLI | Corrigir contrato antes da UI |

