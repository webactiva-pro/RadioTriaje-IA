# NF4 · Pulido y operación local

Base NF3: `d2d9f61091a8272e161fd8865730e4dd656dda29`.

- Selector de las muestras NIH versionadas, sin rutas arbitrarias del equipo.
- Panel técnico: estado de la API, motor y SQLite; estudios y análisis persistidos; contadores y latencias de la sesión del servidor.
- La duración mide apertura de la imagen normalizada e inferencia (incluido Grad-CAM y primera carga si procede), no el tiempo HTTP total. Los contadores se reinician al parar el servidor; no son métricas clínicas ni cubren todos los fallos HTTP.
- Arranque rápido con `arrancar_tria_rapido.cmd` tras instalar con `iniciar_tria_windows.cmd`; no reinstala dependencias.
- Pruebas nuevas para las muestras y las métricas en modo técnico sin IA. La inferencia real debe verificarse aparte.
- No se cambia el modelo, ni se afirma entrenamiento propio, diagnóstico, triaje o validación clínica. El despliegue sigue limitado a localhost para el uso académico; no existe autenticación ni validación clínica.
- Se ha utilizado ChatGPT para proponer y generar código, pruebas y documentación. Las verificaciones y aportaciones individuales deben describirse según lo realizado realmente.
