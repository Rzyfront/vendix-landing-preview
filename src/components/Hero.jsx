import React from 'react';
import { Container, Button } from 'react-bootstrap';

function Hero() {
  return (
    <Container fluid className="p-5 mb-4 bg-transparent rounded-3 text-center">
      <Container>
        <h1 className="display-4 fw-bold">El Futuro del Comercio, Unificado.</h1>
        <p className="fs-4">Desde tu tienda física hasta tu imperio online, Vendix integra todas tus operaciones en una plataforma potente y segura, diseñada para crecer contigo.</p>
        <Button variant="primary" size="lg">
          Descubre el Poder de Vendix
        </Button>
      </Container>
    </Container>
  );
}

export default Hero;
