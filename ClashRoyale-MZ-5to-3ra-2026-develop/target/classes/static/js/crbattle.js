// APIs de los dos proyectos.
// Clash Royale corre en 8081 y Dragon Ball en 8080.
const API_CLASHROYALE = 'http://localhost:8081/api/peleadores';
const API_DRAGONBALL = 'http://localhost:8080/api/characters';

const fighter1Select = document.getElementById('fighter1');
const fighter2Select = document.getElementById('fighter2');
const fighter1Image = document.getElementById('fighter1Image');
const fighter2Image = document.getElementById('fighter2Image');
const fightButton = document.getElementById('fightButton');
const resultDiv = document.getElementById('result');

let personajesClash = [];
let personajesDragonBall = [];

const EMOTE_WIN = 'images/emote_g_2.gif';
const EMOTE_LOSE = 'images/emote_p.gif';
const EMOTE_DRAW = 'images/emote_g_1.gif';

function getPower(fighter) {
    return Number(fighter.puntosVida || 0) + Number(fighter.energia || 0);
}

function getImage(fighter) {
    return fighter.url_imagen || fighter.imagenUrl || 'placeholder.jpg';
}

async function fetchData() {
    try {
        const [responseClash, responseDragon] = await Promise.all([
            fetch(API_CLASHROYALE),
            fetch(API_DRAGONBALL)
        ]);

        if (!responseClash.ok) {
            throw new Error(`Clash Royale respondió ${responseClash.status}`);
        }
        if (!responseDragon.ok) {
            throw new Error(`Dragon Ball respondió ${responseDragon.status}`);
        }

        personajesClash = await responseClash.json();
        personajesDragonBall = await responseDragon.json();

        loadFighters();
    } catch (error) {
        console.error('Error al cargar los personajes:', error);
        resultDiv.textContent =
            '⚠️ No se pudieron cargar los dos universos. Verificá que Dragon Ball esté en 8080 y Clash Royale en 8081.';
        resultDiv.classList.remove('hidden');
    }
}

// Jugador 1 = Clash Royale.
// Jugador 2 = Dragon Ball.
function loadFighters() {
    fighter1Select.innerHTML = '';
    fighter2Select.innerHTML = '';

    personajesClash.forEach(fighter => {
        const option = document.createElement('option');
        option.value = JSON.stringify(fighter);
        option.text = fighter.nombre;
        fighter1Select.appendChild(option);
    });

    personajesDragonBall.forEach(fighter => {
        const option = document.createElement('option');
        option.value = JSON.stringify(fighter);
        option.text = fighter.nombre;
        fighter2Select.appendChild(option);
    });

    if (fighter1Select.options.length > 0) {
        updateImage(1);
    }

    if (fighter2Select.options.length > 0) {
        updateImage(2);
    }
}

function updateImage(player) {
    const select = player === 1 ? fighter1Select : fighter2Select;
    const image = player === 1 ? fighter1Image : fighter2Image;

    if (!select.value) {
        image.src = 'placeholder.jpg';
        return;
    }

    const selected = JSON.parse(select.value);
    image.src = getImage(selected);
    image.onerror = () => {
        image.src = 'placeholder.jpg';
    };
}

fighter1Select.addEventListener('change', () => updateImage(1));
fighter2Select.addEventListener('change', () => updateImage(2));

fightButton.addEventListener('click', () => {
    if (!fighter1Select.value || !fighter2Select.value) {
        alert('Seleccioná un personaje de Clash Royale y uno de Dragon Ball.');
        return;
    }

    const fighter1 = JSON.parse(fighter1Select.value);
    const fighter2 = JSON.parse(fighter2Select.value);

    const power1 = getPower(fighter1);
    const power2 = getPower(fighter2);

    let winner;

    if (power1 > power2) {
        winner = fighter1.nombre;
        fighter1Image.src = EMOTE_WIN;
        fighter2Image.src = EMOTE_LOSE;
    } else if (power2 > power1) {
        winner = fighter2.nombre;
        fighter1Image.src = EMOTE_LOSE;
        fighter2Image.src = EMOTE_WIN;
    } else {
        winner = '¡Empate!';
        fighter1Image.src = EMOTE_DRAW;
        fighter2Image.src = EMOTE_DRAW;
    }

    resultDiv.textContent = `🏆 El ganador es: ${winner}! 🏆`;
    resultDiv.classList.remove('hidden');
});

fetchData();
