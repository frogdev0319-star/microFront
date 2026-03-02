import React from 'react';
import './Button.css';

const Button = ({ text, onClick, variant = 'primary', disabled = false }) => {
    return (
        <button
            className={`remote1-button ${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    );
};

export default Button;
