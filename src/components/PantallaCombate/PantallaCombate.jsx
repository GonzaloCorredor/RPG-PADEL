import { useState } from "react";
import {
  obtenerOrdenTurno,
  calcularDanio,
  decidirAccionRival,
} from "../../combate/logicaCombate";
import "./PantallaCombate.css";

const PantallaCombate = ({
  jugador,
  estadisticasTotales,
  datosRival,
  onActualizarVidaJugador,
  onFinCombate,
  onAbandonar,
}) => {
  const [vidaRival, setVidaRival] = useState(datosRival.stats.hp);
  const [ocupado, setOcupado] = useState(false);
  const [enfriamientoEspecial, setEnfriamientoEspecial] = useState(0);
  const [animGolpeJugador, setAnimGolpeJugador] = useState(false);
  const [animGolpeRival, setAnimGolpeRival] = useState(false);
  const [resultadoCombate, setResultadoCombate] = useState(null);
  const [registros, setRegistros] = useState([
    `Comienza el partido contra ${datosRival.name}.`,
    estadisticasTotales.speed >= datosRival.stats.speed
      ? `Tus reflejos (${estadisticasTotales.speed}) te dan la iniciativa en los intercambios.`
      : `${datosRival.name} es más rápido (${datosRival.stats.speed}) y llevará la iniciativa.`,
  ]);

  const agregarRegistro = (mensaje) => {
    setRegistros((prev) => [mensaje, ...prev].slice(0, 5));
  };

  const manejarTurno = (tipoAccion) => {
    if (ocupado || resultadoCombate) return;
    setOcupado(true);

    const orden = obtenerOrdenTurno(estadisticasTotales, datosRival.stats);
    const accionRival = decidirAccionRival(vidaRival, datosRival.stats.maxHp);

    let vidaActualJugador = estadisticasTotales.hp;
    let vidaActualRival = vidaRival;

    const jugadorDefiende = tipoAccion === "defend";
    const rivalDefiende = accionRival === "defend";

    const ejecutarMovimientoJugador = () => {
      if (tipoAccion === "defend") {
        const cura = 6;
        vidaActualJugador = Math.min(estadisticasTotales.maxHp, vidaActualJugador + cura);
        onActualizarVidaJugador(vidaActualJugador);
        agregarRegistro(`${jugador.name} tira un globo defensivo y recupera +${cura} de resistencia.`);
        return false;
      }

      const esEspecial = tipoAccion === "special";
      const mult = esEspecial ? jugador.special.multiplier : 1;
      const nombreGolpe = esEspecial ? jugador.special.name : "Bandeja ofensiva";
      const danio = calcularDanio(estadisticasTotales, datosRival.stats, mult, rivalDefiende);

      vidaActualRival = Math.max(0, vidaActualRival - danio);
      setVidaRival(vidaActualRival);
      setAnimGolpeRival(true);
      setTimeout(() => setAnimGolpeRival(false), 350);

      agregarRegistro(`${jugador.name} ejecuta ${nombreGolpe} y resta ${danio} pts a ${datosRival.name}.`);
      return vidaActualRival <= 0;
    };

    const ejecutarMovimientoRival = () => {
      if (accionRival === "defend") {
        agregarRegistro(`${datosRival.name} se cierra en defensa esperando tu fallo.`);
        return false;
      }

      const danio = calcularDanio(datosRival.stats, estadisticasTotales, 1, jugadorDefiende);
      vidaActualJugador = Math.max(0, vidaActualJugador - danio);
      onActualizarVidaJugador(vidaActualJugador);
      setAnimGolpeJugador(true);
      setTimeout(() => setAnimGolpeJugador(false), 350);

      agregarRegistro(`${datosRival.name} conecta una víbora y te resta ${danio} pts.`);
      return vidaActualJugador <= 0;
    };

    const primeroEsJugador = orden[0] === "player";
    const terminoPrimero = primeroEsJugador
      ? ejecutarMovimientoJugador()
      : ejecutarMovimientoRival();

    if (terminoPrimero) {
      setResultadoCombate(vidaActualRival <= 0 ? "victory" : "defeat");
      setOcupado(false);
      return;
    }

    setTimeout(() => {
      const terminoSegundo = primeroEsJugador
        ? ejecutarMovimientoRival()
        : ejecutarMovimientoJugador();

      if (terminoSegundo) {
        setResultadoCombate(vidaActualRival <= 0 ? "victory" : "defeat");
      } else {
        setEnfriamientoEspecial((prev) =>
          tipoAccion === "special" ? 2 : Math.max(0, prev - 1)
        );
      }
      setOcupado(false);
    }, 750);
  };

  return (
    <div className={`pantalla pantalla-combate ${animGolpeJugador ? "destello-dano" : ""}`}>
      <div className="pista-combate">
        <div
          className={`caja-luchador caja-rival ${animGolpeRival ? "sacudida" : ""} ${
            resultadoCombate === "victory" ? "desvanecer-derrota" : ""
          }`}
        >
          <div className="avatar-luchador">{datosRival.name.charAt(0)}</div>
          <h3>{datosRival.name}</h3>
          <small>{datosRival.title}</small>
          <div className="contenedor-barra-vida">
            <div
              className="relleno-barra-vida relleno-rival"
              style={{ width: `${(vidaRival / datosRival.stats.maxHp) * 100}%` }}
            />
          </div>
          <span className="texto-vida">
            Resistencia: {vidaRival} / {datosRival.stats.maxHp}
          </span>
        </div>

        <div className="divisor-red">VS</div>

        <div
          className={`caja-luchador caja-jugador ${animGolpeJugador ? "sacudida" : ""} ${
            resultadoCombate === "defeat" ? "desvanecer-derrota" : ""
          }`}
        >
          <div className="avatar-luchador">{jugador.name.charAt(0)}</div>
          <h3>{jugador.name}</h3>
          <small>{jugador.className}</small>
          <div className="contenedor-barra-vida">
            <div
              className="relleno-barra-vida relleno-jugador"
              style={{
                width: `${(estadisticasTotales.hp / estadisticasTotales.maxHp) * 100}%`,
              }}
            />
          </div>
          <span className="texto-vida">
            Resistencia: {estadisticasTotales.hp} / {estadisticasTotales.maxHp}
          </span>
        </div>
      </div>

      <div className="registro-combate">
        {registros.map((entry, idx) => (
          <p key={idx}>{entry}</p>
        ))}
      </div>

      {!resultadoCombate ? (
        <div className="controles-combate">
          <button
            className="boton boton-primario"
            disabled={ocupado || !!resultadoCombate}
            onClick={() => manejarTurno("attack")}
          >
            Bandeja (Atacar)
          </button>

          <button
            className="boton boton-secundario"
            disabled={ocupado || !!resultadoCombate}
            onClick={() => manejarTurno("defend")}
          >
            Globo (Defender)
          </button>

          <button
            className="boton boton-acento"
            disabled={ocupado || !!resultadoCombate || enfriamientoEspecial > 0}
            onClick={() => manejarTurno("special")}
          >
            {jugador.special.name}{" "}
            {enfriamientoEspecial > 0 ? `(${enfriamientoEspecial}t)` : ""}
          </button>

          <button
            className="boton boton-secundario"
            disabled={ocupado || !!resultadoCombate}
            onClick={onAbandonar}
          >
            Abandonar partido
          </button>
        </div>
      ) : (
        <div className="tarjeta-resultado-combate">
          {resultadoCombate === "victory" ? (
            <>
              <h2>JUEGO, SET Y PARTIDO</h2>
              <p>Has derrotado a {datosRival.name} en la Pista Central.</p>
            </>
          ) : (
            <>
              <h2>DERROTA EN EL TIE-BREAK</h2>
              <p>{datosRival.name} ha impuesto su ritmo. Recupera fuerzas en el club.</p>
            </>
          )}
          <button
            className="boton boton-primario"
            onClick={() => onFinCombate(resultadoCombate, datosRival)}
          >
            Volver al Club
          </button>
        </div>
      )}
    </div>
  );
};

export default PantallaCombate;