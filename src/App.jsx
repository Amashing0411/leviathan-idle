import React from 'react';
import './App.css';
import CharacterPanel from './components/CharacterPanel';
import CombatTheater from './components/CombatTheater';
import WeatherMap from './components/WeatherMap';
import InventoryGrid from './components/InventoryGrid';

function App() {
  return (
    <div className="app-container">
      <CharacterPanel />
      <CombatTheater />
      <WeatherMap />
      <InventoryGrid />
    </div>
  );
}

export default App;
