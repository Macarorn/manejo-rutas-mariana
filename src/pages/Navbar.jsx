import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <h1>NavBar</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/servicios">Servicios</Link>
          </li>
          <li>
            <Link to="/portafolio">Portafolio</Link>
          </li>
          <li>
            <Link to="/soporte">Soporte</Link>
          </li>
          <li>
            <Link to="/proyectos/2005">Proyectos</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
