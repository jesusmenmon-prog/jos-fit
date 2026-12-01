# JOS Fit PWA v1.26 — hotfix de integridad del catálogo

Construida sobre `v1.25.1_hotfix`. Esta entrega se limita al manejo de alimentos comerciales y a la invalidación de caché de la aplicación.

## Cambios v1.26
- Open Food Facts por búsqueda: ahora solo se aceptan productos con calorías, proteína, carbohidratos y grasa explícitamente disponibles y numéricamente válidos por 100 g.
- Se elimina la conversión implícita de carbohidratos o grasa ausentes a `0`; esos productos no se importan como si el valor fuese cero.
- Consulta por código de barras: valida presencia y validez de los cuatro valores principales antes de guardar un producto.
- Los productos de Open Food Facts reciben un identificador estable `off:<código>` cuando el código está disponible.
- Se conserva la procedencia (`Open Food Facts`), licencia declarada (`ODbL-1.0`) y calidad (`etiqueta_reportada`) en la caché local.
- Se incrementa el nombre de caché del Service Worker a `josfit-pwa-v1-26` para que se sustituya el app shell anterior al instalar esta versión.

## Protección de datos y alcance
- Se conserva `localStorage` con la clave `josfit_v01_data`.
- No se cambian los IDs ni el contenido de los 510 alimentos genéricos existentes.
- No se cambia el formato de las comidas históricas.
- No se modifica `OneSignalSDKWorker.js`, el App ID, ni la configuración de OneSignal.
- No se añaden dependencias externas ni se cambia el diseño visual.

## Validaciones realizadas
- Los 510 registros del catálogo original permanecen intactos.
- Los 510 IDs son únicos.
- Los cuatro macronutrientes principales están presentes en todos los registros genéricos actuales.
- El análisis por nombre normalizado identifica 47 grupos repetidos que involucran 156 registros. Se documentan como candidatos a revisión; no se fusionan automáticamente porque pueden representar estados o preparaciones diferentes.
- La sintaxis del JavaScript inline de `index.html` pasa `node --check`.

## Limitaciones y pruebas pendientes
- No se amplía todavía el catálogo más allá de los 510 registros existentes.
- La búsqueda comercial puede devolver menos resultados porque ahora excluye productos con información nutricional incompleta; esto es intencional para evitar registrar falsos ceros.
- Se requiere prueba manual en navegador y PWA instalada, incluyendo búsqueda OFF, escaneo EAN/UPC, uso offline, actualización desde v1.25.1 y conservación de datos reales.
- La licencia y los datos de Open Food Facts deben revisarse antes de redistribuir bases derivadas o realizar importaciones masivas.

## Próxima etapa recomendada
Auditar individualmente los 47 grupos repetidos, sin borrar ni renombrar IDs históricos; después ampliar el catálogo por lotes con procedencia, licencia y control nutricional.
