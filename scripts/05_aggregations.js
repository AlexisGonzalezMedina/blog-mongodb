db = db.getSiblingDB("blog_db");

print("Reportes Analiticos");

print("Top 5 Publicaciones más vistas por Categoria:");
db.publicaciones.aggregate([
    {$match: {estado: "publicado"} },
    {$sort: {categoria_id: 1, vistas: -1} },
    {
        $group: {
            _id: "$categoria_id",
            top_posts: {$push: {titulo: "$titulo", vistas: "$vistas"} }
        }
    },
    {$project: {publicaciones_top: {$slice: ["$top_posts", 5] } } },
    {
        $lookup: {
            from: "categorias",
            localField: "_id",
            foreignField: "_id",
            as: "info_categoria"
        }
    },
    {$unwind: "$info_categoria"},
    {
        $project: {
            _id: 0,
            categoria: "$info_categoria.nombre",
            publicaciones_top: 1
        }
    }
]).forEach(printjson);

print("Cantidad de comentarios por autor:");
db.comentarios.aggregate([
    {
        $lookup: {
            from: "publicaciones",
            localField: "publicacion_id",
            foreignField: "_id",
            as: "post"
        }
    },
    {$unwind: "$post"},
    {$group: {_id: "$post.autor_id", total_comentarios: { $sum: 1} } },
    {
        $lookup: {
            from: "usuarios",
            localField: "_id",
            foreignField: "_id",
            as: "autor"
        }
    },
    { $unwind: "$autor" },
    {
        $project: {
            _id: 0,
            autor: "$autor.nombre",
            total_comentarios_recibidos: "$total_comentarios"
        }
    }
]).forEach(printjson);

print("Promedio de vistas por mes y año:");
db.publicaciones.aggregate([
    {
        $project:{
            vistas:1,
            fecha_convertida: {$toDate: "$fecha_publicacion"}
        }
    },
    {
        $group:{
            _id: {
                año: {$year: "$fecha_convertida"},
                mes: {$month: "$fecha_convertida"}
            },
            promedio_vistas: {$avg: "vistas"}
        }
    },
    {$sort: {"_id.año": -1, "_id.mes": -1 } }
]).forEach(printjson);

print("Autores más activos por número de publicaciones publicadas:");
db.publicaciones.aggregate([
    {$match: {estado: "publicado"} },
    {$group: {_id: "$autor_id", total_posts: {$sum: 1} } },
    {
        $lookup: {
            from: "usuarios",
            localField: "_id",
            foreignField: "_id",
            as: "autor"
        }
    },
    {$unwind: "$autor"},
    {$sort: {total_posts: -1 } },
    {
        $project: {
            _id: 0,
            autor: "$autor.nombre",
            total_posts: 1
        }
    }
]).forEach(printjson);
