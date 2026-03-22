import { useEffect, useState } from 'react';
import './App.css';


function App() {
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);


  useEffect(() => {
    fetch('/api/poll')
      .then(res => res.json())
      .then(setPolls);
  }, []);


  const loadPoll = async (id) => {
    const res = await fetch(`/api/poll/${id}`);
    const data = await res.json();
    setSelectedPoll(data);
  };


  const submitVote = async () => {
    const selectedOptionIds = Object.values(answers);
    await fetch('/api/poll/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selectedOptionIds),
    });
    const res = await fetch(`/api/poll/${selectedPoll.id}/results`);
    const data = await res.json();
    setResults(data);
  };


  if (results) {
    return (
      <div className="container">
        <h1>Результаты опроса</h1>
        {results.map((q, i) => (
          <div key={i} className="question">
            <h3>{q.text}</h3>
            <ul className="results-list">
              {q.options.map((o, j) => (
                <li key={j}>{o.text}: {o.percentage.toFixed(1)}%</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }


  if (selectedPoll) {
    return (
      <div className="container">
        <h2>{selectedPoll.title}</h2>
        {selectedPoll.questions.map(q => (
          <div key={q.id} className="question">
            <h3>{q.text}</h3>
            <div className="options-grid">
              {q.options.map(o => (
                <label key={o.id} className="option-card">
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={o.id}
                    onChange={() =>
                      setAnswers(prev => ({ ...prev, [q.id]: o.id }))
                    }
                  />
                  {o.text}
                </label>
              ))}
            </div>
          </div>
        ))}
        <button className="btn" onClick={submitVote}>Проголосовать</button>
      </div>
    );
  }


  return (
    <div className="container">
      <h1>Выберите опрос</h1>
      <ul className="poll-list">
        {polls.map(p => (
          <li key={p.id}>
            <button className="btn" onClick={() => loadPoll(p.id)}>
              {p.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;




5. Добавим свои стили в файл App.css:


body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f7f9fc;
}


.container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background-color: #f7f9fc;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}


h1, h2, h3 {
  margin-bottom: 1rem;
}


.poll-list {
  list-style: none;
  padding: 0;
}


.poll-list li {
  margin: 0.5rem 0;
}


.btn {
  padding: 0.5rem 1.2rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}


.btn:hover {
  background-color: #0056b3;
}


.question {
  margin-bottom: 2rem;
  width: 100%;
  max-width: 600px;
}


.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(45%, 1fr));
  gap: 1rem;
  justify-content: center;
}


.option-card {
  background: white;
  border: 1px solid #ddd;
  padding: 0.75rem;
  border-radius: 10px;
  display: block;
  cursor: pointer;
  transition: box-shadow 0.2s;
}


.option-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}


.option-card input {
  margin-right: 0.5rem;
}


.results-list {
  list-style: none;
  padding: 0;
  margin: 0;
}


6. В корне проекта, изменим файл vite.config.js, следующим образом:


// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'


export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    proxy: {
      '/api': 'http://backend:80'
    }
  }
})
