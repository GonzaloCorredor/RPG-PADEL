import { useState } from "react";
import "./Dialogo.css";

const Dialogo = ({ dialogo, decisiones, onElegirOpcion, onCerrar }) => {
  const [textoResultado, setTextoResultado] = useState(null);
  const [idCombatePendiente, setIdCombatePendiente] = useState(null);

  const yaCompletado =
    dialogo.flagRequired && decisiones[dialogo.flagRequired];

  const manejarEleccion = (opcion) => {
    setTextoResultado(opcion.response);
    if (opcion.startBattleEnemyId) {
      setIdCombatePendiente(opcion.startBattleEnemyId);
    }
    onElegirOpcion(opcion);
  };

  return (
    <div className="fondo-modal">
      <div className="caja-modal ventana-dialogo">
        <div className="cabecera-npc">
          <span className="avatar-npc">{dialogo.name.charAt(0)}</span>
          <div>
            <h3>{dialogo.name}</h3>
            <small>{dialogo.role}</small>
          </div>
        </div>

        <div className="cuerpo-dialogo">
          {textoResultado ? (
            <p className="texto-dialogo">"{textoResultado}"</p>
          ) : yaCompletado ? (
            <p className="texto-dialogo">"{dialogo.completedText}"</p>
          ) : (
            <p className="texto-dialogo">"{dialogo.greeting}"</p>
          )}
        </div>

        <div className="opciones-dialogo">
          {!textoResultado && !yaCompletado && (
            <>
              {dialogo.options.map((opt, index) => (
                <button
                  key={index}
                  className="boton boton-eleccion"
                  onClick={() => manejarEleccion(opt)}
                >
                  &gt; {opt.label}
                </button>
              ))}
            </>
          )}

          {idCombatePendiente ? (
            <button
              className="boton boton-peligro"
              onClick={() => onCerrar(idCombatePendiente)}
            >
              Saltar a pista ahora
            </button>
          ) : (
            <button className="boton boton-secundario" onClick={() => onCerrar(null)}>
              Cerrar conversación
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dialogo;