import { Container, Row, Col, Card, Button } from "react-bootstrap";
import ListaCarro from "../components/ListaCarro";

export default function Carrito() {
  const nombre = localStorage.getItem("nombre");

  return (
    <Container className="mt-5 pt-5">
      <Row className="justify-content-center mb-4 text-center">
        <Col md={8}>
          <h1 className="fw-bold text-success">🛒 Carrito de Compras</h1>
          <p className="text-muted">
            {nombre ? `${nombre}, estas son tus plantas seleccionadas` : "Estas son tus plantas seleccionadas 🌱"}
          </p>
        </Col>
      </Row>

      <Card className="shadow-sm border-0 p-4 mb-4">
        <Card.Body>
          <ListaCarro />
        </Card.Body>
      </Card>

      <Row className="justify-content-center">
        <Col md="auto">
          <Button variant="success" size="lg">
            Finalizar compra
          </Button>
        </Col>
      </Row>
    </Container>
  );
}
