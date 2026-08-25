# Clash Royale + Dragon Ball (integrado)

Este proyecto está preparado para trabajar junto con la última versión integrada de Dragon Ball.

## Puertos
- Dragon Ball: http://localhost:8080
- Clash Royale: http://localhost:8081

## APIs utilizadas
- Dragon Ball: http://localhost:8080/api/characters
- Clash Royale: http://localhost:8081/api/peleadores

## Orden recomendado
1. Ejecutar Dragon Ball en el puerto 8080.
2. Ejecutar Clash Royale en el puerto 8081.
3. Abrir http://localhost:8080 para la pantalla principal de la batalla.

La pantalla de Dragon Ball permite seleccionar un personaje de Dragon Ball como Jugador 1 y un personaje de Clash Royale como Jugador 2.

La pantalla de Clash Royale también puede consultar ambas APIs y muestra Clash Royale vs Dragon Ball.

## Importante
Este ZIP no contiene `target/` ni `bin/` para evitar que queden clases compiladas antiguas de `dragonball.Service` o `dragonball.Repository`.
Los paquetes Java de Clash Royale fueron normalizados a minúsculas:
- `clashroyale.controller`
- `clashroyale.iservice`
- `clashroyale.repository`
- `clashroyale.service`
- `clashroyale.entidades`
