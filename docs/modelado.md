# Modelado de Datos - Blog MongoDB

## Justificación de Decisiones Técnicas

### 1. Comentarios: Referencing
* **Decisión:** Colección independiente enlazada mediante `publicacion_id`.
* **Justificación:** Una publicación puede volverse viral y recibir miles de comentarios de forma ilimitada. Si los embebemos, corremos el riesgo de superar el límite físico de 16MB por documento que impone MongoDB.

### 2. Etiquetas (Tags): Embedding (Embebido)
* **Decisión:** Un arreglo de cadenas de texto (`["tecnologia", "mongodb"]`) dentro de la colección de publicaciones.
* **Justificación:** Tienen baja cardinalidad (pocos elementos por artículo), su peso en bytes es mínimo y siempre se necesitan recuperar al mismo tiempo que se lee la publicación.

---

## Ejemplos: Documentos JSON

### Colección: usuarios
```json
{
  "nombre": "Carlos Mendoza",
  "correo": "carlos@blog.com",
  "rol": "autor",
  "fecha_registro": "2026-05-15T10:00:00Z",
  "biografia": "Escritor técnico."
}
```

### Colección: publicaciones
```json
{
  "titulo": "Primeros pasos en MongoDB",
  "slug": "primeros-pasos-en-mongodb",
  "contenido": "Texto del artículo...",
  "autor_id": "ID_DE_UN_USUARIO",
  "fecha_publicacion": "2026-05-15T11:00:00Z",
  "estado": "publicado",
  "etiquetas": ["mongodb", "tutorial"],
  "vistas": 120
}
```