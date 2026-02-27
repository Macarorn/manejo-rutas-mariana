import React from 'react'
import { useParams } from 'react-router-dom';

function ProyectoDetalle() {
  const {codigo} = useParams()
  return (
    <div>
      <p>Proyecto Detalle</p>
      <p>El codigo es {codigo}</p>
    </div>
  );
}

export default ProyectoDetalle