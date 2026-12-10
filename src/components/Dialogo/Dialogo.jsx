import { useEffect, useState } from "react";
import "./Dialogo.css";

export default function Dialogo({
  dialogo,
  decisiones = {},
  onElegirOpcion,
  onCerrar,
}) {
  const [respuesta, setRespuesta] = useState("");
  const [enemigoCombate, setEnemigoCombate] = useState(null);

  useEffect(() => {
    setRespuesta("");
    setEnemigoCombate(null);
  }, [dialogo?.id]);

  if (!dialogo) return null;

  const opcionesDisponibles = (dialogo.options || []).filter(
    (opcion) => !opcion.hideIfFlag || !decisiones[opcion.hideIfFlag]
  );

  const estaCompletado =
    Boolean(dialogo.flagRequired && decisiones[dialogo.flagRequired]) ||
    ((dialogo.options?.length || 0) > 0 && opcionesDisponibles.length === 0);

  const textoMostrado =
    respuesta ||
    (estaCompletado
      ? dialogo.completedText || dialogo.greeting
      : dialogo.greeting);

  const manejarClicOpcion = (opcion) => {
    if (opcion.response) {
      setRespuesta(opcion.response);
    }
    if (opcion.startBattleEnemyId) {
      setEnemigoCombate(opcion.startBattleEnemyId);
    }
    if (onElegirOpcion) {
      onElegirOpcion(opcion);
    }
  };

  return (
    <div className="fondo-modal-dialogo">
      <div className="ventana-jrpg caja-dialogo-modal">
        <div className="cabecera-npc-dialogo">
          <strong>{dialogo.name}</strong>
          {dialogo.role && <span> — {dialogo.role}</span>}
        </div>

        <div className="cuadro-texto-dialogo">
          <p>"{textoMostrado}"</p>
        </div>

        {!estaCompletado && opcionesDisponibles.length > 0 && (
          <div className="lista-opciones-dialogo">
            {opcionesDisponibles.map((opcion, idx) => (
              <button
                key={`${opcion.label}-${idx}`}
                className="boton-opcion-dialogo"
                onClick={() => manejarClicOpcion(opcion)}
              >
                &gt; {opcion.label}
              </button>
            ))}
          </div>
        )}

        <button
          className="boton-cerrar-dialogo"
          onClick={() => onCerrar && onCerrar(enemigoCombate)}
        >
          Cerrar conversación
        </button>
      </div>
    </div>
  );
}