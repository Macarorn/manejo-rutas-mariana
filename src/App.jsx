import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Servicios from "./pages/Servicios";
import Portafolio from "./pages/Portafolio";
import Soporte from "./pages/Soporte";
import Navbar from "./pages/Navbar";
import Proyectos from "./pages/ProyectoDetalle";

function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />}></Route>
          <Route path="/servicios" element={<Servicios />}></Route>
          <Route path="/portafolio" element={<Portafolio />}></Route>
          <Route path="/soporte" element={<Soporte />}></Route>
          <Route path="/proyectos/:codigo" element={<Proyectos />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
