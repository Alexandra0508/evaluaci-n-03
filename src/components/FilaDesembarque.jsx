import React from 'react';


function FilaDesembarque({ lote }) {
  return (
    <tr>
      <td>{lote.id}</td>
      <td>{lote.especie}</td>
      <td>{lote.embarcacion}</td>
      <td>{lote.fecha}</td>
      <td>{lote.kilos.toLocaleString('es-CL')} kg</td>
      <td>
        <span className={`estado-${lote.estado}`}>
          {lote.estado.toUpperCase()}
        </span>
      </td>
      <td>
        <button className="btn-prioridad">Prioritario</button>
      </td>
    </tr>
  );
}

export default FilaDesembarque;
