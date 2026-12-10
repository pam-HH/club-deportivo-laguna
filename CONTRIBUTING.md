# Cómo trabajamos con Git

## Reglas de oro
1. **Nunca** se hace push directo a `main`. Todo entra por Pull Request.
2. `main` siempre debe funcionar (es lo que se despliega en OCI).
3. **Nunca** se suben `.env` ni `node_modules` (ya están en `.gitignore`).
4. Cada PR lo revisa **otro** integrante antes de hacer merge.

## Flujo de una tarea

```bash
git checkout main
git pull
git checkout -b feat/BE-04-crud-equipos      # tipo/ID-descripcion-corta
# ... trabajar, commits pequeños ...
git add .
git commit -m "feat(BE-04): CRUD de equipos"
git push -u origin feat/BE-04-crud-equipos
```
Luego en GitHub: **New pull request** → base `main` → asignar revisor → enlazar la tarjeta del tablero.

Antes de abrir el PR, trae lo último de `main` para evitar conflictos:
```bash
git pull origin main
```

## Nombres de rama
| Prefijo | Uso | Ejemplo |
|---|---|---|
| `feat/` | Funcionalidad nueva | `feat/FE-06-form-alta` |
| `fix/` | Corrección | `fix/OPS-08-proxy-nginx` |
| `docs/` | Solo documentación | `docs/OPS-11-readme-oci` |
| `chore/` | Configuración, dependencias | `chore/BE-01-setup-express` |

## Mensajes de commit
Formato: `tipo(ID): descripción en presente`
```
feat(FE-03): estados de carga, error y vacío en listado
fix(BE-09): DELETE responde 403 si no es admin
docs(OPS-11): pasos de redeploy
```

## Revisión de PR (quién revisa a quién)
| Autor | Revisa |
|---|---|
| Laura (FE) | Pamela |
| Donovan (BE) | Laura |
| Pamela (OPS) | Donovan |

Al revisar: clona la rama, pruébala en local y comenta si algo no queda claro.
La idea es que **los tres entiendan todo el proyecto** para la demo.

## Si hay conflicto
```bash
git checkout mi-rama
git pull origin main        # aparecen los conflictos
# resolver en VS Code (Accept Current / Incoming / Both)
git add .
git commit
git push
```
Si no estás segura/o, pide ayuda en el grupo antes de forzar nada. **Nunca** uses `git push --force` sobre `main`.
