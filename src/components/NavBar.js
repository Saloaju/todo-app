import React, { useState } from 'react';
import { Navbar, Nav, Container, Offcanvas, Button } from 'react-bootstrap';
import '../styles/NavBar.css';

function NavBar({ isMobile, onAddClick }) {
  const [show, setShow] = useState(false);

  if (!isMobile) {
    // ── DESKTOP NAVBAR ──
    return (
      <Navbar className="navbar-dark-custom">
        <Container fluid className="px-4">
          <Navbar.Brand href="#" className="navbar-brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="36" height="36">
              <circle cx="50" cy="50" r="10" fill="#61DAFB" />
              <ellipse cx="50" cy="50" rx="47" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" />
              <ellipse cx="50" cy="50" rx="47" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(60 50 50)" />
              <ellipse cx="50" cy="50" rx="47" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(120 50 50)" />
            </svg>
          </Navbar.Brand>
          <Nav className="flex-row gap-4">
            <Nav.Link href="#" className="nav-link-custom">Tasks</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Goals</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    );
  }

  // ── MOBILE NAVBAR ──
  return (
    <>
      <Navbar className="navbar-dark-custom">
        <Container fluid className="px-3 d-flex justify-content-between align-items-center">
          <Button variant="link" className="hamburger-btn" onClick={() => setShow(true)}>
            <span className="hamburger-icon">&#9776;</span>
          </Button>
          <Button className="btn-add-goal-mobile" onClick={onAddClick}>
            ADD GOAL
          </Button>
        </Container>
      </Navbar>

      <Offcanvas show={show} onHide={() => setShow(false)} placement="top" className="offcanvas-menu">
        <Offcanvas.Header closeButton closeVariant="white" />
        <Offcanvas.Body className="d-flex flex-column align-items-center py-2">
          <Nav.Link href="#" className="nav-link-offcanvas">Tasks</Nav.Link>
          <Nav.Link href="#" className="nav-link-offcanvas">Goals</Nav.Link>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default NavBar;
