# JOS Fit PWA v1.25.1 — candidata de estabilización

Construida sobre la candidata v1.24 y la auditoría UX/UI/técnica del 1 de diciembre de 2026. Esta versión corrige la regresión crítica de avisos y atiende los hallazgos pendientes de la segunda auditoría.

## Protección de datos
- Conserva la clave `josfit_v01_data`; no borra ni migra los registros existentes.
- Mantiene el modo ejemplo en memoria, respaldos antes de importar/restablecer y restauración del último estado guardado si falla una escritura.
- No modifica el App ID de OneSignal ni envía datos personales a servicios nuevos.

## Cambios v1.25
- Toast: eliminado el `bottom` heredado que estiraba el aviso hasta ocupar gran parte de la pantalla; posición superior única y `pointer-events:none` incluso al mostrarse.
- Sesión: cinta compacta de una línea en todas las pestañas con cronómetro y descanso; controles de descanso −15 s, +15 s y Omitir dentro del panel expandido.
- OneSignal: `path`, `serviceWorkerPath` y `scope` se calculan desde la ruta real de la app; el worker importa `sw.js?v=1.25`.
- Accesibilidad: tipografía CSS inferior a 12 px elevada a 12 px, objetivos de botones principales de al menos 44 px, foco visible y movimiento reducido.
- Espaciado: eliminado el padding dinámico excesivo por descanso; reserva inferior reducida y adaptada cuando existe sesión.
- Nutrición: filas de KPIs con alturas y alineación uniformes.
- Versión coherente en manifest, caché, pie y documentación.

## Validación realizada en esta entrega
- Revisión estática de reglas toast: una única posición superior efectiva, sin regla `bottom` heredada ni captura de toques.
- Revisión estática de OneSignal: no quedan rutas `/jos-fit` codificadas; worker local actualizado a `v1.25`.
- Verificación de sintaxis JavaScript de `index.html` y `sw.js`.
- Validación estructural de HTML y duplicados de ID.
- Se conserva el catálogo de alimentos, visuales de ejercicios, iconos, manifest y datos locales.

## Pendiente antes de publicar
- Prueba interactiva en Chromium de toast, cambio de pestañas, sesión contraída/expandida, descanso y teclado.
- Prueba en Safari iPhone y PWA instalada: áreas seguras, teclado, cámara, push, vibración y temporizador con pantalla bloqueada.
- Validar OneSignal en la ruta de staging real; no se afirma que el proveedor externo haya sido probado.
- Comparar respaldo y restauración de datos reales en un dispositivo de pruebas.

La IA para registrar alimentos sigue fuera de alcance: requiere backend, consentimiento explícito y aviso de privacidad.

## Hotfix del aviso de actualización
- El mensaje de nueva versión ya no queda permanente: desaparece a los 8 segundos.
- Se limita a una tarjeta compacta que no puede crecer hasta ocupar la pantalla; tocarla recarga la aplicación.
- Esta corrección requiere desplegar los archivos actualizados y recargar la PWA para sustituir el HTML antiguo en caché.
