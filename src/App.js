import React, { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleEnvelopeClick = () => {
    setIsOpen(!isOpen);
  };

  const handlePaperClick = (e) => {
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">💌 Valentine's Card 💌</h1>
        
        <div className={`envelope-wrapper ${isOpen ? 'open' : ''}`}>
          <div className="envelope" onClick={handleEnvelopeClick}>
            <div className="envelope-flap"></div>
            <div className="envelope-body">
              <span className="click-text">
                {isOpen ? 'Tap paper to close' : 'Click to Open'}
              </span>
            </div>
          </div>
          
          <div className="paper" onClick={handlePaperClick}>
            <div className="paper-content">
              <h2>Happy Valentine's Day! ❤️</h2>
              <p>My Dearest,</p>
              <p>
                Roses are red,<br />
                Violets are blue,<br />
                Kung gusto mo ng bulaklak,<br />
                Penge pambile!
              </p>
              <p>
                Send Gcash mo na lang.<br />
                Pwede din COD.
              </p>
              <p className="signature">
                OK!,<br />
                Happy Valentines 💝
              </p>
              <div className="hearts">
                <span>❤️</span>
                <span>💖</span>
                <span>💗</span>
                <span>💓</span>
                <span>💕</span>
              </div>
              <p className="tap-close-hint">👇 Tap anywhere on paper to close</p>
            </div>
          </div>
        </div>
        
        <p className="footer">Click envelope to open • Tap paper to close</p>
      </div>
    </div>
  );
}

export default App;