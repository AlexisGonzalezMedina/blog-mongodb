db = db.getSiblingDB("blog_db");

print("Índices del Proyecto");

print("Índice de fecha_publicacion");
db.publicaciones.createIndex({ fecha_publicacion: -1 });

print("Índice compuesto de publicaciones.autor_id y publicaciones.estado");
db.publicaciones.createIndex({ autor_id: 1, estado: 1});

print("Índices en usuarios.correo y publicaciones.slug");
db.usuarios.createIndex({ correo: 1}, { unique: true});
db.publicaciones.createIndex({ slug: 1}, {unique: true});

print("Índice de textos completo en publicaciones");
db.publicaciones.createIndex({ titulo: "text", contenido: "text"});

print(" Todos los índices creados correctamente");

print("Resumen de ínidices en publicaciones:");
db.publicaciones.getIndexes().forEach(idx => print(`Nombre: ${idx.name}`));