# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Estratégica de desarrollo
- Crear cartas aleatorias (DONE)
- Generar de forma aleatorea las 52 cartas del juego
- Las cartas tienen que empezar boca abajo, y al hacer click se dan vuelta
- Cada vez que una carta es utilizada, no puede repetirse, para eso lo que se me ocurre usar el ContextAPI para ir cargando cada carta de cada palo que sale y comprobar antes de añadir una si existe o no
- Crear 6 columnas para las cartas,crear mazo de cartas que da las cartas aleatorias y 4 secciones de pila de palops
- Detectar cuando una carta entra en una sección
    - Añadir un efecto de "magnet" a ese campo de detección, esto creo que podría hacerse usando el box que permite detectar cuando se dropeo en otray el box que detecta drops de otras boxes; que la segunda sea fija y que la primera tome las coords de la 2da
    - revisar que el valor de la carta que entra en la columna es menor al de la carta anterior
- Añadir botón de deshacer la última acción
- Añadir botón de pista, que muestre un próximo paso
- Añadir botón de reiniciar
- Cada click que se le hace al mazo debe ser 1 o 3 cartas (solo permitir tomar la primera en caso de ser 3)
- Al hacer click en alguna carta debería irse a otra sección disponible? 
- (opcional) Al sacar todas las cartas del mazo y volver a darle click empezamos dando una o 3 cartas en el orden aleatorio (opción para que tmb sea en el mismo orden)
- Añadir contador de tiempo, que empiece al mover la primera carta, o al darle click a la baraja
- Añadir contador de score, 5 puntos por mover correctamente una carta de una columna a otra y 10 puntos por colocar una carta? en una de las 4 secciones de pila
- Diseño y estilo
    - Crear "mesa"
    - Crear estilo de cartas del reves y del dereho
    - Animaciones y etc