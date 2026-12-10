import { useState } from "react";
import "./Inventario.css";

const CATEGORIAS = ["Palas", "Accesorios", "Consumibles"];

const Inventario = ({
  jugador,
  estadisticasTotales,
  inventario,
  equipado,
  onEquiparObjeto,
  onUsarConsumible,
  onCerrar,
}) => {
  const [mensajeAviso, setMensajeAviso] = useState("");

  const vidaActual = estadisticasTotales?.hp ?? jugador?.stats?.hp ?? 0;
  const vidaMaxima =
    estadisticasTotales?.maxHp ??
    jugador?.stats?.maxHp ??
    jugador?.maxHp ??
    vidaActual;

  const manejarTomar = (idx) => {
    if (vidaActual >= vidaMaxima) {
      setMensajeAviso("No puedes, ya tienes la vida al máximo");
      setTimeout(() => {
        setMensajeAviso("");
      }, 3000);
      return;
    }

    onUsarConsumible(idx);
  };

  return (
    <>
      {mensajeAviso && (
        <div className="toast-vida-maxima">{mensajeAviso}</div>
      )}

      <div className="fondo-modal">
        <div className="caja-modal ventana-inventario">
          <div className="cabecera-modal">
            <h2>Paletero y Estadísticas</h2>
            <button className="boton boton-pequeno boton-secundario" onClick={onCerrar}>
              X
            </button>
          </div>

          <div className="resumen-estadisticas">
            <h3>
              {jugador.name} ({jugador.className})
            </h3>
            <div className="pildoras-estadisticas">
              <span>Vida: {vidaActual}/{vidaMaxima}</span>
              <span>Ataque: {estadisticasTotales.attack}</span>
              <span>Defensa: {estadisticasTotales.defense}</span>
              <span>Velocidad: {estadisticasTotales.speed}</span>
            </div>
          </div>

          <div className="categorias-inventario">
            {CATEGORIAS.map((categoria) => {
              const objetosCategoria = inventario.filter(
                (item) => item.category === categoria
              );

              return (
                <div key={categoria} className="seccion-categoria">
                  <h4>{categoria}</h4>
                  {objetosCategoria.length === 0 ? (
                    <p className="categoria-vacia">
                      No tienes objetos en esta categoría todavía.
                    </p>
                  ) : (
                    <div className="lista-objetos">
                      {objetosCategoria.map((item, idx) => {
                        const estaEquipado =
                          equipado.Palas?.id === item.id ||
                          equipado.Accesorios?.id === item.id;

                        return (
                          <div
                            key={`${item.id}-${idx}`}
                            className={`fila-objeto ${estaEquipado ? "equipado" : ""}`}
                          >
                            <div>
                              <strong>{item.name}</strong>
                              <p>{item.description}</p>
                            </div>

                            {item.category === "Consumibles" ? (
                              <button
                                className="boton boton-pequeno boton-exito"
                                onClick={() => manejarTomar(idx)}
                              >
                                Tomar
                              </button>
                            ) : (
                              <button
                                className="boton boton-pequeno boton-primario"
                                disabled={estaEquipado}
                                onClick={() => onEquiparObjeto(item)}
                              >
                                {estaEquipado ? "Equipado" : "Equipar"}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Inventario;