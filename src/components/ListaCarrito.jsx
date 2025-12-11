import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ListaCarrito = ({ product, eliminarProducto }) => {
  return (
    <Card className="d-flex flex-row mb-3 shadow-sm" style={{ minHeight: '200px', alignItems: 'center' }}>
      
      {/* Imagen */}
      <div style={{  }}>
        <Card.Img
          src={product.imagen}
          alt={product.nombre}
          style={{ }}
        />
      </div>

      {/* Contenido */}
      <div>
      <Card.Body style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Card.Title>{product.nombre}</Card.Title>
        <Card.Text className="text-success fw-bold">${product.precio}</Card.Text>
        <Card.Text>Cantidad: {product.cantidad}</Card.Text>
        <Button variant="danger" size="sm" onClick={() => eliminarProducto(product)}>
          Eliminar
        </Button>
      </Card.Body>
      </div>
      
    </Card>
  );
};

export default ListaCarrito;
