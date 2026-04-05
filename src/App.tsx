import { useState, useEffect } from 'react';
import { data } from './data';
import Chart from './chart';
import Card from './components/Card';
import Transaction from './components/Transaction';

export default function App() {
  const [role, setRole] = useState('viewer');
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.body.className = theme === 'light' ? 'light' : '';
  }, [theme]);

  const income = data
    .filter((t) => t.type === 'income')
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter((t) => t.type === 'expense')
    .reduce((a, b) => a + b.amount, 0);

  const filtered = data
    .filter((t) => !filter || t.type === filter)
    .filter((t) => t.category.toLowerCase().includes(search.toLowerCase()));

  const categoryTotals = data.reduce((acc: any, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const top = Object.entries(categoryTotals).sort(
    (a: any, b: any) => b[1] - a[1]
  )[0];

  return (
    <div className="container">
      {/* HEADER */}
      <div className="header">
        <h1 className="title">Finance Dashboard</h1>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            Toggle Theme
          </button>

          <select onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {/* CARDS */}
      <div className="cards">
        <Card title="Income" value={income} type="income" />
        <Card title="Expense" value={expense} type="expense" />
        <Card title="Balance" value={income - expense} type="balance" />
      </div>

      {/* CHART */}
      <Chart data={data} />

      {/* FILTERS */}
      <div className="filters">
        <div>
          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            placeholder="Search category"
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginLeft: 10 }}
          />
        </div>

        {role === 'admin' && <button className="btn">+ Add</button>}
      </div>

      {/* TABLE */}
      <Transaction data={filtered} />

      {/* INSIGHTS */}
      <div className="insights">
        <h3>Insights</h3>
        <p>• Highest spending: {top?.[0]}</p>
        <p>• Net savings: ₹{income - expense}</p>
        <p>• Total transactions: {data.length}</p>
      </div>
    </div>
  );
}
