import React from 'react';
import './Card.css';

const Card = ({
    title,
    content,
    completed,
    onToggle,
    onDelete,
    isTodo = false
}) => {
    if (isTodo) {
        return (
            <div className={`remote2-card todo-card ${completed ? 'completed' : ''}`}>
                <div className="todo-content" onClick={onToggle}>
                    <span className="todo-checkbox">
                        {completed ? '✅' : '⬜'}
                    </span>
                    <span className="todo-title">{title}</span>
                </div>
                <button className="delete-btn" onClick={onDelete}>🗑️</button>
            </div>
        );
    }

    return (
        <div className="remote2-card">
            <h4 className="card-title">{title}</h4>
            {content && <p className="card-content">{content}</p>}
        </div>
    );
};

export default Card;
