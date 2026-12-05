import React from 'react';

const InventoryGrid = () => {
  const inventoryItems = [
    { id: 1, name: 'Water Ration', icon: '/asset-placeholder.svg', qty: 42 },
    { id: 2, name: 'Scrap Metal', icon: '/asset-placeholder.svg', qty: 156 },
    { id: 3, name: 'Leviathan Tooth', icon: '/asset-placeholder.svg', qty: 3 },
    { id: 4, name: 'Genod Scale', icon: '/asset-placeholder.svg', qty: 1 },
  ];

  // Fill the rest with empty slots up to 40
  const emptySlots = Array.from({ length: 36 }, (_, i) => ({ id: `empty-${i}` }));

  return (
    <div className="panel inventory-grid">
      <h2 className="panel-title">Cargo Hold</h2>
      <div className="grid-container">
        {inventoryItems.map(item => (
          <div key={item.id} className="inv-slot" style={{backgroundImage: `url('${item.icon}')`}}>
            <span className="inv-qty">x{item.qty}</span>
          </div>
        ))}
        {emptySlots.map(slot => (
          <div key={slot.id} className="inv-slot"></div>
        ))}
      </div>
    </div>
  );
};

export default InventoryGrid;
