# JOS Fit PWA v1.23.4 · navegación v2 sobre corrección estructural

**El ZIP recibido (`JOS_Fit_PWA_v1_23_fix_navegacion_v2.zip`) NO se subió tal cual: estaba basado en la v1.23.1 y traía de vuelta el bug estructural de la v1.23.3.** Verificado con diff y jsdom (26 Nov, ~18:15): el ZIP tenía el `</div>` de más al final de Hoy y las etiquetas `</div>`/`</details>` invertidas en Nutrición, su caché era `josfit-pwa-v1-23` y su pie decía v1.23. En jsdom, solo Hoy quedaba dentro de `<main>`; las otras 4 pestañas volvían a quedar fuera del contenedor (el hueco negro de ~1,000 px al cambiar de pestaña).

Fusión (directa, sobre la v1.23.3 en vivo, commit e419618):
- Se tomaron del ZIP solo sus cambios de navegación: nuevo `go()` con `resetPageViewport()` (resetea scroll de ventana, documento y `.main`, antes y después de `renderAll()`, con doble `requestAnimationFrame`), `scrollRestoration='manual'`, atributo `hidden` + `aria-hidden` por pestaña y regla CSS `.page[hidden]{display:none!important}`.
- NO se tomó su `html{scroll-behavior:smooth}`: se conserva `scroll-behavior:auto` de la v1.23.2 (el scroll suave era lo que dejaba el reset a medias en Safari).
- Se conserva íntegra la corrección estructural de la v1.23.3 (`</details>` final en Hoy, orden `</details></div>` en Nutrición; jsdom confirma las 5 secciones dentro de `<main>`).
- `scrollTopNow()` y el `go()` anterior quedan sustituidos por `resetPageViewport()` + nuevo `go()` (sin referencias restantes a `scrollTopNow`).
- Nuevos marcadores: pie v1.23.4, manifiesto "JOS Fit v1.23.4", caché `josfit-pwa-v1-23-4`. `tutorialVersion` sigue en 1.23.

Revisión estática (26 Nov): JS inline `node --check` PASS; `sw.js` PASS; `OneSignalSDKWorker.js` PASS; un solo registro de service worker (`/jos-fit/OneSignalSDKWorker.js`); el único `controllerchange` solo re-renderiza el diagnóstico push, no recarga la página. **La auditoría estática es provisional: el veredicto de despliegue queda pendiente de la prueba en vivo en la URL publicada.**

## Pruebas para el teléfono (v1.23.4)

1. Abrir la app y confirmar que diga v1.23.4 (pie de Perfil).
2. En Hoy, bajar hasta abajo y tocar Perfil, Progreso, Nutrición y Entrenar: cada pestaña debe aparecer desde arriba al instante, sin hueco negro y sin tener que subir ni bajar.
3. Repetir la prueba 2 del teléfono de v1.23 (selector "Porción doméstica" con porciones reales).

# JOS Fit PWA v1.23.3 · corrección estructural de pestañas

**Causa raíz del hueco negro al cambiar de pestaña** (no era el scroll,
no era la caché, no era el `go()`): el HTML tenía un `</div>` de más al
final de Hoy, dentro del último `<details>` ("Tu nivel de fuerza"). El
navegador, al encontrarlo, cerró de golpe el `<details>`, la sección
Hoy, el `<main>` y el contenedor `.app`. Resultado: las otras 4 pestañas
(Entrenar, Nutrición, Progreso, Perfil) y la nota al pie quedaban FUERA
del contenedor, como hijas directas de `<body>`, debajo de un `.app`
con `min-height:100vh`. Al cambiar de pestaña, el contenido aparecía
~1,000 px (una pantalla) más abajo, con el hueco negro arriba. Hoy no
se veía afectado porque es la única pestaña que sí estaba dentro de
`<main>`. La v1.23.2 solo arregló el scroll (que sí volvía a 0), pero el
contenido seguía 1,000 px abajo.

Reparación (directa, sin ZIP):
- Borrado el `</div>` de más en Hoy (antes de `</details>` de
  "Tu nivel de fuerza"). Ahora `<div>` y `<details>` cuadran en las 5
  pestañas (Hoy 81/81 y 5/5; Nutrición 58/58 y 3/3; resto igual).
- En Nutrición, `</div>` y `</details>` estaban invertidos al final del
  formulario de alimentos: se pusieron en el orden correcto
  (`</details>` antes de cerrar su `<div>` padre).
- Verificado con jsdom (mismo parser que Chrome): las 5 secciones son
  hijas de `<main>` y la nota vuelve a estar dentro de Hoy.
- Se conserva el arreglo de scroll de la v1.23.2 (scroll-behavior:auto,
  `scrollTopNow()` instantáneo, `display` en línea por pestaña).
- Caché nueva `josfit-pwa-v1-23-3`. `tutorialVersion` sigue en 1.23.

## Pruebas para el teléfono (v1.23.3)

1. Abrir la app y confirmar que diga v1.23.3 (pie de Perfil).
2. En Hoy, bajar hasta abajo y tocar Perfil, Progreso, Nutrición y
   Entrenar: cada pestaña debe aparecer desde arriba al instante, sin
   hueco negro y sin tener que subir ni bajar.
3. Repetir la prueba 2 del teléfono de v1.23 (selector "Porción
   doméstica" con porciones reales).

# JOS Fit PWA v1.23.2 · scroll a inicio al cambiar de pestaña

Reproducido en vivo (navegador, 26 Nov 07:04–07:09, v1.23.1): al bajar en
Hoy y tocar Perfil, `scrollY` se quedaba en 773 px (no se reiniciaba a 0)
y el contenido de la pestaña destino aparecía empujado ~1,700 px hacia
abajo, con un hueco negro arriba. El usuario tenía que subir a mano.

Causa: `html{scroll-behavior:smooth}` convertía el `scrollTo(0,0)` de
`go()` en una animación que el re-render (`renderAll()`) y el anclaje de
scroll del navegador interrumpían; el reset no llegaba a 0 y la posición
anterior se conservaba. Además, la visibilidad de las pestañas inactivas
dependía solo de la clase, sin un `display` en línea que garantizara que
no ocuparan espacio.

Corrección (directa, sin ZIP de por medio):
- `html{scroll-behavior:auto}` — se acabó el scroll suave global. Los
  `scrollIntoView({behavior:'smooth'})` puntuales (glosario, check-in,
  tipo de alimento) siguen animando porque lo piden explícito.
- Nuevo `scrollTopNow()`: `scrollTo({top:0,left:0,behavior:'instant'})`
  + `scrollTop=0` en `documentElement` y `body`.
- `go()` ahora fija `display:block/none` en línea por pestaña (además
  de la clase), y resetea el scroll después de `renderAll()`, en doble
  `requestAnimationFrame` y con un `setTimeout` de 150 ms que reintenta
  si `scrollY` sigue sin ser 0.
- Caché nueva `josfit-pwa-v1-23-2`. `tutorialVersion` sigue en 1.23.

## Pruebas para el teléfono (v1.23.2)

1. Abrir la app y confirmar que diga v1.23.2 (pie de Perfil).
2. En Hoy, bajar hasta abajo y tocar Perfil, Progreso y Nutrición: cada
   pestaña debe aparecer desde arriba al instante, sin hueco negro y
   sin tener que subir.
3. Repetir la prueba 2 del teléfono de v1.23 (selector "Porción
   doméstica" con porciones reales).

# JOS Fit PWA v1.23.1 · corrección de navegación

Sobre v1.23 (commit 40dff28, tag v1.23), solo cambia la navegación entre
pestañas: se eliminó la animación `fade` de `.page` (origen probable del
área negra al cambiar de pestaña en Safari iOS) y `go()` ahora fija la
visibilidad de cada pestaña de forma explícita (activa visible, resto
ocultas), reinicia animación/transformación/opacidad y protege el
`renderAll()` con `try/catch` para que un error de render no deje la
pestaña en negro. Todos los ítems 31–44 de v1.23 quedan intactos.

Se publica como v1.23.1 (y no como otra v1.23) porque cada contenido
distinto necesita su propio número y su propio caché del service worker
(`josfit-pwa-v1-23-1`): con el mismo número, el teléfono no actualiza
los archivos en caché. `tutorialVersion` se queda en 1.23 a propósito:
el tutorial no cambió y no debe volver a aparecer.

## Pruebas para el teléfono (v1.23.1)

1. Abrir la app y confirmar que diga v1.23.1 (pie de Perfil).
2. Cambiar entre Hoy, Entrenar, Nutrición, Progreso y Perfil varias
   veces: el contenido aparece al instante en cada cambio, sin área
   negra y sin desplazar.
3. Repetir la prueba 2 del teléfono de v1.23 (selector "Porción
   doméstica" con porciones reales).

# JOS Fit PWA v1.23 · correcciones de revisión (ítems 31–44)

## v1.23 — paquete de correcciones

Verificado en revisión estática el 26 nov 2026: `node --check` PASS en el
script de `index.html` y en `sw.js`. OneSignal no se tocó (App ID y
`path: '/jos-fit'` intactos).

31. Porciones domésticas: la ficha de alimento muestra el selector
    "Porción doméstica" con las porciones reales del alimento y "100 g"
    al final; el valor por defecto es la primera porción doméstica
    (huevo 50 g, tortilla 30 g). La definición efectiva es la última
    `renderFoodDetail` del archivo; la definición sombreada heredada de
    v1.22 sigue presente como código muerto (deuda técnica: eliminarla
    en una versión futura).
32. "Borrar datos" pide confirmación y borra los registros locales,
    volviendo al onboarding; quedó en su propia sección "Eliminar
    datos", separada de Exportar/Importar.
33. Al cambiar de pestaña se fuerza el repintado: el contenido aparece
    al instante sin desplazar.
34. Editor de descanso con contraste legible (diálogo oscuro, texto claro).
35. Al guardar objetivos manuales, si las calorías están por debajo del
    basal o implican un déficit agresivo frente al mantenimiento,
    aparece una advertencia con basal y mantenimiento y pide confirmar
    (no bloquea).
36. Chips de hora por campo con ventanas con sentido (entrenamiento
    mañana y tarde, incl. 17:00; fin de jornada 16:00–20:00; desayuno
    06:00–10:00; comida 12:00–15:00; cena 18:00–21:00); el campo nativo
    sigue siendo la vía principal. "Inicio de jornada" queda vacío si
    no se escribe (sin valores inventados). Los horarios de comida usan
    una sola fuente de verdad.
37. "?" del glosario abre el glosario y expande y desplaza hasta el
    término; NEAT añadido al glosario.
38. Una sola fuente de verdad para el sueño habitual: el Coach usa el
    valor declarado.
39. Áreas seguras: el contenido ya no queda tapado por las barras
    flotantes, la navegación inferior ni los toasts (margen inferior
    dinámico).
40. Diálogo de perfil con scroll interno y acciones fijas; el splash
    muestra indicador de carga.
41. Textos corregidos: espacios ("1 día activo"), singulares ("1 serie",
    "1 ejercicio", "1 sesión", "1 PR"), sin celebraciones
    desproporcionadas el día 1, sin doble punto en "Meta activa".
42. Catálogo con guía: la variante "Genérico" se marca como sugerida al
    buscar huevo y tortilla.
43. Todos los marcadores de versión en v1.23 (pie, manifiesto, caché
    del service worker `josfit-pwa-v1-23`, `tutorialVersion` 1.23,
    comentario de `sw.js`).
44. Nombre unificado: "Ver ejemplo" en todas partes (sin "Modo demo").

## Pruebas para el teléfono (v1.23)

1. Abrir la app y confirmar que diga v1.23 (pie de Perfil).
2. Abrir huevo, tortilla y arroz desde búsqueda, catálogo y frecuentes:
   aparece el selector "Porción doméstica" con las porciones reales y
   "100 g" al final; el valor por defecto es la porción doméstica
   (huevo 50 g, tortilla 30 g).
3. Perfil → "Borrar datos": pide confirmación y tras confirmar vuelve
   al onboarding con los datos borrados.
4. Cambiar entre pestañas: el contenido aparece al instante, sin desplazar.
5. Editor de descanso en sesión: título y valor legibles.
6. Guardar 1200 kcal manual: aparece la advertencia con basal y
   mantenimiento; al confirmar, se guarda.
7. Chips de hora por campo con ventanas con sentido; 17:00/14:00/20:00
   se fijan y persisten; Hoy y Perfil muestran la misma hora de cena.
8. "?" de NEAT y de RIR abren el glosario en el término expandido;
   NEAT está en la lista.
9. Con sueño habitual 7 h, ningún texto menciona 7.5 h.
10. Ningún botón o campo queda tapado por barras, navegación o toasts.
11. Pasos 1, 2 y 4 del perfil con encabezado visible; splash con
    indicador de carga.
12. Textos corregidos ("1 día activo", "1 serie", "1 sesión", "1 PR",
    sin doble punto en "Meta activa").
13. Buscar huevo y tortilla muestra una sugerencia clara.
14. Quedarse 60 s en una pestaña que no sea Hoy: no auto-revierte.
15. Modo ejemplo no toca los datos reales.
16. Perfil → Recordatorios → "Estado del push": diagnóstico visible;
    mandar una notificación de prueba desde el panel de OneSignal y
    confirmar que LLEGA al iPhone (esta es la prueba que decide si el
    push funciona).

# JOS Fit PWA v1.22 · correcciones de revisión

## Base y compatibilidad
- Base entregada por el usuario: `JOS_Fit_PWA_v1_20_fix_dark_theme.zip` (último ZIP disponible en esta conversación; README original lo identificaba como v1.20 con tema oscuro).
- Se conserva `localStorage` con clave `josfit_v01_data`.
- No se desplegó la aplicación.
- OneSignal App ID y Site URL del panel no se modificaron.

## Cambios incluidos en esta candidata
1. OneSignal: inicialización con `path: '/jos-fit'`, worker relativo al path, scope `/jos-fit/`, registro manual absoluto bajo `/jos-fit/` y `sdkVersion=160900`.
2. Reparación de suscripción atascada: si el SDK indica `optedIn` pero no devuelve ID, se intenta una sola secuencia `optOut()`/`optIn()` por carga.
3. Diagnóstico push en lenguaje normal; detalles técnicos quedan plegados e incluye URL del controlador cuando está disponible.
4. Título de pestaña simplificado a `JOS Fit`; marcadores de tutorial/cache/worker y manifest actualizados a v1.22 · correcciones de revisión.
5. Metas estáticas sin números supuestos; Hoy y Nutrición muestran una meta calórica única marcada como estimada. El Coach ya no afirma que las metas no son supuestas.
6. Accesos al glosario desde Hoy y Perfil; texto de dato fisiológico aclarado.
7. La propuesta de rutina del onboarding se explica en Hoy; el selector de coach se retiró del onboarding y el campo antiguo se ignora para compatibilidad.
8. Insignia Local abre explicación de almacenamiento local y exportación; guía de instalación iPhone en Perfil y Recordatorios; recordatorio mensual de respaldo.
9. Recuperación muestra el mismo nombre que el valor (`Muy buena`); actividad por defecto explica que sigue los días programados.
10. Etiqueta de porción simplificada; la selección de alimento preselecciona la primera porción doméstica disponible y las filas identifican valores por 100 g.
11. Fuente nutricional resumida con referencia completa desplegable.
12. Check-in: pasos, recuperación y actividad quedan bajo «Más datos (opcional)»; peso y sueño siguen visibles.
13. Coach sin datos ofrece primeros pasos; racha inicial usa mensaje de bienvenida.
14. Horarios sugeridos identifican que se basan en las horas habituales declaradas.
15. Fichas de ejercicio muestran «En palabras simples» abierto inicialmente.
16. Nueva rutina incorpora búsqueda y filtro básico por grupo muscular y una guía de selección de ejercicios.
17. Se eliminaron las marcas de ejercicio de demostración precargadas en instalaciones/perfiles sin entrenamientos reales; se limpia esa semilla al migrar datos que no tienen entrenamientos.
18. Ajustes de contraste para chips de hora en tema oscuro.
19. Correcciones parciales al texto del resumen para evitar afirmaciones de cierre semanal sin contexto y marcas previas vacías.

## Auditoría estática
- JavaScript inline de `index.html`: `node --check` PASS.
- `sw.js`: `node --check` PASS.
- `OneSignalSDKWorker.js`: `node --check` PASS.
- Caché: `josfit-pwa-v1-23`.
- Worker OneSignal importa `./sw.js?v=1.22`.
- Paquete: 9 archivos.

## Pendiente de validar o completar
- Push real en GitHub Pages y entrega efectiva al iPhone: requiere instalar/abrir la PWA y prueba desde el panel OneSignal. La configuración de URL es un cambio de código, no prueba de entrega.
- Modo ejemplo temporal sin contaminar datos reales.
- Advertencia de peso objetivo por IMC/ritmo semanal.
- Ayudantes `?` junto a cada término específico del glosario (se añadieron accesos generales, no todos los anclajes inline).
- Indicador visible y dinámico de fuente de metas manual/calculada y fecha de actualización.
- Porciones en cada fila con conversión específica por alimento; las filas indican por 100 g y la ficha permite porciones domésticas.
- Corrección exhaustiva de decimales/textos rotos y resumen de sesión; revisar todas las frases dinámicas con datos reales.
- Temporizador: reposicionar barra para no cubrir navegación/contenido y unificar todos los controles a min:seg.
- Ajustar recomendaciones de rutina a todos los casos de nivel/días/minutos, horas de desayuno/cena y eliminación definitiva de avisos OneSignal durante onboarding.
- Verificación visual en Safari iOS, teclado, persistencia de onboarding, migración con datos existentes y tutorial de una sola apertura.

## Pruebas para el teléfono
1. Confirmar v1.22 · correcciones de revisión, abrir la app desde la PWA instalada y probar el diagnóstico push.
2. Confirmar que aparece un UUID de suscripción, no solo «activado»; enviar una notificación real desde OneSignal.
3. Completar onboarding; revisar chips de hora, tarjetas, regreso entre pasos y ausencia de selector de coach.
4. Confirmar que perfiles sin entrenamientos no muestran «Anterior», PR ni nivel calculado por datos de demostración.
5. Registrar comida con porción doméstica y verificar gramos/macros.
6. Probar check-in, respaldo local y restauración en copia de prueba.
7. Crear una rutina usando búsqueda/filtro.
8. Entrenar, terminar sesión y comprobar resumen, temporizador y navegación.

**Estado:** candidata v1.23 · correcciones de revisión con validación estática; no declarar lista para producción hasta completar las pruebas pendientes, en especial push real y prueba en Safari iOS.

## Correcciones de revisión — v1.22 · correcciones de revisión
- Añadido modo ejemplo con datos temporales en memoria; las llamadas a `save()` quedan bloqueadas durante el ejemplo y se restaura el objeto de datos original al salir.
- Añadidas advertencias no bloqueantes de IMC bajo y ritmo de pérdida estimado al guardar perfil y avanzar en onboarding.
- Nota de fuente nutricional abreviada con cita completa en un desplegable.
- Recomendación de rutina toma experiencia, días disponibles y duración del perfil como valores iniciales.
- Eliminada la acción duplicada de añadir deporte en el paso de onboarding.
- OneSignal ya no intenta crear la suscripción al inicializar el SDK; el opt-in queda en el control explícito de Perfil → Recordatorios.
- Resúmenes de macros muestran gramos enteros; horario flexible ya no deja un guion colgando.
- Los términos de glosario detectados muestran ayuda contextual `?`.
- La ficha de alimento prioriza la primera porción doméstica disponible.
- Perfil refresca la nota de origen de metas al renderizar.
- Se añadió margen inferior a la página activa mientras el banner de descanso está visible.
- Nota: la verificación de interacción visual y push real en iOS sigue pendiente.

## Fix final de revisión v1.22
- `fmt()` redondea a enteros para los resúmenes diarios y el texto de calorías restantes.
- `durText(0)` devuelve "menos de 1 min"; el resumen de sesión usa esa función para evitar "0 min".
- Se eliminó el argumento fijo de 100 g en las listas de búsqueda/favoritos/frecuentes; las porciones domésticas aparecen antes de "100 g".
- El editor de rutina muestra descanso en min:seg y convierte la entrada a segundos al guardar.
- Los descansos del dossier se presentan en min:seg y el parser acepta tanto segundos como min:seg.
- Las frases de cierre filtran placeholders vacíos y disponen de texto singular/plural para sesiones.


### Correcciones de revisión 3 (v1.22)
- Nutrición: nota de fuente compacta y cita extendida dentro del desplegable «Fuente».
- Frases: se excluyen antes del sorteo las plantillas con placeholders vacíos o sin valor.
- Ficha de alimento: las porciones domésticas aparecen antes de la opción «100 g».
- Ficha de ejercicio: el descanso especial del Crunch en polea se ajusta desde el texto original a 1:00 antes de formatear min:seg.


## v1.23 — paquete de correcciones

Incluye los ajustes de interfaz y navegación, porciones domésticas, seguridad de objetivos manuales, glosario, metadatos de versión y áreas seguras descritos en la entrega. Pendiente de pruebas funcionales en iPhone y verificación de cada flujo antes de publicar.
