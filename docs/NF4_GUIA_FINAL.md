# TrIA · Guía final NF4

## Usuario y ejecución

Requisitos: Windows, Git, Python 3.11 o 3.13, Internet para la instalación inicial y obtención de pesos. Se verificó una instalación limpia en Windows con Python 3.13, PyTorch 2.10.0 CPU y TorchXRayVision 1.5.7 el 8/12/2026.

1. Clonar el repositorio y entrar en su carpeta.
2. Ejecutar `iniciar_tria_windows.cmd` para instalar y arrancar.
3. En arranques posteriores, ejecutar `arrancar_tria_rapido.cmd`. Abrir http://127.0.0.1:8000.
4. Elegir una muestra NIH, pulsar Usar muestra y Cargar imagen. Revisar la ficha y pulsar Analizar con IA.
5. Consultar puntuaciones experimentales, Grad-CAM e informe PDF. El historial recupera ejecuciones guardadas. El panel técnico muestra contadores y latencias.
6. Detener con Ctrl+C. Si faltan dependencias, repetir la instalación inicial.

## Arquitectura final

Navegador (HTML/CSS/JavaScript) -> API FastAPI/Uvicorn -> validación de imagen y motor TorchXRayVision DenseNet-121 en CPU -> SQLite mediante SQLAlchemy y archivos PNG locales -> resultados, Grad-CAM y PDF mediante ReportLab.

El selector consulta las muestras versionadas a través de la API. El panel consulta `/api/v1/monitoring`. Los estudios y análisis persisten; los contadores de sesión y sus tiempos se reinician al parar el proceso. Los informes incluyen trazabilidad de entrada, pesos y revisión Git. La ejecución de IA no equivale a entrenamiento propio.

## Evidencias y evolución

Base NF3: `d2d9f61091a8272e161fd8865730e4dd656dda29`. En Windows se registraron 30 pruebas correctas (NF3) y 32 correctas (NF4), ambas con un aviso de obsolescencia de Starlette/AnyIO. Ejecutar `.venv-tria\Scripts\python.exe -m pytest -q tests` para repetirlas.

El 8/12/2026 se observó en NF4, con la muestra `00000218_002.png`, un primer procesamiento de 3063,99 ms y un segundo de 184,98 ms; media mostrada 1624,48 ms, dos inferencias y cero errores de modelo en esa sesión. Se observaron dos estudios y tres análisis persistentes. Son dos mediciones locales, no un benchmark ni una evaluación clínica. La reutilización del modelo ya existía en NF3; NF4 incorpora su instrumentación. El arranque rápido evita reinstalar dependencias, sin afirmar una mejora cuantificada de arranque.

## Despliegue, seguridad y MLOps

Se mantiene el despliegue local en 127.0.0.1:8000: no se necesita servidor público ni GPU dedicada para la demostración. No se recomienda exponerlo a Internet: faltan autenticación, gestión de permisos y validación clínica. El coste adicional de alojamiento externo es cero en la configuración local, sin contabilizar equipo o electricidad. Hay validación de formatos, tamaño y metadatos, logs de Uvicorn y auditoría de eventos en SQLite. El modelo externo se identifica por versión y hash de pesos; no existe pipeline de reentrenamiento, monitorización de deriva ni validación clínica independiente. No utilizar imágenes de pacientes propios. Grad-CAM no confirma lesiones.

## Uso de IA y referencias

ChatGPT se utilizó de forma extensa para generar código, pruebas, propuestas de arquitectura y documentación. Las comprobaciones manuales y ejecuciones de pruebas se realizaron en el equipo de Jaime Blanco Carrasco. No se atribuye programación manual no realizada ni aportaciones de terceros sin verificar. Modelo: TorchXRayVision (Cohen y colaboradores); datos: NIH Clinical Center, Wang et al., CVPR 2017, DOI 10.1109/CVPR.2017.369. Consultar README y documentación de datos para procedencia y límites.

Los documentos históricos NF3 conservan su contexto original. El tag final debe identificar la revisión efectivamente entregada y presentada.
