# 微前端專案 - Module Federation

這是一個使用 Webpack 5 Module Federation 建立的微前端架構專案。

## 專案結構

```
microFront/
├── host/           # 主應用 (Port 3000)
├── remote1/        # 子應用1 (Port 3001)
└── remote2/        # 子應用2 (Port 3002)
```

## 快速開始

### 1. 安裝依賴

分別在三個目錄中安裝依賴：

```bash
# 安裝所有應用的依賴
cd host && npm install && cd ..
cd remote1 && npm install && cd ..
cd remote2 && npm install && cd ..
```

或者使用一行命令：

```bash
cd host && npm install && cd ../remote1 && npm install && cd ../remote2 && npm install && cd ..
```

### 2. 啟動應用

需要同時啟動三個應用（建議開三個終端視窗）：

**終端 1 - 啟動 Remote1:**
```bash
cd remote1 && npm start
```

**終端 2 - 啟動 Remote2:**
```bash
cd remote2 && npm start
```

**終端 3 - 啟動 Host:**
```bash
cd host && npm start
```

### 3. 訪問應用

- 主應用: http://localhost:3000
- 子應用1: http://localhost:3001
- 子應用2: http://localhost:3002

## 架構說明

### Module Federation 配置

**Host (主應用)** - 消費遠端模組：
```javascript
remotes: {
  remote1: 'remote1@http://localhost:3001/remoteEntry.js',
  remote2: 'remote2@http://localhost:3002/remoteEntry.js',
}
```

**Remote1 (子應用1)** - 暴露模組：
```javascript
exposes: {
  './App': './src/App',
  './Button': './src/components/Button',
}
```

**Remote2 (子應用2)** - 暴露模組：
```javascript
exposes: {
  './App': './src/App',
  './Card': './src/components/Card',
}
```

### 共享依賴

所有應用共享 React 和 React-DOM，避免重複載入：
```javascript
shared: {
  react: { singleton: true, eager: true },
  'react-dom': { singleton: true, eager: true },
}
```

## 特點

- ✅ 獨立部署：每個子應用可以獨立開發、測試和部署
- ✅ 技術棧無關：可以混合使用不同版本的 React 或其他框架
- ✅ 動態載入：子應用按需載入，優化首屏效能
- ✅ 共享依賴：避免重複載入公共庫
- ✅ 獨立運行：每個子應用都可以單獨運行

## 開發注意事項

1. **啟動順序**：建議先啟動子應用 (remote1, remote2)，再啟動主應用 (host)
2. **Port 衝突**：確保 3000, 3001, 3002 端口未被佔用
3. **CORS**：子應用已配置跨域頭，允許主應用訪問
