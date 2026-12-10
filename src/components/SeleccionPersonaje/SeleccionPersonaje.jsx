import { useState } from "react";
import personajesDatos from "../../data/personajes.json";
import "./SeleccionPersonaje.css";

const SeleccionPersonaje = ({ onConfirmar, onVolver }) => {
  const [nombre, setNombre] = useState("");
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(
    personajesDatos[0]
  );

  const manejarConfirmar = (e) => {
    e.preventDefault();
    const nombreLimpio = nombre.trim();
    if (!nombreLimpio || !personajeSeleccionado) return;
    onConfirmar(nombreLimpio, personajeSeleccionado);
  };

  return (
    <div className="pantalla pantalla-seleccion">
      <h2>Seleccionar Jugador</h2>

      <form onSubmit={manejarConfirmar} className="formulario-seleccion">
        <div className="campo-nombre">
          <label htmlFor="nombre-jugador">Nombre del jugador:</label>
          <input
            id="nombre-jugador"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={20}
            required
          />
        </div>

        <div className="grid-personajes">
          {personajesDatos.map((personaje) => {
            const estaSeleccionado = personajeSeleccionado?.id === personaje.id;

            return (
              <div
                key={personaje.id}
                className={`tarjeta-personaje ${
                  estaSeleccionado ? "seleccionada" : ""
                }`}
                onClick={() => setPersonajeSeleccionado(personaje)}
              >
                <h3>{personaje.name}</h3>
                <p className="rol-personaje">{personaje.role}</p>
                <p className="descripcion-personaje">
                  {personaje.description}
                </p>

                <div className="estadisticas-personaje">
                  <span>Vida: {personaje.stats.hp}</span>
                  <span>Ataque: {personaje.stats.attack}</span>
                  <span>Defensa: {personaje.stats.defense}</span>
                  <span>Velocidad: {personaje.stats.speed}</span>
                </div>

                <div className="golpe-especial">
                  Golpe Especial: <strong>{personaje.special.name}</strong>
                </div>
              </div>
            );
          })}
        </div>

        <div className="acciones-seleccion">
          <button
            type="button"
            className="boton boton-secundario"
            onClick={onVolver}
          >
            Volver al Inicio
          </button>
          <button
            type="submit"
            className="boton boton-exito"
            disabled={!nombre.trim()}
          >
            Entrar al Club
          </button>
        </div>
      </form>
    </div>
  );
};

export default SeleccionPersonaje;