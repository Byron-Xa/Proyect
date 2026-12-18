export const soloNumero = (value) => {
  return value.replace(/\D/g, "").replace(/^0+/, "");
};

export const soloNumeroDecimal = (value) => {
  value = value.replace(/[^0-9.]/g, "");

  const decimales = value.split(".");
  if (decimales.length > 2) {
    value = decimales[0] + "." + decimales[1];
  }
  if (decimales[1]?.length > 2) {
    value = decimales[0] + "." + decimales[1].slice(0, 2);
  }
  return value;
};

const CODIGO_ECUADOR = "+593";

// Solo dígitos, máximo 10 (0997712345)
export const soloTelefono = (value) => {
  return String(value ?? "").replace(/\D/g, "").slice(0, 10);
};

// Quita el 0 inicial: 0997712345 -> 997712345
const limpiarNumero = (numero) => {
  const digitos = String(numero ?? "").replace(/\D/g, "");
  return digitos.startsWith("0") ? digitos.slice(1) : digitos;
};

// Celular: 9 dígitos y empieza con 9 (ej. 997712345)
// Convencional: 8 dígitos y empieza con 2 a 7 (ej. 32345678)
export const validarTelefono = (numero) => {
  const n = limpiarNumero(numero);

  const esCelular = /^9\d{8}$/.test(n);
  const esConvencional = /^[2-7]\d{7}$/.test(n);

  if (!esCelular && !esConvencional) {
    return { valid: false, message: "Ingrese un teléfono válido de Ecuador" };
  }
  return { valid: true, message: "Teléfono válido" };
};

// '0997712345' -> '+593997712345'
export const normalizarTelefono = (numero) => {
  return `${CODIGO_ECUADOR}${limpiarNumero(numero)}`;
};

// '+593997712345' -> '997712345' (para mostrar al editar)
export const separarTelefono = (completo) => {
  const texto = String(completo ?? "");
  return texto.startsWith(CODIGO_ECUADOR)
    ? texto.slice(CODIGO_ECUADOR.length)
    : texto.replace(/\D/g, "");
};