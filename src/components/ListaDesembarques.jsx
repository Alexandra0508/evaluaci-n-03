import React from 'react';
import FilaDesembarque from './FilaDesembarque';


function ListaDesembarques({ datos }) {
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
            <FilaDesembarque key={lote.id} lote={lote} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaDesembarques;