import { useNavigate } from "react-router-dom";

function Navbar(){

const navigate = useNavigate();

return(

<nav className="navbar navbar-dark bg-dark navbar-expand-lg">

<div className="container">

<a className="navbar-brand" href="#">
ShopPanel
</a>

<div>

<button 
className="btn btn-outline-light me-2"
onClick={()=>navigate("/dashboard")}
>
Dashboard
</button>

<button 
className="btn btn-outline-light me-2"
onClick={()=>navigate("/productos")}
>
Productos
</button>

<button 
className="btn btn-outline-light me-2"
onClick={()=>navigate("/pedidos")}
>
Pedidos
</button>

<button 
className="btn btn-danger"
onClick={()=>{
localStorage.removeItem("user");
navigate("/");
}}
>
Salir
</button>

</div>

</div>

</nav>

)

}

export default Navbar