import React, { useState } from 'react';
import Button from './components/Button';

const App = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="remote1-app">
            <div className="app-header">
                <span className="app-icon">🔵</span>
                <h2>子應用 1 (Remote1)</h2>
            </div>

            <div className="app-content">
                <p>這是一個獨立的 React 子應用，可以單獨運行，也可以被主應用整合。</p>

                <div className="counter-section">
                    <h3>計數器範例</h3>
                    <div className="counter-display">
                        <span className="count">{count}</span>
                    </div>
                    <div className="counter-buttons">
                        <Button text="-1" onClick={() => setCount(count - 1)} variant="secondary" />
                        <Button text="重置" onClick={() => setCount(0)} variant="outline" />
                        <Button text="+1" onClick={() => setCount(count + 1)} variant="primary" />
                    </div>
                </div>

                <div className="info-section">
                    <h3>技術資訊</h3>
                    <ul>
                        <li>框架: React 18</li>
                        <li>建構工具: Webpack 5</li>
                        <li>Port: 3001</li>
                        <li>暴露模組: App, Button</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default App;
