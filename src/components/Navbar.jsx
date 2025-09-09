import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

function Navigation() {
  return (
    <Navbar expand="lg" sticky="top" className="custom-navbar">
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center">
          <img
            src="/vlogo.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="Vendix logo"
          />
          <span className="ms-2 fw-bold">Vendix</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Inicio</Nav.Link>
            <Nav.Link href="#features">Características</Nav.Link>
            <a href="mailto:quicks.dev@gmail.com?subject=Quiero%20saber%20mas%20de%20Vendix" className="nav-link">Contacto</a>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
