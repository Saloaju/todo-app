import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import '../styles/GoalForm.css';

function GoalForm({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, description, dueDate });
    setName('');
    setDescription('');
    setDueDate('');
  };

  return (
    <div className="goal-form-container">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label className="form-label-custom">Name</Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input-custom"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="form-label-custom">Description</Form.Label>
          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-input-custom"
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="form-label-custom">Due Date</Form.Label>
          <Form.Control
            type="text"
            placeholder="dd/mm/yyyy"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="form-input-custom"
          />
        </Form.Group>

        <div className="text-center">
          <Button type="submit" className="btn-add-goal">
            ADD GOAL
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default GoalForm;