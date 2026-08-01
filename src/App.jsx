import { useState, useEffect } from 'react';
import './App.css';
import { scheduleData } from './data';
import logoHeed from './assets/logo.png'; 

function App() {
  const [selections, setSelections] = useState({});
  const [modalOpen, setModalOpen] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('devpira-selections');
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelections(JSON.parse(saved));
    }
  }, []);

  const handleSelect = (timeIndex, talk) => {
    const newSelections = { ...selections, [timeIndex]: talk };
    setSelections(newSelections);
    localStorage.setItem('devpira-selections', JSON.stringify(newSelections));
    setModalOpen(null);
  };

  const getSlotContent = (index, time) => {
    const selected = selections[index];
    if (selected) {
      return (
        <div className="slot-selected">
          <div className="slot-header">
            <span className="slot-time">{time}</span>
            <span className="slot-track-badge">{selected.track.replace('Trilha ', '')}</span>
          </div>
          <h3 className="slot-title">{selected.title}</h3>
          <p className="slot-speaker">{selected.speaker}</p>
          <span className="click-hint">Toque para alterar</span>
        </div>
      );
    }
    return (
      <div className="slot-empty">
        <span className="empty-time">{time}</span>
        <span className="empty-text">Escolher palestra +</span>
      </div>
    );
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="header">
          <img src={logoHeed} alt="Heed Solutions" className="heed-logo" />
          <h1>Minha Agenda</h1>
          <h2>
            <a 
                href="https://gdgcampinas.github.io/EloTech-Agibank/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
                EloTech Campinas 2026
            </a>
          </h2>
        </header>

        <div className="slots-container">
          {scheduleData.map((slot, index) => (
            <div 
              key={slot.time} 
              className={`slot-card ${selections[index] ? 'has-selection' : ''}`}
              onClick={() => setModalOpen(index)}
            >
              {getSlotContent(index, slot.time)}
            </div>
          ))}
        </div>

        <footer className="footer">
          <p>feito com ❤️ por <strong>Heed Solutions</strong></p>
        </footer>

        {/* MODAL */}
        {modalOpen !== null && (
          <div className="modal-overlay" onClick={() => setModalOpen(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Horário: {scheduleData[modalOpen].time}</h3>
                <button className="close-btn" onClick={() => setModalOpen(null)}>✕</button>
              </div>
              <div className="modal-list">
                {scheduleData[modalOpen].talks.map((talk, i) => (
                  <div 
                    key={i} 
                    className={`talk-option ${selections[modalOpen]?.title === talk.title ? 'active' : ''}`}
                    onClick={() => handleSelect(modalOpen, talk)}
                  >
                    <span className="track-label">{talk.track}</span>
                    <h4>{talk.title}</h4>
                    <p>{talk.speaker}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;