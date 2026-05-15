db = db.getSiblingDB("blog_db");

db.usuarios.drop();
db.publicaciones.drop();
db.comentarios.drop();
db.categorias.drop();

print("Coleccion usuarios")

db.createCollection("usuarios", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nombre", "correo", "rol", "fecha_registro"],
            properties: {
                nombre: {
                    bsonType: "string",
                    description: "nombre es obligatorio y debe ser texto"
                },
                correo:{
                    bsonType: "string",
                    pattern: "^.+@.+$",
                    description: "correo es obligatorio y debe tener un formato válido"
                },
                rol: {
                    enum: ["autor", "lector"],
                    description: "rol es obligatorio y solo puede ser 'autor' o 'lector'"
                },
                fecha_registro: {
                    bsonType: "date", 
                    description: "fecha_registro es obligatoria y debe ser una fecha ISODa"
                },
                biografia: {
                    bsonType: "string",
                    description: "biografia es opcional pero debe ser texto si se incluye"
                }
            }
        }
    }
});

print("Colecciones complementarias requeridas");
db.createCollection("categorias");
db.createCollection("publicaciones");
db.createCollection("comentarios");

print("Estructura inicial");