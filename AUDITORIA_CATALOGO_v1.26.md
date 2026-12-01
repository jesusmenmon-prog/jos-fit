# Auditoría inicial del catálogo JOS Fit

## Resumen

- Registros: 510
- IDs únicos: 510
- Registros con nutrientes principales ausentes: 0
- Registros sin fibra: 461
- Registros sin sodio: 334
- Grupos con nombre normalizado repetido: 47
- Registros involucrados en esos grupos: 156

## Interpretación

Los grupos repetidos son candidatos a revisión, no duplicados confirmados. La normalización compara nombres sin distinguir mayúsculas, acentos ni puntuación; no considera por sí sola el estado, preparación, categoría ni valores nutricionales. Por ello no se fusionó ni eliminó ningún registro.

Los valores nulos de fibra y sodio se mantienen como desconocidos. No deben convertirse en cero.

## Grupos repetidos

| Nombre normalizado | IDs | Estados |
|---|---|---|
| arroz con leche | siagro:2076, siagro:2077 | preparado, según preparación |
| arroz grano pulido | siagro:2083, siagro:2086 | seco o deshidratado, según preparación |
| trigo pan de caja blanco | siagro:2474, siagro:2475 | preparado o procesado, según preparación |
| naranja concentrado | siagro:1019, siagro:1014, siagro:1015, siagro:1016, siagro:1017, siagro:1018 | preparado o procesado, según preparación |
| chicharo | siagro:3559, siagro:3560 | crudo |
| porcinos jam n york | siagro:687, siagro:688, siagro:689, siagro:690 | crudo, según preparación |
| porcinos jam n cocido | siagro:660, siagro:661, siagro:662 | cocido, preparado o procesado |
| porcinos jam n horneado | siagro:677, siagro:678, siagro:679, siagro:680 | cocido, crudo |
| porcinos jam n virginia | siagro:685, siagro:686 | crudo, según preparación |
| porcinos jam n de pierna | siagro:672, siagro:671 | crudo, según preparación |
| porcinos jam n del diablo | siagro:674, siagro:675 | crudo, según preparación |
| porcinos jam n americano | siagro:656, siagro:657, siagro:658, siagro:659 | crudo, según preparación |
| pescado harina | siagro:2023, siagro:2024, siagro:2025 | seco o deshidratado, según preparación |
| almendra | siagro:1751, siagro:1752 | crudo, según preparación |
| alga spirulina maxima | siagro:11, siagro:10 | crudo, según preparación |
| queso fresco | siagro:1568, siagro:1569, siagro:1570, siagro:1571, siagro:1572 | según preparación |
| queso a ejo | siagro:1578, siagro:1579, siagro:1580 | según preparación |
| queso asadero | siagro:1581, siagro:1582 | según preparación |
| queso chihuahua | siagro:1590, siagro:1591, siagro:1592 | según preparación |
| queso cotija | siagro:1594, siagro:1595 | según preparación |
| queso manchego | siagro:1603, siagro:1604, siagro:1605, siagro:1606 | según preparación |
| queso oaxaca | siagro:1608, siagro:1609, siagro:1611, siagro:1612, siagro:1613, siagro:1614, siagro:1615, siagro:1616, siagro:1617, siagro:1618, siagro:1619, siagro:1620, siagro:1621, siagro:1622, siagro:1623 | según preparación |
| queso panela | siagro:1624, siagro:1626 | según preparación |
| queso tipo oaxaca | siagro:1647, siagro:1648 | según preparación |
| yogurt con durazno | siagro:1665, siagro:1666, siagro:1667, siagro:1668 | según preparación |
| yogurt con fresa | siagro:1673, siagro:1674, siagro:1675, siagro:1676, siagro:1677 | según preparación |
| helado de chocolate | siagro:1333, siagro:1334, siagro:1335 | según preparación |
| helado de fresa | siagro:1337, siagro:1338, siagro:1339 | según preparación |
| aves pollo sazonador para preparar caldo | siagro:540, siagro:541, siagro:542, siagro:543, siagro:545 | según preparación |
| trigo tortilla de harina | siagro:2612, siagro:2613, siagro:2614 | según preparación |
| arroz cereal para desayuno | siagro:2066, siagro:2067, siagro:2068, siagro:2069, siagro:2070, siagro:2071 | según preparación |
| arroz guisado blanco | siagro:2089, siagro:2090, siagro:2091, siagro:2092, siagro:2093, siagro:2094, siagro:2095, siagro:2096, siagro:2097, siagro:2098 | según preparación |
| cacahuate crudo | siagro:2643, siagro:2644, siagro:2645 | según preparación |
| cacahuate estilo japones | siagro:2650, siagro:2651 | según preparación |
| cacahuate estilo japon s | siagro:2652, siagro:2653 | según preparación |
| cacahuate garapi ado | siagro:2656, siagro:2657 | según preparación |
| cacahuate mazap n | siagro:2661, siagro:2662 | según preparación |
| nance | siagro:1002, siagro:1003 | según preparación |
| naranja | siagro:1005, siagro:1006, siagro:1007, siagro:1008 | según preparación |
| naranja jugo | siagro:1022, siagro:1023 | según preparación |
| alcachofa | siagro:3500, siagro:3501 | según preparación |
| berro | siagro:3517, siagro:3518, siagro:3519, siagro:3520 | según preparación |
| calabacita | siagro:3529, siagro:3532 | según preparación |
| camote | siagro:2974, siagro:2975 | según preparación |
| atun en aceite drenado | siagro:1915, siagro:1916, siagro:1917 | según preparación |
| ajonjoli grano | siagro:1741, siagro:1743 | según preparación |
| antojitos gordita de chicharr n | siagro:3080, siagro:3081, siagro:3082 | según preparación |

## Política de esta entrega

No se alteraron los 510 registros ni sus IDs. La v1.26 solo endurece la validación de productos comerciales procedentes de Open Food Facts y conserva metadatos de procedencia y calidad en caché.