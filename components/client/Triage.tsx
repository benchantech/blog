import {
  CLIENT_HOME,
  QUESTION_STEPS,
  RESULT_STEPS,
  type Choice,
  type QuestionStep,
  type ResultStep
} from "@/content/client-page";
import { EmailAddress } from "./EmailAddress";
import { TriageSteps } from "./TriageSteps";
import { WriteToBen } from "./WriteToBen";
import styles from "./client.module.css";

/** The id of the first screen, which every "start over" link returns to. */
const START = "choose";

const { labels } = CLIENT_HOME;

function Choices({ choices }: { choices: readonly Choice[] }) {
  return (
    <ul className={styles.choices}>
      {choices.map((choice) => (
        <li key={choice.to}>
          <a href={`#${choice.to}`}>{choice.label}</a>
        </li>
      ))}
    </ul>
  );
}

function Moves({ from }: { from: string | null }) {
  return (
    <p className={styles.moves}>
      {from ? (
        <>
          <a href={`#${from}`}>{labels.back}</a>
          <a href={`#${START}`}>{labels.startOver}</a>
        </>
      ) : (
        <a href={`#${START}`}>{labels.chooseElse}</a>
      )}
    </p>
  );
}

function Question({ step }: { step: QuestionStep }) {
  return (
    <section className={styles.question} data-step id={step.id} aria-labelledby={`h-${step.id}`}>
      <h2 id={`h-${step.id}`} tabIndex={-1}>
        {step.heading}
      </h2>
      <p className={styles.context}>{step.context}</p>
      <Choices choices={step.choices} />
      <p className={styles.moves}>
        <a href={`#${START}`}>{labels.back}</a>
      </p>
    </section>
  );
}

function Result({ step }: { step: ResultStep }) {
  return (
    <section className={styles.result} data-step id={step.id} aria-labelledby={`h-${step.id}`}>
      <p className={styles.situation}>{step.situation}</p>
      <h2 id={`h-${step.id}`} tabIndex={-1}>
        {step.heading}
      </h2>
      <div className={styles.sort}>
        <div className={styles.first}>
          <h3>{labels.first}</h3>
          <p>{step.first}</p>
        </div>
        <div className={styles.wait}>
          <h3>{labels.wait}</h3>
          <p>{step.wait}</p>
        </div>
      </div>
      <div className={styles.case}>
        <h3>{step.caseTitle}</h3>
        <p>
          {step.caseBody.map((part, index) => (
            <span key={part.text}>
              {index > 0 ? " " : null}
              {part.label ? <b>{part.label}</b> : null}
              {part.label ? " " : null}
              {part.text}
            </span>
          ))}
        </p>
      </div>
      <WriteToBen action={step.action} email={step.email} promise={step.promise} />
      {step.aside ? <p className={styles.aside}>{step.aside}</p> : null}
      <Moves from={step.from} />
    </section>
  );
}

/** The decision tree that opens `/`. */
export function Triage() {
  const { onCall } = CLIENT_HOME;
  return (
    <TriageSteps>
      <section className={styles.start} data-step id={START} aria-labelledby={`h-${START}`}>
        <div className={styles.hero}>
          <h1>{CLIENT_HOME.heading}</h1>
          <p className={styles.intro}>{CLIENT_HOME.intro}</p>
          <p className={styles.promise}>{CLIENT_HOME.promise}</p>
          <EmailAddress />
          <p className={styles.record}>{CLIENT_HOME.record}</p>
        </div>
        <div className={styles.ask}>
          <h2 id={`h-${START}`} tabIndex={-1}>
            {CLIENT_HOME.question}
          </h2>
          <Choices choices={CLIENT_HOME.choices} />
          <p className={styles.otherChoices}>
            {CLIENT_HOME.otherChoices.map((choice) => (
              <a href={`#${choice.to}`} key={choice.to}>
                {choice.label}
              </a>
            ))}
          </p>
        </div>
      </section>
      {QUESTION_STEPS.map((step) => (
        <Question key={step.id} step={step} />
      ))}
      {RESULT_STEPS.map((step) => (
        <Result key={step.id} step={step} />
      ))}
      <section className={styles.result} data-step id={onCall.id} aria-labelledby={`h-${onCall.id}`}>
        <p className={styles.situation}>{onCall.situation}</p>
        <h2 id={`h-${onCall.id}`} tabIndex={-1}>
          {onCall.heading}
        </h2>
        {onCall.body.map((line) => (
          <p className={styles.plain} key={line}>
            {line}
          </p>
        ))}
        <WriteToBen action={onCall.action} email={onCall.email} promise={onCall.promise} />
        <Moves from={null} />
      </section>
    </TriageSteps>
  );
}
