import { useNavigate } from "react-router-dom";

function Servicios() {
  const navigate = useNavigate();
  const irDasboard = () => navigate("/");
  return (
    <div>
      <p>Servicios</p>
      <button onClick={irDasboard}>Dashboard</button>
    </div>
  );
}

export default Servicios;
