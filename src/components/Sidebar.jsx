// src/components/Sidebar.jsx

function Sidebar({ planets, activePlanet, onPlanetSelect }) {
    return (
        <aside className="sidebar">
            <ul>
                {planets.map((planet) => (
                    // En React, siempre que generes listas dinámicas, 
                    // el elemento contenedor necesita una propiedad "key" única.
                    <li key={planet.id}>
                        <button className={activePlanet.id === planet.id ? 'active' : ''} onClick={() => onPlanetSelect(planet)}>
                            {/* Agregamos un evento onClick y una clase dinámica si es el planeta activo */}
                            <span
                                className="planet-icon"
                                style={{ backgroundColor: planet.color }}
                            ></span>
                            <span className="planet-name">{planet.name}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export default Sidebar;