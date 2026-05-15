db = db.getSiblingDB("blog_db");

db.usuarios.deleteMany({});
db.categorias.deleteMany({});
db.publicaciones.deleteMany({});
db.comentarios.deleteMany({});

print("10 usuarios válidos");
const usuariosIds = [];
for (let i = 1; i <= 10; i++) {
    const res = db.usuarios.insertOne({
        nombre: `Usuario Autor ${i}`,
        correo: `autor${i}@blogplatform.com`,
        rol: i <= 4 ? "autor" : "lector",
        fecha_registro: new Date(`2026-01-${10 + i}T09:00:00Z`),
        biografia: `Esta es la biografía corta del usuario creador número ${i}.`,
    });
    usuariosIds.push(res.insertedId);
}

print("Cargando 5 categorías");
const categoriasIds = [];
const nombresCategorias = ["Tecnología", "Programación", "Bases de Datos", "Diseño Web", "Cloud Computing"];
nombresCategorias.forEach((nombre, index) => {
    const res = db.categorias.insertOne({
        nombre: nombre,
        descripcion: `Espacio dedicado exclusivamente a temas de ${nombre}.`,
        slug: nombre.toLowerCase().replace(/ /g, "-").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    });
    categoriasIds.push(res.insertedId);
});

print("25 publicaciones distribuidas");
const publicacionesIds = [];
const tagsBase = ["mongodb", "nosql", "javascript", "webdev", "cloud", "tutorial", "backend"];
for (let i = 1; i <= 25; i++) {
    const autorAsignado = usuariosIds[i % 4]; 
    const categoriaAsignada = categoriasIds[i % 5]; 

    const res = db.publicaciones.insertOne({
        titulo: `Guía Avanzada NoSQL de MongoDB Volumen ${i}`,
        slug: `guia-avanzada-nosql-de-mongodb-volumen-${i}`,
        contenido: `Texto detallado para la entrada de blog número ${i}. Desarrollando aplicaciones escalables con bases de datos documentales modernas.`,
        autor_id: autorAsignado,
        categoria_id: categoriaAsignada,
        fecha_publicacion: new Date(`2026-02-${10 + (i % 15)}T15:30:00Z`),
        estado: i === 25 ? "borrador" : "publicado",
        etiquetas: [tagsBase[i % 7], tagsBase[(i + 2) % 7]],
        vistas: 150 * i
    });
    publicacionesIds.push(res.insertedId);
}

print("Cargando 60 comentarios");
for (let i = 1; i <= 60; i++) {

const publicacionAsignada = publicacionesIds[i % 24];

    db.comentarios.insertOne({
        publicacion_id: publicacionAsignada,
        nombre_usuario: `Lector Comentarista ${i}`,
        correo_usuario: `lector.anonimo${i}@feedback.com`,
        comentario: `Aporte técnico de prueba número ${i} redactado para este post específico. Muy bien estructurado.`,
        fecha_comentario: new Date(`2026-03-${10 + (i % 20)}T18:00:00Z`)
    });
}

print("Carga Seed Finalizada Correctamente");
