import React, { useState } from 'react';
import Card from './components/Card';

const App = () => {
    const [todos, setTodos] = useState([
        { id: 1, title: '學習 Module Federation', completed: true },
        { id: 2, title: '建立微前端架構', completed: true },
        { id: 3, title: '整合子應用', completed: false },
    ]);
    const [inputValue, setInputValue] = useState('');

    const addTodo = () => {
        if (inputValue.trim()) {
            setTodos([
                ...todos,
                { id: Date.now(), title: inputValue, completed: false }
            ]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="remote2-app">
            <div className="app-header">
                <span className="app-icon">🟢</span>
                <h2>子應用 2 (Remote2)</h2>
            </div>

            <div className="app-content">
                <p>這是第二個獨立的 React 子應用，展示待辦事項功能。</p>

                <div className="todo-section">
                    <h3>📝 待辦事項</h3>

                    <div className="todo-input">
                        <input
                            type="text"
                            placeholder="新增待辦事項..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                        />
                        <button onClick={addTodo}>新增</button>
                    </div>

                    <div className="todo-list">
                        {todos.map(todo => (
                            <Card
                                key={todo.id}
                                title={todo.title}
                                completed={todo.completed}
                                onToggle={() => toggleTodo(todo.id)}
                                onDelete={() => deleteTodo(todo.id)}
                                isTodo={true}
                            />
                        ))}
                    </div>

                    <div className="todo-stats">
                        <span>總計: {todos.length}</span>
                        <span>已完成: {todos.filter(t => t.completed).length}</span>
                        <span>未完成: {todos.filter(t => !t.completed).length}</span>
                    </div>
                </div>

                <div className="info-section">
                    <h3>技術資訊</h3>
                    <ul>
                        <li>框架: React 18</li>
                        <li>建構工具: Webpack 5</li>
                        <li>Port: 3002</li>
                        <li>暴露模組: App, Card</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default App;
