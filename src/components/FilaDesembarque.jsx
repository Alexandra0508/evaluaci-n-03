import React from 'react';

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

export default FilaDesembarque;
