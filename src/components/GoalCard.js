import React from 'react';
import { Button } from 'react-bootstrap';
import '../styles/GoalCard.css';

function GoalCard({ goal, onRemove }) {
  return (
    <div className="goal-card">
      <p className="goal-card-label">Name</p>
      <p className="goal-card-name">{goal.name}</p>

      <p className="goal-card-label">Description</p>
      <p className="goal-card-description">{goal.description}</p>

      <p className="goal-card-due">
        <strong>Due Date:</strong> {goal.dueDate}
      </p>

      <div className="text-center">
        <Button
          className="btn-remove"
          onClick={() => onRemove(goal.id)}
        >
          Remover
        </Button>
      </div>
    </div>
  );
}

export default GoalCard;