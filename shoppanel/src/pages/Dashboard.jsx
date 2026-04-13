import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard(){

const user = JSON.parse(localStorage.getItem("user"));
const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

const navigate = useNavigate();

return(

<div>

<Navbar/>

<div className="container mt-5">

<div className="card shadow p-4">

<h2>Panel Principal ShopPanel</h2>

<hr/>

<h4>Bienvenido 👋</h4>

<p><strong>Usuario:</strong> {user?.username}</p>
<p><strong>Nombre:</strong> {user?.firstName} {user?.lastName}</p>
<p><strong>Email:</strong> {user?.email}</p>

<hr/>

<h5>Resumen del Sistema</h5>

<p>📦 Pedidos creados: <strong>{pedidos.length}</strong></p>

<button 
className="btn btn-primary mt-3"
onClick={()=>navigate("/productos")}
>
Ver Productos
</button>

<button 
className="btn btn-warning mt-3 ms-2"
onClick={()=>navigate("/pedidos")}
>
Ver Pedidos
</button>

<button 
className="btn btn-danger mt-3 ms-2"
onClick={()=>{
localStorage.removeItem("user");
navigate("/");
}}
>
Cerrar Sesión
</button>

</div>

</div>

</div>

)

}

export default Dashboard