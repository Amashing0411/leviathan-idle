import React from 'react';

const CharacterPanel = () => {
  return (
    <div className="panel character-panel">
      <h2 className="panel-title">Scavenger</h2>
      <div className="char-portrait"></div>
      
      <div className="stats">
        <div className="stat-row"><span>Level</span><span style={{color: 'var(--accent-glow)'}}>14</span></div>
        <div className="stat-row"><span>Damage</span><span>45 - 68</span></div>
        <div className="stat-row"><span>Defense</span><span>250</span></div>
      </div>

      <h3 className="panel-title" style={{fontSize: '1rem', marginTop: '8px'}}>Equipment</h3>
      <div className="equipment-slots">
        <div className="equip-slot" style={{backgroundImage: "url('/asset-placeholder.svg')"}}></div>
        <div className="equip-slot" style={{backgroundImage: "url('/asset-placeholder.svg')"}}></div>
        <div className="equip-slot" style={{backgroundImage: "url('/asset-placeholder.svg')"}}></div>
        <div className="equip-slot" style={{backgroundImage: "url('/asset-placeholder.svg')"}}></div>
      </div>
    </div>
  );
};

export default CharacterPanel;
