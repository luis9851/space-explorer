// src/components/PlanetDisplay.jsx

function PlanetDisplay({ planet, planets, onPlanetSelect, animDirection }) {
    const currentIndex = planets.findIndex(p => p.id === planet.id);
    const prevPlanet = currentIndex > 0 ? planets[currentIndex - 1] : planets[planets.length - 1];
    const nextPlanet = currentIndex < planets.length - 1 ? planets[currentIndex + 1] : planets[0];

    return (
        <main className="planet-display">
            <div className="top-nav">
                {/* BOTÓN PREVIO */}
                <button className="nav-btn prev" onClick={() => onPlanetSelect(prevPlanet, 'left')}>
                    <div className="mini-planet" style={{ backgroundColor: prevPlanet.color }}>
                        <div className="mini-planet-texture" style={{ backgroundImage: `url(${prevPlanet.texture})`, '--rotation-speed': prevPlanet.rotationSpeed || '60s', '--rotation-direction': prevPlanet.rotationDirection || 'normal', '--planet-tilt': prevPlanet.tilt || '0deg' }}></div>
                        {prevPlanet.rings && (
                            <>
                                <div className={`mini-planet-ring back ${prevPlanet.rings.texture ? 'textured' : ''}`} style={{ '--ring-color': prevPlanet.color, '--ring-tilt': prevPlanet.rings.tilt, '--planet-tilt': prevPlanet.tilt || '0deg', '--ring-size': prevPlanet.rings.miniSize || '140px', '--ring-texture': prevPlanet.rings.texture ? `url(${prevPlanet.rings.texture})` : 'none', '--rotation-speed': prevPlanet.rotationSpeed || '60s', '--rotation-direction': prevPlanet.rotationDirection || 'normal' }}></div>
                                <div className={`mini-planet-ring front ${prevPlanet.rings.texture ? 'textured' : ''}`} style={{ '--ring-color': prevPlanet.color, '--ring-tilt': prevPlanet.rings.tilt, '--planet-tilt': prevPlanet.tilt || '0deg', '--ring-size': prevPlanet.rings.miniSize || '140px', '--ring-texture': prevPlanet.rings.texture ? `url(${prevPlanet.rings.texture})` : 'none', '--rotation-speed': prevPlanet.rotationSpeed || '60s', '--rotation-direction': prevPlanet.rotationDirection || 'normal' }}></div>
                            </>
                        )}
                        <div className="mini-planet-shadow"></div>
                    </div>
                    <span>{prevPlanet.name}</span>
                </button>

                {/* BOTÓN SIGUIENTE */}
                <button className="nav-btn next" onClick={() => onPlanetSelect(nextPlanet, 'right')}>
                    <span>{nextPlanet.name}</span>
                    <div className="mini-planet" style={{ backgroundColor: nextPlanet.color }}>
                        <div className="mini-planet-texture" style={{ backgroundImage: `url(${nextPlanet.texture})`, '--rotation-speed': nextPlanet.rotationSpeed || '60s', '--rotation-direction': nextPlanet.rotationDirection || 'normal', '--planet-tilt': nextPlanet.tilt || '0deg' }}></div>
                        {nextPlanet.rings && (
                            <>
                                <div className={`mini-planet-ring back ${nextPlanet.rings.texture ? 'textured' : ''}`} style={{ '--ring-color': nextPlanet.color, '--ring-tilt': nextPlanet.rings.tilt, '--planet-tilt': nextPlanet.tilt || '0deg', '--ring-size': nextPlanet.rings.miniSize || '140px', '--ring-texture': nextPlanet.rings.texture ? `url(${nextPlanet.rings.texture})` : 'none', '--rotation-speed': nextPlanet.rotationSpeed || '60s', '--rotation-direction': nextPlanet.rotationDirection || 'normal' }}></div>
                                <div className={`mini-planet-ring front ${nextPlanet.rings.texture ? 'textured' : ''}`} style={{ '--ring-color': nextPlanet.color, '--ring-tilt': nextPlanet.rings.tilt, '--planet-tilt': nextPlanet.tilt || '0deg', '--ring-size': nextPlanet.rings.miniSize || '140px', '--ring-texture': nextPlanet.rings.texture ? `url(${nextPlanet.rings.texture})` : 'none', '--rotation-speed': nextPlanet.rotationSpeed || '60s', '--rotation-direction': nextPlanet.rotationDirection || 'normal' }}></div>
                            </>
                        )}
                        <div className="mini-planet-shadow"></div>
                    </div>
                </button>
            </div>

            <div className="header-info" key={`header-${planet.id}`}>
                <p className="subtitle">SOLAR EXPLORER<br />IN ONLY CSS</p>
                <p className="tagline">{planet.tagline}</p>
            </div>

            <div className="planet-container">
                {/* Agregamos ${planet.id} para que el Sol tenga la clase "sun" */}
                <div className={`planet-sphere ${animDirection} ${planet.id}`} key={`sphere-${planet.id}`} style={{ backgroundColor: planet.color, '--planet-size': planet.planetSize || '1000px' }}>

                    <div className="planet-texture" style={{ backgroundImage: `url(${planet.texture})`, '--rotation-speed': planet.rotationSpeed || '60s', '--rotation-direction': planet.rotationDirection || 'normal', '--planet-tilt': planet.tilt || '0deg' }}></div>

                    {/* MAGIA 3D: Anillos con variables de rotación */}
                    {planet.rings && (
                        <>
                            <div className={`planet-ring back ${planet.rings.texture ? 'textured' : ''}`}
                                style={{
                                    '--ring-color': planet.color,
                                    '--ring-tilt': planet.rings.tilt,
                                    '--planet-tilt': planet.tilt || '0deg',
                                    '--ring-size': planet.rings.size || '1350px',
                                    '--ring-texture': planet.rings.texture ? `url(${planet.rings.texture})` : 'none',
                                    '--rotation-speed': planet.rotationSpeed || '60s',
                                    '--rotation-direction': planet.rotationDirection || 'normal'
                                }}
                            ></div>
                            <div className={`planet-ring front ${planet.rings.texture ? 'textured' : ''}`}
                                style={{
                                    '--ring-color': planet.color,
                                    '--ring-tilt': planet.rings.tilt,
                                    '--planet-tilt': planet.tilt || '0deg',
                                    '--ring-size': planet.rings.size || '1350px',
                                    '--ring-texture': planet.rings.texture ? `url(${planet.rings.texture})` : 'none',
                                    '--rotation-speed': planet.rotationSpeed || '60s',
                                    '--rotation-direction': planet.rotationDirection || 'normal'
                                }}
                            ></div>
                        </>
                    )}

                    <div className="planet-shadow"
                        style={{
                            boxShadow: planet.id === 'sun' ? 'none' : `inset -20px -20px 50px rgba(0,0,0,0.9), 0 0 20px ${planet.color}`,
                            backgroundImage: planet.id === 'sun' ? 'none' : undefined
                        }}></div>

                    {planet.moons && planet.moons.map((moon, index) => (
                        <div key={`${planet.id}-${index}`} className="moon-pivot" style={{'--tilt': moon.tilt,'--speed': moon.speed,'--distance': moon.distance, '--size': moon.size || '8px','--moon-texture': moon.texture ? `url(${moon.texture})` : 'none'}}>
                            <div className="moon-container">
                                <span className="moon">{moon.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bottom-info" key={`bottom-${planet.id}`}>
                <h1>{planet.name}</h1>
                <p className="description">{planet.description}</p>
                <button className="read-more">READ MORE</button>
            </div>
        </main>
    );
}

export default PlanetDisplay;