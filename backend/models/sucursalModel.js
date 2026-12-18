const db = require('../db/db');

exports.getSucursal = async () => {
    const [rows] = await db.query(`SELECT * FROM sucursales`);
    return rows;
}

exports.createSucursal = async (data) => {
    const [result] = await db.query(`INSERT INTO sucursales (codigo, nombre, direccion, telefono, email, encargado, estado, created_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [data.codigo, data.nombre, data.direccion, data.telefono, data.email, data.encargado, data.estado, data.created_id, data.created_at]);
    return result;
}

exports.updateSucursal = async (id, data) => {
    const [result] = await db.query(`UPDATE sucursales SET nombre = ?, direccion = ?, telefono = ?, email = ?, encargado = ?, estado = ?, updated_id = ?,  updated_at = ? WHERE id = ? LIMIT 1`, [data.nombre, data.direccion, data.telefono, data.email, data.encargado, data.estado, data.updated_id, data.updated_at, id]);
    return result;
}

exports.updateEstadoSucursal = async (id, data) => {
    const [result] = await db.query(`UPDATE sucursales SET estado = ?,  updated_id = ?, updated_at = ? WHERE id = ? LIMIT 1`,[data.estado, data.updated_id, data.updated_at, id]);
    return result;
}

exports.deleteSucursal = async (id) => {
    const [rows] = await db.query(`DELETE FROM sucursales WHERE id = ?`, [id]);
    return rows;
}