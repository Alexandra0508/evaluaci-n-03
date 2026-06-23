import React from 'react';
import PropTypes from 'prop-types';

function FilaDesembarque({ lote, esPrioritario, onTogglePrioridad }) {
  return (
    <tr className={esPrioritario ? 'fila-prioritaria' : ''}>
      <td>{lote.id}</td>
      <td>{lote.especie}</td>
      <td>{lote.embarcacion}</td>
      <td>{lote.fecha}</td>
      <td>{lote.kilos.toLocaleString('es-CL')} kg</td>
      <td>
        <span className={`estado-${lote.estado.toLowerCase()}`}>
          {lote.estado.toUpperCase()}
        </span>
      </td>
      <td>
        {/* El botón cambia de estilo y texto dinámicamente si está seleccionado */}
        <button 
          className={esPrioritario ? 'btn-prioridad activo' : 'btn-prioridad'} 
          onClick={() => onTogglePrioridad(lote.id)}
        >
          {esPrioritario ? '⭐ Prioritario' : 'Prioritario'}
        </button>
      </td>
    </tr>
  );
}
FilaDesembarque.propTypes = {
  lote: PropTypes.shape({
    id: PropTypes.number.isRequired,
    especie: PropTypes.string.isRequired,
    embarcacion: PropTypes.string.isRequired,
    fecha: PropTypes.string.isRequired,
    kilos: PropTypes.number.isRequired,
    estado: PropTypes.string.isRequired,
  }).isRequired,
  esPrioritario: PropTypes.bool.isRequired,
  onTogglePrioridad: PropTypes.func.isRequired,
};
export default FilaDesembarque;
