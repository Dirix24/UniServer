# Changelog

## 1.1.0 — estabilización

- Impide desactivar o degradar al último `SUPER_ADMIN` activo si no hay una API key configurada.
- Guarda la auditoría junto con las mutaciones de agentes, usuarios, eventos, puentes y el inicio de sesión correcto.
- La restauración invalida todas las sesiones presentes en la copia.
- El dashboard vuelve al inicio de sesión al detectar credenciales caducadas o revocadas.
- Las rutas API desconocidas devuelven un error JSON y el arranque local escucha en loopback por defecto.
- Actualiza `ws` a 8.23.1 y `cross-spawn` a 7.1.2 para corregir los avisos detectados.
- Usa Node.js 24 LTS en Docker. Añade Compose, verificaciones en GitHub Actions y guía de funcionamiento detrás de HTTPS.

### Base de la fase 1 — 2026-08-25
- Usuarios reales con RBAC (`SUPER_ADMIN, ADMIN, OPERATOR, AUDITOR, VIEWER`) validado en backend.
- Sesiones por token opaco hasheado en reposo, con expiración configurable.
- Agentes: registro, token propio, heartbeat autenticado, paso a `offline` automático.
- Auditoría inmutable de toda acción administrativa.
- WebSocket en tiempo real (`/ws`) retransmitiendo cualquier cambio del inventario.
- Self-monitoring: `/api/health`, `/api/ready`, `/api/version`.
- Corregido bug real de enrutado: middlewares de router sin ruta interceptaban peticiones de otros routers montados bajo el mismo prefijo (`/api/auth/login`, `/api/agents/:id/heartbeat`).
- Corregido bug real del dashboard: fetch frágil basado en normalización de URL del navegador.
- 15/15 tests reales en verde (antes 3/3).

## 1.0.0 — 2026-08-25
- Transformado el esqueleto en un gestor universal de servidores.
- Inventario de nodos y estados operativos.
- Health checks HTTP/HTTPS y escaneo global.
- Eventos, latencia y resumen de operación.
- Módulo de puentes/topología preparado para conexiones entre nodos.
- Dashboard web inicial.
- Seguridad con API key, Helmet y rate limiting.
- Persistencia local atómica y Docker.
