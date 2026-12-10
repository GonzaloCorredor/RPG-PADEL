import "./PantallaExploracion.css";

const PantallaExploracion = ({
  localizacion,
  localizaciones = [],
  npc,
  rivalesDerrotados = [],
  decisiones = {},
  lootRecogido = false,
  onCambiarLocalizacion,
  onMover,
  onAbrirDialogo,
  onRecogerObjeto,
}) => {
  if (!localizacion) return null;

  const taquillaYaRevisada = Boolean(
    lootRecogido ||
      decisiones?.taquillaRevisada ||
      decisiones?.[`loot_${localizacion.id}`] ||
      (localizacion.lootItemId && decisiones?.[localizacion.lootItemId])
  );

  const manejarNavegacion = (idDestino) => {
    if (onCambiarLocalizacion) {
      onCambiarLocalizacion(idDestino);
    } else if (onMover) {
      onMover(idDestino);
    }
  };

  return (
    <div className="pantalla exploracion-jrpg">
      <div className="barra-cabecera-lugar">
        <span className="titulo-lugar">
          {localizacion.name.toUpperCase()}
        </span>
        <span className="contador-trofeos">
          Rivales derrotados: {rivalesDerrotados.length}
        </span>
      </div>

      <div className={`visor-escenario ${localizacion.themeClass}`}>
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
        <p className="linea-narrador">{localizacion.description}</p>

        {localizacion.id === "vestuarios" && localizacion.lootItemId && (
          <div className="bloque-taquilla-vestuarios">
            {taquillaYaRevisada ? (
              <p className="texto-completado">[Completado] Taquilla revisada</p>
            ) : (
              <button
                className="boton-accion-jrpg"
                onClick={() =>
                  onRecogerObjeto && onRecogerObjeto(localizacion.lootItemId)
                }
              >
                Revisar taquilla
              </button>
            )}
          </div>
        )}

        <div className="barra-navegacion-salas">
          {(localizacion.connections || []).map((idDestino) => {
            const salaDestino = localizaciones.find(
              (loc) => loc.id === idDestino
            );
            return (
              <button
                key={idDestino}
                className="boton-navegacion-jrpg"
                onClick={() => manejarNavegacion(idDestino)}
              >
                Ir a {salaDestino ? salaDestino.name : idDestino}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PantallaExploracion;