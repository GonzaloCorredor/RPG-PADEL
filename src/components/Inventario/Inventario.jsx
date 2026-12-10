import { useState } from "react";
import "./Inventario.css";

const Inventario = ({
  jugador,
  inventario = [],
  onEquipar,
  onUsarObjeto,
  onCerrar,
}) => {
  const [mensajeAviso, setMensajeAviso] = useState("");

  const hpActual = jugador?.stats?.hp ?? 0;
  const hpMax = jugador?.stats?.maxHp ?? hpActual;

  const palas = inventario.filter(
    (item) => item.type === "pala" || item.tipo === "pala"
  );
  const accesorios = inventario.filter(
    (item) => item.type === "accesorio" || item.tipo === "accesorio"
  );
  const consumibles = inventario.filter(
    (item) => item.type === "consumible" || item.tipo === "consumible"
  );

  const manejarTomar = (item) => {
    if (hpActual >= hpMax) {
      setMensajeAviso("No puedes ya tienes la vida al máximo");
      return;
    }

    setMensajeAviso("");
    if (onUsarObjeto) {
      onUsarObjeto(item);
    }
  };

  const manejarEquipar = (item) => {
    setMensajeAviso("");
    if (onEquipar) {
      onEquipar(item);
    }
  };

  const renderTarjetaObjeto = (item, esConsumible = false) => {
    const nombre = item.name || item.nombre;
    const descripcion = item.description || item.descripcion;
    const estaEquipado = Boolean(item.equipado || item.equipped);

    return (
      <div key={item.id} className="tarjeta-objeto">
        <div className="info-objeto">
          <h4>{nombre}</h4>
          <p>{descripcion}</p>
        </div>

        <div className="accion-objeto">
          {esConsumible ? (
            <button
              type="button"
              className="boton-objeto boton-tomar"
              onClick={() => manejarTomar(item)}
            >
              Tomar
            </button>
          ) : (
            <button
              type="button"
              className={`boton-objeto ${
                estaEquipado ? "boton-equipado" : "boton-equipar"
              }`}
              disabled={estaEquipado}
              onClick={() => manejarEquipar(item)}
            >
              {estaEquipado ? "Equipado" : "Equipar"}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="fondo-modal-paletero" onClick={onCerrar}>
      <div
        className="ventana-paletero"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cabecera-paletero">
          <h2>Paletero</h2>
          {onCerrar && (
            <button
              type="button"
              className="boton-cerrar-paletero"
              onClick={onCerrar}
            >
              Cerrar
            </button>
          )}
        </div>

        <div className="resumen-estadisticas-paletero">
          <div className="dato-stat">
            Vida: <strong>{hpActual}/{hpMax}</strong>
          </div>
          <div className="dato-stat">
            Ataque: <strong>{jugador?.stats?.attack ?? 0}</strong>
          </div>
          <div className="dato-stat">
            Defensa: <strong>{jugador?.stats?.defense ?? 0}</strong>
          </div>
          <div className="dato-stat">
            Velocidad: <strong>{jugador?.stats?.speed ?? 0}</strong>
          </div>
        </div>

        {mensajeAviso && (
          <div className="aviso-paletero" role="alert">
            {mensajeAviso}
          </div>
        )}

        <div className="contenido-paletero">
          {inventario.length === 0 ? (
            <p className="paletero-vacio">
              No tienes objetos en tu paletero todavía.
            </p>
          ) : (
            <>
              {palas.length > 0 && (
                <section className="seccion-objetos">
                  <h3>Palas</h3>
                  {palas.map((item) => renderTarjetaObjeto(item, false))}
                </section>
              )}

              {accesorios.length > 0 && (
                <section className="seccion-objetos">
                  <h3>Accesorios</h3>
                  {accesorios.map((item) => renderTarjetaObjeto(item, false))}
                </section>
              )}

              {consumibles.length > 0 && (
                <section className="seccion-objetos">
                  <h3>Consumibles</h3>
                  {consumibles.map((item) => renderTarjetaObjeto(item, true))}
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Inventario;