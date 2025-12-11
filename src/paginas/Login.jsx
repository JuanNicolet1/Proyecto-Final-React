import { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";

export default function Login() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [edad, setEdad] = useState(0);

  const subir = (e) => {
    e.preventDefault();
    localStorage.setItem("nombre", nombre);
    localStorage.setItem("auth", "true");
    setNombre("");
    setEmail("");
    setPassword("");
    setEdad(0);
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Card style={{ width: "400px" }} className="shadow-lg p-4">
        <Card.Body>
          <h3 className="text-center mb-4">Iniciar Sesión</h3>

          <Form onSubmit={subir}>
            <Form.Group className="mb-3" controlId="formNombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formEdad">
              <Form.Label>Edad</Form.Label>
              <Form.Control
                type="number"
                placeholder="Tu edad"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
              />
            </Form.Group>

            <div className="d-grid">
              <Button variant="success" type="submit">
                Ingresar
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
