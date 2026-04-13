import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Pedidos(){

const [pedidos, setPedidos] = useState([]);

useEffect(()=>{

const pedidosGuardados = JSON.parse(localStorage.getItem("pedidos")) || [];
setPedidos(pedidosGuardados);

},[])

const cambiarEstado = (id) => {

const nuevosPedidos = pedidos.map((pedido)=>{

if(pedido.id === id){

return {
...pedido,
estado: "Completado"
}

}

return pedido;

})

setPedidos(nuevosPedidos);
localStorage.setItem("pedidos", JSON.stringify(nuevosPedidos));

}

return(

<div>

<Navbar/>

<div className="container mt-5">

<h2>Lista de Pedidos</h2>

<div className="card shadow p-3">

<table className="table table-hover">

<thead className="table-dark">

<tr>
<th>Producto</th>
<th>Precio</th>
<th>Estado</th>
<th>Acción</th>
</tr>

</thead>

<tbody>

{pedidos.map((pedido)=>(

<tr key={pedido.id}>

<td>{pedido.producto}</td>
<td>${pedido.precio}</td>
<td>

<span className={`badge ${
pedido.estado === "Pendiente" 
? "bg-warning text-dark" 
: "bg-success"
}`}>
{pedido.estado}
</span>

</td>

<td>

<button
className="btn btn-success btn-sm"
onClick={()=>cambiarEstado(pedido.id)}
>
Completar
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

</div>

)

}

export default Pedidos