import React, { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import GoalForm from './components/GoalForm';
import GoalList from './components/GoalList';
import { Container, Row, Col, Modal } from 'react-bootstrap';

function App() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: 'Proyecto de Curso de desarrollo web',
      description: 'Elaborar una aplicación web responsive en la que se pueda llevar control de mis metas y tareas personales',
      dueDate: '31/05/2024',
    },
    {
      id: 2,
      name: 'Terminar de leer libro',
      description: 'Finalizar mi libro de react.',
      dueDate: '31/05/2024',
    },
    {
      id: 3,
      name: 'Subir Actividad 1',
      description: 'Responder el test en el GES correspondiente a la actividad 1',
      dueDate: '31/05/2024',
    },
    {
      id: 4,
      name: 'Contestar test relacionado a la actividad 1',
      description: 'Ingresar al GES y responder test relacionado a la actividad 1.',
      dueDate: '31/05/2024',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const addGoal = (goal) => {
    setGoals([...goals, { ...goal, id: Date.now() }]);
    setShowModal(false);
  };

  const removeGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <div>
      <NavBar isMobile={isMobile} onAddClick={() => setShowModal(true)} />

      {isMobile ? (
        /* ── MOBILE: solo lista, el form abre en modal ── */
        <div className="mobile-layout px-3 py-3">
          <GoalList goals={goals} onRemove={removeGoal} />
        </div>
      ) : (
        /* ── DESKTOP: form izquierda | lista derecha ── */
        <Container fluid className="desktop-layout px-5 py-4">
          <Row>
            <Col md={4}>
              <GoalForm onAdd={addGoal} />
            </Col>
            <Col md={8}>
              <GoalList goals={goals} onRemove={removeGoal} />
            </Col>
          </Row>
        </Container>
      )}

      {/* Modal para agregar goal (mobile) */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title className="modal-title-custom">Agregar Meta</Modal.Title>
        </Modal.Header>
        <Modal.Body className="modal-body-custom">
          <GoalForm onAdd={addGoal} />
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default App;

