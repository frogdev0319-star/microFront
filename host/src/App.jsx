import React, { Suspense, lazy, useRef, useEffect, useState } from 'react';

// 動態載入遠端模組
const Remote1App = lazy(() => import('remote1/App'));
const Remote2App = lazy(() => import('remote2/App'));
const Remote1Button = lazy(() => import('remote1/Button'));
const Remote2Card = lazy(() => import('remote2/Card'));

// Vue 組件包裝器
const VueComponentWrapper = ({ loader }) => {
    const containerRef = useRef(null);
    const appRef = useRef(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;

        const loadAndMount = async () => {
            try {
                const module = await loader();
                const Component = module.default || module;

                if (mounted && containerRef.current) {
                    const { createApp } = await import('vue');
                    appRef.current = createApp(Component);
                    appRef.current.mount(containerRef.current);
                }
            } catch (err) {
                console.error('Failed to load Vue component:', err);
                if (mounted) setError(err.message);
            }
        };

        loadAndMount();

        return () => {
            mounted = false;
            if (appRef.current) {
                appRef.current.unmount();
                appRef.current = null;
            }
        };
    }, [loader]);

    if (error) {
        return <div className="error-message">載入 Vue 組件失敗: {error}</div>;
    }

    return <div ref={containerRef} />;
};

const App = () => {
    const [activeTab, setActiveTab] = React.useState('home');

    return (
        <div className="app-container">
            <header className="header">
                <h1>🚀 微前端主應用 (Host)</h1>
                <p>使用 Module Federation 實現</p>
            </header>

            <nav className="nav">
                <button
                    className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
                    onClick={() => setActiveTab('home')}
                >
                    首頁
                </button>
                <button
                    className={`nav-btn ${activeTab === 'remote1' ? 'active' : ''}`}
                    onClick={() => setActiveTab('remote1')}
                >
                    子應用 1
                </button>
                <button
                    className={`nav-btn ${activeTab === 'remote2' ? 'active' : ''}`}
                    onClick={() => setActiveTab('remote2')}
                >
                    子應用 2
                </button>
                <button
                    className={`nav-btn ${activeTab === 'remote3' ? 'active' : ''}`}
                    onClick={() => setActiveTab('remote3')}
                >
                    子應用 3 (Vue)
                </button>
                <button
                    className={`nav-btn ${activeTab === 'components' ? 'active' : ''}`}
                    onClick={() => setActiveTab('components')}
                >
                    共用元件
                </button>
            </nav>

            <main className="main-content">
                <Suspense fallback={<div className="loading">載入中...</div>}>
                    {activeTab === 'home' && (
                        <div className="home-content">
                            <h2>歡迎來到微前端示範專案</h2>
                            <p>這是一個使用 Webpack 5 Module Federation 建立的微前端架構。</p>
                            <div className="feature-list">
                                <div className="feature-item">
                                    <h3>📦 主應用 (Host)</h3>
                                    <p>運行在 Port 3000，負責整合所有子應用</p>
                                </div>
                                <div className="feature-item">
                                    <h3>🔵 子應用 1 (Remote1)</h3>
                                    <p>運行在 Port 3001，提供 App 和 Button 元件</p>
                                </div>
                                <div className="feature-item">
                                    <h3>🟢 子應用 2 (Remote2)</h3>
                                    <p>運行在 Port 3002，提供 App 和 Card 元件</p>
                                </div>
                                <div className="feature-item">
                                    <h3>🟣 子應用 3 (Remote3)</h3>
                                    <p>運行在 Port 3003，Vue 3 + Vite，提供 App 和 Counter 元件</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'remote1' && (
                        <div className="remote-container remote1">
                            <h2>子應用 1 內容</h2>
                            <Remote1App />
                        </div>
                    )}

                    {activeTab === 'remote2' && (
                        <div className="remote-container remote2">
                            <h2>子應用 2 內容</h2>
                            <Remote2App />
                        </div>
                    )}

                    {activeTab === 'remote3' && (
                        <div className="remote-container remote3">
                            <h2>子應用 3 內容 (Vue)</h2>
                            <VueComponentWrapper loader={() => import('remote3/App')} />
                        </div>
                    )}

                    {activeTab === 'components' && (
                        <div className="components-demo">
                            <h2>跨應用共用元件展示</h2>
                            <div className="components-grid">
                                <div className="component-section">
                                    <h3>來自 Remote1 的 Button</h3>
                                    <Remote1Button text="點擊我！" onClick={() => alert('Button from Remote1!')} />
                                </div>
                                <div className="component-section">
                                    <h3>來自 Remote2 的 Card</h3>
                                    <Remote2Card
                                        title="共用卡片元件"
                                        content="這個卡片元件來自 Remote2，可以在主應用中直接使用。"
                                    />
                                </div>
                                <div className="component-section">
                                    <h3>來自 Remote3 的 Counter (Vue)</h3>
                                    <VueComponentWrapper loader={() => import('remote3/Counter')} />
                                </div>
                            </div>
                        </div>
                    )}
                </Suspense>
            </main>

            <footer className="footer">
                <p>Module Federation 微前端示範 © 2026</p>
            </footer>
        </div>
    );
};

export default App;
