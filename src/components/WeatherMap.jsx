import React from 'react';

const WeatherMap = () => {
  return (
    <div className="panel weather-map">
      <h2 className="panel-title">Navigation</h2>
      <div className="map-display" style={{backgroundImage: "url('/asset-placeholder.svg')"}}>
        <div className="weather-status">
          <span style={{color: '#fff'}}>Current Zone:</span> Seoul Metro Necropolis
          <br />
          <span style={{color: 'var(--accent-glow)'}}>Status: Submerged</span>
        </div>
      </div>
      
      <div style={{marginTop: '16px'}}>
        <div className="stat-row"><span>Visibility</span><span style={{color: 'var(--health-red)'}}>Zero</span></div>
        <div className="stat-row"><span>Currents</span><span>Treacherous</span></div>
      </div>
    </div>
  );
};

export default WeatherMap;
