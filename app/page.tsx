import Link from "next/link";
import { lessons } from "../data/lessons";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="heroGrid">
          <div>
            <p className="eyebrow">Web3 e Aplicacoes Descentralizadas</p>
            <h1>Aulas interativas para estudar blockchain na pratica</h1>
            <p className="heroText">
              Um roteiro visual baseado no plano de 25 dias do repo: contratos sCrypt, BVM,
              frontends React/Web3, HardHat/EVM e comparacao BVM x EVM x SVM.
            </p>
            <div className="heroActions">
              <Link className="primaryButton" href={`/aulas/${lessons[0].slug}`}>
                Comecar aula 1
              </Link>
              <a className="secondaryButton" href="#aulas">
                Ver aulas
              </a>
              <a className="secondaryButton" href="https://github.com/maktheus/web3-blockchain-ufam/blob/51e7c6fdc85ed2cf01e1c1fd7feccef454a8be3a/reports/pdf/relatorio-projetos-web3.pdf">
                Relatório original (PDF)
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
