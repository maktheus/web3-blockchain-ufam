"use client";

import { useMemo, useState } from "react";
import type { Lesson } from "../data/lessons";

export default function LessonExperience({ lesson }: { lesson: Lesson }) {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [signal, setSignal] = useState(2);

  const progress = useMemo(() => ((activeStep + 1) / lesson.steps.length) * 100, [activeStep, lesson.steps.length]);
  const answered = selectedAnswer !== null;
  const correct = selectedAnswer === lesson.quiz.answer;

  return (
    <article className="lessonShell">
      <header className="lessonHero">
        <p className="eyebrow">{lesson.module}</p>
        <h1>{lesson.title}</h1>
        <p>{lesson.summary}</p>
        <div className="tagRow">
          {lesson.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </header>

      <section className="learningPanel">
        <div className="conceptText">
          <p className="eyebrow">Objetivo</p>
          <h2>{lesson.objective}</h2>
          <p>{lesson.concept}</p>
        </div>
        <div className="interactiveNode" style={{ "--level": signal } as React.CSSProperties}>
          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="coreNode">{lesson.tags[0]}</div>
          <label>
            Intensidade do conceito
            <input
              type="range"
              min="1"
              max="4"
              value={signal}
              onChange={(event) => setSignal(Number(event.target.value))}
            />
          </label>
        </div>
      </section>

      <section className="timelinePanel">
        <div className="sectionHeader compact">
          <p className="eyebrow">Fluxo interativo</p>
          <h2>{lesson.interactivePrompt}</h2>
        </div>
        <div className="progressTrack">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="stepGrid">
          {lesson.steps.map((step, index) => (
            <button
              className={index === activeStep ? "stepButton active" : "stepButton"}
              key={step}
              onClick={() => setActiveStep(index)}
              type="button"
            >
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <span>{step}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="splitPanel">
        <div>
          <p className="eyebrow">Checklist</p>
          <h2>Antes de passar adiante</h2>
          <ul className="checkList">
            {lesson.checkpoints.map((checkpoint) => (
              <li key={checkpoint}>{checkpoint}</li>
            ))}
          </ul>
        </div>
        <div className="quizBox">
          <p className="eyebrow">Quiz rapido</p>
          <h2>{lesson.quiz.question}</h2>
          <div className="answerStack">
            {lesson.quiz.options.map((option, index) => (
              <button
                className={selectedAnswer === index ? "answerButton selected" : "answerButton"}
                key={option}
                onClick={() => setSelectedAnswer(index)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
          {answered ? (
            <p className={correct ? "feedback good" : "feedback bad"}>
              {correct ? "Correto. " : "Quase. "}
              {lesson.quiz.explanation}
            </p>
          ) : null}
        </div>
      </section>
    </article>
  );
}
