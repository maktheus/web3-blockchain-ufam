export type Lesson = {
  slug: string;
  title: string;
  module: string;
  summary: string;
  tags: string[];
  objective: string;
  concept: string;
  steps: string[];
  interactivePrompt: string;
  checkpoints: string[];
  quiz: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
};

export const lessons: Lesson[] = [
  {
    slug: "smart-contracts-scrypt",
    title: "Smart contracts em Bitcoin com sCrypt",
    module: "sCrypt e Bitcoin",
    summary: "Entenda a ideia de contrato, estado e validacao em uma rede baseada em UTXO.",
    tags: ["sCrypt", "Bitcoin", "UTXO"],
    objective: "Reconhecer como um contrato em sCrypt transforma regras de negocio em validacoes reproduziveis.",
    concept:
      "Em sCrypt, o contrato nao e um servidor esperando chamadas. Ele descreve as condicoes para gastar uma saida da transacao. A pergunta central deixa de ser 'quem pode alterar o estado?' e vira 'esta transacao prova que a regra foi cumprida?'.",
    steps: [
      "Ler a regra do contrato como uma restricao de gasto.",
      "Separar parametros publicos, assinaturas e valores travados.",
      "Executar um teste pequeno antes de tentar deploy.",
      "Registrar a saida do teste como evidencia da aula."
    ],
    interactivePrompt: "Arraste mentalmente o controle: quanto mais restrita a regra, menor a liberdade da proxima transacao.",
    checkpoints: ["Regra descrita em uma frase", "Entradas e saidas mapeadas", "Teste minimo planejado"],
    quiz: {
      question: "Qual e a melhor forma de pensar um contrato sCrypt no modelo UTXO?",
      options: [
        "Como um banco de dados global mutavel",
        "Como uma regra que valida se uma saida pode ser gasta",
        "Como uma API REST com usuario e senha"
      ],
      answer: 1,
      explanation: "No modelo UTXO, o contrato valida as condicoes de gasto de uma saida, nao um estado global mutavel como em muitos exemplos EVM."
    }
  },
  {
    slug: "testes-e-deploy-bvm",
    title: "Testes e deploy BVM",
    module: "BVM",
    summary: "Conecte teste local, compilacao e deploy de um contador BVM em uma sequencia verificavel.",
    tags: ["BVM", "Deploy", "Testes"],
    objective: "Montar uma trilha de execucao que saia do teste local e chegue ao deploy sem perder evidencias.",
    concept:
      "O deploy nao deve ser o primeiro momento de descoberta. A rotina boa e: compilar, testar, registrar falhas, corrigir e so entao publicar. Cada etapa reduz incerteza antes de gastar tempo com rede, wallet ou testnet.",
    steps: [
      "Compilar o contrato e guardar a saida relevante.",
      "Rodar o teste do contador BVM com um caso simples.",
      "Anotar falhas de dependencia ou ambiente.",
      "Executar deploy apenas depois do teste reproduzivel."
    ],
    interactivePrompt: "Use a linha animada da aula para verificar se voce pulou alguma etapa antes do deploy.",
    checkpoints: ["Comando de teste registrado", "Falha comum documentada", "Rede de deploy confirmada"],
    quiz: {
      question: "Por que testar antes do deploy?",
      options: [
        "Porque a testnet impede contratos sem teste",
        "Porque reduz incerteza de codigo e ambiente antes de envolver rede",
        "Porque substitui a necessidade de compilar"
      ],
      answer: 1,
      explanation: "O teste local antecipa erros de logica e configuracao; ele nao elimina deploy, mas evita descobrir tudo na rede."
    }
  },
  {
    slug: "frontend-helloworld-scrypt",
    title: "Frontend HelloWorld sCrypt",
    module: "React + sCrypt",
    summary: "Visualize o caminho entre botao, artifact, contrato e retorno mostrado na interface.",
    tags: ["React", "Artifact", "sCrypt"],
    objective: "Entender como a tela conversa com artefatos compilados e como documentar a integracao.",
    concept:
      "O frontend Web3 e uma camada de traducao. Ele coleta uma acao humana, prepara dados no formato esperado pelo contrato, chama a biblioteca adequada e transforma o retorno em uma mensagem compreensivel.",
    steps: [
      "Criar o projeto React TypeScript.",
      "Inicializar sCrypt CLI no projeto correto.",
      "Copiar artifacts para a pasta usada pela interface.",
      "Executar a tela e validar uma interacao minima."
    ],
    interactivePrompt: "Clique nos blocos da aula e acompanhe a ordem: usuario, UI, artifact, contrato, retorno.",
    checkpoints: ["Projeto inicia sem erro", "Artifact localizado", "Fluxo usuario-contrato explicado"],
    quiz: {
      question: "Qual e o papel do artifact no frontend?",
      options: [
        "Guardar a descricao compilada usada para a interface entender o contrato",
        "Substituir a carteira do usuario",
        "Hospedar a pagina em producao"
      ],
      answer: 0,
      explanation: "O artifact carrega dados gerados na compilacao, permitindo que o frontend saiba como preparar e interpretar chamadas ao contrato."
    }
  },
  {
    slug: "hardhat-evm-par-ou-impar",
    title: "HardHat/EVM: jogo Par ou Impar",
    module: "EVM",
    summary: "Modele contrato, testes e deploy para um jogo simples usando a mentalidade EVM.",
    tags: ["HardHat", "EVM", "Jogo"],
    objective: "Comparar o fluxo EVM com o fluxo sCrypt e preparar um contrato testavel.",
    concept:
      "Na EVM, o contrato costuma manter estado proprio e expor funcoes. Isso muda a forma de pensar testes: alem de entrada e saida, voce verifica transicoes de estado, eventos e rejeicoes esperadas.",
    steps: [
      "Criar ou revisar o projeto HardHat.",
      "Separar regras do jogo: aposta, escolha, vencedor e pagamento.",
      "Rodar testes para sucesso e falha.",
      "Preparar deploy com variaveis de ambiente fora do codigo."
    ],
    interactivePrompt: "Alterne os estados do jogo na aula e veja como uma escolha muda o proximo estado permitido.",
    checkpoints: ["Estados do jogo desenhados", "Teste de falha criado", "Segredos fora do repo"],
    quiz: {
      question: "O que e especialmente importante em um teste EVM com estado?",
      options: [
        "Verificar apenas se o arquivo compila",
        "Verificar transicoes, eventos e rejeicoes esperadas",
        "Colocar a chave privada no teste para facilitar"
      ],
      answer: 1,
      explanation: "Contratos EVM frequentemente dependem de estado interno; bons testes cobrem o caminho feliz e as rejeicoes."
    }
  },
  {
    slug: "frontend-web3-par-ou-impar",
    title: "Frontend Web3 do Par ou Impar",
    module: "React + Web3",
    summary: "Conecte carteira, ABI, endereco e acoes de jogo em uma interface clara.",
    tags: ["Web3", "Carteira", "ABI"],
    objective: "Mapear os dados minimos para uma UI conversar com um contrato EVM publicado.",
    concept:
      "Para um frontend EVM funcionar, ele precisa de provider/carteira, ABI, endereco do contrato, rede correta e tratamento de estados de carregamento. A interface boa deixa claro quando falta algum desses elementos.",
    steps: [
      "Instalar web3 e dependencias da interface.",
      "Confirmar rede e endereco do contrato.",
      "Ler dados publicos antes de enviar transacoes.",
      "Tratar pendente, sucesso e erro de usuario."
    ],
    interactivePrompt: "Monte a conexao escolhendo provider, ABI e endereco; sem um deles, a chamada nao fecha.",
    checkpoints: ["Rede conferida", "ABI importada", "Estado de erro visivel na UI"],
    quiz: {
      question: "Qual combinacao minima costuma ser necessaria para chamar um contrato EVM no frontend?",
      options: [
        "Provider, ABI e endereco do contrato",
        "Somente CSS e HTML",
        "PDF da aula e nome do repositorio"
      ],
      answer: 0,
      explanation: "Provider/carteira, ABI e endereco sao a base para o frontend encontrar e chamar o contrato certo."
    }
  },
  {
    slug: "comparativo-bvm-evm-svm",
    title: "Comparativo BVM, EVM e SVM",
    module: "Arquiteturas blockchain",
    summary: "Compare modelos mentais, estado, ferramentas e casos de uso em uma matriz interativa.",
    tags: ["BVM", "EVM", "SVM"],
    objective: "Construir uma resposta comparativa clara para relatorio ou apresentacao.",
    concept:
      "Comparar arquiteturas nao e escolher uma vencedora abstrata. O ponto e explicar trade-offs: modelo de estado, ferramentas, curva de aprendizado, ecossistema, desempenho e tipo de aplicacao que cada uma favorece.",
    steps: [
      "Comparar modelo de estado: UTXO, conta/estado global e paralelismo.",
      "Listar ferramentas usadas em aula.",
      "Relacionar cada arquitetura a um exemplo pratico.",
      "Fechar com limites e vantagens sem exagero."
    ],
    interactivePrompt: "Use a matriz da aula para alternar criterios e escrever uma conclusao equilibrada.",
    checkpoints: ["Criterios definidos", "Exemplo pratico para cada arquitetura", "Conclusao sem absolutismo"],
    quiz: {
      question: "Qual e o melhor criterio para comparar BVM, EVM e SVM?",
      options: [
        "Apenas popularidade",
        "Trade-offs de estado, ferramentas, desempenho e caso de uso",
        "A quantidade de letras na sigla"
      ],
      answer: 1,
      explanation: "Uma comparacao tecnica util olha para trade-offs e contexto, nao para uma unica metrica isolada."
    }
  }
];
