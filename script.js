/**
 * Loto Prisma - Juego de probabilidad con tres urnas
 * Implementa la lógica del problema de Monty Hall adaptado a un juego de lotería
 */

// ============================================================================
// CONFIGURACIÓN DEL JUEGO
// ============================================================================

const GAME_CONFIG = {
    urns: {
        red: { name: 'Roja', color: 'red', maxNumber: 28, emoji: '🔴' },
        green: { name: 'Verde', color: 'green', maxNumber: 30, emoji: '🟢' },
        blue: { name: 'Azul', color: 'blue', maxNumber: 32, emoji: '🔵' }
    },
    playerNumberRange: 28, // El jugador siempre elige números del 1 al 28
    numbersToSelect: 5,
    numbersToExtract: 5
};

// ============================================================================
// ESTADO DEL JUEGO
// ============================================================================

let gameState = {
    // Elecciones del jugador
    selectedUrn: null,
    selectedNumbers: [],
    finalUrn: null,
    
    // Estado del juego
    realUrn: null,
    eliminatedUrn: null,
    remainingUrns: [],
    drawnNumbers: [],
    
    // Resultados
    matches: [],
    matchCount: 0,
    prize: null,
    
    // Estadísticas de la sesión
    stats: {
        games: 0,
        jackpots: 0,
        secondPlace: 0,
        thirdPlace: 0
    }
};

// ============================================================================
// FUNCIONES PRINCIPALES DEL JUEGO
// ============================================================================

/**
 * Selecciona la urna real de forma aleatoria
 * @returns {string} - 'red', 'green', o 'blue'
 */
function seleccionarUrnaReal() {
    const urnas = ['red', 'green', 'blue'];
    const indiceAleatorio = Math.floor(Math.random() * urnas.length);
    return urnas[indiceAleatorio];
}

/**
 * Extrae números aleatorios sin reemplazo de una urna específica
 * @param {string} urna - La urna de la cual extraer ('red', 'green', 'blue')
 * @param {number} cantidad - Cantidad de números a extraer
 * @returns {number[]} - Array de números extraídos
 */
function extraerNumeros(urna, cantidad) {
    const maxNumber = GAME_CONFIG.urns[urna].maxNumber;
    const numerosDisponibles = [];
    
    // Crear array con todos los números disponibles en la urna
    for (let i = 1; i <= maxNumber; i++) {
        numerosDisponibles.push(i);
    }
    
    const numerosExtraidos = [];
    
    // Extraer números sin reemplazo
    for (let i = 0; i < cantidad; i++) {
        if (numerosDisponibles.length === 0) break;
        
        const indiceAleatorio = Math.floor(Math.random() * numerosDisponibles.length);
        const numeroExtraido = numerosDisponibles.splice(indiceAleatorio, 1)[0];
        numerosExtraidos.push(numeroExtraido);
    }
    
    return numerosExtraidos.sort((a, b) => a - b);
}

/**
 * Implementa la lógica de Monty Hall para eliminar una urna
 * IMPORTANTE: Esta función implementa la probabilidad Monty Hall donde:
 * - Quedarse con la elección inicial da 1/3 de probabilidad de acierto
 * - Cambiar a la otra urna disponible da 2/3 de probabilidad de acierto
 * 
 * @param {string} eleccionJugador - La urna elegida por el jugador
 * @param {string} urnaReal - La urna que realmente contiene los números ganadores
 * @returns {string} - La urna que será eliminada (no es la real ni la del jugador)
 */
function aplicarLogicaMontyHall(eleccionJugador, urnaReal) {
    const todasLasUrnas = ['red', 'green', 'blue'];
    
    // Encontrar urnas que no son la elección del jugador
    const urnasDisponiblesParaEliminar = todasLasUrnas.filter(urna => urna !== eleccionJugador);
    
    // Si la urna real no es la del jugador, siempre eliminamos una que NO sea la real
    // Esto garantiza que cambiar siempre sea la opción correcta cuando la elección inicial es incorrecta
    if (urnaReal !== eleccionJugador) {
        const urnaAEliminar = urnasDisponiblesParaEliminar.find(urna => urna !== urnaReal);
        return urnaAEliminar;
    } else {
        // Si el jugador eligió correctamente, eliminamos cualquiera de las otras dos
        const indiceAleatorio = Math.floor(Math.random() * urnasDisponiblesParaEliminar.length);
        return urnasDisponiblesParaEliminar[indiceAleatorio];
    }
}

/**
 * Verifica el resultado del juego y calcula el premio
 * @param {string} eleccionFinal - La urna final elegida por el jugador
 * @param {string} urnaReal - La urna real
 * @param {number[]} numerosJugador - Los números elegidos por el jugador
 * @param {number[]} numerosSorteados - Los números sorteados
 * @returns {Object} - Objeto con información del resultado
 */
function verificarResultado(eleccionFinal, urnaReal, numerosJugador, numerosSorteados) {
    // Calcular números acertados
    const numerosAcertados = numerosJugador.filter(numero => numerosSorteados.includes(numero));
    const cantidadAciertos = numerosAcertados.length;
    
    // Determinar si eligió la urna correcta
    const urnaCorrecta = eleccionFinal === urnaReal;
    
    // Calcular premio
    let premio = null;
    
    if (urnaCorrecta) {
        if (cantidadAciertos === 5) {
            premio = 'jackpot';
        } else if (cantidadAciertos === 4) {
            premio = 'second';
        } else if (cantidadAciertos === 3) {
            premio = 'third';
        }
    } else {
        // Premio de consolación por urna incorrecta
        if (cantidadAciertos >= 1 && cantidadAciertos <= 2) {
            premio = 'consolation';
        }
    }
    
    return {
        matches: numerosAcertados,
        matchCount: cantidadAciertos,
        urnCorrect: urnaCorrecta,
        prize: premio
    };
}

// ============================================================================
// GESTIÓN DE PANTALLAS Y NAVEGACIÓN
// ============================================================================

/**
 * Muestra una pantalla específica y oculta las demás
 * @param {string} screenId - ID de la pantalla a mostrar
 */
function showScreen(screenId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar la pantalla solicitada
    document.getElementById(screenId).classList.add('active');
}

/**
 * Inicializa el juego y muestra el menú principal
 */
function initializeGame() {
    showScreen('main-menu');
    loadStats();
    updateStatsDisplay();
}

// ============================================================================
// LÓGICA DE SELECCIÓN DEL JUGADOR
// ============================================================================

/**
 * Maneja la selección de urna por parte del jugador
 * @param {string} urn - La urna seleccionada
 */
function selectUrn(urn) {
    gameState.selectedUrn = urn;
    
    // Actualizar UI
    document.querySelectorAll('.urn-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    document.querySelector(`[data-urn="${urn}"]`).classList.add('selected');
    
    checkSelectionComplete();
}

/**
 * Maneja la selección de números por parte del jugador
 * @param {number} number - El número seleccionado
 */
function selectNumber(number) {
    const index = gameState.selectedNumbers.indexOf(number);
    
    if (index > -1) {
        // Deseleccionar número
        gameState.selectedNumbers.splice(index, 1);
        document.querySelector(`[data-number="${number}"]`).classList.remove('selected');
    } else {
        // Seleccionar número (si no se ha alcanzado el límite)
        if (gameState.selectedNumbers.length < GAME_CONFIG.numbersToSelect) {
            gameState.selectedNumbers.push(number);
            document.querySelector(`[data-number="${number}"]`).classList.add('selected');
        }
    }
    
    updateSelectedCount();
    checkSelectionComplete();
}

/**
 * Actualiza el contador de números seleccionados
 */
function updateSelectedCount() {
    const count = gameState.selectedNumbers.length;
    document.getElementById('selected-count').textContent = count;
}

/**
 * Verifica si la selección está completa y habilita el botón de confirmar
 */
function checkSelectionComplete() {
    const isComplete = gameState.selectedUrn && gameState.selectedNumbers.length === GAME_CONFIG.numbersToSelect;
    document.getElementById('confirm-selection').disabled = !isComplete;
}

/**
 * Genera la cuadrícula de números para selección
 */
function generateNumberGrid() {
    const grid = document.getElementById('number-grid');
    grid.innerHTML = '';
    
    for (let i = 1; i <= GAME_CONFIG.playerNumberRange; i++) {
        const button = document.createElement('button');
        button.className = 'number-btn';
        button.textContent = i;
        button.setAttribute('data-number', i);
        button.addEventListener('click', () => selectNumber(i));
        grid.appendChild(button);
    }
}

// ============================================================================
// LÓGICA DE REVELACIÓN MONTY HALL
// ============================================================================

/**
 * Procesa la selección del jugador y prepara la revelación Monty Hall
 */
function processPlayerSelection() {
    // Seleccionar la urna real
    gameState.realUrn = seleccionarUrnaReal();
    
    // Aplicar lógica Monty Hall para eliminar una urna
    gameState.eliminatedUrn = aplicarLogicaMontyHall(gameState.selectedUrn, gameState.realUrn);
    
    // Determinar urnas restantes
    gameState.remainingUrns = ['red', 'green', 'blue'].filter(urna => urna !== gameState.eliminatedUrn);
    
    // Mostrar pantalla de revelación
    showRevelationScreen();
}

/**
 * Muestra la pantalla de revelación con la información de Monty Hall
 */
function showRevelationScreen() {
    const selectedUrnConfig = GAME_CONFIG.urns[gameState.selectedUrn];
    const eliminatedUrnConfig = GAME_CONFIG.urns[gameState.eliminatedUrn];
    const otherUrn = gameState.remainingUrns.find(urna => urna !== gameState.selectedUrn);
    const otherUrnConfig = GAME_CONFIG.urns[otherUrn];
    
    // Actualizar elementos de la pantalla
    document.getElementById('player-choice-display').textContent = 
        `${selectedUrnConfig.emoji} Urna ${selectedUrnConfig.name}`;
    document.getElementById('player-choice-display').className = `urn-highlight ${selectedUrnConfig.color}`;
    
    document.getElementById('player-numbers-display').textContent = 
        gameState.selectedNumbers.join(', ');
    
    document.getElementById('eliminated-urn-display').textContent = 
        `${eliminatedUrnConfig.emoji} Urna ${eliminatedUrnConfig.name}`;
    document.getElementById('eliminated-urn-display').className = `urn-highlight ${eliminatedUrnConfig.color}`;
    
    document.getElementById('stay-urn-name').textContent = 
        `${selectedUrnConfig.emoji} Urna ${selectedUrnConfig.name}`;
    document.getElementById('switch-urn-name').textContent = 
        `${otherUrnConfig.emoji} Urna ${otherUrnConfig.name}`;
    
    showScreen('revelation-screen');
}

/**
 * Procesa la decisión final del jugador (quedarse o cambiar)
 * @param {boolean} shouldSwitch - true si el jugador decide cambiar
 */
function processFinalDecision(shouldSwitch) {
    if (shouldSwitch) {
        // Cambiar a la otra urna disponible
        gameState.finalUrn = gameState.remainingUrns.find(urna => urna !== gameState.selectedUrn);
    } else {
        // Quedarse con la elección original
        gameState.finalUrn = gameState.selectedUrn;
    }
    
    // Proceder al sorteo
    conductDrawing();
}

// ============================================================================
// LÓGICA DEL SORTEO Y RESULTADOS
// ============================================================================

/**
 * Realiza el sorteo de números y calcula los resultados
 */
function conductDrawing() {
    // Extraer números de la urna real
    gameState.drawnNumbers = extraerNumeros(gameState.realUrn, GAME_CONFIG.numbersToExtract);
    
    // Verificar resultados
    const resultado = verificarResultado(
        gameState.finalUrn,
        gameState.realUrn,
        gameState.selectedNumbers,
        gameState.drawnNumbers
    );
    
    // Actualizar estado del juego
    gameState.matches = resultado.matches;
    gameState.matchCount = resultado.matchCount;
    gameState.prize = resultado.prize;
    
    // Actualizar estadísticas
    updateStats();
    
    // Mostrar resultados
    showResultsScreen();
}

/**
 * Muestra la pantalla de resultados
 */
function showResultsScreen() {
    const realUrnConfig = GAME_CONFIG.urns[gameState.realUrn];
    const finalUrnConfig = GAME_CONFIG.urns[gameState.finalUrn];
    
    // Números sorteados
    document.getElementById('drawn-numbers-display').textContent = 
        gameState.drawnNumbers.join(' - ');
    
    // Urna real
    document.getElementById('real-urn-display').textContent = 
        `${realUrnConfig.emoji} Urna ${realUrnConfig.name}`;
    document.getElementById('real-urn-display').className = `urn-highlight ${realUrnConfig.color} large`;
    
    // Elección final
    document.getElementById('final-choice-display').textContent = 
        `${finalUrnConfig.emoji} Urna ${finalUrnConfig.name}`;
    document.getElementById('final-choice-display').className = `urn-highlight ${finalUrnConfig.color}`;
    
    document.getElementById('final-numbers-display').textContent = 
        gameState.selectedNumbers.join(', ');
    
    // Aciertos
    document.getElementById('matches-display').textContent = 
        `${gameState.matchCount} de ${GAME_CONFIG.numbersToSelect}`;
    
    // Mostrar números acertados destacados
    const matchedNumbersContainer = document.getElementById('matched-numbers');
    matchedNumbersContainer.innerHTML = '';
    gameState.matches.forEach(number => {
        const span = document.createElement('span');
        span.className = 'matched-number';
        span.textContent = number;
        matchedNumbersContainer.appendChild(span);
    });
    
    // Anuncio del premio
    showPrizeAnnouncement();
    
    showScreen('results-screen');
}

/**
 * Muestra el anuncio del premio obtenido
 */
function showPrizeAnnouncement() {
    const prizeContainer = document.getElementById('prize-announcement');
    let message = '';
    let className = '';
    
    switch (gameState.prize) {
        case 'jackpot':
            message = '🎊 ¡JACKPOT! 🎊<br>¡Felicitaciones! Has ganado el premio mayor';
            className = 'prize-jackpot-announcement';
            break;
        case 'second':
            message = '🥈 ¡Segundo Lugar!<br>¡Excelente! Has ganado el segundo premio';
            className = 'prize-second-announcement';
            break;
        case 'third':
            message = '🥉 ¡Tercer Lugar!<br>¡Bien hecho! Has ganado el tercer premio';
            className = 'prize-third-announcement';
            break;
        case 'consolation':
            message = '🎁 Premio de Consolación<br>¡No está mal! Tienes algunos aciertos';
            className = 'prize-consolation-announcement';
            break;
        default:
            message = '😔 Sin Premio<br>¡Mejor suerte la próxima vez!';
            className = 'prize-none-announcement';
    }
    
    prizeContainer.innerHTML = message;
    prizeContainer.className = `prize-announcement ${className}`;
}

// ============================================================================
// GESTIÓN DE ESTADÍSTICAS
// ============================================================================

/**
 * Actualiza las estadísticas del juego
 */
function updateStats() {
    gameState.stats.games++;
    
    switch (gameState.prize) {
        case 'jackpot':
            gameState.stats.jackpots++;
            break;
        case 'second':
            gameState.stats.secondPlace++;
            break;
        case 'third':
            gameState.stats.thirdPlace++;
            break;
    }
    
    saveStats();
    updateStatsDisplay();
}

/**
 * Actualiza la visualización de las estadísticas
 */
function updateStatsDisplay() {
    document.getElementById('jackpot-count').textContent = gameState.stats.jackpots;
    document.getElementById('second-count').textContent = gameState.stats.secondPlace;
    document.getElementById('third-count').textContent = gameState.stats.thirdPlace;
    document.getElementById('games-count').textContent = gameState.stats.games;
}

/**
 * Guarda las estadísticas en localStorage
 */
function saveStats() {
    localStorage.setItem('lotoPrismaStats', JSON.stringify(gameState.stats));
}

/**
 * Carga las estadísticas desde localStorage
 */
function loadStats() {
    const savedStats = localStorage.getItem('lotoPrismaStats');
    if (savedStats) {
        gameState.stats = { ...gameState.stats, ...JSON.parse(savedStats) };
    }
}

// ============================================================================
// CONTROL DEL JUEGO
// ============================================================================

/**
 * Inicia un nuevo juego
 */
function startNewGame() {
    // Resetear estado del juego (mantener estadísticas)
    const stats = gameState.stats;
    gameState = {
        selectedUrn: null,
        selectedNumbers: [],
        finalUrn: null,
        realUrn: null,
        eliminatedUrn: null,
        remainingUrns: [],
        drawnNumbers: [],
        matches: [],
        matchCount: 0,
        prize: null,
        stats: stats
    };
    
    // Generar cuadrícula de números
    generateNumberGrid();
    
    // Resetear contador
    updateSelectedCount();
    
    // Mostrar pantalla de selección
    showScreen('selection-screen');
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Botones del menú principal
    document.getElementById('play-btn').addEventListener('click', startNewGame);
    document.getElementById('rules-btn').addEventListener('click', () => showScreen('rules-screen'));
    document.getElementById('exit-btn').addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres salir del juego?')) {
            window.close();
        }
    });
    
    // Botón de regreso desde reglas
    document.getElementById('back-to-menu').addEventListener('click', () => showScreen('main-menu'));
    
    // Botones de selección de urna
    document.querySelectorAll('.urn-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const urn = btn.getAttribute('data-urn');
            selectUrn(urn);
        });
    });
    
    // Botón de confirmar selección
    document.getElementById('confirm-selection').addEventListener('click', processPlayerSelection);
    
    // Botones de decisión Monty Hall
    document.getElementById('stay-btn').addEventListener('click', () => processFinalDecision(false));
    document.getElementById('switch-btn').addEventListener('click', () => processFinalDecision(true));
    
    // Botones de resultados
    document.getElementById('play-again-btn').addEventListener('click', startNewGame);
    document.getElementById('back-to-main-btn').addEventListener('click', () => showScreen('main-menu'));
    
    // Inicializar juego
    initializeGame();
});

// ============================================================================
// COMENTARIOS SOBRE LA IMPLEMENTACIÓN DE MONTY HALL
// ============================================================================

/*
EXPLICACIÓN DE LA PROBABILIDAD MONTY HALL EN ESTE JUEGO:

1. SITUACIÓN INICIAL:
   - Hay 3 urnas, solo una contiene los números "correctos"
   - El jugador elige una urna (probabilidad 1/3 de ser correcta)
   - Las otras dos urnas tienen probabilidad combinada de 2/3

2. REVELACIÓN:
   - El sistema elimina una urna que NO es la correcta
   - Esto concentra la probabilidad 2/3 en la urna restante no elegida

3. DECISIÓN FINAL:
   - QUEDARSE: mantiene la probabilidad original de 1/3
   - CAMBIAR: obtiene la probabilidad concentrada de 2/3

4. IMPLEMENTACIÓN EN EL CÓDIGO:
   - La función aplicarLogicaMontyHall() garantiza que:
     * Si el jugador eligió mal inicialmente (2/3 de probabilidad), 
       cambiar siempre será la opción correcta
     * Si el jugador eligió bien inicialmente (1/3 de probabilidad), 
       cambiar será incorrecto
   
   Esto mantiene la distribución de probabilidad matemáticamente correcta:
   - Probabilidad de ganar quedándose: 1/3
   - Probabilidad de ganar cambiando: 2/3

La clave está en que el sistema NUNCA elimina la urna correcta, lo que
concentra toda la probabilidad "no elegida" en la urna alternativa.
*/
