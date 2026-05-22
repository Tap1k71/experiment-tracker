import React, { useState, useEffect } from 'react';

const STATUSES = ['План', 'В процессе', 'Завершён'];

function App() {
  const [experiments, setExperiments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState(STATUSES[0]);

  useEffect(() => {
    const saved = localStorage.getItem('experiments');
    if (saved) {
      setExperiments(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('experiments', JSON.stringify(experiments));
  }, [experiments]);

  const addExperiment = () => {
    if (!newName.trim()) return;
    const newExp = {
      id: Date.now(),
      name: newName,
      status: newStatus,
    };
    setExperiments([...experiments, newExp]);
    setNewName('');
    setNewStatus(STATUSES[0]);
  };

  const deleteExperiment = (id) => {
    setExperiments(experiments.filter(exp => exp.id !== id));
  };

  const filteredExperiments = filter === 'all'
    ? experiments
    : experiments.filter(exp => exp.status === filter);

  const completedCount = experiments.filter(exp => exp.status === 'Завершён').length;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Учёт экспериментов</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Название эксперимента"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <select
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          style={{ marginRight: '10px' }}
        >
          {STATUSES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button onClick={addExperiment}>Добавить</button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <strong>Фильтр по статусу:</strong>
        <button onClick={() => setFilter('all')} style={{ marginLeft: '10px' }}>Все</button>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ marginLeft: '10px' }}>
            {s}
          </button>
        ))}
      </div>

      <p>✅ Завершённых экспериментов: {completedCount}</p>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredExperiments.map(exp => (
          <li key={exp.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ccc' }}>
            <strong>{exp.name}</strong> — {exp.status}
            <button onClick={() => deleteExperiment(exp.id)} style={{ marginLeft: '10px' }}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;