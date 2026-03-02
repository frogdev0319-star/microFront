<template>
  <div class="remote3-app">
    <div class="app-header">
      <span class="app-icon">🟣</span>
      <h2>子應用 3 (Remote3)</h2>
      <span class="vue-badge">Vue 3 + Vite</span>
    </div>

    <div class="app-content">
      <p>這是使用 Vue 3 + Vite 建立的子應用，展示了不同框架的整合能力。</p>

      <div class="demo-section">
        <h3>🎨 顏色選擇器</h3>
        <div class="color-picker">
          <div 
            v-for="color in colors" 
            :key="color.name"
            class="color-option"
            :class="{ active: selectedColor === color.value }"
            :style="{ backgroundColor: color.value }"
            @click="selectedColor = color.value"
          >
            <span v-if="selectedColor === color.value">✓</span>
          </div>
        </div>
        <div class="color-preview" :style="{ backgroundColor: selectedColor }">
          <p>選中的顏色: {{ selectedColor }}</p>
        </div>
      </div>

      <div class="demo-section">
        <h3>📊 計數器元件</h3>
        <Counter />
      </div>

      <div class="info-section">
        <h3>技術資訊</h3>
        <ul>
          <li>框架: Vue 3</li>
          <li>建構工具: Vite 5</li>
          <li>Port: 3003</li>
          <li>暴露模組: App, Counter</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Counter from './components/Counter.vue';

const colors = [
  { name: '紫色', value: '#9b59b6' },
  { name: '藍色', value: '#3498db' },
  { name: '綠色', value: '#27ae60' },
  { name: '橙色', value: '#e67e22' },
  { name: '紅色', value: '#e74c3c' },
];

const selectedColor = ref('#9b59b6');
</script>

<style scoped>
.remote3-app {
  padding: 20px;
}

.app-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.app-icon {
  font-size: 2rem;
}

.app-header h2 {
  color: #9b59b6;
  margin: 0;
}

.vue-badge {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.app-content > p {
  color: #666;
  margin-bottom: 25px;
}

.demo-section {
  background: linear-gradient(135deg, #f3e8ff 0%, #e8d5ff 100%);
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 25px;
}

.demo-section h3 {
  color: #7d3c98;
  margin-bottom: 20px;
}

.color-picker {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.color-option {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  border: 3px solid transparent;
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.active {
  border-color: white;
  box-shadow: 0 0 0 3px #333;
}

.color-option span {
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
}

.color-preview {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  transition: background-color 0.3s ease;
}

.color-preview p {
  color: white;
  margin: 0;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}

.info-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.info-section h3 {
  color: #333;
  margin-bottom: 10px;
}

.info-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-section li {
  padding: 5px 0;
  color: #666;
}

.info-section li::before {
  content: "•";
  color: #9b59b6;
  margin-right: 10px;
}
</style>
