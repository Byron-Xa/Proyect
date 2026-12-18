const { fechaActualYmdHis } = require('./dateHelper');

function getAudith(action, userId) {
    if (userId == null || userId === undefined) {
        throw new Error('getAudith: falta el id del usuario');
    }

    switch (action) {
        case 'insert':
            return {
                created_at: fechaActualYmdHis()
            };
        case 'edit':
            return{
                updated_at: fechaActualYmdHis()
            };    
            break;
    
        default:
            throw new Error(`getAudith: acción no válida "${action}"`);
            break;
    }
}

module.exports = { getAudith };