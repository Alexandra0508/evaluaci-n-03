import { useState, useEffect } from 'react'
import './App.css'
import ListaDesembarques from './components/ListaDesembarques'

function App() {
  const [desembarques, setDesembarques] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [prioritarios, setPrioritarios] = useState([]);

  useEffect(() => {
    const obtenerDesembarques = async () => {
      try {
        const url = import.meta.env.VITE_API_URL || 'http://localhost:3001/desembarques'; 
        
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) {
          throw new Error('No se pudo conectar con el servicio de datos de la pesquera.');
        }
        
        const datosEnJson = await respuesta.json();
        setDesembarques(datosEnJson);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerDesembarques();
  }, []);


  const datosFiltrados = desembarques.filter((lote) => {
    const coincideBusqueda = 
      lote.especie.toLowerCase().includes(busqueda.toLowerCase()) ||
      lote.embarcacion.toLowerCase().includes(busqueda.toLowerCase());

    const coincideEstado = filtroEstado === '' || lote.estado === filtroEstado;

    return coincideBusqueda && coincideEstado;
  });

  const togglePrioridad = (id) => {
  if (prioritarios.includes(id)) {
    // Si ya era prioritario, lo quita de la lista
    setPrioritarios(prioritarios.filter(pId => pId !== id));
  } else {
    // Si no estaba, lo agrega a la lista
    setPrioritarios([...prioritarios, id]);
  }
};

  return (
    <div className="container">
      <header>
        <h1>Pesquera Talcahuano Sur SpA</h1>
        <p>Panel de Control de Desembarques Diarios</p>
      </header>

      <main>
        <div className="card">
          {cargando && <p className="mensaje cargando"> Cargando registros de desembarque...</p>}
          
          {error && <p className="mensaje error">❌ Error: {error}. Asegúrate de que json-server esté corriendo en el puerto 3001.</p>}
 
          {!cargando && !error && (
            <>
              <div className="filtros-contenedor">
                <input 
                  type="text" 
                  placeholder="Buscar por especie o embarcación..." 
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="input-busqueda"
                />
                
                <select 
                  value={filtroEstado} 
                  onChange={(e) => setFiltroEstado(e.target.value)}
                  className="select-filtro"
                >
                  <option value="">Todos los estados</option>
                  <option value="pendiente">Pendiente</option>
                  <option value="procesado">Procesado</option>
                  <option value="rechazado">Rechazado</option>
                </select>
              </div>

              <h3>Lotes Registrados en Sistema ({datosFiltrados.length})</h3>
              
              <ListaDesembarques 
              datos={datosFiltrados} 
              prioritarios={prioritarios} 
              onTogglePrioridad={togglePrioridad} 
              />
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
