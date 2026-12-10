# Tareas por integrante

Cada tarea tiene un ID para usarlo en el nombre de la rama, el commit y la tarjeta del tablero
(ej. rama `feat/BE-03-filtros`, commit `feat(BE-03): filtros por disciplina y municipio`).
La columna **Rúbrica** indica qué puntos asegura la tarea.

Prefijos: `GEN` = todos · `FE` = Laura · `BE` = Donovan · `OPS` = Pamela

---

## 👥 Todos – Jueves 10 (hoy)

| ID | Tarea | Criterio de aceptación |
|---|---|---|
| GEN-01 | Leer [PLAN.md](PLAN.md), [API.md](API.md) y [CONTRIBUTING.md](../CONTRIBUTING.md) | Dudas resueltas en el primer daily |
| GEN-02 | Instalar Node 20+ y MongoDB local (Community o Docker) | `mongosh --eval "db.runCommand({ping: 1})"` → `ok: 1` |
| GEN-03 | Aceptar invitación al repo y clonarlo | `git clone` funciona; rama propia creada |
| GEN-04 | Acordar hora del daily | Fijada en el grupo |

---

## 🎨 Laura – Frontend (bloque B · 20 pts + extra PUT)

| ID | Día | Tarea | Criterio de aceptación | Rúbrica |
|---|---|---|---|---|
| FE-01 | Jue | Crear proyecto Vite + React + React Router en `frontend/` | `npm run dev` abre la app; rutas de [API.md §5](API.md#5-rutas-del-frontend) con páginas vacías | B |
| FE-02 | Vie | `src/services/api.js`: todas las llamadas centralizadas, base URL desde `VITE_API_URL` | Ningún componente llama `fetch` directo | B, C |
| FE-03 | Vie | Página **Listado** con estados *cargando / error / vacío* | Se ven los 3 estados apagando Mongo o vaciando la BD | B |
| FE-04 | Vie | Filtros en Listado (disciplina, municipio, categoría, rama) usando query string | Cambiar filtro vuelve a pedir al API y la URL refleja el filtro | B |
| FE-05 | Vie | Página **Detalle** de equipo | Muestra todos los campos; 404 amigable si el id no existe | B |
| FE-06 | Vie | Página **Alta**: formulario controlado + validación en cliente + POST | Mensajes por campo; tras crear redirige al detalle | B |
| FE-07 | Sáb | Páginas **Login** y **Registro** | Guardan token y usuario; muestran errores del API | B, C |
| FE-08 | Sáb | Contexto de sesión (`AuthContext`), Navbar con usuario y botón Salir | Al recargar la página se conserva la sesión | C |
| FE-09 | Sáb | Botón **Eliminar** solo visible para admin + confirmación | Un usuario normal no ve el botón | C |
| FE-10 | Dom | ⭐ Página **Editar** (PUT) reutilizando el formulario de Alta | Editar y guardar actualiza el detalle | Extra |
| FE-11 | Dom | Páginas **Inicio** (qué problema resuelve) y **404** | Ruta inexistente muestra la 404 | B |
| FE-12 | Dom | Pulido visual y responsivo (CSS simple y consistente) | Se ve bien en laptop y celular | B, F |
| FE-13 | Dom | Practicar un redeploy en OCI con la guía del README | Lo hace sola siguiendo el README | F |

---

## 🛠️ Donovan – Backend (bloque A · 20 pts + extras seed y Postman)

| ID | Día | Tarea | Criterio de aceptación | Rúbrica |
|---|---|---|---|---|
| BE-01 | Jue | Proyecto Express (ESM) en `backend/` con `src/{app,server,routes,controllers,models,middleware}` | `npm run dev` levanta el servidor; `GET /api/health` responde | A |
| BE-02 | Jue | Conexión a MongoDB con Mongoose desde `MONGODB_URI` | `/api/health` reporta Mongo conectado | A |
| BE-03 | Vie | Modelo `Equipo` con validaciones y enums de [API.md §2](API.md#2-modelo-equipo) | Un POST inválido responde 400 con detalle por campo | A |
| BE-04 | Vie | CRUD `/api/equipos` (GET lista, GET detalle, POST, PUT, DELETE) | Las 5 operaciones funcionan en Postman | A |
| BE-05 | Vie | Filtros por query string: `disciplina`, `municipio`, `categoria`, `rama`, `q` | Combinables; probados en Postman | A |
| BE-06 | Vie | Middlewares: `express.json`, logger (morgan), 404 de rutas, manejador de errores | Ruta inexistente → 404 JSON; error → JSON con formato del contrato | A, C |
| BE-07 | Vie | `GET /api/catalogos` con los enums (para los selects del front) | Responde las listas de [API.md](API.md) | A |
| BE-08 | Sáb | Modelo `Usuario` + `POST /api/auth/registro` y `/login` con bcrypt y JWT | Contraseña nunca se guarda ni se devuelve en texto plano | C |
| BE-09 | Sáb | Middleware `requireAuth` (Bearer) y `requireAdmin`; proteger rutas según [API.md §3](API.md#3-endpoints) | Sin token → 401; DELETE como usuario → 403 | C |
| BE-10 | Sáb | `GET /api/auth/me` | Devuelve el usuario del token | C |
| BE-11 | Dom | ⭐ Script **seed**: ≥15 equipos laguneros + 1 admin + 1 usuario (contraseñas desde `.env`) | `npm run seed` deja la BD lista para la demo | Extra, E |
| BE-12 | Dom | ⭐ Colección **Postman** exportada en `docs/postman/` con todos los endpoints y variable `{{baseUrl}}` | Se importa y corre contra local y contra OCI | Extra |
| BE-13 | Dom | Sección de endpoints del README | Tabla con método, ruta, auth y ejemplo | E |
| BE-14 | Dom | Practicar un redeploy en OCI con la guía del README | Lo hace solo siguiendo el README | F |

---

## ☁️ Pamela – Integración y OCI (bloques C 15 pts y D 20 pts)

| ID | Día | Tarea | Criterio de aceptación | Rúbrica |
|---|---|---|---|---|
| OPS-01 | Jue | Crear repo en GitHub, subir este esqueleto, invitar a Laura y Donovan, proteger `main` (PR obligatorio) | Los tres pueden clonar; no se puede hacer push directo a `main` | E |
| OPS-02 | Jue | Tablero en GitHub Projects con las tarjetas de este archivo | Cada ID tiene tarjeta con responsable | E |
| OPS-03 | Jue | **Crear instancia OCI** (Rocky Linux), llave SSH, IP pública | `ssh` entra a la instancia | D |
| OPS-04 | Vie | Security List/NSG con puertos 22 y 80 + `firewalld` + SELinux | `curl http://<IP>` desde fuera responde (aunque sea la página de Nginx) | D |
| OPS-05 | Vie | Instalar en la instancia: MongoDB, Node 20, PM2, Nginx, git | `mongosh` ping `ok: 1`; `pm2 -v`; `nginx -t` | D |
| OPS-06 | Vie | CORS en el backend con `CORS_ORIGIN` y archivos `.env.example` (back y front) | El front local consume el API sin errores de CORS | C |
| OPS-07 | Sáb | Integración de auth E2E con Laura: `Authorization: Bearer` en `api.js`, manejo de 401 (cerrar sesión) y 403 (mensaje claro) | Token vencido o inválido → regresa a login con aviso | C |
| OPS-08 | Sáb | **Primer deploy**: clonar repo, `.env` de producción en el servidor, API con PM2, `npm run build`, Nginx sirve `dist/` y proxy `/api` | Desde la IP pública: listar, login y crear funcionan | D |
| OPS-09 | Sáb | Script `deploy.sh` para redeploy (pull, install, build, copiar dist, `pm2 restart`) | Un solo comando actualiza la app | D, E |
| OPS-10 | Dom | Redeploy final con seed y extras | Toda la demo funciona en la IP | D |
| OPS-11 | Dom | README: instalación local, despliegue/redeploy OCI, usuarios de prueba (sin contraseñas), quién hizo qué | Alguien externo puede levantar el proyecto con el README | E |
| OPS-12 | Dom | Guion de demo + **2 ensayos cronometrados** con los tres en la IP pública | < 5 min; cada quien sabe su parte y las demás | F |
| OPS-13 | Lun | Smoke test en OCI + entrega en Moodle (repo, IP, usuarios/contraseñas, #12, nombres) | Checklist de [PLAN.md §7](PLAN.md#7-checklist-de-entrega-lunes-14) completo | Todos |

---

## Dependencias clave

```
BE-01/02 ──► BE-03/04 ──► FE-03..06 integran contra API real (vie noche)
OPS-03 ──► OPS-04 ──► OPS-05 ──► OPS-08 (primer deploy sáb)
BE-08/09 ──► FE-07..09 + OPS-07 (auth sáb)
Todo ──► Code freeze dom 20:00 ──► OPS-12 ensayos
```

Mientras el backend no esté listo, Laura puede avanzar con datos de ejemplo **con la misma forma**
que define [API.md](API.md), y cambiar a `api.js` real en cuanto BE-04 esté en `main`.
