# Backend Log — Club Deportivo Laguna

Bitácora técnica exclusiva de **Backend (`BE-01`–`BE-14`)** para **Donovan** y su agente.

> **Propósito:** Registrar con precisión qué se construyó, modificó y probó en cada rama del backend, facilitando la revisión de código, las pruebas locales de Donovan y la continuidad entre sesiones.

---

## Instrucciones de registro (obligatorio por rama)

1. **Cuándo registrar:** Antes de pedir autorización para commit/push en cada rama de backend (`chore/BE-*`, `feat/BE-*`, `fix/BE-*`, `docs/BE-*`).
2. **Relación con `docs/global_log.md`:**
   - Todo cambio de backend va detallado aquí.
   - Si algo afecta a Frontend o Integración/OCI (contratos JSON, variables de entorno, nuevas rutas o bloqueos), además se debe agregar una entrada en `docs/global_log.md`.
3. **Formato obligatorio por rama:**

```markdown
## YYYY-MM-DD — `<nombre-de-rama>` (`BE-XX`, ...)
- **Estado:** En desarrollo | Listo para revisión | Mergeado
- **Resumen:** Qué se implementó y decisiones técnicas tomadas.
- **Archivos agregados / modificados / eliminados:** Lista con rutas relativas.
- **Endpoints / Modelos afectados:** Rutas, métodos, códigos HTTP o esquemas.
- **Pruebas ejecutadas:** Comandos corridos y resultados exactos observados.
- **Notas / Siguientes pasos:** Pendientes, dependencias o puntos a verificar por Donovan.
```

---

## Historial de ramas

## 2026-12-11 — `chore/BE-01-setup-express` (`BE-01`, `BE-02`)
- **Estado:** En revisión (PR abierto)
- **Resumen:**
  - Se configuró el proyecto Backend en Node.js ESM (`"type": "module"`) dentro de `backend/` con estructura modular (`src/config`, `src/controllers`, `src/routes`).
  - Se instalaron dependencias de producción (`express`, `mongoose`, `dotenv`) y de desarrollo (`supertest`), generando `backend/package-lock.json` requerido por `deploy/deploy.sh` (`npm ci --omit=dev`).
  - Se implementó la conexión a MongoDB con Mongoose usando `MONGODB_URI` (`backend/src/config/db.js`) y cierre controlado en señales `SIGINT`/`SIGTERM` (`backend/src/server.js`).
  - Se implementó `GET /api/health` devolviendo `{ status: "ok", db: "connected" }` (200) cuando MongoDB está conectado o `{ status: "degraded", db: "..." }` (503) en caso contrario.
  - No se agregó CORS para respetar el alcance de `OPS-06` (Pamela); se dejó marcador explícito en `backend/src/app.js`.
  - Se creó `backend/.env` local (ignorado por `.gitignore`, no se sube al repo) para ejecutar servidor y pruebas locales.
- **Archivos agregados / modificados / eliminados:**
  - Agregados: `docs/global_log.md`, `docs/backend_log.md`, `backend/package.json`, `backend/package-lock.json`, `backend/src/config/db.js`, `backend/src/controllers/health.controller.js`, `backend/src/routes/health.routes.js`, `backend/src/app.js`, `backend/src/server.js`, `backend/tests/health.test.js`
  - Local (gitignored): `backend/.env`
  - Eliminados: `backend/src/controllers/.gitkeep`, `backend/src/routes/.gitkeep`
- **Endpoints / Modelos afectados:**
  - `GET /api/health` (público) → `200 { status: "ok", db: "connected" }` | `503 { status: "degraded", db: "disconnected" }`
- **Pruebas ejecutadas:**
  - `npm.cmd test` (`node --test` en `backend/`): **3/3 pruebas aprobadas** (`tests/health.test.js`, `0` fallas, ~2.97s):
    - `GET /api/health` sin conexión a MongoDB → `503` `{ status: "degraded", db: "disconnected" }` ✔
    - `connectDB('')` sin URI → lanza error explícito ✔
    - `GET /api/health` conectado a MongoDB real (`club_deportivo_test`) → `200` `{ status: "ok", db: "connected" }` ✔
  - Prueba en vivo (`node src/server.js` + `GET http://127.0.0.1:4000/api/health`): `HTTP 200: {"status":"ok","db":"connected"}` ✔
- **Notas / Siguientes pasos:**
  - Siguiente hito tras revisión: `BE-03` a `BE-07` (modelo `Equipo`, CRUD `/api/equipos`, filtros, middlewares y `/api/catalogos` previa confirmación de formato con Laura).
