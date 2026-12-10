# Plan del proyecto – Club Deportivo Laguna

**Proyecto #12 del catálogo:** Club deportivo / ligas
**Materia:** Desarrollo Web FullStack I – ITL
**Entrega y demo:** lunes 14 de diciembre de 2026
**Equipo:** Laura (Frontend) · Donovan (Backend) · Pamela (Integración + OCI)
**Meta:** 100/100 + los 5 puntos extra (PUT en la UI, colección Postman, script seed)

> ⚠️ Tenemos **4 días** (jue 10 → lun 14), no una semana. Por eso el plan va en paralelo
> desde hoy y el despliegue en OCI arranca **desde el día 1**, no al final.

---

## 1. Alcance

### Qué construimos
Una app MERN para consultar y registrar **equipos deportivos de las ligas de la Comarca Lagunera**:
cualquiera puede ver el catálogo y filtrar por disciplina, municipio, categoría y rama; los usuarios
registrados pueden dar de alta y editar equipos; solo el **admin** puede eliminarlos.

### Entidad principal: `Equipo`
Elegimos **Equipo** (no Partido) porque es autocontenida: un Partido depende de dos equipos,
fecha, marcador… más trabajo sin más puntos. El detalle del modelo está en [API.md](API.md).

### Qué NO hacemos (para no perder tiempo)
- Partidos, tablas de posiciones, subir imágenes, pagos, recuperar contraseña.
- Si sobra tiempo el domingo, **primero** pulir la demo, no agregar funcionalidades.

---

## 2. Metodología: Kanban ágil con mini-sprints diarios

| Práctica | Cómo la aplicamos |
|---|---|
| **Tablero** | GitHub Projects del repo: *Por hacer → En progreso → En revisión → Hecho*. Una tarjeta por cada ID de [TAREAS.md](TAREAS.md). |
| **Mini-sprint diario** | Cada día tiene un **hito** que debe funcionar al terminar el día (ver cronograma). |
| **Daily de 10 min** | Todos los días a la hora que acordemos (sugerido 21:00, llamada o WhatsApp). Cada quien responde: ¿qué terminé?, ¿qué sigue?, ¿qué me bloquea? |
| **Git** | GitHub Flow: `main` siempre funciona; cada tarea en su rama; Pull Request revisado por **otro** integrante. Reglas en [CONTRIBUTING.md](../CONTRIBUTING.md). |
| **Contrato primero** | Front y back trabajan en paralelo contra el contrato de [API.md](API.md). Si alguien necesita cambiarlo, lo avisa en el grupo y actualiza el archivo en su PR. |
| **Code freeze** | Domingo 13 a las 20:00. Después de esa hora solo se corrigen errores. |

### Definición de "Hecho" (DoD)
Una tarea está terminada cuando:
1. Funciona en local con MongoDB real (no datos simulados).
2. Está en `main` vía PR revisado por otro integrante.
3. No sube `.env` ni `node_modules`.
4. Si cambió algo del API o de la instalación, ya está en `API.md` / `README.md`.

### Revisiones cruzadas = todos conocen el proyecto
La rúbrica (bloque F, 15 pts) exige que **los tres** puedan explicar el flujo completo.
Por eso cada PR lo revisa alguien de otra área: Laura revisa los de Donovan, Donovan los de
Pamela, Pamela los de Laura. Así cada quien lee código de las otras capas.

---

## 3. Cronograma

| Día | Hito del día (debe funcionar al terminar) | Laura – Frontend | Donovan – Backend | Pamela – Integración/OCI |
|---|---|---|---|---|
| **Jue 10** (hoy) | Repo listo, todos clonan, esqueletos corren | Vite + React Router + páginas vacías | Express + `/api/health` + conexión Mongo | Repo GitHub, tablero, **crear instancia OCI** |
| **Vie 11** | **Listar + crear** equipos en local, de punta a punta | Listado (estados + filtros), Detalle, Alta, `api.js` | Modelo, CRUD, validaciones, filtros, middlewares | CORS + env; OCI: SSH, puertos, Mongo, Node, Nginx, PM2 |
| **Sáb 12** | **Login + roles** funcionando y **primer deploy** en la IP pública | Login, Registro, sesión, ocultar Eliminar | Usuarios, bcrypt, JWT, middleware auth/admin | Bearer en `api.js`, errores 401/403, deploy en OCI |
| **Dom 13** | Extras completos, README final, **2 ensayos de demo** en OCI | Editar (PUT) en UI, Inicio, 404, estilos | Seed laguneros, colección Postman | Redeploy, README OCI, guion y ensayo de demo |
| **Lun 14** | Entrega | Smoke test en OCI (los tres) · Entrega en Moodle · Demo | | |

El desglose con IDs, criterios de aceptación y puntos de la rúbrica está en [TAREAS.md](TAREAS.md).

---

## 4. Reparto equitativo

| Integrante | Rol | Bloques de rúbrica que lidera | Extras que lidera |
|---|---|---|---|
| **Laura** | Frontend | B. Frontend (20) | Edición PUT en la UI (+) |
| **Donovan** | Backend | A. Backend (20) | Seed de datos (+), colección Postman (+) |
| **Pamela** | Integración / OCI | C. Integración (15), D. OCI (20)* | — |
| **Los tres** | — | E. Calidad (10), F. Demo (15) | — |

\* El bloque D vale mucho pero es configuración de servidor, no código; a cambio Laura y Donovan
cargan con más código. Para equilibrar, Donovan también documenta los endpoints en el README y
Laura y Donovan hacen cada uno una práctica de redeploy en OCI el domingo (así los tres saben
desplegar).

---

## 5. Riesgos y cómo los evitamos

| Riesgo | Prevención |
|---|---|
| La cuenta/instancia OCI tarda o no hay capacidad | Crearla **hoy**. Si no hay shape ARM (Ampere A1), usar la AMD micro del Free Tier. |
| Rocky Linux bloquea el puerto 80 aunque la Security List lo abra | Abrir también `firewalld`: `sudo firewall-cmd --permanent --add-service=http && sudo firewall-cmd --reload` |
| Nginx da 502 al hacer proxy a Node | SELinux: `sudo setsebool -P httpd_can_network_connect 1` |
| Nginx da 403 al servir `dist/` desde `/home` | Copiar el build a `/var/www/club-deportivo` (contexto SELinux correcto). |
| Front y back no "encajan" | Contrato en [API.md](API.md) desde el día 0 e integración diaria. |
| Alguien se atrasa | Se detecta en el daily; quien vaya adelantado toma tareas de su lista. |
| Se cae la IP pública el día de la demo | Ensayo el domingo + smoke test el lunes temprano; tener capturas y `ssh -L` (tunnel) documentado como respaldo. |
| Subir secretos al repo | `.gitignore` ya excluye `.env`; contraseñas de prueba solo en Moodle. |

---

## 6. Guion de demo (máx. 5 min)

| Min | Paso | Quién lo presenta |
|---|---|---|
| 0:00 | Abrir `http://<IP-OCI>` → Inicio: qué problema resuelve | Pamela |
| 0:30 | Listado de equipos, aplicar filtros (disciplina + municipio) | Laura |
| 1:15 | Registrarse / iniciar sesión como usuario | Laura |
| 1:45 | Crear un equipo → redirige al detalle; editarlo (extra PUT) | Laura |
| 2:30 | Como usuario no aparece "Eliminar"; mostrar en Postman que `DELETE` responde 403 | Donovan |
| 3:15 | Entrar como admin → eliminar → listado actualizado | Donovan |
| 3:45 | Evidencia de infraestructura: `pm2 status`, config de Nginx, Mongo corriendo | Pamela |
| 4:30 | Cierre: quién hizo qué + extras (seed, Postman, PUT) | Los tres |

Regla: cada quien debe poder presentar **cualquier** paso si alguien falta.

---

## 7. Checklist de entrega (lunes 14)

- [ ] Enlace al repo (sin `node_modules` ni `.env`)
- [ ] README completo (local + OCI + endpoints + roles)
- [ ] IP pública de la instancia funcionando
- [ ] Usuario de prueba y admin → **contraseñas solo por Moodle/canal privado**
- [ ] Proyecto #12 y nombres de los 3 integrantes
- [ ] Demo ensayada y cronometrada (< 5 min)
