import { useState } from 'react';

const QUESTIONS = [
  { q: "React is a Library?", a: "True" }, { q: "Vite is slow?", a: "False" },
  { q: "JSX is HTML?", a: "False" }, { q: "Hooks use state?", a: "True" }, { q: "Props are read-only?", a: "True" }
];

export default function App() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);

  const answer = (ans) => {
    if (ans === QUESTIONS[idx].a) setScore(score + 1); // Score tracking 
    if (idx < 4) setIdx(idx + 1); // Next navigation 
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Question {idx + 1}</h2>
      <p>{QUESTIONS[idx].q}</p>
      <button onClick={() => answer("True")}>True</button>
      <button onClick={() => answer("False")}>False</button>
      {idx === 4 && <h3>Final Score: {score}/5</h3>}
    </div>
  );
}