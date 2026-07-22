export const planets = [
    {
        id: 'sun', name: 'SUN',
        tagline: 'THE STAR OF OUR SYSTEM',
        description: 'The Sun is a yellow dwarf star, a hot ball of glowing gases at the heart of our solar system. Its gravity holds everything from the biggest planets to tiny debris in its orbit.',
        color: '#f9d71c',
        rotationSpeed: '100s',
        rotationDirection: 'normal',
        texture: '/textures/sun.jpg', /* Nueva textura del Sol */
        tilt: '7.25deg',
        planetSize: '1100px', /* Lo hacemos ligeramente más grande que Júpiter */
        moons: []
    },
    {
        id: 'mercury', name: 'MERCURY',
        tagline: 'THE CLOSEST PLANET TO THE SUN IN ONLY 135',
        description: 'The closest planet to the sun. It circles the sun faster than all the other planets, which is why Romans named it after their swift-footed messenger god.',
        color: '#b0adaa',
        rotationSpeed: '120s',
        rotationDirection: 'normal',
        texture: '/textures/mercury.jpg',
        tilt: '0deg',
        moons: []
    },
    {
        id: 'venus', name: 'VENUS',
        tagline: 'NAMED FOR THE ROMAN GODDESS OF LOVE AND BEAUTY',
        description: 'Venus is the second planet from the Sun and is Earth’s closest planetary neighbor. It’s one of the four inner, terrestrial planets.',
        color: '#cda372',
        rotationSpeed: '240s',
        rotationDirection: 'reverse',
        texture: '/textures/venus_surface.jpg',
        tilt: '177deg',
        moons: []
    },
    {
        id: 'earth', name: 'EARTH',
        tagline: 'OUR HOME PLANET',
        description: 'Our home planet is the third planet from the Sun, and the only place we know of so far that’s inhabited by living things.',
        color: '#4b90c2',
        rotationSpeed: '40s',
        rotationDirection: 'normal',
        texture: '/textures/flat_earth_Largest_still.jpg',
        tilt: '23.5deg',
        moons: [
            { name: 'MOON', distance: '750px', speed: '20s', tilt: '15deg', size: '80px', texture: '/textures/moon.jpg' }
        ]
    },
    {
        id: 'mars', name: 'MARS',
        tagline: 'THE RED PLANET',
        description: 'Fourth planet from the Sun and the second smallest planet in the Solar System. Mars is often described as the "Red Planet".',
        color: '#c1440e',
        rotationSpeed: '41s',
        rotationDirection: 'normal',
        texture: '/textures/mars.jpg',
        tilt: '25deg',
        moons: [
            { name: 'PHOBOS', distance: '650px', speed: '8s', tilt: '5deg', size: '50px', texture: '/textures/ceres_fictional.jpg' },
            { name: 'DEIMOS', distance: '750px', speed: '15s', tilt: '-8deg', size: '40px', texture: '/textures/haumea_fictional.jpg' }
        ]
    },
    {
        id: 'jupiter', name: 'JUPITER',
        tagline: 'THE LARGEST PLANET',
        description: 'Jupiter is more than twice as massive than the other planets of our solar system combined. The giant planet\'s Great Red Spot is a centuries-old storm.',
        color: '#c9966b',
        rotationSpeed: '16s',
        rotationDirection: 'normal',
        rings: { tilt: '82deg' },
        texture: '/textures/jupiter.jpg',
        tilt: '3deg',
        moons: [
            { name: 'IO', distance: '650px', speed: '10s', tilt: '2deg', size: '60px', texture: '/textures/makemake_fictional.jpg' },
            { name: 'EUROPA', distance: '750px', speed: '16s', tilt: '-4deg', size: '55px', texture: '/textures/eris_fictional.jpg' },
            { name: 'GANYMEDE', distance: '880px', speed: '26s', tilt: '6deg', size: '90px', texture: '/textures/mercury.jpg' },
            { name: 'CALLISTO', distance: '990px', speed: '38s', tilt: '-2deg', size: '75px', texture: '/textures/ceres_fictional.jpg' }
        ]
    },
    {
        id: 'saturn', name: 'SATURN',
        tagline: 'THE RINGED PLANET',
        description: 'Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system. The other giant planets have rings, but none are as spectacular.',
        color: '#e3d2a4',
        rotationSpeed: '18s',
        rotationDirection: 'normal',
        planetSize: '650px',
        rings: { 
            tilt: '65deg', 
            texture: '/textures/saturn_ring_circular.png',
            size: '2200px', /* Hacemos el anillo gigante para expandir el agujero central */
            miniSize: '240px'
        },
        texture: '/textures/saturn.jpg',
        tilt: '27deg',
        moons: [
            { name: 'ENCELADUS', distance: '750px', speed: '14s', tilt: '-5deg', size: '50px', texture: '/textures/haumea_fictional.jpg' },
            { name: 'TITAN', distance: '900px', speed: '30s', tilt: '10deg', size: '85px', texture: '/textures/eris_fictional.jpg' }
        ]
    },
    {
        id: 'uranus', name: 'URANUS',
        tagline: 'THE ICE GIANT',
        description: 'Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System.',
        color: '#84b6c9',
        rotationSpeed: '28s',
        rotationDirection: 'reverse',
        rings: { tilt: '10deg' },
        texture: '/textures/uranus.jpg',
        tilt: '98deg',
        moons: [
            { name: 'TITANIA', distance: '700px', speed: '20s', tilt: '45deg', size: '60px', texture: '/textures/makemake_fictional.jpg' },
            { name: 'OBERON', distance: '800px', speed: '28s', tilt: '30deg', size: '60px', texture: '/textures/ceres_fictional.jpg' }
        ]
    },
    {
        id: 'neptune', name: 'NEPTUNE',
        tagline: 'THE BLUE GIANT',
        description: 'Dark, cold, and whipped by supersonic winds, ice giant Neptune is the eighth and most distant planet in our solar system.',
        color: '#2a5b84',
        rotationSpeed: '26s',
        rotationDirection: 'normal',
        rings: { tilt: '75deg' },
        texture: '/textures/neptune.jpg',
        tilt: '28deg',
        moons: [
            { name: 'TRITON', distance: '700px', speed: '18s', tilt: '-20deg', size: '65px', texture: '/textures/eris_fictional.jpg' }
        ]
    },
    {
        id: 'pluto', name: 'PLUTO',
        tagline: 'THE DWARF PLANET',
        description: 'Pluto is a dwarf planet in the Kuiper belt, a ring of bodies beyond the orbit of Neptune. It was the first and the largest Kuiper belt object to be discovered.',
        color: '#c2b3a9',
        rotationSpeed: '250s',
        rotationDirection: 'normal',
        texture: '/textures/pluton.png',
        tilt: '122deg',
        moons: [
            { name: 'CHARON', distance: '650px', speed: '14s', tilt: '12deg', size: '75px', texture: '/textures/haumea_fictional.jpg' }
        ]
    }
];