import React from 'react';
import FilaDesembarque from './FilaDesembarque';

function ListaDesembarques({ datos, prioritarios, onTogglePrioridad }) {
  return (
    <div className="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Especie</th>
            <th>Embarcación</th>
            <th>Fecha</th>
            <th>Kilos</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((lote) => (
            <FilaDesembarque 
              key={lote.id} 
              lote={lote} 
              // Le avisa a la fila si este lote en específico es prioritario o no
              esPrioritario={prioritarios.includes(lote.id)}
              onTogglePrioridad={onTogglePrioridad}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaDesembarques;