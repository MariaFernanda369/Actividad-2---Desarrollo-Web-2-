import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Productos(){

const [productos, setProductos] = useState([]);

useEffect(()=>{

fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(data => setProductos(data.products))

},[])

const crearPedido = (producto) => {

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

pedidos.push({
id: Date.now(),
producto: producto.title,
precio: producto.price,
estado: "Pendiente"
});

localStorage.setItem("pedidos", JSON.stringify(pedidos));

alert("Pedido creado");

}

return(

<div>

<Navbar/>

<div className="container mt-5">

<h2>Lista de Productos</h2>

<div className="row">

{productos.map((producto)=>(

<div className="col-md-4 mb-3" key={producto.id}>

<div className="card h-100 shadow">

<img 
src={producto.thumbnail}
className="card-img-top"
style={{height:"200px", objectFit:"cover"}}
/>

<div className="card-body">

<h5>{producto.title}</h5>
<p><strong>Precio:</strong> ${producto.price}</p>

<button
className="btn btn-success"
onClick={()=>crearPedido(producto)}
>
Crear Pedido
</button>

</div>

</div>

</div>

))}

</div>

</div>

</div>

)

}

export default Productos