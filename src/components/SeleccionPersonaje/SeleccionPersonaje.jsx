import { useState } from "react";
import personajesDatos from "../../data/personajes.json";
import "./SeleccionPersonaje.css";

const SeleccionPersonaje = ({ onConfirmar, onVolver }) => {
  const [nombreJugador, setNombreJugador] = useState("");
  const [idSeleccionado, setIdSeleccionado] = useState(personajesDatos[0].id);
  const [error, setError] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombreJugador.trim()) {
      setError("Introduce tu nombre de jugador antes de saltar a pista.");
      return;
    }
    const elegido = personajesDatos.find((c) => c.id === idSeleccionado);
    onConfirmar(nombreJugador.trim(), elegido);
  };

  return (
    <div className="pantalla pantalla-seleccion">
      <h2>SELECCIONAR JUGADOR</h2>

      <form onSubmit={manejarEnvio} className="formulario-seleccion">
        <div className="grupo-entrada">
          <label htmlFor="nombreJugador">Nombre del jugador:</label>
          <input
            id="nombreJugador"
            type="text"
            placeholder="Ej. Gonzalo"
            value={nombreJugador}
            onChange={(e) => {
              setNombreJugador(e.target.value);
              setError("");
            }}
            maxLength={20}
          />
          {error && <span className="mensaje-error">{error}</span>}
        </div>

        <div className="cuadricula-tarjetas">
          {personajesDatos.map((char) => {
            const seleccionada = char.id === idSeleccionado;
            return (
              <div
                key={char.id}
                className={`tarjeta-personaje destacada ${seleccionada ? "seleccionada" : ""}`}
                onClick={() => setIdSeleccionado(char.id)}
              >
                <div className="cabecera-personaje">
                  <h3>{char.name}</h3>
                  <small>{char.role}</small>
                </div>

                <p className="descripcion-personaje">{char.description}</p>

                <ul className="lista-estadisticas">
                  <li>Vida: <strong>{char.stats.hp}</strong></li>
                  <li>Ataque: <strong>{char.stats.attack}</strong></li>
                  <li>Defensa: <strong>{char.stats.defense}</strong></li>
                  <li>Velocidad: <strong>{char.stats.speed}</strong></li>
                </ul>

                <div className="etiqueta-especial">
                  Golpe Especial: <strong>{char.special.name}</strong>
                </div>
              </div>
            );
          })}
        </div>

        <div className="botones-formulario">
          <button type="button" className="boton boton-secundario" onClick={onVolver}>
            Volver al Inicio
          </button>
          <button type="submit" className="boton boton-primario">
            Entrar al Club
          </button>
        </div>
      </form>
    </div>
  );
};

export default SeleccionPersonaje;