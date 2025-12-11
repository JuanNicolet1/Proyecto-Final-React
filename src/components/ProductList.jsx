import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://68f025c30b966ad5003207b9.mockapi.io/productos')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  const handleAgregarAlCarrito = (product) => {
    const carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];
    let chequeo = carritoActual.find(item => item.id === product.id);
    if (chequeo) {
      chequeo.cantidad += 1;
    } else{
      product.cantidad = 1;
    carritoActual.push(product);
    }
    localStorage.setItem("carrito", JSON.stringify(carritoActual));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Row>
      {products.map((product) => (
        <Col md={4} key={product.id} className="mb-4">
          <ProductCard product={product} agregarAlCarrito={handleAgregarAlCarrito} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
