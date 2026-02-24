import React from 'react';
import ReactDOM from 'react-dom/client';

// Simple test to see if React is working
const TestApp = () => {
    return (
        <div style={{ padding: '50px', backgroundColor: '#f0f0f0' }}>
            <h1>React is Working!</h1>
            <p>If you see this, React is rendering correctly.</p>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TestApp />);
