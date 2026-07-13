import connection from "../database/db.js";

const insertSale = async (nombreCliente, precioTotal, fecha) => {

    const sql = `
        INSERT INTO ventas
        (nombre_cliente, precio_total, fecha)
        VALUES (?, ?, ?)
    `;

    const [result] = await connection.query(sql, [
        nombreCliente,
        precioTotal,
        fecha
    ]);

    return result.insertId;
}

const insertSaleProduct = (ventaId, productoId, precioUnitario) => {

    const sql = `
        INSERT INTO venta_productos
        (venta_id, producto_id, cantidad, precio_unitario)
        VALUES (?, ?, ?, ?)
    `;

    return connection.query(sql, [
        ventaId,
        productoId,
        1,
        precioUnitario
    ]);
}

const getSalesReport = () => {

    const sql = `
        SELECT
            v.id,
            v.nombre_cliente,
            v.fecha,
            p.nombre,
            vp.precio_unitario
        FROM ventas v
        INNER JOIN venta_productos vp
            ON v.id = vp.venta_id
        INNER JOIN productos p
            ON p.id = vp.producto_id
        ORDER BY v.id, v.fecha;
    `;

    return connection.query(sql);

}

export default {
    insertSale,
    insertSaleProduct,
    getSalesReport
}