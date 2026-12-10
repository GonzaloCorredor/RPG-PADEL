import localizacionesDatos from "../../data/localizaciones.json";
import dialogosDatos from "../../data/dialogos.json";
import "./PantallaExploracion.css";

const PantallaExploracion = ({
  idLocalizacionActual,
  onMover,
  onAbrirDialogo,
  onRecogerObjeto,
  localizacionesSaqueadas,
  rivalesDerrotados,
}) => {
  const localizacion = localizacionesDatos.find(
    (loc) => loc.id === idLocalizacionActual
  );
  const npc = localizacion.npcId ? dialogosDatos[localizacion.npcId] : null;
  const yaRevisada = localizacionesSaqueadas.includes(localizacion.id);

  return (
    <div className="pantalla exploracion-jrpg">
      <div className="barra-cabecera-lugar">
        <span className="titulo-lugar">
          {localizacion.name.toUpperCase()}
        </span>
        <span className="contador-trofeos">
          Rivales derrotados: {rivalesDerrotados.length}/2
        </span>
      </div>

      <div className={`visor-escenario ${localizacion.themeClass}`}>
        <div className="cartel-escenario">{localizacion.name}</div>
        {npc && (
          <button
            className="boton-personaje-escena"
            onClick={() => onAbrirDialogo(npc.id)}
            title={`Hablar con ${npc.name}`}
          >
            <span className="figura-personaje">{npc.name.charAt(0)}</span>
            <span className="nombre-personaje">{npc.name}</span>
          </button>
        )}
      </div>

      <div className="ventana-jrpg caja-dialogo-inferior">
        <p className="linea-narrador">
          <span className="etiqueta-hablante">[{localizacion.name.toUpperCase()}]:</span>{" "}
          {localizacion.description}
        </p>

        <div className="fila-comandos-jrpg">
          <div className="grupo-comandos-jrpg">
            {npc && (
              <button
                className="boton-opcion-jrpg"
                onClick={() => onAbrirDialogo(npc.id)}
              >
                &gt; Hablar con {npc.name}
              </button>
            )}

            {localizacion.lootItemId && (
              <button
                className="boton-opcion-jrpg"
                disabled={yaRevisada}
                onClick={() => onRecogerObjeto(localizacion)}
              >
                {yaRevisada
                  ? "[Completado] Taquilla revisada"
                  : "> Revisar taquilla abierta"}
              </button>
            )}
          </div>

          <div className="grupo-navegacion-jrpg">
            {localizacion.connections.map((destinoId) => {
              const destino = localizacionesDatos.find((l) => l.id === destinoId);
              return (
                <button
                  key={destinoId}
                  className="boton-opcion-jrpg enlace-navegacion"
                  onClick={() => onMover(destinoId)}
                >
                  Ir a {destino.name} -&gt;
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PantallaExploracion;