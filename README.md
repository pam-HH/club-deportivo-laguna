# Club Deportivo Laguna 🏆

Aplicación MERN para consultar y registrar **equipos deportivos de las ligas de la Comarca Lagunera**
(Torreón, Gómez Palacio, Lerdo y alrededores), con filtros por disciplina, municipio, categoría y rama.

- **Proyecto #12** del catálogo – Club deportivo / ligas
- Desarrollo Web FullStack I – ITL
- **Demo en vivo:** `http://<IP-OCI>` _(se completa al desplegar)_

> 🚧 En construcción. Planeación en [`docs/PLAN.md`](docs/PLAN.md), tareas en [`docs/TAREAS.md`](docs/TAREAS.md),
> contrato del API en [`docs/API.md`](docs/API.md) y flujo de Git en [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Equipo – quién hizo qué

| Integrante | Rol | Responsabilidades |
|---|---|---|
| Laura | Frontend | Páginas React, React Router, formularios, `services/api.js`, estados de UI, edición (PUT) |
| Donovan | Backend | API Express, MongoDB/Mongoose, validaciones, filtros, JWT y roles, seed, colección Postman |
| Pamela Hernández | Integración / OCI | CORS, variables de entorno, auth de punta a punta, instancia OCI (SSH, Mongo, PM2, Nginx), README, demo |

## Stack

| Capa | Tecnología |
|---|---|
| Base de datos | MongoDB local + Mongoose |
| API | Node.js + Express (ESM) |
| Frontend | React + Vite + React Router |
| Auth | bcrypt + JWT, roles `usuario` / `admin` |
| Producción | OCI (Rocky Linux) + MongoDB + PM2 + Nginx |

## Estructura

```
club-deportivo-laguna/
├── backend/
│   ├── src/ (app, server, routes, controllers, models, middleware)
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/ (components, pages, services/api.js)
│   ├── .env.example
│   └── package.json
├── docs/ (plan, tareas, contrato API, colección Postman)
└── README.md
```

---

## Instalación local
_Pendiente (OPS-11)._ Requisitos: Node 20+, MongoDB en `127.0.0.1:27017`.

## Endpoints
_Pendiente (BE-13)._ Mientras tanto ver [`docs/API.md`](docs/API.md).

## Despliegue en OCI
_Pendiente (OPS-08, OPS-09, OPS-11)._

## Usuarios de prueba
Se entregan un usuario y un admin. **Las contraseñas se entregan por Moodle**, no en este repositorio.
