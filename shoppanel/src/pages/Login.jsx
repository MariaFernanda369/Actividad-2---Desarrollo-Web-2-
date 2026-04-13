import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = async (e) => {

e.preventDefault();

try{

const response = await fetch('https://dummyjson.com/auth/login?delay=1000', {

method:'POST',
headers:{
'Content-Type':'application/json'
},

body: JSON.stringify({
username,
password
})

});

const data = await response.json();

console.log("RESPUESTA:", data);

if(response.ok){

alert("Login correcto");
localStorage.setItem("user", JSON.stringify(data));

// Redirigir al dashboard
navigate("/dashboard");

}else{

alert("Usuario incorrecto");

}

}catch(error){

console.log(error);

}

};

return(

<div className="container mt-5">

<h2 className="text-center">ShopPanel Login</h2>

<form onSubmit={handleLogin}>

<input
type="text"
className="form-control mb-3"
placeholder="Usuario"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
className="form-control mb-3"
placeholder="Contraseña"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="btn btn-primary"
type="submit"
>
Ingresar
</button>

</form>

</div>

)

}

export default Login