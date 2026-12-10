import { useState } from "react";
import "./Inventario.css";

const CATEGORIAS = ["Palas", "Accesorios", "Consumibles"];

export default function Inventario({
  jugador,
  inventario = [],
  equipado = {},
  onEquiparObjeto,
  onUsarConsumible,
  onCerrar,
}) {
  const [avisoVidaMaxima, setAvisoVidaMaxima] = useState(false);

  const manejarTomar = (indiceReal) => {
    if (jugador?.stats && jugador.stats.hp >= jugador.stats.maxHp) {
      setAvisoVidaMaxima(true);
      setTimeout(() => setAvisoVidaMaxima(false), 2500);
      return;
    }
    if (onUsarConsumible) {
      onUsarConsumible(indiceReal);
    }
  };

  return (
    <div className="fondo-modal-inventario">
      {avisoVidaMaxima && (
        <div className="toast-vida-maxima">
          ¡Ya tienes la vida al máximo!
        </div>
      )}

      <div className="panel-inventario">
        <div className="cabecera-inventario">
          <div>
            <h2>Paletero de {jugador?.name || "Jugador"}</h2>
            {jugador?.stats && (
              <p className="stats-inventario">
                Vida: {jugador.stats.hp}/{jugador.stats.maxHp} | Ataque:{" "}
                {jugador.stats.attack} | Defensa: {jugador.stats.defense} |
                Velocidad: {jugador.stats.speed}
              </p>
            )}
          </div>
          {onCerrar && (
            <button
              className="boton boton-pequeno boton-secundario"
              onClick={onCerrar}
            >
              Cerrar
            </button>
          )}
        </div>

        <div className="resumen-equipado">
          <div className="slot-equipado">
            <span>Pala equipada:</span>
            <strong>{equipado.Palas ? equipado.Palas.name : "Ninguna"}</strong>
          </div>
          <div className="slot-equipado">
            <span>Accesorio equipado:</span>
            <strong>
              {equipado.Accesorios ? equipado.Accesorios.name : "Ninguno"}
            </strong>
          </div>
        </div>

        {CATEGORIAS.map((categoria) => {
          const objetosCategoria = inventario
            .map((item, indiceReal) => ({ item, indiceReal }))
            .filter(({ item }) => item.category === categoria);

          return (
            <div key={categoria} className="seccion-categoria">
              <h4>{categoria}</h4>
              {objetosCategoria.length === 0 ? (
                <p className="categoria-vacia">
                  No tienes objetos en esta categoría todavía.
                </p>
              ) : (
                <div className="lista-objetos">
                  {objetosCategoria.map(({ item, indiceReal }, idx) => {
                    const estaEquipado =
                      equipado.Palas?.id === item.id ||
                      equipado.Accesorios?.id === item.id;

                    return (
                      <div
                        key={`${item.id}-${idx}`}
                        className={`fila-objeto ${
                          estaEquipado ? "equipado" : ""
                        }`}
                      >
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.description}</p>
                        </div>

                        {item.category === "Consumibles" ? (
                          <button
                            className="boton boton-pequeno boton-exito"
                            onClick={() => manejarTomar(indiceReal)}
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
  );
}