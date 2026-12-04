# Plan maestro UX/UI — DemoBodas: evolución cinematográfica premium

**Destino:** Codex en Visual Studio Code  
**Referencia:** https://encantodigitalec.github.io/DemoBodas/  
**Alcance:** evolución incremental de la plantilla existente, no reconstrucción.  
**Estado:** decisiones UX/UI aprobadas; implementación pendiente.

## 1. Objetivo y decisiones aprobadas

Transformar la invitación en una experiencia cinematográfica elegante, con entradas independientes de objetos, movimiento ambiental sutil y SVG con movimiento propio semántico. Conservar la identidad visual, arquitectura, navegación vertical, reproductor flotante y todas las funcionalidades existentes. Priorizar móvil, especialmente Safari en iPhone y Chrome en Android.

- Estilo: cinematográfico premium, perceptible pero fluido.
- Decoración: equilibrada, botánica elegante, con opciones floral y clásica parametrizables.
- Iconografía: SVG personalizado, artístico, coherente y animado internamente; no limitarse a fade-in o dibujo de contorno.
- Sobre: conservar diseño y perfeccionar animaciones.
- Fondos: texturas y ornamentos sutiles, sin reducir contraste.
- Agenda: línea temporal animada con actividades configurables.
- Arquitectura: conservar HTML/CSS/JS y parametrización existente; una copia independiente por cliente.
- No modificar contenido real, colores, tipografías, datos ni lógica funcional sin necesidad justificada.

**Referencia visual:** la invitación compartida presenta fotografía integrada con fondo, ornamentos florales, encaje y marco dorado. El GIF solo aportó un fotograma accesible durante la planificación; los movimientos descritos aquí son propuestas aprobadas, no una reproducción comprobada de la referencia. No se ha auditado el código fuente actual: Codex debe hacerlo antes de implementar.

## 2. Instrucciones de ejecución para Codex

1. Inspeccionar el repositorio local, estructura, configuración, CSS, JS, recursos y secciones reales. Revisar `git status` y preservar cambios ajenos. Identificar selectores, eventos y dependencias actuales; no asumir nombres de archivos.
2. Documentar mapa de secciones existentes, animaciones vigentes, puntos de integración y riesgos. Si una sección propuesta no existe, no inventar contenido comercial: adaptar la mejora a su equivalente o dejarla opcional.
3. Establecer una línea base visual y funcional en móvil y escritorio. Registrar capturas y mediciones de rendimiento si el entorno lo permite.
4. Implementar por fases, con cambios pequeños, comprobables y reversibles. Reutilizar componentes existentes; no duplicar motores de animación ni introducir frameworks innecesarios.
5. Ejecutar las pruebas disponibles tras cada fase. No desplegar, hacer push ni cambiar datos de producción sin autorización. No sobrescribir personalizaciones del usuario.
6. Entregar resumen de archivos modificados, decisiones, pruebas, limitaciones y cómo configurar/desactivar cada efecto. No declarar pruebas de dispositivos reales si no se efectuaron.

## 3. Sistema de movimiento

| Efecto | Uso | Duración orientativa |
|---|---|---|
| Fade Up | Títulos y textos | 600–900 ms |
| Soft Zoom | Fotografías y elementos protagonistas | 900–1200 ms |
| Slide Reveal | Ornamentos y tarjetas alternadas | 700–1100 ms |
| Line Draw | Marcos, líneas e iconos | 800–1200 ms |
| Organic Motion | Hojas, flores y detalles | 5–8 s, amplitud pequeña |
| Stagger | Secuencias de objetos | 100–220 ms entre elementos |
| Mask Reveal | Fotografías seleccionadas | 800–1200 ms |

Usar CSS `transform` y `opacity` preferentemente; curva suave tipo `cubic-bezier(0.22,1,0.36,1)`. Evitar animar propiedades que disparen relayout continuo. Aplicar `stroke-dasharray` y `stroke-dashoffset` a trazos SVG adecuados (usar `pathLength` o longitud real). No aplicar dibujo indiscriminadamente a elementos rellenos. No usar rebotes agresivos, flashes intensos, giros excesivos ni scroll forzado.

### Activación y ciclo de vida

- Utilizar un sistema centralizado basado en `IntersectionObserver` para entradas únicas y visibilidad de iconos. Umbral inicial orientativo 15–25%, ajustable para secciones altas. No repetir entradas al regresar con scroll.
- Separar estado de entrada, estado de visibilidad y movimiento interno. Las animaciones internas pueden repetirse mientras el icono esté visible; suspenderlas fuera del viewport y con pestaña oculta (`visibilitychange`).
- Las entradas de portada se disparan tras concluir la apertura del sobre, no durante la carga oculta detrás de él. No duplicar listeners ni reiniciar música.
- El contenido debe ser visible por defecto sin JS; ocultar para animar solo cuando el controlador esté listo. Si falla un recurso, mantener texto y botones accesibles.
- Respetar `prefers-reduced-motion` y ofrecer control accesible de pausa/reanudación del movimiento continuo; mostrar estado final estático al reducir movimiento. No confundir este control con el de música.
- No bloquear interacción ni navegación durante las secuencias. Evitar desplazamiento horizontal; recortar únicamente capas decorativas, no texto ni foco de controles.

## 4. Iconografía SVG animada — requisito prioritario

El movimiento debe ocurrir dentro de la ilustración: las campanas se balancean, las copas brindan, los anillos se acercan, etc. Un icono que solo aparece mediante fade/zoom o que mueve todo su contenedor no satisface este requisito cuando existe un movimiento semántico interno aplicable.

### Catálogo de movimientos

| SVG | Partes animadas y comportamiento |
|---|---|
| Anillos | Dos grupos se aproximan y entrelazan visualmente; destello delicado en la unión. |
| Iglesia | Edificio fijo; campana y badajo oscilan suavemente desde su pivote. |
| Copas / recepción | Dos copas se inclinan hacia el centro, brindan y vuelven a reposo. |
| Vestido | Cuerpo fijo; falda oscila levemente, con unión visual continua. |
| Traje | Chaqueta fija; corbata oscila desde el nudo. |
| Regalo | Caja fija; tapa y lazo se elevan ligeramente y regresan. |
| Ubicación | Marcador asciende y desciende; sombra cambia sutilmente. |
| Calendario | Página superior simula un cambio; fecha real permanece legible y no cambia por la animación. |
| Reloj | Manecilla gira alrededor del centro correcto; no simula un horario real. |
| Cámara | Obturador o lente se mueve; destello único tenue por ciclo. |
| Cena | Cubiertos se aproximan al plato y regresan. |
| Música / baile | Notas flotan suavemente; respetar estado del reproductor cuando corresponda. |
| Confirmación | Solapa del sobre se abre y aparece un check ornamental; no comunicar confirmación real hasta que ocurra. |
| Pastel | Llamas de velas oscilan suavemente, si la agenda incluye pastel. |
| Banco | Fachada estática con detalle de trazo opcional; no animar datos ni cifras. |
| Fiesta | Confeti vectorial escaso y discreto, si existe esa actividad. |

### Diseño y requisitos técnicos

- Diseñar SVG originales o usar recursos con licencia comercial compatible y registrar procedencia. No copiar la invitación de referencia. Evitar emojis como iconografía principal.
- Usar `viewBox` consistente (por ejemplo 0 0 100 100), trazos finos coherentes, extremos redondeados, proporciones equilibradas y color mediante variables CSS o `currentColor`. Los tamaños finales deben adaptarse a la sección y al móvil; punto de partida 64–100 px en ilustraciones protagonistas, 18–24 px en iconos funcionales.
- Separar partes móviles mediante grupos `<g>` con clases semánticas. Definir pivotes explícitos (`transform-box` y `transform-origin`) y comprobar Safari. Evitar IDs de gradientes, máscaras y clips duplicados entre instancias.
- Preferir SVG inline para controlar sus partes mediante CSS. No convertirlos en GIF ni vídeo; no depender de recursos remotos en tiempo de ejecución.
- Entrada inicial por dibujo/revelado; después ciclos internos de 3–5 s con reposo de 1–2 s dentro del ciclo total o incorporado a su duración documentada. Desfasar ciclos vecinos para evitar sincronía artificial.
- Iconos decorativos con `aria-hidden="true"`; si un icono comunica información, proporcionar texto equivalente. No sustituir etiquetas funcionales por imágenes.
- Los iconos funcionales (mapa, copiar, WhatsApp, reproductor) tendrán animación de interacción breve, no bucles llamativos. Distinguir el marcador ornamental de un botón real.
- Limitar número de bucles simultáneos a los visibles; no ejecutar JS por fotograma para movimientos que CSS resuelve.

**Criterio de aceptación:** al observar una sección durante varios segundos se percibe movimiento específico de cada SVG, con acabado artístico coherente, reposos naturales y sin distraer de los textos. Comprobar al menos anillos, copas, campana, regalo, vestido y confirmación.

## 5. Plan por sección

### 5.1 Sobre — intensidad 5/5

Conservar composición, tipografía y sello actuales. Entrada suave del sobre; pulso breve del sello antes de interactuar; al tocar, representar apertura de solapa, salida de tarjeta y transición hacia portada. Si la estructura existente no admite una salida física sin rediseño, usar una transición equivalente y documentarla. No insertar preloader artificial ni retrasos por estética. Mantener el inicio de música ligado al gesto del usuario para compatibilidad móvil, sin cambiar la lógica de reproducción ni forzar audio. Evitar emoji de corazón dependiente del sistema; preservar o usar SVG coherente si corresponde.

### 5.2 Portada — intensidad 5/5

Fotografía con zoom suave (aprox. 1.03–1.06), ornamentos laterales independientes, marco dorado/botánico opcional alrededor de los nombres, entradas independientes de nombres y fecha, indicador discreto de scroll si ya existe o resulta útil. No cubrir rostros ni texto. No sustituir las fotografías actuales.

Cronología orientativa desde el fin de apertura (inicio / duración en ms): fotografía 0/1100; decoraciones 200/1000; encabezado 450/650; nombres 650/900 (desfase interno); fecha 1100/700; indicador 1500/600. Total aproximado 2.1 s. Adaptar a la composición real y mantener interactividad inmediata.

### 5.3 Historia o mensaje de los novios — intensidad 3/5

Título ascendente, separador dibujado desde el centro, fotografía con máscara suave, párrafos escalonados por bloque. No animar palabra por palabra. Si no existe historia, aplicar al mensaje equivalente.

### 5.4 Fecha y cuenta regresiva — intensidad 3/5

Calendario/ reloj ornamental animado. Tarjetas del contador aparecen en secuencia; transición vertical breve al cambiar dígitos, sin saltos de ancho (`font-variant-numeric: tabular-nums`). Conservar cálculo, zona horaria, fecha objetivo y comportamiento al finalizar. Evitar anuncios accesibles cada segundo.

### 5.5 Ceremonia y recepción — intensidad 3/5

Iglesia y copas con movimiento interno; entradas escalonadas de título, hora, lugar y botón. Conservar enlaces de Google Maps y datos actuales. Los botones deben mantener contraste, foco y respuesta al toque.

### 5.6 Agenda — intensidad 4/5

Línea temporal progresiva conforme aparecen las actividades, iconos SVG semánticos, entradas alternadas izquierda/derecha. En pantallas estrechas usar disposición de una columna si mejora lectura, sin alterar orden. La línea no debe quedar desalineada al variar textos o número de eventos. Usar horarios y actividades de configuración, no los ejemplos del prototipo. Actividades opcionales: ceremonia, fotos, recepción, cena, baile, celebración, pastel. No agregar actividades falsas.

### 5.7 Fotografías intermedias — intensidad 4/5

Revelado mediante máscara o zoom suave; parallax muy limitado y opcional solo si no afecta fluidez. Respetar esquinas redondeadas y encuadre actuales. Evitar fondos fijos problemáticos en Safari. Reservar espacio con dimensiones/aspect-ratio, cargar recursos fuera de portada de forma diferida y mantener fallback estático.

### 5.8 Código de vestimenta — intensidad 4/5

Ilustraciones SVG de vestido y traje, entradas opuestas y movimiento interno de falda/corbata. Mantener indicaciones reales, colores permitidos y restricciones. No depender únicamente del color para comunicar información.

### 5.9 Regalos y datos bancarios — intensidad 2/5

Regalo artístico con tapa animada; texto con fade-up. Preservar estructura y espaciado bancario ya mejorados. Si hay panel desplegable, animar expansión sin perjudicar lectura. Si existe acción de copiar, mostrar confirmación solo tras copia exitosa y fallback ante error. No alterar cuentas ni datos.

### 5.10 Confirmación de asistencia — intensidad 3/5

Sobre ornamental que abre y muestra un check como ilustración; CTA claramente identificable con pulso único al entrar, sin bucle. Mantener mecanismo de confirmación y enlaces/mensajes actuales. La ilustración no debe indicar que la asistencia ya fue enviada.

### 5.11 Reproductor musical flotante — conservar

Mantener posición, controles, persistencia y etiqueta «Nuestra canción» según diseño vigente. Microinteracción breve al pulsar; indicador de reproducción vinculado al estado real. Verificar zonas seguras del iPhone y que no cubra botones ni textos.

### 5.12 Despedida — intensidad 5/5

Fotografía final con revelado cinematográfico, nombres, separador ornamental y agradecimiento escalonados. Decoraciones sutiles con movimiento ambiental; no impedir acceso al final ni a enlaces existentes.

## 6. Decoración, recursos y parametrización

- Portada y despedida: mayor presencia ornamental; interiores: separadores pequeños y texturas suaves. Evitar repetir marcos grandes en cada sección.
- Crear colección de ramas botánicas, flores, separadores, marcos circular/ovalado, encajes opcionales, monogramas y texturas. Usar SVG para líneas y WebP optimizado para arte rasterizado transparente si se necesita. Priorizar recursos locales con derechos de uso comercial; registrar fuente/licencia. Si no se encuentran recursos adecuados, usar arte original sencillo y documentarlo.
- Mantener paleta y fuentes actuales; derivar colores decorativos del sistema de tema. No fijar dorado, verde u otros colores para todos los clientes. Verificar contraste de textos sobre fondos.
- Añadir opciones a la configuración existente de forma retrocompatible, sin crear un segundo archivo de configuración si ya existe uno. Ejemplo conceptual (adaptar nombres al proyecto):

```js
motion: {
  enabled: true,
  intensity: 'cinematic', // subtle | cinematic | off
  speed: 1,
  ambient: true,
  iconLoops: true,
  photoEffect: 'reveal', // reveal | zoom | parallax | none
  sectionOverrides: {}
},
decoration: {
  style: 'botanical', // botanical | floral | classic | minimal
  iconColor: null, // hereda tema actual
  nameFrame: 'oval', // circle | oval | none; ajustar al diseño existente
  textures: true,
  sections: {},
  assets: {}
}
```

Los nombres y valores del ejemplo son propuestas técnicas, no API existente. El marco ovalado es solo un valor ilustrativo; seleccionar según composición real, sin imponerlo. Validar valores, usar defaults seguros y permitir desactivar efectos por sección. La preferencia de movimiento reducido y la pausa del visitante prevalecen sobre la configuración comercial. No exigir modificar JS para personalizar un cliente.

## 7. Fases de implementación

| Fase | Entregable | Prioridad |
|---|---|---|
| 0 | Auditoría, inventario y línea base | Alta |
| 1 | Motor de animación, configuración, accesibilidad y ciclo de vida | Alta |
| 2 | Portada y transiciones principales | Alta |
| 3 | Recursos decorativos y texturas parametrizables | Alta |
| 4 | Biblioteca SVG con movimientos internos y prueba visual | Alta |
| 5 | Integración por sección y agenda animada | Alta |
| 6 | Contador, botones, regalos, banco, RSVP y reproductor | Media |
| 7 | Perfeccionamiento del sobre y despedida | Alta |
| 8 | QA, optimización y documentación final | Alta |

En cada fase: identificar archivos reales, implementar cambios mínimos, probar, documentar resultados y revisar regresiones. La prioridad técnica no sustituye los requisitos aprobados. Si hay conflicto con funcionalidad actual, conservarla y documentar la adaptación.

## 8. Pruebas y criterios de aceptación

- [ ] Sin cambios involuntarios en textos, fotos, fechas, cuentas, ubicaciones, configuración o funcionalidades.
- [ ] Sobre y portada presentan entradas independientes, notorias y fluidas; no hay pantalla vacía prolongada.
- [ ] SVG artísticos con movimiento interno verificable y estados de reposo; no solo entrada del contenedor.
- [ ] Agenda conserva orden y actividades reales; funciona con distinto número y longitud de entradas.
- [ ] Entradas únicas, bucles suspendidos fuera de pantalla y pestaña oculta; pausa accesible y reduced motion funcionales.
- [ ] No hay scroll horizontal, recortes de texto, cambios de layout notorios, solapamientos ni parpadeos al cargar.
- [ ] Validar anchos 320, 375, 390, 414, 768 y 1280 px, orientación y zoom de texto; comprobar Safari iPhone, Chrome Android y escritorio cuando estén disponibles.
- [ ] Verificar apertura por toque/teclado, audio inicial y controles persistentes, mapa, RSVP, contador, copia bancaria y navegación.
- [ ] Probar carga lenta, JS deshabilitado o fallido, recursos ausentes, pestaña oculta y retorno, scroll rápido y reentrada en viewport.
- [ ] Sin errores nuevos de consola; no añadir dependencias pesadas; medir rendimiento frente a línea base cuando sea posible (LCP, CLS, fluidez). Priorizar CLS <= 0.1 como objetivo, sin afirmar cumplimiento sin medición.
- [ ] Personalizar colores, ornamentación, velocidad, activar/desactivar efectos y comprobar que configuraciones previas siguen funcionando.
- [ ] Documentar licencias de recursos, archivos tocados, limitaciones y pruebas pendientes en dispositivos físicos.

## 9. Entrega esperada

Código integrado y limpio en el proyecto local, biblioteca SVG reutilizable, sistema de movimiento configurable, documentación breve de configuración y reporte de cambios/pruebas. No publicar automáticamente. El usuario debe poder replicar la plantilla para cada cliente sin tener que reprogramar animaciones.

**Instrucción inicial para Codex:** Lee este documento completo, audita primero el repositorio actual y ejecuta las fases en orden respetando las decisiones aprobadas. Prioriza especialmente los SVG con movimiento propio semántico. Conserva todas las funcionalidades y la identidad actual; no hagas un rediseño completo. Si la implementación real difiere de las suposiciones del plan, adapta los cambios de forma conservadora y registra la diferencia. No hagas push ni despliegues sin autorización.
