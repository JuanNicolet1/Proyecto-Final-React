import { Container, Card } from "react-bootstrap";

export default function Informacion() {
  return (
    <Container className="mt-5">
      <h2 className="mb-4 text-center">Sobre Nosotros</h2>

      <Card className="p-4 shadow-sm">
        <p>
          En <strong>Vivero Juan</strong>, somos más que un equipo; somos apasionados amantes de las plantas dedicados a embellecer tu hogar.
        </p>

        <p>
          Nuestra misión es simple: ofrecerte plantas de máxima calidad y la experiencia necesaria para que tu espacio se convierta en un oasis verde. Nos encantan las plantas de todo tipo, desde la suculenta más pequeña hasta el árbol de interior más majestuoso, y ponemos ese amor y conocimiento en cada ejemplar que seleccionamos.
        </p>

        <p>
          Nuestro compromiso: Garantizar que cada planta que llevas a casa no solo sea hermosa, sino que también esté sana y lista para prosperar. ¡Estamos aquí para ayudarte a crecer!
        </p>
      </Card>
    </Container>
  );
}
