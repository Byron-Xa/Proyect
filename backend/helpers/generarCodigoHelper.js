const db = require('../db/db');

const PREFIJO = 'TF-';
const DIGITOS = 3;

async function generarCodigoSucursal(conn = db) {
    const [rows] = await conn.query(`SELECT codigo FROM sucursales WHERE codigo LIKE ? ORDER BY CAST (SUBSTRING(codigo, ?) AS UNSIGNED) DESC LIMIT 1`, [`${PREFIJO}%`, PREFIJO.length + 1]);

    if (rows.length === 0) {
        return `${PREFIJO}${String(1).padStart(DIGITOS, '0')}`;
    }

    const ultimoNumero = parseInt(rows[0].codigo.slice(PREFIJO.length), 10);
    const siguiente = (Number.isNaN(ultimoNumero) ? 0 : ultimoNumero) + 1;

    return `${PREFIJO}${String(siguiente).padStart(DIGITOS, '0')}`;
}

module.exports = { generarCodigoSucursal };