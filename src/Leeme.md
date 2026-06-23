
# 1. Elementos de React utilizados en el Panel y su función

*Componentes:* App.jsx actúa como el contenedor principal de la aplicación, ListaDesembarques.jsx genera la estructura y encabezados de la tabla de datos, y FilaDesembarque.jsx renderiza de forma independiente cada fila con los datos de los lotes.

*Props (Propiedades):* Permiten pasar el arreglo de datos filtrados desde `App.jsx` hacia `ListaDesembarques` (`datos={datosFiltrados}`), y luego enviar cada objeto de desembarque individual desde la lista hacia `FilaDesembarque` (`lote={lote}`).

*Estado (useState):* Se crearon estados para guardar los registros de la API (`desembarques`), controlar la carga de datos (`cargando`), almacenar mensajes de error de red (`error`), y capturar en tiempo real los filtros ingresados por el usuario (`busqueda` y `filtroEstado`).

*Efectos (useEffect):* Se utilizó para controlar la petición asíncrona (`fetch`) a la API de forma automática e inmediata una sola vez, justo cuando la aplicación se monta en el navegador.

*JSX:* Es la sintaxis que combina JavaScript con HTML. Se utilizó en todos los componentes para declarar de forma declarativa la estructura visual del panel de la pesquera, permitiendo renderizar condicionalmente elementos como los mensajes de carga, las alertas de error y las filas de la tabla.

*Manejo de Eventos:* Se utilizó para capturar las interacciones del usuario en la interfaz. Específicamente, se aplicó el evento `onChange` tanto en el campo de texto de búsqueda como en el menú (`select`) de estados, actualizando inmediatamente los estados de React (`setBusqueda` y `setFiltroEstado`) a medida que el usuario interactúa, también se utilizó el efecto en las acciones "prioritarios" para que este pudiera cambiarse y demostrar que efectivamente era prioritario.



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
Implementé la estructura del bloque try/catch/finally sugerida por Copilot, incorporando la buena práctica de limpiar el estado en caso de error (setDesembarques([])) para evitar datos fantasma. Sin embargo, descarté la URL fija en el puerto 3000 para utilizar nuestra variable de entorno segura en el puerto 3001 (import.meta.env.VITE_API_URL), y no use la condicional (if (error) return...) porque rompia el diseño visual que tenía en la página.

* Ayuda con Gemini IA
Utilicé Sonar Lint y tenia muchos errores de código en ListaDesembarques.jsx y FilaDesembarque.jsx, pregunté a la IA y faltaba instalar la libreria de prop-types y definir los tipos de lista.
Se logró limpiar al 100% el codigo con la ayuda de eso.

También tuve problemas con otorgar un pedido como prioritario, ya que a pesar de apretar el boton de prioritario este no se demostraba como tal, asi que le pedi ayuda a Gemini nuevamente:
"Ya, apreto el botón de prioridad y me sale la alerta, pero cuando la cierro la fila sigue igual. ¿Cómo puedo hacer para que la fila cambie de color o le salga una estrella y la persona sepa de verdad cuál quedó prioritario?"
 
**Respuesta de la IA (Gemini):** "Para que el cambio visual sea permanente en la pantalla y no se borre al cerrar la alerta, necesitas guardar esa información en el **estado de React**. Como las filas son componentes hermanos y no pueden comunicarse entre sí, la solución es **elevar el estado** al componente común más cercano (`App.jsx`). 
Te sugiero crear un arreglo de IDs prioritarios con `const [prioritarios, setPrioritarios] = useState([])` y una función `togglePrioridad`. Luego, pasas este estado hacia abajo mediante **Props** a la lista y a las filas. Así, cada fila sabrá de forma dinámica si su ID está en la lista para pintarse con un estilo CSS especial (`.fila-prioritaria`) y renderizar condicionalmente el texto `⭐ Prioritario` en el botón.


