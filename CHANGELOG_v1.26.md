# JOS Fit PWA v1.26 — notas de versión

- Open Food Facts: ya no convierte carbohidratos o grasas ausentes en cero durante la búsqueda.
- Búsqueda y escáner: solo guardan productos con calorías, proteína, carbohidratos y grasa explícitos y válidos.
- Los productos con código reciben un ID estable `off:<código>`.
- Se conserva en caché la procedencia, licencia declarada y etiqueta de calidad del producto.
- Service Worker: caché `josfit-pwa-v1-26` para invalidar el app shell anterior.
- Se conservan los 510 alimentos genéricos y sus IDs; no se fusionan automáticamente nombres repetidos.
- No se modifican `localStorage.josfit_v01_data`, el historial de comidas ni OneSignal.

## Validación
- 510 registros y 510 IDs únicos.
- Sintaxis JavaScript inline validada con `node --check`.
- 47 grupos de nombres normalizados repetidos (156 registros) identificados para revisión manual.

## Pendiente
- Pruebas funcionales en navegador, iPhone y PWA instalada.
- Verificar actualización desde v1.25.1 y conservación de datos reales.
- Revisar licencias antes de importar o redistribuir catálogos externos.
