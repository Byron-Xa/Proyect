const sucursalModel = require('../models/sucursalModel');
const {generarCodigoSucursal} = require('../helpers/generarCodigoHelper');
const { getAudith } = require('../helpers/systemHelper');

exports.getSucursal = async (req, res) => {
    try {
        const sucursal = await sucursalModel.getSucursal();
        res.json(sucursal);
    } catch (error) {
        res.status(500).json({ message: 'Error al conectar con la base de datos' });
    }
};

exports.siguienteCodigo = async (req, res) => {
    try {
        const codigo = await generarCodigoSucursal();
        res.json({codigo}) 
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al generar el código' });
    }
}


exports.createSucursal = async (req, res) => {
    try {
        const {codigo, nombre, direccion, telefono, email, encargado, estado} = req.body;

        if (!codigo || !nombre || !direccion || !telefono || !encargado || !estado) {
            return res.status(400).json({ message: 'Faltan datos' });
        }

        const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!EMAIL_REGEX.test(String(email || '').trim())){
            return res.status(400).json({message: 'Correo electronico invalido'})
        }

        if (!/^\+593(9\d{8}|[2-7]\d{7})$/.test(telefono)) {
            return res.status(400).json({ message: 'Teléfono inválido' });
        }

        const audit = getAudith('insert', req.user.id);
        
        await sucursalModel.createSucursal({codigo, nombre, direccion, telefono, email, encargado, estado, created_id: audit.created_id, created_at: audit.created_at});
        res.json({message: 'Guardado datos exitoso', codigo })
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la sucursal' });
    }
}

exports.updateSucursal = async (req, res) => {
    try {
        const {id} = req.params;
        const {nombre, direccion, telefono, email, encargado, estado} = req.body;

        if (!nombre || !direccion || !telefono || !encargado || !estado) {
            return res.status(400).json({ message: 'Faltan datos' });
        }

        const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!EMAIL_REGEX.test(String(email || '').trim())){
            return res.status(400).json({message: 'Correo electronico invalido'})
        }

        if (!/^\+593(9\d{8}|[2-7]\d{7})$/.test(telefono)) {
            return res.status(400).json({ message: 'Teléfono inválido' });
        }

        const audit = getAudith('edit', req.user.id);

        const result = await sucursalModel.updateSucursal(id, {nombre, direccion, telefono, email, encargado, estado,  updated_id: audit.updated_id, updated_at: audit.updated_at});

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Sucursal no encontrada' });
        }

        res.json({ message: 'Sucursal Actualizado exitosamente' });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error al actualizar el sucursal' });
    }
}

exports.cambiarEstadoSucursal = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { estado } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Id de sucursal inválido' });
        }

        if (!['A', 'I'].includes(estado)) {
            return res.status(400).json({ message: 'Estado no válido' });
        }

        const audit = getAudith('edit', req.user.id);

        const result = await sucursalModel.updateEstadoSucursal(id, {estado, updated_id: audit.updated_id, updated_at: audit.updated_at});

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Sucursal no encontrada' });
        }

        res.json({ message: 'Estado actualizado exitosamente' });
    } catch (error) {
        console.error('cambiarEstadoSucursal:', error);
        res.status(500).json({ message: 'Error al actualizar el estado' });
    }
};

exports.deleteSucursal = async (req, res) => {
    try {
        const { id } = req.params;

        await sucursalModel.deleteSucursal(id);
        res.json({ message: 'Sucursal eliminada' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la sucursal' });
    }
}