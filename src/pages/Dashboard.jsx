import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const irServicios = () => navigate("/servicios");
  return (
    <>
      <div>Dashboard</div>
      <button onClick={irServicios}>Servicios</button>
    </>
  );
}

export default Dashboard;
