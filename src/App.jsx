import { useState, useEffect } from "react";
import "./App.css";
import objetosDatos from "./data/objetos.json";
import dialogosDatos from "./data/dialogos.json";
import rivalesDatos from "./data/rivales.json";

import PantallaInicio from "./components/PantallaInicio/PantallaInicio";
import SeleccionPersonaje from "./components/SeleccionPersonaje/SeleccionPersonaje";
import PantallaExploracion from "./components/PantallaExporacion/PantallaExploracion";
import Dialogo from "./components/Dialogo/Dialogo";
import Inventario from "./components/Inventario/Inventario";
import PantallaCombate from "./components/PantallaCombate/PantallaCombate";

const CLAVE_GUARDADO = "rpg-padel-save";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [jugador, setJugador] = useState(null);
  const [idLocalizacion, setIdLocalizacion] = useState("recepcion");
  const [inventario, setInventario] = useState([]);
  const [equipado, setEquipado] = useState({ Palas: null, Accesorios: null });
  const [decisiones, setDecisiones] = useState({});
  const [localizacionesSaqueadas, setLocalizacionesSaqueadas] = useState([]);
  const [rivalesDerrotados, setRivalesDerrotados] = useState([]);

  const [idDialogoActivo, setIdDialogoActivo] = useState(null);
  const [rivalActivo, setRivalActivo] = useState(null);
  const [mostrarInventario, setMostrarInventario] = useState(false);
  const [notificacion, setNotificacion] = useState(null);
  const [hayPartidaGuardada, setHayPartidaGuardada] = useState(false);

  useEffect(() => {
    const guardada = localStorage.getItem(CLAVE_GUARDADO);
    if (guardada) setHayPartidaGuardada(true);
  }, []);

  useEffect(() => {
    if (jugador && pantalla !== "inicio") {
      const datosGuardar = {
        jugador,
        idLocalizacion,
        inventario,
        equipado,
        decisiones,
        localizacionesSaqueadas,
        rivalesDerrotados,
      };
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(datosGuardar));
      setHayPartidaGuardada(true);
    }
  }, [
    jugador,
    idLocalizacion,
    inventario,
    equipado,
    decisiones,
    localizacionesSaqueadas,
    rivalesDerrotados,
    pantalla,
  ]);

  const mostrarAviso = (mensaje) => {
    setNotificacion(mensaje);
    setTimeout(() => setNotificacion(null), 3200);
  };

  const obtenerEstadisticasTotales = () => {
    if (!jugador) return null;
    const bonusPala = equipado.Palas?.bonus || { attack: 0, defense: 0, speed: 0 };
    const bonusAcc = equipado.Accesorios?.bonus || { attack: 0, defense: 0, speed: 0 };

    return {
      hp: jugador.stats.hp,
      maxHp: jugador.stats.maxHp,
      attack: jugador.stats.attack + bonusPala.attack + bonusAcc.attack,
      defense: jugador.stats.defense + bonusPala.defense + bonusAcc.defense,
      speed: jugador.stats.speed + bonusPala.speed + bonusAcc.speed,
    };
  };

  const iniciarNuevaPartida = () => {
    setJugador(null);
    setIdLocalizacion("recepcion");
    setInventario([]);
    setEquipado({ Palas: null, Accesorios: null });
    setDecisiones({});
    setLocalizacionesSaqueadas([]);
    setRivalesDerrotados([]);
    setPantalla("seleccion");
  };

  const continuarPartida = () => {
    const raw = localStorage.getItem(CLAVE_GUARDADO);
    if (!raw) return;
    const datos = JSON.parse(raw);
    setJugador(datos.jugador);
    setIdLocalizacion(datos.idLocalizacion);
    setInventario(datos.inventario);
    setEquipado(datos.equipado);
    setDecisiones(datos.decisiones);
    setLocalizacionesSaqueadas(datos.localizacionesSaqueadas);
    setRivalesDerrotados(datos.rivalesDerrotados);
    setPantalla("exploracion");
    mostrarAviso("Partida cargada correctamente.");
  };

  const crearJugador = (nombre, claseElegida) => {
    setJugador({
      name: nombre,
      className: claseElegida.name,
      special: claseElegida.special,
      stats: { ...claseElegida.stats },
    });
    setPantalla("exploracion");
    mostrarAviso(`Bienvenido al club, ${nombre}.`);
  };

  const entregarObjetoPorId = (idObjeto) => {
    const objeto = objetosDatos.find((i) => i.id === idObjeto);
    if (objeto) {
      setInventario((prev) => [...prev, objeto]);
      mostrarAviso(`Objeto obtenido: ${objeto.name}`);
    }
  };

  const manejarOpcionDialogo = (opcion) => {
    if (opcion.setFlag) {
      setDecisiones((prev) => ({ ...prev, [opcion.setFlag]: true }));
    }
    if (opcion.rewardItemId) {
      entregarObjetoPorId(opcion.rewardItemId);
    }
    if (opcion.statBoost) {
      setJugador((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          attack: prev.stats.attack + (opcion.statBoost.attack || 0),
          defense: prev.stats.defense + (opcion.statBoost.defense || 0),
          speed: prev.stats.speed + (opcion.statBoost.speed || 0),
        },
      }));
      mostrarAviso("Tus estadísticas han mejorado.");
    }
  };

  const cerrarDialogo = (idRivalCombate) => {
    setIdDialogoActivo(null);
    if (idRivalCombate) {
      if (!equipado.Palas) {
        mostrarAviso(
          "¡Necesitas una pala equipada para jugar! Cógela en Vestuarios y equípala en tu Paletero."
        );
        return;
      }
      const rival = rivalesDatos.find((e) => e.id === idRivalCombate);
      setRivalActivo(rival);
      setPantalla("combate");
    }
  };

  const obtenerPalaPorJugador = (datosJugador) => {
    const clase = (datosJugador?.className || "").toLowerCase();

    // 1. Perfil de control / colocación
    if (clase.includes("control") || clase.includes("táctic") || clase.includes("tactic")) {
      return "pala_control";
    }

    // 2. Perfil ofensivo / rematador / pegador
    if (
      clase.includes("potencia") ||
      clase.includes("pegador") ||
      clase.includes("ataque") ||
      clase.includes("ofensiv") ||
      clase.includes("remat")
    ) {
      return "pala_potencia";
    }

    // 3. Tercer perfil (velocidad / agilidad / defensivo / contraataque)
    return "pala_polivalente";
  };

  const recogerObjetoLocalizacion = (localizacion) => {
    if (!localizacion.lootItemId || localizacionesSaqueadas.includes(localizacion.id)) return;

    const idObjetoAEntregar =
      localizacion.id === "vestuarios" && jugador
        ? obtenerPalaPorJugador(jugador)
        : localizacion.lootItemId;

    setLocalizacionesSaqueadas((prev) => [...prev, localizacion.id]);
    entregarObjetoPorId(idObjetoAEntregar);
  };

  const equiparObjeto = (objeto) => {
    setEquipado((prev) => ({
      ...prev,
      [objeto.category]: objeto,
    }));
    mostrarAviso(`Has equipado: ${objeto.name}`);
  };

  const usarConsumible = (indiceInventario) => {
    const objeto = inventario[indiceInventario];
    if (!objeto || !objeto.heal) return;

    const cambioVelocidad = objeto.speed || 0;

    setJugador((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        hp: Math.min(prev.stats.maxHp, prev.stats.hp + objeto.heal),
        speed: Math.max(1, prev.stats.speed + cambioVelocidad),
      },
    }));

    setInventario((prev) => prev.filter((_, idx) => idx !== indiceInventario));

    if (cambioVelocidad < 0) {
      mostrarAviso(
        `Tomaste ${objeto.name}: +${objeto.heal} Vida y ${cambioVelocidad} Velocidad.`
      );
    } else {
      mostrarAviso(`Recuperaste +${objeto.heal} de resistencia.`);
    }
  };

  const abandonarCombate = () => {
    setRivalActivo(null);
    setPantalla("exploracion");
    mostrarAviso("Has abandonado el partido.");
  };

  const finalizarCombate = (resultado, datosRival) => {
    if (resultado === "victory") {
      if (!rivalesDerrotados.includes(datosRival.id)) {
        setRivalesDerrotados((prev) => [...prev, datosRival.id]);
      }
      if (datosRival.rewardItemId) {
        entregarObjetoPorId(datosRival.rewardItemId);
      }
    } else {
      setJugador((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          hp: Math.max(Math.round(prev.stats.maxHp * 0.5), prev.stats.hp),
        },
      }));
    }
    setRivalActivo(null);
    setPantalla("exploracion");
  };

  const estadisticasTotales = obtenerEstadisticasTotales();

  return (
    <div className="contenedor-app">
      {jugador && (pantalla === "exploracion" || pantalla === "combate") && (
        <header className="barra-hud">
          <div className="hud-jugador">
            <span>
              <strong>{jugador.name}</strong>
            </span>
            <span className="hud-vida">
              HP: {estadisticasTotales.hp}
            </span>
            <span className="hud-mini-estadisticas">
              ATQ: {estadisticasTotales.attack} | DEF: {estadisticasTotales.defense} | VEL: {estadisticasTotales.speed}
            </span>
          </div>

          <div className="hud-acciones">
            <button
              className="boton boton-pequeno boton-acento"
              onClick={() => setMostrarInventario(true)}
            >
              Paletero ({inventario.length})
            </button>
            {pantalla === "exploracion" && (
              <button
                className="boton boton-pequeno boton-secundario"
                onClick={() => setPantalla("inicio")}
              >
                Menú
              </button>
            )}
          </div>
        </header>
      )}

      {notificacion && <div className="aviso-flotante">{notificacion}</div>}

      {pantalla === "inicio" && (
        <PantallaInicio
          onNuevaPartida={iniciarNuevaPartida}
          hayPartidaGuardada={hayPartidaGuardada}
          onContinuar={continuarPartida}
        />
      )}

      {pantalla === "seleccion" && (
        <SeleccionPersonaje
          onConfirmar={crearJugador}
          onVolver={() => setPantalla("inicio")}
        />
      )}

      {pantalla === "exploracion" && (
        <PantallaExploracion
          idLocalizacionActual={idLocalizacion}
          onMover={setIdLocalizacion}
          onAbrirDialogo={setIdDialogoActivo}
          onRecogerObjeto={recogerObjetoLocalizacion}
          localizacionesSaqueadas={localizacionesSaqueadas}
          rivalesDerrotados={rivalesDerrotados}
        />
      )}

      {pantalla === "combate" && rivalActivo && (
        <PantallaCombate
          jugador={jugador}
          estadisticasTotales={estadisticasTotales}
          datosRival={rivalActivo}
          onActualizarVidaJugador={(nuevaVida) =>
            setJugador((prev) => ({
              ...prev,
              stats: { ...prev.stats, hp: nuevaVida },
            }))
          }
          onFinCombate={finalizarCombate}
          onAbandonar={abandonarCombate}
        />
      )}

      {idDialogoActivo && (
        <Dialogo
          dialogo={dialogosDatos[idDialogoActivo]}
          decisiones={decisiones}
          onElegirOpcion={manejarOpcionDialogo}
          onCerrar={cerrarDialogo}
        />
      )}

      {mostrarInventario && jugador && (
        <Inventario
          jugador={jugador}
          estadisticasTotales={estadisticasTotales}
          inventario={inventario}
          equipado={equipado}
          onEquiparObjeto={equiparObjeto}
          onUsarConsumible={usarConsumible}
          onCerrar={() => setMostrarInventario(false)}
        />
      )}
    </div>
  );
}

export default App;