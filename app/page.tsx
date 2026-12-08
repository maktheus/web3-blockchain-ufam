import Link from "next/link";
import { lessons } from "../data/lessons";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="heroGrid">
          <div>
            <p className="eyebrow">Web3 e Aplicacoes Descentralizadas</p>
            <h1>Relatório de Web3 e aulas interativas</h1>
            <p className="heroText">
              O relatório original reúne 39 páginas de implementação, testes e evidências
              em BVM, EVM e SVM. As aulas abaixo mostram os projetos na prática.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="https://github.com/maktheus/web3-blockchain-ufam/blob/51e7c6fdc85ed2cf01e1c1fd7feccef454a8be3a/reports/pdf/relatorio-projetos-web3.pdf">
                Abrir relatório original (PDF)
              </a>
              <Link className="secondaryButton" href={`/aulas/${lessons[0].slug}`}>
                Começar aula 1
              </Link>
              <a className="secondaryButton" href="#aulas">
                Ver aulas
              </a>
            </div>
          </div>
          <div className="chainStage" aria-label="Animacao de blocos conectados">
            <span className="block blockA">sCrypt</span>
            <span className="block blockB">BVM</span>
            <span className="block blockC">EVM</span>
            <span className="block blockD">UI</span>
            <div className="pulseLine lineOne" />
            <div className="pulseLine lineTwo" />
            <div className="pulseLine lineThree" />
          </div>
        </div>
      </section>

      <section className="section" id="aulas">
        <div className="sectionHeader">
          <p className="eyebrow">Roteiro publicado</p>
          <h2>Escolha uma aula</h2>
        </div>
        <div className="lessonGrid">
          {lessons.map((lesson, index) => (
            <Link className="lessonCard" href={`/aulas/${lesson.slug}`} key={lesson.slug}>
              <span className="lessonNumber">{String(index + 1).padStart(2, "0")}</span>
              <h3>{lesson.title}</h3>
              <p>{lesson.summary}</p>
              <div className="tagRow">
                {lesson.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
