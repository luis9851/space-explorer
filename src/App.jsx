import { useState } from 'react';
import { planets } from './planets/data';
import Sidebar from './components/Sidebar';
import PlanetDisplay from './components/PlanetDisplay';
import './App.css';



function App() {
  const [activePlanet, setActivePlanet] = useState(planets[0]);
  // Nuevo estado para guardar la dirección de la animación
  const [animDirection, setAnimDirection] = useState('center');
  // Función envoltorio para actualizar ambos estados al mismo tiempo
  const handlePlanetChange = (planet, direction) => {
    setAnimDirection(direction);
    setActivePlanet(planet);
  };
  return (
    <div className="app-container">
      {/* Al hacer clic en el Sidebar, la animación vendrá del centro/abajo */}
      <Sidebar planets={planets} activePlanet={activePlanet} onPlanetSelect={(planet) => handlePlanetChange(planet, 'center')} />
      {/* Le pasamos el planeta activo al visualizador */}
      <PlanetDisplay 
        planet={activePlanet} 
        planets={planets} 
        onPlanetSelect={handlePlanetChange} 
        animDirection={animDirection} /* Pasamos la dirección */
      />
    </div>
  );
}

export default App;