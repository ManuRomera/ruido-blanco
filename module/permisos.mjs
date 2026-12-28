/** Lo que un jugador puede pedir al GM por socket. Todo lo que no figure aquí se rechaza. Sin dependencias de Foundry. */

const texto = v => typeof v === "string" && v.length <= 5000;
const booleano = v => typeof v === "boolean";

const CAMPOS = {
  pista: {
    "system.contexto": texto,
    "system.justificacion": texto,
    "system.clasificacion": texto, // los valores válidos los comprueba el modelo de datos
    "system.ancla": texto
  },
  hipotesis: {
    "system.descartada": booleano,
    "system.pistas": v => Array.isArray(v) && v.length <= 200 && v.every(texto)
  }
};

/** ¿Puede un jugador cambiar esto? Las Pistas sin descubrir no se tocan. */
export function puedeCambiar(item, cambios) {
  const campos = Object.hasOwn(CAMPOS, item?.type) ? CAMPOS[item.type] : null;
  if (!campos || !cambios || typeof cambios !== "object") return false;
  if (item.type === "pista" && !item.system.descubierta) return false;
  const claves = Object.keys(cambios);
  return claves.length > 0 && claves.every(k => Object.hasOwn(campos, k) && campos[k](cambios[k]));
}

/** Los jugadores solo quitan hipótesis: las Pistas las retira el GM. */
export const puedeBorrar = item => item?.type === "hipotesis";

/** Las únicas variaciones de Ruido de Fondo que producen las reglas del jugador. */
export const ruidoValido = cantidad => [-1, 1, 2].includes(cantidad);
