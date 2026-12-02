# JOS Fit PWA v1.27 — hotfix de integración y UX

## Cambios
- Escáner EAN/UPC: migrado a Open Food Facts API v3 para consulta individual por código de barras.
- Búsqueda por texto: se conserva el endpoint de búsqueda de texto completo de Open Food Facts (CGI), porque la documentación vigente indica que la API v3 no ofrece búsqueda libre; se reduce la frecuencia mínima entre consultas y se muestran mensajes específicos ante HTTP 429/503.
- Errores de producto inexistente y errores temporales de API ahora se distinguen para el escáner.
- Drag & drop: se ajusta el gesto táctil en filas del editor para priorizar la pulsación prolongada y el arrastre en iOS.
- Detalle nutricional: se amplían los nutrientes comerciales cuando Open Food Facts los proporciona (fibra, azúcares, grasas saturadas, sal, sodio, colesterol, calcio, hierro, potasio y vitaminas C/D).
- Se corrigen IDs del panel de detalle nutricional que impedían actualizar correctamente porción, totales y agregar el alimento.
- Se actualiza el cache name del Service Worker a `josfit-pwa-v1-27` para entregar el app shell nuevo.

## Protección de datos
- No se modifica el esquema ni la clave `localStorage.josfit_v01_data`.
- No se modifica `OneSignalSDKWorker.js` ni la configuración de OneSignal.
- Se conservan el catálogo local y los datos existentes.

## Limitaciones conocidas
- Open Food Facts solicita identificar las aplicaciones mediante un `User-Agent` personalizado. Los navegadores no permiten que JavaScript web establezca libremente ese encabezado; para una identificación garantizada sería necesario un proxy/backend propio. La búsqueda CGI sigue sujeta a los límites de Open Food Facts.
- No se ha realizado una prueba real en iPhone desde este entorno. Es necesario validar en el dispositivo la consulta OFF, el escáner, el arrastre y el detalle de alimentos.
