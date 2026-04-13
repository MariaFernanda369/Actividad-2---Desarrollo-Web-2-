import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Productos from "./pages/Productos"
import Pedidos from "./pages/Pedidos"
import PrivateRoute from "./components/PrivateRoute"

function App(){

return(

<Routes>

<Route path="/" element={<Login/>} />

<Route 
path="/dashboard" 
element={
<PrivateRoute>
<Dashboard/>
</PrivateRoute>
} 
/>

<Route 
path="/productos" 
element={
<PrivateRoute>
<Productos/>
</PrivateRoute>
} 
/>

<Route 
path="/pedidos" 
element={
<PrivateRoute>
<Pedidos/>
</PrivateRoute>
} 
/>

</Routes>

)

}

export default App