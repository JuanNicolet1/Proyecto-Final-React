import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import ListaCarrito from './ListaCarrito';

const ListaCarro = () => {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("carrito")) || [];
    setLista(data);
    setLoading(false);
  }, []);

  const sumarTotal = () => {
    let total = 0;
    lista.forEach(costo => {
      total += costo.precio * costo.cantidad;
    });
    
    return total;
  };

  const handleEliminarProducto = (product) => {
    const carrito = lista.filter(item => item.id !== product.id);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    setLista(carrito);
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
   <>
    <Row>
      
        {lista.map((product) => (
          <Col md={4} key={product.id} className="mb-4">
            <ListaCarrito product={product} eliminarProducto={handleEliminarProducto} sumarTotal={sumarTotal} />
          </Col>
        ))
        }
    </Row>
  
   </>
    
  );
};

export default ListaCarro;
