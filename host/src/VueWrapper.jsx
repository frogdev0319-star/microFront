import React, { useRef, useEffect } from 'react';
import { createApp } from 'vue';

// Vue 組件包裝器 - 讓 Vue 組件在 React 中運行
const VueWrapper = ({ component, props = {} }) => {
    const containerRef = useRef(null);
    const appRef = useRef(null);

    useEffect(() => {
        if (containerRef.current && component) {
            // 創建 Vue 應用實例
            appRef.current = createApp(component, props);
            appRef.current.mount(containerRef.current);
        }

        return () => {
            // 清理：卸載 Vue 應用
            if (appRef.current) {
                appRef.current.unmount();
                appRef.current = null;
            }
        };
    }, [component, props]);

    return <div ref={containerRef} />;
};

export default VueWrapper;
