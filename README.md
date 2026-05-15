#  Plataforma de Blog con MongoDB
Hola, Mi nombre es Alexis Sinue González Medina

# Descripción 
Diseño e implementación de un modelo de datos documental en MongoDB para una
plataforma de blog. El proyecto cubre la creación de las colecciones, la decisión
informada entre embedding y referencing para los comentarios y las etiquetas, la
definición de índices apropiados (single-field, compound y text) y la generación de
reportes analíticos mediante el Aggregation Framework. El objetivo es demostrar el
dominio del modelado de datos NoSQL documental, las operaciones CRUD sobre
MongoDB y el uso de pipelines de agregación para responder preguntas de negocio.

## Requisitos Técnicos
* MongoDB 7.x Atlas
* Cliente: MongoDB Compass
* Lenguaje de scripts: JavaScript ejecutable en mongosh
  
## Instrucciones de Ejecución (MongoDB Compass / mongosh)

Para reproducir el proyecto completo sin conflictos de dependencias, abre la consola de **`_MONGOSH`** en MongoDB Compass y ejecuta de manera secuencial el contenido de los archivos en el siguiente orden:

1. **Crear Estructura:** Copiar y ejecutar el contenido de `scripts/01_collections.js`.
2. **Cargar Datos de Prueba:** Copiar y ejecutar el contenido de `scripts/02_seed.js`.
3. **Generar Índices:** Copiar y ejecutar el contenido de `scripts/03_indexes.js`.
4. **Verificar Operaciones:** Copiar y ejecutar el contenido de `scripts/04_crud.js`.
5. **Generar Reportes Analíticos:** Copiar y ejecutar el contenido de `scripts/05_aggregations.js`.
