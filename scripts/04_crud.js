db = db.getSiblingDB("blog_db");

print(" Operaciones de Inserción"),

db.usuarios.insertOne({
    nombre: "Maria Juarez",
    correo: "maria.juares@blog.com",
    rol: "lector",
    fecha_registro: new Date(),
    biografia: "Lectora constante de tecnología"
});

db.categorias.insertMany([
    {nombre: "seguridad", descripcion: "Ciberseguridad.", slug: "seguridad"},
    {nombre: "Frontend", descripcion: "Desarrollo de interfaces con Larevel y Angular", slug: "frontend"}
]);

print("Operaciones de lectura y Filtrado");

print("Publicaciones con mas de 1000 vistas:"),
db.publicaciones.find(
    {vistas: {$gt: 1000} },
    {titulo: 1, vistas: 1, _id: 0}
).forEach(printjson);

print("Usuarios que pertenecen a roles de lectores o autor");
db.usuario.find(
    {rol: {$in: ["autor", "lector"] } },
    {nombre: 1, rol: 1}
).forEach(printjson);

print("Buscar publicaciones que contengan la palabra 'Avanzada':");
db.publicaciones.find(
    {titulo: {$regex: "avanzada", $options: "i" } },
    {titulo: 1 }
).forEach(printjson);


print("Usuarios que cuentan con el campo biografía completado:");
db.usuarios.find(
    {biografia: { $exists: true } },
    {nombre: 1 }
).forEach(printjson);


print("Operaciones de Actualizaciones");

db.publicaciones.updateOne(
    {slug: "guia-avanzada-nosql-de-mongodb-volumen-25" },
    {
        $set: { estado: "publicado" },
        $inc: { vistas: 50 }
    }
);

db.publicaciones.updateMany(
    {titulo: { $regex: "MongoDB", $options: "i" } },
    {$push: { etiquetas: "featured" } }
);

db.publicaciones.updateOne(
    {slug: "guia-avanzada-nosql-de-mongodb-volumen-1" },
    {$pull: { etiquetas: "backend" } }
);


print("Operaciones de Eliminación");

db.usuarios.deleteOne({ correo: "mariana.juarez@blog.com" });


db.categorias.deleteMany({ slug: { $in: ["seguridad", "frontend"] } });

print("Operaciones CRUD exitosas");