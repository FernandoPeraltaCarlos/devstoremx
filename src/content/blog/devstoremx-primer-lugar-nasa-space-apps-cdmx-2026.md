---
title: Primer lugar en NASA Space Apps CDMX 2026
metaTitle: Devstoremx, primer lugar en NASA Space Apps CDMX 2026 | Devstoremx
metaDescription: "Earth Trends ganó el primer lugar en la sede Ciudad de México del NASA Space Apps 2026. Una plataforma con datos de la NASA que avanzó a la evaluación global."
h1: Devstoremx ganó el primer lugar de la sede Ciudad de México del NASA Space Apps Challenge 2026
intro: >
  El 15 de noviembre de 2026, Earth Trends, la plataforma que construimos con datos abiertos de la NASA, obtuvo el primer lugar de la sede Ciudad de México del NASA Space Apps Challenge 2026.
  Semanas después, el proyecto quedó nominado en la evaluación global. Esta es la historia de lo que construimos, de cómo lo hicimos en dos días y de lo que aprendimos.
author: fernando-peralta
publishedAt: 2026-12-05
updatedAt: 2026-12-05
heroImage: /blog/nasa-space-apps-cdmx-2026.webp
heroImageAlt: Seis integrantes de Devstoremx con playeras azules frente al fondo de NASA Space Apps CDMX, en la Facultad de Ingeniería de la UNAM.
heroImageCredit: "Foto: equipo Devstoremx en la sede CDMX, Facultad de Ingeniería de la UNAM."
category: Noticias
relatedService: apps-web
relatedServices:
  - integraciones
  - automatizaciones
faqs:
  - question: ¿Qué es el NASA Space Apps Challenge?
    answer: Es un reto internacional de innovación que la NASA convoca cada año y que se celebra en sedes locales de distintos países. Los equipos trabajan durante un fin de semana con datos abiertos de la NASA y de otros programas espaciales para proponer soluciones a problemas de la Tierra y de la exploración espacial. Cada sede tiene su propio jurado y reconocimientos.
  - question: ¿Qué datos usa la plataforma Earth Trends?
    answer: Usa productos abiertos de observación de la Tierra, principalmente GPM IMERG para estimar precipitación y MERRA-2 para variables atmosféricas y de temperatura. Con ellos compara periodos y regiones de México para identificar tendencias y posibles condiciones de sequía. No sustituye un estudio hidrológico ni la lectura de un especialista.
  - question: ¿Devstoremx desarrolla plataformas de datos para empresas?
    answer: Sí. Construimos aplicaciones web, integraciones y automatizaciones para negocios que necesitan ordenar información dispersa y convertirla en una herramienta de trabajo. El mismo enfoque del reto —datos, una interfaz clara y un alcance delimitado— se aplica a proyectos de operación, ventas o análisis.
cta:
  title: Una plataforma de datos empieza por una pregunta concreta
  description: Si tu operación depende de datos dispersos, podemos ayudarte a convertirlos en una herramienta que tu equipo use todos los días. Cuéntanos qué necesitas medir.
  label: Hablemos de tu plataforma
---

## Qué pasó en la sede CDMX

El NASA Space Apps Challenge 2026 se celebró en la Ciudad de México el 14 y 15 de noviembre, en el Anexo de la Facultad de Ingeniería de la UNAM. Fue la sexta edición local del reto internacional y la organizó la Asociación Aeroespacial de la Facultad de Ingeniería (AAFI), con el tema «The Next Frontier».

Durante el fin de semana, los equipos trabajaron con datos abiertos de la NASA para responder a distintos desafíos. Al cierre, el jurado local reconoció a tres proyectos y otorgó una mención honorífica. Devstoremx, con Earth Trends, obtuvo el primer lugar de la sede CDMX. El segundo puesto fue para Dinobotics con DINO PAD; el tercero, para Gradient Descent Farmers con YoliA. Kukulcan.Space recibió una mención por Hiveflow.

Ese resultado es el que celebramos: un primer lugar en la sede local Ciudad de México. No es una victoria en la competencia global. La evaluación internacional es una etapa distinta, con proyectos de otras sedes, y merece decirse con claridad.

## El reto: «Be An Earth System Trend Detective!»

Nuestro equipo eligió el desafío «Be An Earth System Trend Detective!», de nivel avanzado. La consigna era usar datos de observación de la Tierra para encontrar tendencias dentro del sistema terrestre y hacerlas comprensibles para alguien que no trabaja con archivos científicos todos los días.

México es un país con una relación difícil con el agua. Las lluvias cambian entre regiones y entre años; una temporada puede empezar tarde, concentrarse en pocos días o dejar zonas con déficit. Esa variabilidad afecta al campo, a las ciudades y a la planeación de infraestructura. La información existe, pero suele estar repartida en productos técnicos que no son fáciles de consultar.

El reto nos permitía conectar esos datos con una pregunta concreta: ¿cómo han cambiado la precipitación y la temperatura en una zona, y qué tanto se parece eso a una condición de sequía? No queríamos construir otro tablero lleno de capas. Queríamos una herramienta que llevara a una lectura útil en pocos pasos.

## Qué construimos: Earth Trends

Earth Trends es una plataforma web para explorar datos de la NASA sobre México. La persona elige una superficie geográfica, define un periodo y compara la información histórica de precipitación y temperatura. La plataforma muestra tendencias y señala condiciones compatibles con posibles sequías.

Los dos productos principales son GPM IMERG, que estima precipitación a partir de una constelación de satélites, y MERRA-2, que reúne variables atmosféricas y de superficie. Ambos son datos abiertos, pero no vienen listos para una decisión de negocio: hay que descargarlos, entender su resolución, alinear periodos y traducirlos a una lectura visual.

Eso fue lo que construimos: una capa de acceso y una interfaz para que una persona sin formación en teledetección pueda hacer una primera exploración. La versión del reto es un prototipo funcional, no un producto terminado. Tampoco es un sistema de alerta ni un dictamen. Es una forma más clara de llegar a los datos y de formular la siguiente pregunta.

En las notas de prensa el proyecto apareció como **EarthScope**. Es el mismo trabajo: Earth Trends es el nombre que usamos en el equipo.

## Cómo lo construimos en dos días

El proyecto vive en un monorepo. El backend está escrito en Python con FastAPI; el frontend, en Next.js. Empaquetamos el backend en Docker y lo desplegamos en un VPS para que el equipo pudiera probar la aplicación desde cualquier dispositivo durante el evento. Esa separación nos permitió mover la interfaz sin tocar el procesamiento de datos.

También incluimos un agente de IA en un sandbox, conectado al backend mediante MCP (Model Context Protocol). El agente no tenía acceso libre a la infraestructura: solo podía usar las herramientas que expusimos. Así pudimos probar una forma de consultar la plataforma en lenguaje natural sin abrir credenciales ni bases de datos al modelo.

Ese enfoque se parece al trabajo que hacemos en Devstoremx cuando construimos una [app web](/apps-web): primero se delimita la tarea, luego se decide qué datos necesita, después se diseña la interfaz y al final se conectan las piezas. Las [integraciones](/integraciones) y las [automatizaciones](/automatizaciones) aparecen cuando el sistema tiene que convivir con herramientas que ya existen en la operación.

En 48 horas no se resuelve un producto completo. Se resuelve una hipótesis: que los datos pueden convertirse en una experiencia comprensible, desplegable y defendible ante un jurado. El resto requiere más tiempo, más pruebas y una conversación con quienes usarían la herramienta.

## El equipo

El equipo del reto estuvo formado por seis personas:

- [Fernando Daniel Peralta Carlos](/equipo/fernando-peralta), capitán y líder técnico.
- [Adad Hazel Vázquez Peña](/equipo/hazel-vazquez), desarrollo full stack.
- [Claudia Miriam Medina Durán](/equipo/miriam-medina), desarrollo full stack.
- Angélica Hernández Jaimes.
- Abril Herrera.
- Thania Elizabeth Arredondo Palacios.

Cada persona aportó una parte distinta del trabajo: investigación del desafío, procesamiento de datos, interfaz, despliegue, narrativa y presentación. El primer lugar fue del equipo completo. En la foto de portada estamos las seis personas frente al fondo de la sede, con las playeras del evento.

## Lo que sigue

Después de la premiación local, los proyectos seleccionados pasaron a la evaluación global del NASA Space Apps Challenge. La lista de nominados se publicó el 3 de diciembre y Earth Trends quedó nominado.

La distinción importa, pero no cambia el alcance de lo que ganamos. El primer lugar es de la sede Ciudad de México. La evaluación global es otra etapa y no la presentamos como una victoria que no tenemos. Si el proyecto avanza, lo contaremos con la misma precisión.

Mientras tanto, la experiencia deja una idea que sí podemos aplicar todos los días: una plataforma de datos no empieza con la tecnología, sino con una pregunta bien definida y con un usuario que necesita tomar una decisión.

## Cobertura en medios

La cobertura de la sede CDMX se puede leer en:

- [Obsidiana Digital: «De las sequías a Marte: tres proyectos ganan en la sede CDMX del NASA Space Apps»](https://www.obsidianadigital.mx/blog/ciencias/de-las-sequias-a-marte-tres-proyectos-ganan-en-la-sede-cdmx-del-nasa-space-apps), por Lamán Carranza.
- [La Crónica de Hoy: «Proyectos mexicanos brillan en reto de la NASA con soluciones para el clima, el campo y la exploración espacial»](https://www.cronica.com.mx/academia/2026/11/23/proyectos-mexicanos-brillan-en-reto-de-la-nasa-con-soluciones-para-el-clima-el-campo-y-la-exploracion-espacial/), por Angélica Villanueva.
- [La publicación de LinkedIn de Fernando Peralta](https://www.linkedin.com/posts/fernandodperaltac_nasaspaceapps-spaceappscdmx-nasa-share-7528636823594680320-ok9Q), con el registro del equipo y del stack.

Los enlaces llevan a los sitios originales. Las fotografías de esas notas pertenecen a sus medios; la portada de esta entrada es una foto del equipo.

## Agradecimientos

Gracias a la AAFI y a la Facultad de Ingeniería de la UNAM por abrir la sede y sostener la organización del evento. Gracias también a Fundación Edifícate, IEEE Women in Engineering UNAM, UNAM Aero Design y Obsidiana por sumarse al encuentro y por acercar la ciencia y la tecnología a más personas.

La NASA impulsa el programa global de Space Apps; la sede Ciudad de México fue organizada localmente por la AAFI. No usamos el logotipo de la NASA ni sugerimos una afiliación que no existe. Nuestro reconocimiento es el primer lugar de la sede local.

En Devstoremx construimos plataformas web para negocios que necesitan entender su operación y actuar con información. Si tu empresa tiene datos dispersos y una pregunta que no puede responder, ese es un buen lugar para empezar.
