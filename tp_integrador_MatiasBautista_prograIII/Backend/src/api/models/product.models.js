/*===============================
    Modelos de productos
================================*/

import connection from "../database/db.js";

///////////////////////////////
// Traer todos los productos
const selectAllProducts = () => {
    const sql = "SELECT id, nombre, precio, imagen, categoria, activo FROM productos";

    return connection.query(sql);
}


///////////////////////////////
// Traer productos por id
const selectProductById = (id) => {
    const sql = "SELECT id, nombre, precio, imagen, categoria, activo FROM productos WHERE id = ?";
    return connection.query(sql, [id]);
}



///////////////////////////////
// Crear nuevo producto
const insertProduct = (name, image, category, price) => {
    const sql = "INSERT INTO productos (nombre, imagen, categoria, precio, activo) VALUES (?, ?, ?, ?, 1)";

    return connection.query(sql, [name, image, category, price]);
}



///////////////////////////////
// Modificar producto
const updateProduct = (name, image, category, price, active, id) => {
    const sql = "UPDATE productos SET nombre = ?, imagen = ?, categoria = ?, precio = ?, activo = ? WHERE id = ?";

    return connection.query(sql, [name, image, category, price, active, id]);
}


///////////////////////////////
// Eliminar producto
const deleteProduct = (id) => {
    const sql = "DELETE FROM productos WHERE id = ?";
    return connection.query(sql, [id]);
}



export const selectProductsPagination = async (limit, offset) => {

    const query = `SELECT id, nombre, precio, imagen, categoria, activo FROM productos LIMIT ? OFFSET ?`;

    return connection.query(query, [limit, offset]);

}


export const countProducts = async () => {

    const query = `SELECT COUNT(*) AS total FROM productos;`;

    return connection.query(query);

}

// Gracias a la palabra clave default, podre ponerle otro nombre cuando importe
// Si no pongo default, tendre que importar con el mismo nombre




export default {
    selectAllProducts,
    selectProductsPagination,
    countProducts,
    selectProductById,
    insertProduct,
    updateProduct,
    deleteProduct,
    
}