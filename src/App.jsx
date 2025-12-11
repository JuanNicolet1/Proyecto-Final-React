import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RutaProtegida from './components/RutasProtegidas';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './paginas/Home';
import Login from './paginas/Login';
import Informacion from './paginas/Informacion';
import Carrito from './paginas/Carrito';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  return (
      <BrowserRouter>
        <Header />
        <br />
        <br />
        <br />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/productos' element={
            <RutaProtegida><ProductList /></RutaProtegida>} />
          <Route path='/carrito' element={
            <RutaProtegida><Carrito /></RutaProtegida>} />
          <Route
            path='/informacion'
            element={
              <RutaProtegida>
                <Informacion />
              </RutaProtegida>
            }
          />
        </Routes>
        <Footer />
      </BrowserRouter>
  );
}

export default App;

