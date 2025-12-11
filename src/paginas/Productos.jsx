import { Container } from "react-bootstrap";
import Header from "../components/Header";
import ProductList from "../components/ProductList";

export default function Home() {
    const nombre = localStorage.getItem('nombre');
    return(
        <Container className="mt-5">

            <ProductList/>
        </Container>
    )
}