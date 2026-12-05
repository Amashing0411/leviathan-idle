import React, { useState, useEffect } from 'react';

const CombatTheater = () => {
  const [playerHp, setPlayerHp] = useState(85);
  const [enemyHp, setEnemyHp] = useState(100);

  // Simple idle battle simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setEnemyHp(prev => prev > 0 ? prev - Math.random() * 10 : 100);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel combat-theater">
      <div className="combat-ui">
        <div className="health-bar-container">
          <div className="enemy-name" style={{left: 0}}>You</div>
          <div className="health-bar" style={{width: `${playerHp}%`, background: 'var(--accent-glow)'}}></div>
          <div className="health-text">{Math.floor(playerHp)} / 100</div>
        </div>

        <div className="health-bar-container">
          <div className="enemy-name" style={{right: 0, left: 'auto'}}>Deep Sea Parasite</div>
          <div className="health-bar" style={{width: `${enemyHp}%`}}></div>
          <div className="health-text">{Math.floor(enemyHp)} / 100</div>
        </div>
      </div>
      
      <div className="combat-sprites">
        <div className="sprite" style={{backgroundImage: "url('/asset-placeholder.svg')"}}></div>
        {/* Placeholder for enemy sprite when quota resets */}
        <div className="sprite" style={{background: 'rgba(255,0,0,0.2)', border: '1px dashed red', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'red'}}>Enemy Sprite</div>
      </div>
    </div>
  );
};

export default CombatTheater;
