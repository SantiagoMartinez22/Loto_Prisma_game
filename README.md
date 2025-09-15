# 🎲 Loto Prisma

Un juego de probabilidad interactivo que implementa una variante del famoso **Problema de Monty Hall** en el contexto de una lotería con tres urnas misteriosas.

## 🎯 Descripción del Juego

Loto Prisma es un juego donde los jugadores deben elegir una urna y números, enfrentándose a decisiones estratégicas basadas en probabilidades. El juego implementa la lógica de Monty Hall, donde cambiar de elección inicial aumenta las probabilidades de ganar.

### 🏺 Las Urnas

- **🔴 Urna Roja**: Contiene números del 1 al 28
- **🟢 Urna Verde**: Contiene números del 1 al 30  
- **🔵 Urna Azul**: Contiene números del 1 al 32

### 🎮 Cómo Jugar

1. **Selección Inicial**: Elige una urna y 5 números del 1 al 28
2. **Revelación**: El sistema elimina una urna que NO será la ganadora
3. **Decisión Estratégica**: Puedes quedarte con tu elección o cambiar a la otra urna disponible
4. **Sorteo**: Se extraen 5 números aleatorios de la urna real
5. **Resultados**: Se determina tu premio basado en aciertos y elección de urna

### 🏆 Sistema de Premios

- **🎊 Jackpot**: Urna correcta + 5 aciertos
- **🥈 Segundo Lugar**: Urna correcta + 4 aciertos  
- **🥉 Tercer Lugar**: Urna correcta + 3 aciertos
- **🎁 Consolación**: Urna incorrecta + 1-2 aciertos

## 🧠 Estrategia Monty Hall

### ¿Por qué cambiar es mejor?

El juego implementa la famosa paradoja de Monty Hall:

- **Quedarse**: 1/3 de probabilidad de elegir la urna correcta
- **Cambiar**: 2/3 de probabilidad de elegir la urna correcta

### Explicación Matemática

1. **Situación inicial**: Eliges 1 urna de 3 (probabilidad 1/3 de ser correcta)
2. **Revelación**: Se elimina 1 urna incorrecta de las 2 restantes
3. **Concentración de probabilidad**: La probabilidad 2/3 se concentra en la urna no eliminada
4. **Decisión óptima**: Cambiar te da acceso a esa probabilidad concentrada del 2/3

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño moderno con gradientes, animaciones y responsive design
- **JavaScript ES6+**: Lógica del juego, manipulación del DOM y gestión de estado
- **LocalStorage**: Persistencia de estadísticas de sesión

## 📱 Características

### ✨ Interfaz de Usuario
- Diseño responsivo (móvil y escritorio)
- Colores representativos para cada urna
- Animaciones suaves y efectos hover
- Mensajes claros y retroalimentación visual

### 🎲 Funcionalidades del Juego
- Generación aleatoria verdadera con `Math.random()`
- Extracción sin reemplazo de números
- Implementación correcta de la lógica Monty Hall
- Sistema de premios progresivo

### 📊 Estadísticas
- Contador de juegos jugados
- Registro de Jackpots obtenidos
- Seguimiento de segundos y terceros lugares
- Persistencia entre sesiones

## 🚀 Cómo Ejecutar

1. Clona o descarga los archivos del proyecto
2. Abre `index.html` en cualquier navegador moderno
3. ¡Disfruta jugando y poniendo a prueba tu suerte y estrategia!

## 📁 Estructura del Proyecto

```
proyecto_estocasticos/
├── index.html          # Estructura principal del juego
├── styles.css          # Estilos y diseño responsivo  
├── script.js           # Lógica del juego y Monty Hall
└── README.md           # Documentación del proyecto
```

## 🎓 Valor Educativo

Este juego es perfecto para:
- Aprender sobre probabilidades y estadística
- Entender el Problema de Monty Hall de forma interactiva
- Practicar toma de decisiones bajo incertidumbre
- Experimentar con conceptos de probabilidad condicional

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si encuentras bugs o tienes ideas para mejoras, no dudes en reportarlas.

---

**¡Que tengas suerte y juegues estratégicamente!** 🍀
