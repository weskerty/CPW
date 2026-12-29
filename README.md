# Crazy Penguin Wars web

Batallas por turnos de pinguinos en el navegador: 2 a 8 jugadores, sin servidor, terreno que se rompe, chat de texto y voz.

- Todo gratis: sin niveles, sin monedas, sin compras.
- Las armas rotas salen en gris. La lista esta en una linea: `RG_ROTAS` en `src/Reglas.js`.
- Todos los jugadores corren la misma simulacion y comprueban cada accion.
- Se puede entrar a una partida ya empezada.
- La busqueda publica entra a la sala con mas gente; si no hay, abre una. Con 2 cuenta 10 segundos y con 8 empieza al toque.
- En una sala privada, quien la crea elige el tiempo de turno y de partida: `RG_TT` y `RG_MT` en `src/Reglas.js`.
- Al terminar, todos juegan a la vez hasta la partida siguiente, sin sumar puntos.

## Carpetas

| Carpeta | Que hay | Licencia |
|---|---|---|
| `src/` | El juego | MIT |
| `lib/` | Librerias | La de cada una |
| `recursos/` | Dibujos, sonidos y mapas del juego original | No son nuestros, ver `recursos/LEEME.md` |
| `fuentes/` | Letras | OFL |
| `tools/` | Pruebas y empaquetador de recursos | MIT |

## Creditos

- Crazy Penguin Wars, de Digital Chocolate.
- [Crazy-Penguin-Wars](https://github.com/Crazy-Penguin-Wars), que conservo el cliente y el servidor originales.
- [pantela002/crazy-prenguin-wars](https://github.com/pantela002/crazy-prenguin-wars), el remake del que salen los recursos ordenados.
- Red, salas y voz: [GrandAnadie](https://github.com/weskerty/GrandAnadie).
- [PixiJS](https://pixijs.com), [Rapier](https://rapier.rs), Clipper, noble.

Proyecto de fans, no comercial, sin relacion con Digital Chocolate.
