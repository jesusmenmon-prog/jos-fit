# JOS Fit v1.25 — notas de versión candidata

- Corregida la regresión crítica de toast: eliminado el `bottom` con alta especificidad y el bloqueo de toques al mostrarse.
- Consolidado el posicionamiento superior de avisos.
- Añadida una cinta de sesión de una línea con tiempo de descanso; los controles aparecen al expandirla.
- Derivados `path`, `serviceWorkerPath` y `scope` de la ruta base actual de la PWA.
- Actualizada la importación de `sw.js` en OneSignalSDKWorker.js a `v1.25`.
- Elevadas declaraciones CSS de texto inferiores a 12 px; ampliados objetivos táctiles y controles secundarios.
- Reducido el espacio inferior y eliminado el padding dinámico de 190 px al descansar.
- Homogeneizada la altura de las tarjetas KPI de Nutrición.
- Actualizados manifest, caché y documentación a v1.25.

## Pendiente de verificación externa
- Chromium interactivo y Safari/PWA real en iPhone.
- Push de OneSignal en ruta de staging y permisos de iOS.
- Teclado numérico, cámara, vibración y descanso con pantalla bloqueada.
