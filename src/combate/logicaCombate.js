export const obtenerOrdenTurno = (statsJugador, statsRival) => {
  return statsJugador.speed >= statsRival.speed
    ? ["jugador", "enemigo"]
    : ["enemigo", "jugador"];
};

export const calcularDanio = (atacante, defensor, multiplicador = 1, estaDefendiendo = false) => {
  const base = atacante.attack * multiplicador - defensor.defense * 0.4;
  const danioFinal = estaDefendiendo ? base * 0.45 : base;
  return Math.max(4, Math.round(danioFinal));
};

export const decidirAccionRival = (vidaRival, vidaMaxRival) => {
  const pocaVida = vidaRival <= vidaMaxRival * 0.35;
  if (pocaVida && Math.random() < 0.45) {
    return "defensa";
  }
  return "ataque";
};