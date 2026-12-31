# Crazy Penguin Wars web

Batallas por turnos de pinguinos en el navegador: 2 a 8 jugadores, sin servidor, terreno que se rompe, chat de texto y voz.

- Todo gratis: sin niveles, sin monedas, sin compras.
- 70 armas y ayudas. Barriles, bidones, cofres, trampolines y ventiladores repartidos por los mapas. Para dejar una en gris sin borrarla, su clave va en `RG_ROTAS`, en `src/Reglas.js`.
- Todos los jugadores corren la misma simulacion y comprueban cada accion.
- Se puede entrar a una partida ya empezada.
- La busqueda publica entra a la sala con mas gente; si no hay, abre una. Con 2 cuenta 10 segundos, una ruleta elige el mapa y el modo, y con 8 empieza al toque.
- Editor de mapas: se dibuja con el dedo o el mouse, se prueba y se juega con amigos.
- Mejores jugadas: tus 10 ultimas, para ver o bajar en video.
- Aviso cuando la busqueda encuentra partida y no estas mirando.
- Mas de 190 prendas: gorras, sombreros, lentes, remeras, capas y calzado.
- 62 mapas propios y 25 del juego original, y mapas al azar en 13 ambientes, con la Luna, Marte y el espacio, iguales para todos los de la sala.
- Comparte la busqueda publica con [Pinguinos Pandilleros](https://github.com/weskerty/MCPW), la version con arte propio. Los mapas originales quedan para la practica y las salas privadas.
- En una sala privada, quien la crea elige tiempos, mapas, equipos, gravedad baja, una sola arma, jetpack o que suba el agua.
- Modo todos a la vez: sin turnos, por tiempo, y el suelo no se rompe. Puede salir con jetpack, solos o por equipos.
- Fondos con fotos reales, agua con luz y olas, y graficos livianos que se activan solos en equipos lentos.
- Cada partida trae 14 armas al azar, las mismas para todos.
- Eliminar da 1 punto y te llevas los del eliminado, hasta 5. El que cae queda en 0. La corona marca al primero.
- Al terminar, 20 segundos de todos contra todos. Si hay empate, esas bajas cuentan y deciden.

Para mantener el juego, crear mapas o sumar cosas, con o sin una IA: [AGENTS.md](AGENTS.md).

## Enlaces

La direccion del juego con `#CODIGO` al final abre esa sala, en cualquier dominio. Con 6 letras es una busqueda publica, con 5 una sala privada. Los enlaces viejos con `?sala=` siguen andando.

## Versiones

- La version de reglas se calcula sola al publicar: `tools/lista.mjs` saca un hash de la simulacion, las armas, la red y los mapas. No hay que cambiar nada a mano.
- Si cambia uno de esos archivos, cambia la version y las salas publicas quedan separadas de la anterior. Si cambia solo la interfaz o un dibujo, sigue igual.
- Para que otro archivo cuente, se agrega a la lista de esa herramienta.
- `sw.js` guarda el juego en Cache API (`CPW`). Al abrir baja en segundo plano solo lo que cambio y lo usa en la apertura siguiente.

## Carpetas

| Carpeta | Que hay | Licencia |
|---|---|---|
| `src/` | El juego | MIT |
| `lib/` | Librerias | La de cada una |
| `recursos/` | Dibujos, sonidos y mapas del juego original | No son nuestros, ver `recursos/LEEME.md` |
| `mapas/` | Mapas nuevos, uno por archivo | MIT |
| `recursos/texturas/` | Texturas de Poly Haven | CC0 |
| `fuentes/` | Letras | OFL |
| `tools/` | Pruebas y empaquetador de recursos | MIT |

`tools/iconos.py` arma los iconos de `recursos/pwa`.

## Creditos

- Crazy Penguin Wars, de Digital Chocolate.
- [Crazy-Penguin-Wars](https://github.com/Crazy-Penguin-Wars), que conservo el cliente y el servidor originales.
- [pantela002/crazy-prenguin-wars](https://github.com/pantela002/crazy-prenguin-wars), el remake del que salen los recursos ordenados.
- Texturas de `recursos/texturas`: [Poly Haven](https://polyhaven.com), CC0. La lista esta en su `LICENCIA.md`.
- Red, salas y voz: [GrandAnadie](https://github.com/weskerty/GrandAnadie).
- [PixiJS](https://pixijs.com), [Rapier](https://rapier.rs), Clipper, [P2P](https://github.com/weskerty/P2P).

Proyecto de fans, no comercial, sin relacion con Digital Chocolate.
