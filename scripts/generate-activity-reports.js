const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const tasksPath = path.join(root, "tasks", "kanban-web3-25-days.json");
const latexDir = path.join(root, "reports", "activities", "latex");
const pdfDir = path.join(root, "reports", "activities", "pdf");
const texmfVar = path.join(root, "reports", "texmf-var");

fs.mkdirSync(latexDir, { recursive: true });
fs.mkdirSync(pdfDir, { recursive: true });
fs.mkdirSync(texmfVar, { recursive: true });

const tasks = JSON.parse(fs.readFileSync(tasksPath, "utf8"));

function escapeTex(value) {
  return String(value)
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/{/g, "\\{")
    .replace(/}/g, "\\}")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}");
}

function slug(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 58);
}

function area(day) {
  if (day <= 7) return "sCrypt e BVM";
  if (day <= 12) return "Frontend HelloWorld sCrypt";
  if (day <= 16) return "HardHat e EVM";
  if (day <= 19) return "Frontend Par ou Impar";
  return "Revisao e entrega";
}

function objective(day) {
  if (day <= 5) {
    return "Consolidar o ambiente de testes sCrypt e demonstrar compreensao do fluxo de validacao de smart contracts.";
  }
  if (day <= 7) {
    return "Relacionar testes e deploy BVM com evidencias reprodutiveis de execucao.";
  }
  if (day <= 12) {
    return "Preparar e validar o frontend React para interacao com contrato HelloWorld em sCrypt.";
  }
  if (day <= 16) {
    return "Organizar o contrato Par ou Impar em HardHat/EVM, cobrindo configuracao, testes e deploy.";
  }
  if (day <= 19) {
    return "Conectar uma interface React/Web3 ao contrato Par ou Impar e registrar o fluxo de uso.";
  }
  if (day <= 22) {
    return "Sintetizar os aprendizados tecnicos das arquiteturas e do fluxo contrato-teste-deploy-frontend.";
  }
  return "Preparar material final de entrega, revisao e fechamento das evidencias.";
}

function procedure(day) {
  if (day <= 5) {
    return [
      "Revisar a aula e os comandos do bloco sCrypt.",
      "Conferir o script de teste e a configuracao do projeto.",
      "Registrar comandos executados, saidas esperadas e problemas encontrados.",
      "Separar evidencias para compor a entrega final."
    ];
  }
  if (day <= 7) {
    return [
      "Revisar o roteiro do contador BVM.",
      "Mapear o fluxo entre contrato, teste local e possivel deploy.",
      "Registrar entradas, comandos e saidas relevantes.",
      "Comparar o comportamento esperado com o resultado observado."
    ];
  }
  if (day <= 12) {
    return [
      "Criar ou revisar o projeto React TypeScript.",
      "Conferir artifacts e configuracao do contrato.",
      "Executar a interface localmente.",
      "Registrar prints, logs e a ligacao entre acao do usuario e chamada ao contrato."
    ];
  }
  if (day <= 16) {
    return [
      "Organizar projeto HardHat, contratos, testes e configuracao.",
      "Executar compilacao e testes automatizados quando o ambiente estiver pronto.",
      "Registrar rede, comandos, saidas e possiveis falhas.",
      "Documentar limites de seguranca do exemplo didatico."
    ];
  }
  if (day <= 19) {
    return [
      "Criar ou revisar frontend React do jogo Par ou Impar.",
      "Configurar ABI, endereco do contrato, rede e provider.",
      "Validar conexao com carteira ou provider local.",
      "Registrar resultado da interacao, hash ou mensagem de erro."
    ];
  }
  if (day <= 22) {
    return [
      "Comparar BVM, EVM e SVM a partir dos exemplos estudados.",
      "Revisar o fluxo completo de desenvolvimento Web3.",
      "Separar conceitos que devem aparecer na entrega.",
      "Identificar lacunas de evidencia antes da submissao."
    ];
  }
  return [
    "Reunir evidencias produzidas nos blocos anteriores.",
    "Revisar texto, comandos, prints e conclusoes.",
    "Checar o Classroom atual antes de qualquer submissao.",
    "Fechar pendencias e preparar arquivo final."
  ];
}

function expectedEvidence(day) {
  const common = ["Data da execucao", "Sistema operacional e versoes principais", "Comandos executados", "Conclusao tecnica curta"];
  if (day <= 7) return [...common, "Saida dos testes sCrypt/BVM", "Erros encontrados ou confirmacao de sucesso"];
  if (day <= 12) return [...common, "Print da interface local", "Logs do terminal do frontend", "Caminho entre UI e contrato"];
  if (day <= 16) return [...common, "Saida de compilacao HardHat", "Saida dos testes", "Dados de deploy quando houver"];
  if (day <= 19) return [...common, "ABI e endereco usados", "Rede/provider", "Print ou log da interacao Web3"];
  return [...common, "Quadro comparativo ou resumo", "Lista de pendencias restantes"];
}

function missingInfo(day) {
  if (day <= 7) {
    return [
      "Logs reais da execucao dos testes sCrypt/BVM.",
      "Codigo ou repositorio final usado na execucao.",
      "Print ou saida terminal validando sucesso."
    ];
  }
  if (day <= 12) {
    return [
      "Print do frontend HelloWorld rodando.",
      "Logs do npm start ou equivalente.",
      "Artifacts reais usados pela interface."
    ];
  }
  if (day <= 16) {
    return [
      "Saida real de npx hardhat compile.",
      "Saida real de npx hardhat test.",
      "Endereco/hash de deploy, se a atividade exigir deploy."
    ];
  }
  if (day <= 19) {
    return [
      "Print da interface do jogo Par ou Impar.",
      "ABI/endereco/rede finais.",
      "Hash ou log da transacao/interacao."
    ];
  }
  return [
    "Confirmacao do enunciado oficial no Classroom atual.",
    "Evidencias finais escolhidas para anexar.",
    "Formato exigido pelo professor para submissao."
  ];
}

function texList(items) {
  return [
    "\\begin{itemize}",
    ...items.map((item) => `  \\item ${escapeTex(item)}`),
    "\\end{itemize}"
  ].join("\n");
}

function documentFor(task) {
  const shortTitle = task.title.replace("Web3 e Aplicacoes Descentralizadas em Blockchain: ", "");
  return `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[brazilian]{babel}
\\usepackage{geometry}
\\usepackage{hyperref}
\\usepackage{enumitem}
\\geometry{margin=2.5cm}
\\hypersetup{colorlinks=true,linkcolor=blue,urlcolor=blue}
\\setlist[itemize]{leftmargin=*}

\\title{${escapeTex(shortTitle)}}
\\author{Matheus Serrao Uchoa}
\\date{${escapeTex(task.date)}}

\\begin{document}
\\maketitle

\\section*{Identificacao}
\\begin{itemize}
  \\item Materia: Web3 e Aplicacoes Descentralizadas em Blockchain
  \\item Atividade interna: Dia ${task.day}/25
  \\item Area: ${escapeTex(area(task.day))}
  \\item Prioridade no kanban: ${escapeTex(task.priority)}
\\end{itemize}

\\section*{Objetivo}
${escapeTex(objective(task.day))}

\\section*{Atividade}
${escapeTex(shortTitle)}

\\section*{Procedimento previsto}
${texList(procedure(task.day))}

\\section*{Evidencias esperadas}
${texList(expectedEvidence(task.day))}

\\section*{Informacoes faltantes para entrega final}
${texList(missingInfo(task.day))}

\\section*{Conclusao preliminar}
Este arquivo organiza a atividade em formato de entrega individual. Para transforma-lo em versao final de submissao, e necessario anexar ou transcrever as evidencias reais da execucao, especialmente comandos, logs, prints e resultados obtidos no ambiente local.

\\end{document}
`;
}

const generated = [];

for (const task of tasks) {
  const shortTitle = task.title.replace("Web3 e Aplicacoes Descentralizadas em Blockchain: ", "");
  const baseName = `day-${String(task.day).padStart(2, "0")}-${slug(shortTitle)}`;
  const texPath = path.join(latexDir, `${baseName}.tex`);
  fs.writeFileSync(texPath, documentFor(task));
  generated.push({ task, baseName, texPath });
}

for (const item of generated) {
  for (let run = 0; run < 2; run += 1) {
    const result = spawnSync(
      "pdflatex",
      [
        "-interaction=nonstopmode",
        "-halt-on-error",
        `-output-directory=${pdfDir}`,
        item.texPath
      ],
      {
        cwd: root,
        stdio: "inherit",
        env: {
          ...process.env,
          TEXMFVAR: texmfVar,
          VARTEXFONTS: path.join(texmfVar, "fonts")
        }
      }
    );

    if (result.status !== 0) {
      process.exit(result.status || 1);
    }
  }
}

const index = [
  "# PDFs individuais por atividade",
  "",
  "Gerado automaticamente a partir de `tasks/kanban-web3-25-days.json`.",
  "",
  "| Dia | Data | PDF |",
  "| --- | --- | --- |",
  ...generated.map(({ task, baseName }) => {
    return `| ${task.day} | ${task.date} | [${baseName}.pdf](pdf/${baseName}.pdf) |`;
  }),
  ""
].join("\n");

fs.writeFileSync(path.join(root, "reports", "activities", "README.md"), index);
console.log(`Generated ${generated.length} activity PDFs in reports/activities/pdf`);
