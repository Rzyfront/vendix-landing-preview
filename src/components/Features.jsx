import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function Features() {
  return (
    <Container id="features" className="py-5">
      <h2 className="text-center mb-4">Una Plataforma, Infinitas Posibilidades</h2>
      <Row>
        <Col md={4}>
          <Card className="text-center p-3 mb-3" style={{ borderColor: 'var(--border-color)' }}>
            <Card.Body>
              <Card.Title className="text-secondary">Comercio Unificado y Sin Límites</Card.Title>
              <Card.Text>
                Gestiona tus ventas en línea y en tu tienda física desde un solo lugar. Vendix te da el poder de escalar tu negocio sin complicaciones.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center p-3 mb-3" style={{ borderColor: 'var(--border-color)' }}>
            <Card.Body>
              <Card.Title className="text-secondary">Tu Marca, Tu Plataforma</Card.Title>
              <Card.Text>
                Con nuestra funcionalidad de 'marca blanca', Vendix se convierte en una extensión de tu identidad. Personaliza la interfaz, el logo y el dominio para ofrecer una experiencia 100% tuya.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center p-3 mb-3" style={{ borderColor: 'var(--border-color)' }}>
            <Card.Body>
              <Card.Title className="text-secondary">Seguridad Inquebrantable</Card.Title>
              <Card.Text>
                Construido sobre una arquitectura de seguridad robusta, Vendix protege tus datos, los de tus clientes y tus transacciones. Tu confianza es nuestra prioridad.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Features;
