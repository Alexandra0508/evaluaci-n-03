
# 1. Elementos de React utilizados en el Panel y su función

*Componentes:* App.jsx actúa como el contenedor principal de la aplicación, ListaDesembarques.jsx genera la estructura y encabezados de la tabla de datos, y FilaDesembarque.jsx renderiza de forma independiente cada fila con los datos de los lotes.

*Props (Propiedades):* Permiten pasar el arreglo de datos filtrados desde `App.jsx` hacia `ListaDesembarques` (`datos={datosFiltrados}`), y luego enviar cada objeto de desembarque individual desde la lista hacia `FilaDesembarque` (`lote={lote}`).

*Estado (useState):* Se crearon estados para guardar los registros de la API (`desembarques`), controlar la carga de datos (`cargando`), almacenar mensajes de error de red (`error`), y capturar en tiempo real los filtros ingresados por el usuario (`busqueda` y `filtroEstado`).

*Efectos (useEffect):* Se utilizó para controlar la petición asíncrona (`fetch`) a la API de forma automática e inmediata una sola vez, justo cuando la aplicación se monta en el navegador.

*JSX:* Es la sintaxis que combina JavaScript con HTML. Se utilizó en todos los componentes para declarar de forma declarativa la estructura visual del panel de la pesquera, permitiendo renderizar condicionalmente elementos como los mensajes de carga, las alertas de error y las filas de la tabla.

*Manejo de Eventos:* Se utilizó para capturar las interacciones del usuario en la interfaz. Específicamente, se aplicó el evento `onChange` tanto en el campo de texto de búsqueda como en el menú (`select`) de estados, actualizando inmediatamente los estados de React (`setBusqueda` y `setFiltroEstado`) a medida que el usuario interactúa.



# 2. Sugerencia Recibida de GitHub Copilot

Al consultar a la IA sobre cómo capturar un error usando `fetch` y `async/await` si el servidor `json-server` se encuentra apagado, GitHub Copilot sugirió la siguiente estructura lógica de control:

```javascript
try {
  setCargando(true);
  const respuesta = await fetch('http://localhost:3000/api/datos');
  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  setDatos(datos);
  setError(null);
} catch (err) {
  setError(err.message || 'Error desconocido');
  setDatos(null); 
} finally {
  setCargando(false);
}

Justificación: Acepté e implementé la estructura del bloque try/catch/finally sugerida por Copilot, incorporando la buena práctica de limpiar el estado en caso de error (setDesembarques([])) para evitar datos fantasma. Sin embargo, descarté la URL fija en el puerto 3000 para utilizar nuestra variable de entorno segura en el puerto 3001 (import.meta.env.VITE_API_URL), y rechacé su propuesta de renderizado condicional con retornos tempranos (if (error) return...) debido a que rompía el diseño visual del encabezado corporativo de nuestra pesquera.