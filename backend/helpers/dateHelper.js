const TZ = 'America/Guayaquil';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'sepetiembre', 'octubre', 'nomviembre', 'diciembre'];

const DIAS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

const capitalizar = (t) => t.charAt(0).toUpperCase() + t.slice(1);

function partesAhora(fecha = new Date()) {
    const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ,
        year: 'numeric', month: '2-digit', day: '2-digit', hour:'2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', weekday: 'short'
    });

    const p = {};

    for (const {type, value} of fmt.formatToParts(fecha)) p[type] = value;

    const diaSemana = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    
    return {anio:p.year, mes: Number(p.month), dia: Number(p.day), hora: p.hour, minuto: p.minute, segundo: p.second, diaSemana};
}

// 3 de enero de 2020'
function fechaFormatoTexto(fecha) {
    const [anio,mes, dia] = String(fecha).slice(0, 10).split('-');
    const m = MESES[Number(mes) - 1];
    if (!anio || !m || !dia) return '';
    return `${Number(dia)} de ${m} de ${anio}`;
}

// Latacunga, 3 de enero de 2020'
function fechaCiudadTexto(ciudad = '') {
    const p = partesAhora();
    const fecha = `${p.dia} de ${MESES[p.mes - 1]} de ${p.anio}`;
    const c = capitalizar(String(ciudad).trim().toLowerCase());
    return c ? `${c}, ${fecha}` : fecha;
}

// true si la fecha actual está entre inicio y fin (acepta 'YYYY-MM-DD' o 'YYYY-MM-DD HH:mm:ss')
function verificaFechaEnRango(fechaInicio, fechaFin) {
    const ahora = Date.now();
    const inicio = new Date(fechaInicio).getTime();
    const fin = new Date(fechaFin).getTime();

    if (Number.isNaN(inicio) || Number.isNaN(fin)) return false;
    return ahora >= inicio && ahora <= fin;
}

// 'Viernes 03 de Enero de 2020 a las 14:30'
function fechaHoraActualLetras() {
    const p = partesAhora();
    const dia = String(p.dia).padStart(2, '0');
    return `${capitalizar(DIAS[p.diaSemana])} ${dia} de ${capitalizar(MESES[p.mes - 1])} ` + `de ${p.anio} a las ${p.hora}:${p.minuto}`;
}

//Latacunga, Viernes 03 de Enero de 2020'

function ciudadDiaFechaActualLetras(ciudad = '') {
    const p = partesAhora();
    const dia = String(p.dia).padStart(2, '0');
    const fecha = `${capitalizar(DIAS[p.diaSemana])} ${dia} de ${capitalizar(MESES[p.mes - 1])} de ${p.anio}`;
    const c = capitalizar(String(ciudad).trim().toLowerCase());
    return c ? `${c}, ${fecha}` : fecha;
}

// 'YYYY-MM-DD HH:mm:ss'
function fechaActualYmdHis() {
    const p = partesAhora();
    const dos = (n) => String(n).padStart(2, '0');
    return `${p.anio}-${dos(p.mes)}-${dos(p.dia)} ${p.hora}:${p.minuto}:${p.segundo}`;
}

module.exports = {fechaFormatoTexto, fechaCiudadTexto, verificaFechaEnRango, fechaHoraActualLetras, ciudadDiaFechaActualLetras, fechaActualYmdHis}