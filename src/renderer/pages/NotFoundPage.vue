<template>
  <div class="not-found-container">
    <div class="card glass">
      <h1 class="title">404 – Page Not Found</h1>
      <p class="subtitle">Oops! The page you are looking for does not exist.</p>
      <button class="back-btn" @click="goBack">← Go Back</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() {
  router.back()
}
</script>

<style scoped>
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  background: linear-gradient(135deg, hsl(210, 30%, 95%), hsl(210, 20%, 85%));
}
.glass {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.4);
  border-radius: 1rem;
  padding: 2rem 3rem;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
}
.title {
  font-family: 'Inter', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: hsl(210, 30%, 20%);
}
.subtitle {
  font-family: 'Inter', sans-serif;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  color: hsl(210, 20%, 30%);
}
.back-btn {
  font-family: 'Inter', sans-serif;
  background: hsl(210, 60%, 55%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.2s ease;
}
.back-btn:hover {
  background: hsl(210, 60%, 45%);
  transform: translateY(-2px);
}
</style>
