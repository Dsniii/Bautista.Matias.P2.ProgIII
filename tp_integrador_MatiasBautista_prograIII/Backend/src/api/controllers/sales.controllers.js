import ExcelJS from "exceljs";
import SalesModel from "../models/sales.models.js";
import ProductModels from "../models/product.models.js";

export const createSale = async (req, res) => {

    try {

        const {
            nombreUsuario,
            precioTotal,
            fechaEmision,
            productos
        } = req.body;

        // Crear la venta
        const ventaId = await SalesModel.insertSale(
            nombreUsuario,
            precioTotal,
            fechaEmision
        );

        // Asociar productos a la venta
        for (const idProducto of productos) {

            const [rows] = await ProductModels.selectProductById(idProducto);

            if (rows.length > 0) {

                await SalesModel.insertSaleProduct(
                    ventaId,
                    idProducto,
                    rows[0].precio
                );

            }
        }

        res.status(201).json({
            message: "Venta registrada correctamente",
            ventaId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al registrar la venta"
        });

    }

}

export const downloadExcel = async (req, res) => {

    try {

        const [ventas] = await SalesModel.getSalesReport();

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Ventas");

        worksheet.columns = [
            { header: "ID Venta", key: "id", width: 12 },
            { header: "Cliente", key: "nombre_cliente", width: 30 },
            { header: "Fecha", key: "fecha", width: 25 },
            { header: "Producto", key: "nombre", width: 35 },
            { header: "Precio Unitario", key: "precio_unitario", width: 18 }
        ];

        ventas.forEach(venta => {
            worksheet.addRow(venta);
        });

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=ventas.xlsx"
        );

        await workbook.xlsx.write(res);

        res.end();

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al generar Excel"
        });

    }

}