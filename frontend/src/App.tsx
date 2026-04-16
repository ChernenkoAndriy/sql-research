import React, { useState } from 'react';
import './App.css';

interface Paper {
  id: number;
  title: string;
  author: string;
  content: string;
  isPrivate: boolean;
}

function App() {
  const [results, setResults] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(false);
  const [researchInfo, setResearchInfo] = useState<any>(null);

  const fetchData = async (endpoint: string, params: string = "") => {
    const startTime = performance.now();
    const url = `http://localhost:5000${endpoint}${params}`;
    setLoading(true);

    try {
      const response = await fetch(url);
      const data = await response.json();
      const endTime = performance.now();

      setResults(Array.isArray(data) ? data : [data]);
      setResearchInfo({
        url,
        status: response.status,
        executionTime: `${(endTime - startTime).toFixed(2)} ms`,
        rawJson: JSON.stringify(data, null, 2)
      });
    } catch (error: any) {
      setResults([]);
      setResearchInfo({ error: error.message, url });
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="container">
        <h1>SQL Injection Research</h1>

        <div className="control-panel">
          <section className="test-card v1">
            <h3>L1</h3>
            <p>Атака: ' OR '1'='1</p>
            <input type="text" id="v1-input" placeholder="Search by title..." />
            <button onClick={() => fetchData('/api/v1/vulnerable/search', `?title=${(document.getElementById('v1-input') as HTMLInputElement).value}`)}>
              Send
            </button>
          </section>

          <section className="test-card v2">
            <h3>L2</h3>
            <p>Time-based Blind SQLi в Order By</p>
            <input type="text" id="v2-author" placeholder="Author..." />
            <input type="text" id="v2-sort" placeholder="Sort by (e.g. id)..." />
            <button onClick={() => {
              const auth = (document.getElementById('v2-author') as HTMLInputElement).value;
              const sort = (document.getElementById('v2-sort') as HTMLInputElement).value;
              fetchData('/api/v2/medium/search', `?author=${auth}&sortBy=${sort}`);
            }}>
              Send
            </button>
          </section>

          <section className="test-card v3">
            <h3>L3</h3>
            <p>Використовує параметризацію TypeORM</p>
            <input type="number" id="v3-id" placeholder="Paper ID..." />
            <button onClick={() => fetchData(`/api/v3/secure/papers/${(document.getElementById('v3-id') as HTMLInputElement).value}`)}>
              Send
            </button>
          </section>
        </div>

        <div className="display-area">
          <div className="results-panel">
            <h2>Result</h2>
            {loading ? <p>Loading...</p> : (
                <ul>
                  {results.map((p, i) => (
                      <li key={i}>
                        <strong>{p.title}</strong> by {p.author} {p.isPrivate && <span className="badge">PRIVATE</span>}
                      </li>
                  ))}
                </ul>
            )}
          </div>

          <div className="research-panel">
            <h2>Request Information</h2>
            {researchInfo && (
                <div className="info-box">
                  <p><strong>Full Request URL:</strong> <code>{researchInfo.url}</code></p>
                  <p><strong>Response Status:</strong> {researchInfo.status}</p>
                  <p><strong>Latency:</strong> {researchInfo.executionTime}</p>
                  <p><strong>Raw JSON:</strong></p>
                  <pre>{researchInfo.rawJson}</pre>
                </div>
            )}
          </div>
        </div>
      </div>
  );
}

export default App;