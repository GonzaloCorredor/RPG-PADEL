import "./PantallaInicio.css";

const PantallaInicio = ({ onNuevaPartida, hayPartidaGuardada, onContinuar }) => {
  return (
    <div className="pantalla pantalla-inicio">
      <div className="caja-logo">
        <span className="etiqueta-logo">RPG DE PÁDEL POR TURNOS</span>
        <h1 className="titulo-juego">REACT-PADEL QUEST</h1>
        <p className="subtitulo">
          Domina la red, gestiona tu equipo y conquista la Pista Central.
        </p>
      </div>

      <div className="acciones-inicio">
        <button className="boton boton-primario boton-grande" onClick={onNuevaPartida}>
          Nueva Partida
        </button>

        {hayPartidaGuardada && (
          <button className="boton boton-secundario boton-grande" onClick={onContinuar}>
            Continuar Partida Guardada
          </button>
        )}
      </div>
    </div>
  );
};

export default PantallaInicio;