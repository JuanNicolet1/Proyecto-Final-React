import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import aprendizaje from '../assets/aprendizaje.png';
import garantia from '../assets/garantia.png';
import asesoramiento from '../assets/asesoramiento.png';


export default function Home() {
    const nombre = localStorage.getItem('nombre');
    return(
        <Container style={{ paddingTop: '80px' }}>
            <h1>Bienvenido {nombre}</h1>
            <br />
            <h3>Descubre la gran variedad de plantas que tenemos en nuestra tienda</h3>
            <br />
            <h2>También te ofrecemos</h2>
            <Card className='d-flex flex-column align-items-center mb-4 mt-4'>
            <Row>
                <Col>
                <Card.Img  variant="top"
                    src={asesoramiento}
                    className="card-img-top img-fluid" 
                    style={{ height: '200px', objectFit: 'contain' }}
                />
                </Col>

                <Col>
                <Card.Body>
                    <Card.Title>Asesoramiento personalizado</Card.Title>
                    <Card.Text>
                    Nuestro equipo de expertos está disponible para ayudarte a elegir las plantas perfectas para tu hogar o jardín.
                    </Card.Text>
                </Card.Body>
                </Col>
            </Row>
            </Card>
            <Card className='d-flex flex-column align-items-center mb-4'>
            <Row>
                <Col>
                <Card.Img  variant="top"
                    src={aprendizaje}
                    className="card-img-top img-fluid" 
                    style={{ height: '200px', objectFit: 'contain' }}
                />
                </Col>

                <Col>
                <Card.Body>
                    <Card.Title>Aprendizaje y cuidados</Card.Title>
                    <Card.Text>
                    Sabrás exactamente cómo cuidar y mantener tus plantas en buen estado. Te proporcionaremos guías sencillas y consejos específicos para cada especie
                    </Card.Text>
                </Card.Body>
                </Col>
            </Row>
            </Card>
            <Card className='d-flex flex-column align-items-center mb-4'>
            <Row>
                <Col>
                <Card.Img  variant="top"
                    src={garantia}
                    className="card-img-top img-fluid" 
                    style={{ height: '200px', objectFit: 'contain' }}
                />
                </Col>

                <Col>
                <Card.Body>
                    <Card.Title>Garantía de Adaptación</Card.Title>
                    <Card.Text>
                    Si tu planta presenta problemas iniciales, te ofrecemos soporte y soluciones. Nos aseguramos de que tu experiencia de compra sea satisfactoria.
                    </Card.Text>
                </Card.Body>
                </Col>
            </Row>
            </Card>
        </Container>
    )
}