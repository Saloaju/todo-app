import React from 'react';
import GoalCard from './GoalCard';
import '../styles/GoalList.css';

function GoalList({ goals, onRemove }) {
  return (
    <div className="goal-list-container">
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default GoalList;
