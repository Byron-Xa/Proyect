const sucursalMiddleware = (req, res, next) => {

    if  (!req.user) {
        return res.status(401).json({message: 'Usuario no auntenticado'})
    }

    const rolId = Number(req.user.rol_id);
    const sucursalId = req.user.sucursal_id;

    if (rolId === 1) {
        req.branchScope = {
            tipo: 'global',
            sucursal_id: null
        }
        return next();
    }

    if (rolId === 6) {
        req.branchScope = {
            tipo: 'global',
            sucursal_id: null
        }
        return next();
    }

    if (rolId === 5) {
        return res.status(403).json({
            message: 'El modo demostración aún no está habilitado'
        });
    }

    const sucursalNum = Number(sucursalId)

    if (sucursalId === null || sucursalId === undefined || !Number.isInteger(sucursalNum) || sucursalNum <= 0){
        return res.status(403).json({message: 'El usuario no tiene sucursal asignado'});
    }

    req.branchScope = {
        tipo: 'sucursal',
        sucursal_id: sucursalNum
    };
    return next();
}

module.exports = sucursalMiddleware