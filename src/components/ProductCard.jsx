import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ProductCard = ({ product, agregarAlCarrito }) => {
  
  return (
    <Card className="h-100 d-flex flex-column">
      <Card.Img
        variant="top"
        src={product.imagen}
        alt={product.nombre}
        className="card-img-top img-fluid" 
        style={{ height: '200px', objectFit: 'contain' }}
      />

      
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.nombre}</Card.Title>
        <Card.Text>
          <strong>${product.precio}</strong>
        </Card.Text>
        <Button variant="success" onClick={() => agregarAlCarrito(product)}>
          Agregar al carrito
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;