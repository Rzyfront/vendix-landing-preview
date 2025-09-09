import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="py-4 text-center footer">
      <Container>
        <small>Copyright &copy; Vendix {new Date().getFullYear()}</small>
      </Container>
    </footer>
  );
}

export default Footer;