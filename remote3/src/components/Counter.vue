<template>
  <div class="counter-component">
    <div class="counter-display">
      <button class="counter-btn decrease" @click="decrease">-</button>
      <span class="counter-value">{{ count }}</span>
      <button class="counter-btn increase" @click="increase">+</button>
    </div>
    <div class="counter-actions">
      <button class="action-btn" @click="reset">重置</button>
      <button class="action-btn" @click="double">x2</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const count = ref(0);

const increase = () => count.value++;
const decrease = () => count.value--;
const reset = () => count.value = 0;
const double = () => count.value *= 2;
</script>

<style scoped>
.counter-component {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(155, 89, 182, 0.2);
}

.counter-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
}

.counter-value {
  font-size: 3rem;
  font-weight: bold;
  color: #9b59b6;
  min-width: 80px;
  text-align: center;
}

.counter-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.counter-btn.decrease {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  color: white;
}

.counter-btn.increase {
  background: linear-gradient(135deg, #27ae60 0%, #1e8449 100%);
  color: white;
}

.counter-btn:hover {
  transform: scale(1.1);
}

.counter-btn:active {
  transform: scale(0.95);
}

.counter-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.action-btn {
  padding: 8px 20px;
  border: 2px solid #9b59b6;
  border-radius: 6px;
  background: transparent;
  color: #9b59b6;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #9b59b6;
  color: white;
}
</style>
