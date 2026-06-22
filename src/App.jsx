import { useState } from 'react'
import './App.css'
import ListaDesembarques from './components/ListaDesembarques'

function App() {
  const [desembarques, setDesembarques] = useState([
    { "id": 1,  "especie": "Jurel",     "embarcacion": "Don Lorenzo",   "fecha": "2026-06-15", "kilos": 12450, "estado": "procesado" },
    { "id": 2,  "especie": "Merluza",   "embarcacion": "Mar de Chile",  "fecha": "2026-06-15", "kilos": 8300,  "estado": "pendiente" },
    { "id": 3,  "especie": "Sardina",   "embarcacion": "Estrella Sur",  "fecha": "2026-06-16", "kilos": 21500, "estado": "procesado" },
    { "id": 4,  "especie": "Anchoveta", "embarcacion": "Pelícano II",   "fecha": "2026-06-16", "kilos": 17800, "estado": "rechazado" },
    { "id": 5,  "especie": "Reineta",   "embarcacion": "Don Lorenzo",   "fecha": "2026-06-16", "kilos": 4600,  "estado": "pendiente" },
    { "id": 6,  "especie": "Jurel",     "embarcacion": "Caleta Norte",  "fecha": "2026-06-17", "kilos": 15200, "estado": "procesado" },
    { "id": 7,  "especie": "Merluza",   "embarcacion": "Mar de Chile",  "fecha": "2026-06-17", "kilos": 9100,  "estado": "pendiente" },
    { "id": 8,  "especie": "Sardina",   "embarcacion": "Estrella Sur",  "fecha": "2026-06-17", "kilos": 19850, "estado": "procesado" },
    { "id": 9,  "especie": "Anchoveta", "embarcacion": "Pelícano II",   "fecha": "2026-06-18", "kilos": 16400, "estado": "rechazado" },
    { "id": 10, "especie": "Reineta",   "embarcacion": "Caleta Norte",  "fecha": "2026-06-18", "kilos": 5200,  "estado": "procesado" },
    { "id": 11, "especie": "Jurel",     "embarcacion": "Don Lorenzo",   "fecha": "2026-06-18", "kilos": 13750, "estado": "pendiente" },
    { "id": 12, "especie": "Merluza",   "embarcacion": "Mar de Chile",  "fecha": "2026-06-19", "kilos": 7600,  "estado": "rechazado" }  
  ]);

  return (
    <div className="container">
      <header>
        <h1>Pesquera Talcahuano Sur SpA</h1>
        <p>Panel de Control de Desembarques Diarios</p>
      </header>

      <main>
        <div className="card">
          <h3>Lotes Registrados</h3>
          <ListaDesembarques datos={desembarques} />
        </div>
      </main>
    </div>
  )
}

export default App

